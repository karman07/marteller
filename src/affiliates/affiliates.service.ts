import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';
import { Affiliate, AffiliateDocument } from './schemas/affiliate.schema';
import { AffiliateReferral, AffiliateReferralDocument } from './schemas/affiliate-referral.schema';
import { AffiliateClick, AffiliateClickDocument } from './schemas/affiliate-click.schema';
import { AffiliateCommission, AffiliateCommissionDocument } from './schemas/affiliate-commission.schema';
import { CreateAffiliateDto, UpdateAffiliateDto } from './dto/affiliate.dto';

@Injectable()
export class AffiliatesService {
  constructor(
    @InjectModel(Affiliate.name) private readonly affiliateModel: Model<AffiliateDocument>,
    @InjectModel(AffiliateReferral.name) private readonly referralModel: Model<AffiliateReferralDocument>,
    @InjectModel(AffiliateClick.name) private readonly clickModel: Model<AffiliateClickDocument>,
    @InjectModel(AffiliateCommission.name) private readonly commissionModel: Model<AffiliateCommissionDocument>,
  ) {}

  // ---- public / user side (no affiliate UI for users — only link tracking) ----

  private findActiveByCode(code: string) {
    return this.affiliateModel.findOne({ code: code.trim().toUpperCase(), active: true }).exec();
  }

  // A visitor landed through an affiliate link. Unknown/inactive codes are
  // silently ignored so the endpoint can't be used to probe codes.
  async trackClick(code: string, visitorId?: string) {
    const a = await this.findActiveByCode(code);
    if (a) await this.clickModel.create({ affiliateId: a.id, visitorId });
    return { ok: true };
  }

  // Called after login when the browser still holds an affiliate code.
  // First touch wins: a user who is already attributed keeps their affiliate.
  async attribute(userId: string, code: string) {
    const a = await this.findActiveByCode(code);
    if (!a) return { attributed: false };
    try {
      await this.referralModel.create({ userId, affiliateId: a.id });
      return { attributed: true };
    } catch (e) {
      if ((e as { code?: number }).code === 11000) return { attributed: false };
      throw e;
    }
  }

  // Called after a real, verified payment. The affiliate the user came
  // through earns its % of the amount. Idempotent per (sourceId, affiliate).
  async recordPaymentCommission(userId: string, amountPaise: number, sourceId: string, source = 'wallet_topup') {
    const referral = await this.referralModel.findOne({ userId }).exec();
    if (!referral) return;
    const a = await this.affiliateModel.findOne({ _id: referral.affiliateId, active: true }).exec();
    if (!a) return;
    const commissionPaise = Math.round((amountPaise * a.commissionPercent) / 100);
    try {
      await this.commissionModel.create({
        affiliateId: a.id,
        userId,
        amountPaise,
        commissionPaise,
        commissionPercent: a.commissionPercent,
        source,
        sourceId,
      });
    } catch (e) {
      if ((e as { code?: number }).code !== 11000) throw e; // already recorded
    }
  }

  // ---- admin side ----

  async create(dto: CreateAffiliateDto) {
    try {
      return await this.affiliateModel.create({ ...dto, code: dto.code.trim().toUpperCase() });
    } catch (e) {
      if ((e as { code?: number }).code === 11000) throw new ConflictException('Affiliate code already exists');
      throw e;
    }
  }

  async update(id: string, dto: UpdateAffiliateDto) {
    if (!isValidObjectId(id)) throw new NotFoundException('Affiliate not found');
    const a = await this.affiliateModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!a) throw new NotFoundException('Affiliate not found');
    return a;
  }

  // Analytics for the admin page: a daily series over the last `days` days
  // plus per-affiliate funnel numbers (clicks -> signups -> payments -> commission).
  async analytics(days = 30) {
    const range = Math.min(Math.max(Math.floor(days) || 30, 1), 365);
    const since = new Date();
    since.setHours(0, 0, 0, 0);
    since.setDate(since.getDate() - (range - 1));

    const day = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
    const inRange = [{ $match: { createdAt: { $gte: since } } }];
    type Cnt = { _id: string; n: number };
    type Com = { _id: string; paid: number; commission: number; payments: number };

    const [
      affiliates, clicksAll, clicksRange, visitorsRange, signupsAll, signupsRange,
      comAll, comRange, dailyClicks, dailySignups, dailyCom,
    ] = await Promise.all([
      this.affiliateModel.find().sort({ createdAt: -1 }).exec(),
      this.clickModel.aggregate<Cnt>([{ $group: { _id: '$affiliateId', n: { $sum: 1 } } }]),
      this.clickModel.aggregate<Cnt>([...inRange, { $group: { _id: '$affiliateId', n: { $sum: 1 } } }]),
      this.clickModel.aggregate<Cnt>([
        ...inRange,
        { $match: { visitorId: { $ne: null } } },
        { $group: { _id: { a: '$affiliateId', v: '$visitorId' } } },
        { $group: { _id: '$_id.a', n: { $sum: 1 } } },
      ]),
      this.referralModel.aggregate<Cnt>([{ $group: { _id: '$affiliateId', n: { $sum: 1 } } }]),
      this.referralModel.aggregate<Cnt>([...inRange, { $group: { _id: '$affiliateId', n: { $sum: 1 } } }]),
      this.commissionModel.aggregate<Com>([
        { $group: { _id: '$affiliateId', paid: { $sum: '$amountPaise' }, commission: { $sum: '$commissionPaise' }, payments: { $sum: 1 } } },
      ]),
      this.commissionModel.aggregate<Com>([
        ...inRange,
        { $group: { _id: '$affiliateId', paid: { $sum: '$amountPaise' }, commission: { $sum: '$commissionPaise' }, payments: { $sum: 1 } } },
      ]),
      this.clickModel.aggregate<Cnt>([...inRange, { $group: { _id: day, n: { $sum: 1 } } }]),
      this.referralModel.aggregate<Cnt>([...inRange, { $group: { _id: day, n: { $sum: 1 } } }]),
      this.commissionModel.aggregate<Com>([
        ...inRange,
        { $group: { _id: day, paid: { $sum: '$amountPaise' }, commission: { $sum: '$commissionPaise' }, payments: { $sum: 1 } } },
      ]),
    ]);

    const m = <T extends { _id: string }>(rows: T[]) => new Map(rows.map((r) => [r._id, r]));
    const cA = m(clicksAll), cR = m(clicksRange), vR = m(visitorsRange);
    const sA = m(signupsAll), sR = m(signupsRange), mA = m(comAll), mR = m(comRange);
    const dCl = m(dailyClicks), dSi = m(dailySignups), dCo = m(dailyCom);

    const daily: { day: string; clicks: number; signups: number; commissionPaise: number }[] = [];
    for (let i = 0; i < range; i++) {
      const d = new Date(since);
      d.setDate(since.getDate() + i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      daily.push({
        day: key,
        clicks: dCl.get(key)?.n ?? 0,
        signups: dSi.get(key)?.n ?? 0,
        commissionPaise: dCo.get(key)?.commission ?? 0,
      });
    }

    const linkBase = (process.env.FRONTEND_URL ?? '').replace(/\/$/, '');
    const rows = affiliates.map((a) => {
      const id = a.id as string;
      return {
        id,
        name: a.name,
        code: a.code,
        link: `${linkBase}/?ref=${a.code}`,
        commissionPercent: a.commissionPercent,
        active: a.active,
        clicksInRange: cR.get(id)?.n ?? 0,
        visitorsInRange: vR.get(id)?.n ?? 0,
        clicksTotal: cA.get(id)?.n ?? 0,
        signupsInRange: sR.get(id)?.n ?? 0,
        signupsTotal: sA.get(id)?.n ?? 0,
        paymentsInRange: mR.get(id)?.payments ?? 0,
        paidInRangePaise: mR.get(id)?.paid ?? 0,
        commissionInRangePaise: mR.get(id)?.commission ?? 0,
        commissionTotalPaise: mA.get(id)?.commission ?? 0,
      };
    });
    const sum = (f: (r: (typeof rows)[number]) => number) => rows.reduce((t, r) => t + f(r), 0);
    return {
      days: range,
      totals: {
        affiliates: rows.length,
        activeAffiliates: rows.filter((r) => r.active).length,
        clicksInRange: sum((r) => r.clicksInRange),
        signupsInRange: sum((r) => r.signupsInRange),
        signupsTotal: sum((r) => r.signupsTotal),
        paidInRangePaise: sum((r) => r.paidInRangePaise),
        commissionInRangePaise: sum((r) => r.commissionInRangePaise),
        commissionTotalPaise: sum((r) => r.commissionTotalPaise),
      },
      daily,
      affiliates: rows,
    };
  }

  async commissionsFor(affiliateId: string, limit = 50) {
    const items = await this.commissionModel.find({ affiliateId }).sort({ createdAt: -1 }).limit(limit).exec();
    return items.map((c) => ({
      id: c.id as string,
      userId: c.userId,
      amountPaise: c.amountPaise,
      commissionPaise: c.commissionPaise,
      commissionPercent: c.commissionPercent,
      source: c.source,
      createdAt: c.createdAt,
    }));
  }
}

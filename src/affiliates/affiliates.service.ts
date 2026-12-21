import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';
import { Affiliate, AffiliateDocument } from './schemas/affiliate.schema';
import { AffiliateSelection, AffiliateSelectionDocument } from './schemas/affiliate-selection.schema';
import { AffiliateCommission, AffiliateCommissionDocument } from './schemas/affiliate-commission.schema';
import { CreateAffiliateDto, UpdateAffiliateDto } from './dto/affiliate.dto';

@Injectable()
export class AffiliatesService {
  constructor(
    @InjectModel(Affiliate.name) private readonly affiliateModel: Model<AffiliateDocument>,
    @InjectModel(AffiliateSelection.name) private readonly selectionModel: Model<AffiliateSelectionDocument>,
    @InjectModel(AffiliateCommission.name) private readonly commissionModel: Model<AffiliateCommissionDocument>,
  ) {}

  // ---- user side ----

  // Active affiliates, each flagged with whether this user has selected it.
  async listForUser(userId: string) {
    const [affiliates, selections] = await Promise.all([
      this.affiliateModel.find({ active: true }).sort({ name: 1 }).exec(),
      this.selectionModel.find({ userId }).exec(),
    ]);
    const selected = new Set(selections.map((s) => s.affiliateId));
    return affiliates.map((a) => ({
      id: a.id as string,
      name: a.name,
      code: a.code,
      commissionPercent: a.commissionPercent,
      selected: selected.has(a.id as string),
    }));
  }

  // Replaces the user's whole selection with the given set.
  async setSelection(userId: string, affiliateIds: string[]) {
    const unique = [...new Set(affiliateIds)];
    if (unique.some((id) => !isValidObjectId(id))) throw new BadRequestException('Invalid affiliate id');
    const valid = await this.affiliateModel.find({ _id: { $in: unique }, active: true }).exec();
    if (valid.length !== unique.length) throw new BadRequestException('Unknown or inactive affiliate');

    await this.selectionModel.deleteMany({ userId, affiliateId: { $nin: unique } }).exec();
    if (unique.length) {
      await this.selectionModel.bulkWrite(
        unique.map((affiliateId) => ({
          updateOne: { filter: { userId, affiliateId }, update: { $setOnInsert: { userId, affiliateId } }, upsert: true },
        })),
      );
    }
    return this.listForUser(userId);
  }

  // Called after a real, verified payment. Every affiliate the user has
  // selected earns its own % of the amount. Idempotent per (sourceId, affiliate).
  async recordPaymentCommission(userId: string, amountPaise: number, sourceId: string, source = 'wallet_topup') {
    const selections = await this.selectionModel.find({ userId }).exec();
    if (!selections.length) return;
    const affiliates = await this.affiliateModel
      .find({ _id: { $in: selections.map((s) => s.affiliateId) }, active: true })
      .exec();

    for (const a of affiliates) {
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

  // Per-affiliate totals for the dashboard.
  async dashboard() {
    const [affiliates, usersAgg, earnedAgg] = await Promise.all([
      this.affiliateModel.find().sort({ createdAt: -1 }).exec(),
      this.selectionModel.aggregate<{ _id: string; users: number }>([
        { $group: { _id: '$affiliateId', users: { $sum: 1 } } },
      ]),
      this.commissionModel.aggregate<{ _id: string; paid: number; commission: number; payments: number }>([
        {
          $group: {
            _id: '$affiliateId',
            paid: { $sum: '$amountPaise' },
            commission: { $sum: '$commissionPaise' },
            payments: { $sum: 1 },
          },
        },
      ]),
    ]);
    const users = new Map(usersAgg.map((r) => [r._id, r.users]));
    const earned = new Map(earnedAgg.map((r) => [r._id, r]));

    const rows = affiliates.map((a) => {
      const e = earned.get(a.id as string);
      return {
        id: a.id as string,
        name: a.name,
        code: a.code,
        commissionPercent: a.commissionPercent,
        active: a.active,
        usersCount: users.get(a.id as string) ?? 0,
        paymentsCount: e?.payments ?? 0,
        totalPaidPaise: e?.paid ?? 0,
        totalCommissionPaise: e?.commission ?? 0,
      };
    });
    return {
      totals: {
        affiliates: rows.length,
        users: rows.reduce((s, r) => s + r.usersCount, 0),
        totalPaidPaise: rows.reduce((s, r) => s + r.totalPaidPaise, 0),
        totalCommissionPaise: rows.reduce((s, r) => s + r.totalCommissionPaise, 0),
      },
      affiliates: rows,
    };
  }

  // Analytics for the admin page: a daily series over the last `days` days
  // plus per-affiliate numbers (all-time and within the window).
  async analytics(days = 30) {
    const range = Math.min(Math.max(Math.floor(days) || 30, 1), 365);
    const since = new Date();
    since.setHours(0, 0, 0, 0);
    since.setDate(since.getDate() - (range - 1));

    const day = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
    const [affiliates, selAll, selRange, comAll, comRange, dailyCom, dailySel] = await Promise.all([
      this.affiliateModel.find().sort({ createdAt: -1 }).exec(),
      this.selectionModel.aggregate<{ _id: string; n: number }>([{ $group: { _id: '$affiliateId', n: { $sum: 1 } } }]),
      this.selectionModel.aggregate<{ _id: string; n: number }>([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: '$affiliateId', n: { $sum: 1 } } },
      ]),
      this.commissionModel.aggregate<{ _id: string; paid: number; commission: number; payments: number }>([
        { $group: { _id: '$affiliateId', paid: { $sum: '$amountPaise' }, commission: { $sum: '$commissionPaise' }, payments: { $sum: 1 } } },
      ]),
      this.commissionModel.aggregate<{ _id: string; paid: number; commission: number; payments: number }>([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: '$affiliateId', paid: { $sum: '$amountPaise' }, commission: { $sum: '$commissionPaise' }, payments: { $sum: 1 } } },
      ]),
      this.commissionModel.aggregate<{ _id: string; paid: number; commission: number }>([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: day, paid: { $sum: '$amountPaise' }, commission: { $sum: '$commissionPaise' } } },
      ]),
      this.selectionModel.aggregate<{ _id: string; n: number }>([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: day, n: { $sum: 1 } } },
      ]),
    ]);

    const m = <T extends { _id: string }>(rows: T[]) => new Map(rows.map((r) => [r._id, r]));
    const sAll = m(selAll), sRange = m(selRange), cAll = m(comAll), cRange = m(comRange);
    const dc = m(dailyCom), ds = m(dailySel);

    const series: { day: string; paidPaise: number; commissionPaise: number; newSelections: number }[] = [];
    for (let i = 0; i < range; i++) {
      const d = new Date(since);
      d.setDate(since.getDate() + i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      series.push({
        day: key,
        paidPaise: dc.get(key)?.paid ?? 0,
        commissionPaise: dc.get(key)?.commission ?? 0,
        newSelections: ds.get(key)?.n ?? 0,
      });
    }

    const rows = affiliates.map((a) => {
      const id = a.id as string;
      return {
        id,
        name: a.name,
        code: a.code,
        commissionPercent: a.commissionPercent,
        active: a.active,
        usersTotal: sAll.get(id)?.n ?? 0,
        usersInRange: sRange.get(id)?.n ?? 0,
        paymentsInRange: cRange.get(id)?.payments ?? 0,
        paidInRangePaise: cRange.get(id)?.paid ?? 0,
        commissionInRangePaise: cRange.get(id)?.commission ?? 0,
        commissionTotalPaise: cAll.get(id)?.commission ?? 0,
      };
    });
    const sum = (f: (r: (typeof rows)[number]) => number) => rows.reduce((t, r) => t + f(r), 0);
    return {
      days: range,
      totals: {
        affiliates: rows.length,
        activeAffiliates: rows.filter((r) => r.active).length,
        users: sum((r) => r.usersTotal),
        newUsersInRange: sum((r) => r.usersInRange),
        paidInRangePaise: sum((r) => r.paidInRangePaise),
        commissionInRangePaise: sum((r) => r.commissionInRangePaise),
        commissionTotalPaise: sum((r) => r.commissionTotalPaise),
      },
      daily: series,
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

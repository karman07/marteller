import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AffiliateCommissionDocument = HydratedDocument<AffiliateCommission>;

// Ledger row: one per (payment, affiliate). The unique (sourceId, affiliateId)
// index makes recording idempotent if a payment is verified twice.
@Schema({ timestamps: true })
export class AffiliateCommission {
  @Prop({ required: true, index: true })
  affiliateId: string;

  @Prop({ required: true, index: true })
  userId: string;

  // What the user paid, and what the affiliate earned on it (paise).
  @Prop({ required: true })
  amountPaise: number;

  @Prop({ required: true })
  commissionPaise: number;

  // Rate snapshot at payment time, so later rate edits don't rewrite history.
  @Prop({ required: true })
  commissionPercent: number;

  @Prop({ required: true, default: 'wallet_topup' })
  source: string;

  @Prop({ required: true })
  sourceId: string;

  createdAt: Date;
}

export const AffiliateCommissionSchema = SchemaFactory.createForClass(AffiliateCommission);
AffiliateCommissionSchema.index({ sourceId: 1, affiliateId: 1 }, { unique: true });

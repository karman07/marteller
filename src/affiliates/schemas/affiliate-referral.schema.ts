import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AffiliateReferralDocument = HydratedDocument<AffiliateReferral>;

// Which affiliate's link a user came through. One row per user, set once
// (first touch) when they log in after following an affiliate link.
@Schema({ timestamps: true })
export class AffiliateReferral {
  @Prop({ required: true, unique: true, index: true })
  userId: string;

  @Prop({ required: true, index: true })
  affiliateId: string;

  createdAt: Date;
}

export const AffiliateReferralSchema = SchemaFactory.createForClass(AffiliateReferral);

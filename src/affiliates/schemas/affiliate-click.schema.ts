import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AffiliateClickDocument = HydratedDocument<AffiliateClick>;

// One row per visit through an affiliate link. visitorId is a random id the
// browser keeps, so unique visitors can be told apart from repeat clicks.
@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class AffiliateClick {
  @Prop({ required: true, index: true })
  affiliateId: string;

  @Prop({ index: true })
  visitorId?: string;

  createdAt: Date;
}

export const AffiliateClickSchema = SchemaFactory.createForClass(AffiliateClick);
AffiliateClickSchema.index({ affiliateId: 1, createdAt: -1 });

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AffiliateSelectionDocument = HydratedDocument<AffiliateSelection>;

// One row per (user, affiliate) the user has chosen.
@Schema({ timestamps: true })
export class AffiliateSelection {
  @Prop({ required: true, index: true })
  userId: string;

  @Prop({ required: true, index: true })
  affiliateId: string;
}

export const AffiliateSelectionSchema = SchemaFactory.createForClass(AffiliateSelection);
AffiliateSelectionSchema.index({ userId: 1, affiliateId: 1 }, { unique: true });

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AffiliateDocument = HydratedDocument<Affiliate>;

@Schema({ timestamps: true })
export class Affiliate {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, uppercase: true, trim: true, index: true })
  code: string;

  // Commission earned on each payment made by a user who selected this
  // affiliate, e.g. 10 = 10% of the paid amount.
  @Prop({ required: true, min: 0, max: 100 })
  commissionPercent: number;

  @Prop({ default: true, index: true })
  active: boolean;

  createdAt: Date;
  updatedAt: Date;
}

export const AffiliateSchema = SchemaFactory.createForClass(Affiliate);

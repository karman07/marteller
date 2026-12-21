import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '../users/users.module';
import { AdminGuard } from '../admin/admin.guard';
import { Affiliate, AffiliateSchema } from './schemas/affiliate.schema';
import { AffiliateReferral, AffiliateReferralSchema } from './schemas/affiliate-referral.schema';
import { AffiliateClick, AffiliateClickSchema } from './schemas/affiliate-click.schema';
import { AffiliateCommission, AffiliateCommissionSchema } from './schemas/affiliate-commission.schema';
import { AffiliatesService } from './affiliates.service';
import { AffiliatesController } from './affiliates.controller';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    MongooseModule.forFeature([
      { name: Affiliate.name, schema: AffiliateSchema },
      { name: AffiliateReferral.name, schema: AffiliateReferralSchema },
      { name: AffiliateClick.name, schema: AffiliateClickSchema },
      { name: AffiliateCommission.name, schema: AffiliateCommissionSchema },
    ]),
  ],
  controllers: [AffiliatesController],
  providers: [AffiliatesService, AdminGuard],
  exports: [AffiliatesService],
})
export class AffiliatesModule {}

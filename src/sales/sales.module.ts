import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '../users/users.module';
import { VerificationModule } from '../verification/verification.module';
import { WalletModule } from '../wallet/wallet.module';
import { LeadsModule } from '../leads/leads.module';
import { DocumentRequestsModule } from '../document-requests/document-requests.module';
import { AnalyticsModule } from '../analytics/analytics.module';
import { SmsCredentialsModule } from '../sms-credentials/sms-credentials.module';
import { WhatsAppCredentialsModule } from '../whatsapp-credentials/whatsapp-credentials.module';
import { StaffActivityModule } from '../staff-activity/staff-activity.module';
import { MessagesModule } from '../messages/messages.module';
import { TemplatesModule } from '../templates/templates.module';
import { InboxModule } from '../inbox/inbox.module';
import { BillingModule } from '../billing/billing.module';
import { Message, MessageSchema } from '../messages/schemas/message.schema';
import { SalesLead, SalesLeadSchema } from './schemas/sales-lead.schema';
import { SalesService } from './sales.service';
import { SalesController } from './sales.controller';
import { SalesLeadsService } from './sales-leads.service';
import { SalesLeadsController } from './sales-leads.controller';
import { PublicEnquiriesController } from './public-enquiries.controller';
import { SalesGuard } from './sales.guard';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    VerificationModule,
    WalletModule,
    LeadsModule,
    DocumentRequestsModule,
    AnalyticsModule,
    SmsCredentialsModule,
    WhatsAppCredentialsModule,
    StaffActivityModule,
    MessagesModule,
    TemplatesModule,
    InboxModule,
    BillingModule,
    MongooseModule.forFeature([
      { name: Message.name, schema: MessageSchema },
      { name: SalesLead.name, schema: SalesLeadSchema },
    ]),
  ],
  controllers: [SalesController, SalesLeadsController, PublicEnquiriesController],
  providers: [SalesService, SalesLeadsService, SalesGuard],
  // AdminModule reuses these services directly (same applicant/lead data,
  // different guard) rather than duplicating the query/update logic.
  exports: [SalesService, SalesLeadsService],
})
export class SalesModule {}

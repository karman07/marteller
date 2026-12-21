import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../admin/admin.guard';
import { AffiliatesService } from './affiliates.service';
import { AttributeDto, ClickDto, CreateAffiliateDto, UpdateAffiliateDto } from './dto/affiliate.dto';

@Controller('affiliates')
export class AffiliatesController {
  constructor(private readonly affiliates: AffiliatesService) {}

  // Public: a visitor opened an affiliate link.
  @Post('click')
  click(@Body() dto: ClickDto) {
    return this.affiliates.trackClick(dto.code, dto.visitorId);
  }

  // Logged-in user who arrived through an affiliate link.
  @UseGuards(JwtAuthGuard)
  @Post('attribute')
  attribute(@Req() req: Request & { userId: string }, @Body() dto: AttributeDto) {
    return this.affiliates.attribute(req.userId, dto.code);
  }

  // ---- admin only: manage affiliates, links and analytics ----

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Get('admin/analytics')
  analytics(@Query('days') days?: string) {
    return this.affiliates.analytics(Number(days) || 30);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Get('admin/:id/commissions')
  commissions(@Param('id') id: string) {
    return this.affiliates.commissionsFor(id);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Post('admin')
  create(@Body() dto: CreateAffiliateDto) {
    return this.affiliates.create(dto);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Patch('admin/:id')
  update(@Param('id') id: string, @Body() dto: UpdateAffiliateDto) {
    return this.affiliates.update(id, dto);
  }
}

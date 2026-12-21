import { Body, Controller, Get, Param, Patch, Post, Put, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../admin/admin.guard';
import { AffiliatesService } from './affiliates.service';
import { CreateAffiliateDto, SetSelectionDto, UpdateAffiliateDto } from './dto/affiliate.dto';

@UseGuards(JwtAuthGuard)
@Controller('affiliates')
export class AffiliatesController {
  constructor(private readonly affiliates: AffiliatesService) {}

  @Get()
  list(@Req() req: Request & { userId: string }) {
    return this.affiliates.listForUser(req.userId);
  }

  @Put('selection')
  setSelection(@Req() req: Request & { userId: string }, @Body() dto: SetSelectionDto) {
    return this.affiliates.setSelection(req.userId, dto.affiliateIds);
  }

  // ---- admin: manage affiliates + commission dashboard ----

  @UseGuards(AdminGuard)
  @Get('admin/dashboard')
  dashboard() {
    return this.affiliates.dashboard();
  }

  @UseGuards(AdminGuard)
  @Get('admin/:id/commissions')
  commissions(@Param('id') id: string) {
    return this.affiliates.commissionsFor(id);
  }

  @UseGuards(AdminGuard)
  @Post('admin')
  create(@Body() dto: CreateAffiliateDto) {
    return this.affiliates.create(dto);
  }

  @UseGuards(AdminGuard)
  @Patch('admin/:id')
  update(@Param('id') id: string, @Body() dto: UpdateAffiliateDto) {
    return this.affiliates.update(id, dto);
  }
}

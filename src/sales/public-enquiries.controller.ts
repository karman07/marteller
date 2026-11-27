import { Body, Controller, HttpCode, Post, Req, HttpException, HttpStatus } from '@nestjs/common';
import type { Request } from 'express';
import { SalesLeadsService } from './sales-leads.service';
import { PublicEnquiryDto } from './dto/public-enquiry.dto';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Unauthenticated website contact / book-a-demo form. Lands in the sales
// team's existing lead pipeline (source "website") — no new storage.
@Controller('public/enquiries')
export class PublicEnquiriesController {
  private readonly hits = new Map<string, number[]>();

  constructor(private readonly salesLeadsService: SalesLeadsService) {}

  private rateLimit(key: string) {
    const now = Date.now();
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX_PER_WINDOW) {
      throw new HttpException('Too many requests — please try again later.', HttpStatus.TOO_MANY_REQUESTS);
    }
    recent.push(now);
    this.hits.set(key, recent);
    if (this.hits.size > 5000) {
      for (const [k, v] of this.hits) if (v.every((t) => now - t >= WINDOW_MS)) this.hits.delete(k);
    }
  }

  @Post()
  @HttpCode(201)
  async create(@Body() dto: PublicEnquiryDto, @Req() req: Request) {
    // Silently accept honeypot hits so bots don't learn they were caught.
    if (dto.website) return { ok: true };

    this.rateLimit(req.ip ?? 'unknown');

    const notes = [
      dto.kind === 'demo' ? 'Requested a demo' : 'Website enquiry',
      dto.industry ? `Industry: ${dto.industry}` : null,
      dto.message ? `Message: ${dto.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    await this.salesLeadsService.create({
      name: dto.name.trim(),
      companyName: dto.companyName?.trim() || undefined,
      email: dto.email.trim(),
      phone: dto.phone?.trim() || undefined,
      source: 'website',
      notes,
    });
    return { ok: true };
  }
}

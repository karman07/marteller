import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class PublicEnquiryDto {
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  companyName?: string;

  @IsEmail()
  @MaxLength(200)
  email: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  phone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  industry?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  message?: string;

  // 'enquiry' | 'demo' — which CTA the visitor came through.
  @IsOptional()
  @IsString()
  @MaxLength(20)
  kind?: string;

  // Honeypot: real visitors never see/fill this; bots usually do.
  @IsOptional()
  @IsString()
  website?: string;
}

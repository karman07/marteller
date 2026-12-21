import { IsBoolean, IsNumber, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';

export class CreateAffiliateDto {
  @IsString()
  @MinLength(2)
  name: string;

  // Used in the link (?ref=CODE), so keep it URL-safe.
  @IsString()
  @Matches(/^[A-Za-z0-9_-]{2,32}$/, { message: 'Code may contain letters, numbers, - and _ (2-32 chars)' })
  code: string;

  @IsNumber()
  @Min(0)
  @Max(100)
  commissionPercent: number;
}

export class UpdateAffiliateDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  commissionPercent?: number;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
}

export class ClickDto {
  @IsString()
  @MaxLength(40)
  code: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  visitorId?: string;
}

export class AttributeDto {
  @IsString()
  @MaxLength(40)
  code: string;
}

import { ArrayMaxSize, IsArray, IsBoolean, IsNumber, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';

export class CreateAffiliateDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsString()
  @MinLength(2)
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

export class SetSelectionDto {
  @IsArray()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  affiliateIds: string[];
}

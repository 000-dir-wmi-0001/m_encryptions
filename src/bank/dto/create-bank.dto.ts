import { IsString, Length } from 'class-validator';

export class CreateBankDto {
  @IsString()
  accountHolderName: string;

  @IsString()
  @Length(6, 20)
  accountNumber: string;

  @IsString()
  ifsc: string;
}

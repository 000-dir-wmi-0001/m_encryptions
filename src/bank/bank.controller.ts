// bank/bank.controller.ts
import {
  Body,
  Controller,
  Get,
  Post,
  BadRequestException,
  InternalServerErrorException,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { BankService } from './bank.service';
import { CreateBankDto } from './dto/create-bank.dto';

@Controller('bank')
export class BankController {
  constructor(private service: BankService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateBankDto) {
    try {
      return await this.service.create(dto);
    } catch (error) {
      // Handle BadRequestException from service
      if (error instanceof BadRequestException) {
        throw error;
      }

      // Handle validation errors
      if (error.message?.includes('NOT NULL constraint')) {
        throw new BadRequestException(
          'All fields are required: accountHolderName, accountNumber, ifsc',
        );
      }

      // Handle encryption errors
      if (
        error.code === 'ERR_CRYPTO_INVALID_KEYLEN' ||
        error.message?.includes('ENCRYPTION_KEY')
      ) {
        throw new InternalServerErrorException(
          'Encryption key not properly configured. ' +
            'Please set ENCRYPTION_KEY environment variable (32 characters).',
        );
      }

      // Handle other errors
      console.error('Unexpected error in create:', error);
      throw new InternalServerErrorException('Failed to create bank record');
    }
  }

  @Get()
  async findAll() {
    try {
      return await this.service.findAll();
    } catch (error) {
      console.error('Unexpected error in findAll:', error);
      throw new InternalServerErrorException('Failed to retrieve bank records');
    }
  }
}

// bank/bank.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bank } from './entities/bank.entity';
import { CreateBankDto } from './dto/create-bank.dto';

@Injectable()
export class BankService {
  constructor(
    @InjectRepository(Bank)
    private repo: Repository<Bank>,
  ) {}

  async create(dto: CreateBankDto) {
    // Validate inputs
    if (!dto.accountHolderName?.trim()) {
      throw new BadRequestException('Account holder name is required');
    }
    if (!dto.accountNumber?.trim()) {
      throw new BadRequestException('Account number is required');
    }
    if (!dto.ifsc?.trim()) {
      throw new BadRequestException('IFSC code is required');
    }

    try {
      const bank = this.repo.create(dto);
      const saved = await this.repo.save(bank);

      return {
        id: saved.id,
        accountHolderName: saved.accountHolderName,
        accountNumber: this.mask(saved.accountNumber),
        ifsc: saved.ifsc,
      };
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      // Handle database constraint errors
      if (error.message?.includes('NOT NULL constraint failed')) {
        throw new BadRequestException(
          'All fields are required: accountHolderName, accountNumber, ifsc',
        );
      }
      // Re-throw other errors
      throw error;
    }
  }

  async findAll() {
    const data = await this.repo.find();
    return data.map((b) => ({
      ...b,
      accountNumber: this.mask(b.accountNumber),
    }));
  }

  private mask(num: string) {
    return num.slice(-4).padStart(num.length, '*');
  }
}

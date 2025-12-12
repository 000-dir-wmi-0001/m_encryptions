// bank/bank.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { EncryptionTransformer } from '../../utils/encryption.transformer';

@Entity()
export class Bank {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  accountHolderName: string;

  @Column({
    type: 'text',
    transformer: new EncryptionTransformer(),
  })
  accountNumber: string;

  @Column()
  ifsc: string;
}

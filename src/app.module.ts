import { Module } from '@nestjs/common';
import { BankModule } from './bank/bank.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EncryptionService } from './utils/encryption.service';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      synchronize: false,
      logging: false,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
    }),
    BankModule,
  ],
  controllers: [AppController],
  providers: [AppService, EncryptionService],
  exports: [EncryptionService],
})
export class AppModule { }

import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AESUtil } from './aes.util';

@Injectable()
export class EncryptionService implements OnModuleInit {
  constructor(private configService: ConfigService) {}

  onModuleInit(): void {
    const encryptionKey = this.configService.get<string>('ENCRYPTION_KEY');
    
    if (!encryptionKey) {
      throw new Error(
        'ENCRYPTION_KEY environment variable is not set. ' +
        'Please set a 32-character (256-bit) key in your .env file.',
      );
    }

    const keyBuffer = Buffer.from(encryptionKey, 'utf-8');
    
    try {
      AESUtil.setKey(keyBuffer);
    } catch (error) {
      throw new Error(`Failed to initialize encryption: ${error.message}`);
    }
  }

  encrypt(text: string): string {
    return AESUtil.encrypt(text);
  }

  decrypt(data: string): string {
    return AESUtil.decrypt(data);
  }
}

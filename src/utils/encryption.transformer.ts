// bank/encryption.transformer.ts
import { ValueTransformer } from 'typeorm';
import { AESUtil } from './aes.util';

export class EncryptionTransformer implements ValueTransformer {
  to(value: string): string {
    if (!value) return value;
    return AESUtil.encrypt(value);
  }

  from(value: string): string {
    if (!value) return value;
    return AESUtil.decrypt(value);
  }
}

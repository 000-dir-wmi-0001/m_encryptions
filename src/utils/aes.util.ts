// bank/aes.util.ts
import * as crypto from 'crypto';

export class AESUtil {
  static setKey(key: Buffer): void {
    if (key.length !== 32) {
      throw new Error(
        `ENCRYPTION_KEY must be exactly 32 bytes (256 bits). ` +
        `Current length: ${key.length} bytes. ` +
        `Please use a 32-character string.`,
      );
    }
    AESUtil.encryptionKey = key;
  }

  private static encryptionKey: Buffer;

  static encrypt(text: string): string {
    if (!AESUtil.encryptionKey) {
      throw new Error(
        'Encryption key not initialized. Please call AESUtil.setKey() first.',
      );
    }
    const key = AESUtil.encryptionKey;
    const iv = crypto.randomBytes(12); // GCM recommended
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

    const encrypted = Buffer.concat([
      cipher.update(text, 'utf-8'),
      cipher.final(),
    ]);
    const tag = cipher.getAuthTag();

    return Buffer.concat([iv, tag, encrypted]).toString('base64');
  }

  static decrypt(data: string): string {
    if (!AESUtil.encryptionKey) {
      throw new Error(
        'Encryption key not initialized. Please call AESUtil.setKey() first.',
      );
    }
    const key = AESUtil.encryptionKey;
    const b = Buffer.from(data, 'base64');

    const iv = b.subarray(0, 12);
    const tag = b.subarray(12, 28);
    const text = b.subarray(28);

    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(tag);

    const decrypted = Buffer.concat([decipher.update(text), decipher.final()]);

    return decrypted.toString('utf-8');
  }
}

import crypto from "crypto";
import { env } from "../config/env";

const key = Buffer.from(env.ENCRYPTION_KEY, "hex");
if (key.length !== 32) {
  throw new Error("ENCRYPTION_KEY must be 32-byte hex (64 chars)");
}

export type EncryptedPayload = {
  iv: string;
  tag: string;
  data: string;
};

export const encryptText = (plainText: string): EncryptedPayload => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return {
    iv: iv.toString("hex"),
    tag: tag.toString("hex"),
    data: encrypted.toString("hex")
  };
};

export const decryptText = (payload: EncryptedPayload): string => {
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(payload.iv, "hex"));
  decipher.setAuthTag(Buffer.from(payload.tag, "hex"));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(payload.data, "hex")),
    decipher.final()
  ]);

  return decrypted.toString("utf8");
};

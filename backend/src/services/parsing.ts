import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// ESM-safe __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export type Txn = {
  id: string;
  date: string;
  merchant_raw: string;
  mcc: string;
  category: string;
  amount_inr: number;
  card_id: string;
};

export function parseUploadedMock(buffer: Buffer): { txns: Txn[] } {
  try {
    const text = buffer.toString('utf-8');
    const data = JSON.parse(text);
    if (Array.isArray(data)) {
      return { txns: data };
    }
  } catch {}
  // Load fixture from ../services/../../../shared/fixtures/...
  const fixturePath = path.resolve(
    __dirname,
    '../../../shared/fixtures/sample_transactions_aug_2025.json'
  );
  const sample = JSON.parse(fs.readFileSync(fixturePath, 'utf-8'));
  return { txns: sample };
}

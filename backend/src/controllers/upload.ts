import { Router } from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { parseUploadedMock } from '../services/parsing.js';
export const uploadRouter = Router();
const upload = multer();
uploadRouter.post('/', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({error:'file missing'});
  const parsed = parseUploadedMock(req.file.buffer);
  const outPath = path.resolve('./data/last_upload.json');
  fs.writeFileSync(outPath, JSON.stringify(parsed, null, 2));
  res.json({ ok:true, txns_count: parsed.txns.length, data_preview: parsed.txns.slice(0,3) });
});
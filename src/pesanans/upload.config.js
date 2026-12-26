import { UnprocessableEntityException } from '@nestjs/common';
import { existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { extname } from 'node:path';
import { diskStorage } from 'multer';

const UPLOAD_DIR = 'uploads/pesanans';
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.pdf'];

mkdirSync(UPLOAD_DIR, { recursive: true });

export function deleteStoredFoto(filePath) {
  if (filePath && existsSync(filePath)) unlinkSync(filePath);
}

function fileError(message) {
  return new UnprocessableEntityException({ message, errors: { foto: [message] } });
}

export function validateFotoSize(file) {
  if (file && file.size > MAX_FILE_SIZE) {
    deleteStoredFoto(file.path);
    throw fileError('Ukuran foto maksimal 5 MB.');
  }
}

export const pesananFotoOptions = {
  storage: diskStorage({
    destination: UPLOAD_DIR,
    filename: (request, file, callback) => {
      const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      callback(null, name + extname(file.originalname).toLowerCase());
    },
  }),
  fileFilter: (request, file, callback) => {
    const ext = extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      return callback(fileError('Tipe file foto tidak diizinkan (gunakan jpg, jpeg, png, webp, atau pdf).'), false);
    }
    callback(null, true);
  },
};

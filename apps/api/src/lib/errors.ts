export class HttpError extends Error {
  constructor(public status: number, message: string, public code = 'ERROR') {
    super(message);
  }
}

export const badRequest = (m: string, code = 'BAD_REQUEST') => new HttpError(400, m, code);
export const unauthorized = (m = 'Belum login') => new HttpError(401, m, 'UNAUTHORIZED');
export const forbidden = (m = 'Akses ditolak') => new HttpError(403, m, 'FORBIDDEN');
export const notFound = (m = 'Tidak ditemukan') => new HttpError(404, m, 'NOT_FOUND');
export const conflict = (m: string) => new HttpError(409, m, 'CONFLICT');
export const tooMany = (m = 'Terlalu sering, coba lagi nanti') => new HttpError(429, m, 'RATE_LIMITED');

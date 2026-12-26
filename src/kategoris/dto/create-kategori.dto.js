import { Transform } from 'class-transformer';
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);

export class CreateKategoriDto {
  @Transform(trim)
  @IsString({ message: 'Nama kategori harus berupa teks' })
  @IsNotEmpty({ message: 'Nama kategori wajib diisi' })
  @MaxLength(150, { message: 'Nama kategori maksimal 150 karakter' })
  nama_kategori;

  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Deskripsi harus berupa teks' })
  deskripsi;

  @IsOptional()
  @IsIn(['Rendah', 'Sedang', 'Tinggi', 'Kritis'], { message: 'Prioritas harus Rendah, Sedang, Tinggi, atau Kritis' })
  tingkat_prioritas;

  @IsOptional()
  @Transform(({ value }) => (value !== undefined && value !== '' ? Number(value) : value))
  @IsInt({ message: 'Tarif mulai harus berupa angka bulat' })
  @Min(5000, { message: 'Tarif mulai minimal Rp 5.000' })
  tarif_mulai;
}

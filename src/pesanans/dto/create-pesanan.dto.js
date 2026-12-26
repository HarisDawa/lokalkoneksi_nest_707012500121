import { Transform } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);

export class CreatePesananDto {
  @Transform(({ value }) => Number(value))
  @IsInt({ message: 'Kategori jasa wajib dipilih' })
  @Min(1, { message: 'Kategori jasa tidak valid' })
  kategori_id;

  @Transform(trim)
  @IsString({ message: 'Nama pemesan harus berupa teks' })
  @IsNotEmpty({ message: 'Nama pemesan wajib diisi' })
  @MaxLength(150, { message: 'Nama pemesan maksimal 150 karakter' })
  nama_pemesan;

  @Transform(trim)
  @IsString({ message: 'Alamat lokasi harus berupa teks' })
  @IsNotEmpty({ message: 'Alamat lokasi wajib diisi' })
  @MaxLength(200, { message: 'Alamat lokasi maksimal 200 karakter' })
  lokasi_alamat;

  @Transform(trim)
  @IsString({ message: 'Keterangan kebutuhan harus berupa teks' })
  @IsNotEmpty({ message: 'Keterangan kebutuhan wajib diisi' })
  keterangan;

  @IsOptional()
  @Transform(({ value }) => (value !== undefined && value !== '' ? Number(value) : value))
  @IsInt({ message: 'Estimasi tarif harus berupa angka' })
  @Min(10000, { message: 'Estimasi tarif minimal Rp 10.000' })
  estimasi_tarif;
}

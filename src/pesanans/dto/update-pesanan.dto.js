import { Transform } from 'class-transformer';
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);

export class UpdatePesananDto {
  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Alamat lokasi harus berupa teks' })
  @IsNotEmpty({ message: 'Alamat lokasi tidak boleh kosong' })
  @MaxLength(200, { message: 'Alamat lokasi maksimal 200 karakter' })
  lokasi_alamat;

  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Keterangan kebutuhan harus berupa teks' })
  @IsNotEmpty({ message: 'Keterangan kebutuhan tidak boleh kosong' })
  keterangan;

  @IsOptional()
  @Transform(({ value }) => (value !== undefined && value !== '' ? Number(value) : value))
  @IsInt({ message: 'Estimasi tarif harus berupa angka' })
  @Min(10000, { message: 'Estimasi tarif minimal Rp 10.000' })
  estimasi_tarif;

  @IsOptional()
  @IsIn(['Menunggu Konfirmasi', 'Mitra Menuju Lokasi', 'Selesai'], {
    message: 'Status harus Menunggu Konfirmasi, Mitra Menuju Lokasi, atau Selesai',
  })
  status;

  @IsOptional()
  @IsIn(['PATCH'])
  _method;

  @IsOptional()
  @IsIn(['0', '1'])
  remove_foto;
}

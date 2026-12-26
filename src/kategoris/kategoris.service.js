import { ConflictException, Dependencies, Injectable, NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { KategoriJasa } from './kategori.entity';

@Injectable()
@Dependencies(getRepositoryToken(KategoriJasa))
export class KategorisService {
  constructor(kategorisRepository) {
    this.kategorisRepository = kategorisRepository;
  }

  findAll() {
    return this.kategorisRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id) {
    const kat = await this.kategorisRepository.findOne({ where: { id: Number(id) } });
    if (!kat) throw new NotFoundException('Kategori jasa tidak ditemukan');
    return kat;
  }

  async create(data) {
    const exists = await this.kategorisRepository.findOne({ where: { nama_kategori: data.nama_kategori } });
    if (exists) throw new ConflictException('Nama kategori jasa sudah terdaftar');
    const kat = this.kategorisRepository.create({
      nama_kategori: data.nama_kategori,
      deskripsi: data.deskripsi || null,
      tingkat_prioritas: data.tingkat_prioritas || 'Sedang',
      tarif_mulai: data.tarif_mulai ?? 35000,
    });
    return this.kategorisRepository.save(kat);
  }

  async remove(id) {
    const kat = await this.findOne(id);
    await this.kategorisRepository.remove(kat);
    return { message: 'Kategori jasa berhasil dihapus' };
  }
}

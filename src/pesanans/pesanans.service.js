import { Dependencies, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { getRepositoryToken } from '@nestjs/typeorm';
import { existsSync } from 'node:fs';
import { KategoriJasa } from '../kategoris/kategori.entity';
import { PesananJasa } from './pesanan.entity';
import { deleteStoredFoto } from './upload.config';

@Injectable()
@Dependencies(getRepositoryToken(PesananJasa), getRepositoryToken(KategoriJasa), ConfigService)
export class PesanansService {
  constructor(pesanansRepository, kategorisRepository, config) {
    this.pesanansRepository = pesanansRepository;
    this.kategorisRepository = kategorisRepository;
    this.config = config;
  }

  toResponse(item) {
    const appUrl = this.config.get('APP_URL') || 'http://localhost:3000';
    return {
      id: item.id,
      kategori_id: item.kategori_id,
      user_id: item.user_id,
      nama_pemesan: item.nama_pemesan,
      lokasi_alamat: item.lokasi_alamat,
      keterangan: item.keterangan,
      estimasi_tarif: item.estimasi_tarif,
      status: item.status,
      foto_name: item.foto_name,
      foto_url: item.foto_path ? `${appUrl}/api/pesanans/${item.id}/foto` : null,
      created_at: item.created_at,
      updated_at: item.updated_at,
      kategori: item.kategori
        ? {
            id: item.kategori.id,
            nama_kategori: item.kategori.nama_kategori,
            tingkat_prioritas: item.kategori.tingkat_prioritas,
          }
        : null,
      user: item.user ? { id: item.user.id, name: item.user.name, email: item.user.email } : null,
    };
  }

  async findEntity(id) {
    const item = await this.pesanansRepository.findOne({
      where: { id: Number(id) },
      relations: { kategori: true, user: true },
    });
    if (!item) throw new NotFoundException('Pesanan jasa tidak ditemukan');
    return item;
  }

  async findOwned(id, userId) {
    const item = await this.findEntity(id);
    if (item.user_id !== Number(userId)) {
      throw new ForbiddenException('Anda tidak memiliki izin untuk mengubah pesanan jasa ini');
    }
    return item;
  }

  async findAll() {
    const list = await this.pesanansRepository.find({
      relations: { kategori: true, user: true },
      order: { created_at: 'DESC' },
    });
    return list.map((i) => this.toResponse(i));
  }

  async findOne(id) {
    return this.toResponse(await this.findEntity(id));
  }

  async create(data, userId, file) {
    const kategori = await this.kategorisRepository.findOne({ where: { id: Number(data.kategori_id) } });
    if (!kategori) {
      deleteStoredFoto(file?.path);
      throw new NotFoundException('Kategori jasa tidak ditemukan');
    }
    const created = await this.pesanansRepository.save(
      this.pesanansRepository.create({
        kategori_id: kategori.id,
        user_id: Number(userId),
        nama_pemesan: data.nama_pemesan,
        lokasi_alamat: data.lokasi_alamat,
        keterangan: data.keterangan,
        estimasi_tarif: data.estimasi_tarif ?? kategori.tarif_mulai ?? 50000,
        status: 'Menunggu Konfirmasi',
        foto_name: file ? file.originalname : null,
        foto_path: file ? file.path : null,
      }),
    );
    return this.findOne(created.id);
  }

  async update(id, data, userId, file) {
    let item;
    try {
      item = await this.findOwned(id, userId);
    } catch (error) {
      deleteStoredFoto(file?.path);
      throw error;
    }
    if (data.lokasi_alamat !== undefined) item.lokasi_alamat = data.lokasi_alamat;
    if (data.keterangan !== undefined) item.keterangan = data.keterangan;
    if (data.estimasi_tarif !== undefined) item.estimasi_tarif = data.estimasi_tarif;
    if (data.status !== undefined) item.status = data.status;

    if (file) {
      deleteStoredFoto(item.foto_path);
      item.foto_name = file.originalname;
      item.foto_path = file.path;
    } else if (data.remove_foto === '1') {
      deleteStoredFoto(item.foto_path);
      item.foto_name = null;
      item.foto_path = null;
    }

    await this.pesanansRepository.save(item);
    return this.findOne(item.id);
  }

  async remove(id, userId) {
    const item = await this.findOwned(id, userId);
    deleteStoredFoto(item.foto_path);
    await this.pesanansRepository.remove(item);
    return { message: 'Pesanan jasa berhasil dihapus' };
  }

  async findFoto(id) {
    const item = await this.findEntity(id);
    if (!item.foto_path || !existsSync(item.foto_path)) {
      throw new NotFoundException('Foto lampiran pesanan tidak ditemukan');
    }
    return item;
  }
}

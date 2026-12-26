import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { PesananJasa } from '../pesanans/pesanan.entity';

@Entity('kategori_jasa')
export class KategoriJasa {
  @PrimaryGeneratedColumn()
  id;

  @Column({ type: 'varchar', length: 150, unique: true })
  nama_kategori;

  @Column({ type: 'text', nullable: true })
  deskripsi;

  @Column({ type: 'varchar', length: 40, default: 'Sedang' })
  tingkat_prioritas;

  @Column({ type: 'int', default: 35000 })
  tarif_mulai;

  @CreateDateColumn()
  created_at;

  @UpdateDateColumn()
  updated_at;

  @OneToMany(() => PesananJasa, (pesanan) => pesanan.kategori)
  pesanans;
}

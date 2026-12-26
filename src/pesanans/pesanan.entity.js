import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { KategoriJasa } from '../kategoris/kategori.entity';
import { User } from '../users/user.entity';

@Entity('pesanan_jasa')
export class PesananJasa {
  @PrimaryGeneratedColumn()
  id;

  @Column({ type: 'int' })
  kategori_id;

  @Column({ type: 'int' })
  user_id;

  @Column({ type: 'varchar', length: 150 })
  nama_pemesan;

  @Column({ type: 'varchar', length: 200 })
  lokasi_alamat;

  @Column({ type: 'text' })
  keterangan;

  @Column({ type: 'int', default: 50000 })
  estimasi_tarif;

  @Column({ type: 'varchar', length: 50, default: 'Menunggu Konfirmasi' })
  status;

  @Column({ type: 'varchar', length: 255, nullable: true })
  foto_name;

  @Column({ type: 'varchar', length: 255, nullable: true })
  foto_path;

  @CreateDateColumn()
  created_at;

  @UpdateDateColumn()
  updated_at;

  @ManyToOne(() => KategoriJasa, (kategori) => kategori.pesanans, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'kategori_id' })
  kategori;

  @ManyToOne(() => User, (user) => user.pesanans, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user;
}

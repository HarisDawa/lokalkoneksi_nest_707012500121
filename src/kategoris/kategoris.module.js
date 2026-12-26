import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { KategoriJasa } from './kategori.entity';
import { KategorisController } from './kategoris.controller';
import { KategorisService } from './kategoris.service';

@Module({
  imports: [TypeOrmModule.forFeature([KategoriJasa]), AuthModule],
  controllers: [KategorisController],
  providers: [KategorisService],
  exports: [TypeOrmModule],
})
export class KategorisModule {}

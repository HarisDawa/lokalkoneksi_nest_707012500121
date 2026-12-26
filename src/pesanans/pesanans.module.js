import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { KategorisModule } from '../kategoris/kategoris.module';
import { PesananJasa } from './pesanan.entity';
import { PesanansController } from './pesanans.controller';
import { PesanansService } from './pesanans.service';

@Module({
  imports: [TypeOrmModule.forFeature([PesananJasa]), KategorisModule, AuthModule],
  controllers: [PesanansController],
  providers: [PesanansService],
})
export class PesanansModule {}

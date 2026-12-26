import { Bind, Body, Controller, Delete, Dependencies, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { validationPipe } from '../common/validation.pipe';
import { CreateKategoriDto } from './dto/create-kategori.dto';
import { KategorisService } from './kategoris.service';

@Controller('kategoris')
@Dependencies(KategorisService)
export class KategorisController {
  constructor(kategorisService) {
    this.kategorisService = kategorisService;
  }

  @Get()
  findAll() {
    return this.kategorisService.findAll();
  }

  @Get(':id')
  @Bind(Param('id'))
  findOne(id) {
    return this.kategorisService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @Bind(Body(validationPipe(CreateKategoriDto)))
  create(body) {
    return this.kategorisService.create(body);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @Bind(Param('id'))
  remove(id) {
    return this.kategorisService.remove(id);
  }
}

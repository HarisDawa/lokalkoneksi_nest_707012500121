import {
  Bind,
  Body,
  Controller,
  Delete,
  Dependencies,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { resolve } from 'node:path';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { validationPipe } from '../common/validation.pipe';
import { CreatePesananDto } from './dto/create-pesanan.dto';
import { UpdatePesananDto } from './dto/update-pesanan.dto';
import { PesanansService } from './pesanans.service';
import { pesananFotoOptions, validateFotoSize } from './upload.config';

@Controller('pesanans')
@Dependencies(PesanansService)
export class PesanansController {
  constructor(pesanansService) {
    this.pesanansService = pesanansService;
  }

  @Get()
  findAll() {
    return this.pesanansService.findAll();
  }

  @Get(':id')
  @Bind(Param('id'))
  findOne(id) {
    return this.pesanansService.findOne(id);
  }

  @Get(':id/foto')
  @Bind(Param('id'), Res())
  async showFoto(id, response) {
    const item = await this.pesanansService.findFoto(id);
    response.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(item.foto_name)}"`);
    return response.sendFile(resolve(item.foto_path));
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('foto', pesananFotoOptions))
  @Bind(Req(), Body(validationPipe(CreatePesananDto)), UploadedFile())
  create(request, body, file) {
    validateFotoSize(file);
    return this.pesanansService.create(body, request.user.sub, file);
  }

  @Post(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('foto', pesananFotoOptions))
  @Bind(Req(), Param('id'), Body(validationPipe(UpdatePesananDto)), UploadedFile())
  updateFromForm(request, id, body, file) {
    validateFotoSize(file);
    return this.pesanansService.update(id, body, request.user.sub, file);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('foto', pesananFotoOptions))
  @Bind(Req(), Param('id'), Body(validationPipe(UpdatePesananDto)), UploadedFile())
  update(request, id, body, file) {
    validateFotoSize(file);
    return this.pesanansService.update(id, body, request.user.sub, file);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @Bind(Req(), Param('id'))
  remove(request, id) {
    return this.pesanansService.remove(id, request.user.sub);
  }
}

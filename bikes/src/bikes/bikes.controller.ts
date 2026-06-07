import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
  BadRequestException, // 🛠️ Añadido para manejar el error de archivo faltante
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { BikesService } from './bikes.service';
import { CreateBikeDto } from './dto/create-bike.dto';
import { UpdateBikeDto } from './dto/update-bike.dto';

@Controller('bikes')
export class BikesController {
  constructor(private readonly bikesService: BikesService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('foto', {
      storage: diskStorage({
        destination: './uploads/images',
        filename: (req, file, cb) => {
          // Reemplaza espacios en blanco para evitar problemas en URLs futuras
          const cleanName = file.originalname.replace(/\s+/g, '-');
          const nombre = `${Date.now()}-${cleanName}`;
          cb(null, nombre);
        },
      }),
    }),
  )
  create(
    @UploadedFile() foto: Express.Multer.File,
    @Body() createBikeDto: CreateBikeDto,
  ) {
    // 🛠️ Validación: Si no subieron ninguna foto, frena la ejecución aquí
    if (!foto) {
      throw new BadRequestException('La foto de la bicicleta es obligatoria.');
    }

    // Al validar arriba, TypeScript ya sabe con certeza que 'foto.filename' es un 'string' puro
    return this.bikesService.create(createBikeDto, foto.filename);
  }

  @Get()
  findAll() {
    return this.bikesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bikesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBikeDto: UpdateBikeDto,
  ) {
    return this.bikesService.update(id, updateBikeDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bikesService.remove(id);
  }
}

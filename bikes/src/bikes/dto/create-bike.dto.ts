import { IsNotEmpty, IsString } from 'class-validator';

export class CreateBikeDto {
  @IsString()
  @IsNotEmpty()
  marca: string;

  @IsString()
  @IsNotEmpty()
  modelo: string;

  @IsString()
  @IsNotEmpty()
  color: string;
}
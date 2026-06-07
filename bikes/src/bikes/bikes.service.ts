import { Injectable } from '@nestjs/common';
import { CreateBikeDto } from './dto/create-bike.dto';
import { UpdateBikeDto } from './dto/update-bike.dto';
import { Bike } from './entities/bike.entity';

@Injectable()
export class BikesService {
  private bikes: Bike[] = [];

  create(createBikeDto: CreateBikeDto, foto: string) {
    const bike: Bike = {
      id: this.bikes.length + 1,
      ...createBikeDto,
      foto: `http://10.44.177.38:3000/uploads/images/${foto}`,
    };
    this.bikes.push(bike);
    return bike;
  }

  findAll() {
    return this.bikes;
  }

  findOne(id: number) {
    return this.bikes.find((bike) => bike.id === id);
  }

  update(id: number, updateBikeDto: UpdateBikeDto) {
    const bike = this.findOne(id);
    if (!bike) return null;
    Object.assign(bike, updateBikeDto);
    return bike;
  }

  remove(id: number) {
    this.bikes = this.bikes.filter((bike) => bike.id !== id);
    return { mensaje: 'Bike eliminada' };
  }
}

import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateLocationParams, UpdateLocationParams } from "src/params/types";
import { Repository } from "typeorm";
import { Location } from "../../typeorm/entities";

@Injectable()
export class LocationService {
  constructor(
    @InjectRepository(Location)
    private readonly locationRepository: Repository<Location>
  ) {}

  getLocation(id: number) {
    const loc = this.locationRepository.findOneBy({ id });
    if (!loc) throw new NotFoundException(`Location with id=${id} not found`);
    return loc;
  }

  createLocation(locationDetails: CreateLocationParams) {
    const newLocation = this.locationRepository.create({
      ...locationDetails,
      latitude: Number(locationDetails.latitude),
      longitude: Number(locationDetails.longitude),
      orderId: String(locationDetails.orderId),
      riderId: String(locationDetails.riderId),
    });

    return this.locationRepository.save(newLocation);
  }

  updateLocation(id: number, updateLocation: UpdateLocationParams) {
    return this.locationRepository.update({ id }, { ...updateLocation });
  }
}

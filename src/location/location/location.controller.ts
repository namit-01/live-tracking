import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from "@nestjs/common";
import { CreateLocationDto } from "src/dto/location.dto";
import { LocationService } from "./location.service";
import { UpdateLocation } from "src/dto/updateLocation.dto";

@Controller("location")
export class LocationController {
  constructor(private locationService: LocationService) {}

  @Post()
  createLocation(@Body() createLocationDto: CreateLocationDto) {
    console.log("LocationController loaded");
    return this.locationService.createLocation(createLocationDto);
  }

  @Get(":id")
  getLocation(@Param("id", ParseIntPipe) id: number) {
    return this.locationService.getLocation(id);
  }

  @Put(":id")
  updateLocation(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateLocationDto: UpdateLocation
  ) {
    return this.locationService.updateLocation(id, updateLocationDto);
  }
}

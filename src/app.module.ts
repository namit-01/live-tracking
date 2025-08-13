import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Location } from "./typeorm/entities"; // import actual file
import { LocationModule } from "./location/location/location.module"; // ✅ import module

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "mysql",
      host: "localhost",
      port: 3306,
      username: "root",
      password: "root",
      database: "livelocation",
      entities: [Location],
      synchronize: true,
    }),
    LocationModule, // ✅ register here so routes get loaded
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

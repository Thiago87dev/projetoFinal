import { Module } from "@nestjs/common";
import { CalcsController } from "./calcs.controller";
import { CalcsService } from "./calcs.service";
import { PrismaModule } from "src/prisma/prisma.module";

@Module({
  imports:[PrismaModule],
  controllers:[CalcsController],
  providers:[CalcsService]
})

export class CalcsModule {}
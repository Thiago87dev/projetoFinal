import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CalcsModule } from 'src/calcs/calcs.module';

@Module({
  imports: [CalcsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

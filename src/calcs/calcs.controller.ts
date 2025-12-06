import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CalcsService } from './calcs.service';
import { CreateCalcDto } from './dto/create-calc-dto';
import { UpdateCalcDto } from './dto/update-calc-dto';

@Controller('calcs')
export class CalcsController {
  constructor(private readonly calcsService: CalcsService) {}

  @Get()
  findAllCalcs() {
    return this.calcsService.findAll();
  }

  @Get(':id')
  findOneCalc(@Param('id', ParseIntPipe) id: number) {
    return this.calcsService.findOne(id);
  }

  @Post()
  createOneCalc(@Body() body:CreateCalcDto){
    return this.calcsService.create(body)
  }

  @Patch(':id')
  updateCalc(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCalcDto
  ){
    return this.calcsService.update(id, body)
  }

  @Delete(':id')
  deleteCalc(@Param('id', ParseIntPipe) id: number){
    return this.calcsService.delete(id)
  }
}

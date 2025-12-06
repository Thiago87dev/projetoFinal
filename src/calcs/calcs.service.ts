import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCalcDto } from './dto/create-calc-dto';
import { UpdateCalcDto } from './dto/update-calc-dto';

@Injectable()
export class CalcsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const allCalcs = await this.prisma.calc.findMany();
    return allCalcs;
  }

  async findOne(id: number) {
    const calc = await this.prisma.calc.findFirst({
      where: { id },
    });
    if (!calc) {
      throw new HttpException('Calculo não encontrado', HttpStatus.NOT_FOUND);
    }
    return calc;
  }

  async create(body: CreateCalcDto) {
    let result: number;
    switch (body.operator) {
      case '+':
        result = body.num1 + body.num2;
        break;
      case '-':
        result = body.num1 - body.num2;
        break;
      case '*':
        result = body.num1 * body.num2;
        break;
      case '/':
        if (body.num2 === 0) {
          throw new HttpException('Divisão por zero', HttpStatus.BAD_REQUEST);
        }
        result = result = body.num1 / body.num2;
        break;
      default:
        throw new HttpException('Operador invalido', HttpStatus.BAD_REQUEST);
    }

    const newCalc = await this.prisma.calc.create({
      data: {
        num1: body.num1,
        operator: body.operator,
        num2: body.num2,
        result,
      },
    });
    return newCalc
  }

  async update(id: number, body: UpdateCalcDto){
    const existing = await this.prisma.calc.findUnique({where:{id}})
    if(!existing){
      throw new HttpException('Calculo não encontrado', HttpStatus.NOT_FOUND)
    }

    const num1 = body.num1 !== undefined ? body.num1 : existing.num1
    const num2 = body.num2 !== undefined ? body.num2 : existing.num2
    const operator = body.operator !== undefined ? body.operator : existing.operator
    let result: number;
    switch (operator) {
      case '+':
        result = num1 + num2;
        break;
      case '-':
        result = num1 - num2;
        break;
      case '*':
        result = num1 * num2;
        break;
      case '/':
        if (num2 === 0) {
          throw new HttpException('Divisão por zero', HttpStatus.BAD_REQUEST);
        }
        result = result = num1 / num2;
        break;
      default:
        throw new HttpException('Operador invalido', HttpStatus.BAD_REQUEST);
    }
    const updatedCalc = await this.prisma.calc.update({
      where:{id},
      data: {
        num1: body.num1,
        operator: body.operator,
        num2: body.num2,
        result
      }
    })
    return updatedCalc
  }

  async delete(id: number){
    const deletedCalc = await this.prisma.calc.delete({
      where:{id}
    }).catch(() => {
      throw new HttpException('Calculo não encontrado', HttpStatus.NOT_FOUND)
    })
    return `Calculo com o id: ${deletedCalc.id} apagado com sucesso`
  }
}

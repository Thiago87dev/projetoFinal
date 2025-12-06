import { IsNotEmpty, IsNumber, IsString, MaxLength } from 'class-validator';

export class CreateCalcDto {
  @IsNumber()
  @IsNotEmpty()
  readonly num1: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1, { message: 'Envie apenas o operador' })
  readonly operator: string;

  @IsNumber()
  @IsNotEmpty()
  readonly num2: number;
}

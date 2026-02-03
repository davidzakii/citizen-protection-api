import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'user@example.com', required: true })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123', required: true })
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'david', required: true })
  @IsNotEmpty()
  @IsString()
  name: string;
}

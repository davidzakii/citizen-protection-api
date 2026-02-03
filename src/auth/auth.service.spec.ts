import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { Role } from '@prisma/client';

describe('AuthService', () => {
  let service: AuthService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: { user: { create: jest.fn() } } },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should hash the password and create user without returning password', async () => {
    const dto = {
      email: 'test@example.com',
      password: '123456',
      name: 'david',
    };

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const createdUser = {
      id: '1',
      email: dto.email,
      name: dto.name,
      password: hashedPassword,
      role: Role.STUDENT, // or whatever default Role you use
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    (jest.spyOn(bcrypt, 'hash') as jest.Mock).mockResolvedValue(hashedPassword);
    const createUserMock = jest
      .spyOn(prisma.user, 'create')
      .mockResolvedValue(createdUser);

    const result = await service.signUp(dto);

    expect(bcrypt.hash).toHaveBeenCalledWith(dto.password, 10);
    expect(createUserMock).toHaveBeenCalledWith({
      data: {
        email: dto.email,
        password: hashedPassword,
        name: dto.name,
      },
    });
    expect(result).toEqual({
      id: '1',
      email: dto.email,
      name: dto.name,
      role: Role.STUDENT,
      createdAt: expect.any(Date),
      updatedAt: expect.any(Date),
    });
  });
});

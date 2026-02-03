import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // يحذف أي بيانات مش موجودة في DTO
      forbidNonWhitelisted: true, // يرمي Error لو فيه بيانات زيادة
      transform: true, // لو عايز البيانات تتحول للـ DTO أوتوماتيك
    }),
  );
  app.useGlobalFilters(new AllExceptionsFilter());
  const config = new DocumentBuilder()
    .setTitle('LearnX API')
    .setDescription('Documentation for LearnX Educational Platform')
    .setVersion('1.0')
    .addBearerAuth() // لدعم توثيق JWT في Swagger
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap().catch((error) => {
  console.error('Error during application bootstrap:', error);
});

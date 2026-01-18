import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
import { useContainer, ValidationError } from 'class-validator';
import * as fs from 'fs';
import * as yaml from 'js-yaml';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      exceptionFactory: (errors: ValidationError[]) => {
        const formattedErrors = formatErrors(errors);
        return new BadRequestException({
          statusCode: 400,
          message: 'Validation failed',
          errors: formattedErrors,
        });
      },
    }),
  );

  // swagger
  const files = fs.readFileSync('src/swagger/swagger.yaml', 'utf8');
  const document: OpenAPIObject = yaml.load(files) as OpenAPIObject;

  SwaggerModule.setup('docs', app, document, {});

  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

const formatErrors = (errors: ValidationError[], parentField = '') => {
  let results: any[] = [];

  errors.forEach((error) => {
    const fieldName = parentField
      ? `${parentField}.${error.property}`
      : error.property;

    if (error.constraints) {
      results.push({
        field: fieldName,
        errors: Object.values(error.constraints),
      });
    }

    if (error.children && error.children.length > 0) {
      results = results.concat(formatErrors(error.children, fieldName));
    }
  });

  return results;
};

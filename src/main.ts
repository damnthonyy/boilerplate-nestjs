import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Boilerplate NestJS')
    .setDescription('Boilerplate NestJS API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  
  const document = SwaggerModule.createDocument(app, config);


  SwaggerModule.setup('api/docs', app, document, {
    jsonDocumentUrl: 'swagger/yaml',
    swaggerOptions: {
      persistAuthorization: true,
    }
  });


  await app.listen(process.env.PORT ?? 3000);

  console.log('\n==============================================');
  console.log(`Server   : http://localhost:${process.env.PORT ?? 3000}`);
  console.log(`Swagger  : http://localhost:${process.env.PORT ?? 3000}/api/docs`);

  // for swagger json documentation
  console.log(`Swagger YAML: http://localhost:${process.env.PORT ?? 3000}/swagger/yaml`);

  console.log('==============================================\n');
}
bootstrap();

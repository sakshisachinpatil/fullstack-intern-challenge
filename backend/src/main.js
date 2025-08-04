require('reflect-metadata');
require('dotenv').config();
const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('./app.module');

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 👇 Enable CORS
  app.enableCors();

  await app.listen(3000);
  console.log('🚀 Server running at http://localhost:3000');
}
bootstrap();

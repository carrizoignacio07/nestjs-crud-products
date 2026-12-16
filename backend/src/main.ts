import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  console.log('[BOOT] Starting NestJS', {
    nodeEnv: process.env.NODE_ENV,
    databaseUrlConfigured: Boolean(process.env.DATABASE_URL),
    portConfigured: Boolean(process.env.PORT),
  });

  try {
    console.log('[BOOT] AppModule imported');
    const app = await NestFactory.create(AppModule);

    console.log('[BOOT] NestJS created');
    app.setGlobalPrefix('api');

    const config = new DocumentBuilder()
      .setTitle('CRUD Products')
      .setDescription('CRUD Products')
      .setVersion('1.0')
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);

    app.enableCors();
    const port = Number(process.env.PORT) || 3000;

    await app.listen(port, '0.0.0.0');

    console.log('[BOOT] HTTP server listening');
    console.log(`NestJS listening on port ${port}`);
  } catch (error) {
    console.error('[BOOT] Fatal startup error:', error);
    throw error;
  }
}

await bootstrap();

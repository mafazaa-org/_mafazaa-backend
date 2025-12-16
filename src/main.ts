import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
	const app = await NestFactory.create(AppModule, {cors: true});
	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
		}),
	);
	const options = new DocumentBuilder()
		.setTitle('Mafazaa Backend API')
		.setDescription('This is documentation to Mafazaa backend API')
		.setVersion('1.0')
		.addBearerAuth()
		.build();
	const document = SwaggerModule.createDocument(app, options);
	SwaggerModule.setup('api-doc', app, document);
	await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

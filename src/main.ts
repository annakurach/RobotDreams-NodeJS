import { NestFactory } from '@nestjs/core';
import { AppModule } from './core/app/app.module';
import { ConfigService } from '@nestjs/config';
import { addSwaggerConfiguration } from './core/swagger';
import { RequestMethod, VersioningType } from '@nestjs/common';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    app.setGlobalPrefix('api', {
        exclude: [
            { path: 'health/ready', method: RequestMethod.GET },
            { path: 'health/live', method: RequestMethod.GET },
        ],
    });

    app.enableVersioning({
        type: VersioningType.URI,
    });

    const configService = app.get(ConfigService);

    const port = configService.get<number>('app.port', 3000);
    const environment = configService.get<string>('app.env');
    const service = configService.get<string>('app.serviceName');

    await addSwaggerConfiguration(app, port);

    await app.listen(port);

    console.log(`Server for ${service} running on port ${port} on ${environment} environment ...`);
}

bootstrap().catch((error: unknown) => console.error(error));

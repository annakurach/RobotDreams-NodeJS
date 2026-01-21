import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { APP_VERSION } from '../app/constants';

export function addSwaggerConfiguration(app: INestApplication<any>, port: number): void {
    const config = new DocumentBuilder()
        .setTitle('Robot Dreams NodeJS PRO')
        .setDescription('Robot Dreams NodeJS PRO project API specification')
        .setVersion(APP_VERSION)
        .addServer(`http://127.0.0.1:${port}`, 'Local server address')
        .build();

    const document = SwaggerModule.createDocument(app, config);

    SwaggerModule.setup(`api/v1/docs`, app, document);
}

import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { APP_VERSION } from '../app/constants';
import * as fs from 'fs/promises';
import * as yaml from 'js-yaml';

export async function addSwaggerConfiguration(app: INestApplication<any>, port: number): Promise<void> {
    const config = new DocumentBuilder()
        .setTitle('Robot Dreams NodeJS PRO')
        .setDescription('Robot Dreams NodeJS PRO project API specification')
        .setVersion(APP_VERSION)
        .addServer(`http://127.0.0.1:${port}`, 'Local server address')
        .build();

    let document = SwaggerModule.createDocument(app, config);

    SwaggerModule.setup(`api/v1/docs`, app, document);

    const { openapi, info, ...others } = document;

    document = { openapi, info, ...others };

    const specificationPath = './specification';

    await fs
        .access(specificationPath, fs.constants.F_OK)
        .then(() => console.log('Specification folder already exists.'))
        .catch(async () => {
            await fs.mkdir(specificationPath, { recursive: true });
        });

    // eslint-disable-next-line @typescript-eslint/no-unsafe-call,@typescript-eslint/no-unsafe-member-access
    await fs.writeFile('./specification/api.yaml', <string>yaml.dump(document, { noRefs: true }), 'utf-8');
}

import * as process from 'node:process';

import { Configuration } from './configuration.interface';

export const configuration = (): Configuration => {
    return <Configuration>{
        app: {
            env: process.env.NODE_ENV || 'development',
            port: process.env.SERVER_PORT,
            serviceName: process.env.SERVICE_NAME || 'RobotDreams NodeJS PRO service',
        },
        database: {
            type: process.env.DATABASE_TYPE,
            port: process.env.DATABASE_PORT,
            host: process.env.DATABASE_HOST,
            name: process.env.DATABASE_NAME,
            user: process.env.DATABASE_USER,
            password: process.env.DATABASE_PASSWORD,
        },
    };
};

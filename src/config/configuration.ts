import * as process from 'node:process';

import { Configuration } from './configuration.interface';

export const configuration = (): Configuration => {
    return <Configuration>{
        app: {
            env: process.env.NODE_ENV || 'development',
            port: process.env.SERVER_PORT,
            serviceName: process.env.SERVICE_NAME || 'RobotDreams NodeJS PRO service',
        },
    };
};

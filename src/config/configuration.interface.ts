export interface AppConfiguration {
    env: string;
    port: string;
    serviceName: string;
}

export interface Configuration {
    app: AppConfiguration;
}

import { Controller, Get } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { HealthCheck, HealthCheckService } from '@nestjs/terminus';

@Controller('health')
export class HealthController {
    constructor(private readonly health: HealthCheckService) {}

    @Get('ready')
    @HealthCheck()
    @ApiOperation({
        summary: 'Readiness probe',
    })
    public readiness(): Record<string, any> {
        return this.health.check([(): Record<string, any> => ({ app: { status: 'up' } })]);
    }

    @Get('live')
    @HealthCheck()
    @ApiOperation({
        summary: 'Liveness probe',
    })
    public liveness(): Record<string, any> {
        return this.health.check([]);
    }
}

import { EntityManager, EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export abstract class BaseRepository<T extends ObjectLiteral> {
    protected constructor(
        protected readonly entity: EntityTarget<T>,
        protected readonly repository: Repository<T>,
    ) {}

    protected repo(manager?: EntityManager): Repository<T> {
        return manager ? manager.getRepository<T>(this.entity) : this.repository;
    }
}

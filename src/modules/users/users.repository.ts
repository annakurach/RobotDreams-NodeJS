import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Brackets, Repository } from 'typeorm';
import { FindByFilterInterface } from './interfaces/find-by-filter.interface';
import { Paginated } from '../catalog/interfaces/paginated.interface';

@Injectable()
export class UsersRepository {
    constructor(@InjectRepository(User) private readonly repository: Repository<User>) {}

    public async find(filter: FindByFilterInterface): Promise<Paginated<User>> {
        const limit = Math.min(Math.max(filter.limit || 10, 1), 100);
        const offset = Math.max(filter.offset || 0, 0);

        const query = this.repository.createQueryBuilder('user');

        if (filter.q) {
            query.andWhere(
                new Brackets((qb) => {
                    qb.where('user.email ILIKE :q', { q: `%${filter.q?.trim()}%` })
                        .orWhere('user.firstName ILIKE :q', { q: `%${filter.q?.trim()}%` })
                        .orWhere('user.lastName ILIKE :q', { q: `%${filter.q?.trim()}%` });
                }),
            );
        }

        if (filter.role) {
            query.andWhere('user.role = :role', { role: filter.role });
        }

        if (filter.isActive !== undefined) {
            query.andWhere('user.isActive = :isActive', { isActive: filter.isActive });
        }

        query.orderBy('user.lastName', 'ASC').skip(offset).take(limit);

        const [items, total] = await query.getManyAndCount();

        return { items, total, limit, offset };
    }

    public async findById(id: string): Promise<User | null> {
        return await this.repository.findOne({ where: { id } });
    }

    public async save(user: Partial<User>): Promise<User> {
        return await this.repository.save(user);
    }

    public async update(id: string, user: Partial<User>): Promise<void> {
        await this.repository.update({ id }, user);
    }

    public async delete(id: string): Promise<void> {
        await this.repository.delete(id);
    }

    public async findByEmail(email: string): Promise<User | null> {
        return await this.repository.findOne({ where: { email } });
    }
}

import { ConflictException, Injectable } from '@nestjs/common';
import { UsersRepository } from '../users.repository';
import { User } from '../user.entity';
import { FindByFilterInterface } from '../interfaces/find-by-filter.interface';
import { UserInterface } from '../interfaces/user.interface';
import { Paginated } from '../../catalog/interfaces/paginated.interface';
import { PasswordHasherService } from './password-hasher.service';

@Injectable()
export class UsersService {
    constructor(
        private readonly repository: UsersRepository,
        private readonly hasherService: PasswordHasherService,
    ) {}

    public async create(data: UserInterface): Promise<User> {
        const existingUser: User | null = await this.repository.findByEmail(data.email);

        if (existingUser) {
            throw new ConflictException('User with this email already exists!');
        }

        const hashedPassword: string = await this.hasherService.hashPassword(data.password);

        return this.repository.save({ ...data, passwordHash: hashedPassword });
    }

    public async list(filter: FindByFilterInterface): Promise<Paginated<User>> {
        return await this.repository.find(filter);
    }

    public async findById(id: string): Promise<User> {
        const existing: User | null = await this.repository.findById(id);

        if (!existing) {
            throw new Error('User not found');
        }

        return existing;
    }

    public async update(id: string, data: UserInterface): Promise<User> {
        const existing: User | null = await this.repository.findById(id);

        if (!existing) {
            throw new Error('User not found');
        }

        const hashedPassword: string = await this.hasherService.hashPassword(data.password);

        await this.repository.update(id, { ...data, passwordHash: hashedPassword });

        return this.findById(id);
    }

    public async delete(id: string): Promise<void> {
        const existing: User | null = await this.repository.findById(id);

        if (!existing) {
            throw new Error('User not found');
        }

        await this.repository.delete(id);
    }
}

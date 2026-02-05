import { UserRole } from '../enums/user-role.enum';

export interface UserInterface {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role?: UserRole;
    isActive?: boolean;
}

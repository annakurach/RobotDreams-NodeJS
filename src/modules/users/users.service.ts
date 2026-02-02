import { Injectable } from '@nestjs/common';
import { User } from './interfaces/user.interface';

@Injectable()
export class UsersService {
    public list(): User[] {
        // TODO:: FOR LESSON1 ONLY! It is going to be changed!
        return [
            <User>{ id: '52e7fac6e4ae1adc09000005', firstName: 'John', lastName: 'Doe' },
            <User>{ id: '5785ff2f3c1eaf576d8b456d', firstName: 'Will', lastName: 'Smith' },
            <User>{ id: '587ca8c33d1eaf92608b4567', firstName: 'Dave', lastName: 'Pitt' },
        ];
    }
}

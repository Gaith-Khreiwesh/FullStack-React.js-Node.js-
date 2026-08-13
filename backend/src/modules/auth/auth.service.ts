import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { User } from '../users/user.schema';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async register(createUserDto: CreateUserDto): Promise<User> {
    return this.usersService.create(createUserDto);
  }

  async login(phone: string): Promise<{ user: User; token: string }> {
    if (!phone) {
      throw new BadRequestException('Phone is required');
    }
    const users = await this.usersService.findAll();
    const user = users.find((u) => u.phone === phone);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    // Return a dummy/mock token for Step 1
    return {
      user,
      token: `mock-jwt-token-for-${user._id}`,
    };
  }
}

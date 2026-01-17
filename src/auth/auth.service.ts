import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcrypt';
import { USER_ROLE_ENUM } from 'src/user/entities/user.entity';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private jwtService: JwtService,
  ) {}
  async validate(email: string, password: string) {
    const user = await this.userService.findOneByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid user credentials!');
    const isPasswordMatch: boolean = await compare(password, user.password);
    if (!isPasswordMatch)
      throw new UnauthorizedException('Invalid user credentials!');
    return { id: user.id, email: user.email, role: user.role };
  }

  async login(userId: string, role: USER_ROLE_ENUM) {
    return { access_token: this.jwtService.sign({ sub: userId, role }) };
  }

  register(data: RegisterDto) {
    return this.userService.create(data);
  }
}

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcrypt';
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
    return { id: user.id, email: user.email };
  }

  async login(userId: string) {
    return { access_token: this.jwtService.sign({ sub: userId }) };
  }

  register(data: RegisterDto) {
    return this.userService.create(data);
  }
}

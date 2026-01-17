import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from 'src/user/user.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './strategies/passport-jwt.strategy';
import { LocalStrategy } from './strategies/passport-local.strategies';
import { IsEmailUniqueConstraints } from './validators/is-email-unique.validator';

@Module({
  imports: [
    UserModule,
    JwtModule.register({
      secret: 'secret',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  providers: [
    AuthService,
    LocalStrategy,
    JwtStrategy,
    IsEmailUniqueConstraints,
  ],
  controllers: [AuthController],
})
export class AuthModule {}

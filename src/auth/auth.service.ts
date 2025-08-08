import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from '../users/dto/create-user.dto';
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Contraseña incorrecta');
    }
    const { password, ...result } = user;
    return result;
  }

  async login(user: any) {
    if (!user || !user.email) {
      throw new UnauthorizedException('Usuario no válido para generar token');
    }
    
    const payload = { 
      email: user.email, 
      sub: user.id,
      role: user.role
    };
    
    return {
      message: 'Login exitoso',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(createUserDto: CreateUserDto) {
    const userExists = await this.usersService.findOneByEmail(createUserDto.email);
    if (userExists) {
      throw new UnauthorizedException('El email ya está registrado');
    }

    const userToCreate = {
      ...createUserDto,
      role: undefined
    };

    return this.usersService.create(userToCreate);
  }
}
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import { UserRole } from './users/user.entity';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
  const usersService = app.get(UsersService);
  const adminExists = await usersService.findOneByEmail('johnny@gmail.com');
  if (!adminExists) {
    await usersService.create({
      email: 'johnny@gmail.com',
      password: 'johnny123',
      name: 'Johnny Morales',
      role: UserRole.ADMIN,
    });
    console.log('Usuario admin creado');
  }
}
bootstrap();
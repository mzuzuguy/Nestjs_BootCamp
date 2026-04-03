import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('role/:role')
  getUsersByRole(@Param('role') role: string) {
    return this.usersService.getUserRole(role);
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.usersService.getUserById(Number(id));
  }

  @Get()
  getAllUsers() {
    return this.usersService.getAllUsers();
  }
}
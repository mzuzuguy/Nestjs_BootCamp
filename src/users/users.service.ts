import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    private users = [
{ id: 1, name: 'Alice Banda', email: 'alice@library.com', role: 'admin' },
{ id: 2, name: 'Bob Phiri', email: 'bob@library.com', role: 'member' },
{ id: 3, name: 'Carol Tembo', email: 'carol@library.com', role: 'member' },
{ id: 4, name: 'David Mwale', email: 'david@library.com', role: 'admin' },
    ];

    getAllUsers() {
        return this.users;
    }
    getUserById(id: number) {
    const user = this.users.find(u => u.id === id);
    if (!user) {
      return { message: 'User not found' };
    }
    return user;
  }

  getUserRole(role: string) {
    const result = this.users.filter(u => u.role === role);
    if (result.length === 0) {
      return { message: 'No users found with this role.'};
    }
    return result;
  }

}

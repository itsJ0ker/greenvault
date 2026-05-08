import { sheetsService } from './SheetsService';
import { User } from '@/types';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

const SHEET_NAME = 'USERS';

export const UserService = {
  async getAll(): Promise<User[]> {
    return await sheetsService.getRows<User>(SHEET_NAME);
  },

  async getByEmail(email: string): Promise<User | undefined> {
    const users = await this.getAll();
    return users.find(u => u.email === email);
  },

  async createUser(user: Omit<User, 'id' | 'created_at' | 'last_login'>): Promise<void> {
    const hashedPassword = await bcrypt.hash(user.password_hash, 10);
    const newUser = {
      ...user,
      id: uuidv4(),
      password_hash: hashedPassword,
      created_at: new Date().toISOString(),
      last_login: '',
      status: 'Active',
    };
    await sheetsService.addRow(SHEET_NAME, newUser);
  },

  async updateLastLogin(id: string): Promise<void> {
    await sheetsService.updateRow(SHEET_NAME, 'id', id, {
      last_login: new Date().toISOString()
    });
  }
};

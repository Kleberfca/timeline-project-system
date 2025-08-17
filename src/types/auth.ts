/**
 * Tipos relacionados à autenticação e usuários
 */

import { BaseEntity, UserType } from './common';

export interface User extends BaseEntity {
  email: string;
  name: string;
  user_type: UserType;
}

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  user_type?: UserType;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignUpData {
  email: string;
  password: string;
  name: string;
  user_type: UserType;
}

export interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
}

export interface AuthContextType {
  user: AuthUser | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  signUp: (data: SignUpData) => Promise<void>;
  loading: boolean;
  error: string | null;
}
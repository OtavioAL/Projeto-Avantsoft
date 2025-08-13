import { api } from '../../services/api';

type UserProps = {
  email: string;
  password: string;
};

export type LoginUserResponse = {
  token: string;
  user: {
    name: string;
    email: string;
    id: string;
    createdAt: Date;
  };
};

export async function login({ email, password }: UserProps): Promise<LoginUserResponse> {
  return {
    token: 'token-teste',
    user: {
      name: 'John Doe',
      email,
      id: '1234',
      createdAt: new Date(),
    },
  };
}

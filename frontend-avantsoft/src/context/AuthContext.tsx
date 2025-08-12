'use client';

import React, { useCallback, useEffect } from 'react';
import { createContext, useContext, useState } from 'react';
import { getUser, removeUser, saveUser } from '../storage/storageUser';
import {
  storageAuthTokenGet,
  storageAuthTokenRemove,
  storageAuthTokenSave,
} from '../storage/storageAuthToken';
import { api } from '../services/api';
import { useMutation } from '@tanstack/react-query';
import { login } from '../services/sigin';
// import { toast } from 'react-toastify';
import { IPropsErrosRequest } from '../interface/errors-request';

type User = {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
};

type AuthContextType = {
  user: User;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
  isLoadingUserStorageData: boolean;
};

const AuthContext = createContext({} as AuthContextType);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User>({} as User);
  const [isLoadingUserStorageData, setIsLoadingUserStorageData] = useState(true);
  const { mutate: mutateUserLogin } = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      // toast.success('Login successful!');
      storageUserAndTokenSave(data.user, data.token);
      setUser(data.user);
    },
    onError: (error: IPropsErrosRequest) => {
      if (error?.response?.data?.message) {
        // toast.error(error?.response?.data?.message);
        return;
      }
      if (error.message) {
        // toast.error(`auth: ${error.message}`);
        return;
      }
      // toast.error('Bad Request');
    },
  });

  async function signOut() {
    setUser({} as User);
    removeUser();
    storageAuthTokenRemove();
    window.location.replace('/login');
  }

  async function storageUserAndTokenSave(userData: User, token: string) {
    try {
      setIsLoadingUserStorageData(true);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      saveUser(userData);
      storageAuthTokenSave({ token });
      setUser(userData);
    } catch (error) {
      throw error;
    } finally {
      setIsLoadingUserStorageData(false);
    }
  }

  async function userAndTokenUpdate(userData: User, token: string) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    setUser(userData);
  }

  async function signIn(email: string, password: string) {
    const userData: User = {
      id: 'uahdiuhasdiansna',
      name: 'John Doe',
      email,
      createdAt: new Date(),
    };

    saveUser(userData);
    storageAuthTokenSave({ token: 'sdwewfef' });
    setUser(userData);

    window.location.replace('/dashboard');
    // mutateUserLogin({ email, password });
  }

  const loadUserData = useCallback(async () => {
    setIsLoadingUserStorageData(true);
    try {
      const userLogged = await getUser();
      const { token } = await storageAuthTokenGet();

      if (token && userLogged) {
        userAndTokenUpdate(userLogged, token);
      }
    } catch (error) {
      throw error;
    } finally {
      setIsLoadingUserStorageData(false);
    }
  }, []);

  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  return (
    <AuthContext.Provider value={{ user, signOut, signIn, isLoadingUserStorageData }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

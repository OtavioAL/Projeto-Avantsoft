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
import { IPropsErrosRequest } from '../interface/errors-request';
import { toast } from 'react-toastify';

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
  isLoadingLogin: boolean;
};

const AuthContext = createContext({} as AuthContextType);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User>({} as User);
  const [isLoadingUserStorageData, setIsLoadingUserStorageData] = useState(true);
  const { mutate: mutateUserLogin, isPending: isLoadingLogin } = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      storageUserAndTokenSave(data.user, data.token);
      setUser(data.user);
      window.location.replace('/dashboard');
    },
    onError: (error: IPropsErrosRequest) => {
      if (error?.response?.data?.message) {
        toast.error(error?.response?.data?.message);
        return;
      }
    },
  });

  async function signOut() {
    setUser({} as User);
    removeUser();
    storageAuthTokenRemove();
    window.location.replace('/');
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
    mutateUserLogin({ email, password });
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
    <AuthContext.Provider
      value={{ user, signOut, signIn, isLoadingUserStorageData, isLoadingLogin }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

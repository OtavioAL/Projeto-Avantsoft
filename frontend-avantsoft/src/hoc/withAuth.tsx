'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import Spinner from '@/components/Spinner';

export function withAuth<P extends object>(Component: React.ComponentType<P>) {
  const AuthenticatedComponent = (props: P) => {
    const { user, isLoadingUserStorageData } = useAuth();

    const router = useRouter();

    useEffect(() => {
      if (!isLoadingUserStorageData && !user?.id) {
        router.push('/');
      }
    }, [isLoadingUserStorageData, user, router]);

    if (isLoadingUserStorageData || !user?.id) {
      return <Spinner />;
    }

    return <Component {...props} />;
  };

  AuthenticatedComponent.displayName = `withAuth(${Component.displayName || Component.name || 'Component'})`;

  return AuthenticatedComponent;
}

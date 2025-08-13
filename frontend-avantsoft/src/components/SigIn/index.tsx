'use client';

import React from 'react';
import Typography from '@mui/material/Typography';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SignInForm, signInSchema } from '@/validators/sigin';
import { Card, SignInContainer } from './styles';
import { SignInFormInputs } from '../SignInForm';
import { useAuth } from '@/context/AuthContext';

export default function SignIn() {
  const { signIn, isLoadingLogin } = useAuth();

  const { formState, handleSubmit, register } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '', remember: false },
  });

  const onSubmit: SubmitHandler<SignInForm> = (data) => {
    signIn(data.email, data.password);
  };

  return (
    <>
      <SignInContainer direction="column" justifyContent="space-between">
        <Card variant="outlined">
          <Typography
            component="h1"
            variant="h4"
            sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
          >
            Entrar
          </Typography>

          <SignInFormInputs
            onSubmit={handleSubmit(onSubmit)}
            errors={formState.errors}
            register={register}
            isLoading={isLoadingLogin}
          />
        </Card>
      </SignInContainer>
    </>
  );
}

'use client';

import React from 'react';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SignInForm, signInSchema } from '@/validators/sigin';
import { Card, SignInContainer } from './styles';
import { Divider } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import FacebookIcon from '@mui/icons-material/Facebook';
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

          <Divider>Ou</Divider>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => alert('Sign in with Google')}
              startIcon={<GoogleIcon />}
            >
              Entrar com Google
            </Button>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => alert('Sign in with Facebook')}
              startIcon={<FacebookIcon />}
            >
              Entrar com Facebook
            </Button>
            <Typography sx={{ textAlign: 'center' }}>
              Ainda não tem uma conta?{' '}
              <Link href="/sign-up" variant="body2" sx={{ alignSelf: 'center' }}>
                Cadastre-se
              </Link>
            </Typography>
          </Box>
        </Card>
      </SignInContainer>
    </>
  );
}

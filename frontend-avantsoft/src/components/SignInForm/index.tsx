import { Button, TextField, Box, FormControl, FormLabel } from '@mui/material';
import { FieldErrors, UseFormHandleSubmit, UseFormRegister } from 'react-hook-form';
import { SignInForm } from '@/validators/sigin';

interface SignInFormProps {
  onSubmit: ReturnType<UseFormHandleSubmit<SignInForm>>;
  errors?: FieldErrors<SignInForm>;
  isLoading?: boolean;
  register: UseFormRegister<SignInForm>;
}

export const SignInFormInputs = ({ onSubmit, errors, isLoading, register }: SignInFormProps) => {
  return (
    <Box
      component="form"
      method="post"
      onSubmit={onSubmit}
      noValidate
      sx={{
        mt: 1,
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        gap: 2,
      }}
    >
      <FormControl>
        <FormLabel htmlFor="email">Email</FormLabel>
        <TextField
          id="email"
          type="email"
          placeholder="exemplo@email.com"
          autoComplete="email"
          autoFocus
          required
          fullWidth
          variant="outlined"
          error={!!errors?.email}
          helperText={errors?.email?.message}
          color={errors?.email ? 'error' : 'primary'}
          {...register('email')}
        />
      </FormControl>

      <FormControl>
        <FormLabel htmlFor="password">Senha</FormLabel>
        <TextField
          error={!!errors?.password}
          helperText={errors?.password?.message}
          placeholder="••••••"
          type="password"
          id="password"
          autoComplete="current-password"
          required
          fullWidth
          variant="outlined"
          color={errors?.password ? 'error' : 'primary'}
          {...register('password')}
        />
      </FormControl>

      <Button type="submit" fullWidth variant="contained" disabled={isLoading}>
        {isLoading ? 'Entrando...' : 'Entrar'}
      </Button>
    </Box>
  );
};

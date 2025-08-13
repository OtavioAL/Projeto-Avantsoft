import React, { ReactNode, MouseEvent, JSX } from 'react';
import { LoadingButton, LoadingButtonProps } from '@mui/lab';
import theme from '@/theme/theme';

interface Props extends LoadingButtonProps {
  handleSubmit?: () => void;
  loading?: boolean;
  disabled?: boolean;
  height?: string;
  typeButton?: 'primary' | 'secondary' | 'outline' | 'link';
  children?: ReactNode;
  type?: 'button' | 'submit';
  width?: string;
  maxWidth?: string;
  isDanger?: boolean;
}

export const Button = ({
  handleSubmit,
  loading,
  disabled,
  height = '40px',
  typeButton = 'primary',
  children,
  type = 'button',
  width = 'auto',
  maxWidth = 'none',
  isDanger = false,
  ...props
}: Props): JSX.Element => {
  const optionsType = {
    primary: {
      color: theme.palette.grey[100],
      background: isDanger ? theme.palette.error.main : theme.palette.primary.main,
    },
    secondary: {
      color: theme.palette.primary.main,
      background: theme.palette.secondary.main,
    },
    outline: {
      color: theme.palette.primary.main,
      background: 'transparent',
    },
    link: {
      color: theme.palette.primary.main,
      background: 'transparent',
    },
  };

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (handleSubmit) {
      handleSubmit();
    }
    if (props.onClick) {
      props.onClick(e);
    }
  };

  return (
    <LoadingButton
      sx={{
        height,
        width,
        maxWidth,
        fontWeight: 700,
        padding: '0 2rem',
        textTransform: 'none',
        color: optionsType[typeButton].color,
        background: optionsType[typeButton].background,
        transition: '0.3s',
        border: typeButton === 'outline' ? `1px solid ${theme.palette.primary.main}` : 'none',

        '&:hover': {
          border: typeButton === 'outline' ? `1px solid ${theme.palette.primary.main}` : 'none',

          color: optionsType[typeButton].color,
          background: optionsType[typeButton].background,

          filter: 'brightness(0.8)',
        },

        '&:disabled': {
          backgroundColor: theme.palette.grey[400],
        },
      }}
      onClick={handleClick}
      loading={loading}
      disabled={disabled}
      type={type}
      {...props}
    >
      {children}
    </LoadingButton>
  );
};

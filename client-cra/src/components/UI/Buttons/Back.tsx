import { Button, ButtonProps, IconButton, IconButtonProps } from '@mui/material';
import { BiArrowBack } from 'react-icons/bi';

type Props =
  | ({
      onlyIcon: true;
    } & IconButtonProps)
  | ({ onlyIcon?: undefined } & ButtonProps);

function BackButton({ onlyIcon, children, ...rest }: Props) {
  if (onlyIcon) {
    return (
      <IconButton title='Go back' {...rest}>
        <BiArrowBack />
      </IconButton>
    );
  }
  return (
    <Button {...(rest as any)} title='Go back' startIcon={<BiArrowBack />}>
      {children}
    </Button>
  );
}

export default BackButton;

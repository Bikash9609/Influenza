import { useMediaQuery, useTheme } from '@mui/material';
import { SnackbarOptions, useSnackbar as useReactSimpleSnackbar } from 'react-simple-snackbar';

interface SuccessSnackbarProps {
  title: string;
  duration?: number;
}

interface UseSnackBarProps {
  options?: SnackbarOptions;
}

function useSnackbar({ options }: UseSnackBarProps = {}) {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  const [openSnackbar, closeSnackbar] = useReactSimpleSnackbar({
    ...options,
    position: isMdUp ? 'bottom-left' : 'top-center',
  });

  const triggerSnack = ({ title, duration = 2000 }: SuccessSnackbarProps) => {
    openSnackbar(title, duration);
  };

  const destroySnack = () => {
    closeSnackbar();
  };

  return { triggerSnack, destroySnack };
}

export default useSnackbar;

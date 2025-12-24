import { useMediaQuery, useTheme } from '@mui/material';

function useChatResponsiveness() {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  return { isMdUp };
}

export default useChatResponsiveness;

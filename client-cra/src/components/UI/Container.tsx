import React from 'react';

import {
  ContainerProps,
  Container as MuiContainer,
  styled,
  useMediaQuery,
  useTheme,
} from '@mui/material';

type Props = ContainerProps;

export function Container({ children, ...rest }: Props) {
  const theme = useTheme();
  const isMdDown = useMediaQuery(theme.breakpoints.down('md'));
  return (
    <StyledContainer disableGutters={isMdDown} {...rest}>
      {children}
    </StyledContainer>
  );
}

const StyledContainer = styled(MuiContainer)``;

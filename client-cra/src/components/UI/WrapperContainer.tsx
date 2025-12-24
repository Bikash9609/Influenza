import React from 'react';

import { Container, ContainerProps, useMediaQuery, useTheme } from '@mui/material';

interface WrapperContainerProps extends Omit<ContainerProps, 'children'> {
  children: ((isMdDown: boolean) => ContainerProps['children']) | ContainerProps['children'];
}

export function WrapperContainer({ children, ...rest }: WrapperContainerProps) {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down('md'));
  return (
    <Container disableGutters={matches} {...rest}>
      {typeof children === 'function' ? children(matches) : children}
    </Container>
  );
}

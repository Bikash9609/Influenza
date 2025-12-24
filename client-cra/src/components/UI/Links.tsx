import React from 'react';

import { styled } from '@mui/material';
import { LinkProps, Link as RouterLink } from 'react-router-dom';

const StyledLink = styled(RouterLink)<{ underline?: boolean }>`
  text-decoration: ${({ underline }) => (underline ? 'underline' : 'none')};
  color: ${({ theme }) => theme.typography.body1.color};
`;

export const Link = React.forwardRef(
  (
    {
      newTab,
      href,
      underline,
      ...props
    }: Omit<LinkProps, 'to'> & { href: LinkProps['to']; newTab?: boolean; underline?: boolean },
    ref?: any
  ) => {
    return (
      <StyledLink
        {...props}
        to={href}
        preventScrollReset={props.preventScrollReset || true}
        {...(newTab && { target: '_blank', rel: 'noreferrer noopener' })}
        underline={underline}
        ref={ref}
      />
    );
  }
);

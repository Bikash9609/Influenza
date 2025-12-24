import React from 'react';

import { Alert, AlertProps, Box, styled } from '@mui/material';

type Props = AlertProps;

export function Base({ ...props }: Props) {
  return (
    <BoxStyled>
      <AlertStyled variant='filled' {...props}>
        {props.children}
      </AlertStyled>
    </BoxStyled>
  );
}
export default Base;

const BoxStyled = styled(Box)`
  border-radius: 1rem;
  position: relative;
  width: 100%;

  &::before {
    border-radius: 1rem;
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0.7; /* Adjust the opacity as needed */
    backdrop-filter: blur(10px);
  }
`;

const AlertStyled = styled(Alert)`
  width: 100%;
  border-radius: 1rem;
  height: 100%;
  position: relative;
  z-index: 1; /* Ensure content is above the pseudo-element */
  color: ${(props) => props.theme.typography.body1.color};

  &.MuiAlert-filledInfo {
    background: linear-gradient(to right, #2196f3, #4caf50);
    color: white;
    backdrop-filter: blur(10px);
  }
  &.MuiAlert-filledError {
    background: linear-gradient(to right, #ff6b6b, #ff4848);
    color: white;
    backdrop-filter: blur(10px);
  }
  &.MuiAlert-filledSuccess {
    background: linear-gradient(to right, #5dbb63, #36a74e);
    color: white;
    backdrop-filter: blur(10px);
  }
  &.MuiAlert-filledWarning {
    background: linear-gradient(to right, #ffd166, #ffab00);
    color: black;
    backdrop-filter: blur(10px);
  }
`;

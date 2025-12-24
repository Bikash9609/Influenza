import { css, styled } from '@mui/material';

import { ButtonWithLoader } from './WithLoader';

export interface DenseButtonProps {
  disablePadding?: boolean;
  smallIcon?: boolean;
}

export const DenseButton = styled(ButtonWithLoader)<DenseButtonProps>`
  && {
    &.MuiButtonBase-root {
      padding: 0.4em 1.5em;
      max-height: 2.8em;
      height: 100%;

      ${({ disablePadding }) =>
        disablePadding &&
        css`
          padding: 0.5em 0.8em;
          max-height: 2em;
        `}

      ${({ smallIcon }) =>
        smallIcon &&
        css`
          & .MuiButton-startIcon {
            width: 0.9em;
          }
        `}
    }
  }
`;

import React from 'react';

import {
  ToggleButtonGroup as MuiToggleButtonGroup,
  ToggleButton,
  ToggleButtonGroupProps,
  styled,
} from '@mui/material';

type Props = ToggleButtonGroupProps & {
  options: { value: string; label: string }[];
};

function ToggleButtonGroup({ options, ...rest }: Props) {
  return (
    <ToggleButtonGroupStyled color='primary' exclusive aria-label='Platform' {...rest}>
      {options.map((item) => (
        <ToggleButton key={item.value} value={item.value}>
          {item.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroupStyled>
  );
}

export default ToggleButtonGroup;

const ToggleButtonGroupStyled = styled(MuiToggleButtonGroup)`
  justify-content: flex-end;
  margin-bottom: 1rem;
  width: max-content;
  box-shadow: 0 2px 3px #00000023;

  & .MuiToggleButton-root {
    padding: 0.4rem 1rem;
    border: none;
    outline: none;
    box-shadow: none;
    background-color: white;
    text-transform: capitalize;
    background-color: #f8f9fc;
    border: 1px solid transparent;

    &:hover {
      background-color: #abddf7 !important;
    }

    &.Mui-selected {
      background-color: #e2f5ff;
    }
  }
`;

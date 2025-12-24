import React from 'react';

import {
  Box,
  SxProps,
  TextareaAutosize,
  TextareaAutosizeProps,
  colors,
  styled,
} from '@mui/material';

import { CircularProgressWithLabel } from './CircularProgressWithLabel';

type TextAreWithLimitProps = TextareaAutosizeProps & { maxLength: number; sx?: SxProps };

export const TextAreaWithLimit = React.forwardRef(
  ({ maxLength, ...rest }: TextAreWithLimitProps, ref: TextareaAutosizeProps['ref']) => {
    return (
      <Box width='100%' sx={{ position: 'relative' }}>
        <TextAreaInput {...rest} ref={ref} />
        <Box sx={{ position: 'absolute', zIndex: 1, right: '10px', bottom: '10px' }}>
          <CircularProgressWithLabel
            value={typeof rest.value === 'string' ? rest.value.length : 0}
            maxValue={maxLength}
          />
        </Box>
      </Box>
    );
  }
);

const TextAreaInput = styled(TextareaAutosize)`
  font-size: 1.2rem;
  min-height: 25px;
  max-height: 110px;
  font-family: Roboto, Helvetica, Arial, sans-serif;
  resize: none;
  outline: none;
  margin-top: 24px;
  border: 1px solid #ccc;
  background-color: ${colors.blueGrey[50]};
  padding: 15px;
  border-radius: 0.5em;
  width: 100%;

  &:hover {
    outline: 1px solid #39a2db;
  }
  &:focus {
    outline: 1px solid #2f8bbc;
  }
`;

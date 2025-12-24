import { Button, Stack, styled } from '@mui/material';

import { Option } from '@components/SearchItem/ActionsMenu';

import { postMoreOptions } from './mappings';

interface Props {
  onClick: (opt: Option) => void;
  allowDeactivate: boolean;
}
export function SearchItemHoverActions({ onClick, allowDeactivate }: Props) {
  return (
    <HoverStackWrapper direction='row' justifyContent='flex-start' alignItems='center'>
      {postMoreOptions.map((item) => (
        <Button
          startIcon={item.icon}
          key={item.value}
          onClick={() => onClick(item)}
          variant='text'
          color={item.value === 'deactivate' ? 'error' : 'inherit'}
          disabled={item.value === 'deactivate' && !allowDeactivate}
        >
          {item.title}
        </Button>
      ))}
    </HoverStackWrapper>
  );
}

export const HoverStackWrapper = styled(Stack)`
  display: none;
  position: absolute;
  z-index: 11;
  bottom: 0.45em;
  right: 0.1em;
  background-color: white;
  box-shadow: rgba(100, 100, 111, 0.09) 0px 7px 29px 0px;
  border: 1px solid #eee;
  border-radius: 0.5rem;

  & .MuiButton-root {
    padding: 0.7em 1em;
    border-radius: 0;
    /* color: #fff;
    opacity: 0.85;
    &:hover {
      opacity: 1;
    } */
  }
`;

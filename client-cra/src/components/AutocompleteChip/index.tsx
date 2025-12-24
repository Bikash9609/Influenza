import * as React from 'react';

import CheckIcon from '@mui/icons-material/Check';
import { useAutocomplete } from '@mui/material';

import Loader from '@components/Loader';

import { InputWrapper, Listbox, MaxLimitMsg, Root, StyledTag } from './styles';

interface AutocompleteProps {
  options: AutocompleteOption[];
  inputValue: string;
  onTextChange: (val: string) => void;
  onSelectionChange: (selected: AutocompleteOption[]) => void;
  defaultValue?: (AutocompleteOption | AutocompleteOption)[];
  selectedOptions?: AutocompleteOption[];
  isLoading?: boolean;
}

export default function CustomizedHook({
  onTextChange,
  inputValue,
  options = [],
  onSelectionChange,
  defaultValue,
  selectedOptions = undefined,
  isLoading,
}: AutocompleteProps) {
  const {
    getRootProps,
    getInputProps,
    getTagProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
    value,
    inputValue: textInputVal,
    focused,
    setAnchorEl,
  } = useAutocomplete({
    id: 'autocomplete-common',
    defaultValue,
    multiple: true,
    options,
    getOptionLabel: (option) => (typeof option === 'string' ? option : option.title),
    inputValue,
    freeSolo: true,
    autoHighlight: true,
    value: selectedOptions,
    autoComplete: true,
    onInputChange: (_e, value, _reason) => onTextChange(value),
    onChange: (_e, value, _reason) => onSelectionChange(value as AutocompleteOption[]),
  });

  return (
    <Root>
      <div {...getRootProps()}>
        <InputWrapper
          ref={setAnchorEl}
          className={focused ? 'focused' : ''}
          sx={{ position: 'relative' }}
        >
          {(value as unknown as AutocompleteOption[]).map((option: AutocompleteOption, index) => (
            <StyledTag {...getTagProps({ index })} key={option.value} label={option.title} />
          ))}

          <input
            {...getInputProps()}
            disabled={value.length >= 5}
            placeholder={value.length >= 5 ? undefined : 'Enter something to search...'}
          />
          {isLoading && (
            <Loader
              size={28}
              spinnerSx={{ p: 0, position: 'absolute', right: '0.65rem', top: '0.65rem' }}
            />
          )}
        </InputWrapper>
        {value.length >= 5 && (
          <MaxLimitMsg
            alignSelf={'flex-end'}
            align='right'
            width='100%'
            variant='subtitle2'
            color='GrayText'
            mt={0.5}
          >
            Maximum 5 Tags Allowed
          </MaxLimitMsg>
        )}
      </div>
      {groupedOptions.length > 0 &&
      value.length < 5 &&
      !!textInputVal.trim() &&
      textInputVal?.trim()?.length >= 3 ? (
        <Listbox {...getListboxProps()}>
          {(groupedOptions as unknown as AutocompleteOption[]).map((option, index) => (
            <li key={option.title} {...getOptionProps({ option, index })}>
              {option.isNew ? (
                <p>
                  Add <strong>{option.title}</strong>{' '}
                </p>
              ) : (
                <span>{option.title}</span>
              )}
              <CheckIcon fontSize='small' />
            </li>
          ))}
        </Listbox>
      ) : null}
    </Root>
  );
}

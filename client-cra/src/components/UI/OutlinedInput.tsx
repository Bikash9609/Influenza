import React, { ChangeEvent, useState } from 'react';

import { ErrorMessage } from '@hookform/error-message';
import {
  Autocomplete,
  Box,
  IconButton,
  AutocompleteProps as MuiAutocompletProps,
  OutlinedInput,
  OutlinedInputProps,
  TextField,
  ToggleButtonProps,
  Typography,
  colors,
  styled,
  useAutocomplete,
} from '@mui/material';
import { Control, Controller, ControllerProps, FieldErrors } from 'react-hook-form';
import { BsChevronDown, BsEye, BsEyeSlash } from 'react-icons/bs';

import { OptionsListItem } from '@helpers/generateOptions';

import { default as CustomToggleButtonGroup } from './ToggleButton';

interface CommonProps extends Partial<ControllerProps> {
  name: string;
  control: Control<any>;
  placeholder: string;
  errors: FieldErrors;
  lable?: string;
}

interface InputProps extends CommonProps {
  inputProps?: OutlinedInputProps;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

interface SelectProps extends CommonProps {
  inputProps?: OutlinedInputProps;
  options: OptionsListItem[];
}
type AutocompletProps = CommonProps & {
  inputProps?: OutlinedInputProps;
  options: OptionsListItem[];
  autocompleteProps?: MuiAutocompletProps<OptionsListItem, true, false, true>;
};

interface ToggleInputProps extends Omit<CommonProps, 'placeholder'> {
  options: SelectProps['options'];
  inputProps?: ToggleButtonProps;
  placeholder?: string;
}

const InputBoxWrapper = styled('div')`
  // For text inputs
  & .MuiInputBase-root {
    border: none;
    outline: none;
    box-shadow: none;
    background-color: ${({ theme }) => theme.palette.background.paper};
    box-sizing: border-box;
    input {
      padding: 0.8rem 1rem;
      font-size: 1rem;
    }
    &.Mui-disabled {
      input {
        cursor: not-allowed;
      }
    }

    &.MuiInputBase-adornedEnd {
      padding-right: 0 !important;
    }

    // Remove nested inputs border - example a select component as endAdornment of input
    & .MuiInputBase-root {
      background-color: ${() => colors.blueGrey[50]};
      & fieldset {
        border: none;
      }
    }
  }

  & .errorMsg {
    color: #bf1650;
    margin-top: 5px;
    font-size: 1rem;
    line-height: 1;
    padding-top: 0.5rem;
    &::before {
      display: inline;
      content: '⚠ ';
    }
  }
`;

const InputBox = styled(OutlinedInput)`
  width: 100%;
  background-color: #fff;
`;

const InputBoxTextField = styled(TextField)`
  width: 100%;
  background-color: #fff;

  & .MuiOutlinedInput-root.MuiAutocomplete-input {
    input {
      padding: 0.8rem 1rem;
    }
  }
`;

const Listbox = styled('ul')(({ theme }) => ({
  borderRadius: theme.shape.borderRadius,
  width: '100%',
  margin: 0,
  marginTop: '0.2rem',
  zIndex: 5,
  padding: 0,
  position: 'absolute',
  listStyle: 'none',
  backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#000',
  overflow: 'auto',
  maxHeight: 200,
  borderColor: 'transparent',
  boxShadow: `rgba(149, 157, 165, 0.2) 0px 8px 24px`,
  border: `1px solid ${theme.palette.mode === 'light' ? '#fff' : '#000'}`,
  '& li': {
    padding: theme.spacing(0.5),
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    borderBottom: '1px solid',
    borderColor: theme.palette.border.gray.light,
    borderRadius: theme.shape.borderRadius,
    marginLeft: theme.spacing(0.5),
    marginRight: theme.spacing(0.5),
    transition: 'all 0.1s linear',
  },
  '& li.Mui-focused': {
    backgroundColor: theme.palette.primary.main,
    color: 'white',
    cursor: 'pointer',
  },
  '& li:active': {
    backgroundColor: '#2977f5',
    color: 'white',
  },
}));

function Input({
  placeholder,
  errors,
  inputProps,
  control,
  rules,
  name,
  lable,
  onChange,
  ...controllerProps
}: InputProps) {
  const [show, setShow] = useState(false);

  const _handleToggleShow = () => {
    setShow((prev) => !prev);
  };

  return (
    <InputBoxWrapper>
      {lable && (
        <Typography
          variant='body2'
          mb='8px'
          sx={{
            fontSize: '0.95rem',
            color: 'GrayText',
            fontWeight: '600',
          }}
        >
          {lable}
        </Typography>
      )}
      <Controller
        name={name}
        control={control}
        rules={rules}
        {...controllerProps}
        render={({ field, fieldState }) => (
          <InputBox
            error={!!fieldState.error?.message}
            placeholder={placeholder}
            {...{ ...inputProps, type: show ? inputProps?.type : 'text' }}
            {...field}
            onChange={(e) => {
              field.onChange(e);
              onChange?.(e as any);
            }}
            endAdornment={
              inputProps?.endAdornment ??
              (inputProps?.type === 'password' && (
                <IconButton onClick={_handleToggleShow}>
                  {show ? <BsEye /> : <BsEyeSlash />}
                </IconButton>
              ))
            }
          />
        )}
      />
      <ErrorMessage as='p' className='errorMsg' errors={errors} name={name} />
    </InputBoxWrapper>
  );
}

export function Select({
  options,
  placeholder,
  errors,
  control,
  rules,
  name,
  lable,
  ...controllerProps
}: SelectProps) {
  const {
    getInputLabelProps,
    getRootProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
  } = useAutocomplete({
    id: 'use-autocomplete',
    options,
    getOptionLabel: (option) => option.label,
    autoSelect: true,
    isOptionEqualToValue(option, value) {
      return option.value === value.value;
    },
    autoComplete: true,
  });

  const inputProps = getInputProps();

  return (
    <Box sx={{ position: 'relative' }}>
      <InputBoxWrapper {...getRootProps}>
        {lable && (
          <Typography
            {...getInputLabelProps()}
            variant='body2'
            mb='8px'
            sx={{
              fontSize: '0.95rem',
              color: 'GrayText',
              fontWeight: '600',
            }}
          >
            {lable}
          </Typography>
        )}
        <Controller
          name={name}
          control={control}
          rules={rules}
          {...controllerProps}
          render={({ field, fieldState }) => (
            <>
              <InputBox
                error={!!fieldState.error?.message}
                placeholder={placeholder}
                inputProps={{ ...inputProps }}
                endAdornment={
                  <IconButton size='small' sx={{ mr: 1 }}>
                    <BsChevronDown />
                  </IconButton>
                }
                onChange={(e) => {
                  inputProps?.onChange?.(e as any);
                }}
              />
              {groupedOptions.length > 0 ? (
                <Listbox {...getListboxProps()}>
                  {(groupedOptions as typeof options).map((option, index) => (
                    <Typography
                      variant='body2'
                      component='li'
                      key={option.value}
                      {...getOptionProps({ option, index })}
                      onClick={(e) => {
                        const props = getOptionProps({ option, index });
                        if (props && typeof props.onClick === 'function') props.onClick(e);
                        field.onChange(option);
                      }}
                    >
                      {option.label}
                    </Typography>
                  ))}
                </Listbox>
              ) : null}
            </>
          )}
        />
        <ErrorMessage as='p' className='errorMsg' errors={errors} name={name} />
      </InputBoxWrapper>
    </Box>
  );
}

export function ToggleButtonGroup({
  options,
  errors,
  control,
  rules,
  name,
  lable,
  ...controllerProps
}: ToggleInputProps) {
  return (
    <InputBoxWrapper>
      {lable && (
        <Typography
          variant='body2'
          mb='8px'
          sx={{
            fontSize: '0.95rem',
            color: 'GrayText',
            fontWeight: '600',
          }}
        >
          {lable}
        </Typography>
      )}
      <Controller
        name={name}
        control={control}
        rules={rules}
        {...controllerProps}
        render={({ field, fieldState }) => (
          <CustomToggleButtonGroup
            sx={{ mb: 0 }}
            options={options}
            color={fieldState.error?.message ? 'error' : 'standard'}
            onChange={(_e, value) => {
              field.onChange(value);
            }}
            value={field.value}
          />
        )}
      />
      <ErrorMessage as='p' className='errorMsg' errors={errors} name={name} />
    </InputBoxWrapper>
  );
}

export function AutocompleteWithChip({
  options,
  placeholder,
  errors,
  control,
  rules,
  name,
  lable,
  autocompleteProps,
  ...controllerProps
}: AutocompletProps) {
  return (
    <InputBoxWrapper>
      {lable && (
        <Typography
          variant='body2'
          mb='8px'
          sx={{
            fontSize: '0.95rem',
            color: 'GrayText',
            fontWeight: '600',
          }}
        >
          {lable}
        </Typography>
      )}
      <Controller
        name={name}
        control={control}
        rules={rules}
        {...controllerProps}
        render={({ field, fieldState }) => (
          <>
            <Autocomplete
              multiple
              {...autocompleteProps}
              id='tags'
              options={options}
              defaultValue={[]}
              {...field}
              ChipProps={{ sx: { my: 0, fontSize: '0.9rem' }, color: 'primary' }}
              ListboxProps={{ sx: { fontSize: '0.98rem' } }}
              popupIcon={
                <IconButton size='small' sx={{ my: 0 }}>
                  <BsChevronDown />
                </IconButton>
              }
              renderInput={(params) => (
                <InputBoxTextField
                  {...params}
                  placeholder={placeholder}
                  error={!!fieldState.error?.message}
                />
              )}
            />
            <ErrorMessage as='p' className='errorMsg' errors={errors} name={name} />
          </>
        )}
      />
    </InputBoxWrapper>
  );
}

export default Input;

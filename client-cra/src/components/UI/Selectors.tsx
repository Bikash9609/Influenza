import {
  FormControl,
  FormControlProps,
  InputLabel,
  MenuItem,
  Select,
  SelectProps,
} from '@mui/material';

export type BaseSelectorMenuOption<T> = { value: T; title: string };

interface Props<T extends number | string> {
  opts: BaseSelectorMenuOption<T>[];
  value: T;
  onChange: SelectProps['onChange'];
  label?: string;
  formControl?: FormControlProps;
  selectProps?: SelectProps;
}

export function Base<T extends number | string>({
  opts,
  value,
  onChange,
  label,
  formControl,
  selectProps,
}: Props<T>) {
  return (
    <FormControl fullWidth {...formControl}>
      {label && <InputLabel id='frulow-select'>{label}</InputLabel>}
      <Select
        {...selectProps}
        labelId='frulow-select'
        id='frulow-select-input'
        value={value}
        label={label}
        onChange={onChange}
      >
        {opts.map((item) => (
          <MenuItem value={item.value} key={item.value}>
            {item.title}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

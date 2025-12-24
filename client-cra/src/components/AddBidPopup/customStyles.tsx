import { Stack, TextField, TextFieldProps } from '@mui/material';
import { styled } from '@mui/material/styles';

const ContentRoot = styled(Stack)(({ theme }) => ({
  minHeight: '50%',
  minWidth: '300px',
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  borderRadius: theme.spacing(2),
  outline: 'none',

  [theme.breakpoints.up('sm')]: {
    minWidth: '400px',
  },
}));

const DescriptionTextArea = styled(TextField)<{ width?: string | number }>(
  ({ theme, ...props }) => ({
    width: props.width || '100%',
    height: '100p%',
    outline: 'none',
    backgroundColor: '#fafafa',
    marginTop: theme.spacing(1),

    '& .MuiInputBase-input': {
      fontSize: '0.9rem',
    },
  })
);

export default { ContentRoot, DescriptionTextArea };

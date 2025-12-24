import React from 'react';

import { Box, IconButton, Typography, styled } from '@mui/material';
import { useDropzone } from 'react-dropzone';
import { BsCloudUpload } from 'react-icons/bs';

interface Props {
  onDrop: (acceptedFiles: File[]) => void;
  accept: ('img' | 'video')[] | Record<any, any>;
}

function Dropzone({ onDrop, accept }: Props) {
  let accepts: Record<string, string[]> = Array.isArray(accept) ? {} : accept;
  if (Array.isArray(accept)) {
    if (accept.includes('img')) {
      accepts = { 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'] };
    }
    if (accept.includes('video')) {
      accepts['video/mp4'] = ['.mp4'];
    }
  }

  const { getRootProps, getInputProps } = useDropzone({
    accept: accepts,
    maxFiles: 1, // Allow only one file to be uploaded at a time
    maxSize: 100 * 1024 * 1024, // 100 MB in bytes
    onDrop,
  });

  return (
    <DropzonBox {...getRootProps()}>
      <IconButton sx={{ fontSize: '5rem' }}>
        <BsCloudUpload />
      </IconButton>
      <input {...getInputProps()} />
      <p>Drag & drop a file here, or click to select a file.</p>
      <Typography variant='caption' fontWeight={500} color='GrayText'>
        Supported file type:{' '}
        {Object.values(accepts)
          .map((item) => item.join(', '))
          .join(', ')}
      </Typography>
    </DropzonBox>
  );
}

export default Dropzone;

const DropzonBox = styled(Box)(({ theme }) => ({
  width: '100%',
  border: '4px dashed #cccccc',
  borderRadius: '1rem',
  padding: '20px',
  textAlign: 'center',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: theme.palette.bg.blue.aliceBlue,
    borderColor: theme.palette.bg.blue.superBlue,
  },
}));

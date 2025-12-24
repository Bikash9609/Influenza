import React, { useCallback, useMemo, useState } from 'react';

import { Avatar, Box, Button, Modal, Stack, Typography, colors } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useDropzone } from 'react-dropzone';
import Cropper, { Area } from 'react-easy-crop';
import { AiOutlineArrowLeft } from 'react-icons/ai';

import Loader from '@components/Loader';
import { compressImage } from '@helpers/imageCompression';

import { getCroppedImage } from './utils/imageUtils';

// Types for component props
interface Props {
  onUpload: (croppedImage: File) => void;
  onCancel: () => void;
  existingUrl?: string | null;
  hideCancel?: boolean;
  dense?: boolean;
}

// Component styles
const Container = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

interface CroppedDataState {
  croppedArea: Area | null;
  croppedAreaPixels: { x: number; y: number } | null;
}

// Component
const ProfilePictureUpload: React.FC<Props> = ({
  onUpload,
  existingUrl,
  onCancel,
  hideCancel,
  dense,
}) => {
  // States
  const [image, setImage] = useState<File | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [, setCroppedImage] = useState<string | null>(null);
  const [, setCroppedFile] = useState<File | null>(null);
  const [croppedData, setCroppedData] = useState<CroppedDataState>({
    croppedArea: null,
    croppedAreaPixels: null,
  });
  const [zoom, setZoom] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleCropComplete = useCallback(
    (
      croppedArea: CroppedDataState['croppedArea'],
      croppedAreaPixels: CroppedDataState['croppedAreaPixels']
    ) => {
      setCroppedData({ croppedArea, croppedAreaPixels });
    },
    []
  );

  // Event handlers
  const handleDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (isLoading) return;
      setIsLoading(true);
      const compressedFile = await compressImage(acceptedFiles[0]);
      setImage(compressedFile);
      setIsLoading(false);
    },
    [isLoading]
  );

  const handleUploadClick = useCallback(() => {
    if (image) {
      const fileExtension = image.type.split('/')[1];
      const fileName = `profile-picture-${Date.now()}.${fileExtension}`;
      getCroppedImage(image, croppedData.croppedAreaPixels).then((blob: Blob) => {
        const croppedFile = new File([blob], fileName, {
          type: image.type,
        });

        onUpload(croppedFile);
        setCroppedFile(croppedFile);
        setCroppedImage(URL.createObjectURL(croppedFile));
        setImage(null);
      });
    }
  }, [image, croppedData.croppedAreaPixels, onUpload]);

  const handleModalClose = useCallback(() => {
    setCroppedFile(null);
    setCroppedImage(null);
    setCrop({ x: 0, y: 0 });
    setImage(null);
  }, []);

  const handleCancel = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      setCroppedFile(null);
      setCroppedImage(null);
      setCrop({ x: 0, y: 0 });
      setImage(null);
      onCancel();
    },
    [onCancel]
  );

  // Use react-dropzone hook to enable drag-and-drop
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpeg', '.jpg'],
    },
    maxFiles: 1,
    onDrop: handleDrop,
  });

  const getImagePreviewUrl = useMemo(() => {
    return image ? URL.createObjectURL(image) : undefined;
  }, [image]);

  const profilePicWidth = dense ? '6rem' : '8rem';
  // Render
  return (
    <Container sx={{ mb: 3 }}>
      {isLoading && <Loader fullScreen />}

      {!image && (
        <Stack
          alignItems='center'
          justifyContent='center'
          {...getRootProps()}
          sx={{
            border: '5px dashed #eee',
            borderColor: colors.blue[500],
            width: '100%',
            p: 3,
            borderRadius: 3,
            bgcolor: 'bg.blue.aliceBlue',
          }}
        >
          <Avatar
            src={existingUrl ?? undefined}
            sx={{ width: profilePicWidth, height: profilePicWidth, bgcolor: colors.blue[500] }}
          />
          <input {...getInputProps()} />
          <Typography textAlign='center' variant='body2' sx={{ py: 2, color: colors.blue[500] }}>
            Drag and drop an image or click the above avatar to select image
          </Typography>
          {!hideCancel && (
            <Button
              disableElevation
              variant='contained'
              color='primary'
              onClick={handleCancel}
              startIcon={<AiOutlineArrowLeft />}
            >
              Cancel
            </Button>
          )}
        </Stack>
      )}

      <Modal open={!!image} onClose={handleModalClose}>
        <Stack
          sx={{ width: '100vw', height: '100vh', bgcolor: '#232323e9' }}
          alignItems='center'
          justifyContent='center'
        >
          <Box
            sx={{
              width: '30rem',
              height: '30rem',
              position: 'relative',
              bgcolor: '#0000',
              opacity: 1,
            }}
          >
            <Cropper
              image={getImagePreviewUrl}
              crop={crop}
              cropShape='round'
              aspect={1}
              zoom={zoom}
              onZoomChange={setZoom}
              onCropChange={setCrop}
              onCropComplete={handleCropComplete}
              objectFit='auto-cover'
              style={{
                containerStyle: { opacity: 1, backgroundColor: '#2a2a3d' },
              }}
            />
            <Stack
              direction='row'
              alignItems='center'
              justifyContent='center'
              sx={{
                bgcolor: '#000',
                color: '#fff',
                position: 'absolute',
                bottom: -30,
                width: '100%',
              }}
            >
              <Button
                variant='text'
                color='error'
                sx={{
                  borderRadius: 0,
                  '&:hover': {
                    bgcolor: '#320302',
                    boxShadow: '0 10px 30px rgba(1, 50, 136, 0.207) inset',
                  },
                }}
                fullWidth
                onClick={handleModalClose}
              >
                Cancel
              </Button>
              <Button
                variant='text'
                sx={{
                  borderRadius: 0,
                  '&:hover': {
                    bgcolor: '#010648',
                    boxShadow: '0 10px 30px rgba(1, 50, 136, 0.207) inset',
                  },
                }}
                fullWidth
                onClick={handleUploadClick}
              >
                Done
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Modal>
    </Container>
  );
};

export default ProfilePictureUpload;

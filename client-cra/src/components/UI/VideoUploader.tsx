import { useState } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Typography,
  styled,
} from '@mui/material';

import { DenseButton } from './Buttons';
import Dropzone from './Dropzone';
import VideoPlayer from './VideoPlayer';

interface Props {
  handleClose: () => void;
  open: boolean;
  onSave: () => void;
}

const VideoUploader = ({ handleClose, open }: Props) => {
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [videoAspect, setVideoAspect] = useState<number>(16 / 9);

  // Function to handle file selection
  const handleFileSelect = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];

    if (file) {
      // Check if the selected file is a video (you can customize this validation)
      const fileType = file.type.split('/')[0];
      if (fileType === 'video') {
        const blobUrl = URL.createObjectURL(file);

        // Get video aspect ration
        const video = document.createElement('video');
        video.preload = 'metadata';
        video.onloadedmetadata = () => {
          const aspectRatio = video.videoWidth / video.videoHeight;
          // Set aspect ration and video
          setVideoAspect(+aspectRatio.toFixed(2));
          setSelectedVideo(blobUrl);
          setSelectedVideoFile(file);
        };
        video.src = blobUrl;
      } else {
        alert('Please select a valid video file.');
      }
    }
  };

  // Function to handle video upload (you can customize this function)
  const handleUpload = () => {
    if (selectedVideo) {
      // Perform the upload logic here (e.g., send the video to the server)
      console.log('Uploading video:', selectedVideo);
    } else {
      alert('No video selected for upload.');
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth='sm'
      fullWidth
      PaperProps={{ sx: { bgcolor: (theme) => theme.palette.common.white, minHeight: '60dvh' } }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', direction: 'row' }}>
        Upload Content
        <StyledCloseButton edge='end' color='inherit' onClick={handleClose} aria-label='close'>
          <CloseIcon />
        </StyledCloseButton>
      </DialogTitle>
      <DialogContent>
        <RootBox>
          {!selectedVideo ? (
            <Dropzone accept={['img', 'video']} onDrop={handleFileSelect} />
          ) : (
            <Stack width='100%' p={2} alignItems='center' justifyContent='center'>
              <Box width='55%'>
                <VideoPlayer
                  title={selectedVideoFile?.name ?? 'Uploaded Video Preview'}
                  src={selectedVideo}
                  aspect={videoAspect}
                />
              </Box>
            </Stack>
          )}
        </RootBox>
      </DialogContent>
      <DialogActions>
        <DenseButton onClick={handleClose} variant='text' sx={{ color: 'MenuText' }}>
          Cancel
        </DenseButton>
        <DenseButton onClick={handleUpload} variant='contained' color='primary'>
          Confirm
        </DenseButton>
      </DialogActions>
    </Dialog>
  );
};

export default VideoUploader;

const RootBox = styled(Box)``;

const StyledCloseButton = styled(IconButton)(() => ({
  marginRight: '0rem',
}));

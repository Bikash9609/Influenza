import React from 'react';

import { Box, styled } from '@mui/material';
import { MediaCommunitySkin, MediaOutlet, MediaPlayer, MediaPoster } from '@vidstack/react';
import 'vidstack/styles/community-skin/video.css';
import 'vidstack/styles/defaults.css';

interface Props {
  src: string;
  aspect: number;
  title: string;
}

const VideoPlayer = ({ title, src, aspect }: Props) => {
  return (
    <RootBox>
      <MediaPlayer
        title={title}
        src={src}
        poster={src}
        aspectRatio={aspect || 16 / 9}
        crossorigin=''
      >
        <MediaOutlet>
          <MediaPoster alt='Uploaded Video Preview' />
        </MediaOutlet>
        <MediaCommunitySkin />
      </MediaPlayer>
    </RootBox>
  );
};

export default VideoPlayer;

const RootBox = styled(Box)`
  width: 100%;
`;

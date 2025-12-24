import React, { useState } from 'react';

import { Avatar, AvatarProps, CircularProgress, CircularProgressProps } from '@mui/material';

type AvatarWithProgressProps = {
  src: string;
  size?: number;
  defaultLoading?: boolean;
  progressSize?: number;
  avatarProps: Omit<AvatarProps, 'src'>;
  circularProgressProps?: CircularProgressProps;
};

function AvatarWithProgress({
  src,
  size = 40,
  progressSize = 24,
  avatarProps,
  circularProgressProps,
  defaultLoading,
}: AvatarWithProgressProps) {
  const [loading, setLoading] = useState<boolean>(true);

  const handleLoad = () => setLoading(false);

  return (
    <div style={{ position: 'relative' }}>
      <Avatar src={src} onLoad={handleLoad} {...avatarProps} sx={{ width: size, height: size }} />
      {(defaultLoading || loading) && (
        <CircularProgress
          {...circularProgressProps}
          size={progressSize}
          style={{
            position: 'absolute',
            top: (size - progressSize) / 2,
            left: (size - progressSize) / 2,
          }}
        />
      )}
    </div>
  );
}

export default AvatarWithProgress;

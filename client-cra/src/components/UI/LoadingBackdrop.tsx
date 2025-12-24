import React, { PropsWithChildren } from 'react';

import { CircularProgress, styled } from '@mui/material';

interface Props {
  loading: boolean;
}

const WrapperDiv = styled('div')<Props>(({ loading }) => ({
  position: 'relative',
  pointerEvents: loading ? 'none' : 'auto',
}));

const OverlayDiv = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(255, 255, 255, 0.4)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: theme.zIndex.modal + 1,
}));

export const LoadingBackdrop = ({ loading, children }: PropsWithChildren<Props>) => {
  return (
    <WrapperDiv loading={loading}>
      {loading && (
        <OverlayDiv>
          <CircularProgress color='primary' />
        </OverlayDiv>
      )}
      {children}
    </WrapperDiv>
  );
};

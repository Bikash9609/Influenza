import React from 'react';

import data, { Emoji } from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { styled } from '@mui/material';

interface Props {
  set?: string;
  className?: string;
  onSelect: (emoji: Emoji & { native: string }) => void;
  width?: string | number;
}

export const EmojiPicker = ({ className, onSelect, width }: Props) => {
  const layWidth = width || 350;
  return (
    <Root className={className}>
      <Picker
        enableFrequentEmojiSort
        autoFocus
        showPreview={false}
        emojiTooltip
        showSkinTones={false}
        onEmojiSelect={onSelect}
        style={{ width: layWidth, borderRadius: 10 }}
        emojiSize={35}
        emojiButtonSize={45}
        data={data}
        perLine={window.innerWidth <= 350 ? 6 : 9}
      />
    </Root>
  );
};

export default EmojiPicker;

export const Root = styled('div')`
  width: 400px;
`;

import React, { useMemo } from 'react';

import { styled } from '@mui/material';

interface TextTruncateProps {
  text: string;
  length?: number;
  ellipsis?: string;
}

function TextTruncate({ text, length = 100, ellipsis = '...' }: TextTruncateProps) {
  const [isTruncated, setIsTruncated] = React.useState(false);

  const toggleIsTruncated = React.useCallback(() => {
    setIsTruncated(!isTruncated);
  }, [isTruncated]);

  const formattedText = useMemo(() => {
    if (text.length > length && !isTruncated) {
      return (
        <>
          <TruncatedTextBox>{text.substring(0, length)}</TruncatedTextBox>
          <ElipsisText onClick={toggleIsTruncated}>{ellipsis}</ElipsisText>
        </>
      );
    }

    return (
      <TruncatedTextBox isTruncated sx={{ whiteSpace: 'pre-line' }}>
        {text}
      </TruncatedTextBox>
    );
  }, [ellipsis, isTruncated, length, text, toggleIsTruncated]);

  return formattedText;
}

export default TextTruncate;

const TruncatedTextBox = styled('span')<{ isTruncated?: boolean }>`
  white-space: ${(props) => (props.isTruncated ? 'pre-line' : 'normal')};
`;

const ElipsisText = styled('span')`
  margin-left: 1rem;
  cursor: pointer;
`;

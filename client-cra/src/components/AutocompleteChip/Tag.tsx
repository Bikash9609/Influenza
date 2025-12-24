import React from 'react';

import CloseIcon from '@mui/icons-material/Close';

interface TagProps extends Partial<React.HTMLAttributes<never>> {
  label: string;
  onDelete?: (e: any) => void;
}

export function Tag(props: TagProps) {
  const { label, onDelete, ...other } = props;
  return (
    <div {...other}>
      <span>{label}</span>
      {onDelete && <CloseIcon onClick={onDelete} />}
    </div>
  );
}

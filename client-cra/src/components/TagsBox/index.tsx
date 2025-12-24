import { useMemo } from 'react';

import { Chip, ChipProps, Stack, Typography } from '@mui/material';

export interface FiltersChipProps {
  title: string;
  id: string | number;
  allowDelete?: boolean;
  onDelete?: (item: Tag) => void;
  chipProps?: ChipProps;
}

type CommonProps = {
  options: FiltersChipProps[];
  boxTitle?: string;
};

type WithChipDelete = {
  allowChipDelete: true;
  onChipDelete: (item: Tag) => void;
  onChipClick?: (item: Tag) => void;
};

type WithoutChipDelete = {
  allowChipDelete?: false;
  onChipDelete?: (item: Tag) => void;
  onChipClick: (item: Tag) => void;
};

type ConditionalProps = WithoutChipDelete | WithChipDelete;

type Props = CommonProps & ConditionalProps;

function TagsBox({ options, onChipClick, allowChipDelete, onChipDelete, boxTitle }: Props) {
  const optionsMemo = useMemo(() => {
    return options.map((item, index) => {
      const allowDelete = item.allowDelete ?? allowChipDelete;

      const deleteFn = item.allowDelete
        ? () => item?.onDelete?.(item as Tag)
        : () => onChipDelete?.(item as Tag);

      return (
        <Chip
          key={`${item.title}-${index}-opt`}
          variant={allowChipDelete ? 'filled' : 'outlined'}
          label={item.title}
          color='info'
          sx={{ mb: 1, mr: 1 }}
          onDelete={allowDelete ? deleteFn : undefined}
          onClick={() => !allowDelete && onChipClick && onChipClick(item as Tag)}
          {...item.chipProps}
        />
      );
    });
  }, [allowChipDelete, onChipClick, onChipDelete, options]);

  return (
    <Stack
      p={2}
      direction='column'
      bgcolor={'#fff'}
      boxShadow={'0 5px 10px rgba(0,0,0,0.1)'}
      width='100%'
    >
      {boxTitle && (
        <Typography
          variant='body1'
          gutterBottom
          sx={{ mb: 1, fontWeight: 500, fontSize: '1.1rem' }}
        >
          {boxTitle}
        </Typography>
      )}

      <Stack
        direction='row'
        alignItems='center'
        justifyContent='flex-start'
        flexWrap='wrap'
        width='100%'
      >
        {optionsMemo}
      </Stack>
    </Stack>
  );
}

export default TagsBox;

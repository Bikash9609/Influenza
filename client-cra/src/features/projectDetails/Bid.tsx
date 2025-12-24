import { Avatar, ButtonProps, Stack, Typography } from '@mui/material';
import { get } from 'lodash';
import moment from 'moment';

import { DenseButton } from '@components/UI';
import TextTruncate from '@components/UI/TextTruncate';

export type BidAction = {
  name: 'delete' | 'report' | 'edit';
  action?: (data: Bid) => any;
  buttonProps?: ButtonProps;
};

interface Props {
  data: Bid & {
    user?: Pick<UserInfo, 'first_name' | 'id' | 'last_name' | 'profile_pic_url'>;
  };
  actions?: BidAction[];
  disableBtmBorder?: boolean;
  fullText?: boolean;
}

function BidItem({ data, actions, disableBtmBorder, fullText }: Props) {
  return (
    <Stack borderBottom={!disableBtmBorder ? '1px solid #eee' : undefined} p={2} py={1}>
      <Stack direction='row' alignItems='center' justifyContent='space-between' spacing={2}>
        <Stack direction='row' alignItems='center' justifyContent='space-between' spacing={2}>
          <Avatar src={data?.user?.profile_pic_url} />
          <Typography sx={{ fontWeight: 700, fontSize: '1rem', textTransform: 'capitalize' }}>
            {`${get(data, 'user.first_name', '@Anonymous')} ${get(data, 'user.last_name', '')}`}
            <Typography variant='caption' sx={{ display: 'block', textTransform: 'lowercase' }}>
              {moment(data.createdAt).fromNow()}
            </Typography>
          </Typography>
        </Stack>

        <Typography variant='h6' sx={{ fontWeight: 700, lineHeight: '1' }}>
          {`$${data.amount}`}
          <Typography variant='body2'>{`in ${data.time}`}</Typography>
        </Typography>
      </Stack>

      <Typography mt={2} ml={7} variant='body2'>
        {fullText ? data.description : <TextTruncate text={data.description} length={180} />}
      </Typography>

      {actions && actions?.length > 0 && (
        <Stack direction='row' alignItems='center' justifyContent='flex-end' spacing={2} pt={2}>
          {actions.map((item) => (
            <DenseButton
              {...(item.buttonProps || {})}
              key={`key-btn-${item.name}`}
              onClick={() => item?.action?.(data)}
            >
              {item.name}
            </DenseButton>
          ))}
        </Stack>
      )}
    </Stack>
  );
}

export default BidItem;

import { AddCard, PersonOutline, QueryBuilder } from '@mui/icons-material';
import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import moment from 'moment';

import { formatCurrency } from '@utility/currencyFormat';

function ProjectInfo({ data }: { data: JobPostComplete }) {
  const heading = ['', ''];
  const body =
    data.user.profile_urls?.map((item) => [
      <Typography variant='subtitle2' key={item.value}>
        {item.urlTitle}{' '}
      </Typography>,
      <a href={item.value} target={'_blank'} key={item.value} rel='noreferrer'>
        <Typography variant='body2' color='blue'>
          {item.value}
        </Typography>
      </a>,
    ]) || [];

  return (
    <Stack direction='row' sx={{ px: 3, background: '#fff' }}>
      <Stack
        sx={{
          width: '75%',
        }}
      >
        <Typography variant='subtitle1' gutterBottom sx={{ py: 2, fontWeight: 500 }}>
          Description
        </Typography>

        <Typography
          aria-readonly='true'
          variant='body2'
          sx={{
            whiteSpace: 'pre-line',
          }}
        >
          {data.description}
        </Typography>

        {body.length > 0 && heading.length > 0 && (
          <>
            <Typography variant='subtitle1' gutterBottom sx={{ pt: 2, pb: 0.5, fontWeight: 500 }}>
              Additional Info
            </Typography>
            <Box sx={{ p: 4, pt: 0 }}>
              <TableGenerator body={body} heading={heading} />
            </Box>
          </>
        )}

        <Stack
          direction='row'
          alignItems='center'
          justifyContent='flex-start'
          pt={0.5}
          spacing={3}
          sx={{ py: 4 }}
        >
          <Button
            variant='text'
            color='secondary'
            startIcon={<PersonOutline />}
            sx={{
              px: 0.4,
              justifyContent: 'flex-start',
              textTransform: 'capitalize',
            }}
          >
            <Typography color='MenuText' variant='body2'>
              {data.user.full_name}
            </Typography>
          </Button>

          <Button
            variant='text'
            startIcon={<QueryBuilder />}
            color='secondary'
            sx={{
              px: 0.4,
              justifyContent: 'flex-start',
            }}
          >
            <Typography color='MenuText' variant='body2' textTransform={'capitalize'}>
              {moment(data.createdAt).fromNow()}
            </Typography>
          </Button>
        </Stack>
      </Stack>

      <Box
        sx={{
          background: '#fff',
          // borderLeft: "1px solid #e5eaec",
          width: '25%',
        }}
      >
        {!!data.budget && (
          <>
            <Typography variant='subtitle1' gutterBottom sx={{ p: 2, pb: 0.5, fontWeight: 500 }}>
              Budget
            </Typography>
            <Stack p={2} pt={0} direction='row' flexWrap={'wrap'}>
              <Button
                variant='text'
                startIcon={<AddCard sx={{ fontSize: '2rem' }} />}
                color='secondary'
                sx={{
                  px: 0.4,
                  justifyContent: 'flex-start',
                  textTransform: 'capitalize',
                }}
              >
                <Typography color='MenuText' variant='h5' fontWeight={700}>
                  {formatCurrency(data.budget.toString())}
                </Typography>
              </Button>
            </Stack>
          </>
        )}
        <Typography variant='subtitle1' gutterBottom sx={{ p: 2, pb: 0.5, fontWeight: 500 }}>
          Tags
        </Typography>
        <Stack p={2} pt={0} direction='row' flexWrap={'wrap'}>
          {data.tags.map((tag) => (
            <Chip sx={{ m: 0.5 }} label={tag.title} key={tag.id} />
          ))}
        </Stack>
      </Box>
    </Stack>
  );
}

export default ProjectInfo;

const TableRow = ({ row }: { row: React.ReactElement[] }) => (
  <tr>
    {row.map((val, index) => (
      <td key={index}> {val}</td>
    ))}
  </tr>
);

function TableGenerator({ body, heading }: { body: React.ReactElement[][]; heading: string[] }) {
  return (
    <table style={{ width: 500 }}>
      <thead>
        <tr>
          {heading.map((head) => (
            <th key={head}>{head}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {body.map((row: React.ReactElement[], index: number) => (
          <TableRow key={index} row={row} />
        ))}
      </tbody>
    </table>
  );
}

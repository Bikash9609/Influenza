import { useCallback, useState } from 'react';

import { Box, Stack, Typography, colors, styled } from '@mui/material';
import { GridReadyEvent, IDatasource } from 'ag-grid-community';

import { DataTable } from '@components/UI';
import { OptionsListItem } from '@helpers/generateOptions';

import { columnDefs, data } from './mocks/influencers';
import SecondaryTabs from './SecondaryTabs';

const secondaryTabs: OptionsListItem[] = [
  { label: 'Pending Submission', value: 'pendingSubmission' },
  { label: 'Accepted', value: 'Accepted' },
  { label: 'History', value: 'history' },
];

function Dashboard() {
  const [selectedTab, setSelectedTab] = useState(secondaryTabs[0].value);

  const _handleTabChange = useCallback((_e: unknown, value: string) => {
    setSelectedTab(value);
  }, []);

  const onSetDataSource = useCallback((params: GridReadyEvent) => {
    try {
      const dataSource: IDatasource = {
        rowCount: data.length,
        getRows: async (params) => {
          console.log('asking for ' + params.startRow + ' to ' + params.endRow);

          const { startRow, endRow, successCallback } = params;
          const pageSize = endRow - startRow;
          const pageNumber = Math.floor(startRow / pageSize) + 1;

          const rowsThisPage = data; // Assuming the API returns data in an 'items' array
          const lastRow = data.length; // Assuming the API provides the total count of rows

          console.log('last row found', lastRow);
          // Provide the data to ag-Grid
          successCallback(rowsThisPage, lastRow);
        },
      };

      params.api.setDatasource(dataSource);
      params.api.sizeColumnsToFit();
    } catch (error) {
      console.error('Error', error);

      return null;
    }
  }, []);

  const onGridReady = useCallback(
    (params: GridReadyEvent) => {
      onSetDataSource(params);
    },
    [onSetDataSource]
  );

  return (
    <RootStack>
      <Box sx={{ px: 10, py: 2, bgcolor: colors.blue[50] }}>
        <Typography variant='h1' sx={{ fontSize: '1.6rem', fontWeight: 600 }}>
          Dashboard
        </Typography>
      </Box>
      <SecondaryTabs options={secondaryTabs} value={selectedTab} onChange={_handleTabChange} />

      <Box sx={{ pt: 4, px: 7, bgcolor: 'common.white' }}>
        <DataTable
          columnDefs={columnDefs}
          rowData={data}
          onGridReady={onGridReady}
          parentHeight='81dvh'
          parentWidth=''
        />
      </Box>
    </RootStack>
  );
}

export default Dashboard;

const RootStack = styled(Stack)(({ theme }) => ({
  height: '100dvh',
  backgroundColor: theme.palette.bg.blurr,
}));

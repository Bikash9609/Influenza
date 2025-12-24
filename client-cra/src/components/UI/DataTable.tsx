import React, { useCallback } from 'react';

import { Box, CircularProgress, Stack, Typography, colors, styled } from '@mui/material';
import { GridReadyEvent, GridSizeChangedEvent } from 'ag-grid-community';
import { AgGridReact, AgGridReactProps } from 'ag-grid-react';

import { BaseButton } from './DataTableComponents';

import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-material.css';

type Props = AgGridReactProps & { parentHeight: string | number; parentWidth?: string | number };

const DataTable = ({
  columnDefs,
  onGridReady,
  onCellValueChanged,
  parentHeight,
  parentWidth,
  ...rest
}: Props) => {
  const gridApiRef = React.useRef(null);

  const handleGridReady = useCallback(
    (params: GridReadyEvent) => {
      // gridApiRef.current = params.api;
      if (typeof onGridReady === 'function') onGridReady(params);
    },
    [onGridReady]
  );

  const defaultColDef = React.useMemo(() => {
    return {
      flex: 1,
      resizable: true,
      minWidth: 10,
    };
  }, []);

  // onGridSizeChanged will get called when grid is ready and every time the grid's width changes
  const onGridSizeChanged = useCallback((params: GridSizeChangedEvent) => {
    params.api.sizeColumnsToFit();
  }, []);

  if (!columnDefs) {
    return (
      <Stack alignItems='center' justifyContent='center' sx={{ width: '100%', height: '100%' }}>
        <Box sx={{ py: 2 }}>
          <CircularProgress /> <Typography mt={1}>Loading...</Typography>
        </Box>
      </Stack>
    );
  }

  return (
    <RootDiv
      className='ag-theme-material'
      style={{ height: parentHeight ?? '93dvh', width: parentWidth ?? '100%' }}
    >
      <AgGridReact
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        pagination
        rowBuffer={0}
        rowSelection={'multiple'}
        rowModelType={'infinite'}
        cacheBlockSize={50}
        cacheOverflowSize={2}
        maxConcurrentDatasourceRequests={1}
        paginationPageSize={20}
        infiniteInitialRowCount={10}
        // animateRows
        components={{
          baseButton: BaseButton,
        }}
        onGridSizeChanged={onGridSizeChanged}
        onGridReady={handleGridReady}
        onCellValueChanged={onCellValueChanged}
        ref={gridApiRef}
        {...rest}
      ></AgGridReact>
    </RootDiv>
  );
};

export default DataTable;

const RootDiv = styled('div')(({ theme }) => ({
  '--ag-background-color': theme.palette.common.white,
  '--ag-border-color': theme.palette.border.gray.light,
  '--ag-borders-critical': 'none',
  '--ag-font-size': '0.95rem',
  '--ag-font-family': theme.typography.fontFamily,
  '--ag-selected-row-background-color': colors.blueGrey[50],
  '--ag-range-selection-border-color': 'transparent',
}));

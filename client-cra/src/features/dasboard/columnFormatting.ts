import { ColDef } from 'ag-grid-community';

import { OptionsListItem } from '@helpers/generateOptions';

type ColumnConfig = OptionsListItem & Pick<ColDef, 'width'>;

export const influencersColumnNames: ColumnConfig[] = [
  { value: 'title', label: 'Title', width: 200 },
  { value: 'budget', label: 'Budget' },
  { value: 'status', label: 'Status' },
  { value: 'jobEndsOn', label: 'Ends On' },
  { value: 'applyButton', label: 'Apply' },
];

export const tables = {
  influencers: influencersColumnNames,
  clients: [],
};

export const columFormatMapping = (table: keyof typeof tables): ColDef[] => {
  return tables[table].map((item) => ({
    headerName: item.label,
    field: item.value,
    ...item,
  }));
};

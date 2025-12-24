import { GridOptions } from 'ag-grid-community';

import { DataTableComponents } from '@components/UI/DataTableComponents';

const data = [
  {
    id: 1,
    title: 'Software Developer',
    jobEndsOn: '2023-12-31',
    applyButton: 'Apply',
    budget: '$70,000 - $90,000',
    status: 'Applied',
  },
  {
    id: 2,
    title: 'UX/UI Designer',
    jobEndsOn: '2023-11-15',
    applyButton: 'Apply',
    budget: '$60,000 - $80,000',
    status: 'Not Applied',
  },
  {
    id: 3,
    title: 'Data Analyst',
    jobEndsOn: '2023-12-20',
    applyButton: 'Apply',
    budget: '$50,000 - $70,000',
    status: 'Applied',
  },
  {
    id: 4,
    title: 'Product Manager',
    jobEndsOn: '2023-12-25',
    applyButton: 'Apply',
    budget: '$80,000 - $100,000',
    status: 'Not Applied',
  },
  {
    id: 5,
    title: 'Marketing Specialist',
    jobEndsOn: '2023-11-30',
    applyButton: 'Apply',
    budget: '$55,000 - $75,000',
    status: 'Not Applied',
  },
  // ... Add more items ...
  {
    id: 20,
    title: 'Graphic Designer',
    jobEndsOn: '2023-12-10',
    applyButton: 'Apply',
    budget: '$45,000 - $65,000',
    status: 'Applied',
  },
];

const columnDefs: GridOptions<any>['columnDefs'] = [
  { headerName: 'Title', field: 'title', sortable: true, filter: true },
  { headerName: 'Budget', field: 'budget', sortable: true, filter: true },
  { headerName: 'Status', field: 'status', sortable: true, filter: true },
  { headerName: 'Job Ends On', field: 'jobEndsOn', sortable: true, filter: true },
  {
    headerName: 'Apply',
    field: 'applyButton',
    width: 100,
    cellRenderer: DataTableComponents.baseButton,
  },
];

export { data, columnDefs };

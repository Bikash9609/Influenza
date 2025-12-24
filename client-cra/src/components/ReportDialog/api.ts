import API from '@axios';

import { ReportFormTypes } from './useReportDialog';

export interface AddReportPayload {
  item_id: string;
  type: ReportFormTypes;
  description: string;
}

export async function addReport(data: AddReportPayload) {
  const result = await API.put<never>({
    url: `/report`,
    data,
  });
  return result.data;
}

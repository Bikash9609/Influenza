import { useState } from 'react';

import { useMutation } from '@tanstack/react-query';

import useSnackbar from '@hooks/useSnackbar';

import { addReport } from './api';

export enum ReportFormTypes {
  'project' = 'Project',
  'profile' = 'Profile',
  'bid' = 'Bid',
  'feedback' = 'feedback',
}

interface UseReportDialog {
  type: ReportFormTypes;
  itemId: string;
}

export function useReportDialog({ type, itemId }: UseReportDialog) {
  const { triggerSnack } = useSnackbar();

  const [show, setShow] = useState(false);

  const [reportDescription, setReportDescription] = useState<null | string>(null);

  const handleFormToggle = () => {
    setShow((prev) => !prev);
  };

  const handleDescriptionChange = (val: string) => {
    setReportDescription(val);
  };

  const addReportMutate = useMutation(addReport, {});

  const handleReportSubmit = () => {
    if (!reportDescription) return;
    addReportMutate.mutate(
      { item_id: itemId, description: reportDescription, type },
      {
        onSuccess() {
          triggerSnack({ title: `${type} Reported successfully` });
        },
        onError() {
          triggerSnack({ title: `Error reporting. Please try again` });
        },
      }
    );
  };

  return {
    type,
    show,
    addReportMutate,
    reportDescription,
    handleFormToggle,
    handleDescriptionChange,
    onReport: handleReportSubmit,
  };
}

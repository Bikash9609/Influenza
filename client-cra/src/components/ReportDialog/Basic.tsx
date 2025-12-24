import React from 'react';

import { Alert, Box, ButtonProps, Typography } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { TransitionProps } from '@mui/material/transitions';
import { get } from 'lodash';

import { DenseButton, DenseButtonProps } from '@components/UI';
import { TextAreaWithLimit } from '@components/UI/TextAreas';

import ReportButton from './ReportButton';
import { ReportFormTypes, useReportDialog } from './useReportDialog';

interface Props {
  type: ReportFormTypes;
  buttonProps?: ButtonProps & DenseButtonProps;
  itemId: string;
}

function BasicReportDialog({ type, buttonProps, itemId }: Props) {
  const {
    show,
    handleFormToggle,
    handleDescriptionChange,
    reportDescription,
    onReport,
    addReportMutate,
  } = useReportDialog({
    type,
    itemId,
  });

  return (
    <Box>
      <ReportButton {...buttonProps} onClick={handleFormToggle} disablePadding />
      <Dialog
        open={show}
        TransitionComponent={Transition}
        onClose={handleFormToggle}
        aria-describedby='alert-dialog-slide-description'
        maxWidth='sm'
        fullWidth
      >
        <DialogTitle>Report {type}</DialogTitle>
        <DialogContent>
          {addReportMutate.isSuccess ? (
            <>
              <Typography textAlign='center' variant='body1' fontWeight={700}>
                Reported successfully!
              </Typography>
              <Typography textAlign='center' variant='body2' color='GrayText'>
                You can close this form now.
              </Typography>
            </>
          ) : (
            <>
              <DialogContentText
                sx={{ fontSize: '1rem', fontWeight: 700 }}
                id='alert-dialog-slide-description'
              >
                What do you find wrong with this?
              </DialogContentText>

              <Typography variant='subtitle2' color='GrayText' mb={3}>
                If a report for the same item already exists, new reports will not be accepted.
              </Typography>

              {get(addReportMutate.error, 'response.data') && (
                <Alert severity='error'>
                  {get(addReportMutate.error, 'response.data.message')}
                </Alert>
              )}
              <TextAreaWithLimit
                sx={{ fontSize: '1rem', maxHeight: '500px' }}
                maxLength={400}
                placeholder='Describe your problem here...'
                minRows={8}
                onChange={(e) => handleDescriptionChange(e.target.value.slice(0, 400))}
                value={reportDescription ?? ''}
                autoFocus
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <DenseButton variant='text' onClick={handleFormToggle}>
            {addReportMutate.isSuccess ? 'Close' : 'Cancel'}
          </DenseButton>
          {!addReportMutate.isSuccess && (
            <DenseButton
              isLoading={addReportMutate.isLoading}
              onClick={onReport}
              disabled={
                !(reportDescription && reportDescription.trim() && reportDescription.length > 30) ||
                addReportMutate.isLoading
              }
            >
              Submit
            </DenseButton>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default BasicReportDialog;

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction='up' ref={ref} {...props} />;
});

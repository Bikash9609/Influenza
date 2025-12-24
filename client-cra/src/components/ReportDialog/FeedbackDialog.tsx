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

import { DenseButton } from '@components/UI';
import { TextAreaWithLimit } from '@components/UI/TextAreas';

import { ReportFormTypes, useReportDialog } from './useReportDialog';

interface Props {
  show: boolean;
  onClose: () => void;
}

function FeedbackDialog({ onClose, show }: Props) {
  const { handleDescriptionChange, reportDescription, onReport, addReportMutate } = useReportDialog(
    {
      type: ReportFormTypes.feedback,
      itemId: '1',
    }
  );

  return (
    <Box>
      <Dialog
        open={show}
        TransitionComponent={Transition}
        onClose={onClose}
        aria-describedby='alert-dialog-slide-description'
        maxWidth='sm'
        fullWidth
      >
        <DialogTitle>Send Feedback</DialogTitle>
        <DialogContent>
          {addReportMutate.isSuccess ? (
            <>
              <Typography textAlign='center' variant='body1' fontWeight={700}>
                Feddback submitted successfully!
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
                Tell us what can be improved?
              </DialogContentText>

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
          <DenseButton variant='text' onClick={onClose}>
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

export default FeedbackDialog;

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction='up' ref={ref} {...props} />;
});

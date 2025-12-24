import { useMemo, useRef, useState } from 'react';

import { ErrorMessage } from '@hookform/error-message';
import { Box, Button, Stack, Typography } from '@mui/material';
import { get, isEqual, omit, pick } from 'lodash';
import { Controller, useForm } from 'react-hook-form';

import { Selectors } from '@components/UI';
import { budgetSelectorType } from '@constants/budget';
import { useConfirmBox } from '@hoc/confirm.context';
import useApiRequest from '@hooks/useApiRequest';
import useSnackbar from '@hooks/useSnackbar';
import getErrorMessage from '@utility/getErrorMessage';

import AddBidSkeleton from './AddBidSkeleton';
import API, { IAddBid } from '../projectDetails/api';
import Bid from '../projectDetails/Bid';
import * as Styled from '../projectDetails/customStyles';

interface AddBidProps {
  id: string;
  afterAdd: () => Promise<void>;
  onFormShowChange: (isActie: boolean) => void;
  disabled?: boolean;
}

interface FormFields {
  description: string;
  amount: string;
  time: string;
  budget: number;
  country: string;
  budgetType: string;
}

function AddBid({ id, afterAdd, onFormShowChange, disabled }: AddBidProps) {
  const { askConfirm } = useConfirmBox();
  const { triggerSnack } = useSnackbar();

  const formRef = useRef<HTMLDivElement | null>(null);

  const [showForm, setShowForm] = useState(false);

  const {
    handleSubmit,
    control,
    reset,
    getValues,
    watch,
    formState: { errors, isDirty },
    setValue,
  } = useForm<FormFields>({
    mode: 'all',
    defaultValues: { budgetType: budgetSelectorType[0].value },
  });

  const watchBudgetType = watch('budgetType');

  const {
    data: existingBidData,
    isLoading,
    refetch,
  } = useApiRequest(() => API.getUserBidOnProject(id), {
    onSuccess(res) {
      if (!res.package) {
        setShowForm(true);
        return reset({});
      }

      const time = res.package.time?.split(' ')?.length > 1 && res.package.time?.split(' ')[0];
      const budgetType =
        res.package.time?.split(' ')?.length > 1 && res.package.time?.split(' ')[1];

      if (!time || !budgetType) return;

      return reset({
        description: res.package.description,
        budget: res.package.amount as unknown as number | undefined,
        time: (time as unknown as string) ?? 7,
        budgetType: (budgetType as unknown as string) ?? budgetSelectorType[0].value,
      });
    },
  });

  const onAddBid = async (
    data: Pick<IAddBid, 'amount' | 'description' | 'time'> & { budgetType: string }
  ) => {
    try {
      if (existingBidData?.package) {
        await API.updateUserBidOnProject({
          ...data,
          id,
          bidId: existingBidData.package.id,
          time: `${data.time} ${data.budgetType ?? budgetSelectorType[0].value}`,
        });
      } else
        await API.addProjectBid({
          ...data,
          id,
          time: `${data.time} ${data.budgetType ?? budgetSelectorType[0].value}`,
        });

      afterAdd();
      refetch();
      triggerSnack({
        title: `Bid ${existingBidData?.package?.id ? 'updated' : 'added'} successfully!`,
      });
      setShowForm(false);
    } catch (error: any) {
      triggerSnack({ title: getErrorMessage(error) });
    }
  };

  const onDeleteBid = async () => {
    try {
      if (!existingBidData?.package) return;

      const confirmed = await askConfirm(
        'Delete your bid?',
        'Kindly note that this action cannot be reversed.'
      );
      if (!confirmed) return;

      await API.deleteUserBidOnProject({ id, bidId: existingBidData.package.id });
      refetch();
      afterAdd();
      triggerSnack({
        title: `Bid deleted!`,
      });
    } catch (error: any) {
      triggerSnack({ title: getErrorMessage(error) });
    }
  };

  const onEditBid = async () => {
    setShowForm(true);
    if (formRef.current)
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    onFormShowChange(true);
  };

  const onFormClose = () => {
    setShowForm(false);
    onFormShowChange(false);
  };

  const isSubmitDisabled = useMemo(() => {
    if (!existingBidData?.package || isDirty) return false;
    const existingData = pick(existingBidData.package, 'description', 'amount', 'time');

    return isEqual(omit({ ...existingData, budget: existingData.amount }, 'amount'), getValues());
  }, [getValues, existingBidData, isDirty]);

  if (isLoading) return <AddBidSkeleton />;

  const isHighlighted = window.location.hash === `#add-bid-form`;

  const existingBd = get(existingBidData, 'package');
  return (
    <Stack
      sx={{
        width: '100%',
        bgcolor: 'white',
        ...(isHighlighted && {
          boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
          border: '1px solid red',
        }),
      }}
      id='add-bid-form'
    >
      {(!disabled || existingBd) && (
        <Typography variant='body1' sx={{ fontWeight: 700, fontSize: '1.2rem' }}>
          {`${existingBd ? 'Update' : 'Add'} Your Bid`}
        </Typography>
      )}

      {existingBd && !showForm && (
        <Box
          sx={{
            border: '1px solid #d3d3d3',
            borderRadius: 3,
          }}
          mt={2}
          mb={3}
        >
          <Bid
            data={existingBd}
            actions={[
              {
                name: 'edit',
                action: onEditBid,
                buttonProps: {
                  color: 'primary',
                  variant: 'contained',
                  disabled: showForm || existingBd.accepted || disabled,
                  title: existingBd.accepted
                    ? 'Bid is already accepted. Editing not allowed anymore.'
                    : 'Edit your bid',
                },
              },
              {
                name: 'delete',
                action: onDeleteBid,
                buttonProps: {
                  disabled: existingBd.accepted || disabled,
                  color: 'error',
                  variant: 'outlined',
                },
              },
            ]}
          />
        </Box>
      )}

      {(showForm || !existingBd) && !disabled && (
        <Styled.Root>
          <Stack sx={{ height: '100%' }} alignItems={'center'} justifyContent='center'>
            <Stack width='100%' ref={formRef}>
              <Controller
                name='description'
                control={control}
                rules={{
                  minLength: {
                    value: 30,
                    message: 'At least 30 characters required.',
                  },
                  maxLength: {
                    value: 255,
                    message: 'Maximum of 255 characters allowed.',
                  },
                  required: {
                    value: true,
                    message: 'Description is required',
                  },
                }}
                render={({ field }) => (
                  <Styled.DescriptionInputBox
                    placeholder='Write a bid description here...'
                    {...field}
                  />
                )}
              />
              <ErrorMessage className='errorMsg' as='p' errors={errors} name='description' />

              <Stack
                direction={{ xs: 'column', md: 'row' }}
                alignItems='flex-start'
                justifyContent='space-between'
                spacing={3}
                sx={{ mt: 3 }}
              >
                <Box width='100%'>
                  <Typography variant='body1' sx={{ fontSize: '1.2rem', fontWeight: 500 }}>
                    Add a Budget{' '}
                    <Typography variant='body2' color='GrayText'>
                      Is there any budget for you project?
                    </Typography>
                  </Typography>

                  <Stack>
                    <Controller
                      name='budget'
                      control={control}
                      rules={{
                        validate: (val) => {
                          if (Number.isNaN(+val)) return 'Please enter a valid number';
                          return true;
                        },
                        required: {
                          value: true,
                          message: 'Budget is required',
                        },
                      }}
                      render={({ field }) => (
                        <Styled.BudgetInput
                          startAdornment={
                            <Typography sx={{ pr: 1, fontWeight: 700, fontSize: '1.2rem' }}>
                              $
                            </Typography>
                          }
                          placeholder='200.00'
                          {...field}
                        />
                      )}
                    />
                    <ErrorMessage className='errorMsg' as='p' errors={errors} name='budget' />
                  </Stack>
                </Box>

                <Box width='100%'>
                  <Typography variant='body1' sx={{ fontSize: '1.2rem', fontWeight: 500 }}>
                    Expected Delivery Time
                    <Typography variant='body2' color='GrayText'>
                      Expect time to complete this project
                    </Typography>
                  </Typography>

                  <Stack>
                    <Controller
                      name='time'
                      control={control}
                      rules={{
                        required: {
                          value: true,
                          message: 'Expected delivery time is required',
                        },
                        validate: (val) => {
                          return !Number.isNaN(+val) || 'Must be a number';
                        },
                      }}
                      render={({ field }) => (
                        <Styled.BudgetInput
                          placeholder='2'
                          {...field}
                          endAdornment={
                            <Selectors.Base
                              opts={budgetSelectorType}
                              // label='Budget type'
                              onChange={(e) => setValue('budgetType', e.target.value as string)}
                              value={watchBudgetType ?? budgetSelectorType[0].value}
                              formControl={{ variant: 'standard' }}
                              selectProps={{
                                disableUnderline: true,
                                sx: {
                                  width: '4.3em',
                                  alignSelf: 'flex-end',
                                },
                              }}
                            />
                          }
                        />
                      )}
                    />
                    <ErrorMessage className='errorMsg' as='p' errors={errors} name='time' />
                  </Stack>
                </Box>
              </Stack>

              <Stack
                direction='row'
                alignItems='center'
                justifyContent='space-between'
                spacing={2}
                sx={{ mt: [2, 2, 0] }}
              >
                {existingBd?.id && (
                  <Button
                    type='button'
                    fullWidth
                    sx={{
                      alignSelf: 'flex-end',
                      mt: 3,
                      p: 1,
                      py: 1.3,
                      fontSize: '16px',
                      // width: "",
                    }}
                    variant='text'
                    color='error'
                    onClick={onFormClose}
                  >
                    Cancel
                  </Button>
                )}
                <Button
                  type='submit'
                  fullWidth
                  sx={{
                    alignSelf: 'flex-end',
                    mt: 3,
                    p: 1,
                    py: 1.3,
                    fontSize: '16px',
                    // width: "",
                    boxShadow: '0 5px 10px rgba(0,0,0,0.07)',
                  }}
                  variant='contained'
                  color='warning'
                  disabled={isSubmitDisabled}
                  onClick={handleSubmit(onAddBid)}
                >
                  {get(existingBidData, 'package.id') ? 'Update bid' : 'Submit'}
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </Styled.Root>
      )}
    </Stack>
  );
}

export default AddBid;

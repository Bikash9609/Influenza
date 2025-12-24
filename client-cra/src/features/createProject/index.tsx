import { PropsWithChildren, useCallback, useEffect, useRef, useState } from 'react';

import { ErrorMessage } from '@hookform/error-message';
import { Box, Stack, Typography } from '@mui/material';
import { animated, useSpring } from '@react-spring/web';
import { useMutation } from '@tanstack/react-query';
import { capitalize } from 'lodash';
import { Controller, useForm } from 'react-hook-form';

import { AnimatedStack, ButtonWithLoader, WrapperContainer } from '@components/UI';
import BackButton from '@components/UI/Buttons/Back';
import { AppRoutePaths } from '@constants/appRoutes';
import analytics from '@helpers/analytics';
import { withSlashPrefix } from '@helpers/router';
import { useDebounce } from '@hooks/useDebounce';
import useRouter from '@hooks/useRouter';

import * as API from './api';
import * as Styled from './customStyles';
import AutocompleteChip from '../../components/AutocompleteChip';

interface FormFields {
  title: string;
  description: string;
  amount: string;
  tags: Tag[];
  budget?: number;
  country?: string;
}

interface SuggestionsState {
  keyword: string;
  options: AutocompleteOption[];
}

function CreateProjectContainer() {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [suggestions, setSuggestions] = useState<SuggestionsState>({
    keyword: '',
    options: [],
  });

  const fieldRefs = useRef<HTMLInputElement[]>([]);

  const { mutateAsync: tagSuggestMutate, isLoading: tagSuggestMutateLoading } = useMutation(
    API.getTagsSuggestion
  );
  const createProjectMutate = useMutation(API.createPost);

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormFields>({ mode: 'all', shouldFocusError: true, criteriaMode: 'firstError' });

  const changeStep = () => {
    setStep((val) => val + 1);

    setTimeout(() => {
      if (fieldRefs.current[step]) {
        fieldRefs.current[step]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        fieldRefs.current[step]?.focus();
      }
    }, 10);
  };

  const onCreateProject = async (data: FormFields) => {
    analytics.buttonClick('CreateProject');

    if (step < 5) return changeStep();
    try {
      const done = await createProjectMutate.mutateAsync({
        ...data,
        title: capitalize(data.title),
      });
      if (done.package) return router.push('/my-jobs');

      analytics.projectCreated();
    } catch (error) {
      console.log('Error creating project', error);
      analytics.internals.sendData({ hitType: 'event', type: 'error submitting create project' });
    }
  };

  const onFetchAutocompleteSuggestions = useDebounce(async (val: string) => {
    let options: AutocompleteOption[] = [];
    try {
      options = await tagSuggestMutate(val);
    } catch (error) {
      console.error('Error searching tag suggestions', error);
    }

    // Logic to add new keyword
    let findKeyword: AutocompleteOption | undefined;
    if (options?.length) {
      findKeyword = options.find((sItem) => sItem.title === val);
    }

    // Suggest as new keyword
    if (!findKeyword) options.push({ title: val, value: 'new', isNew: true });

    setSuggestions((prev) => ({ ...prev, options }));
  }, 10);

  const handleAutocompleteTextChange = (val: string) => {
    if (!val) {
      setSuggestions({ keyword: '', options: [] });
      return;
    }

    setSuggestions((prev) => ({ ...prev, keyword: val }));
    if (val.length >= 3) {
      onFetchAutocompleteSuggestions(val);
    }
  };

  const setFieldRefs = useCallback(
    (ref: HTMLInputElement, index: number) => {
      if (!fieldRefs.current[index]) {
        fieldRefs.current[index] = ref;
      }
    },
    [fieldRefs]
  );

  return (
    <WrapperContainer maxWidth='lg' sx={{ px: 2 }}>
      <Styled.Root>
        <Stack
          sx={{ height: '100%', pt: [1, 1, 5], width: '100%' }}
          alignItems={'center'}
          justifyContent='center'
        >
          <Stack
            maxWidth='700px'
            sx={{ width: '100%' }}
            component='form'
            onSubmit={handleSubmit(onCreateProject)}
          >
            <Stack alignItems='flex-start'>
              <BackButton
                variant='text'
                sx={{ px: 0, mb: 3 }}
                onClick={() => router.push(withSlashPrefix(AppRoutePaths.home))}
              >
                Back
              </BackButton>
              <Typography
                variant='h4'
                sx={{ fontSize: ['1.6rem', '1.6rem', '2rem'], fontWeight: 500 }}
              >
                Let&apos;s start by adding a title to your project
              </Typography>
              <Typography variant='body2' mt={1}>
                A short and descriptive title to tell what you need done
              </Typography>
            </Stack>

            <AnimatedStack>
              <Controller
                name='title'
                control={control}
                rules={{
                  minLength: {
                    value: 30,
                    message: 'At least 30 characters required.',
                  },
                  maxLength: {
                    value: 100,
                    message: 'Maximum of 100 characters allowed.',
                  },
                  required: {
                    value: true,
                    message: 'Title is required',
                  },
                }}
                render={({ field }) => (
                  <Styled.TitleInputBox
                    autoFocus
                    placeholder='Write your title here'
                    {...field}
                    onChange={(e) => field.onChange(capitalize(e.target.value))}
                    maxLength={100}
                    ref={(ref) => {
                      setFieldRefs(ref as any, 0);
                      field.ref(ref);
                    }}
                  />
                )}
              />
              <ErrorMessage className='errorMsg' as='p' errors={errors} name='title' />
            </AnimatedStack>

            {step > 1 && (
              <AnimatedStack>
                <Controller
                  name='description'
                  control={control}
                  rules={{
                    minLength: {
                      value: 30,
                      message: 'At least 30 characters required.',
                    },
                    maxLength: {
                      value: 1500,
                      message: 'Maximum of 1500 characters allowed.',
                    },
                    required: {
                      value: true,
                      message: 'Description is required',
                    },
                  }}
                  render={({ field }) => (
                    <Styled.DescriptionInputBox
                      maxLength={1500}
                      placeholder='Description for your project goes here'
                      {...field}
                      ref={(ref) => {
                        setFieldRefs(ref as any, 1);
                        field.ref(ref);
                      }}
                    />
                  )}
                />
                <ErrorMessage className='errorMsg' as='p' errors={errors} name='description' />
              </AnimatedStack>
            )}

            {step > 2 && (
              <AnimatedStack>
                <Typography mt={4} variant='h5'>
                  Add some skills
                  <Typography variant='body1'>
                    To tell what your project requires and what the other person needs to have.
                  </Typography>
                </Typography>

                <Stack mt={1}>
                  <Controller
                    name='tags'
                    control={control}
                    rules={{
                      required: {
                        value: true,
                        message: 'Add 5 tags to continue',
                      },
                    }}
                    render={({ field }) => (
                      <Box ref={(ref) => setFieldRefs(ref as any, 2)}>
                        <AutocompleteChip
                          options={suggestions.options}
                          inputValue={suggestions.keyword}
                          onSelectionChange={(value) => field.onChange(value as any)}
                          onTextChange={handleAutocompleteTextChange}
                          isLoading={tagSuggestMutateLoading}
                        />
                      </Box>
                    )}
                  />
                  <ErrorMessage className='errorMsg' as='p' errors={errors} name='tags' />
                </Stack>
              </AnimatedStack>
            )}
            {step > 3 && (
              <AnimatedStack>
                <Typography mt={4} variant='h5'>
                  Add a budget{' '}
                  <Typography mt={4} variant='h5' sx={{ display: 'inline-block' }} color='GrayText'>
                    (Optional)
                  </Typography>
                  <Typography variant='body1'>Is there any budget for you project?</Typography>
                </Typography>

                <Stack mt={1}>
                  <Controller
                    name='budget'
                    control={control}
                    rules={{
                      validate: (val) => {
                        if (val && Number.isNaN(+val)) return 'Please enter a valid number';
                        return true;
                      },
                      required: false,
                    }}
                    render={({ field }) => (
                      <Styled.BudgetInput
                        placeholder='200.00'
                        {...field}
                        ref={(ref) => {
                          setFieldRefs(ref as any, 3);
                          field.ref(ref);
                        }}
                      />
                    )}
                  />
                  <ErrorMessage className='errorMsg' as='p' errors={errors} name='budget' />
                </Stack>
              </AnimatedStack>
            )}
            {step > 4 && (
              <AnimatedStack>
                <Typography mt={4} variant='h5'>
                  Add a country
                  <Typography mt={4} variant='h5' sx={{ display: 'inline-block' }} color='GrayText'>
                    (Optional)
                  </Typography>
                  <Typography variant='body1'>Do you want to target a specific country</Typography>
                </Typography>

                <Stack mt={1}>
                  <Controller
                    name='country'
                    control={control}
                    render={({ field }) => (
                      <Styled.BudgetInput
                        placeholder='India'
                        {...field}
                        ref={(ref) => {
                          setFieldRefs(ref as any, 4);
                          field.ref(ref);
                        }}
                      />
                    )}
                  />
                  <ErrorMessage className='errorMsg' as='p' errors={errors} name='country' />
                </Stack>
              </AnimatedStack>
            )}

            <ButtonWithLoader
              type='submit'
              sx={{
                alignSelf: 'flex-end',
                mt: 3,
                p: 1,
                py: 1.3,
                fontSize: '16px',
                width: '200px',
                boxShadow: '0 5px 10px rgba(0,0,0,0.07)',
              }}
              variant='contained'
              color='warning'
              isLoading={!!createProjectMutate.isLoading}
            >
              {step >= 3 ? 'Submit' : 'Next'}
            </ButtonWithLoader>
          </Stack>
        </Stack>
      </Styled.Root>
    </WrapperContainer>
  );
}

export default CreateProjectContainer;

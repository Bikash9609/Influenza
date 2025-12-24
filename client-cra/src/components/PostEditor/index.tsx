import { useEffect, useState } from 'react';

import { ErrorMessage } from '@hookform/error-message';
import { Checkbox, FormControlLabel, Stack, Typography } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';

import { ButtonWithLoader, LoadingBackdrop } from '@components/UI';
import MESSAGES from '@constants/messages';
import { updatePostProfileLinksVisibility } from '@features/myJobs/api';
import { useDebounce } from '@hooks/useDebounce';
import useSnackbar from '@hooks/useSnackbar';

import * as Styled from './customStyles';
import { getTagsSuggestion } from '../../features/createProject/api';
import AutocompleteChip from '../AutocompleteChip';

interface FormFields {
  title: string;
  description: string;
  tags: AutocompleteOption[];
  id: string;
}

export interface PostEditorData {
  title: string;
  description: string;
  tags: Tag[];
  id: string;
  show_profile_links: boolean;
}

interface PostEditorProps {
  onSubmit: (data: FormFields) => void;
  prefills?: PostEditorData | null;
  loading?: boolean;
}

function PostEditor({ onSubmit, prefills, loading }: PostEditorProps) {
  const { triggerSnack } = useSnackbar();
  const profileVisibilityMutate = useMutation(updatePostProfileLinksVisibility);

  const [showProfileLinks, setShowProfileLinks] = useState(!prefills?.show_profile_links);

  const {
    control,
    formState: { errors },
    reset,
    handleSubmit,
  } = useForm<FormFields>();

  const [suggestionsLoading, setSuggestionsLoading] = useState(false);

  const [suggestions, setSuggestions] = useState<{
    keyword: string;
    options: AutocompleteOption[] | undefined;
  }>({
    keyword: '',
    options: [],
  });

  const handleToggleSuggestionsLoading = useDebounce(setSuggestionsLoading);

  const onFetchAutocompleteSuggestions = useDebounce(async (val: string) => {
    let options: AutocompleteOption[] = [];
    try {
      options = await getTagsSuggestion(val);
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
    handleToggleSuggestionsLoading(false);
  }, 4);

  const handleAutocompleteTextChange = (val: string) => {
    setSuggestionsLoading(true);

    if (!val) {
      setSuggestions({ keyword: '', options: [] });
      setSuggestionsLoading(false);
      return;
    }

    setSuggestions((prev) => ({ ...prev, keyword: val }));
    if (val.length >= 3) {
      onFetchAutocompleteSuggestions(val);
    }
  };

  const handleToggleProfileLinksVisibility = () => {
    if (!prefills?.id) return;

    profileVisibilityMutate.mutate(prefills.id, {
      onSuccess(res) {
        setShowProfileLinks(!res.package.show_profile_links);
        triggerSnack({ title: MESSAGES.POST_UPDATED_SUCCESS_MESSAGE });
      },
      onError() {
        triggerSnack({ title: MESSAGES.ERROR.POST_UPDATE_FAILURE });
      },
    });
  };

  useEffect(() => {
    if (prefills?.['id']) {
      setSuggestions({
        keyword: '',
        options: prefills?.tags?.map((item) => ({ ...item, value: item.id })),
      });
      reset(prefills);
      setShowProfileLinks(!prefills.show_profile_links);
    }
  }, [prefills, reset]);

  return (
    <Styled.Root>
      <Stack sx={{ height: '100%' }} alignItems={'center'} justifyContent='center'>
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
            <Styled.TitleInputBox placeholder='Write your title here' {...field} maxLength={100} />
          )}
        />
        <ErrorMessage className='errorMsg' as='p' errors={errors} name='title' />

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
              placeholder='Description for your project goes here'
              {...field}
              maxLength={1500}
            />
          )}
        />
        <ErrorMessage className='errorMsg' as='p' errors={errors} name='description' />

        <Typography mt={4} variant='h5' width='100%'>
          Add some skills
          <Typography variant='body1'>
            To tell what your project requires and what the other person needs to have.
          </Typography>
        </Typography>

        <Stack mt={1} width='100%'>
          <Controller
            name='tags'
            control={control}
            rules={{
              required: {
                value: true,
                message: 'Add 5 tags to continue',
              },
            }}
            defaultValue={[]}
            render={({ field }) => (
              <AutocompleteChip
                selectedOptions={field.value}
                options={suggestions.options ?? []}
                inputValue={suggestions.keyword}
                onSelectionChange={(value) => field.onChange(value)}
                onTextChange={handleAutocompleteTextChange}
                isLoading={suggestionsLoading}
              />
            )}
          />
          <ErrorMessage className='errorMsg' as='p' errors={errors} name='tags' />
        </Stack>

        <Stack mt={3} width='100%'>
          <LoadingBackdrop loading={profileVisibilityMutate.isLoading}>
            <FormControlLabel
              control={<Checkbox />}
              label={
                <Stack ml={3}>
                  <Typography variant='body1' fontWeight={500}>
                    Hide profile links
                  </Typography>
                  <Typography variant='caption'>
                    By checking this you confirm to hide all your profile links from the viewers of
                    this post
                  </Typography>
                </Stack>
              }
              checked={showProfileLinks ?? false}
              onChange={handleToggleProfileLinksVisibility}
            />
          </LoadingBackdrop>
        </Stack>

        <ButtonWithLoader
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
          onClick={handleSubmit(onSubmit)}
          isLoading={loading}
        >
          Submit changes
        </ButtonWithLoader>
      </Stack>
    </Styled.Root>
  );
}

export default PostEditor;

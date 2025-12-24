import React, { useCallback, useMemo } from 'react';

import { Box, Button, Stack, Typography, colors } from '@mui/material';
import { useFieldArray, useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

import Loader from '@components/Loader';
import { AlertBars, AnimatedStack } from '@components/UI';
import Input, { AutocompleteWithChip, Select } from '@components/UI/OutlinedInput';
import { getUserInfo } from '@features/auth/authSlice';
import { generateOptions } from '@helpers/generateOptions';

import categoriesJson from './categories.json';
import { Step2Fields } from '../types';

type Fields = Step2Fields;
interface Props {
  onFormSubmit: (value: Fields) => void;
}

const socialPlatforms = ['YouTube', 'Facebook', 'Instagram', 'Viemo', 'TikTok', 'Dribble'];

const longFormCountTypes = ['Unit', 'Thousand', 'Million', 'Billion', 'Trillion'];

function PersonalInfo({ onFormSubmit }: Props) {
  const userInfo = useSelector(getUserInfo);

  const {
    control,
    formState: { errors },
    handleSubmit,
    watch,
  } = useForm<Fields>({ criteriaMode: 'all', mode: 'onTouched', reValidateMode: 'onChange' });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'socialLinks',
  });

  const values = watch();

  const categories = useMemo(() => {
    const categories = generateOptions(Object.keys(categoriesJson));
    return categories;
  }, []);

  const getSubCategories = useCallback((parent: string) => {
    return generateOptions(categoriesJson[parent as keyof typeof categoriesJson]);
  }, []);

  const getSocialPlatforms = useCallback(() => {
    const opts = generateOptions(
      socialPlatforms.filter(
        (item) => !values.socialLinks.some((sitem) => sitem.platform?.value === item)
      )
    );
    opts.push({ label: 'Other', value: 'Other' });
    return opts;
  }, [values.socialLinks]);

  if (!userInfo) return <Loader />;

  return (
    <AnimatedStack direction='column' spacing={4} pb={30}>
      <AlertBars.Base severity='info'>
        Please note: Only Indian users allowed for now.
      </AlertBars.Base>
      <Stack
        direction='row'
        spacing={4}
        component='form'
        id='info-form-initial'
        onSubmit={handleSubmit(onFormSubmit)}
      >
        <Stack spacing={3} width='50%'>
          <Select
            lable='Category'
            control={control}
            placeholder='Category'
            errors={errors}
            name='category'
            options={categories}
            rules={{
              required: {
                value: true,
                message: 'This field is required',
              },
            }}
          />
        </Stack>
        <Stack spacing={3} width='50%'>
          <Select
            inputProps={{ disabled: !values.category }}
            lable='Sub-category'
            control={control}
            placeholder='Sub-category'
            errors={errors}
            name='subCategory'
            options={values.category ? getSubCategories(values.category.value) : []}
            rules={{
              required: {
                value: true,
                message: 'This field is required',
              },
            }}
          />
        </Stack>
      </Stack>

      <AutocompleteWithChip
        inputProps={{ disabled: !values.category }}
        lable='Tags'
        control={control}
        placeholder='Enter keyword...'
        errors={errors}
        name='tags'
        options={values.category ? getSubCategories(values.category.value) : []}
        rules={{
          required: {
            value: true,
            message: 'This field is required',
          },
        }}
      />

      <Box>
        <Typography variant='body1' sx={{ fontSize: '1.2rem', fontWeight: '600' }}>
          Share your profiles
        </Typography>
        <Typography variant='body2'>
          Add all the links your social media profiles. Select other if one does not exists in the
          select options.
        </Typography>
      </Box>
      {fields.map((field, index) => (
        <AnimatedStack spacing={2} direction='row' alignItems='flex-start' key={field.id}>
          <Select
            control={control}
            lable='Select Platform'
            name={`socialLinks[${index}].platform`}
            options={getSocialPlatforms()}
            errors={errors}
            placeholder='Select'
            rules={{
              required: {
                value: true,
                message: 'This field is required',
              },
            }}
          />

          <Box width='50%'>
            <Input
              control={control}
              lable='Link'
              name={`socialLinks[${index}].link`}
              errors={errors}
              placeholder='Link to profile'
              rules={{
                required: {
                  value: true,
                  message: 'This field is required',
                },
              }}
            />
          </Box>

          <Input
            control={control}
            lable='Followers'
            name={`socialLinks[${index}].followers`}
            errors={errors}
            placeholder='10'
            inputProps={{
              endAdornment: (
                <Select
                  control={control}
                  name={`socialLinks[${index}].followersType`}
                  options={generateOptions(longFormCountTypes)}
                  errors={errors}
                  placeholder='Select'
                  rules={{
                    required: {
                      value: true,
                      message: 'This field is required',
                    },
                  }}
                />
              ),
            }}
            rules={{
              required: {
                value: true,
                message: 'This field is required',
              },
            }}
          />

          <Box sx={{ pt: 3.5 }}>
            <Button type='button' variant='text' color='error' onClick={() => remove(index)}>
              Remove
            </Button>
          </Box>
        </AnimatedStack>
      ))}

      <Button
        variant='outlined'
        sx={{
          border: '5px solid dotted',
          borderColor: colors.blue[700],
          color: colors.blue[700],
          fontWeight: 600,
        }}
        color='info'
        type='button'
        onClick={() => append({ platform: null, link: '', followers: '', followersType: 'K' })}
      >
        Add Platform
      </Button>
    </AnimatedStack>
  );
}

export default PersonalInfo;

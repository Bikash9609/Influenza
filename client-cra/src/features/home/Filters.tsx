import { useMemo } from 'react';

import { Box, Divider, Typography } from '@mui/material';
import { differenceBy } from 'lodash';

import { AppliedFilters, filterTypes } from './useProjetSuggestion';
import TagsBox, { FiltersChipProps } from '../../components/TagsBox';
import FiltersSkeleton from '../../components/UI/FiltersSkeleton';

import { commonSx } from '.';

interface FiltersProps {
  filters: AppliedFilters;
  appliedFilters: AppliedFilters;
  isLoading?: boolean;
  onFilterItem: (type: filterTypes, item: Tag) => void;
  onRemoveFilter: (type: filterTypes, item: Tag) => void;
}

const sortFilterOptions = {
  recent: 'Recent',
  'high-to-low': 'High to Low',
  'low-to-high': 'Low to High',
};

function Filters({
  filters,
  onFilterItem,
  appliedFilters,
  onRemoveFilter,
  isLoading,
}: FiltersProps) {
  const sortOptionMemoize = useMemo(() => {
    const options: FiltersChipProps[] = Object.keys(sortFilterOptions).map((key) => ({
      title: sortFilterOptions[key as keyof typeof sortFilterOptions],
      id: key,
      allowDelete: false,
      chipProps: { variant: appliedFilters.sortBy === key ? 'filled' : 'outlined' },
    }));
    return options;
  }, [appliedFilters]);

  return (
    <Box sx={{ position: 'sticky', top: '64px', zIndex: 11 }}>
      <Typography variant='h5' gutterBottom sx={commonSx}>
        Filters
        <Typography sx={{ display: 'block' }} variant='caption' color='GrayText'>
          Filter all job&apos;s based on preferences.
        </Typography>
      </Typography>

      {isLoading ? (
        <FiltersSkeleton />
      ) : (
        <Box>
          <TagsBox
            options={sortOptionMemoize}
            onChipClick={(tag) => onFilterItem('sort_by', tag)}
            boxTitle={`Sort by`}
          />
          <Divider variant='fullWidth' orientation='horizontal' color='#eee' />
        </Box>
      )}

      {isLoading ? (
        <FiltersSkeleton />
      ) : (
        <>
          {appliedFilters.skills.length > 0 && (
            <TagsBox
              options={appliedFilters.skills}
              onChipDelete={(tag) => onRemoveFilter('language_tag', tag)}
              allowChipDelete
              boxTitle={`Filtered Skills (${appliedFilters.skills.length})`}
            />
          )}
          <Divider variant='fullWidth' orientation='horizontal' color='#eee' />
          <TagsBox
            options={differenceBy(
              filters.skills.filter((item) => item?.title),
              appliedFilters.skills,
              'id'
            )}
            onChipClick={(tag) => onFilterItem('language_tag', tag)}
            boxTitle={`Skills (${filters.skills.length})`}
          />
        </>
      )}
    </Box>
  );
}

export default Filters;

import { styled } from '@mui/material';

import { TextAreas } from '@components/UI';

export const Root = styled('div')`
  .errorMsg {
    color: #bf1650;
    margin-top: 5px;
    &::before {
      display: inline;
      content: '⚠ ';
    }
  }
`;

export const TitleInputBox = styled(TextAreas.TextAreaWithLimit)`
  text-transform: capitalize;
`;

export const DescriptionInputBox = styled(TitleInputBox)`
  font-size: 1.1rem;
  min-height: 150px;
  max-height: 350px;
  resize: vertical;
  text-transform: none;
`;

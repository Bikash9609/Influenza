import { OutlinedInput, styled } from '@mui/material';

import { TextAreaWithLimit } from '@components/UI/TextAreas';

export const Root = styled('div')`
  min-height: calc(100vh - 64px);
  max-height: 100%;

  padding-bottom: 5rem;
  background-color: white;
  .errorMsg {
    color: #bf1650;
    margin-top: 5px;
    &::before {
      display: inline;
      content: '⚠ ';
    }
  }
`;

export const BudgetInput = styled(OutlinedInput)`
  font-size: 20px;
  font-family: Roboto, Helvetica, Arial, sans-serif;
  resize: none;
  outline: none;
  margin-top: 24px;
  border: 1px solid #ccc;
  background-color: #fff;

  input {
    outline: none;
  }

  &:hover {
    outline: 1px solid #39a2db;
  }
  &:focus {
    outline: 1px solid #2f8bbc;
  }
`;

export const TitleInputBox = styled(TextAreaWithLimit)`
  text-transform: capitalize;
`;

export const DescriptionInputBox = styled(TitleInputBox)`
  font-size: 1.1rem;
  min-height: 150px;
  max-height: 350px;
  resize: vertical;
  text-transform: none;
`;

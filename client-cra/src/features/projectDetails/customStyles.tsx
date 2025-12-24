import { OutlinedInput, TextareaAutosize, styled } from '@mui/material';

export const Root = styled('form')`
  max-height: 100%;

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

export const TitleInputBox = styled(TextareaAutosize)`
  font-size: 20px;
  min-height: 25px;
  max-height: 110px;
  font-family: Roboto, Helvetica, Arial, sans-serif;
  resize: none;
  outline: none;
  margin-top: 24px;
  border: 1px solid #ccc;
  background-color: #fff;
  padding: 15px;
  &:hover {
    outline: 1px solid #39a2db;
  }
  &:focus {
    outline: 1px solid #2f8bbc;
  }
`;

export const DescriptionInputBox = styled(TitleInputBox)`
  font-size: 16px;
  min-height: 150px;
  max-height: 350px;
  resize: vertical;
`;

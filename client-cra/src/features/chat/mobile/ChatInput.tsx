import React, { FormEvent, KeyboardEvent, useState } from 'react';

import { Stack, Tooltip, styled } from '@mui/material';
import { RiSendPlane2Fill } from 'react-icons/ri';

import { ChatMessageEvent } from '../types';

interface ChatInputProps {
  onSend: (data: Pick<ChatMessageEvent, 'message' | 'sentAt'>) => void;
  handleUserTyping: () => void;
}

function ChatInput({ onSend, handleUserTyping }: ChatInputProps) {
  const [inputValue, setInputValue] = useState<string>('');
  const [, setCursorPosition] = useState<number>(0);

  const onSubmit = (e?: FormEvent<HTMLFormElement>) => {
    if (e) e.preventDefault();
    if (inputValue?.trim()) onSend({ message: inputValue, sentAt: new Date().toString() });
    setInputValue('');
  };

  const handleInputTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (inputValue?.length >= 1024) return;
    setInputValue(e.target.value);
    setCursorPosition(e.target.selectionStart);
    handleUserTyping();
  };

  function handleFormKeyDown(event: KeyboardEvent) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      onSubmit();
    }
  }

  return (
    <ChatScreenActions onSubmit={onSubmit} onKeyDown={handleFormKeyDown}>
      <Stack
        direction='row'
        alignItems='center'
        justifyContent='center'
        sx={{ width: '100%', py: 1 }}
      >
        <ChatInputBox
          onKeyDown={(e) => e.key === 'Enter'}
          value={inputValue}
          placeholder='Type your message...'
          onChange={handleInputTextChange}
        />
        <Tooltip title='Press ctrl/cmd + Enter to submit'>
          <Button type='submit'>
            <RiSendPlane2Fill />
          </Button>
        </Tooltip>
      </Stack>
    </ChatScreenActions>
  );
}

export default ChatInput;

/**
 * Chat screen footer styles
 */
export const ChatScreenActions = styled('form')`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  position: fixed;
  z-index: ${({ theme }) => theme.zIndex.appBar + 10};
  bottom: 0;
  left: 0;
  background: white;
  border-top: 1px solid ${(props) => props.theme.palette.border.gray.mid};
`;

export const ChatInputBox = styled('textarea')`
  box-sizing: border-box;
  width: 100%;
  height: max-content;
  min-height: 2em;
  max-height: 50px;
  padding: 14px 10px;
  outline: none;
  font-size: 1rem;
  font-family: Arial, sans-serif;
  text-align: left;
  border: none;
  border-radius: 10px 0 0 10px;
  resize: none;
`;

export const Button = styled('button')`
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 5px 10px;
  color: #0c5fbd;
  cursor: pointer;
  font-size: 30px;
  height: 50px;
  width: 50px;
  border: none;
  transition: all 0.27s linear;
  display: flex;
  align-items: center;
  box-shadow: 0 5px 10px rgba(4, 115, 206, 0.05);

  &:hover {
    background-color: #07458b;
    color: #fff;
  }
`;

export const IconButton = styled('button')`
  display: flex;
  align-items: center;
  background: transparent;
  color: #000;
  padding: 5px 10px;
  margin: 0 10px;
  border: none;
  font-size: 30px;
  height: 50px;
  width: 50px;
  border-radius: 50%;
  cursor: pointer;
  background-color: #eee;

  svg {
    height: 100%;
    width: 100%;
  }
`;

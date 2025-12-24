import React, { FormEvent, KeyboardEvent, useState } from 'react';

import { Emoji } from '@emoji-mart/data';
import { Stack, Tooltip, styled } from '@mui/material';
import { FiSmile } from 'react-icons/fi';
import { RiSendPlane2Fill } from 'react-icons/ri';

import EmojiPicker from '@components/UI/EmojiPicker';

import { ChatMessageEvent } from '../types';

interface ChatInputProps {
  onSend: (data: Pick<ChatMessageEvent, 'message' | 'sentAt'>) => void;
  handleUserTyping: () => void;
}

function ChatInput({ onSend, handleUserTyping }: ChatInputProps) {
  const [additonalPickers, setAdditionalPickers] = useState({
    emojiPicker: { show: false },
  });

  const [inputValue, setInputValue] = useState<string>('');
  const [cursorPosition, setCursorPosition] = useState<number>(0);

  function toggleAdditionalPickers(type: 'emojiPicker', value: null | any | undefined) {
    let newValue = !additonalPickers[type].show;
    if (!value) {
      newValue = value;
    }
    setAdditionalPickers({
      ...additonalPickers,
      [type]: { show: newValue },
    });
  }

  const handleEmojiSelect = (emoji: Emoji & { native: string }) => {
    if (inputValue?.length >= 1024) return;
    const newValue =
      inputValue.slice(0, cursorPosition) + emoji.native + inputValue.slice(cursorPosition);
    setInputValue(newValue);
    setCursorPosition(cursorPosition + 2); // increment cursor position by 2 for each emoji added
  };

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
        sx={{ maxWidth: 'md', width: '100%', px: 3 }}
      >
        <div
          onMouseEnter={() => toggleAdditionalPickers('emojiPicker', true)}
          onMouseLeave={() => toggleAdditionalPickers('emojiPicker', false)}
        >
          {additonalPickers.emojiPicker.show && (
            <EmojiPicker className='emoji-picker' onSelect={handleEmojiSelect} />
          )}
          <IconButton
            onClick={(e) => {
              e.stopPropagation();
              toggleAdditionalPickers('emojiPicker', additonalPickers.emojiPicker ?? true);
            }}
          >
            <FiSmile />
          </IconButton>
        </div>
        <ChatInputBox
          autoFocus
          onKeyPress={(e) => e.key === 'Enter'}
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
  position: absolute;
  z-index: 11;
  bottom: 0;
  left: 0;
  background: white;
  padding: 10px 30px;
  border-top: 1px solid ${(props) => props.theme.palette.border.gray.mid};

  @media screen and (max-width: 1024px) {
    padding: 0 10px;
    width: 100vw;
  }

  .emoji-picker {
    position: absolute;
    z-index: 1111;
    top: -410px;
    &::after {
      position: absolute;
      content: '';
      bottom: -16px;
      left: 25px;
      width: 0;
      height: 0;
      border-left: 10px solid transparent;
      border-right: 10px solid transparent;
      border-top: 16px solid #000;
    }
  }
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
  border-radius: 1em;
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

  svg {
    height: 100%;
    width: 100%;
  }

  &:hover {
    background-color: #eee;
  }

  @media screen and (max-width: 1024px) {
    padding: 10px 10px;
    margin: 0 0;
  }
`;

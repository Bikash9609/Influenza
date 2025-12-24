import { useMutation } from '@tanstack/react-query';
import { get } from 'lodash';

import { useConfirmBox } from '@hoc/confirm.context';
import useRouter from '@hooks/useRouter';
import useSnackbar from '@hooks/useSnackbar';

import {
  GenerateChatRoom,
  PostAcceptBidPayload,
  generateOrFetchChatRoom,
  postAcceptBid,
} from './api';

function useProjectBid() {
  const { askConfirm } = useConfirmBox();
  const { triggerSnack } = useSnackbar({ options: { position: 'bottom-left' } });
  const router = useRouter();

  const acceptBidMutate = useMutation(postAcceptBid);
  const generateChatRoomMutate = useMutation(generateOrFetchChatRoom);

  const handleChatRoomGenerate = (data: GenerateChatRoom) => {
    generateChatRoomMutate.mutate(data, {
      onSuccess(data) {
        if (get(data, 'package.existing', null)) {
          triggerSnack({
            title: 'Active Chat room already exists. \nRedirecting you to the chat room...',
          });
        }
        if (get(data, 'package.id', null)) {
          router.push({
            pathname: '/chat',
            search: `thread=${data.package.id}`,
          });
        }
      },
    });
  };

  const handleAcceptBid = async (data: PostAcceptBidPayload, cb?: () => Promise<any>) => {
    const confirmed = await askConfirm(
      'Accept Bid?',
      `Please be advised that by clicking the 'Yes' button, you will be accepting the bid. Kindly note that this action cannot be reversed in the future`,
      {
        acceptButtonProps: { color: 'success' },
        rejectButtonProps: { color: 'inherit', variant: 'outlined' },
      }
    );
    if (!confirmed) return;
    acceptBidMutate.mutate(data, {
      onSuccess: () => {
        const callCb = async () => {
          if (cb) await cb();
        };
        callCb();
        triggerSnack({ title: 'Bid accepted!' });
      },
      onError: () => triggerSnack({ title: 'There was an error accepting the bid!' }),
    });
  };

  return { handleChatRoomGenerate, handleAcceptBid, generateChatRoomMutate, acceptBidMutate };
}

export default useProjectBid;

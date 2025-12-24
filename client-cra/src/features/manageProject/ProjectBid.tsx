import { Box, Divider, Stack, styled } from '@mui/material';
import { BsFillChatLeftDotsFill, BsFillPersonCheckFill } from 'react-icons/bs';

import { BasicReportDialog } from '@components/ReportDialog';
import { ReportFormTypes } from '@components/ReportDialog/useReportDialog';
import { DenseButton } from '@components/UI';
import BidItem from '@features/projectDetails/Bid';

import useProjectBid from './useProjectBid';

export interface ProjectBidProps {
  data: Bid;
  afterAcceptBid?: () => Promise<any>;
  isProjectOwner?: boolean;
  forceAccepted?: boolean;
  disabled?: boolean;
}

function ProjectBid({
  data,
  afterAcceptBid,
  isProjectOwner,
  forceAccepted,
  disabled,
}: ProjectBidProps) {
  const { handleChatRoomGenerate, handleAcceptBid, generateChatRoomMutate, acceptBidMutate } =
    useProjectBid();

  return (
    <ProjectBidWrapperBox>
      <BidItem data={data} disableBtmBorder fullText />

      <HoverOnlyBottomActionsStack
        direction='row'
        justifyContent='space-between'
        alignItems='center'
        spacing={2}
        mt={1}
      >
        <BasicReportDialog
          type={ReportFormTypes.bid}
          buttonProps={{ variant: 'text' }}
          itemId={data.id.toString(10)}
        />

        {isProjectOwner && !disabled && (
          <>
            <Stack direction='row' justifyContent='flex-end' spacing={2}>
              <DenseButton
                isLoading={generateChatRoomMutate.isLoading}
                disableElevation
                color='success'
                variant='outlined'
                startIcon={<BsFillChatLeftDotsFill />}
                disabled={generateChatRoomMutate.isLoading}
                onClick={() =>
                  handleChatRoomGenerate({
                    bid_id: data.id,

                    project_id: data.project_id,
                  })
                }
                disablePadding
                smallIcon
              >
                Chat
              </DenseButton>

              {data.accepted || forceAccepted ? (
                <DenseButton
                  variant='text'
                  color='info'
                  startIcon={<BsFillPersonCheckFill />}
                  disabled
                  disablePadding
                  smallIcon
                >
                  Accepted
                </DenseButton>
              ) : (
                <DenseButton
                  isLoading={acceptBidMutate.isLoading}
                  disableElevation
                  startIcon={<BsFillPersonCheckFill />}
                  onClick={() =>
                    handleAcceptBid(
                      { bid_id: data.id, project_id: data.project_id },

                      afterAcceptBid
                    )
                  }
                  smallIcon
                  disablePadding
                >
                  Accept
                </DenseButton>
              )}
            </Stack>
          </>
        )}
      </HoverOnlyBottomActionsStack>

      <Divider variant='inset' sx={{ my: 2 }} />
    </ProjectBidWrapperBox>
  );
}

export default ProjectBid;

const HoverOnlyBottomActionsStack = styled(Stack)``;

const ProjectBidWrapperBox = styled(Box)`
  transition: width 0.37s linear;
  position: relative;
`;

// import React from 'react';

// import { Box, Button, Divider, Grid, Modal, Stack, Typography } from '@mui/material';

// import Styled from './customStyles';
// import HorizontalTextWithCloseBtn from '../UI/HorizontalTextWithCloseBtn';

// function AddBidPopup({ show, onClose }) {
//   return (
//     <Modal open={show} onClose={onClose}>
//       <Styled.ContentRoot bgcolor='white'>
//         <HorizontalTextWithCloseBtn
//           stackProps={{ sx: { p: 1, px: 2 } }}
//           onClose={() => {}}
//           text='Add Your Bid'
//           variant='h6'
//           subtitle='Enter your bid below'
//         />
//         <Divider orientation='horizontal' />

//         <Box sx={{ p: 3 }}>
//           <Typography variant='overline'>Describe your bid</Typography>
//           <Styled.DescriptionTextArea
//             placeholder='Use this to write why your bid should be accepted'
//             multiline
//             minRows={5}
//             maxRows={5}
//           />

//           <Grid container mt={2} spacing={2}>
//             <Grid item xs={6}>
//               <Stack>
//                 <Typography variant='overline'>Bid Amount</Typography>
//                 <Styled.DescriptionTextArea
//                   width='max-content'
//                   fullWidth={false}
//                   placeholder='$299'
//                 />
//               </Stack>
//             </Grid>
//             <Grid item xs={6}>
//               <Stack>
//                 <Typography variant='overline'>Days Required</Typography>
//                 <Styled.DescriptionTextArea width='max-content' fullWidth={false} placeholder='2' />
//               </Stack>
//             </Grid>
//           </Grid>

//           <Button
//             variant='contained'
//             color='primary'
//             disableElevation
//             fullWidth
//             sx={{ p: 1.5, mt: 4, borderRadius: '8px' }}
//           >
//             Submit bid
//           </Button>
//         </Box>
//       </Styled.ContentRoot>
//     </Modal>
//   );
// }

// export default AddBidPopup;

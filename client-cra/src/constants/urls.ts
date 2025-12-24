export const PATHS = {
  getUserData: '/user',
  userLogout: '/user/logout',
  updateUserData: '/user',
  updateUserProfilePic: '/user/profile_pic',

  getTagsSuggestion: '/tags',

  getSuggestedPosts: '/project/suggested',

  getAllBids: '/bid',
  markBidSeen: '/bid/seen',
  markAllBidsSeen: '/bid/seen/all_seen',

  auth: {
    email: {
      login: '/auth/login/email',
      signup: '/auth/signup/email',
      verifyEmail: '/auth/signup/email-verify',
    },
    resendVerificationEmail: '/auth/signup/resend-email-verification',
  },
};

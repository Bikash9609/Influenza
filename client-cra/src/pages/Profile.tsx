import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';

import Page from '@components/Page';
import { getUserInfo } from '@features/auth/authSlice';

import ProfileContainer from '../features/profile';

export const ProfilePage = () => {
  const user = useSelector(getUserInfo);
  return (
    <Page whiteBackground>
      <Helmet>
        <title>Profile | Frulow</title>
      </Helmet>
      <ProfileContainer user={user!} />
    </Page>
  );
};

export default ProfilePage;

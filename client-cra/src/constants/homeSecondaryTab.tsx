import { BsFillFileTextFill, BsFire, BsHammer } from 'react-icons/bs';

import { withSlashPrefix } from '@helpers/router';

import { AppRoutePaths } from './appRoutes';

export default [
  { id: 1, title: 'Latest Jobs', value: '/', icon: <BsFire /> },
  { id: 2, title: 'Your Bids', value: '/project/manage/bids', icon: <BsHammer /> },
  {
    id: 3,
    title: 'Your Projects',
    value: withSlashPrefix(AppRoutePaths.myJobs),
    icon: <BsFillFileTextFill />,
  },
];

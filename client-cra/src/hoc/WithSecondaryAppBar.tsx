import { Outlet } from 'react-router-dom';

import { ReusableTabs } from '@components/SecondaryAppBar';
import { useSecondaryTab } from '@hooks/useSecondaryTab';

export function WithSecondaryAppBar() {
  const { tabsHeaders } = useSecondaryTab();
  return (
    <>
      <ReusableTabs tabs={tabsHeaders} />
      <Outlet />
    </>
  );
}

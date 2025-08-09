import { Outlet } from 'react-router-dom';

import { AppHeader, AppContainer, AppFooter } from '@components';

const SampleLayout = () => {
  return (
    <>
      <AppHeader />
      <AppContainer>
        <Outlet />
      </AppContainer>
      <AppFooter />
    </>
  );
};

export default SampleLayout;

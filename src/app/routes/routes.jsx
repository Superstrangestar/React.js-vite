import { AuthLayout, GlobalLayout, SampleLayout } from '@layouts';

import authRoutes from './authRoutes';
import globalRoutes from './globalRoutes';
import sampleRoutes from './sampleRoutes';

const routes = [
  {
    path: '',
    layout: <GlobalLayout />,
    children: globalRoutes,
  },
  {
    path: 'auth',
    layout: <AuthLayout />,
    children: authRoutes,
  },
  {
    path: 'sample',
    layout: <SampleLayout />,
    children: sampleRoutes,
  },
];

export default routes;

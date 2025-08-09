import { NotFound, Sample } from '@pages';

const globalRoutes = [
  {
    path: '',
    element: <Sample />,
    signed: false,
    role: 'all',
  },
  {
    path: 'not-found',
    element: <NotFound />,
    signed: false,
    role: 'all',
  },
];

export default globalRoutes;

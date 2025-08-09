import { SignIn, SignUp, VerifyEmail, ForgotPassword, RequireTokenVerification, ChangePassword } from '@pages';

const authRoutes = [
  {
    path: 'sign-in',
    element: <SignIn />,
    signed: false,
    role: 'all',
  },
  {
    path: 'sign-up',
    element: <SignUp />,
    signed: false,
    role: 'all',
  },
  {
    path: 'verify-email',
    element: <VerifyEmail />,
    signed: false,
    role: 'all',
  },
  {
    path: 'forgot-password/:token',
    element: <ForgotPassword />,
    signed: false,
    role: 'all',
  },
  {
    path: 'change-password',
    element: <ChangePassword />,
    signed: true,
    role: 'all'
  },
  {
    path: 'require-token-verification',
    element: <RequireTokenVerification />,
    signed: false,
    role: 'all'
  }
];

export default authRoutes;

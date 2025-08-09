import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export const withAuth = (route) => {
  const RenderedPage = () => {
    const auth = useSelector((store) => store.auth);
    if (
      (auth.signed || !route.signed) &&
      (route.role === 'all' || route.role.includes(auth.role))
    )
      return route.element;
    else return <Navigate to="/auth/sign-in" />;
  };

  return <RenderedPage />;
};

export const getFirstPath = (parent) => {
  return parent.path === ''
    ? `/${parent.children[0].path}`
    : `/${parent.path}/${parent.children[0].path}`;
};

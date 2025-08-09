import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { authApi } from '@apis';
import { withAuth, getFirstPath } from '@utils';

import routes from './routes';

const AppRouter = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(authApi.autoSignIn());
  }, [dispatch]);

  return (
    <Routes>
      {/* <Route path="/" element={<Navigate to="/auth/sign-in" />} /> */}
      {routes.map((parent, parentIndex) => (
        <Route path={parent.path} element={parent.layout} key={parentIndex}>
          {parent.children.map((child, childIndex) => (
            <Route
              path={child.path}
              element={withAuth(child)}
              key={childIndex}
            />
          ))}
          <Route path="" element={<Navigate to={getFirstPath(parent)} />} />
        </Route>
      ))}
      <Route path="*" element={<Navigate to="/not-found" />} />
    </Routes>
  );
};

export default AppRouter;

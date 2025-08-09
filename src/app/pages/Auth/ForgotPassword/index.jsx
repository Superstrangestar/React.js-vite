import { useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { authApi } from '@apis';

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const { token } = useParams();

  const handleForgotPassword = useCallback(async () => {
    await dispatch(authApi.forgotPassword({ token }));
  }, [dispatch, token]);

  useEffect(() => {
    handleForgotPassword();
  }, [handleForgotPassword]);

  return (
    <>
      <button>OK</button>
    </>
  );
};

export default ForgotPassword;

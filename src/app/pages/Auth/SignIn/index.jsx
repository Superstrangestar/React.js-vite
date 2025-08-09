import { useState } from 'react';
import { useDispatch } from 'react-redux';

import { authApi } from '@apis';
import { validate } from '@utils';

import { schema } from './data';

const SignIn = () => {
  const dispatch = useDispatch();

  const [info, setInfo] = useState({});

  const handleSignIn = async () => {
    if (await validate(schema, info)) {
      await dispatch(authApi.signIn(info));
    }
  };

  const handleChange = (option, value) => {
    setInfo({ ...info, [option]: value });
  };

  return (
    <>
      <input
        value={info.email || ''}
        onChange={(e) => {
          handleChange('email', e.target.value);
        }}
      />
      <input
        value={info.password || ''}
        type="password"
        onChange={(e) => {
          handleChange('password', e.target.value);
        }}
      />
      <button onClick={handleSignIn}>Sign In</button>
    </>
  );
};

export default SignIn;

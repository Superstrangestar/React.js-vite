import { useState } from 'react';
import { useDispatch } from 'react-redux';

import { authApi } from '@apis';
import { validate } from '@utils';

import { schema } from './data';

const SignUp = () => {
  const dispatch = useDispatch();

  const [info, setInfo] = useState({});

  const handleSignUp = async () => {
    if (await validate(schema, info)) {
      await dispatch(authApi.signUp(info));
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
        onChange={(e) => {
          handleChange('password', e.target.value);
        }}
      />
      <input
        value={info.confirmPassword || ''}
        onChange={(e) => {
          handleChange('confirmPassword', e.target.value);
        }}
      />
      <button onClick={handleSignUp}>Sign Up</button>
    </>
  );
};

export default SignUp;

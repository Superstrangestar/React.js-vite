import { useState } from 'react'
import { useDispatch } from 'react-redux'

import { authApi } from '@apis'
import { validate } from '@utils'

import { schema } from './data'

const EmailVerification = () => {
  const dispatch = useDispatch()

  const [info, setInfo] = useState({})

  const handleVerifyEmail = async () => {
    if (await validate(schema, info)) {
      await dispatch(authApi.verifyEmail(info))
    }
  }

  const handleResendCode = () => {
    authApi.requireCodeVerification()
  }

  const handleChange = (option, value) => {
    setInfo({ ...info, [option]: value })
  }

  return (
    <>
      <input
        value={info.code || ''}
        onChange={(e) => {
          handleChange('code', e.target.value);
        }}
      />
      <button onClick={handleVerifyEmail}>Check Code</button>
      <button onClick={handleResendCode}>Resend code</button>
    </>
  );
};

export default EmailVerification;

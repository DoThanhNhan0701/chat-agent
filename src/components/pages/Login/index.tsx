import { Col, Form, message, Row } from 'antd';
import { Navigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import { routes } from '@/config/routes';
import { endpoints } from '@/config/endpoints';
import { useMutation } from '@/hooks/useMutation';
import { actionFetchUser, actionLogin } from '@/redux/slices/auth';

import Logo from '@/assets/Rainscales-logo.png';
import LoginPanel from '@/assets/auth/login-penal.svg';
import PasswordLock from '@/assets/auth/password-lock.svg';
import PasswordUnLock from '@/assets/auth/password-unlock.svg';
import { FaRegCircleUser } from 'react-icons/fa6';

import type { AppDispatch, RootState } from '@/redux';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import './Login.scss';
import { useState } from 'react';

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const [showPassword, setShowPassword] = useState<boolean>(true);

  const loginMutation = useMutation<{
    data: {
      access: string;
      refresh: string;
    };
  }>({
    url: endpoints.TOKEN,
    method: 'post',
    config: {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  });

  const handleSubmit = async (values: { username: string; password: string }) => {
    const formData = new FormData();
    formData.append('username', values.username);
    formData.append('password', values.password);
    const { response } = await loginMutation.mutate(
      { body: formData },
      {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onError(err: any) {
          message.error(err.response.data.error ?? 'Error');
        },
      },
    );
    if (response) {
      dispatch(actionLogin(response.data));
      dispatch(actionFetchUser());
    }
  };

  if (user) return <Navigate to={routes.HOME} replace />;

  return (
    <div className="login-container">
      <div className="login-content">
        <Row gutter={24}>
          <Col span={12}>
            <div className="login-content-left">
              <h3>Let's build something great</h3>
              <img src={LoginPanel} alt="" />
            </div>
          </Col>

          <Col span={12}>
            <div className="login-content-right">
              <img className="login-logo" src={Logo} alt="" />
              <h3>Welcome!!!</h3>

              <Form onFinish={handleSubmit} layout="vertical">
                <Form.Item name="username" label="User Name">
                  <Input
                    autoFocus
                    size="large"
                    placeholder="User name"
                    suffix={<FaRegCircleUser fontSize={24} color="#9B9B9B" />}
                  />
                </Form.Item>

                <Form.Item name="password" label="Password">
                  <Input.Password
                    size="large"
                    placeholder="Password"
                    iconRender={(visible) =>
                      visible ? (
                        <button onClick={() => setShowPassword(true)}>
                          <img src={PasswordLock} alt="" />
                        </button>
                      ) : (
                        <button onClick={() => setShowPassword(false)}>
                          <img src={PasswordUnLock} alt="" />
                        </button>
                      )
                    }
                  />
                </Form.Item>

                <Button htmlType="button" size="large" type="primary" className="login-btn">
                  SIGN UP
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}

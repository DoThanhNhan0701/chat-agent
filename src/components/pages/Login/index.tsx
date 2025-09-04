import { Form, Typography } from 'antd';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router';

import { routes } from '@/config/routes';
import { actionLogin, actionSetUser } from '@/redux/slices/auth';

import Logo from '@/assets/Rainscales-logo.png';
import { FaRegCircleUser } from 'react-icons/fa6';

import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import type { AppDispatch, RootState } from '@/redux';
import './Login.scss';

const { Title, Paragraph } = Typography;

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const generateMockTokens = (username: string, password: string) => {
    const timestamp = Date.now();
    const seed = `${username}:${password}:${timestamp}`;
    const access = btoa(JSON.stringify({ t: timestamp, u: username, k: 'access' })).replace(
      /=+$/,
      '',
    );
    const refresh = btoa(seed).replace(/=+$/, '');
    return { access, refresh };
  };

  const handleSubmit = async (values: { email: string }) => {
    setSubmitting(true);
    const username = values.email.split('@')[0] || 'user';
    const { access, refresh } = generateMockTokens(username, '');

    dispatch(actionLogin({ access, refresh }));

    setTimeout(() => {
      dispatch(
        actionSetUser({
          id: 1,
          username,
          email: values.email,
          fullName: username,
          role: 'user',
          status: 'active',
          createdAt: new Date().toISOString(),
        }),
      );
      setSubmitting(false);
    }, 500);
  };

  if (user) return <Navigate to={routes.HOME} replace />;

  return (
    <div className="login-container">
      <div className="login-card">
        <img className="brand" src={Logo} alt="" />
        <Title level={1} className="login-title">
          Log in or sign up
        </Title>
        <Paragraph className="login-subtitle">
          You’ll get smarter responses and can upload files, images, and more.
        </Paragraph>

        <Form onFinish={handleSubmit} layout="vertical" className="login-form">
          <Form.Item
            name="email"
            label="Email address"
            rules={[
              { required: true, message: 'Please enter email' },
              { type: 'email', message: 'Invalid email' },
            ]}
          >
            <Input
              autoFocus
              size="large"
              placeholder="Email address"
              suffix={<FaRegCircleUser fontSize={20} color="#9B9B9B" />}
              type="email"
            />
          </Form.Item>

          <Button
            htmlType="submit"
            size="large"
            type="primary"
            className="continue-btn"
            loading={submitting}
          >
            Continue
          </Button>
        </Form>
      </div>
    </div>
  );
}

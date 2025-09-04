import { Col, Form, Row } from 'antd';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router';

import { routes } from '@/config/routes';
import { actionLogin, actionSetUser } from '@/redux/slices/auth';

import Logo from '@/assets/Rainscales-logo.png';
import LoginPanel from '@/assets/auth/login-penal.svg';
import { FaRegCircleUser } from 'react-icons/fa6';

import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import type { AppDispatch, RootState } from '@/redux';
import './Login.scss';

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const [tokens, setTokens] = useState<{ access: string; refresh: string } | null>(null);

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

  const handleSubmit = async (values: { username: string; password: string }) => {
    const { access, refresh } = generateMockTokens(values.username, values.password);

    dispatch(actionLogin({ access, refresh }));

    setTokens({ access, refresh });

    setTimeout(() => {
      dispatch(
        actionSetUser({
          id: 1,
          username: values.username,
          email: `${values.username}@example.com`,
          fullName: values.username,
          role: 'user',
          status: 'active',
          createdAt: new Date().toISOString(),
        }),
      );
    }, 800);
  };

  if (user) return <Navigate to={routes.HOME} replace />;

  return (
    <div className="login-container">
      <div className="login-content">
        <Row gutter={24}>
          <Col span={12}>
            <div className="login-content-left">
              <h3>Chatbot Console</h3>
              <img src={LoginPanel} alt="" />
            </div>
          </Col>

          <Col span={12}>
            <div className="login-content-right">
              <img className="login-logo" src={Logo} alt="" />
              <h3>Welcome to Chat Agent</h3>

              <Form onFinish={handleSubmit} layout="vertical">
                <Form.Item
                  name="username"
                  label="User Name"
                  rules={[{ required: true, message: 'Please enter username' }]}
                >
                  <Input
                    autoFocus
                    size="large"
                    placeholder="User name"
                    suffix={<FaRegCircleUser fontSize={24} color="#9B9B9B" />}
                  />
                </Form.Item>

                <Form.Item
                  name="password"
                  label="Password"
                  rules={[{ required: true, message: 'Please enter password' }]}
                >
                  <Input.Password size="large" placeholder="Password" />
                </Form.Item>

                <Button htmlType="submit" size="large" type="primary" className="login-btn">
                  LOGIN
                </Button>

                {tokens && (
                  <div style={{ marginTop: 16 }}>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Access Token</div>
                    <div style={{ wordBreak: 'break-all' }}>{tokens.access}</div>
                    <div style={{ fontWeight: 600, margin: '12px 0 4px' }}>Refresh Token</div>
                    <div style={{ wordBreak: 'break-all' }}>{tokens.refresh}</div>
                  </div>
                )}
              </Form>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}

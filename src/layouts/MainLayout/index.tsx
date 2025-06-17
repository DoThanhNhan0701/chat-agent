import { Suspense, useState } from 'react';
import classNames from 'classnames';
import { Avatar, Flex, Layout, Tooltip } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router';
import { LogoutOutlined, MenuOutlined, UserOutlined } from '@ant-design/icons';

import type { AppDispatch, RootState } from '@/redux';
import { actionLogoutUser } from '@/redux/slices/auth';
import { routes } from '@/config/routes';

import Logo from '@/assets/Rainscales-logo.png';
import Button from '@/components/common/Button';
import Loading from '@/components/common/Loading';
import MenuMobile from './MenuMobile';
import './MainLayout.scss';

const { Header, Content } = Layout;

export default function MainLayout() {
  const { user, loggingOut } = useSelector((state: RootState) => state.auth);
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;
  const dispatch = useDispatch<AppDispatch>();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  if (!user) return <Navigate to={routes.AUTH_LOGIN} replace />;

  return (
    <Layout className="user-admin-layout">
      <MenuMobile open={isOpen} onClose={() => setIsOpen(false)} />
      <Header className="top-navigation">
        <div className="nav-left">
          <Flex align="center" gap={16} className="logo">
            <img height={20} src={Logo} alt="Error" />
          </Flex>
          <Button onClick={() => setIsOpen(true)} className="nav-left-btn" shape="circle">
            <MenuOutlined />
          </Button>
          <div
            className={classNames('nav-links', {
              'rtalk-active': pathname.includes('/users/rtalk'),
              'admin-active': pathname.includes('/users/admin'),
            })}
          >
            <button
              onClick={() => navigate('/users/rtalk')}
              className={classNames('nav-link', { active: pathname.includes('/users/rtalk') })}
            >
              RTalk
            </button>
          </div>
        </div>
        <div className="nav-right">
          <Tooltip title={user.username ?? user.full_name}>
            <Avatar icon={<UserOutlined />} />
          </Tooltip>
          <Button
            onClick={() => dispatch(actionLogoutUser())}
            className="logout-button"
            type="text"
            icon={<LogoutOutlined />}
            loading={loggingOut}
          >
            Sign out
          </Button>
        </div>
      </Header>
      <Content className="app-content">
        <Suspense fallback={<Loading className="main-layout-loader" />} key={location.pathname}>
          <Outlet />
        </Suspense>
      </Content>
    </Layout>
  );
}

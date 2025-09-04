import { Layout } from 'antd';
import { Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router';

import { routes } from '@/config/routes';
import type { AppDispatch, RootState } from '@/redux';

import Loading from '@/components/common/Loading';
import Button from '@/components/common/Button';
import './MainLayout.scss';
import { actionLogout } from '@/redux/slices/auth';

const { Content } = Layout;

export default function MainLayout() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  const handleLogout = () => {
    dispatch(actionLogout());
  };

  if (!user) return <Navigate to={routes.AUTH_LOGIN} replace />;

  return (
    <Layout className="main-layout">
      <Button onClick={handleLogout} className="logout" color="purple" variant="solid">
        Logout
      </Button>
      <Content className="app-content">
        <Suspense fallback={<Loading className="main-layout-loader" />} key={location.pathname}>
          <Outlet />
        </Suspense>
      </Content>
    </Layout>
  );
}

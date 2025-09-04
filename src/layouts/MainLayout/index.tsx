import { Layout } from 'antd';
import { Suspense } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router';

import { routes } from '@/config/routes';
import type { RootState } from '@/redux';

import Loading from '@/components/common/Loading';
import './MainLayout.scss';

const { Content } = Layout;

export default function MainLayout() {
  const { user } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  if (!user) return <Navigate to={routes.AUTH_LOGIN} replace />;

  return (
    <Layout className="main-layout">
      <Content className="app-content">
        <Suspense fallback={<Loading className="main-layout-loader" />} key={location.pathname}>
          <Outlet />
        </Suspense>
      </Content>
    </Layout>
  );
}

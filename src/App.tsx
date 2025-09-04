import { StyleProvider } from '@ant-design/cssinjs';
import '@ant-design/v5-patch-for-react-19';
import { ConfigProvider } from 'antd';
import { lazy, Suspense } from 'react';
import { Provider, useSelector } from 'react-redux';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';

import './App.css';
import Loading from './components/common/Loading';
import { routes } from './config/routes';
import { store, type RootState } from './redux';
import { useInitUserAgent } from './components/pages/Chat/component/hooks/useInitUserAgent';

const AuthLayout = lazy(() => import('@/layouts/AuthLayout'));
const MainLayout = lazy(() => import('@/layouts/MainLayout'));
const HomePage = lazy(() => import('@/pages'));
const LoginPage = lazy(() => import('@/pages/auth/login'));

function AppContent() {
  const { loading, user } = useSelector((state: RootState) => state.auth);

  useInitUserAgent();

  if (loading) {
    return <Loading className="app-loader" />;
  }

  if (!user && window.location.pathname !== routes.AUTH_LOGIN) {
    window.location.href = routes.AUTH_LOGIN;
    return null;
  }

  const router = createBrowserRouter([
    {
      path: '/',
      Component: MainLayout,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
      ],
    },
    {
      path: '/auth',
      element: <AuthLayout />,
      children: [
        {
          index: true,
          element: <Navigate to={'login'} replace />,
        },
        {
          path: 'login',
          element: <LoginPage />,
        },
      ],
    },

    {
      path: '*',
      // Component: NotFoundPage,
    },
  ]);

  return <RouterProvider router={router} />;
}

function App() {
  return (
    <Provider store={store}>
      <StyleProvider>
        <ConfigProvider>
          <Suspense fallback={<Loading className="app-loader" />}>
            <AppContent />
          </Suspense>
        </ConfigProvider>
      </StyleProvider>
    </Provider>
  );
}

export default App;

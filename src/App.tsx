import { lazy, Suspense, useEffect } from 'react';
import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from 'react-router';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { StyleProvider } from '@ant-design/cssinjs';
import { ConfigProvider } from 'antd';
import '@ant-design/v5-patch-for-react-19';

import { store, type AppDispatch, type RootState } from './redux';
import { actionFetchUser } from './redux/slices/auth';
import { routes } from './config/routes';
import Loading from './components/common/Loading';
import './App.css';

const AuthLayout = lazy(() => import('@/layouts/AuthLayout'));
const OtherLayout = lazy(() => import('@/layouts/MainLayout'));

const HomePage = lazy(() => import('@/pages'));

const LoginPage = lazy(() => import('@/pages/auth/login'));

function AppContent() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    dispatch(actionFetchUser());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return <Loading className="app-loader" />;
  }

  if (!user && window.location.pathname !== routes.AUTH_LOGIN) {
    window.location.href = routes.AUTH_LOGIN;
    return null;
  }

  const privateRoutes: RouteObject[] = [];
  const otherRoutes: RouteObject[] = [];

  otherRoutes.push({
    path: '/system',
    element: <Navigate to={'/auth/login'} replace />,
  });

  const router = createBrowserRouter([
    {
      path: '/',
      Component: HomePage,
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
      path: '/users',
      element: <OtherLayout />,
      children: [
        {
          index: true,
          element: <Navigate to={'rtalk'} replace />,
        },
        ...privateRoutes,
      ],
    },
    ...otherRoutes,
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
        <ConfigProvider
          theme={{
            token: {
              fontFamily: "'Inter', sans-serif",
            },
          }}
        >
          <Suspense fallback={<Loading className="app-loader" />}>
            <AppContent />
          </Suspense>
        </ConfigProvider>
      </StyleProvider>
    </Provider>
  );
}

export default App;

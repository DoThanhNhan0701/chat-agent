import { useState } from 'react';
import { Drawer, Flex } from 'antd';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { CaretDownOutlined, CloseOutlined } from '@ant-design/icons';
import classNames from 'classnames';

import Logo from '@/assets/Rainscales-logo.png';
import Button from '@/components/common/Button';
import './MenuMobile.scss';

interface IProps {
  open: boolean;
  onClose: () => void;
}

export default function MenuMobile({ open, onClose }: Readonly<IProps>) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const pathname = location.pathname;
  const [openSystemMenu, setOpenSystemMenu] = useState(false);

  return (
    <Drawer
      placement="top"
      closable={false}
      onClose={onClose}
      open={open}
      height="unset"
      className="menu-mobile-drawer"
    >
      <div className="menu-mobile-wrapper">
        <div className="menu-header">
          <Flex align="center" gap={16} className="logo">
            <img height={20} src={Logo} alt="Error" />
          </Flex>
          <Button onClick={onClose} type="text" shape="circle">
            <CloseOutlined />
          </Button>
        </div>
        <ul className="menu-items">
          <button
            className={classNames({ active: pathname.includes('/users/rtalk') })}
            onClick={() => {
              navigate('/users/rtalk');
              onClose();
            }}
          >
            <p>RTalk</p>
          </button>

          <button
            className={classNames({ active: pathname.includes('/rooms') })}
            onClick={() => {
              navigate('/rooms');
              onClose();
            }}
          >
            <p>Rooms</p>
          </button>
          <button
            className={classNames({ active: pathname.includes('/users/admin') })}
            onClick={() => {
              navigate('/users/admin');
              onClose();
            }}
          >
            <p>Admin</p>
          </button>
          <div className={classNames('submenu', { active: openSystemMenu })}>
            <button
              className={classNames('button-menu-show', { active: pathname === '/system' })}
              onClick={() => setOpenSystemMenu((prev) => !prev)}
              type="button"
            >
              <Flex style={{ width: '100%' }} justify="space-between">
                <p>System</p>
                <CaretDownOutlined className={classNames('icon', { show: openSystemMenu })} />
              </Flex>
            </button>
            <ul className="submenu-list">
              <button
                className={classNames({ active: searchParams.get('tab') === 'roles' })}
                onClick={() => {
                  navigate('/system?tab=roles');
                  onClose();
                }}
              >
                <p>Roles</p>
              </button>

              <button
                className={classNames({ active: searchParams.get('tab') === 'permissions' })}
                onClick={() => {
                  navigate('/system?tab=permissions');
                  onClose();
                }}
              >
                <p>Permissions</p>
              </button>
            </ul>
          </div>
        </ul>
      </div>
    </Drawer>
  );
}

import { Spin, type SpinProps } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import './Loading.scss';

interface Props {
  spinProps?: SpinProps;
  className?: string;
}

export default function Loading({ spinProps, className }: Readonly<Props>) {
  return (
    <div className={`loading-common ${className ?? ''}`}>
      <Spin size="large" {...spinProps} indicator={<LoadingOutlined spin />} />
    </div>
  );
}

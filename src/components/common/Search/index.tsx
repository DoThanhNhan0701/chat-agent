import type { InputHTMLAttributes } from 'react';
import classNames from 'classnames';
import { CloseOutlined, SearchOutlined } from '@ant-design/icons';
import './Search.scss';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  wrapperClassName?: string;
  onClear?: () => void;
}

export default function Search({
  wrapperClassName,
  value,
  onClear,
  className,
  ...props
}: Readonly<Props>) {
  return (
    <div className={classNames('search-common', wrapperClassName)}>
      <input value={value} {...props} className={classNames('search-input', className)} />
      {value ? (
        <CloseOutlined className="search-icon" onClick={onClear} style={{ cursor: 'pointer' }} />
      ) : (
        <SearchOutlined className="search-icon" />
      )}
    </div>
  );
}

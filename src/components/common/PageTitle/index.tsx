import type { ReactNode } from 'react';
import classNames from 'classnames';
import './PageTitle.scss';

interface Props {
  children: ReactNode;
  className?: string;
}

export default function PageTitle({ children, className }: Readonly<Props>) {
  return <h2 className={classNames('page-title', className)}>{children}</h2>;
}

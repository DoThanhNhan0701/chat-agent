import type { Ref } from 'react';
import { Table as TableAnt, type TableProps } from 'antd';
import type { TableRef } from 'antd/es/table';
import './Table.scss';

export default function Table<T>({
  className,
  ref,
  ...props
}: Readonly<TableProps<T>> & { ref?: Ref<TableRef> }) {
  return <TableAnt<T> ref={ref} className={`table-common ${className ?? ''}`} {...props} />;
}

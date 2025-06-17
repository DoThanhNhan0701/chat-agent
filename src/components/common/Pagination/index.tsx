import { Pagination as PaginationAnt, type PaginationProps } from 'antd';
export default function Pagination(props: Readonly<PaginationProps>) {
  return <PaginationAnt {...props} />;
}

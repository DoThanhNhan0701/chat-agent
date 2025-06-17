import { Button as ButtonAnt, type ButtonProps } from 'antd';
export default function Button(props: Readonly<ButtonProps>) {
  return <ButtonAnt {...props} />;
}

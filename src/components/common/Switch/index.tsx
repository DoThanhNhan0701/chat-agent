import { useId } from 'react';
import { Switch as SwitchAnt, type SwitchProps } from 'antd';
import './Switch.scss';

interface Props extends SwitchProps {
  label?: string;
}
export default function Switch({ label, ...props }: Readonly<Props>) {
  const id = useId();
  return (
    <label htmlFor={props.id ?? id} className="switch">
      <SwitchAnt id={id} {...props} /> {label && <span>{label}</span>}
    </label>
  );
}

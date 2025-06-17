import type { Ref } from 'react';
import { Input as InputAnt, type InputProps, type InputRef } from 'antd';

export default function Input({ ref, ...props }: Readonly<InputProps & { ref?: Ref<InputRef> }>) {
  return <InputAnt ref={ref} {...props} />;
}

Input.Password = InputAnt.Password;

import { useRef } from 'react';
import { Tooltip } from 'antd';

import { useIsCollapsed } from '@/hooks/useIsCollapsed';
import './CustomName.scss';

interface Props {
  name?: string;
  className?: string;
  visibleNearParent?: boolean;
}

export default function CustomName({
  name,
  className,
  visibleNearParent = false,
}: Readonly<Props>) {
  const nameRef = useRef<HTMLParagraphElement>(null);
  const isCollapsed = useIsCollapsed(nameRef, [name]);

  return (
    <Tooltip
      title={isCollapsed && name}
      getTooltipContainer={(node) => {
        const body = document.querySelector('body') ?? document.body;
        return visibleNearParent ? (node?.parentElement ?? body) : body;
      }}
    >
      <p className={`name-custom ${className}`} ref={nameRef}>
        {name}
      </p>
    </Tooltip>
  );
}

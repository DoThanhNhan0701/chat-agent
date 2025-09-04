import { useRef } from 'react';
import { Tooltip } from 'antd';

import { useIsCollapsed } from '@/hooks/useIsCollapsed';
import type { TooltipPlacement } from 'antd/es/tooltip';
import './CustomName.scss';

interface Props {
  name?: string;
  className?: string;
  visibleNearParent?: boolean;
  placement?: TooltipPlacement;
  lineClamp?: number;
  align?: 'left' | 'center' | 'right';
  height?: number;
}

export default function CustomName({
  name,
  className = '',
  visibleNearParent = false,
  placement,
  lineClamp = 1,
  align = 'left',
  height,
}: Readonly<Props>) {
  const nameRef = useRef<HTMLParagraphElement>(null);
  const isCollapsed = useIsCollapsed(nameRef, [name]);

  return (
    <Tooltip
      placement={placement}
      title={isCollapsed && name}
      getTooltipContainer={(node) => {
        const body = document.querySelector('body') ?? document.body;
        return visibleNearParent ? (node?.parentElement ?? body) : body;
      }}
    >
      <p
        ref={nameRef}
        className={`name-custom ${className}`}
        style={{ WebkitLineClamp: lineClamp, textAlign: align, height }}
      >
        {name}
      </p>
    </Tooltip>
  );
}

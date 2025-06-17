import { useState, type DependencyList, type RefObject } from 'react';
import { useResize } from './useResize';

export const useIsCollapsed = (ref: RefObject<HTMLElement | null>, deps: DependencyList) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  useResize(ref, () => {
    if (!ref.current) return;
    if (ref.current.scrollHeight > ref.current.offsetHeight) setIsCollapsed(true);
    else setIsCollapsed(false);
  }, [ref, ...deps]);

  return isCollapsed;
};

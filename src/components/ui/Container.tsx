import { ElementType, ReactNode } from 'react';

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export default function Container({
  as: Tag = 'div',
  className = '',
  children,
}: ContainerProps) {
  return <Tag className={`container-px ${className}`}>{children}</Tag>;
}

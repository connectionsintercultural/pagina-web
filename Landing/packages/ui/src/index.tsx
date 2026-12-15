import type { ComponentPropsWithoutRef } from 'react';

type ButtonLinkProps = ComponentPropsWithoutRef<'a'> & {
  variant?: 'solid' | 'outline' | 'white';
};

export function ButtonLink({ variant = 'solid', className = '', children, ...props }: ButtonLinkProps) {
  return <a className={`button button--${variant} ${className}`.trim()} {...props}>{children}</a>;
}

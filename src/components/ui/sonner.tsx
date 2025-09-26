'use client';

import { useTheme } from 'next-themes';
import { Toaster as Sonner, ToasterProps } from 'sonner';

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'light' } = useTheme();

  return (
    <Sonner
      theme="light"
      className="toaster group"
      style={
        {
          '--normal-bg': 'var(--card)',
          '--normal-text': 'var(--card-foreground)',
          '--normal-border': 'var(--border)',
          '--success-bg': 'var(--green-500)',
          '--success-text': 'var(--white)',
          '--success-border': 'var(--green-600)',
          '--error-bg': 'var(--red-500)',
          '--error-text': 'var(--white)',
          '--error-border': 'var(--red-600)',
          '--warning-bg': 'var(--orange-500)',
          '--warning-text': 'var(--white)',
          '--warning-border': 'var(--orange-600)',
          '--info-bg': 'var(--blue-500)',
          '--info-text': 'var(--white)',
          '--info-border': 'var(--blue-600)',
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };

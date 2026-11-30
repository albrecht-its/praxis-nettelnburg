import * as D from '@radix-ui/react-dialog';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

/** Schlanker, barrierearmer Dialog (Fokusfalle, Esc, Fokus-Rückgabe via Radix). */
export function Dialog(props: ComponentPropsWithoutRef<typeof D.Root>) {
  return <D.Root {...props} />;
}

export function DialogContent({ className = '', children, ...rest }: ComponentPropsWithoutRef<typeof D.Content> & { children: ReactNode }) {
  return (
    <D.Portal>
      <D.Overlay className="dialog-overlay fixed inset-0 z-50 bg-[hsl(50_30%_8%/0.72)]" />
      <D.Content
        {...rest}
        className={`dialog-content fixed left-1/2 top-1/2 z-50 w-[calc(100%-1.5rem)] -translate-x-1/2 -translate-y-1/2 shadow-2xl focus:outline-none ${className}`}
      >
        {children}
      </D.Content>
    </D.Portal>
  );
}

export const DialogTitle = D.Title;
export const DialogDescription = D.Description;
export const DialogClose = D.Close;

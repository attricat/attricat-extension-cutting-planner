// Text that opens an Attricat record through the host, or plain text when
// there is no record or nothing to open it with.
import type { ReactNode } from 'react';
import { Link } from '@mui/material';

export function RecordLink({ id, onOpen, children }: { id: string | null | undefined; onOpen?: (recordId: string) => void; children: ReactNode }) {
  if (!id || !onOpen) return <>{children}</>;
  return (
    <Link
      component="button"
      type="button"
      underline="hover"
      onClick={(event) => {
        // Inside a selectable table row: open the record, not the selection.
        event.stopPropagation();
        onOpen(id);
      }}
      sx={{ font: 'inherit', verticalAlign: 'baseline', textAlign: 'left' }}
    >
      {children}
    </Link>
  );
}

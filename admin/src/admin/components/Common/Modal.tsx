import type { ReactNode } from "react";

export default function Modal({ open, children }: { open: boolean; children: ReactNode }) {
  if (!open) return null;
  return <div className="modal">{children}</div>;
}

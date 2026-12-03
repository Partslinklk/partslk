import type { ReactNode } from "react";

/** Centered message block used for 404, error and empty states. Plain markup: usable from server and client components. */
export function StatusPage({
  code,
  title,
  text,
  children,
}: {
  code?: string;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <main className="status-page">
      {code ? <span className="status-code">{code}</span> : null}
      <h1>{title}</h1>
      <p>{text}</p>
      {children ? <div className="status-actions">{children}</div> : null}
    </main>
  );
}

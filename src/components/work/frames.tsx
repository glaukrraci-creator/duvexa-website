import type { ReactNode } from "react";

/**
 * The story's object in small form: a frameless browser window, and the same window at phone width.
 * Children fill the view area. Purely presentational; meaning comes from the alt text inside.
 */
export function BrowserFrame({ domain, children, className }: { domain: string; children: ReactNode; className?: string }) {
  return (
    <div className={`frame${className ? ` ${className}` : ""}`}>
      <div className="frame-chrome" aria-hidden="true">
        <i /><i /><i />
        <span className="frame-url">{domain}</span>
      </div>
      <div className="frame-view">{children}</div>
    </div>
  );
}

export function PhoneFrame({ domain, children, className }: { domain: string; children: ReactNode; className?: string }) {
  return (
    <div className={`frame frame-phone${className ? ` ${className}` : ""}`}>
      <div className="frame-chrome" aria-hidden="true">
        <span className="frame-url">{domain}</span>
      </div>
      <div className="frame-view">{children}</div>
    </div>
  );
}

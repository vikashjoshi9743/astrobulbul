import { useEffect } from 'react';

interface StructuredDataProps {
  id: string;
  data: Record<string, unknown>;
}

/**
 * Safely injects route-specific Schema.org JSON-LD into <head> and cleans it up on unmount.
 */
export function StructuredData({ id, data }: StructuredDataProps) {
  useEffect(() => {
    const scriptId = `jsonld-${id}`;
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, [id, data]);

  return null;
}

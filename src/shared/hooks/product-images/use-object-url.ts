"use client";

import { useEffect, useState } from "react";

interface ObjectUrlEntry {
  file: File;
  url: string;
}

// Full-size URL for a chosen file, alive only while the component that shows it is mounted.
export function useObjectUrl(file: File | null): string | null {
  // State
  const [entry, setEntry] = useState<ObjectUrlEntry | null>(null);

  // Effects
  useEffect(() => {
    if (!file) return;

    const url = URL.createObjectURL(file);

    // The URL must be created in the effect (not in render) so Strict Mode cannot leak or reuse a revoked one.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEntry({ file, url });

    return () => {
      URL.revokeObjectURL(url);
      setEntry(null);
    };
  }, [file]);

  return entry && entry.file === file ? entry.url : null;
}

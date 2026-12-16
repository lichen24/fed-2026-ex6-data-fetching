"use client";

export function ErrorAlert({ error }: { error: unknown }) {
  return (
    <div role="alert">
      <h3>Something went wrong</h3>
      <p>{error instanceof Error ? error.message : "Unknown error"}</p>
    </div>
  );
}
"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";
import type { FallbackProps } from "react-error-boundary";

export function ErrorAlert({ error, resetErrorBoundary }: FallbackProps) {
	const router = useRouter();

	function handleRetry() {
		startTransition(() => {
			router.refresh();
			resetErrorBoundary();
		});
	}

	return (
		<div role="alert">
			<h3>Something went wrong</h3>
			<p>{error instanceof Error ? error.message : "Unknown error"}</p>
			<button type="button" onClick={handleRetry}>
				Retry
			</button>
		</div>
	);
}

/**
 * Centered loading indicator; same visual weight everywhere loading state appears.
 */
export function LoadingSpinner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`h-10 w-10 animate-spin rounded-full border-2 border-brand-200/80 border-t-brand-600 ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}

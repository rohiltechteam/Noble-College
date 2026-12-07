/**
 * Route-level React.Suspense loading indicator matching the Navy/Teal system.
 */
export default function RouteLoader() {
  return (
    <div className="route-loader" role="status" aria-live="polite" aria-label="Loading page">
      <div className="route-loader-inner">
        <div className="route-loader-crest" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
            <path
              d="M16 3L27 8V16C27 22.8 22.3 27.6 16 29.5C9.7 27.6 5 22.8 5 16V8L16 3Z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M11 21V11L21 21V11"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span>Noble College</span>
        <div className="route-loader-bar" aria-hidden="true" />
      </div>
    </div>
  );
}

import OfficialLogo from './OfficialLogo';

/**
 * Route-level React.Suspense loading screen using the exact official Noble College logo
 * and Maroon accent indicator.
 */
export default function RouteLoader() {
  return (
    <div className="route-loader" role="status" aria-live="polite" aria-label="Loading page">
      <div className="route-loader-inner">
        <OfficialLogo size="loader" />
        <div className="route-loader-bar" aria-hidden="true" />
      </div>
    </div>
  );
}

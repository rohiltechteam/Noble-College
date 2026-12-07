import { STATUS_META, VERIFICATION_STATUS } from '../data/verificationRegister';

/**
 * Displays an institutional verification status badge using VERIFICATION_STATUS tokens.
 */
export default function StatusBadge({ status = VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION, customLabel }) {
  const meta = STATUS_META[status] || STATUS_META.CONTENT_PENDING_VERIFICATION;

  return (
    <span className={`status-badge is-${meta.tone}`} title={meta.description}>
      <span className="status-badge-dot" aria-hidden="true" />
      <span>{customLabel || meta.label}</span>
    </span>
  );
}

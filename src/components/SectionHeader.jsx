import SplitText from './SplitText';

/**
 * Reusable editorial section header with animated eyebrow rule, SplitText display heading,
 * optional badge slot, and lead/action slot.
 */
export default function SectionHeader({
  eyebrow,
  headingId,
  segments,
  lead,
  splitMode = 'words',
  centered = false,
  badgeSlot = null,
  rightSlot = null,
}) {
  if (centered) {
    return (
      <div
        style={{
          textAlign: 'center',
          maxWidth: '800px',
          marginInline: 'auto',
          marginBottom: 'clamp(32px, 4.2vw, 52px)',
        }}
      >
        <div className="eyebrow" style={{ justifyContent: 'center' }}>
          <span className="eyebrow-bar" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 id={headingId} className="editorial-h2" data-scroll-split>
          <SplitText mode={splitMode} segments={segments} />
        </h2>
        {badgeSlot && (
          <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'center' }}>
            {badgeSlot}
          </div>
        )}
        {lead && (
          <p className="lead-copy reveal-up" style={{ margin: '16px auto 0' }}>
            {lead}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="split-header">
      <div>
        <div className="eyebrow">
          <span className="eyebrow-bar" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 id={headingId} className="editorial-h2" data-scroll-split>
          <SplitText mode={splitMode} segments={segments} />
        </h2>
        {badgeSlot && <div style={{ marginTop: '14px' }}>{badgeSlot}</div>}
      </div>
      <div>
        {lead && <p className="lead-copy reveal-up">{lead}</p>}
        {rightSlot}
      </div>
    </div>
  );
}

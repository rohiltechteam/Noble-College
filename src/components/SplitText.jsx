import { Fragment } from 'react';

/**
 * Declarative JSX character/word/line splitter producing overflow-masked `.split-unit` spans.
 * Emphasized segments (`{ text, em: true }`) render with a kinetic `.split-em-underline`
 * swept smoothly by GSAP without mutating DOM `innerHTML` in StrictMode.
 */
export default function SplitText({ segments, mode = 'words', highlightUnderline = true }) {
  const splitSegment = (str, segIndex) => {
    if (mode === 'chars') {
      const tokens = str.split(/(\s+)/);
      return tokens.map((token, tIdx) => {
        if (/^\s+$/.test(token)) {
          return <Fragment key={`${segIndex}-sp-${tIdx}`}> </Fragment>;
        }
        return (
          <span
            key={`${segIndex}-w-${tIdx}`}
            style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
          >
            {Array.from(token).map((ch, cIdx) => (
              <span className="split-mask" key={`${segIndex}-c-${tIdx}-${cIdx}`}>
                <span className="split-unit">{ch}</span>
              </span>
            ))}
          </span>
        );
      });
    }

    if (mode === 'lines') {
      return (
        <span className="split-mask" style={{ display: 'block' }}>
          <span className="split-unit" style={{ display: 'block' }}>
            {str}
          </span>
        </span>
      );
    }

    return str.split(/(\s+)/).map((tok, tIdx) => {
      if (/^\s+$/.test(tok)) {
        return <Fragment key={`${segIndex}-sp-${tIdx}`}> </Fragment>;
      }
      return (
        <span className="split-mask" key={`${segIndex}-w-${tIdx}`}>
          <span className="split-unit">{tok}</span>
        </span>
      );
    });
  };

  return (
    <>
      {segments.map((seg, idx) => {
        if (typeof seg === 'string') {
          return <Fragment key={idx}>{splitSegment(seg, idx)}</Fragment>;
        }
        if (seg.em) {
          return (
            <em key={idx} className={highlightUnderline ? 'split-em-wrap' : undefined}>
              {splitSegment(seg.text, idx)}
              {highlightUnderline && <span className="split-em-underline" aria-hidden="true" />}
            </em>
          );
        }
        return <Fragment key={idx}>{splitSegment(seg.text, idx)}</Fragment>;
      })}
    </>
  );
}

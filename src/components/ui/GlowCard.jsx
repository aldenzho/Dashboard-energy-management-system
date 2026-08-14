import './GlowCard.css';

/**
 * GlowCard — shared panel wrapper with neon border & top gradient line.
 * Props:
 *   title    (string)  — panel title displayed in header
 *   dotColor (string)  — 'cyan' | 'purple' | 'green' (default: cyan)
 *   children (ReactNode)
 *   style    (object)  — optional inline style
 *   className (string) — additional class names
 */
export default function GlowCard({ title, dotColor = 'cyan', children, style, className = '' }) {
  // Jika style mengandung display:flex, children langsung jadi flex item
  const isFlexCol = style?.display === 'flex';

  return (
    <div className={`glow-card ${className}`} style={style}>
      {title && (
        <div className="card-header">
          <span className={`card-title-dot ${dotColor !== 'cyan' ? dotColor : ''}`} />
          <h3 className="card-title">{title}</h3>
        </div>
      )}
      {/* Wrapper mengisi sisa ruang jika card flex */}
      {isFlexCol
        ? <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>{children}</div>
        : children
      }
    </div>
  );
}

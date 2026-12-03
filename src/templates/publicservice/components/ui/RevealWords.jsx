/**
 * Renders a heading with every word wrapped in a mask, so words can rise into
 * view. The full text stays a single readable string for assistive tech.
 */
export const RevealWords = ({ text, as: Tag = 'h2', className, id, onScroll = true }) => (
  <Tag className={className} id={id} aria-label={text} data-reveal-words={onScroll ? '' : undefined}>
    {text.split(' ').map((word, index) => (
      <span key={`${word}-${index}`} aria-hidden="true">
        <span className="reveal-mask">
          <span className="reveal-word inline-block">{word}</span>
        </span>{' '}
      </span>
    ))}
  </Tag>
)

import styles from './Wordmark.module.css';

interface Props {
  as?: 'span' | 'div';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * The AXON wordmark: letterspaced uppercase sans, matching the lettering on the
 * pack. Precision rather than apothecary. The brand is a laboratory brief and a
 * black block bottle, not a serif on an amber jar.
 */
export function Wordmark({ as: Tag = 'span', size = 'md' }: Props) {
  return <Tag className={`${styles.mark} ${styles[size]}`}>AXON</Tag>;
}

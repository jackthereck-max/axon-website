import styles from './Wordmark.module.css';

interface Props {
  /** Renders as an h1-free brand mark by default. */
  as?: 'span' | 'div';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * The AXON wordmark.
 *
 * Carefully spaced uppercase sans. The counter of the O carries one narrow
 * alloy cut, which is the only piece of custom drawing in the mark. The X is
 * left alone: it is a letter, not a neuron.
 */
export function Wordmark({ as: Tag = 'span', size = 'md' }: Props) {
  return (
    <Tag className={`${styles.mark} ${styles[size]}`} aria-label="AXON">
      <span aria-hidden="true">
        A<span className={styles.x}>X</span>
        <span className={styles.o}>O</span>N
      </span>
    </Tag>
  );
}

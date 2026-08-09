import styles from './Wordmark.module.css';

interface Props {
  as?: 'span' | 'div';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * The AXON wordmark: letterspaced uppercase Fraunces.
 *
 * Wide tracking on a high-contrast serif is the oldest apothecary signal there
 * is, which is exactly the association this brand wants and the reason the mark
 * is not set in the body sans.
 */
export function Wordmark({ as: Tag = 'span', size = 'md' }: Props) {
  return <Tag className={`${styles.mark} ${styles[size]}`}>AXON</Tag>;
}

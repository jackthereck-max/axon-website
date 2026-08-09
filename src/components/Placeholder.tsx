import { isPlaceholder, placeholderText } from '../content/axonContent';

interface Props {
  value: string;
}

/**
 * Renders a content string, marking it visibly when it is still a placeholder.
 *
 * Placeholders are deliberately obvious. Copy that is missing but looks
 * finished is exactly how an invented ingredient or an unapproved claim reaches
 * a live site, so this component makes the gap impossible to miss and gives the
 * client a visual list of what they still owe. Every one is also listed in
 * CONTENT-TODO.md.
 */
export function Placeholder({ value }: Props) {
  if (!isPlaceholder(value)) return value;

  return (
    <span className="placeholder" title="Content to be supplied by the client.">
      {placeholderText(value)}
    </span>
  );
}

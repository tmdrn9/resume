import { Fragment, ReactNode } from 'react';

type RichTextOptions = {
  highlightAuthor?: boolean;
};

export function renderRichText(content: string, options: RichTextOptions = {}): ReactNode[] {
  return content.split(/(\*\*[^*]+\*\*|Lee, S\. L\.)/g).map((part) => {
    const isBold = part.startsWith('**') && part.endsWith('**');
    const isAuthor = options.highlightAuthor && part === 'Lee, S. L.';

    return isBold || isAuthor ? (
      <strong key={part}>{isBold ? part.slice(2, -2) : part}</strong>
    ) : (
      <Fragment key={part}>{part}</Fragment>
    );
  });
}

import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { Box } from '@mui/material';

import { tokens } from '../../theme';

export type JournalTextProps = {
  text: string;
  /** Words that moved the score. */
  keywords: string[];
};

function escapePattern(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Journal text with the words that moved the score marked in place. */
export default function JournalText({ text, keywords }: JournalTextProps): ReactNode {
  const words = [...new Set(keywords.map((word) => word.trim()).filter(Boolean))];
  if (words.length === 0) {
    return <>{text}</>;
  }

  const pattern = new RegExp(`(${words.map(escapePattern).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, index) => {
        const hit = words.some((word) => word.toLowerCase() === part.toLowerCase());
        if (!hit) {
          return <Fragment key={`${index}-${part}`}>{part}</Fragment>;
        }
        return (
          <Box
            key={`${index}-${part}`}
            component="mark"
            sx={{
              bgcolor: tokens.colors.primaryLight,
              color: 'inherit',
              px: '2px',
              borderRadius: '4px',
            }}
          >
            {part}
          </Box>
        );
      })}
    </>
  );
}

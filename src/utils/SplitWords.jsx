import React from 'react';

// Splits a heading into words so each can rise in on its own. The text stays a
// plain run of words for screen readers and copy and paste.
export default function SplitWords({ text }) {
  const words = String(text).split(' ');
  return words.map((word, i) => (
    <React.Fragment key={`${word}-${i}`}>
      <span className="word" style={{ '--w': i }}>
        {word}
      </span>
      {i < words.length - 1 ? ' ' : null}
    </React.Fragment>
  ));
}

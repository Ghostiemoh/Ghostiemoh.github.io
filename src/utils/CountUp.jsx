import React from 'react';
import { useCountUp } from './motion';

// A figure that counts up to its value as it enters view. Screen readers get the
// final text only; the moving digits are hidden from them.
export default function CountUp({ value, as: Tag = 'span', className = '' }) {
  const { ref, display } = useCountUp(value);
  return (
    <Tag ref={ref} className={`count-up ${className}`.trim()}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
    </Tag>
  );
}

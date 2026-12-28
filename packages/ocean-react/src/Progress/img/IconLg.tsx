import React from 'react';
import {
  colorBrandPrimaryUp,
  colorBrandPrimaryPure,
  opacityLevelMedium,
} from '@useblu/ocean-tokens/web/tokens';

const IconLg: React.FunctionComponent = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      opacity={opacityLevelMedium}
      cx="16"
      cy="16"
      r="14"
      stroke={colorBrandPrimaryUp}
      strokeWidth="4"
    />
    <path
      d="M16 2C17.8385 2 19.659 2.36212 21.3576 3.06569C23.0561 3.76925 24.5995 4.80049 25.8995 6.10051C27.1995 7.40053 28.2307 8.94388 28.9343 10.6424C29.6379 12.341 30 14.1615 30 16"
      stroke={colorBrandPrimaryPure}
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default IconLg;

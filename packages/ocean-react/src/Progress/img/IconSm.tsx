import React from 'react';
import {
  colorBrandPrimaryUp,
  colorBrandPrimaryPure,
  opacityLevelMedium,
} from '@useblu/ocean-tokens/web/tokens';

const IconSm: React.FunctionComponent = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      opacity={opacityLevelMedium}
      cx="8"
      cy="8"
      r="6"
      stroke={colorBrandPrimaryUp}
      strokeWidth="4"
    />
    <path
      d="M8 2C8.78793 2 9.56815 2.15519 10.2961 2.45672C11.0241 2.75825 11.6855 3.20021 12.2426 3.75736C12.7998 4.31451 13.2417 4.97595 13.5433 5.7039C13.8448 6.43185 14 7.21207 14 8"
      stroke={colorBrandPrimaryPure}
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default IconSm;

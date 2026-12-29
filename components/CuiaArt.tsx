import React from 'react';

/** Corpo da cuia visto de cima, com a gota laranja e o anel da logo. Desenho em 1000 x 1000. */
export const CuiaBody: React.FC<{ ring?: boolean }> = ({ ring = true }) => (
  <svg viewBox="0 0 1000 1000" className="dial-art" aria-hidden="true">
    <defs>
      <radialGradient id="gourd" cx="36%" cy="24%" r="80%">
        <stop offset="0" stopColor="#4a443f" />
        <stop offset=".34" stopColor="#211e1b" />
        <stop offset="1" stopColor="#070606" />
      </radialGradient>
      <linearGradient id="gourd-edge" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6e3c6" />
        <stop offset=".45" stopColor="#b9783f" />
        <stop offset="1" stopColor="#4d2f1a" />
      </linearGradient>
      <linearGradient id="drop" x1=".7" y1="0" x2=".3" y2="1">
        <stop offset="0" stopColor="#f08a32" />
        <stop offset="1" stopColor="#c84a10" />
      </linearGradient>
      <linearGradient id="ring-left" gradientUnits="userSpaceOnUse" x1="520" y1="60" x2="170" y2="860">
        <stop offset="0" stopColor="#c98d58" stopOpacity="0" />
        <stop offset=".25" stopColor="#dca468" />
        <stop offset=".75" stopColor="#a4683a" />
        <stop offset="1" stopColor="#7a4e2b" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="ring-right" gradientUnits="userSpaceOnUse" x1="800" y1="180" x2="800" y2="850">
        <stop offset="0" stopColor="#c98d58" stopOpacity="0" />
        <stop offset=".45" stopColor="#c17a43" />
        <stop offset="1" stopColor="#7a4e2b" stopOpacity="0" />
      </linearGradient>
    </defs>
    <circle cx="500" cy="500" r="384" fill="url(#gourd)" stroke="url(#gourd-edge)" strokeWidth="4" />
    <path d="M 873 408 A 384 384 0 0 1 372 862 A 420 420 0 0 0 873 408 Z" fill="url(#drop)" />
    {ring && (
      <>
        <path d="M 610 79 A 435 435 0 0 0 225 837" fill="none" stroke="url(#ring-left)" strokeWidth="5" strokeLinecap="round" />
        <path d="M 800 185 A 435 435 0 0 1 790 824" fill="none" stroke="url(#ring-right)" strokeWidth="5" strokeLinecap="round" />
      </>
    )}
  </svg>
);

/** A bomba, por cima de tudo. */
export const CuiaStraw: React.FC = () => (
  <svg viewBox="0 0 1000 1000" className="dial-art dial-straw" aria-hidden="true">
    <defs>
      <linearGradient id="silver" gradientUnits="userSpaceOnUse" x1="623" y1="254" x2="651" y2="270">
        <stop offset="0" stopColor="#57524e" />
        <stop offset=".2" stopColor="#d9d7d3" />
        <stop offset=".42" stopColor="#ffffff" />
        <stop offset=".68" stopColor="#a9a5a1" />
        <stop offset=".84" stopColor="#5d5550" />
        <stop offset="1" stopColor="#d08a55" />
      </linearGradient>
      <linearGradient id="silver-tip" gradientUnits="userSpaceOnUse" x1="731" y1="94" x2="755" y2="116">
        <stop offset="0" stopColor="#57524e" />
        <stop offset=".22" stopColor="#dedcd8" />
        <stop offset=".45" stopColor="#ffffff" />
        <stop offset=".72" stopColor="#9d9995" />
        <stop offset="1" stopColor="#d08a55" />
      </linearGradient>
      <linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="676" y1="138" x2="724" y2="168">
        <stop offset="0" stopColor="#8a5a30" />
        <stop offset=".35" stopColor="#fbe3bb" />
        <stop offset=".7" stopColor="#c98a4e" />
        <stop offset="1" stopColor="#6d4323" />
      </linearGradient>
      <linearGradient id="dip" gradientUnits="userSpaceOnUse" x1="580" y1="361" x2="625" y2="283">
        <stop offset="0" stopColor="#000" />
        <stop offset="1" stopColor="#fff" />
      </linearGradient>
      <mask id="dipped" maskUnits="userSpaceOnUse" x="0" y="-100" width="1000" height="1100">
        <rect x="0" y="-100" width="1000" height="1100" fill="url(#dip)" />
      </mask>
    </defs>
    <g mask="url(#dipped)" fill="none">
      <path d="M 588 372 L 716 158" stroke="#000" strokeOpacity=".32" strokeWidth="30" strokeLinecap="round" />
      <path d="M 575 370 L 702 150" stroke="url(#silver)" strokeWidth="30" />
      <path d="M 699 155 C 716 126 738 100 786 54" stroke="url(#silver-tip)" strokeWidth="28" />
      <ellipse cx="786" cy="54" rx="14" ry="5.5" transform="rotate(46 786 54)" fill="#2b2724" stroke="#f3efe9" strokeWidth="3" />
      <ellipse cx="701" cy="152" rx="27" ry="15" transform="rotate(30 701 152)" fill="url(#gold)" />
    </g>
  </svg>
);

import React from 'react';
import { asset } from '../constants';

/** Versão deitada da logo, para o menu: o símbolo e o nome são recortes da arte original. */
const Logo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`logo flex items-center gap-2 ${className}`}>
    <img src={asset('logo/simbolo.webp')} alt="" width={383} height={386} className="logo-symbol h-full w-auto" />
    <img src={asset('logo/nome.webp')} alt="AquiTchê" width={964} height={214} className="mt-[7%] h-[52%] w-auto" />
  </span>
);

export default Logo;

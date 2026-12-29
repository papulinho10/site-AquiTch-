import React from 'react';
import { Instagram, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { asset, COMPANY_INFO } from '../constants';
import { whatsappLink } from '../lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

const Footer: React.FC = () => {
  const linkClass = 'inline-flex items-center gap-3 py-2 text-muted transition-colors hover:text-ember-light';

  return (
    <footer className="relative border-t border-line bg-[#0b0a09]">
      <div className="shell grid gap-x-12 gap-y-14 pb-10 pt-16 md:grid-cols-[1.5fr_1fr_1.2fr] md:pt-24">
        <div>
          <img
            src={asset('logo/aquitche-logo.webp')}
            alt="AquiTchê Turismo e Viagens"
            width={980}
            height={722}
            loading="lazy"
            className="-ml-1 w-[270px] md:w-[320px]"
          />
          <p className="mt-8 max-w-[40ch] text-muted">
            Sua parceira oficial <strong className="font-semibold text-ink">Parksnet</strong> na Serra Gaúcha. Proporcionamos as melhores experiências com segurança, praticidade e muita diversão!
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Links Rápidos</h2>
          <ul className="mt-5">
            <li><Link to="/" className={linkClass}>Início</Link></li>
            <li><Link to="/ingressos" className={linkClass}>Comprar Ingressos</Link></li>
            <li><Link to="/" state={{ section: 'avaliacoes' }} className={linkClass}>Avaliações</Link></li>
            <li><Link to="/" state={{ section: 'roteiro' }} className={linkClass}>Monte seu roteiro</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl">Contato</h2>
          <ul className="mt-5">
            <li>
              <a href={whatsappLink('Olá, vim pelo site da AquiTchê e gostaria de saber mais sobre os ingressos!')} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <WhatsAppIcon className="text-ember" />
                {COMPANY_INFO.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${COMPANY_INFO.email}`} className={linkClass}>
                <Mail size={20} className="shrink-0 text-ember" aria-hidden="true" />
                {COMPANY_INFO.email}
              </a>
            </li>
            <li>
              <a href={COMPANY_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <Instagram size={20} className="shrink-0 text-ember" aria-hidden="true" />
                @aquitcheturismo
              </a>
            </li>
            <li className="inline-flex items-center gap-3 py-2 text-muted">
              <MapPin size={20} className="shrink-0 text-ember" aria-hidden="true" />
              Gramado, RS - Brasil
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="shell py-7 pr-24 text-[15px] text-muted">
          &copy; {new Date().getFullYear()} AquiTchê Turismo. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

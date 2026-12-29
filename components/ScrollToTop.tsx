import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Ao trocar de página, começa do topo. Ao usar o "voltar" do navegador, devolve o ponto em que a pessoa estava.
 * Links do menu para uma parte da página inicial chegam com { state: { section: 'id-da-parte' } }.
 */
const ScrollToTop = () => {
  const { pathname, key, state } = useLocation();
  const type = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const place = pathname + key;

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  useLayoutEffect(() => {
    const section = (state as { section?: string } | null)?.section;
    const target = type !== 'POP' && section ? document.getElementById(section) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: type === 'POP' ? positions.current.get(place) ?? 0 : 0, left: 0, behavior: 'instant' });

    const remember = () => positions.current.set(place, window.scrollY);
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [place]);

  return null;
};

export default ScrollToTop;

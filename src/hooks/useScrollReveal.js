import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Revela os elementos `.reveal` ao rolar a página.
 *
 * 27/11/2026: cada chamada agora tem o PRÓPRIO temporizador e desfaz o que criou ao sair. Antes um temporizador global
 * fazia uma seção cancelar a outra (várias chamam o hook ao mesmo tempo) e a limpeza era vazia — os ScrollTriggers se
 * acumulavam a cada troca de página. Quem pediu menos movimento no sistema vê tudo já no lugar.
 */
const useScrollReveal = () => {
    useEffect(() => {
        const reduzir = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const criados = [];
        const timer = setTimeout(() => {
            document.querySelectorAll('.reveal:not(.gsap-active)').forEach((el) => {
                el.classList.add('gsap-active');
                if (reduzir) { el.style.opacity = 1; el.style.transform = 'none'; return; }
                el.style.transition = 'none';
                const m = el.className.match(/delay-(\d+)/);
                const tween = gsap.fromTo(
                    el,
                    { y: 40, opacity: 0 },
                    {
                        y: 0, opacity: 1, duration: 0.9, delay: m ? parseInt(m[1], 10) / 1000 : 0, ease: 'expo.out',
                        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
                    }
                );
                criados.push({ el, tween });
            });
        }, 60);

        return () => {
            clearTimeout(timer);
            criados.forEach(({ el, tween }) => {
                tween.scrollTrigger?.kill();
                tween.kill();
                el.classList.remove('gsap-active');
                el.style.opacity = '';
                el.style.transform = '';
            });
        };
    }, []);
};

export default useScrollReveal;

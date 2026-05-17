import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let initTimeout;

const useScrollReveal = () => {
    useEffect(() => {
        clearTimeout(initTimeout);
        
        initTimeout = setTimeout(() => {
            const elements = document.querySelectorAll('.reveal:not(.gsap-active)');
            
            elements.forEach((el) => {
                el.classList.add('gsap-active');
                el.style.transition = 'none';
                
                let delay = 0;
                const delayMatch = el.className.match(/delay-(\d+)/);
                if (delayMatch) {
                    delay = parseInt(delayMatch[1]) / 1000;
                }

                gsap.fromTo(el, 
                    {
                        y: 80,
                        opacity: 0,
                        scale: 0.95
                    },
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 1.5,
                        delay: delay,
                        ease: 'expo.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );
            });
        }, 100);

        return () => {
            // Let the global ScrollTrigger instances live through StrictMode's fake unmount
        };
    }, []);
};

export default useScrollReveal;

import React, { useEffect, useRef } from 'react';
import './Lightbox.css';

/** Visualizador de imagem: diálogo modal acessível — foco vai para o Fechar, Esc fecha e devolve o foco. */
const Lightbox = ({ isOpen, image, onClose, titulo = 'Imagem ampliada' }) => {
    const fechar = useRef(null);

    useEffect(() => {
        if (!isOpen) return undefined;
        const antes = document.activeElement;
        const rolagem = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        fechar.current?.focus();
        const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handleEsc);
        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = rolagem;
            if (antes && antes.focus) antes.focus();
        };
    }, [isOpen, onClose]);

    if (!isOpen || !image) return null;

    return (
        <div className="lightbox-overlay" onClick={onClose}>
            <div className="lightbox-content" role="dialog" aria-modal="true" aria-label={titulo} onClick={(e) => e.stopPropagation()}>
                <button ref={fechar} type="button" className="lightbox-close" onClick={onClose} aria-label="Fechar">
                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
                <img src={image} alt={titulo} className="lightbox-image" />
            </div>
        </div>
    );
};

export default Lightbox;

import { useLayoutEffect, useRef } from 'react';
import { motion, usePresence } from 'framer-motion';
import './FavoriteCard.css';
import { thumbnail } from '../data/favorites';

const getBrightness = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000;
};

export function FavoriteGridCard({ data, onOpen, hoverEnabled = true, isOpen = false }) {
    const isLight = getBrightness(data.bgColor) > 128;
    const cardClassName = [
        'favorite-card',
        hoverEnabled && 'favorite-card--hoverable',
        isOpen && 'favorite-card--open',
    ].filter(Boolean).join(' ');
    const imageClassName = `favorite-card__image${data.contain ? ' favorite-card__image--contain' : ''}`;
    const overlayClassName = `favorite-card__hover favorite-card__hover--${isLight ? 'light' : 'dark'}`;

    return (
        <motion.li
            layout
            layoutId={data.id}
            className={cardClassName}
            onClick={() => onOpen(data.id)}
            role="button"
            tabIndex={0}
            aria-label={data.title + ' by ' + data.author}
            onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onOpen(data.id);
                }
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
                layout: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.15 }
            }}
        >
            <div className="favorite-card__bg" style={{ backgroundColor: data.bgColor }} />

            <img
                src={thumbnail(data)}
                loading="lazy" decoding="async"
                alt={data.title}
                className={imageClassName}
                draggable={false}
            />

            <div className={overlayClassName}>
                <h3 className="favorite-card__title">{data.title}</h3>
                <p className="favorite-card__author">{data.author}</p>
            </div>
        </motion.li>
    );
}

function FavoriteContent({ data }) {
    const renderDescription = () => {
        if (!data.descriptionLink) return data.description;

        const { text, href } = data.descriptionLink;
        const [before, ...afterParts] = data.description.split(text);

        return (
            <>
                {before}
                <a href={href} target="_blank" rel="noreferrer">{text}</a>
                {afterParts.join(text)}
            </>
        );
    };

    return (
        <div className="favorite-modal__body">
            <img className="favorite-modal__art" src={data.image} alt={data.title} />
            {data.description && data.description !== 'coming soon' && (
                <p className="favorite-modal__description">{renderDescription()}</p>
            )}
        </div>
    );
}

export function FavoriteModal({ data, onClose }) {
    const [isPresent, safeToRemove] = usePresence();
    const isLight = getBrightness(data.bgColor) > 128;
    const barText = isLight ? '#000000' : '#ffffff';
    const barTextSecondary = isLight ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.6)';
    const selectionText = isLight ? '#000000' : '#ffffff';
    const modalId = `fav-modal-${data.id}`;

    const dialog = useRef(null);
    useLayoutEffect(() => {
        const element = dialog.current;
        element.showModal();
        return () => element.close();
    }, []);

    const finishExit = (event) => {
        if (!isPresent && event.target === event.currentTarget) {
            safeToRemove();
        }
    };

    return (
        <dialog
            ref={dialog}
            aria-labelledby={modalId + '-title'}
            onCancel={event => {
                event.preventDefault();
                onClose();
            }}
            className={`favorite-modal${isPresent ? '' : ' favorite-modal--exiting'}`}
            onAnimationEnd={finishExit}
        >
            <motion.div
                className="favorite-modal__backdrop"
                onClick={onClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
            />

            <motion.div
                id={modalId}
                className="favorite-modal__content"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
            >
                <style>{`#${modalId} ::selection { background-color: ${data.bgColor}; color: ${selectionText}; }`}</style>

                <div className="favorite-modal__bar" style={{ backgroundColor: data.bgColor }}>
                    <div className="favorite-modal__heading">
                        <h2 id={modalId + '-title'} className="favorite-modal__title" style={{ color: barText }}>
                            {data.title}
                        </h2>
                        <p className="favorite-modal__author" style={{ color: barTextSecondary }}>
                            {data.author}
                        </p>
                    </div>
                    <motion.button
                        className="favorite-modal__close"
                        aria-label="Close favorite"
                        style={{ color: barText }}
                        onClick={onClose}
                        whileHover={{ opacity: 1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </motion.button>
                </div>

                <FavoriteContent data={data} />
            </motion.div>
        </dialog>
    );
}

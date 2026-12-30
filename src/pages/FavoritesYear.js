import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import ThemedPageHeader from '../components/ThemedPageHeader';
import { FavoriteGridCard, FavoriteModal } from '../components/FavoriteCard';
import NotFound from './NotFound';
import { FAVORITE_YEARS, shuffleArray, getFavoritesByYear, filterByTypes, FAVORITE_TYPES, TYPE_LABELS, getYearTheme } from '../data/favorites';
import './FavoritesYear.css';

function FilterBar({ activeFilters, toggleFilter, clearFilters }) {
    const types = Object.values(FAVORITE_TYPES);
    const hasActiveFilters = activeFilters.size > 0;

    return (
        <div className="filter-bar">
            <div className="filter-bar__inner">
                <div className="filter-bar__main">
                    <div className="filter-bar__list">
                        {types.map((type) => (
                            <motion.button
                                key={type}
                                onClick={() => toggleFilter(type)}
                                className="filter-bar__button"
                                aria-pressed={activeFilters.has(type)}
                                animate={{ color: activeFilters.has(type) ? '#ffffff' : '#c7c7c7' }}
                                transition={{ duration: 0.1 }}
                                whileHover={{
                                    scale: 1.05,
                                    color: activeFilters.has(type) ? '#e5e5e5' : '#9ca3af'
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {TYPE_LABELS[type]}
                            </motion.button>
                        ))}
                    </div>
                </div>

                <AnimatePresence>
                    {hasActiveFilters && (
                        <motion.button
                            onClick={clearFilters}
                            className="filter-bar__clear" aria-label="Clear filters"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

export default function FavoritesYear() {
    const { year } = useParams();
    if (!FAVORITE_YEARS.map(String).includes(year)) return <NotFound />;
    return <YearGallery key={year} year={year} />;
}

function YearGallery({ year }) {
    const [params, setParams] = useSearchParams();
    const [isHoverSuppressed, setIsHoverSuppressed] = useState(false);
    const [activeFilters, setActiveFilters] = useState(new Set());

    const theme = getYearTheme(year);
    const [stableOrder, setOrder] = useState(() => shuffleArray(getFavoritesByYear(year)));
    const selected = stableOrder.find(item => item.id === params.get('pick'));
    const openId = selected?.id;

    const displayedFavorites = filterByTypes(stableOrder, activeFilters);

    const toggleFilter = (type) => {
        setActiveFilters(prev => {
            const next = new Set(prev);
            if (next.has(type)) next.delete(type);
            else next.add(type);
            return next;
        });
    };

    const clearFilters = () => setActiveFilters(new Set());

    const open = (id) => setParams({ pick: id }, { replace: true });
    const close = () => {
        setIsHoverSuppressed(true);
        setParams({}, { replace: true });
    };

    const restoreHover = () => {
        if (!openId && isHoverSuppressed) {
            setIsHoverSuppressed(false);
        }
    };

    const wrapperClassName = `favorites-year__grid-wrapper${openId ? ' favorites-year__grid-wrapper--locked' : ''}`;

    return (
        <>
            <ThemedPageHeader title={year} backTo="/favorites" theme={theme}>
                <button className="favorites-year__shuffle" onClick={() => setOrder(shuffleArray)}>
                    shuffle
                </button>
            </ThemedPageHeader>
            <AnimatedPage>
            <div className="favorites-year">
                <div className={wrapperClassName} onPointerMove={restoreHover}>
                    <LayoutGroup>
                        <motion.ul className="favorites-year__grid">
                            <AnimatePresence mode="popLayout">
                                {displayedFavorites.map((item) => (
                                    <FavoriteGridCard
                                        key={item.id}
                                        data={item}
                                        onOpen={open}
                                        hoverEnabled={!openId && !isHoverSuppressed}
                                        isOpen={openId === item.id}
                                    />
                                ))}
                            </AnimatePresence>
                        </motion.ul>

                        <AnimatePresence mode="wait">
                            {openId && (
                                <FavoriteModal
                                    key="modal"
                                    data={selected}
                                    onClose={close}
                                />
                            )}
                        </AnimatePresence>
                    </LayoutGroup>

                    {displayedFavorites.length === 0 && (
                        <motion.div
                            className="favorites-year__empty"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <p className="favorites-year__empty-text">
                                {(() => {
                                    const types = [...activeFilters];
                                    const labels = types.map(t => TYPE_LABELS[t].toLowerCase());
                                    if (types.length === 1) {
                                        const t = types[0];
                                        const verb = t === FAVORITE_TYPES.BOOK ? 'read' :
                                                     t === FAVORITE_TYPES.MUSIC ? 'listened to' : 'watched';
                                        return `guess I haven't ${verb} any ${labels[0]} this year`;
                                    }
                                    const read = types.filter(t => t === FAVORITE_TYPES.BOOK);
                                    const watched = types.filter(t => t === FAVORITE_TYPES.MOVIE || t === FAVORITE_TYPES.VIDEO);
                                    const listened = types.filter(t => t === FAVORITE_TYPES.MUSIC);
                                    const parts = [];
                                    if (read.length) parts.push(`read any ${read.map(t => TYPE_LABELS[t].toLowerCase()).join(' or ')}`);
                                    if (watched.length) parts.push(`watched any ${watched.map(t => TYPE_LABELS[t].toLowerCase()).join(' or ')}`);
                                    if (listened.length) parts.push(`listened to any ${listened.map(t => TYPE_LABELS[t].toLowerCase()).join(' or ')}`);
                                    return `guess I haven't ${parts.join(' or ')} this year`;
                                })()}
                            </p>
                            <button onClick={clearFilters} className="favorites-year__empty-clear">
                                Clear filters
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>

            </AnimatedPage>
            <FilterBar
                activeFilters={activeFilters}
                toggleFilter={toggleFilter}
                clearFilters={clearFilters}
            />
        </>
    );
}

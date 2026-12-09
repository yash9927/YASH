import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const scrollToPageTop = () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
};

export default function ScrollToTop() {
  const location = useLocation();

  useLayoutEffect(() => {
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1));
      const target = document.getElementById(targetId);

      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
    }

    scrollToPageTop();
  }, [location.key, location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!('scrollRestoration' in window.history)) return undefined;

    const previousSetting = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    return () => {
      window.history.scrollRestoration = previousSetting;
    };
  }, []);

  useEffect(() => {
    const handleSamePageNavigation = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

      const destination = new URL(link.href, window.location.href);
      const current = new URL(window.location.href);
      const isCurrentPage = destination.origin === current.origin
        && destination.pathname === current.pathname
        && destination.search === current.search
        && destination.hash === current.hash;

      if (isCurrentPage && !destination.hash) scrollToPageTop();
    };

    document.addEventListener('click', handleSamePageNavigation);
    return () => document.removeEventListener('click', handleSamePageNavigation);
  }, []);

  return null;
}

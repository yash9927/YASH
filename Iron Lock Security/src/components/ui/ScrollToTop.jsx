import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant' // Use 'instant' so it snaps to the top immediately on page load
        });
    }, [pathname]);

    return null; // This component doesn't render anything visually
}
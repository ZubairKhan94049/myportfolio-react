import { useEffect } from 'react';

const SectionReveal = () => {
    useEffect(() => {
        const sections = document.querySelectorAll('.section');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section--visible');
                }
            });
        }, { threshold: 0.15 });

        sections.forEach(section => {
            section.classList.add('section--hidden');
            observer.observe(section);
        });

        // Don't hide the first section (home)
        if (sections[0]) {
            sections[0].classList.remove('section--hidden');
            sections[0].classList.add('section--visible');
        }

        return () => observer.disconnect();
    }, []);

    return null;
};

export default SectionReveal;

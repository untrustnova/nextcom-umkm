import { Head } from '@inertiajs/react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useRef } from 'react';
import { AboutSection } from '@/components/profile/about-section';
import { ContactSection } from '@/components/profile/contact-section';
import { FaqSection } from '@/components/profile/faq-section';
import { HeroSection } from '@/components/profile/hero-section';
import { ProcessSection } from '@/components/profile/process-section';
import { ProfileFooter } from '@/components/profile/profile-footer';
import { ProfileHeader } from '@/components/profile/profile-header';
import { ServicesSection } from '@/components/profile/services-section';
import { TestimonialsSection } from '@/components/profile/testimonials-section';
import { WorkSection } from '@/components/profile/work-section';
import { siteContent } from '@/data/site-content';
import { useLocale } from '@/stores/use-locale-store';
import type { HeroSettingData } from '@/types/hero';

type WelcomeProps = {
    hero: HeroSettingData;
};

export default function Welcome({ hero }: WelcomeProps) {
    const { locale } = useLocale();
    const lenisRef = useRef<Lenis | null>(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        if (!prefersReducedMotion) {
            const lenis = new Lenis({
                duration: 1.05,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
            });

            lenisRef.current = lenis;

            let rafId = 0;

            const frame = (time: number) => {
                lenis.raf(time);
                rafId = window.requestAnimationFrame(frame);
            };

            rafId = window.requestAnimationFrame(frame);

            const syncModalScrollLock = () => {
                const isLocked =
                    document.body.hasAttribute('data-scroll-locked') ||
                    document.querySelector('[role="dialog"]') !== null;

                if (isLocked) {
                    lenis.stop();
                    document.documentElement.style.overflow = 'hidden';
                } else {
                    lenis.start();
                    document.documentElement.style.overflow = '';
                }
            };

            const observer = new MutationObserver(syncModalScrollLock);
            observer.observe(document.body, {
                attributes: true,
                attributeFilter: ['data-scroll-locked'],
                childList: true,
                subtree: true,
            });

            syncModalScrollLock();

            return () => {
                observer.disconnect();
                document.documentElement.style.overflow = '';
                window.cancelAnimationFrame(rafId);
                lenis.destroy();
                lenisRef.current = null;
            };
        }

        const syncReducedMotionLock = () => {
            const isLocked =
                document.body.hasAttribute('data-scroll-locked') ||
                document.querySelector('[role="dialog"]') !== null;

            document.documentElement.style.overflow = isLocked ? 'hidden' : '';
        };

        const observer = new MutationObserver(syncReducedMotionLock);
        observer.observe(document.body, {
            attributes: true,
            attributeFilter: ['data-scroll-locked'],
            childList: true,
            subtree: true,
        });

        syncReducedMotionLock();

        return () => {
            observer.disconnect();
            document.documentElement.style.overflow = '';
        };
    }, []);

    const handleNavigate = useCallback((href: string) => {
        if (!href.startsWith('#')) {
            return;
        }

        const target = document.querySelector<HTMLElement>(href);

        if (!target) {
            return;
        }

        if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -84 });
            return;
        }

        target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <Head title={siteContent.hero.pageTitle[locale]} />

            <div className="min-h-dvh w-full bg-background text-foreground">
                <ProfileHeader onNavigate={handleNavigate} />

                <main>
                    <HeroSection hero={hero} onNavigate={handleNavigate} />
                    <AboutSection />
                    <ServicesSection />
                    <ProcessSection />
                    <WorkSection />
                    <TestimonialsSection />
                    <FaqSection />
                    <ContactSection />
                </main>

                <ProfileFooter onNavigate={handleNavigate} />
            </div>
        </MotionConfig>
    );
}

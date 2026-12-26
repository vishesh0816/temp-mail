import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { DOMAINS, InfoModalTopic, TempMailDomain, generateAlias } from './data/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { ProductShowcase } from './components/ProductShowcase';
import { Features } from './components/Features';
import { Benefits } from './components/Benefits';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ActionModal } from './components/ActionModal';
import { Toast, ToastMessage, ToastTone } from './components/Toast';

export function App() {
  const [alias, setAlias] = useState<string>('zinnia.7k');
  const [domain, setDomain] = useState<TempMailDomain>(DOMAINS[0]);
  const [focusSignal, setFocusSignal] = useState(0);
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const notify = useCallback((text: string, tone: ToastTone = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  const handleRegenerate = useCallback(() => {
    let next = generateAlias();
    if (next === alias) next = generateAlias();
    setAlias(next);
    return next;
  }, [alias]);

  const scrollToGenerator = useCallback(
    (refresh = false) => {
      document.getElementById('top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (refresh) {
        const fresh = generateAlias();
        setAlias(fresh);
        notify(`New address ready: ${fresh}@${domain}`, 'success');
      }
      setFocusSignal((n) => n + 1);
    },
    [domain, notify]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAF8] text-[#0C1220]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#0C1220] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar onJumpToGenerator={() => scrollToGenerator(false)} />

        <main id="main-content">
          <Hero
            alias={alias}
            domain={domain}
            onAliasChange={setAlias}
            onDomainChange={setDomain}
            onRegenerate={handleRegenerate}
            focusSignal={focusSignal}
            onNotify={notify}
          />

          <SocialProof />

          <ProductShowcase />

          <Features />

          <Benefits />

          <Testimonials />

          <FAQ />

          <FinalCTA
            onGenerateFresh={() => scrollToGenerator(true)}
            onNotify={notify}
          />
        </main>

        <Footer
          onOpenInfo={setInfoTopic}
          onJumpToGenerator={() => scrollToGenerator(false)}
        />

        <ActionModal topic={infoTopic} onClose={() => setInfoTopic(null)} />

        <Toast toast={toast} />
      </div>
    </MotionConfig>
  );
}

export default App;

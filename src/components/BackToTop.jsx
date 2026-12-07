import { useEffect, useState } from 'react';

const BASE =
  'fixed right-[30px] bottom-[30px] z-[1100] flex size-[46px] cursor-pointer items-center justify-center rounded-full border border-border bg-foreground text-background [-webkit-tap-highlight-color:transparent] transition-[opacity,visibility,transform,background-color,border-color,color] duration-300 ease-in-out hover:border-accent hover:bg-accent hover:text-white hover:[transform:translateY(-5px)] active:border-accent active:bg-accent active:text-white focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-accent focus-visible:outline-offset-4 max-[600px]:right-[18px] max-[600px]:bottom-5 max-[600px]:size-[42px] motion-reduce:transition-none';

const SHOWN = 'pointer-events-auto visible opacity-100 [transform:translateY(0)]';
const HIDDEN = 'pointer-events-none invisible opacity-0 [transform:translateY(15px)]';

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <button
      className={`${BASE} ${visible ? SHOWN : HIDDEN}`}
      onClick={() => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
      }}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <span className="text-[25px] leading-none">↑</span>
    </button>
  );
}

export default BackToTop;
import { ReactNode, Suspense, useEffect, useRef, useState } from "react";

interface IInView {
  children: ReactNode;
  className?: string;
  // Keep the children mounted after the first time they appear. When false,
  // they unmount again when scrolled away, which frees their WebGL context.
  once?: boolean;
  rootMargin?: string;
}

export const InView: React.FC<IInView> = ({
  children,
  className,
  once = true,
  rootMargin = "200px",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [once, rootMargin]);

  return (
    <div ref={ref} className={className}>
      {visible && <Suspense fallback={null}>{children}</Suspense>}
    </div>
  );
};

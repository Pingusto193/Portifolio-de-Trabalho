import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function Magnet({
  children,
  padding = 100,
  magnetStrength = 2,
  maxOffset = 24,
  tilt = 2,
  scale = 1.03,
  wrapperClassName = ''
}) {
  const wrapperRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const scaleValue = useMotionValue(1);
  const springX = useSpring(x, { stiffness: 180, damping: 20 });
  const springY = useSpring(y, { stiffness: 180, damping: 20 });
  const springRotateX = useSpring(rotateX, { stiffness: 180, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 180, damping: 20 });
  const springScale = useSpring(scaleValue, { stiffness: 180, damping: 20 });

  useEffect(() => {
    const updateMagnet = event => {
      const wrapper = wrapperRef.current;
      if (!wrapper || event.pointerType === 'touch') return;

      const bounds = wrapper.getBoundingClientRect();
      const withinPadding =
        event.clientX >= bounds.left - padding &&
        event.clientX <= bounds.right + padding &&
        event.clientY >= bounds.top - padding &&
        event.clientY <= bounds.bottom + padding;

      if (!withinPadding) {
        x.set(0);
        y.set(0);
        rotateX.set(0);
        rotateY.set(0);
        scaleValue.set(1);
        return;
      }

      const horizontalRange = bounds.width / 2 + padding;
      const verticalRange = bounds.height / 2 + padding;
      const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) / horizontalRange;
      const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) / verticalRange;

      x.set(clamp(offsetX * maxOffset * magnetStrength, -maxOffset, maxOffset));
      y.set(clamp(offsetY * maxOffset * magnetStrength, -maxOffset, maxOffset));
      rotateX.set(clamp(-offsetY * tilt, -tilt, tilt));
      rotateY.set(clamp(offsetX * tilt, -tilt, tilt));
      scaleValue.set(scale);
    };

    window.addEventListener('pointermove', updateMagnet, { passive: true });
    return () => window.removeEventListener('pointermove', updateMagnet);
  }, [magnetStrength, maxOffset, padding, rotateX, rotateY, scale, scaleValue, tilt, x, y]);

  return (
    <motion.div
      ref={wrapperRef}
      className={wrapperClassName}
      style={{
        x: springX,
        y: springY,
        rotateX: springRotateX,
        rotateY: springRotateY,
        scale: springScale,
        transformPerspective: 600
      }}
    >
      {children}
    </motion.div>
  );
}

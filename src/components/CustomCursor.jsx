import { useEffect, useState, useRef } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const [clicked, setClicked] = useState(false);
  const [sparks, setSparks] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  
  const cursorDotRef = useRef(null);
  const cursorOutlineRef = useRef(null);
  
  const requestRef = useRef();
  const mousePos = useRef({ x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 });
  const outlinePos = useRef({ x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 });

  useEffect(() => {
    // Check if it's a touch device or small screen
    if (window.innerWidth <= 768 || ('ontouchstart' in window) || navigator.maxTouchPoints > 0) {
      setIsMobile(true);
      return;
    }
    
    document.body.classList.add('custom-cursor-active');

    const onMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
      }
    };

    const animate = () => {
      outlinePos.current.x += (mousePos.current.x - outlinePos.current.x) * 0.15;
      outlinePos.current.y += (mousePos.current.y - outlinePos.current.y) * 0.15;
      
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.style.transform = `translate3d(calc(${outlinePos.current.x}px - 50%), calc(${outlinePos.current.y}px - 50%), 0)`;
      }
      
      requestRef.current = requestAnimationFrame(animate);
    };

    const handleClick = (e) => {
      setClicked(true);
      
      const newSparks = Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 360) / 12;
        const radian = (angle * Math.PI) / 180;
        const distance = 80 + Math.random() * 60; 
        return {
          id: Date.now() + i,
          x: e.clientX,
          y: e.clientY,
          tx: `${Math.cos(radian) * distance}px`,
          ty: `${Math.sin(radian) * distance}px`,
        };
      });
      
      setSparks((prev) => [...prev, ...newSparks]);

      setTimeout(() => {
        setClicked(false);
      }, 150);

      setTimeout(() => {
        setSparks((prev) => prev.filter((spark) => !newSparks.includes(spark)));
      }, 1000);
    };
    
    const onMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('hoverable') ||
        window.getComputedStyle(target).cursor === 'pointer'
      ) {
        if (cursorOutlineRef.current) cursorOutlineRef.current.classList.add('hovering');
        if (cursorDotRef.current) cursorDotRef.current.classList.add('hovering');
      } else {
        if (cursorOutlineRef.current) cursorOutlineRef.current.classList.remove('hovering');
        if (cursorDotRef.current) cursorDotRef.current.classList.remove('hovering');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', handleClick);
    window.addEventListener('mouseover', onMouseOver);
    
    // Initial position
    if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(calc(${mousePos.current.x}px - 50%), calc(${mousePos.current.y}px - 50%), 0)`;
    }
    if (cursorOutlineRef.current) {
        cursorOutlineRef.current.style.transform = `translate3d(calc(${outlinePos.current.x}px - 50%), calc(${outlinePos.current.y}px - 50%), 0)`;
    }
    
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  if (isMobile) return null;

  return (
    <div className="custom-cursor-container">
      <div 
        ref={cursorOutlineRef}
        className="custom-cursor-circle"
      />
      <div 
        ref={cursorDotRef}
        className={`custom-cursor-dot ${clicked ? 'clicked' : ''}`}
      />
      
      {sparks.map((spark) => (
        <div
          key={spark.id}
          className="spark"
          style={{
            left: `${spark.x}px`,
            top: `${spark.y}px`,
            '--tx': spark.tx,
            '--ty': spark.ty,
          }}
        />
      ))}
    </div>
  );
};

export default CustomCursor;

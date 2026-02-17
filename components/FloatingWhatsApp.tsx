
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp: React.FC = () => {
  const [position, setPosition] = useState({ x: window.innerWidth - 80, y: window.innerHeight - 160 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const buttonPos = useRef({ x: window.innerWidth - 80, y: window.innerHeight - 160 });

  // Handle Dragging for Mouse
  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartPos.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  // Handle Dragging for Touch
  const onTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    const touch = e.touches[0];
    dragStartPos.current = { x: touch.clientX - position.x, y: touch.clientY - position.y };
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      let newX = e.clientX - dragStartPos.current.x;
      let newY = e.clientY - dragStartPos.current.y;
      
      // Boundaries
      newX = Math.max(10, Math.min(window.innerWidth - 70, newX));
      newY = Math.max(10, Math.min(window.innerHeight - 70, newY));
      
      setPosition({ x: newX, y: newY });
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      const touch = e.touches[0];
      let newX = touch.clientX - dragStartPos.current.x;
      let newY = touch.clientY - dragStartPos.current.y;

      // Boundaries
      newX = Math.max(10, Math.min(window.innerWidth - 70, newX));
      newY = Math.max(10, Math.min(window.innerHeight - 70, newY));

      setPosition({ x: newX, y: newY });
    };

    const onEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('touchend', onEnd);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isDragging]);

  const handleClick = (e: React.MouseEvent | React.TouchEvent) => {
    // Prevent link opening if it was a drag action
    if (isDragging) {
      e.preventDefault();
    }
  };

  return (
    <div 
      className="fixed z-[999] touch-none cursor-move select-none"
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`relative block bg-gradient-to-br from-emerald-500 to-green-600 text-white p-4 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.4)] transition-transform ${isDragging ? 'scale-110 rotate-6 shadow-2xl' : 'hover:scale-105 active:scale-95'} border border-white/20`}
      >
        <MessageCircle className="w-7 h-7 fill-white/10" />
      </a>
    </div>
  );
};

export default FloatingWhatsApp;

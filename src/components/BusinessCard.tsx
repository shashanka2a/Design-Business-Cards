"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Sparkles, Star } from "lucide-react";

interface BusinessCardProps {
  headline: string;
  body: string;
  hasQR: boolean;
  isSelected: boolean;
  onClick: () => void;
}

export function BusinessCard({ headline, body, hasQR, isSelected, onClick }: BusinessCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    setIsFlipped(!isFlipped);
    onClick();
  };

  return (
    <div className="flex flex-col items-center">
      <motion.div
        className="relative cursor-pointer"
        style={{ 
          width: '350px', 
          height: '350px',
          perspective: '1000px'
        }}
        onClick={handleClick}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        >
          {/* Front of card */}
          <div
            className="absolute w-full h-full rounded-full"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden'
            }}
          >
            <CardFront />
          </div>

          {/* Back of card */}
          <div
            className="absolute w-full h-full rounded-full"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}
          >
            <CardBack headline={headline} body={body} hasQR={hasQR} />
          </div>
        </motion.div>
      </motion.div>
      
      <p className="mt-4 text-white/60 text-sm">
        {isFlipped ? 'Front' : 'Back'} • Click to flip
      </p>
    </div>
  );
}

function CardFront() {
  return (
    <div 
      className="w-full h-full rounded-full relative overflow-hidden flex flex-col items-center justify-center"
      style={{ backgroundColor: '#083D3C' }}
    >
      {/* Orange ring border */}
      <div 
        className="absolute inset-0 rounded-full"
        style={{
          border: '8px solid #E47E44',
        }}
      />

      {/* Sparkles decoration */}
      <Sparkles 
        className="absolute top-16 left-16 opacity-60"
        style={{ color: '#F9F3EA' }}
        size={20}
      />
      <Sparkles 
        className="absolute top-20 right-20 opacity-80"
        style={{ color: '#E47E44' }}
        size={16}
      />
      <Star 
        className="absolute bottom-24 left-24 opacity-50"
        style={{ color: '#F9F3EA' }}
        size={18}
        fill="#F9F3EA"
      />

      {/* Logo placeholder */}
      <div 
        className="mb-6 relative"
        style={{
          filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3))'
        }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ 
              background: 'linear-gradient(135deg, #E47E44 0%, #FFFFFF 100%)',
            }}
          >
            <div 
              className="w-8 h-8 rounded-full"
              style={{ border: '3px solid #083D3C' }}
            />
          </div>
          <span 
            className="text-white tracking-wide"
            style={{ 
              fontFamily: 'DM Serif Display, serif',
              fontSize: '28px'
            }}
          >
            InOrbyt
          </span>
        </div>
      </div>

      {/* Main text */}
      <h2 
        className="text-white text-center mb-8"
        style={{ 
          fontFamily: 'DM Serif Display, serif',
          fontSize: '24px',
          letterSpacing: '0.5px'
        }}
      >
        Minted by InOrbyt
      </h2>

      {/* Email */}
      <p 
        className="text-white/90"
        style={{ 
          fontFamily: 'Inter, sans-serif',
          fontSize: '16px'
        }}
      >
        pia@inorbyt.io
      </p>
    </div>
  );
}

function CardBack({ headline, body, hasQR }: { headline: string; body: string; hasQR: boolean }) {
  return (
    <div 
      className="w-full h-full rounded-full relative overflow-hidden flex flex-col items-center justify-center p-12"
      style={{ backgroundColor: '#F9F3EA' }}
    >
      {/* Concentric ring borders */}
      <div 
        className="absolute inset-4 rounded-full"
        style={{
          border: '3px solid #E47E44',
        }}
      />
      <div 
        className="absolute inset-8 rounded-full"
        style={{
          border: '2px solid #083D3C',
          opacity: 0.2
        }}
      />

      {/* QR Code at top (if applicable) */}
      {hasQR && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2">
          <div 
            className="w-16 h-16 rounded-lg flex items-center justify-center"
            style={{ 
              backgroundColor: '#083D3C',
              border: '2px solid #E47E44'
            }}
          >
            <div className="grid grid-cols-4 gap-1 p-2">
              {[...Array(16)].map((_, i) => (
                <div 
                  key={i}
                  className="w-2 h-2 rounded-sm"
                  style={{ 
                    backgroundColor: Math.random() > 0.5 ? '#F9F3EA' : 'transparent'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sparkle decorations */}
      <Sparkles 
        className="absolute top-24 right-16 opacity-50"
        style={{ color: '#E47E44' }}
        size={16}
      />
      <Star 
        className="absolute bottom-20 left-14 opacity-40"
        style={{ color: '#083D3C' }}
        size={14}
        fill="#083D3C"
      />

      {/* Content */}
      <div className={`text-center ${hasQR ? 'mt-12' : 'mt-0'}`}>
        <h3 
          className="mb-4"
          style={{ 
            fontFamily: 'DM Serif Display, serif',
            fontSize: '22px',
            color: '#083D3C',
            lineHeight: '1.2'
          }}
        >
          {headline}
        </h3>
        
        <p 
          className="whitespace-pre-line"
          style={{ 
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            color: '#083D3C',
            lineHeight: '1.5',
            opacity: 0.85
          }}
        >
          {body}
        </p>
      </div>

      {/* Brand URL at bottom */}
      <div 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center"
        style={{ 
          fontFamily: 'Inter, sans-serif',
          fontSize: '11px',
          color: '#083D3C',
          opacity: 0.6
        }}
      >
        inorbyt.io
      </div>
    </div>
  );
}

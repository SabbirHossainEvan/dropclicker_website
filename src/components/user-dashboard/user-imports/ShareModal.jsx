'use client';
import { useState, useEffect, useRef } from 'react';
import { X, Star, Leaf, Check, Copy } from 'lucide-react';

export default function ShareModal({ product, onClose }) {
  const [copied, setCopied] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleCopy = () => {
    navigator.clipboard.writeText(product.shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div ref={modalRef} className="bg-white rounded-[32px] w-full max-w-[400px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        {/* Dark Header */}
        <div className="bg-[#1E293B] px-6 py-4 flex items-center justify-between">
          <span className="text-gray-300 text-sm font-medium">Share Modal</span>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Summary Box */}
          <div className="bg-[#F0F7FF] rounded-2xl p-5 mb-6">
            <h3 className="text-gray-900 font-bold mb-3">Summary</h3>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1">
                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-bold">{product.rating}</span>
                <span className="text-xs text-gray-400">({product.reviews >= 1000 ? '22k' : product.reviews})</span>
              </div>
              <span className="bg-blue-100 text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                {product.categoryLabel}
              </span>
            </div>
            <p className="text-sm font-bold text-gray-900 mb-3 line-clamp-2">{product.name}</p>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-gray-900">£{product.price.toFixed(2)}</span>
              <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-green-100">
                <Leaf size={12} className="text-green-500" />
                <span className="text-xs font-bold text-green-600">£{product.profitPerUnit.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <h4 className="text-center font-bold text-gray-900 mb-5">Share with your social friends</h4>
          
          {/* Social Icons Row */}
          <div className="flex justify-center gap-3 mb-8">
            {[
              { label: '✈', color: '#229ED9' }, // Telegram
              { label: 'W', color: '#25D366' }, // WhatsApp
              { label: 'D', color: '#5865F2' }, // Discord
              { label: 'M', color: '#0084FF' }, // Messenger
              { label: '✕', color: '#000000' }, // X
              { label: 'f', color: '#1877F2' }, // Facebook
              { label: 'in', color: '#0A66C2' } // LinkedIn
            ].map((social, i) => (
              <button 
                key={i} 
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold hover:scale-110 transition-transform"
                style={{ backgroundColor: social.color }}
              >
                {social.label}
              </button>
            ))}
          </div>

          {/* Copy Link */}
          <p className="text-xs text-gray-400 mb-2">or copy link</p>
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl p-1">
            <span className="flex-1 px-3 text-xs text-gray-400 truncate">{product.shareUrl}</span>
            <button 
              onClick={handleCopy}
              className="bg-white border border-gray-100 text-blue-600 text-[10px] font-black px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
            >
              {copied ? <Check size={14} className="text-green-500" /> : 'COPY'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
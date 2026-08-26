import React from 'react';
import { X, Info } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  isOpen,
  onClose,
  title,
  content,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-[#eef2fc] overflow-hidden">
        <div className="px-6 py-5 border-b border-[#f0f3ff] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#f0f3ff] text-[#4d1bdb] flex items-center justify-center">
              <Info className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-[#050b33]">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 text-sm text-[#555c86] leading-relaxed whitespace-pre-line">
          {content}
        </div>

        <div className="px-6 py-4 bg-[#f8faff] border-t border-[#f0f3ff] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#4d1bdb] text-white text-xs font-bold rounded-xl cursor-pointer"
          >
            Đã hiểu
          </button>
        </div>
      </div>
    </div>
  );
};

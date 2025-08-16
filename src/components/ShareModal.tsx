import React, { useState } from 'react';
import { Modal } from './Modal';
import { Copy, Check, Mail, Link as LinkIcon } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
}

export function ShareModal({ isOpen, onClose, data }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = window.location.href;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEmail = () => {
    const subject = encodeURIComponent('School Performance Data');
    const body = encodeURIComponent(`Check out this school performance data: ${shareUrl}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Share">
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <input
            type="text"
            value={shareUrl}
            readOnly
            className="flex-1 px-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
          />
          <button
            onClick={handleCopy}
            className="p-2 bg-[#333333] rounded-lg hover:bg-[#444444] transition-colors"
          >
            {copied ? (
              <Check className="w-5 h-5 text-[#00A86B]" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={handleEmail}
            className="flex items-center justify-center space-x-2 px-4 py-2 bg-[#333333] rounded-lg hover:bg-[#444444] transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span>Email</span>
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center justify-center space-x-2 px-4 py-2 bg-[#333333] rounded-lg hover:bg-[#444444] transition-colors"
          >
            <LinkIcon className="w-5 h-5" />
            <span>Copy Link</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
import React, { useRef, useState, useEffect, useMemo } from 'react';
import { X, Copy, Download, Share2, Check, Award, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ShareCardModal: React.FC = () => {
  const { activeShareChallenge, setActiveShareChallenge, userProfile } = useApp();
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    if (!activeShareChallenge) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveShareChallenge(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeShareChallenge, setActiveShareChallenge]);

  const todayStr = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }, []);

  if (!activeShareChallenge) return null;

  const challenge = activeShareChallenge;

  const shareText = `🌸 I completed today's clean-air action with AirAware!\n\nAction: "${challenge.title}" (+${challenge.points} pts)\n\n"Small individual actions add up to cleaner urban air. Join me in tracking and improving air quality today!"\n\n#AirAware #CleanAir #UrbanSustainability`;

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.warn('Clipboard write failed:', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `AirAware — ${challenge.title}`,
          text: shareText,
          url: window.location.origin,
        });
      } catch (err) {
        console.warn('Native share canceled or failed:', err);
      }
    } else {
      handleCopyText();
    }
  };

  const handleDownloadImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw background
    const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
    gradient.addColorStop(0, '#536C8A');
    gradient.addColorStop(1, '#3b4e65');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 630);

    // Decorative soft circle
    ctx.fillStyle = 'rgba(199, 181, 217, 0.15)';
    ctx.beginPath();
    ctx.arc(1050, 140, 260, 0, 2 * Math.PI);
    ctx.fill();

    // Brand tag
    ctx.fillStyle = '#C7B5D9';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText('AirAware • CLEAN AIR ACTION', 80, 100);

    // Headline
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '300 52px sans-serif';
    ctx.fillText('Action Completed!', 80, 180);

    // Challenge title
    ctx.fillStyle = '#F9F9FB';
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText(`"${challenge.title}"`, 80, 270);

    // Subtitle / Why it matters
    ctx.fillStyle = '#A8B9D0';
    ctx.font = '24px sans-serif';
    const lines = [
      challenge.whyItMatters.substring(0, 85) + '...',
      'Small actions matter. Let\'s make cleaner choices for the air we share.',
    ];
    ctx.fillText(lines[0], 80, 340);
    ctx.fillText(lines[1], 80, 380);

    // Points pill
    ctx.fillStyle = 'rgba(101, 191, 167, 0.25)';
    ctx.beginPath();
    ctx.roundRect(80, 440, 260, 60, 30);
    ctx.fill();
    ctx.fillStyle = '#65BFA7';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(`+${challenge.points} Clean-Air Pts`, 110, 480);

    // Citizen Name & Date
    ctx.fillStyle = '#E4E5E9';
    ctx.font = '20px sans-serif';
    ctx.fillText(`Completed by ${userProfile?.displayName || 'Eco Citizen'} • ${todayStr}`, 80, 560);

    // Download trigger
    const link = document.createElement('a');
    link.download = `AirAware-${challenge.title.replace(/\s+/g, '-').toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-2xs animate-in fade-in duration-150"
      onClick={() => setActiveShareChallenge(null)}
      role="dialog"
      aria-modal="true"
      aria-label="Share clean-air action card"
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden border border-[#E4E5E9] max-h-[92vh] flex flex-col transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E4E5E9] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-sm font-medium text-[#17191C]">
            <Sparkles className="w-4 h-4 text-[#C7B5D9]" />
            <span>Share Your Clean-Air Action</span>
          </div>
          <button
            onClick={() => setActiveShareChallenge(null)}
            aria-label="Close share dialog"
            className="p-1.5 text-[#6F7782] hover:text-[#17191C] rounded-lg hover:bg-[#F9F9FB] focus-visible:ring-2 focus-visible:ring-[#536C8A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shareable Card Preview */}
        <div className="p-4 sm:p-6 bg-[#F9F9FB] overflow-y-auto flex-1">
          <div
            ref={cardRef}
            className="rounded-2xl p-6 bg-gradient-to-br from-[#536C8A] to-[#3B4E65] text-white shadow-md relative overflow-hidden"
          >
            {/* Soft decorative glow */}
            <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-[#C7B5D9]/20 blur-xl pointer-events-none" />

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <img src="/logo.png" alt="AirAware" className="w-5 h-5 object-contain" />
                <span className="font-semibold text-xs tracking-wider text-white uppercase">
                  AirAware
                </span>
              </div>
              <span className="text-[10px] text-[#A8B9D0] font-normal">{todayStr}</span>
            </div>

            <div className="text-xs uppercase tracking-wider text-[#C7B5D9] font-medium mb-1">
              Action Completed!
            </div>
            <h3 className="text-lg font-semibold text-white leading-tight mb-2">
              {challenge.title}
            </h3>

            <p className="text-xs text-[#E4E5E9] leading-relaxed mb-4 font-normal">
              "Small actions matter. Let's make cleaner choices for the air we share."
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-white/15 text-xs">
              <div className="flex items-center gap-1.5 text-[#65BFA7] font-medium">
                <Award className="w-4 h-4" />
                <span>+{challenge.points} Points Earned</span>
              </div>
              <div className="text-[11px] text-[#A8B9D0]">
                {userProfile?.displayName || 'Eco Citizen'}
              </div>
            </div>
          </div>
        </div>

        {/* Share Actions */}
        <div className="p-4 sm:p-5 space-y-2.5 shrink-0 border-t border-[#E4E5E9]">
          <button
            onClick={handleNativeShare}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#536C8A] text-white font-medium text-sm hover:bg-[#435770] transition-all shadow-xs active:scale-98"
          >
            <Share2 className="w-4 h-4 text-[#C7B5D9]" />
            <span>Share with Friends / Community</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleCopyText}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-[#E4E5E9] bg-white hover:bg-[#F9F9FB] text-xs font-medium text-[#17191C] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#65BFA7]" />
                  <span className="text-[#65BFA7]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#6F7782]" />
                  <span>Copy Caption</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadImage}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-[#E4E5E9] bg-white hover:bg-[#F9F9FB] text-xs font-medium text-[#17191C] transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#6F7782]" />
              <span>Save Image</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

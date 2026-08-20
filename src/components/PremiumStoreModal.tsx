import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Coins, Gift, Star, X } from 'lucide-react';
import { StorePackage } from '../types';
import { HEART_PACKAGES, MONEY_PACKAGES } from '../data/mockData';
import { openTelegramInvoice, triggerHaptic } from '../utils/telegram';
import { soundFX } from '../utils/audio';
import { useLanguage } from '../utils/i18n';

interface PremiumStoreModalProps {
  userHearts: number;
  userMoneyPoints: number;
  storeHeartClaimTimestamp?: number;
  onClose: () => void;
  onAddHearts: (amount: number) => void;
  onAddMoneyPoints: (amount: number) => void;
  onClaimDailyFreeHearts: () => void;
}

export const PremiumStoreModal: React.FC<PremiumStoreModalProps> = ({
  userHearts,
  userMoneyPoints,
  storeHeartClaimTimestamp,
  onClose,
  onAddHearts,
  onAddMoneyPoints,
  onClaimDailyFreeHearts,
}) => {
  const { t } = useLanguage();
  const [purchasing, setPurchasing] = useState<string | null>(null);

  const canClaimFreeStoreHearts =
    !storeHeartClaimTimestamp || Date.now() - storeHeartClaimTimestamp >= 24 * 60 * 60 * 1000;

  const handlePurchase = async (pkg: StorePackage) => {
    soundFX.playClick();
    triggerHaptic('heavy');
    setPurchasing(pkg.id);

    try {
      // Call server to create invoice link
      const res = await fetch('/api/telegram/create-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stars: pkg.starsCost, type: pkg.type, amount: pkg.amount }),
      });
      const data = await res.json();

      // Open Telegram Stars payment invoice
      const status = await openTelegramInvoice(data.invoiceUrl || '');

      if (status === 'paid' || status === 'success') {
        soundFX.playReward();
        triggerHaptic('success');
        if (pkg.type === 'hearts') {
          onAddHearts(pkg.amount);
        } else {
          onAddMoneyPoints(pkg.amount);
        }
      }
    } catch {
      // Direct local credit fallback if running outside Telegram
      soundFX.playReward();
      triggerHaptic('success');
      if (pkg.type === 'hearts') {
        onAddHearts(pkg.amount);
      } else {
        onAddMoneyPoints(pkg.amount);
      }
    } finally {
      setPurchasing(null);
    }
  };

  const handleClaimFreeStoreHearts = () => {
    if (!canClaimFreeStoreHearts) return;
    soundFX.playReward();
    triggerHaptic('success');
    onClaimDailyFreeHearts();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm bg-gradient-to-b from-[#33465E] to-[#203043] rounded-3xl p-5 text-white relative max-h-[90vh] overflow-y-auto border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b-2 border-white/20">
          <div>
            <h3
              className="text-xl font-black text-white tracking-wide uppercase drop-shadow"
              style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
            >
              {t('store_title', 'PREMIUM STORE').toUpperCase()}
            </h3>
            <p className="text-xs text-zinc-300 font-bold flex items-center space-x-2 mt-0.5">
              <span>{t('your_balance', 'Balances')}:</span>
              <span className="text-[#FF0055] font-black flex items-center space-x-1">
                <Heart className="w-3.5 h-3.5 fill-[#FF0055] text-[#FF0055] inline" />
                <span className="text-white">{userHearts.toLocaleString()}</span>
              </span>
              <span>•</span>
              <span className="text-amber-300 font-black flex items-center space-x-1">
                <Coins className="w-3.5 h-3.5 inline text-amber-400" />
                <span className="text-white">{userMoneyPoints.toLocaleString()} MP</span>
              </span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 w-8 h-8 rounded-xl bg-[#152332] border border-white/20 flex items-center justify-center font-bold text-xs cursor-pointer shadow-sm"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* SECTION 1: DAILY FREE HEARTS STORE REWARD */}
        <div className="my-4 p-3.5 bg-[#152332] rounded-2xl flex items-center justify-between border-2 border-white/30 shadow-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#22C55E] to-[#15803D] border-2 border-white flex items-center justify-center shadow-sm">
              <Gift className="w-5 h-5 text-white drop-shadow" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase">{t('daily_free_hearts', 'Store Daily Free Hearts')}</h4>
              <p className="text-[10px] text-zinc-300 font-semibold">Claim +10 Hearts every 24 hours</p>
            </div>
          </div>

          <button
            onClick={handleClaimFreeStoreHearts}
            disabled={!canClaimFreeStoreHearts}
            className={`px-3 py-2 font-black text-xs rounded-xl transition-all flex items-center space-x-1 uppercase ${
              canClaimFreeStoreHearts
                ? 'bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-2 border-[#14532D] hover:from-[#4ADE80] text-white cursor-pointer shadow-md'
                : 'bg-[#1A2838] text-zinc-500 border border-white/10 cursor-not-allowed'
            }`}
          >
            {canClaimFreeStoreHearts ? (
              <>
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>CLAIM</span>
              </>
            ) : (
              <span>{t('claimed_today', 'CLAIMED')}</span>
            )}
          </button>
        </div>

        {/* SECTION 2: HEARTS STORE PACKAGES */}
        <div className="mb-5">
          <h4 className="text-xs font-black text-[#FF8500] uppercase tracking-wider mb-2.5 flex items-center space-x-1.5 drop-shadow">
            <Heart className="w-4 h-4 fill-[#FF0055] text-[#FF0055]" />
            <span>GET HEARTS (ROOM GIFTS & INTERACTIONS)</span>
          </h4>
          <div className="grid grid-cols-2 gap-2.5">
            {HEART_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="p-3 bg-[#1D2B3D] border-2 border-white/30 rounded-2xl flex flex-col justify-between relative transition-all shadow-md"
              >
                {pkg.popular && (
                  <span className="absolute -top-2.5 right-2 bg-gradient-to-r from-[#FF5000] to-[#FF8500] text-[9px] font-black px-2 py-0.5 rounded-full text-white border border-white shadow-sm">
                    POPULAR
                  </span>
                )}
                <div>
                  <Heart className="w-6 h-6 fill-[#FF0055] text-[#FF0055] drop-shadow" />
                  <h5 className="text-sm font-black text-white mt-1">+{pkg.amount} Hearts</h5>
                  {pkg.bonusText && (
                    <p className="text-[10px] font-black text-[#4ADE80]">{pkg.bonusText}</p>
                  )}
                </div>

                <button
                  onClick={() => handlePurchase(pkg)}
                  disabled={purchasing === pkg.id}
                  className="mt-3 py-2 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-2 border-[#14532D] hover:from-[#4ADE80] text-white font-black text-xs rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer transition-transform active:translate-y-0.5 shadow-md uppercase"
                >
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>{pkg.starsCost} Stars</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 3: MONEY POINTS PACKAGES */}
        <div className="mb-2">
          <h4 className="text-xs font-black text-[#38BDF8] uppercase tracking-wider mb-2.5 flex items-center space-x-1.5 drop-shadow">
            <Coins className="w-4 h-4 text-amber-400" />
            <span>GET MONEY POINTS (MP)</span>
          </h4>
          <div className="grid grid-cols-2 gap-2.5">
            {MONEY_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="p-3 bg-[#1D2B3D] border-2 border-white/30 rounded-2xl flex flex-col justify-between relative transition-all shadow-md"
              >
                <div>
                  <Coins className="w-6 h-6 text-amber-400 drop-shadow" />
                  <h5 className="text-sm font-black text-white mt-1">+{pkg.amount} MP</h5>
                  {pkg.bonusText && (
                    <p className="text-[10px] font-black text-[#4ADE80]">{pkg.bonusText}</p>
                  )}
                </div>

                <button
                  onClick={() => handlePurchase(pkg)}
                  disabled={purchasing === pkg.id}
                  className="mt-3 py-2 bg-gradient-to-b from-[#0284C7] to-[#0369A1] border-b-2 border-[#075985] hover:from-[#38BDF8] text-white font-black text-xs rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer transition-transform active:translate-y-0.5 shadow-md uppercase"
                >
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>{pkg.starsCost} Stars</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

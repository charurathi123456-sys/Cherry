import { FormEvent, useEffect, useState } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import { BagItem, SubmittedQuery, formatINR } from '../data/catalog';
import { SmartImage } from './SmartImage';

export type DrawerTab = 'bag' | 'query';

interface BagDrawerProps {
  open: boolean;
  activeTab: DrawerTab;
  onChangeTab: (tab: DrawerTab) => void;
  onClose: () => void;
  items: BagItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  prefillSubject: string;
  prefillMessage: string;
  submittedQueries: SubmittedQuery[];
  onSubmitQuery: (entry: Omit<SubmittedQuery, 'id' | 'createdAt'>) => SubmittedQuery;
}

export function BagDrawer({
  open,
  activeTab,
  onChangeTab,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  prefillSubject,
  prefillMessage,
  submittedQueries,
  onSubmitQuery,
}: BagDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState(prefillSubject);
  const [message, setMessage] = useState(prefillMessage);
  const [error, setError] = useState('');
  const [lastReceipt, setLastReceipt] = useState<SubmittedQuery | null>(null);

  useEffect(() => {
    if (prefillSubject) setSubject(prefillSubject);
    if (prefillMessage) setMessage(prefillMessage);
  }, [prefillSubject, prefillMessage]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalOriginal = items.reduce(
    (sum, item) => sum + (item.originalPrice ?? item.unitPrice) * item.quantity,
    0
  );
  const totalSavings = Math.max(0, totalOriginal - subtotal);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSendOrderQuery = () => {
    const summaryLines = items.map(
      (i) => `${i.quantity}× ${i.name} (${i.shadeLabel}) — ${formatINR(i.unitPrice * i.quantity)}`
    );
    setSubject(
      totalCount === 1
        ? `${items[0].name} · ${items[0].shadeLabel}`
        : `Order query for ${totalCount} items (${formatINR(subtotal)})`
    );
    setMessage(
      `Hi Cherry team,\nI would like to check availability and delivery details for:\n${summaryLines.join(
        '\n'
      )}`
    );
    setLastReceipt(null);
    onChangeTab('query');
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!contact.trim()) {
      setError('Please enter an email address or phone number.');
      return;
    }
    if (!message.trim()) {
      setError('Please write a short note or question.');
      return;
    }
    setError('');
    const receipt = onSubmitQuery({
      customerName: customerName.trim(),
      contact: contact.trim(),
      subject: subject.trim() || 'General product query',
      message: message.trim(),
      itemsSummary:
        items.length > 0
          ? items.map((i) => `${i.quantity}× ${i.name} (${i.shadeLabel})`).join(', ')
          : undefined,
    });
    setLastReceipt(receipt);
    setCustomerName('');
    setContact('');
    setMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and customer query"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#231A0F]/40 backdrop-blur-[2px] animate-backdrop-in"
      />

      <aside className="relative z-10 w-full max-w-[440px] h-full bg-[#FAF6EE] flex flex-col border-l border-[#DFBFBD] animate-drawer-in">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#DFBFBD] flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Bag and query tabs"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F4F0E8]"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'bag'}
              onClick={() => onChangeTab('bag')}
              className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors whitespace-nowrap tabular-nums ${
                activeTab === 'bag'
                  ? 'bg-[#D5C4B2] text-[#231A0F]'
                  : 'text-[#584140] hover:text-[#231A0F]'
              }`}
            >
              Bag ({totalCount})
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'query'}
              onClick={() => {
                setLastReceipt(null);
                onChangeTab('query');
              }}
              className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'query'
                  ? 'bg-[#D5C4B2] text-[#231A0F]'
                  : 'text-[#584140] hover:text-[#231A0F]'
              }`}
            >
              Ask a query
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-full bg-[#F4F0E8] text-[#231A0F] flex items-center justify-center hover:bg-[#7D111B] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        {activeTab === 'bag' ? (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-16">
                  <p className="font-display italic text-[26px] text-[#231A0F]">
                    Your bag is light.
                  </p>
                  <p className="text-[14px] text-[#584140] max-w-[260px]">
                    Pick a lip tint, cheek balm, or refillable holiday duo to start your ritual.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-5 py-2.5 rounded-full bg-[#7D111B] text-white text-[14px] font-semibold hover:bg-[#59000C] transition-colors"
                  >
                    Explore collection
                  </button>
                </div>
              ) : (
                <ul className="flex flex-col divide-y divide-[#DFBFBD]">
                  {items.map((item) => (
                    <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                      <div className="w-20 h-20 rounded-[14px] overflow-hidden bg-[#F4F0E8] shrink-0">
                        <SmartImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="font-title text-[15px] font-semibold text-[#231A0F] truncate">
                              {item.name}
                            </h4>
                            <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-[#584140]">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0 border border-[#DFBFBD]"
                                style={{ backgroundColor: item.shadeHex }}
                                aria-hidden="true"
                              />
                              <span className="truncate">{item.shadeLabel}</span>
                            </div>
                            {item.promoLabel && (
                              <div className="mt-0.5 text-[12px] font-medium text-[#7D111B]">
                                {item.promoLabel}
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#8B716F] hover:text-[#7D111B] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2 rounded-full bg-[#F4F0E8] px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="w-6 h-6 rounded-full flex items-center justify-center text-[#231A0F] hover:bg-[#D5C4B2] transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-5 text-center text-[13px] font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="w-6 h-6 rounded-full flex items-center justify-center text-[#231A0F] hover:bg-[#D5C4B2] transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="flex items-baseline gap-1.5 tabular-nums">
                            {item.originalPrice && item.originalPrice > item.unitPrice && (
                              <span className="text-[12px] text-[#8B716F] line-through">
                                {formatINR(item.originalPrice * item.quantity)}
                              </span>
                            )}
                            <span className="text-[15px] font-semibold text-[#7D111B]">
                              {formatINR(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#DFBFBD] bg-[#F4F0E8] flex flex-col gap-3">
                {totalSavings > 0 && (
                  <div className="flex items-center justify-between text-[13px] text-[#7D111B] font-semibold">
                    <span>Holiday savings</span>
                    <span className="tabular-nums">−{formatINR(totalSavings)}</span>
                  </div>
                )}
                <div className="flex items-baseline justify-between">
                  <span className="text-[15px] font-semibold text-[#231A0F]">Subtotal</span>
                  <span className="font-display text-[24px] font-medium text-[#231A0F] tabular-nums">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="text-[12px] text-[#584140]">
                  Complimentary shipping on orders over ₹2,500. Payment &amp; shade confirmation arranged via query.
                </p>
                <button
                  type="button"
                  onClick={handleSendOrderQuery}
                  className="mt-1 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] font-semibold hover:bg-[#59000C] transition-colors"
                >
                  <span>Send order query</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-6">
            {lastReceipt ? (
              <div className="rounded-[20px] bg-white p-6 flex flex-col items-start gap-3 animate-fade-slide-up">
                <div className="inline-flex items-center gap-2 text-[#7D111B] font-semibold text-[14px]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Query received</span>
                </div>
                <h3 className="font-display italic text-[26px] leading-[32px] text-[#231A0F]">
                  Thank you, {lastReceipt.customerName}.
                </h3>
                <p className="text-[14px] leading-[21px] text-[#584140]">
                  Reference <span className="font-semibold text-[#231A0F] tabular-nums">{lastReceipt.id}</span> has been saved. Our studio team will reply via <span className="font-semibold text-[#231A0F]">{lastReceipt.contact}</span> with shade advice and delivery timing.
                </p>
                <button
                  type="button"
                  onClick={() => setLastReceipt(null)}
                  className="mt-2 px-5 py-2 rounded-full bg-[#D5C4B2] text-[#231A0F] text-[13px] font-semibold hover:bg-[#F2E0CD] transition-colors"
                >
                  Ask another question
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-4" noValidate>
                <div>
                  <h3 className="font-display font-medium text-[26px] leading-[32px] text-[#231A0F]">
                    Ask our shade studio
                  </h3>
                  <p className="mt-1 text-[14px] text-[#584140]">
                    Questions on undertones, ingredients, gift wrapping, or placing an order? Send us a note.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-[12px] bg-[#FFDAD8] text-[#59000C] px-3.5 py-2.5 text-[13px] font-medium"
                  >
                    {error}
                  </div>
                )}

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#231A0F]">
                  Your name
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="rounded-[12px] bg-white border border-[#DFBFBD] px-3.5 py-2.5 text-[14px] font-normal text-[#1C1C17] placeholder:text-[#8B716F] focus:outline-none focus:ring-2 focus:ring-[#7D111B]"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#231A0F]">
                  Email or WhatsApp number
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="ananya@example.com"
                    className="rounded-[12px] bg-white border border-[#DFBFBD] px-3.5 py-2.5 text-[14px] font-normal text-[#1C1C17] placeholder:text-[#8B716F] focus:outline-none focus:ring-2 focus:ring-[#7D111B]"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#231A0F]">
                  Product or shade
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Lip & Cheek Glaze · 01 Bing Cherry"
                    className="rounded-[12px] bg-white border border-[#DFBFBD] px-3.5 py-2.5 text-[14px] font-normal text-[#1C1C17] placeholder:text-[#8B716F] focus:outline-none focus:ring-2 focus:ring-[#7D111B]"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-[#231A0F]">
                  Your question
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Is Bing Cherry suitable for warm medium undertones?"
                    className="rounded-[12px] bg-white border border-[#DFBFBD] px-3.5 py-2.5 text-[14px] font-normal text-[#1C1C17] placeholder:text-[#8B716F] focus:outline-none focus:ring-2 focus:ring-[#7D111B] resize-none"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-1 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] font-semibold hover:bg-[#59000C] transition-colors"
                >
                  Submit query
                </button>
              </form>
            )}

            {submittedQueries.length > 0 && (
              <div className="pt-5 border-t border-[#DFBFBD] flex flex-col gap-3">
                <h4 className="text-[12px] uppercase tracking-[0.1em] font-semibold text-[#584140]">
                  Recent queries
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {submittedQueries.slice(0, 3).map((q) => (
                    <li
                      key={q.id}
                      className="rounded-[14px] bg-white p-3.5 text-[13px] flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#231A0F] truncate">
                          {q.subject}
                        </span>
                        <span className="text-[12px] text-[#7D111B] font-semibold tabular-nums shrink-0">
                          {q.id}
                        </span>
                      </div>
                      <p className="text-[#584140] line-clamp-2">{q.message}</p>
                      <span className="text-[12px] text-[#8B716F]">{q.createdAt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

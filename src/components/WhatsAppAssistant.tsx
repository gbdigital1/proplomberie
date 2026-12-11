import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company.ts';
import {
  buildWhatsAppLink,
  WHATSAPP_OPENING_MESSAGE,
  WHATSAPP_QUICK_REPLIES,
  type WhatsAppQuickReply,
} from '../utils/whatsapp.ts';
import type { AppRoute } from './Navbar.tsx';

interface ChatBubble {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actionOption?: WhatsAppQuickReply;
  customWhatsAppText?: string;
}

interface WhatsAppAssistantProps {
  onNavigate: (
    route: AppRoute,
    options?: { service?: string; description?: string; scrollToQuote?: boolean },
  ) => void;
}

export function WhatsAppAssistant({ onNavigate }: WhatsAppAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [selectedOption, setSelectedOption] = useState<WhatsAppQuickReply | null>(null);
  const [customDraft, setCustomDraft] = useState('');
  const [messages, setMessages] = useState<ChatBubble[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: WHATSAPP_OPENING_MESSAGE,
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      if (messages.length > 1) {
        scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSelectQuickReply = (option: WhatsAppQuickReply) => {
    setSelectedOption(option);
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${option.id}-${Date.now()}`,
        sender: 'user',
        text: option.label,
      },
      {
        id: `assistant-${option.id}-${Date.now() + 1}`,
        sender: 'assistant',
        text: option.assistantReply,
        actionOption: option,
      },
    ]);
  };

  const handleCustomMessageSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = customDraft.trim();
    if (!trimmed) return;

    const contextualText = `Bonjour ProPlomberie France, ${trimmed}`;
    setMessages((prev) => [
      ...prev,
      {
        id: `user-custom-${Date.now()}`,
        sender: 'user',
        text: trimmed,
      },
      {
        id: `assistant-custom-${Date.now() + 1}`,
        sender: 'assistant',
        text: 'Votre message est prêt. Vous pouvez l’envoyer directement sur notre WhatsApp ou accéder au formulaire de devis en ligne.',
        customWhatsAppText: contextualText,
      },
    ]);
    setCustomDraft('');
  };

  const handleResetChat = () => {
    setSelectedOption(null);
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: WHATSAPP_OPENING_MESSAGE,
      },
    ]);
  };

  const handleInternalAction = (option: WhatsAppQuickReply) => {
    setIsOpen(false);
    onNavigate(option.suggestedRoute, {
      service: option.suggestedService,
      scrollToQuote: option.suggestedRoute === '/contact',
    });
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-end p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6">
      {/* Chat Window / Mobile Bottom Sheet */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Assistant WhatsApp ProPlomberie France"
          className="pointer-events-auto mb-3 flex max-h-[min(82vh,620px)] w-full flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/95 shadow-[0_24px_64px_rgba(11,25,44,0.22)] backdrop-blur-2xl sm:w-[390px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 bg-[#0B192C] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-display truncate text-sm font-semibold text-white">
                  {COMPANY_CONFIG.companyName}
                </p>
                <p className="truncate text-xs text-slate-300">
                  Orientation rapide · WhatsApp
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  aria-label="Revenir aux choix initiaux"
                  title="Revenir aux choix initiaux"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fermer l’assistant WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages & Quick Replies */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-[#F4F8FC]/80 to-white/70 p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'rounded-br-md bg-[#0B192C] text-white'
                      : 'rounded-bl-md border border-slate-200/80 bg-white/95 text-[#0B192C]'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actionOption && (
                  <div className="mt-2.5 flex w-full max-w-[92%] flex-col gap-2">
                    <a
                      href={buildWhatsAppLink(
                        COMPANY_CONFIG.whatsappDigits,
                        msg.actionOption.prefilledMessage,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#072915] shadow-sm transition-colors hover:bg-[#20BD5A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C]"
                    >
                      <span>Ouvrir WhatsApp avec ce message</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleInternalAction(msg.actionOption!)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-[#0B192C]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B192C] transition-colors hover:bg-[#F6FAFF]"
                    >
                      {msg.actionOption.suggestedActionLabel}
                    </button>
                  </div>
                )}

                {msg.customWhatsAppText && (
                  <div className="mt-2.5 flex w-full max-w-[92%] flex-col gap-2">
                    <a
                      href={buildWhatsAppLink(
                        COMPANY_CONFIG.whatsappDigits,
                        msg.customWhatsAppText,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#072915] shadow-sm transition-colors hover:bg-[#20BD5A]"
                    >
                      <span>Envoyer ce message sur WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        onNavigate('/contact', {
                          description: msg.customWhatsAppText,
                          scrollToQuote: true,
                        });
                      }}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-[#0B192C]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B192C] transition-colors hover:bg-[#F6FAFF]"
                    >
                      Transmettre via le formulaire devis
                    </button>
                  </div>
                )}
              </div>
            ))}

            {/* 5 Quick Reply Options */}
            {!selectedOption && (
              <div className="pt-1">
                <p className="mb-2 text-xs font-medium text-slate-500">
                  Choisissez un sujet :
                </p>
                <div className="flex flex-col gap-2">
                  {WHATSAPP_QUICK_REPLIES.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectQuickReply(option)}
                      className="flex min-h-[42px] w-full items-center justify-between rounded-2xl border border-[#1D4ED8]/20 bg-white/95 px-4 py-2.5 text-left text-sm font-medium text-[#0B192C] shadow-xs transition-all hover:border-[#1D4ED8]/50 hover:bg-[#EBF3FC]/70 focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                    >
                      <span>{option.label}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Custom message composer */}
          <form
            onSubmit={handleCustomMessageSubmit}
            className="flex items-center gap-2 border-t border-slate-200/80 bg-white/95 p-3"
          >
            <label htmlFor="whatsapp-custom-input" className="sr-only">
              Rédiger votre message pour WhatsApp
            </label>
            <input
              id="whatsapp-custom-input"
              type="text"
              value={customDraft}
              onChange={(e) => setCustomDraft(e.target.value)}
              placeholder="Écrire votre besoin..."
              className="min-h-[42px] flex-1 rounded-xl border border-slate-200 bg-[#F6FAFF] px-3.5 py-2 text-sm text-[#0B192C] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Préparer le message WhatsApp"
              className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[#0B192C] text-white transition-colors hover:bg-[#13294B] disabled:opacity-50"
              disabled={!customDraft.trim()}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating WhatsApp Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? 'Fermer la fenêtre de contact WhatsApp'
            : 'Ouvrir l’assistant WhatsApp ProPlomberie France'
        }
        className="pointer-events-auto relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white ring-4 ring-[#25D366]/20 shadow-[0_12px_28px_rgba(37,211,102,0.36)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C]"
      >
        {isOpen ? (
          <X className="h-6 w-6 text-[#072915]" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6 text-[#072915]" aria-hidden="true" />
        )}

        {!isOpen && hasUnread && (
          <span
            aria-label="1 message de bienvenue"
            className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full border-2 border-white bg-[#0B192C] px-1 text-[11px] font-bold tabular-nums text-white"
          >
            1
          </span>
        )}
      </button>
    </div>
  );
}

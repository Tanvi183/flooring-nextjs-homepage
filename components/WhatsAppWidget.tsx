"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./WhatsAppWidget.module.css";

interface WhatsAppWidgetProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export default function WhatsAppWidget({
  phoneNumber = "8801815407521",
  defaultMessage = "Hello FORM FLOOR, I want to enquire about your flooring products.",
}: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    defaultMessage
  )}`;

  // Close popup if clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className={styles.widgetRoot} ref={widgetRef}>
      {/* ---------- POPUP CHAT BOX (Like Decor Culture) ---------- */}
      {isOpen && (
        <div className={styles.chatBox} role="dialog" aria-label="Customer Service Chat">
          {/* Box Header */}
          <div className={styles.boxHeader}>
            <div className={styles.headerTop}>
              <span className={styles.boxTitle}>CUSTOMER SERVICE</span>
              <button
                type="button"
                className={styles.boxCloseBtn}
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>
            <div className={styles.boxIntro}>
              Hi! Click for communication via WhatsApp ;)
            </div>
          </div>

          {/* Box Body */}
          <div className={styles.boxBody}>
            <div className={styles.noticeBar}>
              Our team usually replies in minutes
            </div>

            {/* Staff / Agent Card */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.agentCard}
            >
              <div className={styles.avatarWrap}>
                <span>F.</span>
                <span className={styles.onlineBadge} />
              </div>

              <div className={styles.agentInfo}>
                <div className={styles.agentName}>Customer Service</div>
                <div className={styles.agentDuty}>Flooring Specialist</div>
                <div className={styles.onlineStatus}>
                  <span className={styles.statusDot} />
                  <span>Online</span>
                </div>
              </div>

              <div className={styles.waDirectBtn} aria-hidden="true">
                <svg
                  className={styles.waDirectIcon}
                  viewBox="0 0 32 32"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M16 2C8.28 2 2 8.28 2 16c0 2.72.78 5.27 2.13 7.43L2.5 29.5l6.32-1.63C10.89 29.17 13.37 30 16 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.64c-2.3 0-4.46-.67-6.29-1.83l-.45-.29-3.75.97 1-3.64-.3-.47C4.94 20.48 4.36 18.3 4.36 16c0-6.42 5.22-11.64 11.64-11.64 6.42 0 11.64 5.22 11.64 11.64 0 6.42-5.22 11.64-11.64 11.64zm6.38-8.73c-.35-.18-2.07-1.02-2.39-1.14-.32-.12-.55-.18-.78.18-.23.35-.9 1.14-1.1 1.37-.2.23-.41.26-.76.09-.35-.18-1.48-.55-2.82-1.74-1.04-.93-1.75-2.08-1.95-2.43-.2-.35-.02-.54.15-.71.16-.16.35-.41.53-.61.18-.2.23-.35.35-.58.12-.23.06-.44-.03-.61-.09-.18-.78-1.88-1.07-2.58-.28-.67-.57-.58-.78-.59-.2-.01-.44-.01-.67-.01-.23 0-.61.09-.93.44-.32.35-1.22 1.2-1.22 2.92 0 1.72 1.25 3.39 1.43 3.62.18.23 2.47 3.77 5.98 5.28.83.36 1.48.58 1.99.74.84.27 1.61.23 2.21.14.68-.1 2.07-.85 2.36-1.66.29-.81.29-1.51.2-1.66-.08-.14-.32-.23-.67-.41z" />
                </svg>
              </div>
            </a>
          </div>
        </div>
      )}

      {/* ---------- FLOATING BUTTON & PILL TRIGGER ---------- */}
      <div className={styles.triggerWrap} onClick={() => setIsOpen(!isOpen)}>
        {/* Pulsing ring halo when closed */}
        {!isOpen && <span className={styles.pulseRing} aria-hidden="true" />}

        {/* Round WhatsApp / Close Toggle Button */}
        <button
          type="button"
          className={styles.floatBtn}
          aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        >
          {isOpen ? (
            <svg
              className={styles.closeIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              className={styles.btnIcon}
              viewBox="0 0 32 32"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M16 2C8.28 2 2 8.28 2 16c0 2.72.78 5.27 2.13 7.43L2.5 29.5l6.32-1.63C10.89 29.17 13.37 30 16 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.64c-2.3 0-4.46-.67-6.29-1.83l-.45-.29-3.75.97 1-3.64-.3-.47C4.94 20.48 4.36 18.3 4.36 16c0-6.42 5.22-11.64 11.64-11.64 6.42 0 11.64 5.22 11.64 11.64 0 6.42-5.22 11.64-11.64 11.64zm6.38-8.73c-.35-.18-2.07-1.02-2.39-1.14-.32-.12-.55-.18-.78.18-.23.35-.9 1.14-1.1 1.37-.2.23-.41.26-.76.09-.35-.18-1.48-.55-2.82-1.74-1.04-.93-1.75-2.08-1.95-2.43-.2-.35-.02-.54.15-.71.16-.16.35-.41.53-.61.18-.2.23-.35.35-.58.12-.23.06-.44-.03-.61-.09-.18-.78-1.88-1.07-2.58-.28-.67-.57-.58-.78-.59-.2-.01-.44-.01-.67-.01-.23 0-.61.09-.93.44-.32.35-1.22 1.2-1.22 2.92 0 1.72 1.25 3.39 1.43 3.62.18.23 2.47 3.77 5.98 5.28.83.36 1.48.58 1.99.74.84.27 1.61.23 2.21.14.68-.1 2.07-.85 2.36-1.66.29-.81.29-1.51.2-1.66-.08-.14-.32-.23-.67-.41z" />
            </svg>
          )}
        </button>

        {/* Text pill (visible when chat box is closed) */}
        {!isOpen && (
          <div className={styles.chatPill}>
            Need Help? Chat us Now!
          </div>
        )}
      </div>
    </div>
  );
}

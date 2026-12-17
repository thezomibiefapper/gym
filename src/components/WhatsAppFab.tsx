import { GYM, WA_WIDGET } from '../data/gymData';
import { WhatsApp } from './Icons';

/**
 * Floating WhatsApp chat launcher. Opens a chat with Ammy Dhillon
 * (+91 80108 88890) with a pre-filled greeting.
 */
export function WhatsAppFab() {
  return (
    <a
      className="wa-fab"
      href={WA_WIDGET}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${GYM.coach} on WhatsApp at ${GYM.phoneDisplay}`}
    >
      <span className="wa-fab-icon" aria-hidden="true">
        <WhatsApp width={27} height={27} />
      </span>
      <span className="wa-fab-copy" aria-hidden="true">
        <b>Chat on WhatsApp</b>
        <small>{GYM.coach}</small>
      </span>
    </a>
  );
}

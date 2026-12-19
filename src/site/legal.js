/*
 * Privacy policy and SMS terms. Carrier reviewers (A2P 10DLC) read these on the website
 * listed in the messaging campaign, so they open from the footer and from direct links:
 *   systembased.net/#privacy   and   systembased.net/#sms-terms
 * Keep them plain and true. Change the date when the wording changes.
 */
import { CONFIG } from './config.js'
import { esc, phoneParts } from './experience/util.js'

const UPDATED = 'December 18, 2026'

const contact = () => {
  const tel = phoneParts(CONFIG.PHONE)
  const ways = [
    tel && `call <a href="tel:${esc(tel.href)}">${esc(tel.label)}</a>`,
    CONFIG.CONTACT_EMAIL &&
      `email <a href="mailto:${esc(CONFIG.CONTACT_EMAIL)}">${esc(CONFIG.CONTACT_EMAIL)}</a>`,
    'use the chat on this website',
  ].filter(Boolean)
  return ways.length > 1 ? ways.slice(0, -1).join(', ') + ' or ' + ways.at(-1) : ways[0]
}

const sms = () => `
<article class="legal">
  <span class="eyebrow">Legal</span>
  <h2 class="display h3" id="sheet-title">SMS terms</h2>
  <p class="muted">Last updated ${UPDATED}</p>

  <h3>The program</h3>
  <p>System-Based sends text messages to people who ask to hear from us, for example by
  starting a conversation in the chat on this website and agreeing to receive texts. Messages
  are about your inquiry: replies to your questions, appointment scheduling and reminders,
  and follow-up about the work you asked about.</p>

  <h3>How often</h3>
  <p>Message frequency varies with your conversation. Message and data rates may apply.</p>

  <h3>Stop or get help</h3>
  <p>Reply <strong>STOP</strong> to any message to opt out. You will get one message confirming
  it, and no more after that. Reply <strong>HELP</strong> for help, or ${contact()}.</p>

  <h3>Your consent</h3>
  <p>Agreeing to receive texts is not a condition of buying anything from us. Carriers are not
  liable for delayed or undelivered messages.</p>

  <h3>Your number stays with us</h3>
  <p>We do not sell, rent or share your mobile number or your consent to receive texts with
  third parties or affiliates for their marketing. Text messaging originator opt-in data and
  consent are not shared with any third party, except the providers that deliver our messages
  for us.</p>

  <p>See also our <a href="#privacy" data-legal="privacy">privacy policy</a>.</p>
</article>`

const privacy = () => `
<article class="legal">
  <span class="eyebrow">Legal</span>
  <h2 class="display h3" id="sheet-title">Privacy policy</h2>
  <p class="muted">Last updated ${UPDATED}</p>

  <h3>What we collect</h3>
  <p>What you give us: your name, business name, email, phone number and the details of your
  inquiry, through the forms and chat on this website or when you contact us. We also measure
  how the website is used (pages viewed, buttons clicked) without identifying you.</p>

  <h3>How we use it</h3>
  <p>To answer your inquiry, schedule calls, send you what you asked for, and do the work you
  hire us for. If you agree to receive texts, we use your number as described in our
  <a href="#sms-terms" data-legal="sms">SMS terms</a>.</p>

  <h3>Who we share it with</h3>
  <p>We do not sell your personal information. We do not share your phone number or your
  consent to receive texts with third parties for their marketing. We use service providers
  to run this website, our CRM and our messaging (for example, GoHighLevel); they handle your
  information only to provide that service to us.</p>

  <h3>How long we keep it</h3>
  <p>As long as we need it to work with you, or as the law requires. Ask us and we will delete
  it.</p>

  <h3>Your choices</h3>
  <p>You can ask to see, correct or delete what we hold about you, and you can opt out of texts
  at any time by replying STOP. To ask, ${contact()}.</p>
</article>`

export const LEGAL = { privacy, sms }

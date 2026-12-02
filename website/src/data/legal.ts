import type { L } from '../i18n/lang'
import type { Block } from './blog'
import { pick } from './content'

// Legal pages. Edited in the admin (Legal pages, owner only). The text below is the starting point:
// plain-language policies that describe only what this website and BinGi actually do today
// (checked against the code: Consent.tsx, track.ts, api/app/Support/Visitor.php, lead form).
// NEONECY's lawyer must approve before launch.
export type LegalSlug = 'privacy' | 'terms' | 'refund'
export type LegalPage = { slug: LegalSlug; title: L; updated?: string; body: Block[] }
export const legalOrder: LegalSlug[] = ['privacy', 'terms', 'refund']
export const legalPending: L = { bn: 'চূড়ান্ত লেখা আইনি পর্যালোচনার পর যোগ হবে।', en: 'Final text will be added after legal review.' }

const UPDATED = '2026-11-22'
type Sec = { h: L; p?: L; list?: L[] }
const written: Record<LegalSlug, { updated?: string; title: L; intro: L; secs: Sec[] }> = {
  privacy: {
    updated: '2026-12-02',
    title: { bn: 'প্রাইভেসি পলিসি', en: 'Privacy Policy' },
    intro: { bn: 'BinGi চালায় NEONECY। এই পলিসি শুধু এই ওয়েবসাইট (technology.bingi.com.bd) নিয়ে: আমরা কী তথ্য নিই, কেন নিই, কতদিন রাখি আর আপনি কী করতে পারেন। BinGi HMS, অ্যাপ বা মার্কেটপ্লেসের ভেতরে আপনার হোটেলের ডেটা আপনার সার্ভিস চুক্তি অনুযায়ী চলে।', en: 'BinGi is run by NEONECY. This policy covers only this website (technology.bingi.com.bd): what we collect, why, how long we keep it and what you can do. Your hotel’s data inside BinGi HMS, the apps or the marketplace is covered by your service agreement.' },
    secs: [
      { h: { bn: 'আমরা যা সংগ্রহ করি', en: 'What we collect' }, list: [
        { bn: 'ডেমো বা যোগাযোগ ফর্মে আপনি যা দেন: আপনার নাম, প্রপার্টির নাম, ফোন নম্বর, আর দিলে প্রপার্টির ধরন, রুম সংখ্যা ও কখন কল করলে সুবিধা। সাথে থাকে কোন পেজ থেকে পাঠালেন আর কোন ক্যাম্পেইন লিংক থেকে এসেছিলেন।', en: 'What you give in the demo or contact form: your name, property name and phone number, and if you add them, property type, number of rooms and a good time to call. With it we keep the page you sent it from and the campaign link you arrived by.' },
        { bn: 'ভিজিটের হিসাব: কোন পেজ দেখা হলো, কোন সাইট থেকে এলেন, ডিভাইসের ধরন (মোবাইল, ট্যাবলেট, কম্পিউটার), দেশ আর ভাষা। ডেমো ফর্ম খোলা বা WhatsApp বোতামে চাপার মতো কয়েকটা কাজও গোনা হয়।', en: 'Visit counts: pages viewed, the site you came from, device type (mobile, tablet, computer), country and language. A few actions are counted too, such as opening the demo form or pressing a WhatsApp button.' },
        { bn: 'আপনি ফোন বা WhatsApp-এ যোগাযোগ করলে আপনার নম্বর আর আপনি যা লেখেন বা বলেন।', en: 'If you call or message us on WhatsApp: your number and what you write or say.' },
      ] },
      { h: { bn: 'আমরা যা সংগ্রহ করি না', en: 'What we do not collect' }, list: [
        { bn: 'আপনার IP ঠিকানা বা ব্রাউজারের তথ্য জমা হয় না। ভিজিট গুনতে শুধু একটা কোড তৈরি হয়, যা প্রতিদিন বদলায়, তাই এক দিনের ভিজিট পরের দিনের সাথে মেলানো যায় না।', en: 'Your IP address and browser details are not stored. To count visits we make only a code that changes every day, so one day’s visits cannot be matched to the next.' },
        { bn: 'এই ওয়েবসাইটে কোনো অ্যাকাউন্ট, পাসওয়ার্ড বা পেমেন্টের তথ্য নেওয়া হয় না।', en: 'This website takes no account, password or payment details.' },
      ] },
      { h: { bn: 'কুকি ও ব্রাউজারে রাখা তথ্য', en: 'Cookies and browser storage' }, list: [
        { bn: 'আমাদের নিজের ভিজিট গণনায় কোনো কুকি লাগে না।', en: 'Our own visit counting uses no cookies.' },
        { bn: 'Google Analytics বা Meta Pixel চালু থাকলে একটা ব্যানার দেখাবে। আপনি "রাজি" চাপলেই কেবল সেগুলো লোড হয়; "না" চাপলে হয় না।', en: 'If Google Analytics or Meta Pixel is switched on, you will see a banner. They load only after you press “OK”; if you press “No” they do not.' },
        { bn: 'আপনার ভাষা, কুকির পছন্দ আর বন্ধ করা নোটিশ আপনার ব্রাউজারেই থাকে। ব্রাউজারের সাইট ডেটা মুছলে এগুলো মুছে যায়, আর ব্যানার আবার দেখাবে।', en: 'Your language, your cookie choice and a notice you closed are kept in your own browser. Clearing the site data in your browser removes them, and the banner will ask again.' },
      ] },
      { h: { bn: 'যেভাবে ব্যবহার করি', en: 'How we use it' }, list: [
        { bn: 'আপনার অনুরোধের উত্তর দিতে, কল করতে আর ডেমো সাজাতে।', en: 'To answer your request, call you back and arrange a demo.' },
        { bn: 'কোন পেজ কাজে লাগছে তা বুঝে সাইট ভালো করতে।', en: 'To see which pages help and improve the site.' },
        { bn: 'আপনি রাজি হলে, Google বা Meta-র মাধ্যমে আমাদের বিজ্ঞাপন কতটা কাজ করছে তা মাপতে।', en: 'If you agreed, to measure how our ads perform through Google or Meta.' },
      ] },
      { h: { bn: 'কার সাথে শেয়ার হয়', en: 'Who we share it with' }, list: [
        { bn: 'আমরা আপনার তথ্য বিক্রি করি না।', en: 'We do not sell your information.' },
        { bn: 'ফর্মের তথ্য দেখে শুধু NEONECY-র সেই টিম সদস্যরা, যাদের কাজ আপনার সাথে যোগাযোগ করা। এটা আমাদের নিজস্ব সেলস টুলেও যেতে পারে।', en: 'Form details are seen only by the NEONECY team members whose job is to contact you. They may also be passed to our own sales tool.' },
        { bn: 'যারা আমাদের হয়ে সাইট ও সার্ভার চালায়, তারা কেবল সেই কাজের প্রয়োজনে তথ্য পায়।', en: 'Companies that run the site and servers for us get information only as needed for that work.' },
        { bn: 'আপনি কুকিতে রাজি হলে Google ও Meta তাদের নিজস্ব পলিসি অনুযায়ী তথ্য পায়।', en: 'If you agreed to cookies, Google and Meta receive information under their own policies.' },
        { bn: 'আইন অনুযায়ী বাধ্য হলে আমরা তথ্য দিতে পারি।', en: 'We may give information when the law requires it.' },
      ] },
      { h: { bn: 'কতদিন রাখি', en: 'How long we keep it' }, p: { bn: 'ভিজিটের বিস্তারিত 90 দিন পর মুছে যায়; শুধু দিনের মোট সংখ্যা থাকে। ফর্মের তথ্য থাকে যতদিন আপনার সাথে কথা চলছে, বা আপনি মুছতে বলা পর্যন্ত।', en: 'Visit details are deleted after 90 days; only daily totals remain. Form details are kept while we are in touch with you, or until you ask us to delete them.' } },
      { h: { bn: 'যেভাবে নিরাপদ রাখি', en: 'How we protect it' }, p: { bn: 'ফর্মের তথ্য দেখতে লগইন লাগে, আর কে কী দেখতে পারবে তা ভূমিকা অনুযায়ী ঠিক করা। তালিকা ডাউনলোড করলে তার রেকর্ড থাকে। কোনো ব্যবস্থাই শতভাগ নিরাপদ নয়, তবে আমরা সমস্যা দেখলে দ্রুত ঠিক করি।', en: 'Seeing form details needs a login, and who can see what is set by role. Downloads of the list are recorded. No system is perfectly safe, but we fix problems quickly when we find them.' } },
      { h: { bn: 'আপনার অধিকার', en: 'Your choices' }, list: [
        { bn: 'আপনার তথ্য দেখতে, ঠিক করতে বা মুছতে চাইলে নিচের ফোন বা WhatsApp-এ জানান।', en: 'To see, correct or delete your information, contact us on the phone or WhatsApp below.' },
        { bn: 'আমাদের কল বা মেসেজ আর না চাইলে একবার বললেই হবে।', en: 'If you no longer want our calls or messages, tell us once.' },
        { bn: 'কুকির পছন্দ বদলাতে ব্রাউজারে এই সাইটের ডেটা মুছে দিন; ব্যানার আবার আসবে।', en: 'To change your cookie choice, clear this site’s data in your browser; the banner will come back.' },
      ] },
      { h: { bn: 'এই সাইট কাদের জন্য', en: 'Who this site is for' }, p: { bn: 'এই সাইট হোটেল, রিসোর্ট ও অন্য প্রপার্টির মালিক আর ম্যানেজারদের জন্য। শিশুদের জন্য নয়, আর আমরা জেনেশুনে শিশুদের তথ্য নিই না।', en: 'This site is for owners and managers of hotels, resorts and other properties. It is not meant for children, and we do not knowingly collect their information.' } },
      { h: { bn: 'পলিসি বদলালে', en: 'Changes to this policy' }, p: { bn: 'পলিসি বদলালে এই পেজেই নতুন লেখা আর উপরের তারিখ বদলে দেব।', en: 'When this policy changes, we will update the text on this page and the date at the top.' } },
    ],
  },
  terms: {
    title: { bn: 'শর্তাবলি', en: 'Terms of Service' },
    intro: { bn: 'এই ওয়েবসাইট ব্যবহার করলে নিচের শর্তগুলো প্রযোজ্য। BinGi HMS ব্যবহারের পূর্ণ শর্ত আপনার সার্ভিস চুক্তিতে থাকে।', en: 'These terms apply when you use this website. The full terms for using BinGi HMS are in your service agreement.' },
    secs: [
      { h: { bn: 'দাম', en: 'Prices' }, p: { bn: 'প্রাইসিং পেজের দাম প্রতি রুম প্রতি মাসের। অ্যাক্টিভেশন আর বুকিং ফি আলাদা দেখানো থাকে।', en: 'Prices on the pricing page are per room per month. Activation and booking fees are shown separately.' } },
      { h: { bn: 'ফ্রি ট্রায়াল', en: 'Free trial' }, p: { bn: 'নতুন প্রপার্টি 7 দিন বিনা খরচে চালিয়ে দেখতে পারে। ট্রায়ালে কোনো বিল হয় না।', en: 'A new property can try BinGi free for 7 days. Nothing is billed during the trial.' } },
      { h: { bn: 'স্ট্যাটাস লেবেল', en: 'Status labels' }, p: { bn: 'সাইটে "Live", "Beta" বা "Coming soon" দেখে বুঝবেন কোন ফিচার এখন চালু। "Coming soon" ফিচারের তারিখের প্রতিশ্রুতি আমরা দিই না।', en: '“Live”, “Beta” and “Coming soon” on the site show what works today. We do not promise dates for “Coming soon” features.' } },
      { h: { bn: 'কনটেন্ট', en: 'Content' }, p: { bn: 'BinGi নাম, লোগো আর সাইটের লেখা NEONECY-র। অনুমতি ছাড়া কপি করবেন না।', en: 'The BinGi name, logo and site text belong to NEONECY. Please don’t copy them without permission.' } },
    ],
  },
  refund: {
    title: { bn: 'রিফান্ড পলিসি', en: 'Refund Policy' },
    intro: { bn: 'বিল ও রিফান্ড আপনার সার্ভিস চুক্তি অনুযায়ী হয়। মূল বিষয়গুলো:', en: 'Bills and refunds follow your service agreement. The main points:' },
    secs: [
      { h: { bn: 'ট্রায়াল', en: 'Trial' }, p: { bn: '7 দিনের ট্রায়ালে কোনো টাকা লাগে না, তাই ফেরতেরও কিছু নেই।', en: 'The 7-day trial costs nothing, so there is nothing to refund.' } },
      { h: { bn: 'ভুল বিল', en: 'Wrong bill' }, p: { bn: 'বিলে ভুল মনে হলে আমাদের জানান। আমরা দেখে ঠিক করব, আর বেশি নেওয়া হলে ফেরত দেব।', en: 'If a bill looks wrong, tell us. We will check it, correct it and refund any overcharge.' } },
      { h: { bn: 'অন্য অনুরোধ', en: 'Other requests' }, p: { bn: 'প্ল্যান বদল বা আগাম পেমেন্টের ফেরত নিয়ে প্রশ্ন থাকলে নিচের নম্বরে কথা বলুন।', en: 'For plan changes or refunds of advance payments, talk to us on the number below.' } },
    ],
  },
}

const defaults: LegalPage[] = legalOrder.map((slug) => {
  const d = written[slug]
  return { slug, title: d.title, updated: d.updated ?? UPDATED, body: [{ p: d.intro }, ...d.secs.flatMap((s): Block[] => [{ h: s.h }, ...(s.p ? [{ p: s.p }] : []), ...(s.list ? [{ list: s.list }] : [])])] }
})
const published: LegalPage[] = pick('legal', [])

/** All three pages, in menu order: the published one when it exists, the text written here otherwise. */
export const legalPages: LegalPage[] = legalOrder.map((slug) => published.find((p) => p.slug === slug) ?? defaults.find((p) => p.slug === slug)!)

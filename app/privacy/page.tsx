import type { Metadata } from "next"

// Wattle's privacy page: public (no sign-in), for the app's TestFlight and App Store listings and anyone who asks.
// Plain words about what Wattle keeps, where, and who to ask. CONTACT is the one address to change if mail moves.

const CONTACT = "feedback@mjsons.net"
const UPDATED = "30 November 2026"

export const metadata: Metadata = {
  title: "Privacy · Wattle",
  description: "What Wattle keeps about you and your sites, where it's kept, and who to ask.",
}

export default function Privacy() {
  return (
    <main className="pv">
      <style>{css}</style>
      <a className="pv-brand" href="/" aria-label="Wattle"><picture><source srcSet="/wattle-wordmark-dark.svg" media="(prefers-color-scheme: dark)" /><img src="/wattle-wordmark.svg" alt="Wattle" height={30} /></picture></a>
      <h1>Privacy</h1>
      <p className="pv-lead">Wattle watches the power at your sites. This page says what it keeps to do that, where it keeps it, and who to ask. It covers the Wattle app for iPhone and Mac and the website at wattle.mjsons.net.</p>

      <h2>What Wattle keeps</h2>
      <dl>
        <dt>Your account</dt>
        <dd>Your name and work email, your role in your organisation, and, if you add one, a mobile number for text alerts. Your choices about which outages to hear about and how.</dd>
        <dt>Your organisation&apos;s sites</dt>
        <dd>The sites your organisation adds: names, site numbers, addresses, map positions and contact details, and which electricity network supplies each one.</dd>
        <dt>Signed-in devices</dt>
        <dd>For each phone, Mac or browser you sign in on: the app or browser name, the IP address it last used, and when. If you allow alerts, the device&apos;s push notification token, so Apple can deliver them.</dd>
        <dt>Outage data</dt>
        <dd>Outages published by Australia&apos;s electricity networks on their public websites, and which of your sites each one affects.</dd>
      </dl>

      <h2>What Wattle doesn&apos;t do</h2>
      <p>No advertising, no tracking or analytics, and nothing is sold or shared for marketing.</p>

      <h2>Who it&apos;s shared with</h2>
      <p>People in your organisation see its sites and who&apos;s in it. Beyond that, only the services Wattle runs on, to do their part:</p>
      <ul>
        <li><b>Supabase</b> holds the data and handles sign-in, in Sydney.</li>
        <li><b>Vercel</b> runs the website, in Sydney.</li>
        <li><b>Resend</b> sends Wattle&apos;s emails: invitations and the summaries you choose.</li>
        <li><b>Apple</b> delivers push alerts to your devices.</li>
        <li><b>Google Maps</b> (website) and <b>Apple Maps</b> (app) look up addresses when a site is added.</li>
      </ul>

      <h2>Keeping it and removing it</h2>
      <p>Your account and your organisation&apos;s sites are kept while your organisation uses Wattle. An admin can remove your organisation&apos;s sites at any time.</p>
      <p>You can delete your account yourself in the app, under Settings, then Delete Account. That removes your account straight away, and if you&apos;re the last person in your organisation, its organisation and sites too.</p>
      <p>You can also email us to have your account or your organisation&apos;s data deleted, or to see what&apos;s held about you, and we&apos;ll do it.</p>

      <h2>Questions</h2>
      <p>Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
      <p className="pv-up">Last updated {UPDATED}.</p>
    </main>
  )
}

const css = `
:root{--pv-bg:#FBF8F1;--pv-ink:#24211C;--pv-soft:#5E574B;--pv-faint:#8A8170;--pv-gold:#F2B300;--pv-line:rgba(36,33,28,.1)}
@media (prefers-color-scheme:dark){:root{--pv-bg:#14120E;--pv-ink:#F3EEE3;--pv-soft:#B9B1A2;--pv-faint:#8A8170;--pv-line:rgba(243,238,227,.12)}}
html,body{background:var(--pv-bg)}
.pv{max-width:680px;margin:0 auto;padding:40px 16px 72px;color:var(--pv-ink);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro",system-ui,sans-serif;font-size:16px;line-height:1.6}
.pv h1,.pv h2{color:var(--pv-ink);}
.pv h1,.pv h2,.pv-brand{font-family:ui-rounded,"SF Pro Rounded",-apple-system,system-ui,sans-serif;font-weight:700;letter-spacing:-.01em}
.pv-brand{display:inline-flex;align-items:center;gap:10px;color:var(--pv-ink);text-decoration:none;font-size:20px;margin-bottom:32px}
.pv-brand img{height:30px;width:auto;display:block}
.pv h1{font-size:34px;line-height:1.15;margin:0 0 12px}
.pv h2{font-size:20px;margin:40px 0 10px}
.pv p,.pv li,.pv dd{color:var(--pv-soft)}
.pv-lead{font-size:18px}
.pv dl{margin:0}
.pv dt{font-weight:600;color:var(--pv-ink);margin-top:16px}
.pv dd{margin:2px 0 0}
.pv ul{padding-left:20px}
.pv li{margin:4px 0}
.pv b{color:var(--pv-ink);font-weight:600}
.pv a{color:var(--pv-ink);text-decoration-color:var(--pv-gold);text-underline-offset:3px}
.pv-up{font-size:14px;color:var(--pv-faint);margin-top:40px}
`

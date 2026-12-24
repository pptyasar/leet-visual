// PostHog: page views, how long a visit lasts, and how far people get in a lesson.
// Keep the neutral file name: ad blockers block "analytics.js", and app.js cannot start without this file.
// Runs only on the live site, without cookies, so forks and local runs send nothing.
const KEY = 'phc_ByUF7yH8BtTqY5h2m8iMf2xxfdB8zShRBDayaMpCpZNx'; // the project's public key (phc_...).
const HOST = 'https://us.i.posthog.com'; // EU projects: https://eu.i.posthog.com
const SITE_HOSTS = ['www.leet-visual.app', 'leet-visual-eosin.vercel.app'];

const on = KEY && SITE_HOSTS.includes(location.hostname);
let ph = null, waiting = [], open = null; // open = the lesson on screen

function send(event, props = {}, options) {
  if (!on) return;
  if (ph) ph.capture(event, props, options);
  else if (waiting) waiting.push([event, props, options]);
}

// Tell PostHog which step the visitor had reached when they left the lesson.
function leave() {
  if (!open) return;
  const { slug, ...props } = open;
  open = null;
  send('lesson_left', { lesson: slug, ...props }, { transport: 'sendBeacon', send_instantly: true });
}

export const pageOpened = () => { leave(); send('$pageview'); };
export function stepShown(p, step, steps, language) {
  const finished = open?.slug === p.slug && open.finished;
  open = { slug: p.slug, topic: p.topic, difficulty: p.diff, language, steps, last_step: step, finished: finished || step === steps };
  if (step === steps && !finished) send('lesson_finished', { lesson: p.slug, topic: p.topic, difficulty: p.diff, language });
}

export const guessed = (p, step, choice, right) => send('guess_made', { lesson: p.slug, step, choice, right });
export const codeBuilt = (p, language, misses, hints) => send('code_built', { lesson: p.slug, language, misses, hints });
export const patternGuessed = (pattern, choice, right, clues) => send('pattern_guessed', { pattern, choice, right, clues });

if (on) {
  window.addEventListener('pagehide', leave);
  const s = document.createElement('script');
  s.async = true; s.src = HOST.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/1/array.js';
  s.onload = () => {
    ph = window.posthog;
    ph.init(KEY, {
      api_host: HOST, cookieless_mode: 'always', person_profiles: 'never',
      capture_pageview: false, capture_pageleave: true, // page views are sent from js/app.js, one per lesson
      autocapture: false, rageclick: false, capture_heatmaps: false, capture_dead_clicks: false,
      capture_performance: false, capture_exceptions: false, disable_session_recording: true, disable_surveys: true, advanced_disable_flags: true,
    });
    waiting.forEach((e) => ph.capture(...e)); waiting = null;
  };
  s.onerror = () => { waiting = null; }; // blocked: carry on without it
  document.head.append(s);
}

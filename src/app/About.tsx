import { APP_NAME, REPO, TAGLINE } from './config';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function About() {
  return (
    <div class="about">
      <section>
        <h2>About {APP_NAME}</h2>
        <p><em>{TAGLINE}</em></p>
        <p>Hi, I'm Frankie, (fj9 on GitHub). {APP_NAME} is a free habit tracker that turns your days into coloured pixels, so you can see your habits add up.</p>
      </section>
      <section>
        <h2>Why I made it</h2>
        <p>Colouring in pixels is a lovely way to make habits stick, but a paper tracker isn't always with you. I wanted that same satisfaction on my phone, with views and colours you can make your own.</p>
      </section>
      <section>
        <h2>Who it's for</h2>
        <p>Anyone who wants to build better habits and likes seeing them in colour. It doesn't send reminders, sync between devices or have accounts.</p>
      </section>
      <section>
        <h2>How much to trust it</h2>
        <p>Huebit shows only what you log, and nothing is estimated. It isn't medical advice. Your history lives on this device alone, so for anything you'd hate to lose, save a copy.</p>
      </section>
      <section>
        <h2>Your data</h2>
        <p>Everything you log stays on your device. There's no account, no tracking, and nothing is sent anywhere.</p>
      </section>
      <section>
        <h2>Thanks and credits</h2>
        <ul>
          <li>Inspired by printed “Year in Pixels” journal templates. I'm not affiliated with any maker of them.</li>
          <li>The code is on <a href={`https://github.com/fj9/${REPO}`} {...ext}>GitHub</a> if you'd like to take a look.</li>
          <li><strong>Licences.</strong> The code is open source under the <a href={`https://github.com/fj9/${REPO}/blob/main/LICENSE`} {...ext}>MIT licence</a>, copyright fj9. The Inter font is used under the SIL Open Font License 1.1. Making it work offline relies on Workbox, which is MIT licensed too.</li>
          <li>If you find it useful and fancy saying thanks, you can <a href="https://ko-fi.com/fjnine" {...ext}>tip me on Ko-fi</a>. It's entirely optional, and everything stays free either way.</li>
        </ul>
        <small>Version {__APP_VERSION__}</small>
      </section>
    </div>
  );
}

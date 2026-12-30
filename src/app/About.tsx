import { APP_NAME, REPO, TAGLINE } from './config';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

// Text in [brackets] is written fresh for each app.
export function About() {
  return (
    <div class="about">
      <section>
        <h2>About {APP_NAME}</h2>
        <p><em>{TAGLINE}</em></p>
        <p>Hi, I'm Frankie, (fj9 on GitHub). {APP_NAME} is a free [what it is] that [what it does for you].</p>
      </section>
      <section>
        <h2>Why I made it</h2>
        <p>[The problem, what other apps get wrong, and who I wanted to be able to use it. Plain words.]</p>
      </section>
      <section>
        <h2>Who it's for</h2>
        <p>[Who will get the most from it, and any limits on what it covers.]</p>
      </section>
      <section>
        <h2>How much to trust [the results]</h2>
        <p>[What is an estimate, and what to rely on instead.]</p>
      </section>
      <section>
        <h2>Your data</h2>
        <p>Everything you log stays on your device. There's no account, no tracking, and nothing is sent anywhere.</p>
      </section>
      <section>
        <h2>Thanks and credits</h2>
        <ul>
          <li>[Inspiration and sources, saying if I'm not affiliated with them.]</li>
          <li>The code is on <a href={`https://github.com/fj9/${REPO}`} {...ext}>GitHub</a> if you'd like to take a look.</li>
          <li><strong>Licences.</strong> The code is open source under the <a href={`https://github.com/fj9/${REPO}/blob/main/LICENSE`} {...ext}>MIT licence</a>, copyright fj9. [Fonts and their licences.] Making it work offline relies on Workbox, which is MIT licensed too.</li>
          <li>If you find it useful and fancy saying thanks, you can <a href="https://ko-fi.com/fjnine" {...ext}>tip me on Ko-fi</a>. It's entirely optional, and everything stays free either way.</li>
        </ul>
        <small>Version {__APP_VERSION__}</small>
      </section>
    </div>
  );
}

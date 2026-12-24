'use client';

/* The last safety net: the whole site failed to start, so nothing from it can be used here. */
const css = `
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #d8f7fc; color: #06283a; font: 18px/1.6 system-ui, sans-serif; }
  main { max-width: 560px; padding: 24px; }
  h1 { font-size: 40px; line-height: 1.1; margin: 0 0 12px; }
  button { min-height: 52px; margin-top: 12px; padding: 0 26px; border: 0; border-radius: 18px; background: #06283a; color: #fff; font: 700 17px system-ui, sans-serif; cursor: pointer; }
  a { color: inherit; font-weight: 700; }
`;

export default function GlobalError({ retry }) {
  return (
    <html lang="en">
      <body>
        <title>Swalook</title>
        <style>{css}</style>
        <main role="alert">
          <h1>Swalook did not load</h1>
          <p>Something went wrong on our side. Trying again usually fixes it. You can also call us on <a href="tel:+919870103761">+91 98701 03761</a>.</p>
          <button type="button" onClick={() => retry()}>Try again</button>
        </main>
      </body>
    </html>
  );
}

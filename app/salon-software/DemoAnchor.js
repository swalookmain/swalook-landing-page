'use client';

/* Goes to the form at the top. On a computer the cursor lands in the first field. */
function focusHeroForm(event) {
  const field = document.getElementById('hero-name');
  if (!field || !window.matchMedia('(min-width: 981px)').matches) return;
  event.preventDefault();
  field.focus();
}

export default function DemoAnchor({ className, children }) {
  return (
    <a href="#demo" className={className} onClick={focusHeroForm}>
      {children}
    </a>
  );
}

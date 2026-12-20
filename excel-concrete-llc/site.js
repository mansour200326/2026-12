/* Not motion: if the motion engine's libraries did not load (CDN blocked), unstack the pinned stages so every step stays readable. */
if(!window.gsap)document.documentElement.classList.add('no-motion');

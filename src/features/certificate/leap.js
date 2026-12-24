// Salto del trofeo: Punch brinca del pedestal y la capa se infla. spin: además da una vuelta.
export function leap(box, spin = false) {
  const jump = [{ transform: 'none', easing: 'ease-out' }, { transform: 'scale(1.08, .9)', offset: 0.16, easing: 'cubic-bezier(.2,.8,.4,1)' }, { transform: `translateY(-230px) ${spin ? 'scale(-.98, 1.05)' : 'scale(.96, 1.05)'}`, offset: 0.48, easing: 'cubic-bezier(.6,0,.8,.4)' }, { transform: 'scale(1.09, .91)', offset: 0.78, easing: 'ease-out' }, { transform: 'none' }];
  box?.querySelector('.tr-statue')?.animate(jump, { duration: spin ? 760 : 620 });
  box?.querySelector('.tr-cape')?.animate([{ transform: 'none' }, { transform: 'scale(1.16, .9)', offset: 0.45 }, { transform: 'scale(.97, 1.03)', offset: 0.8 }, { transform: 'none' }], { duration: 900, easing: 'ease-in-out' });
}

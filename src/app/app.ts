import { Component, ElementRef, OnDestroy, afterNextRender, inject, signal } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


const NOME = 'Bruno Gonçalves Muniz';
const DATA_EVENTO = new Date(2027, 1, 27, 19, 0, 0);
const HORARIO = '19h';
const WHATSAPP = '5554966314454'; // DDI + DDD + número


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnDestroy {
  private host = inject(ElementRef<HTMLElement>);
  private ctx?: gsap.Context;
  private timer?: ReturnType<typeof setInterval>;

  nome = NOME;
  horario = HORARIO;
  rsvpLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    `Oi, ${NOME}! Confirmo presença na sua formatura! 🎓`,
  )}`;

  codeLines = [
    `<span class="c">// convite.ts</span>`,
    `<span class="k">const</span> <span class="v">formando</span> = &#123;`,
    `&nbsp;&nbsp;nome: <span class="s">'${NOME}'</span>,`,
    `&nbsp;&nbsp;curso: <span class="s">'Sistemas para Internet'</span>,`,
    `&nbsp;&nbsp;instituicao: <span class="s">'UFSM'</span>,`,
    `&nbsp;&nbsp;status: <span class="s">'formado'</span>, <span class="c">// deploy em produção ✔</span>`,
    `&#125;;`,
    ``,
    `<span class="k">if</span> (<span class="v">voce</span>.<span class="f">estaConvidado</span>()) &#123;`,
    `&nbsp;&nbsp;<span class="v">console</span>.<span class="f">log</span>(<span class="s">'Conto com sua presença!'</span>);`,
    `&#125;`,
  ];

  details = [
    { label: 'data', value: '27/02', hint: 'sábado' },
    { label: 'hora', value: HORARIO, hint: 'chegue 30 min antes' },
    { label: 'local', value: 'Centro de Convenções', hint: 'UFSM · Santa Maria, RS' },
  ];

  stack = ['HTML', 'CSS', 'TypeScript', 'Angular', 'APIs REST', 'Git', 'Banco de Dados', 'UX/UI'];

  countdown = signal({ d: '00', h: '00', m: '00', s: '00' });

  constructor() {
    this.tick();
    this.timer = setInterval(() => this.tick(), 1000);

    afterNextRender(() => {
      this.ctx = gsap.context(() => this.animate(), this.host.nativeElement);
    });
  }

  private tick() {
    const diff = Math.max(0, DATA_EVENTO.getTime() - Date.now());
    const pad = (n: number) => String(n).padStart(2, '0');
    this.countdown.set({
      d: pad(Math.floor(diff / 86_400_000)),
      h: pad(Math.floor(diff / 3_600_000) % 24),
      m: pad(Math.floor(diff / 60_000) % 60),
      s: pad(Math.floor(diff / 1000) % 60),
    });
  }

  private animate() {
    gsap.to('.orb', {
      x: 'random(-60, 60)', y: 'random(-60, 60)',
      duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true,
      stagger: { each: 1.2, repeat: -1, yoyo: true },
    });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.terminal', { y: 60, opacity: 0, scale: 0.96, duration: 0.9 })
      .from('.terminal .line', {
        width: 0, duration: 0.5, ease: 'steps(28)', stagger: 0.28,
      }, '-=0.2')
      .from('.caret', { opacity: 0, duration: 0.2 })
      .from('.title .word', { yPercent: 110, opacity: 0, duration: 0.9, stagger: 0.12 }, '-=1.2')
      .from('.subtitle', { opacity: 0, y: 20, duration: 0.7 }, '-=0.5')
      .from('.countdown .unit', { opacity: 0, y: 30, duration: 0.6, stagger: 0.1 }, '-=0.4');

    gsap.to('.caret', { opacity: 0, repeat: -1, yoyo: true, duration: 0.5, ease: 'steps(1)' });


    gsap.from('.detail', {
      scrollTrigger: { trigger: '.details', start: 'top 85%' },
      y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
    });

    gsap.from('.tag', {
      scrollTrigger: { trigger: '.stack', start: 'top 90%' },
      scale: 0.6, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'back.out(2)',
    });

    // CTA
    gsap.from('.cta', {
      scrollTrigger: { trigger: '.cta', start: 'top 95%' },
      y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
    });
    gsap.to('.btn', {
      boxShadow: '0 0 40px rgba(0, 255, 163, .55)',
      repeat: -1, yoyo: true, duration: 1.4, ease: 'sine.inOut',
    });

    const term = this.host.nativeElement.querySelector('.terminal') as HTMLElement;
    const rx = gsap.quickTo(term, 'rotationX', { duration: 0.5 });
    const ry = gsap.quickTo(term, 'rotationY', { duration: 0.5 });
    window.addEventListener('mousemove', (e) => {
      ry(((e.clientX / innerWidth) - 0.5) * 8);
      rx(-((e.clientY / innerHeight) - 0.5) * 8);
    });
  }

  ngOnDestroy() {
    clearInterval(this.timer);
    this.ctx?.revert();
  }
}

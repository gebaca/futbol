{
  // The page's own language decides. A sentence missing here would stay in English.
  const spanish = {
    'Call the academy':
      'Llamar a la academia',
    '15 present, 0 late, 1 absent':
      '15 presentes, 0 tarde, 1 ausente',
    'Dani is marked absent':
      'Dani consta como ausente',
    'The coach took the register and Dani was not there.':
      'El entrenador ha pasado lista y Dani no estaba.',
    'Sent automatically by Vallverd Academy, 17:45':
      'Enviado automáticamente por la academia Vallverd, 17:45',
    'Dani should be there':
      'Dani tendría que estar ahí',
    'Coach and academy alerted':
      'Entrenador y academia avisados',
    'Sent at 17:46. The coach has not opened it yet. You can call now.':
      'Enviada a las 17:46. El entrenador aún no la ha abierto. Puedes llamar ya.',
    'If you think Dani is in danger, call the emergency services first.':
      'Si crees que Dani está en peligro, llama primero a emergencias.',
    'Dani is safe, cancel alert':
      'Dani está bien, cancelar la alerta',
    'The coach has opened your alert':
      'El entrenador ha abierto tu alerta',
    'Opened at 17:47. You will see the answer here as soon as the coach replies.':
      'Abierta a las 17:47. Verás aquí la respuesta en cuanto el entrenador conteste.',
    'The coach has found Dani':
      'El entrenador ha encontrado a Dani',
    'Confirmed at 17:48. Dani is at training, and the register has been corrected.':
      'Confirmado a las 17:48. Dani está en el entrenamiento y la lista se ha corregido.',
    'Dani was marked absent by mistake. We’re sorry for the worry.':
      'Se marcó la ausencia de Dani por error. Sentimos el susto.',
    'The coach can’t find Dani':
      'El entrenador no encuentra a Dani',
    'The coach checked at 17:48 and Dani is not at training. Call the academy now.':
      'El entrenador lo ha comprobado a las 17:48 y Dani no está en el entrenamiento. Llama ya a la academia.',
    '1 player missing':
      'Falta 1 jugador',
    'Dani Roca. Parent told at 17:45':
      'Dani Roca. Familia avisada a las 17:45',
    'Urgent alert':
      'Alerta urgente',
    'Dani Roca’s parent says Dani should be at training.':
      'La familia de Dani Roca dice que Dani tendría que estar en el entrenamiento.',
    'Open the alert':
      'Abrir la alerta',
    'Is Dani here?':
      '¿Está Dani aquí?',
    'Dani is here':
      'Dani está aquí',
    'Not here':
      'No está',
    'Everyone is here':
      'Están todos',
    'Dani marked present. Correction sent at once.':
      'Dani consta como presente. Corrección enviada al momento.',
    'Undo: Dani is here':
      'Deshacer: Dani está aquí',
    '16 present, 0 late, 0 absent':
      '16 presentes, 0 tarde, 0 ausentes',
    'Find Dani Roca':
      'Buscar a Dani Roca',
    'Parent expects Dani at training':
      'La familia cuenta con que Dani está en el entrenamiento',
    'Undo: not here':
      'Deshacer: no está',
    'The parent has just been told that Dani is absent. Press “Dani should be there”.':
      'La familia acaba de saber que Dani no está. Pulsa «Dani tendría que estar ahí».',
    'The alert has reached the coach. Open it on the coach’s phone.':
      'La alerta ha llegado al entrenador. Ábrela en su móvil.',
    'The parent can see that the alert was opened, and nothing more. Is Dani here?':
      'La familia ve que la alerta se ha abierto, y nada más. ¿Está Dani aquí?',
    'The parent knew straight away. Undo would reopen the alert.':
      'La familia lo ha sabido al momento. Deshacer volvería a abrir la alerta.',
    'Dani stays at the top of the coach’s list, and both people can call the academy.':
      'Dani sigue arriba en la lista del entrenador, y ambas partes pueden llamar a la academia.',
    'Dani, Under-12 Blue':
      'Dani, Sub-12 Azul',
    'Under-12 Blue, training 17:30':
      'Sub-12 Azul, entrenamiento 17:30',
    'Urgent: Dani should be here':
      'Urgente: Dani tendría que estar',
    'Dani Roca present. 0 absent.':
      'Dani Roca presente. 0 ausentes.',
    'Dani is still missing':
      'Dani sigue sin aparecer',
    'Undone: Dani is here':
      'Deshecho: Dani está aquí',
    'Undone: Dani not here':
      'Deshecho: Dani no está',
    'In the real app, this would call the academy. This demo calls nobody.':
      'En la app real, esto llamaría a la academia. Esta demo no llama a nadie.',
    'This demo calls nobody':
      'Esta demo no llama a nadie',
  };
  const t = (text) =>
    document.documentElement.lang === 'es' ? (spanish[text] ?? text) : text;
  const fill = (text) => `<div class="fill">${t(text)}</div>`;
  const $ = (id) => document.getElementById(id);
  const top_ = (a, b) => `<div class="top">${a}</div>${b}`;
  const btn = (to, text, cls = '') =>
    `<button type="button" data-to="${to}" class="${cls}">${text}</button>`;
  const icon = (d, cls = '', size = 26) =>
    `<svg class="${cls}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const I = {
    urgent: 'M12 4L2.5 20h19ZM12 10v4M12 17v.5',
    phone:
      'M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z',
    undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
    yes: 'M5 12.5l4.5 4.5L19 7.5',
    no: 'M6 6l12 12M18 6L6 18',
  };
  const card = (c, t, p, extra = '') =>
    `<div class="card ${c} rise"><h4 tabindex="-1">${t}</h4><p>${p}</p>${extra}</div>`;
  const call = (id) =>
    `<button type="button" data-call class="${id}">${t('Call the academy')}</button>`;
  const list = fill('15 present, 0 late, 1 absent');
  const P = {
    start:
      card(
        'g',
        t('Dani is marked absent'),
        t('The coach took the register and Dani was not there.')
      ) +
      fill('Sent automatically by Vallverd Academy, 17:45') + '<div class="act">' +
      btn('sent', t('Dani should be there'), 's') +
      '</div>',
    sent:
      card(
        'y',
        t('Coach and academy alerted'),
        t('Sent at 17:46. The coach has not opened it yet. You can call now.')
      ) +
      fill('If you think Dani is in danger, call the emergency services first.') + '<div class="act">' +
      call('s') +
      btn('start', t('Dani is safe, cancel alert')) +
      '</div>',
    opened:
      card(
        'y',
        t('The coach has opened your alert'),
        t('Opened at 17:47. You will see the answer here as soon as the coach replies.')
      ) +
      '<div class="fill"></div><div class="act">' +
      call('s') +
      '</div>',
    here:
      card(
        'g',
        t('The coach has found Dani'),
        t('Confirmed at 17:48. Dani is at training, and the register has been corrected.')
      ) +
      fill('Dani was marked absent by mistake. We’re sorry for the worry.'),
    missing:
      card(
        'y',
        t('The coach can’t find Dani'),
        t('The coach checked at 17:48 and Dani is not at training. Call the academy now.')
      ) +
      '<div class="fill"></div><div class="act">' +
      call('s') +
      '</div>',
  };
  const C = {
    start:
      card('y', t('1 player missing'), t('Dani Roca. Parent told at 17:45')) +
      list,
    sent:
      card(
        'k',
        t('Urgent alert'),
        t('Dani Roca’s parent says Dani should be at training.'),
        btn('opened', t('Open the alert'), 'a')
      ) + list,
    opened:
      card(
        'k',
        t('Is Dani here?'),
        t('Dani Roca’s parent says Dani should be at training.'),
        '<div style="display:grid;gap:10px;margin-top:16px">' +
          btn('here', t('Dani is here'), 'a') +
          btn('missing', t('Not here'), 'o') +
          '</div>'
      ) + list,
    here:
      card(
        'g',
        t('Everyone is here'),
        t('Dani marked present. Correction sent at once.'),
        btn('opened', t('Undo: Dani is here'), 'o')
      ) + fill('16 present, 0 late, 0 absent'),
    missing:
      card(
        'k',
        t('Find Dani Roca'),
        t('Parent expects Dani at training'),
        '<div style="display:grid;gap:10px;margin-top:16px">' +
          call('a') +
          btn('here', t('Dani is here'), 'o') +
          btn('opened', t('Undo: not here'), 'o') +
          '</div>'
      ) + list,
  };
  const N = {
    start:
      t('The parent has just been told that Dani is absent. Press “Dani should be there”.'),
    sent: t('The alert has reached the coach. Open it on the coach’s phone.'),
    opened:
      t('The parent can see that the alert was opened, and nothing more. Is Dani here?'),
    here: t('The parent knew straight away. Undo would reopen the alert.'),
    missing:
      t('Dani stays at the top of the coach’s list, and both people can call the academy.'),
  };
  const toast = (id, text, d, cls = '') => {
    $(id).querySelector('.toast')?.remove();
    $(id).insertAdjacentHTML(
      'beforeend',
      `<div class="toast ${cls}" aria-hidden="true">${icon(d)}<span>${text}</span></div>`
    );
  };
  const say = (text) => {
    $('now').innerHTML = `<span class="fade">${text}</span>`;
  };
  // Only a phone whose screen really changes is drawn again, so only that one moves.
  const drawn = {};
  const draw = (id, html) => {
    if (drawn[id] !== html) {
      drawn[id] = html;
      $(id).innerHTML = html;
    }
  };
  let step;
  const show = (s, from) => {
    const before = step;
    step = s;
    draw('parent-phone', top_(t('Dani, Under-12 Blue'), P[s]));
    draw('coach-phone', top_(t('Under-12 Blue, training 17:30'), C[s]));
    say(N[s]);
    if (!from) return;
    if (s === 'sent')
      toast('coach-phone', t('Urgent: Dani should be here'), I.urgent, 'u');
    if (s === 'here')
      toast('coach-phone', t('Dani Roca present. 0 absent.'), I.yes);
    if (s === 'missing')
      toast('coach-phone', t('Dani is still missing'), I.no);
    if (s === 'opened' && before !== 'sent')
      toast(
        'coach-phone',
        before === 'here'
          ? t('Undone: Dani is here')
          : t('Undone: Dani not here'),
        I.undo
      );
    $(from).querySelector('h4').focus({ preventScroll: true });
  };
  for (const id of ['parent-phone', 'coach-phone'])
    $(id).addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.to) show(b.dataset.to, id);
      else {
        say(
          t('In the real app, this would call the academy. This demo calls nobody.')
        );
        toast(id, t('This demo calls nobody'), I.phone);
      }
    });
  $('restart').addEventListener('click', () =>
    show('start', 'parent-phone')
  );
  show('start');

  // Each part of a section arrives the first time it is reached. Parts already on the screen stay as they are.
  if ('IntersectionObserver' in window) {
    const kickoff = document.querySelector('.kickoff');
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries)
          if (isIntersecting) {
            target.classList.remove('wait-in', 'wait-draw');
            seen.unobserve(target);
          }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    const below = (el) => el.getBoundingClientRect().top > innerHeight;
    for (const part of document.querySelectorAll('.band > .in > *'))
      if (below(part)) {
        part.classList.add('wait-in');
        seen.observe(part);
        requestAnimationFrame(() => part.classList.add('come-in'));
      }
    if (below(kickoff)) {
      kickoff.classList.add('wait-draw');
      seen.observe(kickoff);
    }
  }
}

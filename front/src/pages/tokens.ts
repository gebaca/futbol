import { tr } from '../lang';
import css from '../styles/tokens.css?raw';

// The guidance is here. The values are read from src/styles/tokens.css, so this page can't disagree with it.
const read = (block = '') => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]));
const base = read(css.match(/:root\s*{([^}]*)}/)?.[1]);
const outdoorOnly = read(css.match(/\[data-theme="outdoor"\]\s*{([^}]*)}/)?.[1]);

export function tokenValue(name: string, outdoor = false): string {
  const value = (outdoor ? outdoorOnly[name] : undefined) ?? base[name] ?? '';
  const other = value.match(/^var\(--([\w-]+)\)$/)?.[1];
  return other ? tokenValue(other, outdoor) : value;
}

export const spaces = Object.keys(base).filter((name) => name.startsWith('space-'));

export const sizes: { name: string; usage: string }[] = [
  { name: 'target-min', usage: tr('Smallest height of anything tappable.', 'Altura mínima de todo lo que se puede tocar.') },
  { name: 'target-action', usage: tr('Height of a main action.', 'Altura de una acción principal.') },
  { name: 'row-height', usage: tr('Smallest height of a player row.', 'Altura mínima de una fila de jugador.') },
  { name: 'bar-height', usage: tr('Smallest height of the connection bar.', 'Altura mínima de la barra de conexión.') },
  { name: 'radius-control', usage: tr('Corners of buttons and fields.', 'Esquinas de botones y campos.') },
  { name: 'border-control', usage: tr('Outline of buttons and fields.', 'Contorno de botones y campos.') },
  { name: 'border-sheet', usage: tr('Line above a correction panel.', 'Línea sobre un panel de corrección.') },
];

export const motions: { name: string; usage: string }[] = [
  { name: 'motion-press', usage: tr('Hover on the case study page. A press itself is instant.', 'Al pasar el ratón en el caso de estudio. La pulsación es instantánea.') },
  { name: 'motion-change', usage: tr('Text fades, shirt colours, and the way back from a press.', 'Fundidos de texto, colores de las camisetas y la vuelta tras una pulsación.') },
  { name: 'motion-enter', usage: tr('Panels, alerts, messages and toasts arriving, and changing page.', 'Entrada de paneles, alertas, mensajes y avisos, y cambio de página.') },
  { name: 'motion-ease', usage: tr('The curve for anything that moves.', 'La curva de todo lo que se mueve.') },
];

export const colours: { name: string; usage: string }[] = [
  { name: 'pitch-green', usage: tr('Identity green, the same in both themes. Use it for brand moments; use pitch-ground behind players.', 'Verde de identidad, igual en los dos temas. Úsalo en momentos de marca; detrás de los jugadores usa pitch-ground.') },
  { name: 'pitch-ground', usage: tr('Screen ground behind the player grid.', 'Fondo de la pantalla detrás de los jugadores.') },
  { name: 'pitch-stripe', usage: tr('Mown stripes on pitch-ground. Decoration only.', 'Franjas de césped sobre pitch-ground. Solo decoración.') },
  { name: 'pitch-line', usage: tr('Pitch markings on pitch-ground. Decoration only: never carries meaning.', 'Líneas del campo sobre pitch-ground. Solo decoración: nunca aportan significado.') },
  { name: 'pitch-ink', usage: tr('Text and shirt outlines on pitch-ground and pitch-stripe.', 'Texto y contorno de las camisetas sobre pitch-ground y pitch-stripe.') },
  { name: 'bar', usage: tr('Connection bar and the bottom action bar.', 'Barra de conexión y barra de acciones inferior.') },
  { name: 'on-bar', usage: tr('Text, icons and borders on bar.', 'Texto, iconos y bordes sobre bar.') },
  { name: 'surface', usage: tr('Screen header, correction panel, and the primary button.', 'Cabecera de pantalla, panel de corrección y botón principal.') },
  { name: 'surface-selected', usage: tr('The choice recorded now, inside a white panel.', 'La opción registrada ahora, dentro de un panel blanco.') },
  { name: 'ink', usage: tr('Text, icons and control borders on surface, surface-selected and face-ground.', 'Texto, iconos y bordes de controles sobre surface, surface-selected y face-ground.') },
  { name: 'attention', usage: tr('The missing players panel. Reserve it for things still waiting on the coach.', 'El panel de jugadores que faltan. Resérvalo para lo que aún espera al entrenador.') },
  { name: 'on-attention', usage: tr('Text and icons on attention. Also the fill of a button placed on it.', 'Texto e iconos sobre attention. También el relleno de un botón colocado encima.') },
  { name: 'present-fill', usage: tr('Present shirt.', 'Camiseta de presente.') },
  { name: 'present-ink', usage: tr('Number and tick on present-fill.', 'Número y marca de verificación sobre present-fill.') },
  { name: 'absent-fill', usage: tr('Absent shirt and badge. On the pitch it always has an absent-ink outline.', 'Camiseta y distintivo de ausente. En el campo siempre lleva contorno absent-ink.') },
  { name: 'absent-ink', usage: tr('Number, cross and outline on absent-fill.', 'Número, cruz y contorno sobre absent-fill.') },
  { name: 'late-fill', usage: tr('Late shirt and badge.', 'Camiseta y distintivo de tarde.') },
  { name: 'late-ink', usage: tr('Number, clock and outline on late-fill.', 'Número, reloj y contorno sobre late-fill.') },
  { name: 'justified-fill', usage: tr('Justified shirt and badge. Close to present-fill in lightness, so always with justified-stripe, the speech bubble and the word.', 'Camiseta y distintivo de falta justificada. Su claridad se parece a la de present-fill, así que siempre va con justified-stripe, el bocadillo y la palabra.') },
  { name: 'justified-stripe', usage: tr('Stripes on the shoulders and sleeves of a justified shirt. Never behind the number.', 'Rayas en los hombros y las mangas de una camiseta justificada. Nunca detrás del número.') },
  { name: 'justified-ink', usage: tr('Number, speech bubble and outline on justified-fill.', 'Número, bocadillo y contorno sobre justified-fill.') },
  { name: 'urgent', usage: tr('Ground of an urgent alert and the Find box. Only for a child who may be missing.', 'Fondo de una alerta urgente y del cuadro de búsqueda. Solo para un menor que puede haberse perdido.') },
  { name: 'on-urgent', usage: tr('Text and outlined buttons on urgent. The warning icon and main button use attention.', 'Texto y botones con contorno sobre urgent. El icono de aviso y el botón principal usan attention.') },
  { name: 'drawing-ground', usage: tr('Ground of an exercise drawing, and of the tile that replaces a missing one. The same in both themes.', 'Fondo de un dibujo de ejercicio, y de la ficha que sustituye a uno que falta. Igual en los dos temas.') },
  { name: 'drawing-line', usage: tr('Pitch markings inside an exercise drawing. Decoration only.', 'Líneas del campo dentro de un dibujo de ejercicio. Solo decoración.') },
  { name: 'drawing-white', usage: tr('White players, cones, arrows and text on drawing-ground.', 'Jugadores blancos, conos, flechas y texto sobre drawing-ground.') },
  { name: 'drawing-black', usage: tr('Black players on drawing-ground, always with a drawing-white outline.', 'Jugadores negros sobre drawing-ground, siempre con contorno drawing-white.') },
  { name: 'face-ground', usage: tr('Circle behind a player photo or initials.', 'Círculo detrás de la foto o las iniciales de un jugador.') },
  { name: 'focus', usage: tr('Focus ring, always drawn with a white ring inside it so it shows on every ground.', 'Anillo de foco, siempre con un anillo blanco por dentro para que se vea sobre cualquier fondo.') },
];

export const textStyles: { name: string; usage: string; sample: string }[] = [
  { name: 'type-panel-title', usage: tr('The result at the top of a panel.', 'El resultado, en la parte superior de un panel.'), sample: tr('2 players missing', 'Faltan 2 jugadores') },
  { name: 'type-screen-title', usage: tr('Team or screen name in the header.', 'Nombre del equipo o la pantalla, en la cabecera.'), sample: tr('Under-12 Blue', 'Sub-12 Azul') },
  { name: 'type-sheet-title', usage: tr('Who or what is being corrected.', 'Quién o qué se está corrigiendo.'), sample: tr('Dani Roca, number 4', 'Dani Roca, número 4') },
  { name: 'type-row-title', usage: tr('Full name in a list row.', 'Nombre completo en una fila de lista.'), sample: 'Iker Navarro' },
  { name: 'type-choice', usage: tr('The word on a choice.', 'La palabra de una opción.'), sample: tr('Present', 'Presente') },
  { name: 'type-message-title', usage: tr('What happened, at the top of a parent message.', 'Qué ha pasado, en la parte superior de un mensaje a la familia.'), sample: tr('Dani has arrived', 'Dani ha llegado') },
  { name: 'type-message-text', usage: tr('The one or two sentences a parent must read.', 'Las una o dos frases que la familia debe leer.'), sample: tr("You don't need to do anything.", 'No hace falta que hagas nada.') },
  { name: 'type-prompt', usage: tr('The one instruction above the players.', 'La única instrucción encima de los jugadores.'), sample: tr("Tap anyone who isn't here", 'Toca a quien no esté') },
  { name: 'type-action', usage: tr('The main action, 60px high.', 'La acción principal, de 60 px de alto.'), sample: tr('Mark the other 14 present', 'Marcar presentes a los otros 14') },
  { name: 'type-control', usage: tr('Every other button.', 'Todos los demás botones.'), sample: tr('Arrived', 'Ha llegado') },
  { name: 'type-player', usage: tr('Name under a shirt.', 'Nombre bajo una camiseta.'), sample: 'Adrián' },
  { name: 'type-player-compact', usage: tr('Name under a shirt when a panel is open or the squad is over 16.', 'Nombre bajo una camiseta con un panel abierto o más de 16 jugadores.'), sample: 'Emma F.' },
  { name: 'type-player-long', usage: tr('Any name with a word longer than 7 letters.', 'Cualquier nombre con una palabra de más de 7 letras.'), sample: 'Maximiliano' },
  { name: 'type-body', usage: tr('Session details and longer text.', 'Datos de la sesión y textos más largos.'), sample: tr('Training 17:30', 'Entrenamiento 17:30') },
  { name: 'type-summary', usage: tr('Totals under a panel title.', 'Totales bajo el título de un panel.'), sample: tr('14 present, 0 late, 2 absent', '14 presentes, 0 tarde, 2 ausentes') },
  { name: 'type-detail', usage: tr('What happened, in one line. Also the connection bar.', 'Qué ha pasado, en una línea. También la barra de conexión.'), sample: tr('Parent told at 17:45', 'Familia avisada a las 17:45') },
  { name: 'type-note', usage: tr('What Undo will undo. The smallest size allowed.', 'Lo que va a deshacer Deshacer. El tamaño mínimo permitido.'), sample: tr('Dani absent', 'Dani ausente') },
];

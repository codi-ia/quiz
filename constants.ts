import { QuizQuestion } from './types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'A principios de 2024, ¿cuál fue el principal problema que obligó al equipo a hacer Home Office inesperadamente?',
    options: [
      'Una invasión de mosquitos.',
      'Un corte de luz programado.',
      'Problemas constantes con el servicio de internet.',
      'Una remodelación sorpresa.'
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: 'Según el análisis del chat, ¿quién es la persona que más mensajes ha enviado?',
    options: ['Diego', 'Sandy', 'Belu', 'Eze'],
    correctAnswer: 2
  },
  {
    id: 3,
    question: 'Unificando stickers, imágenes y videos, ¿quién es la reina indiscutible de este formato?',
    options: ['Belu', 'Sandy', 'Debi', 'Vani'],
    correctAnswer: 0
  },
  {
    id: 4,
    question: '¿Cuál es el emoji más utilizado en el chat de Codis?',
    options: ['👍', '🙏', '❤️', '🚀'],
    correctAnswer: 2
  },
  {
    id: 5,
    question: 'Entre los miembros que estuvieron activos durante todo el período, ¿quién se destaca por ser la persona de menos palabras (menor cantidad de mensajes)?',
    options: ['Valentin', 'Javi', 'Aline', 'Mica'],
    correctAnswer: 0
  },
  {
    id: 6,
    question: '¿Quién tiende a escribir los mensajes más largos en promedio, a menudo por tratarse de anuncios o explicaciones detalladas?',
    options: ['Belu', 'Diego', 'Sofi Donzelli', 'Sandy'],
    correctAnswer: 1
  },
  {
    id: 7,
    question: 'Según el chat, ¿quién es la persona que más emojis diferentes y en mayor cantidad utiliza en sus mensajes?',
    options: ['Yami', 'Facu', 'Debi', 'Sandy'],
    correctAnswer: 3
  },
  {
    id: 8,
    question: '¿Qué apodo le pusieron a un usuario de TikTok que criticó una campaña y terminó convirtiéndose en un chiste interno?',
    options: ['Pocho Lavezzi', 'El Crítico Creativo', 'Shony Gomez', 'Fahrenheit'],
    correctAnswer: 2
  },
  {
    id: 9,
    question: '¿Qué evento especial se declaró el 2 de febrero de 2024, cambiando temporalmente el nombre del grupo?',
    options: ['Rainy Day Off', 'Sunny Day Off', 'Workshop Day', 'After Office'],
    correctAnswer: 1
  },
  {
    id: 10,
    question: '¿Quiénes fueron los dos "soldados caídos" que confirmaron tener COVID+ en febrero de 2024, llevando a una semana de Home Office preventivo?',
    options: ['Diego y Eze', 'Belu y Debi', 'Meli G. y Facu', 'Sandy y Romi'],
    correctAnswer: 2
  },
    {
    id: 11,
    question: '¿Qué palabra descubrió Belu en marzo de 2024 y no paraba de usar, generando bromas en el chat?',
    options: ['Efímero', 'Inefable', 'Perenne', 'Resiliencia'],
    correctAnswer: 2
  },
  {
    id: 12,
    question: '¿Qué mascota no oficial de la oficina, una gata gris atigrada, fue apodada "Elizabeth" y generaba preocupación cuando se quedaba adentro?',
    options: ['La gata de Silvia.', 'La gata que responde a "mishi" y marca territorio en los sillones.', 'La mascota de un cliente.', 'Una gata que adoptaron en el equipo.'],
    correctAnswer: 0
  },
  {
    id: 13,
    question: '¿Qué comida se volvió un clásico pedido a Malika, especialmente en los días de frío?',
    options: ['Pan de carne.', 'Bondiola braseada.', 'Guiso de lentejas.', 'Milanesas de berenjena.'],
    correctAnswer: 2
  },
  {
    id: 14,
    question: '¿Qué se organizó para la Copa América 2024, donde Fak se consagró ganador al final?',
    options: ['Ver los partidos en la oficina.', 'Un PRODE online con "importantes premios".', 'Una apuesta sobre el máximo goleador.', 'Un torneo de penales en el jardín.'],
    correctAnswer: 1
  },
  {
    id: 15,
    question: '¿Cuál fue el veredicto del equipo sobre las nuevas barritas de cereal compradas en mayo de 2024?',
    options: ['La mayoría votó que "remiten al corcho del vino".', 'Fueron un éxito rotundo.', 'Nadie las probó.', 'Eran demasiado dulces.'],
    correctAnswer: 0
  },
  {
    id: 16,
    question: '¿Cuál fue el dress code para la fiesta de fin de año 2024, titulada "Codi\'s Golden Finale"?',
    options: ['Tropical y playero.', 'Gala y glamour para la alfombra roja.', 'Disfraces de los 80.', 'Blanco y negro.'],
    correctAnswer: 1
  },
  {
    id: 17,
    question: '¿Qué proyecto se presentó con orgullo en Behance a principios de 2025?',
    options: ['La nueva identidad de Codi.', 'El rediseño de la web de un cliente.', 'El caso de "Pandora - From Thailand With Love".', 'Un manual de marca para MPH.'],
    correctAnswer: 2
  },
  {
    id: 18,
    question: '¿Qué particularidad tenía la nueva oficina presentada en febrero de 2025 que generó más emoción y bromas?',
    options: ['Una cancha de pádel.', 'Un cine privado.', 'Una pileta en el jardín.', 'Un estudio de grabación.'],
    correctAnswer: 2
  },
  {
    id: 19,
    question: '¿Qué herramienta de IA se implementó en las cuentas de Google de Codi en marzo de 2025?',
    options: ['ChatGPT-4', 'Copilot', 'Gemini', 'Midjourney'],
    correctAnswer: 2
  },
  {
    id: 20,
    question: '¿Cómo describió Aylu la espectacular caída de Romi por las escaleras?',
    options: ['Se deslizó “con estilo”', 'Rodó escalera abajo “sin control”', 'Hizo "rotación y traslación"', 'Cayó como una “bolsa de papas”'],
    correctAnswer: 2
  }
];

export const OPTION_COLORS = [
    { bg: 'bg-red-500', hover: 'hover:bg-red-600', text: 'text-white' },
    { bg: 'bg-blue-500', hover: 'hover:bg-blue-600', text: 'text-white' },
    { bg: 'bg-yellow-500', hover: 'hover:bg-yellow-600', text: 'text-white' },
    { bg: 'bg-green-500', hover: 'hover:bg-green-600', text: 'text-white' },
];

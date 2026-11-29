import type { L } from './content'

/** The lyceum's two study tracks and their entrance exams. */
export const tracks: { icon: 'engineering' | 'economics'; name: L; description: L; exams: L[] }[] = [
  {
    icon: 'engineering',
    name: { uz: 'Muhandislik', ru: 'Инженерия', en: 'Engineering' },
    description: {
      uz: 'Matematika va fizikani chuqur oʻrganish, informatika va loyiha ishlari. Turin politexnika universitetining muhandislik yoʻnalishlariga tayyorlaydi.',
      ru: 'Углублённое изучение математики и физики, информатика и проектная работа. Готовит к инженерным направлениям Туринского политехнического университета.',
      en: 'In-depth mathematics and physics, computer science and project work. Prepares students for the engineering degrees of Turin Polytechnic University.',
    },
    exams: [
      { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' },
      { uz: 'Fizika', ru: 'Физика', en: 'Physics' },
      { uz: 'IQ test', ru: 'IQ-тест', en: 'IQ test' },
    ],
  },
  {
    icon: 'economics',
    name: { uz: 'Iqtisodiyot', ru: 'Экономика', en: 'Economics' },
    description: {
      uz: 'Matematika, ingliz tili va iqtisodiyot asoslari. Iqtisodiyot va menejment yoʻnalishlarida oʻqishni davom ettirish uchun mustahkam poydevor.',
      ru: 'Математика, английский язык и основы экономики. Прочная база для дальнейшего обучения экономике и менеджменту.',
      en: 'Mathematics, English and the fundamentals of economics. A strong foundation for further study in economics and management.',
    },
    exams: [
      { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' },
      { uz: 'Ingliz tili', ru: 'Английский язык', en: 'English' },
      { uz: 'IQ test', ru: 'IQ-тест', en: 'IQ test' },
    ],
  },
]

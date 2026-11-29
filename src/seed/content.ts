/**
 * Demo content for the first launch. Everything here can be edited or deleted in /admin.
 * Localized values are given as { uz, ru, en }.
 */
import type { Locale } from '@/i18n/locales'

export type L<T = string> = Record<Locale, T>

export const settings = {
  address: {
    uz: 'Toshkent sh., Ziyo koʻchasi, 2A',
    ru: 'г. Ташкент, улица Зиё, 2А',
    en: '2A Ziyo Street, Tashkent',
  } satisfies L,
  plusCode: '962F+JM3 Tashkent',
  mapQuery: '962F+JM3 Tashkent',
  phone: '+998 71 246 23 31',
  email: 'alttpu.edu@gmail.com',
  workingHours: {
    uz: 'Dushanba–shanba, 8:30–17:00',
    ru: 'Понедельник–суббота, 8:30–17:00',
    en: 'Monday–Saturday, 8:30–17:00',
  } satisfies L,
  admissionUrl: 'https://my.maktab.uz',
  admissionNote: {
    uz: 'Litseyga arizalar davlat portali orqali onlayn topshiriladi. Qabul muddatlari va talablar haqida qabul komissiyasidan maʼlumot oling.',
    ru: 'Заявки в лицей подаются онлайн через государственный портал. Сроки и требования уточняйте в приёмной комиссии.',
    en: 'Applications to the lyceum are submitted online through the state portal. Ask the admissions office about dates and requirements.',
  } satisfies L,
}

export const home = {
  hero: {
    title: {
      uz: 'Boʻlajak muhandislar yoʻli shu yerdan boshlanadi',
      ru: 'Здесь начинается путь будущих инженеров',
      en: 'Where future engineers begin their journey',
    } satisfies L,
    subtitle: {
      uz: 'Turin politexnika universiteti kampusida matematika, fizika va informatikani chuqur oʻrganish hamda universitetga ishonchli tayyorgarlik.',
      ru: 'Углублённое изучение математики, физики и информатики на кампусе Туринского политехнического университета и надёжная подготовка к поступлению.',
      en: 'In-depth mathematics, physics and computer science on the campus of Turin Polytechnic University, and solid preparation for university.',
    } satisfies L,
  },
  stats: [
    { value: '2010', label: { uz: 'Tashkil etilgan yil', ru: 'Год основания', en: 'Founded' } },
    { value: '2', label: { uz: 'Yillik taʼlim dasturi', ru: 'Года обучения', en: 'Year programme' } },
    { value: '600+', label: { uz: 'Oʻquvchilar', ru: 'Учащихся', en: 'Students' } },
    { value: '50+', label: { uz: 'Oʻqituvchilar', ru: 'Преподавателей', en: 'Teachers' } },
  ],
  highlights: [
    {
      title: { uz: 'Universitet kampusi', ru: 'Кампус университета', en: 'University campus' },
      text: {
        uz: 'Oʻquvchilar TTPU kampusida oʻqiydi va birinchi kundanoq universitet hayotini his qiladi.',
        ru: 'Учащиеся занимаются на кампусе ТТПУ и с первого дня чувствуют университетскую среду.',
        en: 'Students study on the TTPU campus and experience university life from day one.',
      },
    },
    {
      title: { uz: 'Aniq fanlarga urgʻu', ru: 'Акцент на точные науки', en: 'Focus on exact sciences' },
      text: {
        uz: 'Matematika, fizika va informatika boʻyicha chuqurlashtirilgan dastur muhandislik yoʻnalishlariga tayyorlaydi.',
        ru: 'Углублённая программа по математике, физике и информатике готовит к инженерным направлениям.',
        en: 'An advanced programme in mathematics, physics and computer science prepares students for engineering degrees.',
      },
    },
    {
      title: { uz: 'Tajribali ustozlar', ru: 'Опытные преподаватели', en: 'Experienced teachers' },
      text: {
        uz: 'Litsey oʻqituvchilari va universitet professor-oʻqituvchilari birgalikda dars beradi.',
        ru: 'Занятия ведут преподаватели лицея вместе с профессорско-преподавательским составом университета.',
        en: 'Lyceum teachers work together with university faculty.',
      },
    },
    {
      title: { uz: 'Loyihalar va olimpiadalar', ru: 'Проекты и олимпиады', en: 'Projects and olympiads' },
      text: {
        uz: 'Robototexnika, dasturlash va tadqiqot loyihalari, shahar va respublika olimpiadalarida ishtirok.',
        ru: 'Проекты по робототехнике, программированию и исследованиям, участие в городских и республиканских олимпиадах.',
        en: 'Robotics, programming and research projects, and city and national olympiads.',
      },
    },
    {
      title: { uz: 'Volontyorlik tarmogʻi', ru: 'Волонтёрская сеть', en: 'Volunteering network' },
      text: {
        uz: 'Oʻquvchilar bir-biriga yordam beradi va universitetga kirishda foydali boʻlgan sertifikatlarni oladi.',
        ru: 'Учащиеся помогают друг другу и получают сертификаты, полезные при поступлении.',
        en: 'Students help each other and earn certificates that support their university applications.',
      },
    },
    {
      title: { uz: 'Ingliz tili', ru: 'Английский язык', en: 'English language' },
      text: {
        uz: 'Kuchaytirilgan ingliz tili va IELTS ga tayyorgarlik xorijiy universitetlarga yoʻl ochadi.',
        ru: 'Усиленный английский и подготовка к IELTS открывают путь в зарубежные университеты.',
        en: 'Intensive English and IELTS preparation open the way to universities abroad.',
      },
    },
  ],
}

export const about = {
  intro: {
    uz: 'Toshkent shahridagi Turin politexnika universiteti akademik litseyi 2010-yildan beri iqtidorli yoshlarni muhandislik va texnika sohalariga tayyorlab kelmoqda.',
    ru: 'Академический лицей Туринского политехнического университета в Ташкенте с 2010 года готовит одарённую молодёжь к инженерным и техническим специальностям.',
    en: 'Since 2010 the Academic Lyceum of Turin Polytechnic University in Tashkent has prepared talented young people for engineering and technical careers.',
  } satisfies L,
  content: {
    uz: [
      'Litsey Turin politexnika universiteti tarkibida faoliyat yuritadi. Oʻquvchilar 10–11-sinflarda davlat taʼlim standartlari asosida tahsil oladi va aniq fanlarni chuqur oʻrganadi.',
      'Darslar zamonaviy sinfxonalar va universitet laboratoriyalarida oʻtkaziladi. Oʻquvchilar loyiha ishlari, olimpiadalar va toʻgaraklarda faol ishtirok etadi.',
      'Bitiruvchilarimiz Oʻzbekiston va xorijdagi yetakchi texnika oliygohlarida oʻqishni davom ettiradi.',
    ],
    ru: [
      'Лицей работает в составе Туринского политехнического университета. Учащиеся 10–11 классов обучаются по государственным образовательным стандартам с углублённым изучением точных наук.',
      'Занятия проходят в современных классах и лабораториях университета. Лицеисты активно участвуют в проектной работе, олимпиадах и кружках.',
      'Наши выпускники продолжают обучение в ведущих технических вузах Узбекистана и за рубежом.',
    ],
    en: [
      'The lyceum is part of Turin Polytechnic University in Tashkent. Students in grades 10–11 follow the state curriculum with in-depth study of the exact sciences.',
      'Classes take place in modern classrooms and university laboratories. Students take an active part in project work, olympiads and clubs.',
      'Our graduates continue their studies at leading technical universities in Uzbekistan and abroad.',
    ],
  } satisfies L<string[]>,
  values: [
    {
      title: { uz: 'Bilim', ru: 'Знания', en: 'Knowledge' },
      text: {
        uz: 'Mustahkam fundamental bilim muhandislikning asosi.',
        ru: 'Прочные фундаментальные знания — основа инженерного дела.',
        en: 'Strong fundamentals are the basis of engineering.',
      },
    },
    {
      title: { uz: 'Amaliyot', ru: 'Практика', en: 'Practice' },
      text: {
        uz: 'Oʻrganganlarimizni real loyihalarda qoʻllaymiz.',
        ru: 'Мы применяем знания в реальных проектах.',
        en: 'We apply what we learn in real projects.',
      },
    },
    {
      title: { uz: 'Hamjamiyat', ru: 'Сообщество', en: 'Community' },
      text: {
        uz: 'Bir-birimizga yordam beramiz va jamiyatga hissa qoʻshamiz.',
        ru: 'Помогаем друг другу и вносим вклад в общество.',
        en: 'We help each other and give back to the community.',
      },
    },
  ],
  timeline: [
    {
      year: '2010',
      text: {
        uz: 'Turin politexnika universiteti qoshida akademik litsey tashkil etildi.',
        ru: 'При Туринском политехническом университете основан академический лицей.',
        en: 'The academic lyceum is founded at Turin Polytechnic University.',
      },
    },
    {
      year: '2026',
      text: {
        uz: 'Oʻquvchilar volontyorlik tarmogʻi ishga tushirildi.',
        ru: 'Запущена Студенческая волонтёрская сеть.',
        en: 'The Student Volunteering Network is launched.',
      },
    },
  ],
}

type ProjectSeed = {
  slug: string
  category: 'robotics' | 'software' | 'engineering' | 'science' | 'research' | 'social'
  year: number
  featured?: boolean
  title: L
  summary: L
  body: L<string[]>
  award?: L
  students: { name: string; grade: string }[]
  mentor?: string
}

export const projects: ProjectSeed[] = [
  {
    slug: 'autonomous-delivery-rover',
    category: 'robotics',
    year: 2026,
    featured: true,
    title: { uz: 'Avtonom yetkazib beruvchi rover', ru: 'Автономный ровер-доставщик', en: 'Autonomous delivery rover' },
    summary: {
      uz: 'Ultratovush datchiklari yordamida xonani xaritalaydigan va manzilgacha eng qisqa yoʻlni topadigan toʻrt gʻildirakli rover.',
      ru: 'Четырёхколёсный ровер, который строит карту комнаты с помощью ультразвуковых датчиков и находит кратчайший путь к цели.',
      en: 'A four-wheel rover that maps a room with ultrasonic sensors and finds the shortest route to its target.',
    },
    body: {
      uz: ['Jamoa roverni universitet robototexnika laboratoriyasida yigʻdi.', 'Rover Arduino asosida ishlaydi va A* algoritmi bilan yoʻl topadi.'],
      ru: ['Команда собрала ровер в лаборатории робототехники университета.', 'Ровер работает на Arduino и прокладывает маршрут с помощью алгоритма A*.'],
      en: ['The team built the rover in the university robotics lab.', 'It runs on Arduino and plans its route with the A* algorithm.'],
    },
    award: { uz: 'Shahar robototexnika tanlovi, 1-oʻrin', ru: '1 место, городской конкурс по робототехнике', en: '1st place, city robotics contest' },
    students: [
      { name: 'Student 1', grade: '11-A' },
      { name: 'Student 2', grade: '11-A' },
      { name: 'Student 3', grade: '11-B' },
    ],
    mentor: 'Supervisor name',
  },
  {
    slug: 'lyceum-timetable-bot',
    category: 'software',
    year: 2026,
    featured: true,
    title: { uz: 'Dars jadvali Telegram-boti', ru: 'Telegram-бот расписания', en: 'Timetable Telegram bot' },
    summary: {
      uz: 'Har bir oʻquvchiga kunlik dars jadvali, xona oʻzgarishlari va uy vazifalarini yuboradigan bot.',
      ru: 'Бот, который присылает каждому учащемуся расписание, изменения аудиторий и напоминания о домашних заданиях.',
      en: 'A bot that sends each student their daily timetable, room changes and homework reminders.',
    },
    body: {
      uz: ['Bot Python va aiogram kutubxonasida yozilgan.', 'Hozir uni 300 dan ortiq oʻquvchi ishlatadi.'],
      ru: ['Бот написан на Python с библиотекой aiogram.', 'Сейчас им пользуются более 300 учащихся.'],
      en: ['The bot is written in Python with the aiogram library.', 'More than 300 students use it today.'],
    },
    students: [
      { name: 'Student 4', grade: '10-B' },
      { name: 'Student 5', grade: '10-B' },
    ],
  },
  {
    slug: 'tashkent-canal-water-quality',
    category: 'science',
    year: 2025,
    featured: true,
    title: { uz: 'Toshkent kanallarida suv sifati', ru: 'Качество воды в каналах Ташкента', en: 'Water quality in Tashkent canals' },
    summary: {
      uz: 'Oʻquvchilar uch oy davomida beshta kanaldan namunalar olib, pH, qattiqlik va nitratlarni oʻlchadi.',
      ru: 'В течение трёх месяцев учащиеся брали пробы из пяти каналов и измеряли pH, жёсткость и нитраты.',
      en: 'Over three months students sampled five canals and measured pH, hardness and nitrates.',
    },
    body: {
      uz: ['Tadqiqot kimyo laboratoriyasida oʻtkazildi.'],
      ru: ['Исследование проводилось в химической лаборатории.'],
      en: ['The study was carried out in the chemistry lab.'],
    },
    students: [
      { name: 'Student 6', grade: '11-C' },
      { name: 'Student 7', grade: '11-C' },
    ],
  },
  {
    slug: 'solar-charging-bench',
    category: 'engineering',
    year: 2025,
    title: { uz: 'Quyosh energiyali zaryadlash oʻrindigʻi', ru: 'Скамейка с солнечной зарядкой', en: 'Solar-powered charging bench' },
    summary: {
      uz: '40 Vt quyosh paneli, akkumulyator va USB portlariga ega kampus oʻrindigʻi prototipi.',
      ru: 'Прототип скамейки для кампуса с солнечной панелью 40 Вт, аккумулятором и USB-портами.',
      en: 'A campus bench prototype with a 40 W solar panel, battery storage and USB ports.',
    },
    body: { uz: ['Loyiha CAD dasturida loyihalashtirildi.'], ru: ['Проект разработан в CAD.'], en: ['The project was designed in CAD.'] },
    students: [{ name: 'Student 8', grade: '11-A' }],
  },
]

export const news = [
  {
    slug: 'volunteering-network-launch',
    category: 'announcement' as const,
    daysAgo: 2,
    title: {
      uz: 'Oʻquvchilar volontyorlik tarmogʻi ishga tushdi',
      ru: 'Запущена Студенческая волонтёрская сеть',
      en: 'The Student Volunteering Network is launched',
    },
    excerpt: {
      uz: 'Endi oʻquvchilar volontyorlik faoliyati uchun sertifikat olishi va uni saytga yuklashi mumkin.',
      ru: 'Теперь учащиеся могут получать сертификаты за волонтёрскую деятельность и загружать их на сайт.',
      en: 'Students can now earn certificates for volunteering and upload them to the website.',
    },
    body: {
      uz: ['Tarmoq doirasida oʻquvchilar bir-biriga repetitorlik qiladi, tadbirlar tashkil etadi va ijtimoiy loyihalarda ishtirok etadi.'],
      ru: ['В рамках сети учащиеся занимаются репетиторством, организуют мероприятия и участвуют в социальных проектах.'],
      en: ['Within the network students tutor each other, organise events and take part in social projects.'],
    },
  },
  {
    slug: 'math-olympiad-medals',
    category: 'achievement' as const,
    daysAgo: 18,
    title: {
      uz: 'Oʻquvchilarimiz matematika olimpiadasida medallarni qoʻlga kiritdi',
      ru: 'Наши учащиеся завоевали медали на олимпиаде по математике',
      en: 'Our students win medals at the mathematics olympiad',
    },
    excerpt: {
      uz: 'Jamoa respublika bosqichidan oltin va ikki kumush medal bilan qaytdi.',
      ru: 'Команда вернулась с республиканского этапа с золотой и двумя серебряными медалями.',
      en: 'The team returned from the national stage with one gold and two silver medals.',
    },
    body: {
      uz: ['Gʻoliblarni tabriklaymiz va ustozlariga minnatdorchilik bildiramiz.'],
      ru: ['Поздравляем победителей и благодарим их преподавателей.'],
      en: ['Congratulations to the winners and thanks to their teachers.'],
    },
  },
  {
    slug: 'open-day',
    category: 'event' as const,
    daysAgo: 40,
    title: { uz: 'Ochiq eshiklar kuni', ru: 'День открытых дверей', en: 'Open day' },
    excerpt: {
      uz: 'Boʻlajak oʻquvchilar va ota-onalar sinfxonalar va laboratoriyalar bilan tanishdi.',
      ru: 'Будущие учащиеся и родители познакомились с классами и лабораториями.',
      en: 'Future students and parents toured classrooms and laboratories.',
    },
    body: {
      uz: ['Tashrif buyuruvchilar oʻqituvchilar va qabul komissiyasi bilan uchrashdi.'],
      ru: ['Гости встретились с преподавателями и приёмной комиссией.'],
      en: ['Visitors met teachers and the admissions team.'],
    },
  },
]

export const opportunities = [
  {
    slug: 'peer-math-tutoring',
    availability: 'open' as const,
    hours: 20,
    startInDays: 7,
    endInDays: 90,
    contact: 'Volunteering coordinator',
    title: { uz: 'Matematika boʻyicha repetitorlik', ru: 'Репетиторство по математике', en: 'Peer maths tutoring' },
    description: {
      uz: '11-sinf oʻquvchilari 10-sinf oʻquvchilariga haftada ikki marta matematikadan yordam beradi.',
      ru: 'Учащиеся 11 классов дважды в неделю помогают десятиклассникам с математикой.',
      en: 'Grade 11 students help grade 10 students with maths twice a week.',
    },
    organizer: { uz: 'Matematika kafedrasi', ru: 'Кафедра математики', en: 'Mathematics department' },
    location: { uz: 'Litsey kutubxonasi', ru: 'Библиотека лицея', en: 'Lyceum library' },
  },
  {
    slug: 'campus-clean-up',
    availability: 'open' as const,
    hours: 6,
    startInDays: 14,
    endInDays: 14,
    contact: 'Volunteering coordinator',
    title: { uz: 'Kampusni obodonlashtirish kuni', ru: 'День благоустройства кампуса', en: 'Campus green day' },
    description: {
      uz: 'Daraxt ekish va kampus hududini tozalash boʻyicha ekologik aksiya.',
      ru: 'Экологическая акция: посадка деревьев и уборка территории кампуса.',
      en: 'An environmental event: planting trees and cleaning up the campus.',
    },
    organizer: { uz: 'Oʻquvchilar kengashi', ru: 'Совет учащихся', en: 'Student council' },
    location: { uz: 'TTPU kampusi', ru: 'Кампус ТТПУ', en: 'TTPU campus' },
  },
]

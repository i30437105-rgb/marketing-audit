'use client';

import React, { useState, useEffect } from 'react';

// ============================================
// БАЗА ДАННЫХ ВОПРОСОВ (Method Dobrusin)
// ============================================
const questionsDatabase = [
  // СТРАТЕГИЧЕСКИЙ МАРКЕТИНГ - Уровень 0 (Фундамент)
  {
    id: "strat_0_interview",
    section: "Стратегия",
    level: 0,
    title: "Интервью с клиентами",
    question: "За последние 4 месяца вы или команда проводили интервью с клиентами (речь о звонках и встречах), чтобы узнать их проблемы, желания, возражения и получить обратную связь по продукту?",
    yes_rec: "Если блок в зеленой зоне, тогда вы знаете, что нужно клиенту, как он принимает решения, по каким критериям выбирает продукт, чего боится. Ваши решения строятся на фактах, а не догадках. Заранее отсекаете мертвые гипотезы. Реклама и контент бьют в цель. У вас есть база смыслов для рекламы, контента, скриптов продаж.",
    no_rec: "Если этот блок в красной зоне, вы не знаете, что влияет на решение клиента, какие у него критерии выбора и страхи. Продукт не попадает в желания клиентов. Даже в супер-продукте клиенты не видят ценности. Без живых интервью почти невозможно построить сильный оффер и предсказуемые продажи."
  },
  {
    id: "strat_0_portrait",
    section: "Стратегия",
    level: 0,
    title: "Портрет целевого клиента",
    question: "Представьте, что подрядчик по рекламе запросил у вас описание вашего идеального клиента: кто он, чем занимается, какие задачи/боли решает, как принимает решение о покупке, в каких обстоятельствах находится. Это описание у вас готово и вы можете его быстро скопировать и отправить?",
    yes_rec: "Если блок в зеленой зоне, значит у вас есть чётко описанный портрет идеального клиента. Вы понимаете, кто он, чем занимается, какие задачи и боли решает, как принимает решение о покупке. Ваши офферы точные, а реклама эффективная - это позволяет зарабатывать больше.",
    no_rec: "Если этот блок в красной зоне, значит у вас нет описанного портрета целевого клиента. Значит реклама делается «вслепую», офферы не попадают в потребности, а продажи непредсказуемые. Без описания портрета ЦА сложно выстроить системный маркетинг и устойчивый поток заявок. ЦА не узнает себя в рекламе и не оставляет заявки."
  },
  {
    id: "strat_0_jtbd",
    section: "Стратегия",
    level: 0,
    title: "JTBD",
    question: "Вы применяете (применяли) методологию JTBD для разработки или усиления ваших продуктов или услуг?",
    yes_rec: "Если блок в зеленой зоне, значит вы используете методологию JTBD для усиления продуктов и услуг. Вы знаете, какие реальные задачи клиенты решают, и строите продукт под эти задачи. Ваш продукт ценен для клиента, это увеличивает продажи.",
    no_rec: "Если этот блок в красной зоне, значит у вас нет описанного портрета целевого клиента. Значит реклама делается «вслепую», офферы не попадают в потребности, а продажи непредсказуемые. Без описания портрета ЦА сложно выстроить системный маркетинг и устойчивый поток заявок. ЦА не узнает себя в рекламе и не оставляет заявки."
  },
  {
    id: "strat_0_segmentation",
    section: "Стратегия",
    level: 0,
    title: "Сегментация",
    question: "Все ваши клиенты разбиты на сегменты (1-3 сегмента) и для каждого у вас свои офферы, реклама, акции и предложения?",
    yes_rec: "Если блок в зеленой зоне, значит клиенты у вас разбиты на сегменты (1–3 ключевых), для каждого разработаны свои офферы, реклама, акции и предложения. Это позволяет точно попадать в разные группы клиентов, увеличивать конверсию и масштабировать продажи.",
    no_rec: "Если этот блок в красной зоне, значит сегментация клиентов отсутствует. Вы всем предлагается одно и то же, реклама получается размытой, офферы не попадают в потребности. В итоге снижается эффективность вложений в маркетинг. Клиентская база становиться мертвой, а попытки ее оживить рассылками и звонками, лишь раздражают клиентов."
  },
  {
    id: "strat_0_cjm",
    section: "Стратегия",
    level: 0,
    title: "Карта пути клиента",
    question: "У вас есть дорожная карта пути вашего клиента (от появления потребности до покупки), в которой описан каждый этап этого пути, и есть список точек контакта с потенциальным клиентом?",
    yes_rec: "Если блок в зеленой зоне, значит у вас есть карта пути клиента: от появления потребности до покупки. Вы понимаете все этапы и точки контакта, влияете на поведение человека на каждом шаге. Это позволяет правильно выбирать рекламные каналы и выстраивать предсказуемую воронку продаж с высокой конверсией на этапах.",
    no_rec: "Если этот блок в красной зоне, значит у вас нет карты пути клиента. Поэтому клиенты теряются на разных этапах воронки, продажи становятся хаотичными и непредсказуемыми. Вы не видите слабые места в рекламе и продажах. Как итог - делаете лишние действия и принимаете ошибочные решения."
  },
  // СТРАТЕГИЧЕСКИЙ МАРКЕТИНГ - Уровень 1
  {
    id: "strat_1_competitors",
    section: "Стратегия",
    level: 1,
    title: "Анализ конкурентов",
    question: "За последние 6 месяцев вы проводили минимум 1 анализ 3–5 ключевых конкурентов и у вас есть данные по их ценам, офферам, рекламе, воронкам, сильным и слабым сторонам?",
    yes_rec: "Если блок в зеленой зоне, значит у вас есть свежий анализ конкурентов. Вы знаете их офферы, цены, рекламу, сильные и слабые стороны. Чётко видите, чем вы отличаетесь. Используете слабости конкурентов в свою пользу и усиливаете свои предложения рабочими решениями.",
    no_rec: "Если этот блок в красной зоне, значит у вас нет анализа конкурентов или он полностью устарел. Значит вы не видите сильные и слабые стороны других игроков и рискуете терять клиентов из-за более выгодных предложений конкурентов. Приходится конкурировать ценой. Время и деньги тратятся на тесты заведомо нерабочих гипотез."
  },
  {
    id: "strat_1_market",
    section: "Стратегия",
    level: 1,
    title: "Анализ рынка",
    question: "Вы знаете объём своего рынка (ниши) и точно понимаете, какой сейчас тренд спроса на вашем рынке (нише): падающий или восходящий?",
    yes_rec: "Если блок в зеленой зоне, значит вы знаете объём своего рынка (ниши) и точно понимаете текущий тренд спроса (растущий/падающий). Вы опираетесь на твердые данные при принятии решений. Видите возможности, поэтому быстро подстраиваетесь под изменения и ваше предложение всегда востребовано.",
    no_rec: "Если этот блок в красной зоне, значит вы не знаете объём рынка и текущий тренд спроса. Есть риск, что вы работаете не с тем сегментом и принимаете неверные решения. Вы не успеваете реагировать на изменения. Можно не заметить предпосылки кризиса или нового тренда."
  },
  {
    id: "strat_1_swot",
    section: "Стратегия",
    level: 1,
    title: "SWOT-анализ",
    question: "За последние 12 месяцев вы делали SWOT-анализ, т.е. анализировали свой бизнес на предмет сильных и слабых сторон, возможностей и угроз?",
    yes_rec: "Если блок в зеленой зоне, значит вы видите свои сильные и слабые стороны. Вы направляете усилия туда, где результат будет максимальным.",
    no_rec: "Если этот блок в красной зоне, значит вы не видите угроз от рынка, конкурентов и не знаете своих слабых мест. Поэтому распыляете силы, занимаетесь неважным. Деньги тают, время уходит, а конкуренты поджимают."
  },
  // СТРАТЕГИЧЕСКИЙ МАРКЕТИНГ - Уровень 2
  {
    id: "strat_2_value",
    section: "Стратегия",
    level: 2,
    title: "Ценностное предложение",
    question: "У вас сформулировано и записано ценностное предложение, где по одной фразе понятно, кто ваш клиент, какую задачу он хочет решить, что ему мешает решить эту задачу и почему ему выгодно выбрать вас?",
    yes_rec: "Если блок в зеленой зоне, значит ценность вашего продукта понятна людям. Ваши преимущества прозрачны и очевидны для ЦА. Клиентам хватает фактов и аргументов, чтобы уверенно выбирать вас вместо конкурентов, даже если у вас дороже.",
    no_rec: "Если этот блок в красной зоне, значит сейчас в глазах клиента вы как все. Вы теряетесь на фоне конкурентов. Аудитория не видит ценности для покупки. Вы вынуждены конкурировать ценой, а для микробизнеса это проигрышная стратегия, потому что любая крупная компания может продать дешевле."
  },
  {
    id: "strat_2_positioning",
    section: "Стратегия",
    level: 2,
    title: "Позиционирование",
    question: "У вас есть стратегия позиционирования, где подробно описано, чем вы отличаетесь от конкурентов и как должны выглядеть в глазах клиента?",
    yes_rec: "Если блок в зеленой зоне, значит вы выглядите уникальными на рынке. Клиенты вас запоминают надолго и возвращаются повторно. ЦА сразу видит ваши преимущества и выбирают вас.",
    no_rec: "Если этот блок в красной зоне, значит вы теряетесь в серой массе похожих предложений. Вас путают с конкурентами и чаще выбирают по цене, а не по ценности. В таких условиях реклама работает плохо, а деньги сливаются в пустоту."
  },
  // СТРАТЕГИЧЕСКИЙ МАРКЕТИНГ - Уровень 3
  {
    id: "strat_3_strategy",
    section: "Стратегия",
    level: 3,
    title: "Маркетинговая стратегия",
    question: "У вас составлена маркетинговая стратегия роста на ближайшие 6-9 месяцев: с целями, описанием рекламных каналов, расчетом бюджетов, списком гипотез, планом найма...?",
    yes_rec: "Если блок в зеленой зоне, значит у вас есть чёткий план, и вы понимаете, как развивать бизнес и управлять им в ближайший год-два. Даже в периоды неопределённости и кризиса на рынке вы действуете уверенно.",
    no_rec: "Если этот блок в красной зоне, значит у вас хаотичные маркетинговые действия и такая же трата бюджета. Делаете шаги, которые не ведут к стратегическим целям, зато отнимают всё время. В итоге отсутствует стабильность и уверенность в завтрашнем дне."
  },
  // ГЕНЕРАЦИЯ ЛИДОВ - Уровень 0
  {
    id: "lead_0_unit",
    section: "Лидген",
    level: 0,
    title: "Юнит-экономика",
    question: "Считали ли вы, сколько приносит одна продажа после всех расходов?",
    yes_rec: "Если блок в зеленой зоне, то вы знаете, сколько стоит каждый клиент и сколько он приносит. Понимаете, где зарабатываете, а где теряете. Легко решаете, какие каналы рекламы оставить и на что тратить больше.",
    no_rec: "Если этот блок в красной зоне, то не ясно, какая реклама реально приносит деньги. Тратите впустую, не можете расти. Чем больше расходов — тем меньше остаётся прибыли."
  },
  {
    id: "lead_0_4p",
    section: "Лидген",
    level: 0,
    title: "4P",
    question: "Цена вашего продукта понятна и оправдана для клиента? Сравнивали ли вы её с конкурентами и ценностью, которую даёте?",
    yes_rec: "Если блок в зеленой зоне, то вы смотрите на всё сразу: продукт, цену, где и как продвигаем. Кампании согласованы между собой и работают как одно целое.",
    no_rec: "Если этот блок в красной зоне, то упор только на рекламу без учёта цены или продукта. Из-за этого клиенты уходят, маркетинг работает вразнобой."
  },
  // ГЕНЕРАЦИЯ ЛИДОВ - Уровень 1
  {
    id: "lead_1_hadi",
    section: "Лидген",
    level: 1,
    title: "HADI-циклы",
    question: "Вы тестирует каждый месяц новые гипотезы по методу HADI и фиксируете результаты по ним?",
    yes_rec: "Если блок в зеленой зоне, то вы быстро проверяете идеи по каналам и офферам. Вы оптимизируете цену и увеличиваете число заявок за минимальное время время тестов.",
    no_rec: "Если этот блок в красной зоне, то долго тестируем без толку. Повторяем то, что не работает. Прирост новых клиентов медленный."
  },
  {
    id: "lead_1_paid",
    section: "Лидген",
    level: 1,
    title: "1 платный канал",
    question: "Подключен 1 платный канал (например контекстная реклама), который приносит больше денег, чем вы тратите на рекламу?",
    yes_rec: "Если блок в зеленой зоне, то вы быстро привлекаете лидов (клиентов) через рекламу. Можете заранее рассчитать объём и цену заявок. Запускаете кампании сразу, без долгого разгона органики.",
    no_rec: "Если этот блок в красной зоне, то рост рано или поздно упрётся в органику. Нельзя будет быстро масштабироваться и охватить новые сегменты."
  },
  {
    id: "lead_1_contractor",
    section: "Лидген",
    level: 1,
    title: "Найм подрядчика",
    question: "Все платные каналы рекламы настраивает и контролирует подрядчик или подрядчики?",
    yes_rec: "Если блок в зеленой зоне, то вы быстро подключаете хороших внешних специалистов и благодаря их опыту экономите свое время и деньги.",
    no_rec: "Если этот блок в красной зоне, то не будет хватать компетенций для использования рекламных каналов на 100%, тесты будут медленными, а проф инструменты каналов будут недоступны."
  },
  // ГЕНЕРАЦИЯ ЛИДОВ - Уровень 2
  {
    id: "lead_2_channels",
    section: "Лидген",
    level: 2,
    title: "2+ платных канала",
    question: "Подключены 2 или более платных каналов (например контекстная реклама, ВК таргет, ТГ-ADS), каждый из которых приносит больше денег, чем вы тратите на рекламу?",
    yes_rec: "Если блок в зеленой зоне, то ваш бизнес стабилен, потому что не зависимости от одного канала.",
    no_rec: "Если этот блок в красной зоне, бизнес в любой момент может оказаться в кризисе трафика."
  },
  {
    id: "lead_2_marketer",
    section: "Лидген",
    level: 2,
    title: "Найм маркетолога",
    question: "В штате есть маркетолог?",
    yes_rec: "Если блок в зеленой зоне, то при правильном делегировании скорость теста новых гипотез возрастает кратно, а вам не надо самому разбираться в каналах трафика и контролировать подрядчиков.",
    no_rec: "Если этот блок в красной зоне, то сложно построить системный маркетинг, будет постоянная зависимость от подрядчиков, тесты новых каналов трафика и их масштабирование будут медленными."
  },
  // ГЕНЕРАЦИЯ ЛИДОВ - Уровень 3
  {
    id: "lead_3_scale",
    section: "Лидген",
    level: 3,
    title: "Масштабирование каналов",
    question: "У вас есть стратегия по масштабированию рекламных каналов (вы знаете точно, какие еще каналы тестировать, у вас выделены бюджеты на тесты)?",
    yes_rec: "Если блок в зеленой зоне, то вам вообще не страшно, если просядет или перестанет работать один-два канала, другие подстрахуют.",
    no_rec: "Если этот блок в красной зоне, то в бизнесе не выстроена надежная система трафика через платные и бесплатные канала, в связи с чем бизнес может быть подвержен рыночным колебаниям спроса. Это может мешать системному росту выручки."
  },
  // ПРОДАЖИ - Уровень 0
  {
    id: "sales_0_product",
    section: "Продажи",
    level: 0,
    title: "Продукт и личные продажи",
    question: "Есть ли у вас продукт, который регулярно покупают и вы лично участвуете в его продаже?",
    yes_rec: "Если блок в зеленой зоне, то ваша выручка плюс-минус регулярна, вы хорошо понимаете клиента и быстро получаем обратную связь, для улучшения продукта.",
    no_rec: "Если этот блок в красной зоне, то продажи растут медленно. Нет понимания истинных целей и желаний клиента. Крупные сделки проходят мимо."
  },
  // ПРОДАЖИ - Уровень 1
  {
    id: "sales_1_manager",
    section: "Продажи",
    level: 1,
    title: "Найм менеджера",
    question: "Есть ли хотя бы один менеджер продаж вместо собственника?",
    yes_rec: "Если блок в зеленой зоне, то у вас больше обработанных заявок и свободного времени. Скорость ответов клиенту возрастает и сервис становится качественнее.",
    no_rec: "Если этот блок в красной зоне, то непрофильные сотрудники и собственник перегружены. Часть заявок теряется. Качество обработки падает."
  },
  // ПРОДАЖИ - Уровень 2
  {
    id: "sales_2_crm",
    section: "Продажи",
    level: 2,
    title: "CRM",
    question: "Ведётся ли работа с клиентами в CRM?",
    yes_rec: "Если блок в зеленой зоне, то клиенты в базе не теряются. Система сама напоминает о задачах. Есть отчёты по продажам.",
    no_rec: "Если этот блок в красной зоне, то теряются данные о клиентах. Нет контроля за сроками и качеством. Работа часто дублируется."
  },
  {
    id: "sales_2_upsell",
    section: "Продажи",
    level: 2,
    title: "Upsell и Cross-sale",
    question: "Предлагаете ли вы клиенту более дорогую версию продукта после покупки? И есть ли у вас допродажи: сопутствующие товары/услуги?",
    yes_rec: "Если блок в зеленой зоне, то клиенты покупают больше. Прибыль растёт. Все продукты компании работают на увеличение среднего чека и LTV.",
    no_rec: "Если этот блок в красной зоне, то на ровном месте упускаем рост выручки. Клиенты не знают о других продуктах."
  },
  // ПРОДАЖИ - Уровень 3
  {
    id: "sales_3_rop",
    section: "Продажи",
    level: 3,
    title: "Найм РОПа",
    question: "Есть ли руководитель отдела продаж?",
    yes_rec: "Если блок в зеленой зоне, то продажи под централизованным управлением. Процессы в порядке. Есть контроль планов и развитие команды.",
    no_rec: "Если этот блок в красной зоне, то нет стратегического управления. Менеджеры работают хаотично. Эффективность отдела падает."
  },
  {
    id: "sales_3_scripts",
    section: "Продажи",
    level: 3,
    title: "Отдел продаж",
    question: "Есть ли внутренний скрипт продаж и ведутся ли регулярные разборы записей звонков менеджеров или переписок по данному скрипту?",
    yes_rec: "Если блок в зеленой зоне, то есть структура для обработки и ведения клиентов. Продажи легко масштабировать. Нет зависимости от одного человека. Все работает без вашего участия.",
    no_rec: "Если этот блок в красной зоне, то мало ресурсов для качественной и быстрой работы с клиентами. Часть обращений теряется. Нельзя обработать растущий поток клиентов."
  },
  {
    id: "sales_3_funnels",
    section: "Продажи",
    level: 3,
    title: "Система масштабирования",
    question: "Есть ли у вас больше одной рабочей воронки для продаж? Например: разные каналы/аудитории/офферы (минимум 2).",
    yes_rec: "Если блок в зеленой зоне, то система продаж не зависит от отдельных людей. Процессы и метрики прозрачные. Можно быстро масштабировать продажи. Высокий сервис на всех этапах. Доход растёт стабильно.",
    no_rec: "Если этот блок в красной зоне, то бизнес упирается в потолок по продажам. Всё держится на ключевых людях. Масштабироваться нельзя. Больше клиентов — хуже сервис и потерянные сделки."
  }
];

// ============================================
// ЗАГЛУШКА ДЛЯ AI-ИНТЕГРАЦИИ
// ============================================
// TODO: Интеграция с OpenAI/Gemini API
// async function generateAIRecommendation(answers, questions) {
//   const prompt = buildPromptFromAnswers(answers, questions);
//   const response = await fetch('API_ENDPOINT', {
//     method: 'POST',
//     headers: { 'Authorization': 'Bearer API_KEY' },
//     body: JSON.stringify({ prompt })
//   });
//   return response.json();
// }

// ============================================
// ЛОГИКА ПОДСЧЁТА (отделена от UI)
// ============================================
function calculateResults(answers, questions) {
  const sections = ['Стратегия', 'Лидген', 'Продажи'];
  const results = {};

  sections.forEach(section => {
    const sectionQuestions = questions.filter(q => q.section === section);
    const levels = [...new Set(sectionQuestions.map(q => q.level))].sort((a, b) => a - b);
    
    results[section] = {
      blocks: sectionQuestions.map(q => ({
        ...q,
        answer: answers[q.id] ?? null,
        status: answers[q.id] === true ? 'success' : answers[q.id] === false ? 'error' : 'pending'
      })),
      levels,
      totalGreen: sectionQuestions.filter(q => answers[q.id] === true).length,
      totalRed: sectionQuestions.filter(q => answers[q.id] === false).length,
      total: sectionQuestions.length
    };
  });

  // Находим первый красный блок (самая нижняя проблема)
  let firstRedBlock = null;
  for (const section of sections) {
    const sortedBlocks = [...results[section].blocks].sort((a, b) => a.level - b.level);
    const redBlock = sortedBlocks.find(b => b.status === 'error');
    if (redBlock && (!firstRedBlock || redBlock.level < firstRedBlock.level)) {
      firstRedBlock = redBlock;
    }
  }

  return { sections: results, firstRedBlock };
}

// ============================================
// КОМПОНЕНТЫ UI
// ============================================

// Шрифты и глобальные стили
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #f5f5f5;
    color: #333;
    line-height: 1.6;
  }
  
  /* Скрываем скроллбар но оставляем функционал */
  ::-webkit-scrollbar {
    height: 6px;
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: rgba(0,0,0,0.1);
    border-radius: 3px;
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(0,0,0,0.2);
    border-radius: 3px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: rgba(0,0,0,0.3);
  }
`;

// Стартовый экран
function StartScreen({ onStart }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      background: 'linear-gradient(180deg, #0a0a0a 0%, #111 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Декоративные элементы */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(239,68,68,0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(80px)'
      }} />

      <div style={{
        maxWidth: '640px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12px',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          color: '#666',
          marginBottom: '24px'
        }}>
          Method Dobrusin
        </div>
        
        <h1 style={{
          fontSize: 'clamp(32px, 6vw, 56px)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: '24px',
          background: 'linear-gradient(135deg, #fff 0%, #999 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Маркетинг-Аудит
        </h1>
        
        <p style={{
          fontSize: '18px',
          color: '#888',
          marginBottom: '48px',
          maxWidth: '480px',
          margin: '0 auto 48px'
        }}>
          Диагностика бизнеса по иерархической модели. 
          26 вопросов. 3 направления. Точечные рекомендации.
        </p>

        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          marginBottom: '64px',
          flexWrap: 'wrap'
        }}>
          {['Стратегия', 'Лидген', 'Продажи'].map((section, i) => (
            <div key={section} style={{
              padding: '12px 24px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13px',
              color: '#666'
            }}>
              {section}
            </div>
          ))}
        </div>

        <button
          onClick={onStart}
          style={{
            padding: '20px 64px',
            fontSize: '16px',
            fontWeight: 600,
            background: '#fff',
            color: '#000',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            fontFamily: 'inherit'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 20px 40px rgba(255,255,255,0.1)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          Начать аудит →
        </button>

        <p style={{
          marginTop: '32px',
          fontSize: '13px',
          color: '#444'
        }}>
          Время прохождения: ~5 минут
        </p>
      </div>
    </div>
  );
}

// Экран вопроса
function QuestionScreen({ question, currentIndex, totalQuestions, onAnswer, onBack, canGoBack }) {
  const progress = ((currentIndex) / totalQuestions) * 100;

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: '#0a0a0a'
    }}>
      {/* Header */}
      <header style={{
        padding: '24px 32px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12px',
          color: '#666',
          letterSpacing: '1px'
        }}>
          МАРКЕТИНГ-АУДИТ
        </div>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '14px',
          color: '#888'
        }}>
          {currentIndex + 1} / {totalQuestions}
        </div>
      </header>

      {/* Progress bar */}
      <div style={{
        height: '2px',
        background: 'rgba(255,255,255,0.06)'
      }}>
        <div style={{
          height: '100%',
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #22c55e 0%, #4ade80 100%)',
          transition: 'width 0.3s ease'
        }} />
      </div>

      {/* Content */}
      <main style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px'
      }}>
        <div style={{
          maxWidth: '720px',
          width: '100%'
        }}>
          {/* Section badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            background: 'rgba(255,255,255,0.04)',
            borderRadius: '100px',
            marginBottom: '24px'
          }}>
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: question.section === 'Стратегия' ? '#3b82f6' : 
                         question.section === 'Лидген' ? '#f59e0b' : '#8b5cf6'
            }} />
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              color: '#888'
            }}>
              {question.section} · Уровень {question.level}
            </span>
          </div>

          {/* Block title */}
          <h2 style={{
            fontSize: '14px',
            fontWeight: 600,
            color: '#666',
            marginBottom: '16px',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            {question.title}
          </h2>

          {/* Question */}
          <h1 style={{
            fontSize: 'clamp(24px, 4vw, 36px)',
            fontWeight: 700,
            lineHeight: 1.3,
            marginBottom: '48px',
            color: '#fafafa'
          }}>
            {question.question}
          </h1>

          {/* Answer buttons */}
          <div style={{
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => onAnswer(true)}
              style={{
                flex: '1 1 200px',
                padding: '24px 32px',
                fontSize: '18px',
                fontWeight: 600,
                background: 'linear-gradient(135deg, rgba(34,197,94,0.12) 0%, rgba(34,197,94,0.06) 100%)',
                color: '#22c55e',
                border: '1px solid rgba(34,197,94,0.2)',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: 'inherit'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'linear-gradient(135deg, rgba(34,197,94,0.2) 0%, rgba(34,197,94,0.1) 100%)';
                e.target.style.borderColor = 'rgba(34,197,94,0.4)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'linear-gradient(135deg, rgba(34,197,94,0.12) 0%, rgba(34,197,94,0.06) 100%)';
                e.target.style.borderColor = 'rgba(34,197,94,0.2)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Да ✓
            </button>

            <button
              onClick={() => onAnswer(false)}
              style={{
                flex: '1 1 200px',
                padding: '24px 32px',
                fontSize: '18px',
                fontWeight: 600,
                background: 'linear-gradient(135deg, rgba(239,68,68,0.12) 0%, rgba(239,68,68,0.06) 100%)',
                color: '#ef4444',
                border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: 'inherit'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'linear-gradient(135deg, rgba(239,68,68,0.2) 0%, rgba(239,68,68,0.1) 100%)';
                e.target.style.borderColor = 'rgba(239,68,68,0.4)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'linear-gradient(135deg, rgba(239,68,68,0.12) 0%, rgba(239,68,68,0.06) 100%)';
                e.target.style.borderColor = 'rgba(239,68,68,0.2)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Нет ✗
            </button>
          </div>

          {/* Back button */}
          {canGoBack && (
            <button
              onClick={onBack}
              style={{
                marginTop: '32px',
                padding: '12px 24px',
                background: 'transparent',
                color: '#666',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontFamily: 'inherit',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.borderColor = 'rgba(255,255,255,0.2)';
                e.target.style.color = '#888';
              }}
              onMouseOut={(e) => {
                e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                e.target.style.color = '#666';
              }}
            >
              ← Назад
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

// Иконка замочка
function LockIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="10" width="14" height="11" rx="2" fill="#FFD54F" stroke="#FFA000" strokeWidth="1.5"/>
      <path d="M8 10V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V10" stroke="#FFA000" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="15" r="1.5" fill="#FFA000"/>
    </svg>
  );
}

// Иконка кубка
function TrophyIcon({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 8H34V20C34 25.5228 29.5228 30 24 30C18.4772 30 14 25.5228 14 20V8Z" fill="#FFD54F" stroke="#FFA000" strokeWidth="2"/>
      <path d="M14 12H10C8.89543 12 8 12.8954 8 14V16C8 18.7614 10.2386 21 13 21H14" stroke="#FFA000" strokeWidth="2"/>
      <path d="M34 12H38C39.1046 12 40 12.8954 40 14V16C40 18.7614 37.7614 21 35 21H34" stroke="#FFA000" strokeWidth="2"/>
      <rect x="20" y="30" width="8" height="6" fill="#FFD54F"/>
      <rect x="16" y="36" width="16" height="4" rx="1" fill="#FFA000"/>
    </svg>
  );
}

// Иконка закрытия
function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

// Цвета разделов (ретро-пастельные)
const sectionColors = {
  'Стратегия': {
    bg: '#5B9BD5',
    light: '#7BB3E0',
    darker: '#4A8BC5'
  },
  'Лидген': {
    bg: '#ED8936',
    light: '#F6AD55',
    darker: '#DD7926'
  },
  'Продажи': {
    bg: '#48BB78',
    light: '#68D391',
    darker: '#38AB68'
  }
};

// Функция для получения процента предпринимателей
function getEntrepreneursPercent(scorePercent) {
  if (scorePercent <= 30) return 93;
  if (scorePercent <= 60) return 51;
  return 3;
}

// Проверка, открыт ли уровень (все блоки на уровнях НИЖЕ текущего зелёные)
function isLevelUnlocked(level, blocks) {
  const blocksBelow = blocks.filter(b => b.level < level);
  return blocksBelow.every(b => b.status === 'success');
}

// Функция для генерации текста тултипа уровня
// Показывает ТОЛЬКО красные блоки НИЖЕ текущего уровня
function generateLevelTooltip(level, blocks, sectionName) {
  // Если уровень 0, то нет блоков ниже
  if (level === 0) return null;
  
  // Находим красные блоки СТРОГО НИЖЕ текущего уровня
  const redBlocksBelow = blocks
    .filter(b => b.level < level && b.status === 'error')
    .map(b => b.title);
  
  // Если нет красных блоков ниже — уровень открыт, тултип не нужен
  if (redBlocksBelow.length === 0) return null;
  
  return `Для открытия уровня ${level} проработайте блоки раздела «${sectionName}»: ${redBlocksBelow.join(', ')}.`;
}

// Функция для генерации тултипа кубка
function generateTrophyTooltip(blocks, sectionName) {
  const redBlocks = blocks
    .filter(b => b.status === 'error')
    .map(b => b.title);
  
  if (redBlocks.length === 0) {
    return `🏆 Поздравляем! Раздел «${sectionName}» полностью проработан!`;
  }
  
  return `Для завершения раздела «${sectionName}» проработайте: ${redBlocks.join(', ')}.`;
}

// Блок результата с правильными цветами (зелёный/красный)
function ResultBlock({ block, isSelected, onClick, isExpanded }) {
  const isSuccess = block.status === 'success';
  const isError = block.status === 'error';
  
  const bgColor = isSuccess 
    ? (isSelected ? '#bbf7d0' : '#dcfce7')
    : isError 
      ? (isSelected ? '#fecaca' : '#fee2e2')
      : '#e5e5e5';
  
  const borderColor = isSuccess
    ? (isSelected ? '#22c55e' : '#86efac')
    : isError
      ? (isSelected ? '#ef4444' : '#fca5a5')
      : '#d4d4d4';
  
  const textColor = isSuccess ? '#166534' : isError ? '#991b1b' : '#525252';
  
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%',
        padding: '14px 16px',
        background: bgColor,
        border: `2px solid ${borderColor}`,
        borderRadius: isExpanded ? '8px 8px 0 0' : '8px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        textAlign: 'center',
        fontFamily: 'inherit',
        transform: isSelected ? 'scale(1.02)' : 'scale(1)',
        boxShadow: isSelected 
          ? `0 4px 12px ${isSuccess ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}` 
          : '0 2px 4px rgba(0,0,0,0.08)',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div style={{
        fontSize: '13px',
        fontWeight: 600,
        color: textColor
      }}>
        {block.title}
      </div>
    </button>
  );
}

// Развёрнутая детализация блока (встраивается в схему)
function BlockDetail({ block, onClose }) {
  const isSuccess = block.status === 'success';
  const recommendation = isSuccess ? block.yes_rec : block.no_rec;
  const statusColor = isSuccess ? '#22c55e' : '#ef4444';
  const statusBg = isSuccess ? '#dcfce7' : '#fee2e2';
  const borderColor = isSuccess ? '#86efac' : '#fca5a5';

  return (
    <div style={{
      background: '#fff',
      borderRadius: '0 0 8px 8px',
      padding: '12px',
      border: `2px solid ${borderColor}`,
      borderTop: 'none',
      marginTop: '-2px',
      position: 'relative',
      zIndex: 0
    }}>
      {/* Кнопка закрытия */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: '#888',
          padding: '4px'
        }}
      >
        <CloseIcon />
      </button>

      {/* Статус */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 10px',
        background: statusBg,
        borderRadius: '100px',
        marginBottom: '10px'
      }}>
        <span style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: statusColor
        }} />
        <span style={{
          fontSize: '11px',
          fontWeight: 600,
          color: statusColor
        }}>
          {isSuccess ? 'Зелёная зона' : 'Красная зона'}
        </span>
      </div>

      {/* Рекомендация */}
      <div style={{
        fontSize: '12px',
        color: '#444',
        lineHeight: 1.6
      }}>
        {recommendation}
      </div>
    </div>
  );
}

// Бейдж уровня с тултипом (только для заблокированных)
function LevelBadge({ level, variant = 'default', tooltipText }) {
  const [showTooltip, setShowTooltip] = useState(false);
  
  const colors = {
    'default': { bg: '#4a5568', text: '#fff' },
    'start': { bg: '#68D391', text: '#22543d' }
  };
  const color = colors[variant];
  
  return (
    <div 
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => tooltipText && setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 14px',
        background: color.bg,
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 600,
        color: color.text,
        cursor: tooltipText ? 'help' : 'default',
        whiteSpace: 'nowrap',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
      }}>
        {variant !== 'start' && <LockIcon size={16} />}
        Уровень {level}
      </div>
      
      {showTooltip && tooltipText && (
        <div style={{
          position: 'absolute',
          bottom: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          marginBottom: '10px',
          padding: '12px 16px',
          background: '#1a202c',
          color: '#fff',
          borderRadius: '8px',
          fontSize: '12px',
          lineHeight: 1.5,
          width: '280px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
          zIndex: 100,
          textAlign: 'left'
        }}>
          {tooltipText}
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '8px solid #1a202c'
          }} />
        </div>
      )}
    </div>
  );
}

// Кубок с тултипом
function TrophyWithTooltip({ tooltipText }) {
  const [showTooltip, setShowTooltip] = useState(false);
  
  return (
    <div 
      style={{ position: 'relative', display: 'inline-block', cursor: 'help' }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <TrophyIcon size={48} />
      
      {showTooltip && tooltipText && (
        <div style={{
          position: 'absolute',
          bottom: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          marginBottom: '10px',
          padding: '12px 16px',
          background: '#1a202c',
          color: '#fff',
          borderRadius: '8px',
          fontSize: '12px',
          lineHeight: 1.5,
          width: '280px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
          zIndex: 100,
          textAlign: 'left'
        }}>
          {tooltipText}
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '8px solid #1a202c'
          }} />
        </div>
      )}
    </div>
  );
}

// Статистика раздела
function SectionStats({ blocks, sectionName }) {
  const totalGreen = blocks.filter(b => b.status === 'success').length;
  const totalRed = blocks.filter(b => b.status === 'error').length;
  const total = blocks.length;
  const percent = Math.round((totalGreen / total) * 100);
  const entrepreneursPercent = getEntrepreneursPercent(percent);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.15)',
      borderRadius: '8px',
      padding: '12px 16px',
      marginBottom: '16px',
      backdropFilter: 'blur(4px)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '8px'
      }}>
        <div style={{
          fontSize: '24px',
          fontWeight: 800,
          color: '#fff',
          textShadow: '0 1px 2px rgba(0,0,0,0.2)'
        }}>
          {percent}%
        </div>
        <div style={{
          fontSize: '12px',
          color: 'rgba(255,255,255,0.9)',
          textAlign: 'right'
        }}>
          <span style={{ color: '#bbf7d0', fontWeight: 600 }}>{totalGreen}</span>
          <span> / </span>
          <span style={{ color: '#fecaca', fontWeight: 600 }}>{totalRed}</span>
          <span> из {total}</span>
        </div>
      </div>
      <div style={{
        fontSize: '11px',
        color: 'rgba(255,255,255,0.8)',
        lineHeight: 1.4
      }}>
        Такой результат у <strong>{entrepreneursPercent}%</strong> предпринимателей России
      </div>
    </div>
  );
}

// Панель детализации для десктопа (под разделом)
function DesktopDetailPanel({ block, onClose }) {
  if (!block) return null;

  const isSuccess = block.status === 'success';
  const recommendation = isSuccess ? block.yes_rec : block.no_rec;
  const statusColor = isSuccess ? '#22c55e' : '#ef4444';
  const statusBg = isSuccess ? '#dcfce7' : '#fee2e2';

  return (
    <div style={{
      background: '#fff',
      borderRadius: '12px',
      padding: '20px',
      marginTop: '-8px',
      marginBottom: '16px',
      border: '1px solid #e5e5e5',
      position: 'relative',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          background: '#f5f5f5',
          border: 'none',
          borderRadius: '50%',
          width: '28px',
          height: '28px',
          cursor: 'pointer',
          color: '#666',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <CloseIcon />
      </button>

      {/* Заголовок и статус */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '12px',
        flexWrap: 'wrap'
      }}>
        <h3 style={{
          fontSize: '18px',
          fontWeight: 700,
          color: '#333',
          margin: 0
        }}>
          {block.title}
        </h3>
        <span style={{
          padding: '4px 12px',
          background: statusBg,
          color: statusColor,
          borderRadius: '100px',
          fontSize: '11px',
          fontWeight: 600
        }}>
          {isSuccess ? 'Зелёная зона' : 'Красная зона'}
        </span>
      </div>

      {/* Рекомендация */}
      <div style={{
        fontSize: '14px',
        color: '#444',
        lineHeight: 1.6,
        padding: '16px',
        background: statusBg,
        borderRadius: '8px',
        border: `1px solid ${isSuccess ? '#bbf7d0' : '#fecaca'}`
      }}>
        {recommendation}
      </div>
    </div>
  );
}

// Дорожка для одного раздела (горизонтальная - десктоп)
function SectionTrackHorizontal({ section, blocks, selectedBlock, onSelectBlock, sectionKey, onDeselectBlock }) {
  const colors = sectionColors[sectionKey];
  
  const blocksByLevel = {};
  blocks.forEach(block => {
    if (!blocksByLevel[block.level]) {
      blocksByLevel[block.level] = [];
    }
    blocksByLevel[block.level].push(block);
  });
  
  const levels = Object.keys(blocksByLevel).map(Number).sort((a, b) => a - b);
  
  // Находим выбранный блок в этом разделе
  const selectedInSection = selectedBlock && blocks.find(b => b.id === selectedBlock.id);
  
  return (
    <div style={{ marginBottom: '24px' }}>
      <div style={{
        background: `linear-gradient(135deg, ${colors.bg} 0%, ${colors.light} 100%)`,
        borderRadius: selectedInSection ? '16px 16px 0 0' : '16px',
        padding: '24px 32px 36px',
        position: 'relative',
        overflow: 'visible'
      }}>
        {/* Заголовок и статистика */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <SectionStats blocks={blocks} sectionName={section} />
          <h3 style={{
            color: 'rgba(255,255,255,0.95)',
            fontSize: '14px',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '2px',
            textShadow: '0 1px 2px rgba(0,0,0,0.15)',
            margin: 0
          }}>
            {section}
          </h3>
        </div>
        
        {/* Горизонтальная дорожка */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          position: 'relative'
        }}>
          {/* Главная горизонтальная линия-связь */}
          <div style={{
            position: 'absolute',
            bottom: '16px',
            left: '100px',
            right: '80px',
            height: '4px',
            background: 'rgba(255,255,255,0.5)',
            borderRadius: '2px',
            zIndex: 0
          }} />
          
          {levels.map((level, levelIndex) => {
            const levelUnlocked = isLevelUnlocked(level, blocks);
            const tooltipText = generateLevelTooltip(level, blocks, section);
            
            return (
              <React.Fragment key={level}>
                {/* Колонка с блоками */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  minWidth: '200px',
                  flex: '1',
                  paddingBottom: '44px',
                  position: 'relative'
                }}>
                  {/* Вертикальная связь между блоками */}
                  {blocksByLevel[level].length > 1 && (
                    <div style={{
                      position: 'absolute',
                      left: '50%',
                      top: '14px',
                      bottom: '60px',
                      width: '3px',
                      background: 'rgba(255,255,255,0.35)',
                      transform: 'translateX(-50%)',
                      zIndex: 0,
                      borderRadius: '2px'
                    }} />
                  )}
                  
                  {blocksByLevel[level].map((block) => (
                    <ResultBlock
                      key={block.id}
                      block={block}
                      isSelected={selectedBlock?.id === block.id}
                      onClick={() => {
                        if (selectedBlock?.id === block.id) {
                          onDeselectBlock();
                        } else {
                          onSelectBlock(block);
                        }
                      }}
                    />
                  ))}
                  
                  {/* Вертикальная связь вниз */}
                  <div style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: '28px',
                    height: '16px',
                    width: '3px',
                    background: 'rgba(255,255,255,0.5)',
                    transform: 'translateX(-50%)',
                    borderRadius: '2px'
                  }} />
                </div>
                
                {/* Бейдж уровня */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  minWidth: '110px',
                  position: 'relative',
                  zIndex: 2
                }}>
                  <LevelBadge 
                    level={level} 
                    variant={levelUnlocked ? 'start' : 'default'}
                    tooltipText={tooltipText}
                  />
                </div>
              </React.Fragment>
            );
          })}
          
          {/* Кубок */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            minWidth: '70px',
            position: 'relative',
            zIndex: 2
          }}>
            <TrophyWithTooltip tooltipText={generateTrophyTooltip(blocks, section)} />
          </div>
        </div>
      </div>
      
      {/* Детализация под разделом для десктопа */}
      {selectedInSection && (
        <DesktopDetailPanel 
          block={selectedInSection} 
          onClose={onDeselectBlock}
        />
      )}
    </div>
  );
}

// Дорожка для одного раздела (вертикальная - мобайл)
function SectionTrackVertical({ section, blocks, selectedBlock, onSelectBlock, sectionKey, onDeselectBlock }) {
  const colors = sectionColors[sectionKey];
  
  const blocksByLevel = {};
  blocks.forEach(block => {
    if (!blocksByLevel[block.level]) {
      blocksByLevel[block.level] = [];
    }
    blocksByLevel[block.level].push(block);
  });
  
  const levels = Object.keys(blocksByLevel).map(Number).sort((a, b) => b - a);
  
  return (
    <div style={{
      background: `linear-gradient(180deg, ${colors.bg} 0%, ${colors.light} 100%)`,
      borderRadius: '16px',
      padding: '20px',
      marginBottom: '20px',
      position: 'relative'
    }}>
      {/* Заголовок */}
      <h3 style={{
        color: 'rgba(255,255,255,0.95)',
        fontSize: '13px',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '1.5px',
        marginBottom: '12px',
        textAlign: 'center',
        textShadow: '0 1px 2px rgba(0,0,0,0.15)'
      }}>
        {section}
      </h3>
      
      {/* Статистика */}
      <SectionStats blocks={blocks} sectionName={section} />
      
      {/* Кубок */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '16px',
        position: 'relative',
        zIndex: 2
      }}>
        <TrophyWithTooltip tooltipText={generateTrophyTooltip(blocks, section)} />
      </div>
      
      {/* Вертикальная линия-связь */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '180px',
        bottom: '50px',
        width: '3px',
        background: 'rgba(255,255,255,0.4)',
        transform: 'translateX(-50%)',
        zIndex: 0,
        borderRadius: '2px'
      }} />
      
      {/* Блоки */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        position: 'relative',
        zIndex: 1
      }}>
        {levels.map((level) => {
          const levelUnlocked = isLevelUnlocked(level, blocks);
          const tooltipText = generateLevelTooltip(level, blocks, section);
          
          return (
            <React.Fragment key={level}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                width: '100%',
                maxWidth: '300px'
              }}>
                {blocksByLevel[level].map(block => {
                  const isExpanded = selectedBlock?.id === block.id;
                  return (
                    <div key={block.id}>
                      <ResultBlock
                        block={block}
                        isSelected={isExpanded}
                        isExpanded={isExpanded}
                        onClick={() => {
                          if (isExpanded) {
                            onDeselectBlock();
                          } else {
                            onSelectBlock(block);
                          }
                        }}
                      />
                      {/* Встроенная детализация для мобайла */}
                      {isExpanded && (
                        <BlockDetail 
                          block={block} 
                          onClose={onDeselectBlock}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                padding: '8px 0',
                position: 'relative',
                zIndex: 2
              }}>
                <LevelBadge 
                  level={level} 
                  variant={levelUnlocked ? 'start' : 'default'}
                  tooltipText={tooltipText}
                />
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

// Раздел персональных рекомендаций
function PersonalRecommendations({ results }) {
  // Собираем все красные блоки
  const allRedBlocks = [];
  ['Стратегия', 'Лидген', 'Продажи'].forEach(section => {
    results.sections[section].blocks
      .filter(b => b.status === 'error')
      .forEach(b => allRedBlocks.push({ ...b, sectionName: section }));
  });

  // Сортируем по уровню (сначала низкие)
  allRedBlocks.sort((a, b) => a.level - b.level);

  // Общая статистика
  const totalBlocks = Object.values(results.sections).reduce((sum, s) => sum + s.blocks.length, 0);
  const totalGreen = Object.values(results.sections).reduce((sum, s) => sum + s.totalGreen, 0);
  const overallPercent = Math.round((totalGreen / totalBlocks) * 100);

  return (
    <div style={{
      background: '#fff',
      borderRadius: '16px',
      padding: '24px',
      marginTop: '8px',
      border: '1px solid #e5e5e5',
      boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
    }}>
      {/* Заголовок */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '20px',
        paddingBottom: '16px',
        borderBottom: '1px solid #e5e5e5'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px'
        }}>
          🎯
        </div>
        <div>
          <h2 style={{
            fontSize: '18px',
            fontWeight: 700,
            color: '#333',
            margin: 0
          }}>
            Персональные рекомендации
          </h2>
          <p style={{
            fontSize: '13px',
            color: '#888',
            margin: '4px 0 0 0'
          }}>
            На основе результатов вашего аудита
          </p>
        </div>
      </div>

      {/* Общий результат */}
      <div style={{
        background: overallPercent >= 60 ? '#dcfce7' : overallPercent >= 30 ? '#fef3c7' : '#fee2e2',
        borderRadius: '12px',
        padding: '16px 20px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <div style={{
            fontSize: '14px',
            fontWeight: 600,
            color: overallPercent >= 60 ? '#166534' : overallPercent >= 30 ? '#92400e' : '#991b1b',
            marginBottom: '4px'
          }}>
            Общий результат: {overallPercent}%
          </div>
          <div style={{
            fontSize: '13px',
            color: overallPercent >= 60 ? '#166534' : overallPercent >= 30 ? '#92400e' : '#991b1b',
            opacity: 0.8
          }}>
            {totalGreen} из {totalBlocks} блоков в зелёной зоне
          </div>
        </div>
        <div style={{
          fontSize: '32px',
          fontWeight: 800,
          color: overallPercent >= 60 ? '#22c55e' : overallPercent >= 30 ? '#f59e0b' : '#ef4444'
        }}>
          {overallPercent}%
        </div>
      </div>

      {/* Приоритетные задачи */}
      {allRedBlocks.length > 0 ? (
        <div>
          <h3 style={{
            fontSize: '14px',
            fontWeight: 600,
            color: '#333',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ color: '#ef4444' }}>●</span>
            Приоритетные задачи ({allRedBlocks.length})
          </h3>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}>
            {allRedBlocks.slice(0, 5).map((block, idx) => (
              <div key={block.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                background: '#fafafa',
                borderRadius: '8px',
                border: '1px solid #f0f0f0'
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: '#fee2e2',
                  color: '#ef4444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 700,
                  flexShrink: 0
                }}>
                  {idx + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#333'
                  }}>
                    {block.title}
                  </div>
                  <div style={{
                    fontSize: '11px',
                    color: '#888',
                    marginTop: '2px'
                  }}>
                    {block.sectionName} · Уровень {block.level}
                  </div>
                </div>
              </div>
            ))}
            {allRedBlocks.length > 5 && (
              <div style={{
                fontSize: '12px',
                color: '#888',
                textAlign: 'center',
                padding: '8px'
              }}>
                И ещё {allRedBlocks.length - 5} задач...
              </div>
            )}
          </div>
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '24px',
          background: '#dcfce7',
          borderRadius: '12px'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏆</div>
          <div style={{
            fontSize: '16px',
            fontWeight: 600,
            color: '#166534'
          }}>
            Отличный результат!
          </div>
          <div style={{
            fontSize: '13px',
            color: '#166534',
            marginTop: '4px'
          }}>
            Все блоки в зелёной зоне. Ваш маркетинг работает системно.
          </div>
        </div>
      )}

      {/* Плейсхолдер для будущего контента */}
      <div style={{
        marginTop: '20px',
        padding: '16px',
        background: 'linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%)',
        borderRadius: '12px',
        border: '1px dashed #c7d2fe',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '13px',
          color: '#6366f1',
          fontWeight: 500
        }}>
          🚀 Скоро здесь появятся персонализированные рекомендации на основе AI-анализа
        </div>
      </div>
    </div>
  );
}

// Экран результатов (Dashboard)
function ResultsScreen({ results, onRestart }) {
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Определяем мобильную версию
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 900);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleDeselectBlock = () => setSelectedBlock(null);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f5f5f5'
    }}>
      {/* Header */}
      <header style={{
        padding: '20px 24px',
        background: '#fff',
        borderBottom: '1px solid #e5e5e5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            color: '#888',
            letterSpacing: '1px',
            marginBottom: '4px'
          }}>
            РЕЗУЛЬТАТЫ АУДИТА
          </div>
          <h1 style={{
            fontSize: '20px',
            fontWeight: 700,
            color: '#333'
          }}>
            Маркетинг-Аудит · Method Dobrusin
          </h1>
        </div>

        <button
          onClick={onRestart}
          style={{
            padding: '10px 20px',
            background: '#4299e1',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: 600,
            fontFamily: 'inherit',
            transition: 'all 0.2s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.background = '#3182ce';
          }}
          onMouseOut={(e) => {
            e.target.style.background = '#4299e1';
          }}
        >
          Пройти заново
        </button>
      </header>

      {/* Main content */}
      <main style={{
        padding: isMobile ? '16px' : '24px',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Инструкция */}
        <div style={{
          background: '#fff',
          borderRadius: '12px',
          padding: '16px 20px',
          marginBottom: '20px',
          border: '1px solid #e5e5e5',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#4299e1'
          }} />
          <p style={{
            fontSize: '14px',
            color: '#666',
            margin: 0
          }}>
            Нажмите на любой блок, чтобы увидеть детальную рекомендацию
          </p>
        </div>

        {/* Дорожки для каждого раздела */}
        {['Стратегия', 'Лидген', 'Продажи'].map(section => (
          isMobile ? (
            <SectionTrackVertical
              key={section}
              section={section === 'Стратегия' ? 'СТРАТЕГИЧЕСКИЙ МАРКЕТИНГ' : 
                       section === 'Лидген' ? 'ГЕНЕРАЦИЯ ЛИДОВ' : 'ПРОДАЖИ'}
              sectionKey={section}
              blocks={results.sections[section].blocks}
              selectedBlock={selectedBlock}
              onSelectBlock={setSelectedBlock}
              onDeselectBlock={handleDeselectBlock}
            />
          ) : (
            <SectionTrackHorizontal
              key={section}
              section={section === 'Стратегия' ? 'СТРАТЕГИЧЕСКИЙ МАРКЕТИНГ' : 
                       section === 'Лидген' ? 'ГЕНЕРАЦИЯ ЛИДОВ' : 'ПРОДАЖИ'}
              sectionKey={section}
              blocks={results.sections[section].blocks}
              selectedBlock={selectedBlock}
              onSelectBlock={setSelectedBlock}
              onDeselectBlock={handleDeselectBlock}
            />
          )
        ))}

        {/* Раздел персональных рекомендаций */}
        <PersonalRecommendations results={results} />
      </main>
    </div>
  );
}

// ============================================
// ГЛАВНЫЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ
// ============================================
export default function MarketingAudit() {
  const [screen, setScreen] = useState('start'); // 'start' | 'testing' | 'results'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  const currentQuestion = questionsDatabase[currentQuestionIndex];
  const totalQuestions = questionsDatabase.length;

  const handleStart = () => {
    setScreen('testing');
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  const handleAnswer = (answer) => {
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: answer
    };
    setAnswers(newAnswers);

    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Завершение теста
      const calculatedResults = calculateResults(newAnswers, questionsDatabase);
      setResults(calculatedResults);
      setScreen('results');
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleRestart = () => {
    setScreen('start');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setResults(null);
  };

  return (
    <>
      <style>{globalStyles}</style>
      
      {screen === 'start' && (
        <StartScreen onStart={handleStart} />
      )}
      
      {screen === 'testing' && currentQuestion && (
        <QuestionScreen
          question={currentQuestion}
          currentIndex={currentQuestionIndex}
          totalQuestions={totalQuestions}
          onAnswer={handleAnswer}
          onBack={handleBack}
          canGoBack={currentQuestionIndex > 0}
        />
      )}
      
      {screen === 'results' && results && (
        <ResultsScreen
          results={results}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}

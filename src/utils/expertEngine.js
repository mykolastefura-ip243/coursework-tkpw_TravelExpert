import { getTripCategories, getMonths, localizeTour } from '../data/toursData';

const RULES_I18N = {
  uk: [
    {
      id: 'R1',
      name: 'Відповідність профілю відпочинку',
      maxPoints: 35,
      condition:
        'Якщо категорія туру збігається із запитом користувача (або обрано «Будь-який напрямок») → +35 балів; інакше → +5 балів.'
    },
    {
      id: 'R2',
      name: 'Фінансова та бюджетна сумісність',
      maxPoints: 30,
      condition:
        'Якщо кошторис ≤ бюджету → +30 балів; перевищення до 15% → +15 балів; понад 15% → 0 балів.'
    },
    {
      id: 'R3',
      name: 'Сезонність та погодні умови',
      maxPoints: 15,
      condition:
        'Якщо обраний місяць входить у рекомендований сезон → +15 балів; суміжний місяць (±1) → +7 балів; несезон → 0 балів.'
    },
    {
      id: 'R4',
      name: 'Супровід гіда та безпека',
      maxPoints: 10,
      condition:
        'Якщо гід включений або не потрібен → +10 балів; якщо гід залучається за доплату (+350 грн / ~€7 за день) → +8 балів.'
    },
    {
      id: 'R5',
      name: 'Оптимальна тривалість маршруту',
      maxPoints: 10,
      condition:
        'Точний збіг днів → +10 балів; відхилення на 1 день → +7 балів; на 2 дні → +4 бали.'
    }
  ],
  en: [
    {
      id: 'R1',
      name: 'Vacation Profile Match',
      maxPoints: 35,
      condition:
        'If tour category matches user request (or "Any destination" is selected) → +35 pts; otherwise → +5 pts.'
    },
    {
      id: 'R2',
      name: 'Budget Compatibility',
      maxPoints: 30,
      condition:
        'If estimated cost ≤ budget → +30 pts; up to 15% over budget → +15 pts; over 15% → 0 pts.'
    },
    {
      id: 'R3',
      name: 'Seasonality & Weather Fit',
      maxPoints: 15,
      condition:
        'If selected month falls within optimal season → +15 pts; adjacent month (±1) → +7 pts; off-season → 0 pts.'
    },
    {
      id: 'R4',
      name: 'Guide Accompaniment & Safety',
      maxPoints: 10,
      condition:
        'If guide is included or not needed → +10 pts; if guide is added (+350 UAH / ~€7 per day) → +8 pts.'
    },
    {
      id: 'R5',
      name: 'Optimal Route Duration',
      maxPoints: 10,
      condition:
        'Exact match of days → +10 pts; ±1 day difference → +7 pts; ±2 days → +4 pts.'
    }
  ]
};

export const getExpertRulesInfo = (lang = 'uk') => RULES_I18N[lang] || RULES_I18N.uk;

export function evaluateTours(tours, preferences, lang = 'uk', currency = 'UAH', eurRate = 49.17) {
  const { category, budget, days, touristsCount, needsGuide, month = 7 } = preferences;
  const categories = getTripCategories(lang);
  const months = getMonths(lang);
  const monthLabel = months.find((m) => m.value === Number(month))?.label || '';
  const isEn = lang === 'en';
  const cur = isEn ? 'UAH' : 'грн';

  const fmt = (uah) => {
    const u = Math.round(uah);
    const e = Math.round(u / eurRate);
    return currency === 'EUR'
      ? `€${e.toLocaleString('uk-UA')}`
      : `${u.toLocaleString('uk-UA')} ${cur}`;
  };

  return tours
    .map((rawTour) => {
      const tour = localizeTour(rawTour, lang);
      const reasons = [];
      const scoreBreakdown = [];

      const baseTotal = tour.basePricePerDay * days * touristsCount;
      const guideFee = needsGuide && !tour.guideIncluded ? 350 * days : 0;
      const subtotal = baseTotal + guideFee;
      const hasGroupDiscount = touristsCount >= 4;
      const discountAmount = hasGroupDiscount ? Math.round(subtotal * 0.1) : 0;
      const estimatedCost = subtotal - discountAmount;

      // R1
      let r1Score = 5;
      if (category === 'any' || tour.category === category) {
        r1Score = 35;
        reasons.push(
          isEn
            ? `Matches "${categories[tour.category]}" profile`
            : `Відповідає профілю «${categories[tour.category]}»`
        );
      } else {
        reasons.push(
          isEn
            ? `Alternative profile ("${categories[tour.category]}")`
            : `Альтернативний профіль («${categories[tour.category]}»)`
        );
      }
      scoreBreakdown.push({
        rule: isEn ? 'R1: Tour Profile' : 'R1: Профіль туру',
        earned: r1Score,
        max: 35,
        status: r1Score === 35 ? 'ok' : 'warn'
      });

      // R2
      let r2Score = 0;
      if (estimatedCost <= budget) {
        r2Score = 30;
        const margin = fmt(budget - estimatedCost);
        reasons.push(
          isEn
            ? `Fits within budget (${margin} margin)`
            : `Вкладається у бюджет (запас ${margin})`
        );
      } else if (estimatedCost <= budget * 1.15) {
        r2Score = 15;
        const diff = fmt(estimatedCost - budget);
        reasons.push(
          isEn
            ? `Slightly exceeds budget (+${diff})`
            : `Незначне перевищення бюджету (+${diff})`
        );
      } else {
        const diff = fmt(estimatedCost - budget);
        reasons.push(
          isEn
            ? `Exceeds budget by ${diff}`
            : `Перевищує бюджет на ${diff}`
        );
      }
      scoreBreakdown.push({
        rule: isEn ? 'R2: Budget' : 'R2: Бюджет',
        earned: r2Score,
        max: 30,
        status: r2Score === 30 ? 'ok' : r2Score > 0 ? 'warn' : 'bad'
      });

      // R3
      const m = Number(month);
      const prevM = m === 1 ? 12 : m - 1;
      const nextM = m === 12 ? 1 : m + 1;
      let r3Score = 0;
      if (tour.validMonths.includes(m)) {
        r3Score = 15;
        reasons.push(
          isEn
            ? `Ideal season for traveling in ${monthLabel}`
            : `Ідеальний сезон для поїздки у місяці «${monthLabel}»`
        );
      } else if (tour.validMonths.includes(prevM) || tour.validMonths.includes(nextM)) {
        r3Score = 7;
        reasons.push(
          isEn
            ? `Shoulder season in ${monthLabel} (peak: ${tour.season})`
            : `Міжсезоння для місяця «${monthLabel}» (основний: ${tour.season})`
        );
      } else {
        reasons.push(
          isEn
            ? `Off-season in ${monthLabel} (recommended: ${tour.season})`
            : `Несприятливий сезон у місяці «${monthLabel}» (рекомендовано: ${tour.season})`
        );
      }
      scoreBreakdown.push({
        rule: isEn ? 'R3: Seasonality' : 'R3: Сезонність',
        earned: r3Score,
        max: 15,
        status: r3Score === 15 ? 'ok' : r3Score > 0 ? 'warn' : 'bad'
      });

      // R4
      let r4Score = 10;
      if (needsGuide && tour.guideIncluded) {
        reasons.push(
          isEn
            ? 'Personal guide is already included in the base package'
            : 'Персональний гід уже включений у базовий пакет'
        );
      } else if (!needsGuide) {
        reasons.push(
          isEn
            ? 'Independent travel format without mandatory guide'
            : 'Вільний формат подорожі без обов’язкового супроводу'
        );
      } else {
        r4Score = 8;
        reasons.push(
          isEn
            ? `Added guide service to estimate (+${fmt(guideFee)})`
            : `Додано послуги гіда до кошторису (+${fmt(guideFee)})`
        );
      }
      scoreBreakdown.push({
        rule: isEn ? 'R4: Guide Support' : 'R4: Супровід гіда',
        earned: r4Score,
        max: 10,
        status: r4Score === 10 ? 'ok' : 'warn'
      });

      // R5
      const dayDiff = Math.abs(tour.recommendedDays - days);
      let r5Score = 0;
      if (dayDiff === 0) {
        r5Score = 10;
        reasons.push(
          isEn
            ? `Exact match with recommended duration (${tour.recommendedDays} days)`
            : `Ідеальний збіг тривалості (${tour.recommendedDays} дн.)`
        );
      } else if (dayDiff === 1) {
        r5Score = 7;
        reasons.push(
          isEn
            ? `Optimal route duration (recommended ${tour.recommendedDays} days)`
            : `Оптимальна тривалість маршруту (рекомендовано ${tour.recommendedDays} дн.)`
        );
      } else if (dayDiff === 2) {
        r5Score = 4;
      }
      scoreBreakdown.push({
        rule: isEn ? 'R5: Duration' : 'R5: Тривалість',
        earned: r5Score,
        max: 10,
        status: r5Score >= 7 ? 'ok' : r5Score > 0 ? 'warn' : 'bad'
      });

      if (hasGroupDiscount) {
        reasons.push(
          isEn
            ? `Applied 10% group discount (-${fmt(discountAmount)})`
            : `Застосовано групову знижку 10% (-${fmt(discountAmount)})`
        );
      }

      const score = r1Score + r2Score + r3Score + r4Score + r5Score;

      return {
        ...tour,
        score,
        estimatedCost,
        scoreBreakdown,
        costBreakdown: {
          baseTotal,
          guideFee,
          discountAmount,
          estimatedCost
        },
        reasons
      };
    })
    .sort((a, b) => b.score - a.score);
}
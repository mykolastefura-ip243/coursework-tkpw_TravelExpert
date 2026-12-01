import { describe, test, expect } from 'vitest';
import { evaluateTours, getExpertRulesInfo } from './expertEngine';
import { toursData } from '../data/toursData';

describe('expertEngine — продукційна модель оцінювання турів', () => {
  test('повертає 5 правил із сумарною вагою 100 балів', () => {
    const rules = getExpertRulesInfo('uk');
    const totalWeight = rules.reduce((sum, r) => sum + r.maxPoints, 0);

    expect(rules).toHaveLength(5);
    expect(totalWeight).toBe(100);
  });

  test('ранжує тури за спаданням балів і формує деталізацію scoreBreakdown', () => {
    const ranked = evaluateTours(
      toursData,
      {
        category: 'any',
        budget: 25000,
        days: 4,
        touristsCount: 2,
        needsGuide: true,
        month: 7,
      },
      'uk',
      'UAH'
    );

    expect(ranked.length).toBe(toursData.length);
    expect(ranked[0].score).toBeGreaterThanOrEqual(ranked[ranked.length - 1].score);
    expect(ranked[0].scoreBreakdown).toHaveLength(5);
    expect(ranked[0].reasons.length).toBeGreaterThan(0);
  });

  test('застосовує 10% групову знижку для 4 і більше туристів', () => {
    const [singleTour] = [toursData[0]];
    const [resGroup] = evaluateTours([singleTour], {
      category: 'any',
      budget: 100000,
      days: 3,
      touristsCount: 4,
      needsGuide: false,
      month: 7,
    });

    const expectedBase = singleTour.basePricePerDay * 3 * 4;
    expect(resGroup.costBreakdown.discountAmount).toBe(Math.round(expectedBase * 0.1));
    expect(resGroup.estimatedCost).toBe(expectedBase - resGroup.costBreakdown.discountAmount);
  });
});
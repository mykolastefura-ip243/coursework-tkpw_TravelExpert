import { describe, test, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import RequestForm from './RequestForm';

vi.mock('../providers/LanguageProvider', () => ({
  useLanguage: () => ({
    lang: 'uk',
    currency: 'UAH',
    formatPrice: (val) => `${val} грн`,
    toDisplayAmount: (val) => val,
    toBaseUah: (val) => Number(val),
    t: {
      formTemplateLabel: 'Шаблон туру',
      formNoTemplate: 'Індивідуальний запит',
      daysShort: 'дн.',
      formDestinationLabel: 'Напрямок подорожі',
      formDestinationPlaceholder: 'Введіть напрямок',
      formTripTypeLabel: 'Тип відпочинку',
      formDaysLabel: 'Тривалість (днів)',
      formTouristsLabel: 'Кількість туристів',
      formBudgetLabel: 'Бюджет (грн)',
      formBudgetLabelEur: 'Бюджет (EUR)',
      formGuideCheckbox: 'Потрібен супровід гіда',
      formNotesLabel: 'Додаткові побажання',
      formNotesPlaceholder: 'Вкажіть деталі',
      formSaveBtn: 'Зберегти заявку',
      formSavingBtn: 'Збереження...',
      formCancelBtn: 'Скасувати',
      errDestination: 'Вкажіть коректний напрямок',
      errDays: 'Некоректна кількість днів',
      errTourists: 'Некоректна кількість туристів',
      errBudget: (_t, _d, min) => `Мінімальний бюджет: ${min}`,
      errGuideRequired: 'Для активного туру або групи від 5 осіб гід обов’язковий',
      errNotes: 'Додайте коментар (мін. 5 символів)',
    },
  }),
}));

describe('RequestForm — валідація та крос-валідація заявки', () => {
  test('блокує відправлення форми при порожніх обов’язкових полях', () => {
    const handleSubmit = vi.fn();
    render(<RequestForm onSubmit={handleSubmit} onCancel={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /зберегти заявку/i }));

    expect(handleSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Вкажіть коректний напрямок')).toBeTruthy();
    expect(screen.getByText('Додайте коментар (мін. 5 символів)')).toBeTruthy();
  });

  test('вимагає супровід гіда для групи від 5 осіб (крос-валідація)', () => {
    const handleSubmit = vi.fn();
    render(<RequestForm onSubmit={handleSubmit} onCancel={vi.fn()} />);

    fireEvent.change(screen.getByLabelText('Напрямок подорожі'), {
      target: { name: 'destination', value: 'Карпати, Говерла' },
    });
    fireEvent.change(screen.getByLabelText('Кількість туристів'), {
      target: { name: 'touristsCount', value: '5' },
    });
    fireEvent.change(screen.getByLabelText('Додаткові побажання'), {
      target: { name: 'notes', value: 'Потрібен трансфер із вокзалу' },
    });

    fireEvent.click(screen.getByRole('button', { name: /зберегти заявку/i }));

    expect(handleSubmit).not.toHaveBeenCalled();
    expect(
      screen.getByText('Для активного туру або групи від 5 осіб гід обов’язковий')
    ).toBeTruthy();
  });

  test('успішно відправляє валідну форму заявки', async () => {
    const handleSubmit = vi.fn().mockResolvedValue({});
    render(<RequestForm onSubmit={handleSubmit} onCancel={vi.fn()} />);

    fireEvent.change(screen.getByLabelText('Напрямок подорожі'), {
      target: { name: 'destination', value: 'Львівський вікенд' },
    });
    fireEvent.change(screen.getByLabelText('Додаткові побажання'), {
      target: { name: 'notes', value: 'Бажано готель у центрі міста' },
    });

    fireEvent.click(screen.getByRole('button', { name: /зберегти заявку/i }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledTimes(1);
    });
  });
});
/* global globalThis */
/// <reference types="jest" />
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { Matcher } from 'react-day-picker';

/**
 * Pins `new Date()` (no args) to 15/06/2025 for the whole test file, so the
 * tests do not depend on the day they run: on the 1st there is no earlier day
 * in the month to be disabled, and on the 30/31 TODAY ± 1 crosses the month.
 * Other Date uses (parsing, Date.now, timers) stay real so waitFor and
 * setTimeout-based behavior keeps working.
 */
export function pinToday(): void {
  const RealDate = globalThis.Date;
  const FIXED_NOW_MS = new RealDate(2025, 5, 15, 12, 0, 0).getTime();

  class PinnedDate extends RealDate {
    constructor(...args: unknown[]) {
      if (args.length === 0) {
        super(FIXED_NOW_MS);
      } else {
        // @ts-expect-error - forwarding variadic args to Date constructor
        super(...args);
      }
    }
  }

  (globalThis as { Date: DateConstructor }).Date =
    PinnedDate as DateConstructor;

  afterAll(() => {
    (globalThis as { Date: DateConstructor }).Date = RealDate;
  });
}

/**
 * Helper para encontrar e clicar em um dia desabilitado no calendário
 */
export function clickDisabledDay(): void {
  const calendar = screen.getByTestId('datepicker-calendar');
  const disabledDays = calendar.querySelectorAll('.ods-date__disabled');

  expect(disabledDays.length).toBeGreaterThan(0);

  const firstDisabledDay = disabledDays[0];
  expect(firstDisabledDay).not.toBeNull();

  const clickableElement =
    (firstDisabledDay as HTMLElement).querySelector('button') ||
    (firstDisabledDay as HTMLElement);
  fireEvent.click(clickableElement);
}

/**
 * Helper para abrir o calendário clicando no input
 */
export function openCalendar(inputTestId = 'datepicker-input-1'): void {
  const input = screen.getByTestId(inputTestId);
  fireEvent.click(input);
  expect(screen.getByTestId('datepicker-calendar')).toBeInTheDocument();
}

/**
 * Helper para verificar se o tooltip aparece com a mensagem esperada
 */
export async function expectTooltipToAppear(
  message: string,
  timeout = 3000
): Promise<void> {
  await waitFor(
    () => {
      const tooltip = screen.getByTestId('datepicker-disabled-tooltip');
      expect(tooltip).toBeInTheDocument();
      expect(tooltip).toHaveTextContent(message);
    },
    { timeout }
  );
}

/**
 * Helper para verificar se o tooltip não aparece
 */
export function expectTooltipNotToAppear(): void {
  expect(
    screen.queryByTestId('datepicker-disabled-tooltip')
  ).not.toBeInTheDocument();
}

/**
 * Helper para verificar se o tooltip não aparece (versão assíncrona com waitFor)
 */
export async function expectTooltipNotToAppearAsync(): Promise<void> {
  await waitFor(() => {
    expect(
      screen.queryByTestId('datepicker-disabled-tooltip')
    ).not.toBeInTheDocument();
  });
}

export const commonDisabledDaysProps = {
  get disabledDays(): Matcher[] {
    return [{ before: new Date() }] as Matcher[];
  },
  disabledDaysMessage: 'Este dia está bloqueado',
};

export function getFirstDisabledDate(): Date {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), 1);
}

/** Mensagem para o primeiro dia desabilitado nos testes de lista */
export const LIST_DISABLED_MESSAGE = 'Feriado municipal';

export function makeDisabledDaysListProps(): {
  disabledDays: Matcher[];
  disabledDaysMessage: { date: Date; message: string }[];
} {
  return {
    disabledDays: [{ before: new Date() }] as Matcher[],
    disabledDaysMessage: [
      { date: getFirstDisabledDate(), message: LIST_DISABLED_MESSAGE },
    ],
  };
}

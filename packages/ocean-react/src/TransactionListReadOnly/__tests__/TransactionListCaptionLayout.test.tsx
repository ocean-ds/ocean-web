import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import TransactionListReadOnly from '../TransactionListReadOnly';
import TransactionListExpandable from '../../TransactionListExpandable';
import TransactionListChildReadOnly from '../../TransactionListChildReadOnly';

const UR_CODE = 'a3f1c9e2-7b4d-4e8a-9c21-5d6f0b8e1a27';
const content = {
  title: 'Installment 1 of 3',
  description: 'Due Oct 15',
  caption: UR_CODE,
};
const icon = <svg data-testid="leading-icon" />;
const TAG = { label: 'Processing', type: 'neutral' as const };

const captionRow = (): HTMLElement | null =>
  document.querySelector('.ods-transaction-list__caption-row');
const textColumn = (): HTMLElement =>
  document.querySelector('.ods-content-list') as HTMLElement;

describe('captionLayout — Transaction List Read Only', () => {
  test('inline (default) keeps the caption in the text column, with the tag and the info', () => {
    const { container, rerender } = render(
      <TransactionListReadOnly
        content={content}
        amount={{ value: 'R$ 6.819,33', tag: TAG, info: 'Net amount' }}
        icon={icon}
      />
    );
    const markup = container.innerHTML;

    expect(textColumn()).toHaveTextContent(UR_CODE);
    expect(captionRow()).not.toBeInTheDocument();
    expect(screen.getByTestId('transaction-list-read-only')).not.toHaveClass(
      'ods-transaction-list--caption-full-width'
    );
    expect(document.querySelector('.ods-tag')).toBeInTheDocument();
    expect(screen.getByText('Net amount')).toBeInTheDocument();

    rerender(
      <TransactionListReadOnly
        content={content}
        amount={{ value: 'R$ 6.819,33', tag: TAG, info: 'Net amount' }}
        icon={icon}
        captionLayout="inline"
      />
    );
    expect(container.innerHTML).toBe(markup);
  });

  test('full-width renders the caption outside the text column, in full, after the row', () => {
    render(
      <TransactionListReadOnly
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        captionLayout="full-width"
      />
    );
    const root = screen.getByTestId('transaction-list-read-only');
    const row = screen.getByTestId('transaction-list-caption');
    const caption = screen.getByText(UR_CODE);

    expect(root).toHaveClass('ods-transaction-list--caption-full-width');
    expect(textColumn()).not.toHaveTextContent(UR_CODE);
    expect(row).toContainElement(caption);
    expect(row.parentElement).toBe(root);
    expect(row.previousElementSibling).toHaveClass(
      'ods-transaction-list__main'
    );
    expect(caption).toHaveClass(
      'ods-typography__captionbold',
      'ods-transaction-list__caption'
    );
    expect(caption.closest('.ods-content-list')).toBeNull();
    // Reading order: title, description, amount, caption.
    expect(root).toHaveTextContent(
      `Installment 1 of 3Due Oct 15R$ 6.819,33${UR_CODE}`
    );
  });

  test('full-width: without icon there is no leading slot; with icon the caption aligns with the text', () => {
    const { rerender } = render(
      <TransactionListReadOnly
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        captionLayout="full-width"
      />
    );
    expect(
      document.querySelector('.ods-transaction-list__caption-leading')
    ).toBeNull();

    rerender(
      <TransactionListReadOnly
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        captionLayout="full-width"
        icon={icon}
      />
    );
    const leading = document.querySelector(
      '.ods-transaction-list__caption-leading'
    );
    expect(leading).toBeInTheDocument();
    expect(leading).toHaveAttribute('aria-hidden');
    expect(leading?.nextElementSibling).toHaveTextContent(UR_CODE);
  });

  test('full-width never renders the tag nor the info, even when passed at runtime', () => {
    const amount = {
      value: 'R$ 6.819,33',
      type: 'positive',
      tag: TAG,
      info: 'Net amount',
    };
    render(
      <TransactionListReadOnly
        content={content}
        // Runtime guard: the type refuses `tag` and `info` with `full-width`.
        amount={amount as unknown as { value: string }}
        captionLayout="full-width"
      />
    );

    expect(document.querySelector('.ods-tag')).toBeNull();
    expect(screen.queryByText('Net amount')).not.toBeInTheDocument();
    expect(document.querySelector('.ods-amount-details__indicator')).toBeNull();
    expect(screen.getByText('R$ 6.819,33')).toHaveClass(
      'ods-amount-details__amount--positive'
    );
  });

  test('full-width keeps the amount types (strikethrough)', () => {
    render(
      <TransactionListReadOnly
        content={content}
        amount={{
          value: 'Free',
          type: 'strikethrough',
          strikethroughValue: 'R$ 89,90',
        }}
        captionLayout="full-width"
      />
    );

    expect(screen.getByText('R$ 89,90')).toHaveClass(
      'ods-amount-details__strikethrough'
    );
    expect(captionRow()).toBeInTheDocument();
  });

  test('full-width disabled uses the inactive caption color', () => {
    render(
      <TransactionListReadOnly
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        captionLayout="full-width"
        disabled
      />
    );

    expect(screen.getByText(UR_CODE)).toHaveClass(
      'ods-transaction-list__caption--inactive'
    );
  });

  test('full-width compact keeps the density modifier', () => {
    render(
      <TransactionListReadOnly
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        captionLayout="full-width"
        density="compact"
      />
    );

    expect(screen.getByTestId('transaction-list-read-only')).toHaveClass(
      'ods-transaction-list--compact',
      'ods-transaction-list--caption-full-width'
    );
    expect(screen.getByText(UR_CODE)).not.toHaveClass(
      'ods-transaction-list__caption--inactive'
    );
  });

  test('full-width loading is the same as inline loading (no caption line)', () => {
    const { container: inline } = render(
      <TransactionListReadOnly
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        icon={icon}
        loading
      />
    );
    const { container: fullWidth } = render(
      <TransactionListReadOnly
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        icon={icon}
        loading
        captionLayout="full-width"
      />
    );

    expect(fullWidth.innerHTML).toBe(inline.innerHTML);
    expect(captionRow()).toBeNull();
  });

  test('full-width without a caption renders no caption line', () => {
    render(
      <TransactionListReadOnly
        content={{ title: 'Title' }}
        amount={{ value: 'R$ 6.819,33' }}
        captionLayout="full-width"
      />
    );

    expect(captionRow()).toBeNull();
    expect(screen.getByTestId('transaction-list-read-only')).not.toHaveClass(
      'ods-transaction-list--caption-full-width'
    );
  });
});

describe('captionLayout — Transaction List Expandable', () => {
  const child = (
    <TransactionListChildReadOnly
      content={{ title: 'Child', caption: 'Child caption' }}
      amount={{ value: 'R$ 1,00' }}
      position="standalone"
    />
  );

  test('inline (default) keeps the markup of the main row', () => {
    const { container, rerender } = render(
      <TransactionListExpandable
        content={content}
        amount={{ value: 'R$ 6.819,33', tag: TAG }}
      />
    );
    const markup = container.innerHTML;

    expect(document.querySelector('.ods-list-expandable__header')).toBeNull();
    expect(captionRow()).toBeNull();

    rerender(
      <TransactionListExpandable
        content={content}
        amount={{ value: 'R$ 6.819,33', tag: TAG }}
        captionLayout="inline"
      />
    );
    expect(container.innerHTML).toBe(markup);
  });

  test('full-width puts the caption line below the button, in the same header', () => {
    render(
      <TransactionListExpandable
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        icon={icon}
        captionLayout="full-width"
      />
    );
    const button = screen.getByTestId('transaction-list-expandable-button');
    const row = screen.getByTestId('transaction-list-caption');

    expect(screen.getByTestId('transaction-list-expandable')).toHaveClass(
      'ods-list-expandable--caption-full-width'
    );
    expect(button).not.toContainElement(row);
    expect(row.previousElementSibling === button).toBe(true);
    expect(row.parentElement).toHaveClass('ods-list-expandable__header');
    expect(textColumn()).not.toHaveTextContent(UR_CODE);
    expect(
      document.querySelector('.ods-transaction-list__caption-leading')
    ).toBeInTheDocument();
    // The button stays the only control: the caption gets no role nor tab stop.
    expect(screen.getByRole('button')).toBeInTheDocument(); // getByRole throws with more than one
    expect(row).not.toHaveAttribute('role');
    expect(row).not.toHaveAttribute('tabindex');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    // Reading order: title, description, amount, then the caption.
    expect(screen.getByTestId('transaction-list-expandable')).toHaveTextContent(
      `Installment 1 of 3Due Oct 15R$ 6.819,33${UR_CODE}`
    );
  });

  describe('click on the caption', () => {
    const setupRow = (
      props: Partial<
        React.ComponentProps<typeof TransactionListExpandable>
      > = {}
    ) => {
      const onToggle = jest.fn();
      render(
        <TransactionListExpandable
          content={content}
          amount={{ value: 'R$ 6.819,33' }}
          captionLayout="full-width"
          onToggle={onToggle}
          {...(props as Record<string, unknown>)}
        />
      );
      return onToggle;
    };

    afterEach(() => window.getSelection()?.removeAllRanges());

    test('a plain click toggles the row like the button', () => {
      const onToggle = setupRow({ expanded: true });
      fireEvent.click(screen.getByText(UR_CODE));
      expect(onToggle).toHaveBeenCalledWith(false);
    });

    test('a click that ends with text selected in the caption does not toggle', () => {
      const onToggle = setupRow();
      const caption = screen.getByText(UR_CODE);
      const range = document.createRange();
      range.selectNodeContents(caption);
      window.getSelection()?.addRange(range);

      fireEvent.click(caption);
      expect(onToggle).not.toHaveBeenCalled();
    });

    test('text selected outside the caption does not block the toggle', () => {
      const onToggle = setupRow();
      const outside = document.createElement('p');
      outside.textContent = 'Elsewhere';
      document.body.appendChild(outside);
      const range = document.createRange();
      range.selectNodeContents(outside);
      window.getSelection()?.addRange(range);

      fireEvent.click(screen.getByText(UR_CODE));
      expect(onToggle).toHaveBeenCalledWith(true);
      outside.remove();
    });

    test('disabled does not toggle', () => {
      const onToggle = setupRow({ disabled: true });
      fireEvent.click(screen.getByText(UR_CODE));
      expect(onToggle).not.toHaveBeenCalled();
    });
  });

  test('full-width never renders the tag, the info nor the legacy indicator', () => {
    const flat = {
      amountTag: TAG,
      additionalData: 'Net amount',
      amountIndicator: <span>Indicator</span>,
    } as Record<string, unknown>;
    render(
      <>
        <TransactionListExpandable
          content={content}
          amount={
            {
              value: 'R$ 6.819,33',
              tag: TAG,
              info: 'Net amount',
            } as unknown as { value: string }
          }
          captionLayout="full-width"
        />
        <TransactionListExpandable
          content={content}
          amount="R$ 1.314,28"
          captionLayout="full-width"
          {...flat}
        />
      </>
    );

    expect(document.querySelector('.ods-tag')).toBeNull();
    expect(screen.queryByText('Net amount')).not.toBeInTheDocument();
    expect(screen.queryByText('Indicator')).not.toBeInTheDocument();
    expect(screen.getByText('R$ 1.314,28')).toBeInTheDocument();
    expect(screen.getAllByTestId('transaction-list-caption')).toHaveLength(2);
  });

  test('full-width applies only to the main row; child items keep the inline caption', () => {
    render(
      <TransactionListExpandable
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        captionLayout="full-width"
        expanded
      >
        {child}
      </TransactionListExpandable>
    );
    const childRow = screen.getByTestId('transaction-list-child-read-only');

    expect(screen.getByTestId('transaction-list-caption')).toBeInTheDocument();
    expect(childRow.querySelector('.ods-content-list')).toHaveTextContent(
      'Child caption'
    );
  });

  test('full-width is ignored by the flat props (no content)', () => {
    const props = {
      title: 'Title',
      caption: 'Flat caption',
      amount: 'R$ 0,00',
      captionLayout: 'full-width',
    } as unknown as React.ComponentProps<typeof TransactionListExpandable>;
    render(<TransactionListExpandable {...props} />);

    expect(captionRow()).toBeNull();
    expect(textColumn()).toHaveTextContent('Flat caption');
  });

  test('full-width loading is the same as inline loading', () => {
    const { container: inline } = render(
      <TransactionListExpandable
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        loading
      />
    );
    const { container: fullWidth } = render(
      <TransactionListExpandable
        content={content}
        amount={{ value: 'R$ 6.819,33' }}
        loading
        captionLayout="full-width"
      />
    );

    expect(fullWidth.innerHTML).toBe(inline.innerHTML);
  });

  test('full-width with content.status inactive uses the inactive caption color', () => {
    render(
      <TransactionListExpandable
        content={{ ...content, status: 'inactive' }}
        amount={{ value: 'R$ 6.819,33' }}
        captionLayout="full-width"
        disabled
      />
    );

    expect(screen.getByText(UR_CODE)).toHaveClass(
      'ods-transaction-list__caption--inactive'
    );
  });
});

describe('captionLayout — types', () => {
  test('full-width refuses the tag and the info at compile time', () => {
    const rows = (
      <>
        {/* @ts-expect-error `tag` is not available with `captionLayout="full-width"`. */}
        <TransactionListReadOnly
          content={content}
          amount={{ value: 'R$ 1,00', tag: TAG }}
          captionLayout="full-width"
        />
        {/* @ts-expect-error `info` is not available with `captionLayout="full-width"`. */}
        <TransactionListReadOnly
          content={content}
          amount={{ value: 'R$ 1,00', info: 'Net amount' }}
          captionLayout="full-width"
        />
        <TransactionListReadOnly
          content={content}
          amount={{ value: 'R$ 1,00', tag: TAG, info: 'Net amount' }}
        />
        <TransactionListReadOnly
          content={content}
          amount={{
            value: 'Free',
            type: 'strikethrough',
            strikethroughValue: 'R$ 1,00',
          }}
          captionLayout="full-width"
        />
        {/* @ts-expect-error `tag` is not available with `captionLayout="full-width"`. */}
        <TransactionListExpandable
          content={content}
          amount={{ value: 'R$ 1,00', tag: TAG }}
          captionLayout="full-width"
        />
        {/* @ts-expect-error `amountTag` is not available with `captionLayout="full-width"`. */}
        <TransactionListExpandable
          content={content}
          amount="R$ 1,00"
          amountTag={TAG}
          captionLayout="full-width"
        />
        {/* @ts-expect-error `amountIndicator` is not available with `captionLayout="full-width"`. */}
        <TransactionListExpandable
          content={content}
          amount="R$ 1,00"
          amountIndicator={<span />}
          captionLayout="full-width"
        />
        {/* @ts-expect-error `full-width` needs the `content` object. */}
        <TransactionListExpandable
          title="Title"
          amount="R$ 1,00"
          captionLayout="full-width"
        />
        <TransactionListExpandable
          content={content}
          amount="R$ 1,00"
          amountType="negative"
          captionLayout="full-width"
        />
      </>
    );

    render(rows);
    expect(screen.getAllByTestId('transaction-list-caption')).toHaveLength(7);
  });
});

import type { Meta, StoryObj } from '@storybook/react';
import TransactionListReadOnly from '../TransactionListReadOnly';
import { readOnlyArgTypes } from '../../../../../.storybook/docs-blocks/transaction-list/argTypes';
import {
  captionFullWidthRow,
  rows,
} from '../../../../../.storybook/docs-blocks/transaction-list/fixtures';
import { inList } from '../../../../../.storybook/docs-blocks/transaction-list/story-helpers';

const meta: Meta<typeof TransactionListReadOnly> = {
  title: 'Components/Lists/Transaction List/Transaction List Read Only',
  component: TransactionListReadOnly,
  decorators: [inList],
  parameters: { layout: 'centered' },
  argTypes: readOnlyArgTypes,
  args: { ...rows.supplierPayment, showDivider: false },
};

export default meta;

type Story = StoryObj<typeof TransactionListReadOnly>;

/** A statement line: content, amount and leading icon. */
export const Default: Story = {};

/** The caption on its own line below the row, in full; only the value on the right. */
export const CaptionFullWidth: Story = {
  name: 'Caption full width',
  args: { ...captionFullWidthRow, captionLayout: 'full-width' },
};

/** Without an icon, the caption starts at the row margin. */
export const CaptionFullWidthWithoutIcon: Story = {
  name: 'Caption full width without icon',
  args: {
    ...captionFullWidthRow,
    icon: undefined,
    captionLayout: 'full-width',
  },
};

/** Compact density: 8 below the caption. */
export const CaptionFullWidthCompact: Story = {
  name: 'Caption full width compact',
  args: {
    ...captionFullWidthRow,
    captionLayout: 'full-width',
    density: 'compact',
  },
};

/** Disabled: the caption takes the inactive color. */
export const CaptionFullWidthDisabled: Story = {
  name: 'Caption full width disabled',
  args: { ...captionFullWidthRow, captionLayout: 'full-width', disabled: true },
};

/** Positive amount: the amount type stays free with the caption on its own line. */
export const CaptionFullWidthPositive: Story = {
  name: 'Caption full width positive',
  args: {
    ...captionFullWidthRow,
    amount: { ...captionFullWidthRow.amount, type: 'positive' },
    captionLayout: 'full-width',
  },
};

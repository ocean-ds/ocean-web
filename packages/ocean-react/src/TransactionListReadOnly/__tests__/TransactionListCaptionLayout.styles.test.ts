/**
 * @jest-environment node
 */
import path from 'path';
import { compileString } from 'sass';

describe('Transaction List caption full width layout', () => {
  const nodeModules = path.resolve(
    require.resolve('@useblu/ocean-tokens/package.json'),
    '../../..'
  );
  const oceanCore = path.resolve(__dirname, '../../../../ocean-core/src');
  const tokens = `@import '@useblu/ocean-tokens/web/tokens';`;
  const options = { loadPaths: [nodeModules, oceanCore] };
  /** Resolved value of an Ocean token, such as `spacing-inline-xs`. */
  const token = (name: string): string =>
    compileString(`${tokens} a { b: $${name}; }`, options).css.match(
      /b:\s*([^;]+);/
    )?.[1] as string;
  const { css } = compileString(
    [
      tokens,
      `@import 'utils/list-blend';`,
      `@import 'components/amount-details';`,
      `@import 'components/transaction-list';`,
      `@import 'components/list-expandable';`,
    ].join(' '),
    options
  );
  const declaration = (property: string, value: string): string =>
    `${property}: ${value};`;

  const rule = (selector: string): string => {
    const match = css.match(
      new RegExp(
        `(?:^|\\n|,\\s*)${selector.replace(
          /[.\-()>]/g,
          '\\$&'
        )}\\s*(?:,[^{]*)?\\{([^}]*)\\}`
      )
    );
    return match ? match[1] : '';
  };

  test('the caption wraps in full: no line clamp, breaks codes without spaces', () => {
    const caption = rule('.ods-transaction-list__caption');
    expect(caption).toMatch(/overflow-wrap:\s*anywhere/);
    expect(caption).toMatch(/min-width:\s*0/);
    expect(caption).not.toMatch(/line-clamp|text-overflow|white-space/);
  });

  test('caption line spacing: 4 above, 16 below (8 compact), 16 on the sides, 12 after the leading slot', () => {
    const row = rule('.ods-transaction-list__caption-row');
    expect(row).toContain(
      declaration(
        'padding',
        `${token('spacing-stack-xxxs')} ${token('spacing-inline-xs')} ${token(
          'spacing-stack-xs'
        )}`
      )
    );
    expect(row).toContain(
      declaration('gap', token('spacing-inline-xxs-extra'))
    );
    expect(
      rule('.ods-transaction-list--compact .ods-transaction-list__caption-row')
    ).toContain(declaration('padding-bottom', token('spacing-stack-xxs')));
    expect(rule('.ods-transaction-list__caption-leading')).toContain(
      declaration('width', token('spacing-inline-sm'))
    );
  });

  test('the main row gives its bottom padding to the caption line', () => {
    expect(
      rule(
        '.ods-transaction-list--caption-full-width > .ods-transaction-list__main'
      )
    ).toContain(declaration('padding-bottom', '0'));
    expect(
      rule(
        '.ods-list-expandable--caption-full-width.ods-list-expandable > .ods-list-expandable__header > .ods-list-expandable__main'
      )
    ).toContain(declaration('padding-bottom', '0'));
  });

  test('Expandable: the header carries the hover of the row and of the caption, the button drops its own', () => {
    const header =
      '.ods-list-expandable--caption-full-width.ods-list-expandable > .ods-list-expandable__header';
    const blend = rule(`${header}:hover`);
    expect(blend).toContain(
      declaration('background-color', token('color-interface-light-up'))
    );
    expect(blend).toContain(declaration('mix-blend-mode', 'multiply'));
    const button = rule(`${header} > .ods-list-expandable__main:hover`);
    expect(button).toContain(declaration('background-color', 'transparent'));
    expect(button).toContain(declaration('mix-blend-mode', 'normal'));
  });

  test('in the Expandable the caption line follows the 8 gap of the main row', () => {
    expect(
      rule('.ods-list-expandable__header .ods-transaction-list__caption-row')
    ).toContain(declaration('gap', token('spacing-stack-xxs')));
  });

  test('caption colors: Interface/Dark/Down, Interface/Dark/Up when inactive', () => {
    expect(rule('.ods-transaction-list__caption')).toContain(
      declaration('color', token('color-interface-dark-down'))
    );
    expect(rule('.ods-transaction-list__caption--inactive')).toContain(
      declaration('color', token('color-interface-dark-up'))
    );
  });
});

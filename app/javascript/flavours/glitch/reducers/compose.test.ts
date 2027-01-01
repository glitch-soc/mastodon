import { fromJS } from 'immutable';

import { COMPOSE_REPLY } from '@/flavours/glitch/actions/compose';

import { composeReducer } from './compose';

describe('composeReducer replying to a content warning', () => {
  it.each([
    { prependCWRe: true, warning: 'A warning', expected: 're: A warning' },
    { prependCWRe: false, warning: 'A warning', expected: 'A warning' },
    { prependCWRe: true, warning: 'Re: A warning', expected: 'Re: A warning' },
    { prependCWRe: true, warning: 'RE A warning', expected: 'RE A warning' },
    {
      prependCWRe: true,
      warning: 'reasonable warning',
      expected: 're: reasonable warning',
    },
    { prependCWRe: true, warning: '', expected: '' },
    { prependCWRe: false, warning: '', expected: '' },
  ])(
    'sets the reply warning to "$expected" when prependCWRe=$prependCWRe and warning="$warning"',
    ({ prependCWRe, warning, expected }) => {
      const status = fromJS({
        id: '1',
        account: { id: '2', acct: 'example' },
        mentions: [],
        visibility: 'public',
        spoiler_text: warning,
      });
      const previousState = composeReducer(undefined, { type: '@@test/init' })
        .set('spoiler', true)
        .set('spoiler_text', 'Previous warning');

      const state = composeReducer(previousState, {
        type: COMPOSE_REPLY,
        status,
        prependCWRe,
      });

      expect(state.get('spoiler_text')).toBe(expected);
      expect(state.get('spoiler')).toBe(warning.length > 0);
    },
  );
});

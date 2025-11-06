import { simpleCalculator, Action } from './index';

describe('simpleCalculator', () => {
  const testCases = [
    { a: 1, b: 2, action: Action.Add, expected: 3 },
    { a: 2, b: 2, action: Action.Add, expected: 4 },
    { a: 3, b: 2, action: Action.Add, expected: 5 },
    { a: 0, b: 5, action: Action.Add, expected: 5 },
    { a: -1, b: 1, action: Action.Add, expected: 0 },
    
    { a: 5, b: 2, action: Action.Subtract, expected: 3 },
    { a: 10, b: 4, action: Action.Subtract, expected: 6 },
    { a: 0, b: 5, action: Action.Subtract, expected: -5 },
    { a: 5, b: 5, action: Action.Subtract, expected: 0 },

    { a: 2, b: 3, action: Action.Multiply, expected: 6 },
    { a: 5, b: 4, action: Action.Multiply, expected: 20 },
    { a: 0, b: 10, action: Action.Multiply, expected: 0 },
    { a: -2, b: 3, action: Action.Multiply, expected: -6 },
    
    { a: 10, b: 2, action: Action.Divide, expected: 5 },
    { a: 20, b: 4, action: Action.Divide, expected: 5 },
    { a: 9, b: 3, action: Action.Divide, expected: 3 },
    { a: 0, b: 5, action: Action.Divide, expected: 0 },
    
    { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
    { a: 3, b: 2, action: Action.Exponentiate, expected: 9 },
    { a: 5, b: 0, action: Action.Exponentiate, expected: 1 },
    { a: 2, b: 4, action: Action.Exponentiate, expected: 16 },
  ];

  test.each(testCases)(
    'should return $expected when $a $action $b',
    ({ a, b, action, expected }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBe(expected);
    }
  );

  const invalidCases = [
    { a: 'string', b: 2, action: Action.Add, expected: null },
    { a: 5, b: null, action: Action.Add, expected: null },
    { a: undefined, b: 5, action: Action.Subtract, expected: null },
    { a: 5, b: 3, action: 'invalid', expected: null },
    { a: true, b: 3, action: Action.Multiply, expected: null },
  ];

  test.each(invalidCases)(
    'should return null for invalid inputs: a=$a, b=$b, action=$action',
    ({ a, b, action, expected }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBe(expected);
    }
  );
});

import { throwError, throwCustomError, resolveValue, MyAwesomeError, rejectCustomError } from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    const value = 'test value';
    await expect(resolveValue(value)).resolves.toBe(value);
  });

  test('should resolve with number', async () => {
    const value = 42;
    const result = await resolveValue(value);
    expect(result).toBe(value);
  });

  test('should resolve with object', async () => {
    const value = { key: 'value' };
    await expect(resolveValue(value)).resolves.toEqual(value);
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    const errorMessage = 'Custom error message';
    expect(() => throwError(errorMessage)).toThrow(errorMessage);
  });

  test('should throw error with default message if message is not provided', () => {
    expect(() => throwError()).toThrow('Oops!');
  });

  test('should throw Error instance', () => {
    expect(() => throwError('test')).toThrow(Error);
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    expect(() => throwCustomError()).toThrow(MyAwesomeError);
  });

  test('should throw error with correct message', () => {
    expect(() => throwCustomError()).toThrow('This is my awesome custom error!');
  });

  test('should throw instance of Error', () => {
    expect(() => throwCustomError()).toThrow(Error);
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    await expect(rejectCustomError()).rejects.toThrow(MyAwesomeError);
  });

  test('should reject with correct error message', async () => {
    await expect(rejectCustomError()).rejects.toThrow('This is my awesome custom error!');
  });

  test('should reject with Error instance', async () => {
    await expect(rejectCustomError()).rejects.toThrow(Error);
  });
});

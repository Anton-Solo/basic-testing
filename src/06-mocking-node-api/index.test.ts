import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { join } from 'path';

jest.mock('fs');
jest.mock('fs/promises');
jest.mock('path');

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    const callback = jest.fn();
    const timeout = 1000;
    
    jest.spyOn(global, 'setTimeout');
    
    doStuffByTimeout(callback, timeout);
    
    expect(setTimeout).toHaveBeenCalledWith(callback, timeout);
  });

  test('should call callback only after timeout', () => {
    const callback = jest.fn();
    const timeout = 1000;
    
    doStuffByTimeout(callback, timeout);
    
    expect(callback).not.toHaveBeenCalled();
    
    jest.advanceTimersByTime(timeout);
    
    expect(callback).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const callback = jest.fn();
    const interval = 1000;
    
    jest.spyOn(global, 'setInterval');
    
    doStuffByInterval(callback, interval);
    
    expect(setInterval).toHaveBeenCalledWith(callback, interval);
  });

  test('should call callback multiple times after multiple intervals', () => {
    const callback = jest.fn();
    const interval = 1000;
    
    doStuffByInterval(callback, interval);
    
    expect(callback).not.toHaveBeenCalled();
    
    jest.advanceTimersByTime(interval);
    expect(callback).toHaveBeenCalledTimes(1);
    
    jest.advanceTimersByTime(interval);
    expect(callback).toHaveBeenCalledTimes(2);
    
    jest.advanceTimersByTime(interval);
    expect(callback).toHaveBeenCalledTimes(3);
  });
});

describe('readFileAsynchronously', () => {
  test('should call join with pathToFile', async () => {
    const pathToFile = 'test.txt';
    const mockJoin = join as jest.MockedFunction<typeof join>;
    const mockExistsSync = existsSync as jest.MockedFunction<typeof existsSync>;
    
    mockJoin.mockReturnValue('/mocked/path/test.txt');
    mockExistsSync.mockReturnValue(false);
    
    await readFileAsynchronously(pathToFile);
    
    expect(mockJoin).toHaveBeenCalled();
  });

  test('should return null if file does not exist', async () => {
    const pathToFile = 'non-existent.txt';
    const mockExistsSync = existsSync as jest.MockedFunction<typeof existsSync>;
    const mockJoin = join as jest.MockedFunction<typeof join>;
    
    mockJoin.mockReturnValue('/mocked/path/non-existent.txt');
    mockExistsSync.mockReturnValue(false);
    
    const result = await readFileAsynchronously(pathToFile);
    
    expect(result).toBeNull();
  });

  test('should return file content if file exists', async () => {
    const pathToFile = 'existing.txt';
    const fileContent = 'File content here';
    const mockExistsSync = existsSync as jest.MockedFunction<typeof existsSync>;
    const mockReadFile = readFile as jest.MockedFunction<typeof readFile>;
    const mockJoin = join as jest.MockedFunction<typeof join>;
    
    mockJoin.mockReturnValue('/mocked/path/existing.txt');
    mockExistsSync.mockReturnValue(true);
    mockReadFile.mockResolvedValue(Buffer.from(fileContent));
    
    const result = await readFileAsynchronously(pathToFile);
    
    expect(result).toBe(fileContent);
    expect(mockReadFile).toHaveBeenCalledWith('/mocked/path/existing.txt');
  });
});

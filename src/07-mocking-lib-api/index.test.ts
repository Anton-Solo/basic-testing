import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: (fn: any) => fn,
}));

describe('throttledGetDataFromApi', () => {
  const mockedAxios = axios as jest.Mocked<typeof axios>;
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should create instance with provided base url', async () => {
    const mockGet = jest.fn().mockResolvedValue({ data: {} });
    const mockCreate = jest.fn().mockReturnValue({
      get: mockGet,
    });
    
    mockedAxios.create = mockCreate;
    
    await throttledGetDataFromApi('/posts');
    
    expect(mockCreate).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const relativePath = '/users/1';
    const mockGet = jest.fn().mockResolvedValue({ data: {} });
    
    mockedAxios.create.mockReturnValue({
      get: mockGet,
    } as any);
    
    await throttledGetDataFromApi(relativePath);
    
    expect(mockGet).toHaveBeenCalledWith(relativePath);
  });

  test('should return response data', async () => {
    const relativePath = '/posts/1';
    const responseData = { id: 1, title: 'Test Post', body: 'Test body' };
    const mockGet = jest.fn().mockResolvedValue({ data: responseData });
    
    mockedAxios.create.mockReturnValue({
      get: mockGet,
    } as any);
    
    const result = await throttledGetDataFromApi(relativePath);
    
    expect(result).toEqual(responseData);
  });
});

const MOCK_API_ENDPOINT = '/mock-expenses.json';

/**
 * Fetches initial expense records from the mock JSON API endpoint.
 * Simulates realistic network latency and supports request cancellation via AbortSignal.
 */
export async function fetchMockExpenses({ signal } = {}) {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, 450);
    if (signal) {
      signal.addEventListener(
        'abort',
        () => {
          clearTimeout(timer);
          reject(new DOMException('Request aborted', 'AbortError'));
        },
        { once: true }
      );
    }
  });

  const response = await fetch(MOCK_API_ENDPOINT, { signal });
  if (!response.ok) {
    throw new Error(`Mock API responded with status ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Unexpected mock API payload format');
  }

  return data;
}

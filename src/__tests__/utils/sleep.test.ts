import sleep from '../../utils/sleep';

describe('sleep', () => {
  it('should resolve after specified milliseconds', async () => {
    const startTime = Date.now();
    const delay = 100;

    await sleep(delay);

    const endTime = Date.now();
    const elapsed = endTime - startTime;

    // 실제 지연 시간이 예상 시간과 비슷한지 확인 (약간의 오차 허용)
    expect(elapsed).toBeGreaterThanOrEqual(delay);
    expect(elapsed).toBeLessThan(delay + 50); // 50ms 오차 허용
  });

  it('should resolve immediately with 0 milliseconds', async () => {
    const startTime = Date.now();

    await sleep(0);

    const endTime = Date.now();
    const elapsed = endTime - startTime;

    // 거의 즉시 실행되어야 함
    expect(elapsed).toBeLessThan(10);
  });

  it('should return a promise', () => {
    const result = sleep(10);
    expect(result).toBeInstanceOf(Promise);
  });

  it('should handle multiple concurrent sleeps', async () => {
    const startTime = Date.now();

    // 병렬로 여러 sleep 실행
    await Promise.all([sleep(50), sleep(100), sleep(75)]);

    const endTime = Date.now();
    const elapsed = endTime - startTime;

    // 가장 긴 sleep(100)이 완료될 때까지 대기
    expect(elapsed).toBeGreaterThanOrEqual(100);
    expect(elapsed).toBeLessThan(150);
  });
});

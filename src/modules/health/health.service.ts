export class HealthService {
  async check(): Promise<string> {
    return 'ok';
  }
}

export class CoreIntegration {
  async sendToCore(payload: any): Promise<void> {
    console.log('[CoreIntegration] simulated sendToCore. policyNumber:', payload?.policyNumber);
  }
}
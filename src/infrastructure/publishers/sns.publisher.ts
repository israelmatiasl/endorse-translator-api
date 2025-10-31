export class SnsPublisher {
  async publish(message: any): Promise<void> {
    console.log('[SnsPublisher] simulated publish. keys:', Object.keys(message || {}));
  }
}
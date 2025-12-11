class Logger {
  info(message: string, data?: any): void {
    console.log(`[INFO] ${message}`, data || '');
  }

  success(message: string): void {
    console.log(`✓ ${message}`);
  }

  error(message: string, error?: any): void {
    console.error(`[ERROR] ${message}`, error || '');
  }

  test(testName: string): void {
    console.log(`\n${'='.repeat(70)}`);
    console.log(`  ${testName}`);
    console.log('='.repeat(70));
  }

  step(stepName: string): void {
    console.log(`  → ${stepName}`);
  }

  debug(message: string, data?: any): void {
    if (process.env.DEBUG === 'true') {
      console.log(`[DEBUG] ${message}`, data || '');
    }
  }
}

export default new Logger();
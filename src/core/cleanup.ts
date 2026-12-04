export type Cleanup = () => void;

export class CleanupRegistry {
  private cleanups: Cleanup[] = [];

  add(cleanup: Cleanup): Cleanup {
    this.cleanups.push(cleanup);
    return cleanup;
  }

  run(): void {
    for (const cleanup of this.cleanups.splice(0)) {
      cleanup();
    }
  }
}

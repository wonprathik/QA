import { Page } from '@playwright/test'

const STORAGE_KEY = 'kanban-tasks'

export class BasePage {
  constructor(protected readonly page: Page) {}

  async open(path = '/'): Promise<void> {
    await this.page.goto(path)
  }

  // Ensures every test starts from a clean, empty board regardless of what
  // ran before it, since the app persists state to the browser's localStorage.
  async resetAppState(): Promise<void> {
    await this.page.goto('/')
    await this.page.evaluate((key) => window.localStorage.removeItem(key), STORAGE_KEY)
    await this.page.reload()
  }

  async getPersistedTasks<T = unknown>(): Promise<T[]> {
    return this.page.evaluate(
      (key) => JSON.parse(window.localStorage.getItem(key) || '[]'),
      STORAGE_KEY,
    )
  }
}

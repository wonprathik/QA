import { test, expect } from '../fixtures/testFixtures'
import { readTestData } from '../utils/dataReader'
import type { Priority } from '../pages/TaskModalPage'

const priorities = readTestData<Priority[]>('priorityFilter.data.json')

const TITLES_BY_PRIORITY: Record<Priority, string> = {
  low: 'Low task',
  medium: 'Medium task',
  high: 'High task',
}

test.describe('TC08 - Priority filter (data-driven)', () => {
  test.beforeEach(async ({ boardPage, taskModal }) => {
    for (const [priority, title] of Object.entries(TITLES_BY_PRIORITY) as [Priority, string][]) {
      await boardPage.clickAddTask('todo')
      await taskModal.createTask({ title, priority })
    }
  })

  for (const priority of priorities) {
    test(`Filtering by "${priority}" priority shows only ${priority}-priority tasks`, async ({ boardPage }) => {
      await boardPage.priorityFilter.selectOption(priority)

      for (const [p, title] of Object.entries(TITLES_BY_PRIORITY) as [Priority, string][]) {
        if (p === priority) {
          await expect(boardPage.cardByTitle(title)).toBeVisible()
        } else {
          await expect(boardPage.cardByTitle(title)).toHaveCount(0)
        }
      }
    })
  }
})

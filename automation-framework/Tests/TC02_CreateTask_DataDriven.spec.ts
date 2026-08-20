import { test, expect } from '../fixtures/testFixtures'
import { readTestData } from '../utils/dataReader'
import type { Priority } from '../pages/TaskModalPage'

interface CreateTaskData {
  testCase: string
  title: string
  description?: string
  priority?: Priority
  tags?: string
  dueDate?: string
}

const dataset = readTestData<CreateTaskData[]>('createTask.data.json')

test.describe('TC02 - Create a task with title, description, priority, tags, due date (data-driven)', () => {
  for (const data of dataset) {
    test(`Create task -> ${data.testCase}`, async ({ boardPage, taskModal }) => {
      await boardPage.clickAddTask('todo')
      await taskModal.createTask(data)

      const card = boardPage.cardByTitle(data.title)
      await expect(card).toBeVisible()
      await expect(card.getByTestId('task-title')).toHaveText(data.title)

      if (data.description) {
        await expect(card.getByTestId('task-description')).toHaveText(data.description)
      }
      if (data.priority) {
        await expect(card).toHaveAttribute('data-task-priority', data.priority)
      }
      if (data.tags) {
        const expectedTags = data.tags.split(',').map((t) => t.trim())
        for (const tag of expectedTags) {
          await expect(card.getByTestId('task-tag').filter({ hasText: tag })).toBeVisible()
        }
      }
      if (data.dueDate) {
        await expect(card.getByTestId('task-due-date')).toBeVisible()
      }
    })
  }
})

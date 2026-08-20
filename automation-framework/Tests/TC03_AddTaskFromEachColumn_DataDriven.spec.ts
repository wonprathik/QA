import { test, expect } from '../fixtures/testFixtures'
import { readTestData } from '../utils/dataReader'
import type { ColumnStatus } from '../pages/BoardPage'

interface AddFromColumnData {
  column: ColumnStatus
  title: string
}

const dataset = readTestData<AddFromColumnData[]>('addFromColumn.data.json')

test.describe('TC03 - "+" icon creates a task directly in its own column (data-driven, regression for BUG-001)', () => {
  for (const data of dataset) {
    test(`"+" on the "${data.column}" column creates a task with status "${data.column}"`, async ({
      boardPage,
      taskModal,
    }) => {
      await expect(boardPage.addTaskButton(data.column)).toBeVisible()
      await boardPage.clickAddTask(data.column)
      await taskModal.createTask({ title: data.title })

      const card = boardPage.column(data.column).getByTestId('task-card').filter({ hasText: data.title })
      await expect(card).toBeVisible()
      await expect(card).toHaveAttribute('data-task-status', data.column)
    })
  }
})

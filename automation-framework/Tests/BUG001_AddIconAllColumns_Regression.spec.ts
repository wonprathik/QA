import { test, expect } from '../fixtures/testFixtures'
import type { ColumnStatus } from '../pages/BoardPage'

const STATUSES: ColumnStatus[] = ['todo', 'in-progress', 'completed']

test.describe('BUG-001 regression - "+" icon present, aligned, and functional on every column', () => {
  test('The "+" icon is visible and sits at the same header position on To Do, In Progress, and Completed', async ({
    boardPage,
  }) => {
    const positions: { x: number; y: number }[] = []

    for (const status of STATUSES) {
      const button = boardPage.addTaskButton(status)
      await expect(button).toBeVisible()
      const box = await button.boundingBox()
      if (!box) throw new Error(`No bounding box for "+" button in column "${status}"`)
      positions.push({ x: box.x, y: box.y })
    }

    expect(positions[0].y).toBe(positions[1].y)
    expect(positions[1].y).toBe(positions[2].y)
  })

  for (const status of STATUSES) {
    test(`Clicking "+" on the "${status}" column creates the task directly in that column`, async ({
      boardPage,
      taskModal,
    }) => {
      await boardPage.clickAddTask(status)
      await taskModal.createTask({ title: `Created from ${status}` })

      const card = boardPage.column(status).getByTestId('task-card').filter({ hasText: `Created from ${status}` })
      await expect(card).toBeVisible()
      await expect(card).toHaveAttribute('data-task-status', status)
    })
  }
})

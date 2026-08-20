import { test, expect } from '../fixtures/testFixtures'

test.describe('TC01 - Default Kanban board layout', () => {
  test('Board loads with exactly three columns: To Do, In Progress, Completed, each starting empty', async ({
    boardPage,
    page,
  }) => {
    await expect(boardPage.column('todo')).toBeVisible()
    await expect(boardPage.column('in-progress')).toBeVisible()
    await expect(boardPage.column('completed')).toBeVisible()
    await expect(page.getByTestId('column')).toHaveCount(3)

    await expect(boardPage.taskCount('todo')).toHaveText('0')
    await expect(boardPage.taskCount('in-progress')).toHaveText('0')
    await expect(boardPage.taskCount('completed')).toHaveText('0')
  })
})

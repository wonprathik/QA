import { test, expect } from '../fixtures/testFixtures'

test.describe('TC15 - Tasks persist across a page reload (localStorage)', () => {
  test('A created task is still on the board after reloading the page', async ({ page, boardPage, taskModal }) => {
    await boardPage.clickAddTask('in-progress')
    await taskModal.createTask({ title: 'Persisted task', priority: 'medium' })

    await page.reload()

    const card = boardPage.column('in-progress').getByTestId('task-card').filter({ hasText: 'Persisted task' })
    await expect(card).toBeVisible()
    await expect(card).toHaveAttribute('data-task-status', 'in-progress')
  })
})

import { test, expect } from '../fixtures/testFixtures'

test.describe('TC07 - Search filter', () => {
  test('Search narrows the board to tasks matching title or description', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Buy groceries', description: 'Milk and eggs' })
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Write report' })

    await boardPage.searchInput.fill('groceries')
    await expect(boardPage.cardByTitle('Buy groceries')).toBeVisible()
    await expect(boardPage.cardByTitle('Write report')).toHaveCount(0)

    await boardPage.clearFiltersButton.click()
    await expect(boardPage.cardByTitle('Write report')).toBeVisible()
  })

  test('Search matches on description text too, not just the title', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Task one', description: 'Contains a unique phrase' })
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Task two', description: 'Nothing special' })

    await boardPage.searchInput.fill('unique phrase')
    await expect(boardPage.cardByTitle('Task one')).toBeVisible()
    await expect(boardPage.cardByTitle('Task two')).toHaveCount(0)
  })
})

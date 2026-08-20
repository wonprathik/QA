import { test, expect } from '../fixtures/testFixtures'

test.describe('TC10 - Combined search + priority + tag filters use AND logic', () => {
  test('All active filters must match simultaneously, not any one of them', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Urgent high task', priority: 'high', tags: 'urgent' })
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Urgent low task', priority: 'low', tags: 'urgent' })
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Calm high task', priority: 'high', tags: 'calm' })

    await boardPage.priorityFilter.selectOption('high')
    await boardPage.tagFilter.selectOption('urgent')

    await expect(boardPage.cardByTitle('Urgent high task')).toBeVisible()
    await expect(boardPage.cardByTitle('Urgent low task')).toHaveCount(0)
    await expect(boardPage.cardByTitle('Calm high task')).toHaveCount(0)
  })
})

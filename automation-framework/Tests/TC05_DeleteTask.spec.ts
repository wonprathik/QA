import { test, expect } from '../fixtures/testFixtures'

test.describe('TC05 - Delete a task', () => {
  test('Deleting a task from the edit modal removes it from the board', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Task to delete' })
    await expect(boardPage.cardByTitle('Task to delete')).toBeVisible()

    await boardPage.openCard('Task to delete')
    await taskModal.delete()

    await expect(boardPage.cardByTitle('Task to delete')).toHaveCount(0)
    await expect(boardPage.taskCount('todo')).toHaveText('0')
  })

  test('Deleting one task does not affect other tasks in the same column', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Keep this one' })
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Remove this one' })

    await boardPage.openCard('Remove this one')
    await taskModal.delete()

    await expect(boardPage.cardByTitle('Remove this one')).toHaveCount(0)
    await expect(boardPage.cardByTitle('Keep this one')).toBeVisible()
    await expect(boardPage.taskCount('todo')).toHaveText('1')
  })
})

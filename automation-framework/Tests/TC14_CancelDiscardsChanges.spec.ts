import { test, expect } from '../fixtures/testFixtures'

test.describe('TC14 - Cancel button discards unsaved changes', () => {
  test('Editing a task and clicking Cancel leaves the original task unchanged', async ({
    boardPage,
    taskModal,
  }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Keep me', priority: 'low' })

    await boardPage.openCard('Keep me')
    await taskModal.titleInput.fill('Changed title')
    await taskModal.cancel()

    await expect(boardPage.cardByTitle('Keep me')).toBeVisible()
    await expect(boardPage.cardByTitle('Changed title')).toHaveCount(0)
  })

  test('Clicking Cancel on a new-task form does not create a task', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.titleInput.fill('Never saved')
    await taskModal.cancel()

    await expect(boardPage.cardByTitle('Never saved')).toHaveCount(0)
    await expect(boardPage.taskCount('todo')).toHaveText('0')
  })
})

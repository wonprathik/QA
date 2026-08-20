import { test, expect } from '../fixtures/testFixtures'

test.describe('TC12 - Title field validation', () => {
  test('Saving with an empty title shows a validation error and does not create a task', async ({
    boardPage,
    taskModal,
  }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.save()

    await expect(taskModal.titleError).toBeVisible()
    await expect(taskModal.titleError).toHaveText('Title is required')
    await expect(taskModal.modal).toBeVisible()
    await expect(boardPage.taskCount('todo')).toHaveText('0')
  })

  test('Saving with a whitespace-only title is also rejected', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.titleInput.fill('   ')
    await taskModal.save()

    await expect(taskModal.titleError).toBeVisible()
    await expect(boardPage.taskCount('todo')).toHaveText('0')
  })
})

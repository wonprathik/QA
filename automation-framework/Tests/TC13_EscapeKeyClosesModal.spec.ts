import { test, expect } from '../fixtures/testFixtures'

test.describe('TC13 - Escape key closes the task modal', () => {
  test('Pressing Escape while the modal is open closes it without saving', async ({
    page,
    boardPage,
    taskModal,
  }) => {
    await boardPage.clickAddTask('todo')
    await expect(taskModal.modal).toBeVisible()

    await page.keyboard.press('Escape')

    await expect(taskModal.modal).toHaveCount(0)
    await expect(boardPage.taskCount('todo')).toHaveText('0')
  })
})

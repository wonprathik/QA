import { test, expect } from '../fixtures/testFixtures'

test.describe('TC04 - Edit an existing task', () => {
  test('Editing a task updates its title, description, and priority on the board', async ({
    boardPage,
    taskModal,
  }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({
      title: 'Original title',
      description: 'Original description',
      priority: 'low',
    })

    await boardPage.openCard('Original title')
    await expect(taskModal.modal).toBeVisible()
    await taskModal.titleInput.fill('Updated title')
    await taskModal.descriptionInput.fill('Updated description')
    await taskModal.priorityOption('high').click()
    await taskModal.save()

    const card = boardPage.cardByTitle('Updated title')
    await expect(card).toBeVisible()
    await expect(card.getByTestId('task-description')).toHaveText('Updated description')
    await expect(card).toHaveAttribute('data-task-priority', 'high')
    await expect(boardPage.cardByTitle('Original title')).toHaveCount(0)
  })

  test('A task in Completed can still be edited', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('completed')
    await taskModal.createTask({ title: 'Done task' })

    await boardPage.openCard('Done task')
    await taskModal.titleInput.fill('Done task, revised')
    await taskModal.save()

    await expect(boardPage.column('completed').getByTestId('task-card').filter({ hasText: 'Done task, revised' })).toBeVisible()
  })
})

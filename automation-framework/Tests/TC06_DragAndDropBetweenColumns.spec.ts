import { test, expect } from '../fixtures/testFixtures'

test.describe('TC06 - Drag and drop between columns', () => {
  test('Dragging a task from To Do to In Progress updates its column and status', async ({
    boardPage,
    taskModal,
  }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Draggable task' })
    await expect(boardPage.cardsInColumn('todo')).toHaveCount(1)

    await boardPage.dragCard('Draggable task', 'in-progress')

    await expect(boardPage.cardsInColumn('in-progress')).toHaveCount(1)
    await expect(boardPage.cardsInColumn('todo')).toHaveCount(0)
    await expect(boardPage.cardByTitle('Draggable task')).toHaveAttribute('data-task-status', 'in-progress')
  })

  test('A task can move backward from Completed to To Do', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('completed')
    await taskModal.createTask({ title: 'Reopen me' })

    await boardPage.dragCard('Reopen me', 'todo')

    await expect(boardPage.cardsInColumn('todo')).toHaveCount(1)
    await expect(boardPage.cardByTitle('Reopen me')).toHaveAttribute('data-task-status', 'todo')
  })
})

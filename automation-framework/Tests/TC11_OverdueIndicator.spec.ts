import { test, expect } from '../fixtures/testFixtures'

test.describe('TC11 - Overdue due date indicator', () => {
  test('A task with a past due date is flagged overdue', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Overdue task', dueDate: '2020-01-01' })

    const card = boardPage.cardByTitle('Overdue task')
    await expect(card.getByTestId('task-due-date')).toHaveAttribute('data-overdue', 'true')
  })

  test('An overdue task is no longer flagged once moved to Completed', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Late but done', dueDate: '2020-01-01' })

    await boardPage.dragCard('Late but done', 'completed')

    const card = boardPage.column('completed').getByTestId('task-card').filter({ hasText: 'Late but done' })
    await expect(card.getByTestId('task-due-date')).toHaveAttribute('data-overdue', 'false')
  })

  test('A task with a future due date is not flagged overdue', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Future task', dueDate: '2099-01-01' })

    const card = boardPage.cardByTitle('Future task')
    await expect(card.getByTestId('task-due-date')).toHaveAttribute('data-overdue', 'false')
  })
})

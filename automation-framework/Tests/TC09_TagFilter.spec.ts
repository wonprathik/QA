import { test, expect } from '../fixtures/testFixtures'

test.describe('TC09 - Tag filter', () => {
  test('Filtering by tag shows only tasks that include that tag', async ({ boardPage, taskModal }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Design task', tags: 'design, urgent' })
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Backend task', tags: 'backend' })

    await boardPage.tagFilter.selectOption('urgent')
    await expect(boardPage.cardByTitle('Design task')).toBeVisible()
    await expect(boardPage.cardByTitle('Backend task')).toHaveCount(0)
  })

  test('A tag literally named "all" is filtered correctly, not treated as "no filter" (regression)', async ({
    boardPage,
    taskModal,
  }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Tagged all', tags: 'all' })
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'Untagged task' })

    await boardPage.tagFilter.selectOption('all')
    await expect(boardPage.cardByTitle('Tagged all')).toBeVisible()
    await expect(boardPage.cardByTitle('Untagged task')).toHaveCount(0)
  })
})

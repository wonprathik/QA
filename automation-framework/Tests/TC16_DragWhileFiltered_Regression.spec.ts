import { test, expect } from '../fixtures/testFixtures'

interface StoredTask {
  title: string
}

test.describe('TC16 - Drag-and-drop stays correct while a filter hides a sibling task (regression)', () => {
  test('Reordering within a filtered column does not corrupt the position of the hidden task', async ({
    boardPage,
    taskModal,
  }) => {
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'TaskA', tags: 'keep' })
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'TaskB', tags: 'hide' })
    await boardPage.clickAddTask('todo')
    await taskModal.createTask({ title: 'TaskC', tags: 'keep' })

    // Hides TaskB, leaving TaskA and TaskC visible in the To Do column.
    await boardPage.tagFilter.selectOption('keep')

    // Drag TaskA to the end of the *visible* list (after TaskC).
    await boardPage.dragCardToEnd('TaskA', 'todo')

    // Reveal TaskB again and confirm nothing silently jumped.
    await boardPage.tagFilter.selectOption('')

    const titles = (await boardPage.getPersistedTasks<StoredTask>()).map((t) => t.title)
    expect(titles).toEqual(['TaskB', 'TaskC', 'TaskA'])
  })
})

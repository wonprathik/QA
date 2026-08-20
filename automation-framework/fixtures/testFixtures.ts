import { test as base, expect } from '@playwright/test'
import { BoardPage } from '../pages/BoardPage'
import { TaskModalPage } from '../pages/TaskModalPage'

interface Fixtures {
  boardPage: BoardPage
  taskModal: TaskModalPage
}

// Every test gets a BoardPage that has already reset localStorage and loaded
// a fresh board, so test cases never leak state into one another.
export const test = base.extend<Fixtures>({
  boardPage: async ({ page }, use) => {
    const board = new BoardPage(page)
    await board.resetAppState()
    await use(board)
  },
  taskModal: async ({ page }, use) => {
    await use(new TaskModalPage(page))
  },
})

export { expect }

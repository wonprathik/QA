import { Locator, Page } from '@playwright/test'
import { BasePage } from './BasePage'

export type ColumnStatus = 'todo' | 'in-progress' | 'completed'

export class BoardPage extends BasePage {
  readonly searchInput: Locator
  readonly priorityFilter: Locator
  readonly tagFilter: Locator
  readonly clearFiltersButton: Locator

  constructor(page: Page) {
    super(page)
    this.searchInput = page.getByTestId('search-input')
    this.priorityFilter = page.getByTestId('priority-filter')
    this.tagFilter = page.getByTestId('tag-filter')
    this.clearFiltersButton = page.getByTestId('clear-filters-button')
  }

  column(status: ColumnStatus): Locator {
    return this.page.locator(`[data-testid="column"][data-column-status="${status}"]`)
  }

  addTaskButton(status: ColumnStatus): Locator {
    return this.column(status).getByTestId('add-task-button')
  }

  taskCount(status: ColumnStatus): Locator {
    return this.column(status).getByTestId('column-task-count')
  }

  taskListContainer(status: ColumnStatus): Locator {
    return this.column(status).getByTestId('task-list')
  }

  cardsInColumn(status: ColumnStatus): Locator {
    return this.column(status).getByTestId('task-card')
  }

  cardByTitle(title: string): Locator {
    return this.page.getByTestId('task-card').filter({ hasText: title })
  }

  async clickAddTask(status: ColumnStatus): Promise<void> {
    await this.addTaskButton(status).click()
  }

  async openCard(title: string): Promise<void> {
    await this.cardByTitle(title).click()
  }

  /**
   * Drags a card by title into targetStatus's column, dropping it near the
   * card currently at targetIndex (or at the end when targetIndex is beyond
   * the visible count). This mirrors what a human does — aim the pointer at
   * a visual position — rather than reaching into drag-and-drop internals.
   */
  async dragCard(cardTitle: string, targetStatus: ColumnStatus, targetIndex = 0): Promise<void> {
    const card = this.cardByTitle(cardTitle)
    const cardBox = await card.boundingBox()
    if (!cardBox) throw new Error(`Card "${cardTitle}" not found for drag`)

    const targetCards = this.cardsInColumn(targetStatus)
    const targetCount = await targetCards.count()

    let dropX: number
    let dropY: number

    if (targetCount === 0) {
      const listBox = await this.taskListContainer(targetStatus).boundingBox()
      if (!listBox) throw new Error(`Task list for "${targetStatus}" not found`)
      dropX = listBox.x + listBox.width / 2
      dropY = listBox.y + 20
    } else if (targetIndex >= targetCount) {
      const lastBox = await targetCards.nth(targetCount - 1).boundingBox()
      if (!lastBox) throw new Error('Could not locate last card in target column')
      dropX = lastBox.x + lastBox.width / 2
      dropY = lastBox.y + lastBox.height + 8
    } else {
      const targetBox = await targetCards.nth(targetIndex).boundingBox()
      if (!targetBox) throw new Error(`Could not locate card at index ${targetIndex}`)
      dropX = targetBox.x + targetBox.width / 2
      dropY = targetBox.y + 4
    }

    await this.page.mouse.move(cardBox.x + cardBox.width / 2, cardBox.y + cardBox.height / 2)
    await this.page.mouse.down()
    await this.page.mouse.move(cardBox.x + cardBox.width / 2, cardBox.y + cardBox.height / 2 - 10, {
      steps: 5,
    })
    await this.page.mouse.move(dropX, dropY, { steps: 10 })
    await this.page.mouse.move(dropX, dropY + 2, { steps: 2 })
    await this.page.mouse.up()
    await this.page.waitForTimeout(300)
  }

  async dragCardToEnd(cardTitle: string, targetStatus: ColumnStatus): Promise<void> {
    await this.dragCard(cardTitle, targetStatus, Number.MAX_SAFE_INTEGER)
  }
}

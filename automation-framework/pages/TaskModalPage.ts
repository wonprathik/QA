import { Locator, Page } from '@playwright/test'
import { BasePage } from './BasePage'

export type Priority = 'low' | 'medium' | 'high'

export interface TaskFormData {
  title: string
  description?: string
  priority?: Priority
  tags?: string
  dueDate?: string
}

export class TaskModalPage extends BasePage {
  readonly modal: Locator
  readonly titleInput: Locator
  readonly descriptionInput: Locator
  readonly dueDateInput: Locator
  readonly tagsInput: Locator
  readonly saveButton: Locator
  readonly cancelButton: Locator
  readonly deleteButton: Locator
  readonly titleError: Locator

  constructor(page: Page) {
    super(page)
    this.modal = page.getByTestId('task-modal')
    this.titleInput = page.getByTestId('title-input')
    this.descriptionInput = page.getByTestId('description-input')
    this.dueDateInput = page.getByTestId('due-date-input')
    this.tagsInput = page.getByTestId('tags-input')
    this.saveButton = page.getByTestId('save-button')
    this.cancelButton = page.getByTestId('cancel-button')
    this.deleteButton = page.getByTestId('delete-button')
    this.titleError = page.getByTestId('title-error')
  }

  priorityOption(priority: Priority): Locator {
    return this.page.getByTestId(`priority-option-${priority}`)
  }

  async fillForm(data: TaskFormData): Promise<void> {
    await this.titleInput.fill(data.title)
    if (data.description) await this.descriptionInput.fill(data.description)
    if (data.priority) await this.priorityOption(data.priority).click()
    if (data.tags) await this.tagsInput.fill(data.tags)
    if (data.dueDate) await this.dueDateInput.fill(data.dueDate)
  }

  async save(): Promise<void> {
    await this.saveButton.click()
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click()
  }

  async delete(): Promise<void> {
    await this.deleteButton.click()
  }

  async createTask(data: TaskFormData): Promise<void> {
    await this.fillForm(data)
    await this.save()
  }
}

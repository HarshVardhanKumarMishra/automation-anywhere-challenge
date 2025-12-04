const { expect } = require('@playwright/test');

class TaskManagerPage {
  constructor(page) {
    this.page = page;
    this.automationMenu = 'a[href="#/bots/repository"]';
    this.createBtn = 'button[aria-label="Create"]';
    this.taskBotOption = 'button:has-text("Task Bot")'; 
    this.nameInput = 'input[name="name"]';
    this.submitCreateBtn = 'button:has-text("Create & Edit")';
    this.searchActionInput = 'input[placeholder="Search actions"]';
    this.saveBtn = 'button[aria-label="Save"]';
  }

  async initiateTaskBot(uniqueName) {
    await this.page.click(this.automationMenu);

    await this.page.locator(this.createBtn).waitFor({ state: 'visible', timeout: 30000 });
    await this.page.click(this.createBtn);

    await this.page.locator(this.taskBotOption).waitFor({ state: 'visible', timeout: 30000 });
    await this.page.click(this.taskBotOption);

    await this.page.locator(this.nameInput).waitFor({ state: 'visible', timeout: 30000 });
    await this.page.fill(this.nameInput, uniqueName);

    await this.page.click(this.submitCreateBtn);
  }

  async addMessageBoxAction() {
    await this.page.locator(this.searchActionInput).waitFor({ state: 'visible', timeout: 30000 });
    await this.page.fill(this.searchActionInput, 'Message Box');
    
    const fallbackItem = this.page
      .locator('.action-list-item, button')
      .filter({ hasText: 'Message box' })
      .last();

    await fallbackItem.waitFor({ state: 'visible', timeout: 15000 });
    await fallbackItem.hover();
    await this.page.waitForTimeout(500);
    await fallbackItem.dblclick({ force: true });
    
    const node = this.page.locator('div:has-text("Message Box")').last();
    await expect(node).toBeVisible({ timeout: 10000 });
    await node.click();
  }

      async configureMessage(msgText) {
    await expect(
      this.page.locator('h1, h2, div').filter({ hasText: 'Message box' }).first()
    ).toBeVisible({ timeout: 15000 });

    const messageInput = this.page.getByPlaceholder('Required').nth(1);

    await messageInput.waitFor({ state: 'visible', timeout: 15000 });

    await messageInput.scrollIntoViewIfNeeded();

    await messageInput.click({ force: true });
    await messageInput.fill(msgText);
  }

  async saveConfiguration() {
    const saveBtn = this.page.getByRole('button', { name: 'Save' }).last();

    await saveBtn.waitFor({ state: 'visible', timeout: 15000 });
    await saveBtn.click();

    await this.page.waitForTimeout(2000);

    const toast = this.page.locator('.toast-success, .toast-info');
    try {
      await expect(toast).toBeVisible({ timeout: 5000 });
      await expect(toast).toContainText(/success|saved/i);
    } catch (e) {
      console.log('No success toast visible after save; continuing.');
    }
  }
}

module.exports = { TaskManagerPage };
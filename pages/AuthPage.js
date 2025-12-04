const { expect } = require('@playwright/test');

class AuthPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://community.cloud.automationanywhere.digital/';
    
    this.emailField = 'input[name="username"]'; 
    this.passField = 'input[name="password"]';
    
    this.loginButtonName = 'Log in'; 
  }

  async goToApp() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
  }

  async login(userEmail, userPass) {
    await this.page.locator(this.emailField).waitFor({ state: 'visible', timeout: 30000 });
    await this.page.locator(this.passField).waitFor({ state: 'visible', timeout: 30000 });
    // 1. Fill Email
    await this.page.locator(this.emailField).fill(userEmail);
    
    // 2. Fill Password
    await this.page.locator(this.passField).fill(userPass);
    
    // 3. Click Login Button (Using the specific text "Log in")
    await this.page.getByRole('button', { name: this.loginButtonName }).click();
    
    // 4. Wait for dashboard (Validation)
    await expect(this.page).toHaveURL(/.*(home|dashboard)/i); 
  }
}

module.exports = { AuthPage };
const { test } = require('@playwright/test');
const { AuthPage } = require('../pages/AuthPage');
const { TaskManagerPage } = require('../pages/TaskManagerPage');
const { FormBuilderPage } = require('../pages/FormBuilderPage');

test.describe('Automation Anywhere - UI Flows', () => {
  test.describe.configure({ mode: 'serial' });

  let auth;

  test.beforeEach(async ({ page }) => {
    auth = new AuthPage(page);
    await auth.goToApp();
    await auth.login(process.env.USER_EMAIL, process.env.USER_PASS);
  });

  test('Use Case 1: Create Message Box Task', async ({ page }) => {
    const taskManager = new TaskManagerPage(page);
    const botName = `AutoBot_${Date.now()}`; 

    await taskManager.initiateTaskBot(botName);
    await taskManager.addMessageBoxAction();
    await taskManager.configureMessage('Automation Success');
    await taskManager.saveConfiguration();
  });

  test('Use Case 2: Form Creation & File Upload', async ({ page }) => {
    test.setTimeout(120000); 
    const formBuilder = new FormBuilderPage(page);
    const formName = `AutoForm_${Date.now()}`;

    await formBuilder.startNewForm(formName);
    await formBuilder.dragDropElements();
    await formBuilder.fillFormDetails();
    await formBuilder.performFileUpload();
    await formBuilder.saveAndValidate();
  });
});
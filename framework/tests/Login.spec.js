// @ts-check
import { test} from '@playwright/test';
import { LoginPage } from '../Pages/Login_Page';
import { expect } from '@playwright/test';


/** @type {LoginPage} */
let loginPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.navigate();
});

test("login with valid credentials", async ({ page }) => {

await loginPage.login();  
});

test("login with invalid credentilals",async({page})=>
{
await loginPage.LoginWithInvalidCredentials();
await expect(page.getByText(/locked out/i)).toBeVisible();
const message=await loginPage.Invalidcredmessage.innerText();
expect(message).toContain('Sorry, this user has been locked out.')
console.log("verifoed login");
})
 
    

  



 import { expect } from '@playwright/test';
 import login from "../Data/login.json" with { type: "json" };
 import { logger } from '../Utils/logger.js';
 export class LoginPage {
constructor(page)
{
    this.page=page;
    this.baseURL=process.env.BASE_URL;
    this.usernameInput=this.page.locator('#user-name');
    this.passwordInput=this.page.getByRole('textbox',{ name:'Password'});
    this.loginbutton=this.page.getByRole('button',{name:'Login'});
    this.Invalidcredmessage=this.page.locator("//h3[contains(text(),'Epic sadface: Sorry, this user has been locked out.')]");
}
  async navigate()
  {
     
    await this.page.goto(this.baseURL);
   await expect(this.page).toHaveTitle(/Swag Labs/);
   
  } 

async login()
{
   
    await this.usernameInput.fill(login.standarduser.username);
    await this.passwordInput.fill(login.standarduser.password);
    await this.loginbutton.click(); 
    await expect(this.page).toHaveURL(/inventory.html/);
    
    
}

async LoginWithInvalidCredentials()
{

await this.usernameInput.fill(login.lockeduser.username);
await this.passwordInput.fill(login.lockeduser.password);
await this.loginbutton.click();


}
 }
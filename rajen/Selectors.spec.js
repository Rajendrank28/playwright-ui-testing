import {test, expect} from '@playwright/test';
test ('Selectors demo', async({page})=>{
    await page.goto('https://www.saucedemo.com/');

    await page.pause();

    //using any object property
    await page.click('id=user-name');
    await page.locator('id=user-name').fill('standard_user');
    // await page.locator('id=user-name').fill('einstien');

    //using Xpath
    await page.locator("//input[@id='password']").fill("secret_sauce");

    // using a css property
    await page.locator('#login-button').click()
})
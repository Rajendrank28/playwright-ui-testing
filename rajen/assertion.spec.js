import {test,expect} from '@playwright/test';

test('assertion test',async({page})=>{
    await page.goto('https://kitchen.applitools.com/');
    // await page.pause();
    //assertion
    //check element present or not
   const heading = page.getByRole('heading', { name: 'The Kitchen' });

    // Check it’s visible
    await expect(heading).toBeVisible();

    // Click it
    await heading.click();

    // Later, check it’s hidden (if your app hides it after click)
    // await expect(heading).toBeHidden();

    //check element  enabled or disabled
    await expect(heading).toBeEnabled();

    // await expect(heading).toBeDisabled();

    await expect(heading).toHaveText('The Kitchen');
    await expect(heading).not.toHaveText('Thse Kitchen');
    

    //check url
    await expect(page).toHaveURL('https://kitchen.applitools.com/');
    await expect(page).toHaveTitle('The Kitchen');

    //visual validation
    await page.pause();
    await expect(page).toHaveScreenshot();
})
import {test,expect} from '@playwright/test';

test('demo login test',async({page})=>{
    await page.goto('https://demo.applitools.com/')
    await page.pause()
    await page.getByRole('textbox', { name: 'Enter your username' }).fill('Rajendra');
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('student123');
    await page.waitForSelector('text=Sign in',{timeout:5000})
    await page.getByRole('link', { name: 'Sign in' }).click();
    await page.getByRole('link', { name: 'ACME' }).isVisible();
})

// test.only('demo login oage tests',async({page})=>{
//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//     await page.pause()
//     await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
//     await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
//     await page.getByRole('button', { name: 'Login' }).click();
//     await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
// })


// test.only('Login and Logout flow', async ({ page }) => {
//   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//   await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
//   await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
//   await page.getByRole('button', { name: 'Login' }).click();

//   await expect(page).toHaveURL(/dashboard/);

//   // Open user menu by clicking username text
//   await page.getByText('lazyGopal Don').click();

//   // Click logout
//   await page.getByRole('menuitem', { name: 'Logout' }).click();

//   await expect(page).toHaveURL(/auth\/login/);
// });

test.only('login page test 4',async({page})=>{
    await  page.goto('https://admin-demo.nopcommerce.com/login')
    await page.pause();
})

import {test,expect} from '@playwright/test';

test.skip('test one',async({page})=>{
    await page.goto("https://www.saucedemo.com/");
})

test('not yet ready',async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    test.fail();
})

test('test should be @smoke',async(page)=>{
    //
})

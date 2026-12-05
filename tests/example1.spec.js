import { test, expect } from '@playwright/test';

test('login to SauceDemo with validcredentials',async({page})=>{

    //navigate to SauceDemo
    await page.goto('https://www.saucedemo.com/');

    //enter username
    await page.fill('#user-name','standard_user')
    ;
    //enter password
    await page.fill('#password','secret_sauce');

    //click on login button
    await page.click('#login-button');

        //validate successful login
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');


    //toBevisible() - to check if the element is visible on the page
    await expect(page.locator('.title')).toBeVisible();
});


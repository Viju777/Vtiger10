import {test} from '@playwright/test'
import login_details from '../../Testdata/invalidlogin.json'

test('',async ({page}) => {
    await page.goto(login_details.url);
    await page.locator('//input[@name="user_name"]').fill(login_details.username)
    await page.locator('//input[@name="user_password"]').fill(login_details.password)
     await page.locator('#submitButton').click()
}) 
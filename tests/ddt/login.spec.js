import {test} from '@playwright/test'
import login_details from '../../Testdata/login.json'

test('',async ({page}) => {
    await page.goto(login_details.url);
    await page.locator('//input[@name="user_name"]').fill(login_details.username)
    await page.locator('//input[@name="user_password"]').fill(login_details.password)
     await page.locator('#submitButton').click()
}) 

//Testdata/login.json
//../ - to come out from one folder
//../../ to come out from 2 folders(1-ddt folder, 2-tests folder)
//we stored testdata in Testdata folder- in login.json file outside the tests folder
//here we import testdata by using this line 2-import login_details from '../../testdata/login.json'
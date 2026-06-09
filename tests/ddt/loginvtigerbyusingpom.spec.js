import {test} from '@playwright/test'

import login from '../../Testdata/loginvtiger.json'

import { vtiger_login_details}  from '../../pages/loginpage.js'

//import { random } from '../../utils/random_number.js'

test('pom', async ({page}) => {

    let logi = new vtiger_login_details(page)
    await logi.page.goto(login.url)
    await logi.username1.fill(login.username1)
    await logi.password1.fill(login.password1)
   // await page.waitForTimeout(3000)
    await logi.button.click()

    
})

test('2', async ({page}) => {

let login_methods = new vtiger_login_details(page)
await login_methods.launch()
await login_methods.credentials()

    
})
import {test} from '@playwright/test'
 test ('login',async ({page}) => {
    await page.goto('http://localhost:8888/')
   await page.waitForTimeout(3000)
   await page.locator('//input[@name="user_name"]').fill('admin')
   await page.locator('//input[@name="user_password"]').fill('admin')

   //let [res]= await Promise.all([
      //page.waitForNavigation('load'),
    await page.locator('#submitButton').click()
   //])
   await page.waitForTimeout(3000)
 })

 
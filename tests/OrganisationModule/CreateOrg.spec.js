import {test} from '@playwright/test'

test ('create org', async ({page}) => {

   await page.goto('http://localhost:8888/')
   await page.waitForTimeout(2000)
   await page.locator('//input[@name="user_name"]').fill('admin')
   await page.locator('//input[@name="user_password"]').fill('admin')
   await page.locator('#submitButton').click()
   await page.waitForTimeout(2000)

   //Create Org
   await page.locator('//a[text()="Organizations"]').click()
   await page.locator('//img[@title="Create Organization..."]').click()

   //contactpage
   await page.locator('//input[@name="accountname"]').fill('ORG1')
   await page.locator('(//input[@name="assigntype"])[1]').click()
   await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
    
})
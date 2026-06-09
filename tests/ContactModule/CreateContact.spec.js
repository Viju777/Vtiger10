import {test} from '@playwright/test'

test('login',async ({page}) => {

    await page.goto('http://localhost:8888/')
   await page.waitForTimeout(2000)
   await page.locator('//input[@name="user_name"]').fill('admin')
   await page.locator('//input[@name="user_password"]').fill('admin')
   await page.locator('#submitButton').click()
   await page.waitForTimeout(2000)

   //Create Contact
   await page.locator('//a[text()="Contacts"]').click()
   await page.locator('//img[@alt="Create Contact..."]').click()
    await page.waitForTimeout(2000)

   //Create Contact Page
   await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
   await page.locator('//input[@name="firstname"]').fill('Ritesh') 
   await page.locator('//input[@name="lastname"]').fill('Mauli')
   await page.locator('(//input[@title="Save [Alt+S]"])[2]').click()
})
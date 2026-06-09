import {test} from '@playwright/test'

import {contact_details } from '../../pages/Contact.js'
import { vtiger_login_details } from '../../pages/loginpage.js'

//import login from '../../Testdata/loginvtiger.json'


test('pom',async ({page}) => {

    let logi1= new vtiger_login_details(page) 
    await logi1.launch()
    await logi1.credentials()

    //await page.waitForTimeout(3000)

    let cr=new contact_details(page)
    await cr.Createcontactdetails()
    
})
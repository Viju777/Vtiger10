import {test} from '@playwright/test'
import { vtiger_login_details } from '../../pages/loginpage.js'
import { contact_details } from '../../pages/Contact.js'


test('2dropdown',async ({page}) => {

    let logi = new vtiger_login_details(page)
    await logi.launch()
    await logi.credentials()
    
    let cr = new contact_details(page)
    await cr.Createcontactdetails()
    
})
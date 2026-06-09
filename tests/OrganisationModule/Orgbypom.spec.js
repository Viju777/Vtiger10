import {test} from '@playwright/test'

import {orgdata} from '../../Testdata/Org.json'

import { vtiger_login_details } from '../../pages/loginpage'
import { org1, organisation1 } from '../../pages/Org'



test('1', async ({page}) => {

    let logi1= new vtiger_login_details(page) 
        await logi1.launch()
        await logi1.credentials()

let orga = new organisation1(page)
await orga.createorgdetails()

})
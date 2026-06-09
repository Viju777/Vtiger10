import {test as base} from '@playwright/test'

import { vtiger_login_details } from '../pages/loginpage.js'

export let test = base.extend({

    loginpage: async ({page}, use) => {

        let logi2= new vtiger_login_details(page)

        await logi2.launch()
        await logi2.credentials()
        await use(page)
        
    }

})
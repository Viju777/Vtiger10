
import login from '../Testdata/loginvtiger.json'

import { random } from '../utils/random_number';

export class vtiger_login_details {
    constructor(page){
        this.page=page;
        this.username1= page.locator('//input[@name="user_name"]')
        this.password1 = page.locator('//input[@name="user_password"]')
        this.button=  page.locator('#submitButton')
    }


async launch(url){
    await this.page.goto(login.url)
}

async credentials(){
    await this.username1.fill(login.username1)
    await this.password1.fill(login.password1)
    await this.button.click()
}

async credentials(){
    await this.username1.fill(login.username1)
    await this.password1.fill(login.password1)
    await this.button.click()
}
}
import { vtiger_login_details } from "../Testdata/loginvtiger.json"

import org1 from '../Testdata/Org.json'

export class organisation1{
    constructor(page){
        this.page=page
        this.orgbutton=page.locator('//a[text()="Organizations"]')
        this.orgaddbutton= page.locator('//img[@title="Create Organization..."]')
        this.orgnisationname=page.locator('//input[@name="accountname"]')
        this.savebutton=page.locator('(//input[@title="Save [Alt+S]"])[1]')
    }

    async createorgdetails(){
       await this.orgbutton.click()
       await this.orgaddbutton.click()
       await this.orgnisationname.fill(org1.organisationname)
       await this.savebutton.click(org1.savebutton)

    }

}
import { vtiger_login_details } from './loginpage';

import prod1 from '../Testdata/product.json'

export class product_details{
    constructor(page){
        this.page=page;
        this.productbutton= page.locator('//a[text()="Products"]')
        this.createprod= page.locator('//img[@title="Create Product..."]')
        this.prodname=page.locator('//input[@name="productname"]')
        this.save= page.locator('(//input[@title="Save [Alt+S]"])[1]')
    }

    async createprod(name){
        this.productbutton.click()
        this.createprod.click()
        this.prodname.fill(prod1.prodname)
        this.save.click()
    }
}





//(//td[text()="May, 2026"])[1]
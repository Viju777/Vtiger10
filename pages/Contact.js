import login1 from '../Testdata/loginvtiger.json'

import contact1 from '../Testdata/contact.json'

import { dropdown } from '../utils/dropdownhandlingbyutils.js';

import { window } from '../utils/windowhandling.js';

export class contact_details{
    constructor(page){
        this.page=page;
        this.contactclk= page.locator('//a[text()="Contacts"]')
        this.createcontact= page.locator('//img[@alt="Create Contact..."]')
        this.drdp= page.locator('//select[@name="salutationtype"]')
        this.firstname= page.locator('//input[@name="firstname"]')
        this.lastname=page.locator('//input[@name="lastname"]')
        this.orgwindowhandling= page.locator('(//img[@title="Select"])[1]')
        this.orgclk= page.locator('//a[text()="ORG2"]')
        this.save= page.locator('(//input[@title="Save [Alt+S]"])[2]')
    }
       
    
  

  async Createcontactdetails(name){
    await this.contactclk.click()
    await this.createcontact.click()
    //await dropdown(this.drdp,'Ms.')//used for utils
    await dropdown(this.drdp,'Ms.')
    await this.firstname.fill(contact1.firstname)
    await this.lastname.fill(contact1.lastname)
    let popup= await window(this.page,
      this.orgwindowhandling.click()
      )
    
      await popup.locator('//a[text()="ORG2"]').click()
      //await popup.this.orgclk()
      await this.save.click()

    }
  
}

//in contact.json file we added the element in which we have to insert the data like firstname, lastname field
//in contact.js file we created class and constructors
//in constructor we added multiple locators
//and also created the method in which by using locator we perform the action here itself
//just like click and fill
//but for fill method we have to pass the parameter 
//parameter name- is the name given while importing the json file of contact e.g. contact1
//and also need to grab the data from json we have to write the element here like contact1.firstname
//
//input[@id="search_txt"]
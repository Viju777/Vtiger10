import {test} from '../CustomFixture/orgfixt.js'

import cont from '../Testdata/contact.json'


test('contac',async ({Contact}) => {

    await Contact.Createcontactdetails(cont.firstname)
    
})
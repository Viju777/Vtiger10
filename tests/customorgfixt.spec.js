import {test} from '../CustomFixture/orgfixt.js'

import organi from '../Testdata/Org.json' 

//import cont from '../Testdata/contact.json'

//import prod from '../Testdata/product.json'

test('organise', async ({organisation}) => {

    //await test.slow()
    await organisation.createorgdetails(organi.firstname)
    
})



// test.only('produ', async ({product}) => {

//     await product.createprod(prod.prodname)
    
// })
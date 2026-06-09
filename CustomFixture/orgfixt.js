import {test as base} from './custfixlogin.js'

import { organisation1 } from '../pages/Org.js'

import { contact_details } from '../pages/Contact.js'

import { product_details } from '../pages/product.js'


export let test = base.extend({
    organisation: async ({loginpage}, use) => {
        let org2= new organisation1(loginpage)
        await use(org2)
        
    },
       Contact:async ({loginpage},use) => {
        let conta = new contact_details(loginpage)
        await use(conta)
            
        },

        product:async ({loginpage},use) => {
        let prod = new product_details(loginpage)
        await use(prod)
            
        }
    })

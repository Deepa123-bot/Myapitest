import { test, expect } from '@playwright/test';
//import { request } from 'node:http';
import productCreateData from '../../test-data/productCreate.json';
import productUpdateData from '../../test-data/productUpdate.json';

test.describe('API Product Test', () => {

    test.describe.configure({ mode: 'serial' });
    
    let productId;


    test('Post', async({request}) => {

   const response = await request.post('https://api.escuelajs.co/api/v1/products/',

   { /*data:{
        "name": "Playwright",
        "email": "playwright@gmail.com",
        "password": "12345",
        "avatar": "https://picsum.photos/800"
    } */

      /*  headers:{
            Authorization: 'Bearer Zxcvbnkjhgfdertyuk'
        },   */

        data: productCreateData

   }
   );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);
   productId=responsBody.id;
   console.log(productId);
   expect(response.status()).toBe(201)
 
    });

    test('Get', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products');
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

    test('Get product by slug', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products/slug/test-product');
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

    test('Get product by slug related', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products/slug/test-product/related');
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

     test('Pagination', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products?offset=0&limit=10');
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });


test('Put', async({request}) => {

   const response = await request.put(`https://api.escuelajs.co/api/v1/products/${productId}`,

   { data: productUpdateData
    
   }
   );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);
 
    });

    //server issue on updatr of product

    test('Update with valid id related', async({request}) => {

   const response = await request.put(`https://api.escuelajs.co/api/v1/product/108/related`,

   { 
    
      data:{
        "name": "Rack"
    } 

   }
   );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);
 
    });   

    test('Delete', async({request}) => {

   const response = await request.delete(`https://api.escuelajs.co/api/v1/products/${productId}`);
   const responsBody = await response.json();
   console.log(responsBody);
    });


 }); 
 
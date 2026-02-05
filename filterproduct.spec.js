import { test, expect } from '@playwright/test';

test.describe('API Filter-Product Test', () => {

    test.describe.configure({ mode: 'serial' });
    
   // let productfilterId;
     let categoryId;

    test('Get product filter', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products');
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);
   categoryId=responsBody.id;
   console.log(categoryId);

   expect(response.status()).toBe(200)
 
    });

    test('Get product by title', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products',
    {
        params:{
        "title": 'Test Product',},
    }
);
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

    test('Get product by price', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products',
    {
        params:{
        "price": 100,},
    }
   );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

    test('Get product by price range', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products',
    {
        params:{
        "price_min":10,
        "price_max":1000,
    },
    }
   );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

    test('Filter by category', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products/?categoryId=1');
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

    test('Filter by category slug', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products',
    { params:{
        "categorySlug":'neew-category',
        },
    }
        );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

    test('Filter by title,price,range and category', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products',
    { params:{
        "title":'Test Product',
        "price_min":10,
        "price_max":1000,
        "categoryId":1 ,},
    }
    );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

    test('Price Range and Category with Pagination', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products',
    {params:
        {
         "price_min":100,
         "price_max":1000,
         "categoryId":1,
         "limit":10,
         "offset":0,},
    }
);
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

    test('Price Range with Pagination', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/products',
    {params:{
        "price_min":100,
        "price_max":1000,
        "limit":10,
        "offset":1,},}
    );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

 });   

 
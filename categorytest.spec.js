import { test, expect } from '@playwright/test';
import categoryCreateData from '../../test-data/categoryCreate.json';
import categoryUpdateData from '../../test-data/categoryUpdate.json';

test.describe('API Category Test', () => {

    test.describe.configure({ mode: 'serial' });
    
    let categoryId;


    test('Post', async({request}) => {

   const response = await request.post('https://api.escuelajs.co/api/v1/categories/',

   { 
        data: categoryCreateData

   }
   );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);
   categoryId=responsBody.id;
   console.log(categoryId);
   expect(response.status()).toBe(201)
 
    });

    test('Get', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/categories');
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });
     test('Get category by slug', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/categories/neew-category');
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });    
 

test('Put', async({request}) => {

   const response = await request.put(`https://api.escuelajs.co/api/v1/categories/${categoryId}`,

   { data: categoryUpdateData
    
   }
   );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);
 
    });

    test('Delete', async({request}) => {

   const response = await request.delete(`https://api.escuelajs.co/api/v1/categories/${categoryId}`);
   const responsBody = await response.json();
   console.log(responsBody);
    });


 });   
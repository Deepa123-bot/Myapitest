import { test, expect } from '@playwright/test';
import userCreateData from '../../test-data/userCreate.json';
import userUpdateData from '../../test-data/userUpdate.json';
import loginData from '../../test-data/login.json';
import refreshtokenData from '../../test-data/refreshtoken.json';

test.describe('API User Test', () => {

    test.describe.configure({ mode: 'serial' });
    let userId;

    test('Post', async({request}) => {

   const response = await request.post('https://api.escuelajs.co/api/v1/users',

   { 

        data: userCreateData

   }
   );
   console.log(response);
   const responsBody = await response.json();
   console.log(responsBody);
   userId=responsBody.id;
   console.log(userId);
   expect(response.status()).toBe(201)

 });

    test('Login', async({request}) => {

   const response = await request.post('https://api.escuelajs.co/api/v1/auth/login',

   {
        data: loginData
   }
   );
   console.log(response);
   const responsBody = await response.json();
   console.log(responsBody);
   expect(response.status()).toBe(201) 
 
    });

    test('Get new token or refresh token', async({request}) => {

   const response = await request.post('https://api.escuelajs.co/api/v1/auth/refresh-token',

   { 
      data: refreshtokenData  
   }
   );
   console.log(response);
   const responsBody = await response.json();
   console.log(responsBody);
   expect(response.status()).toBe(201)

});


    test('Fetch User Profile', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/auth/profile',

    { headers:{
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjI4LCJpYXQiOjE3Njk2ODM5MjksImV4cCI6MTc3MTQxMTkyOX0.TfJaM8xHOl00MGrZYkxK-av_SlA7wU43bCitLHL3kpM'
        }
    }
   );
   console.log(response);
   const responsBody = await response.json();
   console.log(responsBody);
   expect(response.status()).toBe(200)
 
    });

    test('Get', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/users');
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);
   expect(response.status()).toBe(200)
 
    });

    test('Fetch User Profile list', async({request}) => {

   const response = await request.get('https://api.escuelajs.co/api/v1/users');
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);

   expect(response.status()).toBe(200)
 
    });

test('Put', async({request}) => {

   const response = await request.put(`https://api.escuelajs.co/api/v1/users/${userId}`,

   { data: userUpdateData

   }
   );
   console.log(response);

   const responsBody = await response.json();
   console.log(responsBody);
 
    });

    test('Delete', async({request}) => {

   const response = await request.delete(`https://api.escuelajs.co/api/v1/users/${userId}`);
   const responsBody = await response.json();
   console.log(responsBody);
    });


 });   
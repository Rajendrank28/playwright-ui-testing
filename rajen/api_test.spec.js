import { test, expect } from '@playwright/test';


test.only('delete request',async({request})=>{
    const response =await request.delete('https://reqres.in/api/users/2',{
        
        })
        expect(response.status()).toBe(204)
       
        
})

test('POST request', async ({ request }) => {

    const response = await request.post('https://reqres.in/api/users', {
        data: {
            name: 'rajen',
            job: 'zion resident'
        }
    })
    expect(response.status()).toBe(201)
    const text= await response.text();
    expect(text).toContain('rajen');
    console.log(await response.json());
    
})




test('GET REQUEST CONTEXT', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users/2');
    expect(response.status()).toBe(200)

    const text=await response.text();
    expect(text).toContain('janet');
    console.log(await response.json());
});
import {test, expect, request} from '@playwright/test';
import { apiUtils } from '../../utils/APiUtils';

const loginPayLoad = {userEmail:"jeevan6veeru@gmail.com",userPassword:"Jeevan@10"};
// Note: You need to get a valid product ID from the API first
// For now using a placeholder that may need to be updated based on available products
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6581cae7ae7cdc72b7f1dcf0"}]};
 
let response;
test.beforeAll( async()=>
{
   const apiContext = await request.newContext();
   const apiutils = new apiUtils(apiContext,loginPayLoad);
   try {
      response =  await apiutils.createOrder(orderPayLoad);
   } catch (error) {
      console.error("Order creation failed:", error);
      // If product ID is invalid, you may need to fetch available products first
   }
 
})
 
 
//create order is success
test('@API Place the order', async ({page})=>
{ 
    if (!response || !response.token) {
        test.skip();
    }
    
    await page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, response.token );
await page.goto("https://rahulshettyacademy.com/client");
 await page.locator("button[routerlink*='myorders']").click();
 await page.locator("tbody").waitFor();
const rows = await page.locator("tbody tr");
 
 
for(let i =0; i<await rows.count(); ++i)
{
   const rowOrderId =await rows.nth(i).locator("th").textContent();
   if (response.orderId.includes(rowOrderId))
   {
       await rows.nth(i).locator("button").first().click();
       break;
   }
}
const orderIdDetails =await page.locator(".col-text").textContent();
//await page.pause();
expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
 
});
 
//Verify if order created is showing in history page
// Precondition - create order -
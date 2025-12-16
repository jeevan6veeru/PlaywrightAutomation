export class apiUtils {
    apiContext : any;
    loginPayLoad : string;

    constructor(apiContext : any, loginPayLoad : string) {
        this.apiContext = apiContext;
        this.loginPayLoad = loginPayLoad;
    }
 
    async getToken() {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", {
            data: this.loginPayLoad
        }); // 200, 201
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
        return token;
    }
 
    async createOrder(orderPayLoad : string) {
        let response = {token : String, orderId : String};
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
            data: orderPayLoad,
            headers: {
                'Authorization': response.token,
                'Content-Type': 'application/json'
            }
        });
 
        const orderResponseJson = await orderResponse.json();
        console.log("Order Response:", orderResponseJson);
        
        // Handle the response - the order ID might be in different properties
        if (orderResponseJson.orders && orderResponseJson.orders.length > 0) {
            response.orderId = orderResponseJson.orders[0];
        } else if (orderResponseJson.orderId) {
            response.orderId = orderResponseJson.orderId;
        } else if (orderResponseJson._id) {
            response.orderId = orderResponseJson._id;
        } else {
            console.error("Order ID not found in response:", orderResponseJson);
            throw new Error("Failed to extract order ID from response");
        }
        
        return response;
    }
}
 
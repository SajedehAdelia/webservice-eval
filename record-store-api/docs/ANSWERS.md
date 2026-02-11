
1. PUT vs PATCH
The main difference is how they handle data updates. When we use PUT, we are essentially replacing the entire resource with a new version. If we forget to include a field in our request, that field might be deleted or reset on the server. PATCH is much more precise because it only updates the specific fields we send, leaving the rest of the resource exactly as it was.


2. Idempotency
Idempotency is the idea that performing the same operation multiple times won't change the result after the first successful call. Methods like GET, PUT, and DELETE are idempotent because if we delete a resource once or ten times, it stays deleted. POST is the classic example of a non-idempotent method because every time we hit the endpoint, we create a brand new entry in the database. While PATCH is often used idempotently, it technically is not guaranteed to be.


3. Fetch/Axios and CORS
The reason our API works in Postman but fails in Firefox is usually due to CORS. Browsers have a security feature called the Same-Origin Policy that prevents a website from making requests to a different domain unless the server gives explicit permission. Postman is a backend testing tool and doesn't follow these browser security rules, which is why it bypasses the block. To fix this in the browser, our API needs to send back headers that tell Firefox it is safe to allow the request.


4. Nginx/Apache
Even though Node.js can serve web traffic on its own, putting a server like Nginx or Apache in front of it acts as a professional gateway. These servers are much better at handling tasks like SSL encryption, serving static images or files quickly, and balancing traffic if we have multiple instances of our app running. They also add a layer of security by keeping our actual application server hidden from direct public exposure.


5. Performance
To make an API faster, we can focus on three main areas. First is database indexing, which helps the database find records like specific groups or prices without searching every single row. Second is caching, where we store the results of common requests so we don't have to hit the database every time. Finally, pagination is essential because it prevents the API from trying to send thousands of records at once, which saves both memory and bandwidth.


const express = require('express');
const app = express();

// This middleware is crucial; it lets your server "read" the payment data from Yoco
app.use(express.json());

// 1. The Webhook Route
// This is the URL you will give to Yoco: https://your-render-url.com/yoco-webhook
app.post('/yoco-webhook', (req, res) => {
    const event = req.body;

    // Check if the message from Yoco is a successful payment
    if (event.type === 'payment.succeeded') {
        const payment = event.payload;

        // Log the details so you can see them in your Render dashboard logs
        console.log(`✅ Payment Received!`);
        console.log(`Amount: R${payment.amount / 100}`);
        console.log(`Currency: ${payment.currency}`);
        console.log(`Payment ID: ${payment.id}`);
        
        // --- YOUR LOGIC HERE ---
        // This is where you would update your database to:
        // 1. Confirm a taxi booking
        // 2. Mark a car wash as "Paid"
        // -----------------------
    }

    // 2. The "Handshake"
    // You MUST send a 200 status back to Yoco, or they will think your server is down 
    // and keep sending the same notification over and over.
    res.status(200).send('Webhook received');
});

// 3. Simple Home Route (Optional)
// This helps you check if your server is actually "ON" by visiting the URL in a browser.
app.get('/', (req, res) => {
    res.send('Yoco Webhook Listener is Live! 🚀');
});

// 4. Port Configuration for Render
// Render automatically assigns a port. If it's not there, it defaults to 10000.
const PORT = process.env.PORT || 10000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running and listening on port ${PORT}`);
});
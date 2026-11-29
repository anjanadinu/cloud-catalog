
const express = require('express');

const app = express();

// Serve the public folder
app.use(express.static('public'));
app.get('/', (req, res) => {
    res.redirect('/index.html');
});

// API route to display cloud services
app.get('/api/services', (req, res) => {
    const services = [
        {
            serviceId: 1,
            serviceName: "Amazon EC2",
            category: "IaaS",
            pricingModel: "Pay-as-you-go"
        },
        {
            serviceId: 2,
            serviceName: "AWS Lambda",
            category: "PaaS",
            pricingModel: "Pay-per-request"
        },
        {
            serviceId: 3,
            serviceName: "Amazon S3",
            category: "IaaS",
            pricingModel: "Pay-per-storage"
        },
        {
            serviceId: 4,
            serviceName: "Google Cloud Run",
            category: "PaaS",
            pricingModel: "Pay-per-use"
        }
    ];

    res.json(services);
});

// API route to display system status
app.get('/api/status', (req, res) => {
    res.json({
        status: "Operational",
        developer: "Anjana",
        environment: "Cloud PaaS"
    });
});

// Set the port
const PORT = process.env.PORT || 8080;

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

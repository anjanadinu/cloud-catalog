
# Enterprise Cloud Service Catalog

## Project Description

This project is a cloud service catalog developed using Node.js and Express.js. It provides information about cloud services through two API endpoints and displays a simple web interface.

## Local Port vs Vercel Production Port


During local development, this application uses port 8080. The server code sets the port with process.env.PORT || 8080, so it first checks whether an environment variable named PORT exists. If it does not, Node.js starts the Express server on port 8080, and the website is available at localhost:8080. When deployed to Vercel, the platform manages the production hosting environment and routes requests to the application. The application must be compatible with the platform's assigned runtime environment rather than depending on a fixed local port. This configuration lets the project support local testing and cloud deployment without manually changing the port.


# Weekly Work Journal – Tourism Guide Planner


## Week 1: Project Planning and Documentation
### Work Done
- Finalized the idea for the Tourism Guide Planner project.
- Defined the main purpose of the project: helping foreign tourists explore historical places and learn about their history.
- Planned the main features, including historical place information, guide booking, and an AI chatbot.
- Created the project proposal.
- Prepared the project proposal in .tex and .pdf formats.
- Created the GitHub repository for the project.
- Added a README file containing the project description, features, technology stack, project workflow, and future scalability.
### Outcome
- Developed a clear understanding of the project requirements and workflow.
- Completed the main project documentation.
- Set up and organized the GitHub repository for further development.
## Week 2: Backend Setup and Database Connection
### Work Done
- Started the backend development of the Tourism Guide Planner project.
- Created and initialized the Node.js backend project.
- Added required dependencies, including Express, Mongoose, dotenv, bcrypt, JWT, CORS, and cookie-parser.
- Created the basic backend folder structure.
- Created the User model using MongoDB and Mongoose.
- Added fields for user information such as name, email, password, role, country, and languages.
- Added guide-related information to support tourist and guide roles.
- Set up MongoDB Atlas for the project database.
- Created the database connection configuration.
- Created and configured the main app.js file.
- Connected the Express application with MongoDB.
### Outcome
- Successfully set up the backend development environment.
- Created the main User model for tourists and guides.
- Connected the backend application with the MongoDB database.
- Improved understanding of how Express, MongoDB, and Mongoose work together.
## Week 3: Database Models and Backend Structure
### Work Done
- Created the HistoricalPlace model.
- Added fields such as place name, description, history, location, images, architecture, cultural importance, important events, and interesting facts.
- Created the Booking model to manage guide bookings.
- Connected tourists, guides, and historical places using MongoDB references.
- Added booking details such as date, time, message, and booking status.
- Created the Review model.
- Added fields for tourist, guide, booking, rating, and comments.
- Completed the main database models required for the core functionality of the project.
- Started organizing the backend route structure.
- Planned separate routes for authentication, historical places, guides, bookings, and reviews.
- Studied the use of routers and middleware for handling API requests.
### Outcome
- Completed the main database models for the project.
- Created the basic backend structure for further API development.
- Improved understanding of MongoDB relationships, API routes, and backend application flow.
- Prepared the project for the next stage of API development and testing.
## Week 4: API Development and Backend Integration
### Work Done
- Continued the backend development of the Tourism Guide Planner project.
- Created authentication middleware to protect APIs that require users to be logged in.
- Connected authentication middleware with protected routes.
- Developed authentication APIs for signup, login, and logout.
- Created the Historical Places router for adding, viewing, updating, and deleting historical places.
- Created the Guide router for viewing and searching available guides.
- Created the Booking router for booking guides and managing booking requests.
- Added booking status functionality such as pending, accepted, rejected, cancelled, and completed.
- Created the Review router for adding and viewing reviews and ratings for guides.
- Connected the different routers with the main app.js file.
- Used MongoDB and Mongoose to store and retrieve project data.
- Started testing backend APIs and checking the request and response flow.
### Outcome
- Developed the main backend routers of the Tourism Guide Planner project.
- Added authentication and protected important APIs using middleware.
- Created the main API flow for historical places, guides, bookings, and reviews.
- Improved understanding of how routers, middleware, models, and MongoDB work together.
- Prepared the backend for further API testing and frontend integration.
## Week 5: Backend API Testing and Preparation for Frontend Integration
### Work Done
- Continued working on the backend of the Tourism Guide Planner project.
- Reviewed authentication APIs for signup, login, and logout.
- Started testing backend APIs to check whether requests and responses were working correctly.
- Tested the JWT authentication middleware to understand how protected routes verify logged-in users.
- Checked the Historical Places APIs for adding, viewing, updating, and deleting historical places.
- Tested the Guide APIs for fetching guide information from the database.
- Reviewed the Booking APIs for creating bookings, viewing booking details, and updating booking status.
- Tested the Review APIs for submitting ratings and comments and viewing reviews of guides.
- Checked the connection between the Express backend and MongoDB database.
- Reviewed API routes, database models, and field names to identify possible errors.
- Planned the next steps for connecting the backend with the frontend.
### Outcome
- Improved understanding of backend API testing and debugging.
- Reviewed the main functionality of authentication, historical places, guide booking, and reviews.
- Identified the importance of validating requests, handling errors, and protecting routes.
- Prepared the backend for further testing and frontend integration.
- Planned the next stage of development, including profile management and connecting the frontend to the backend.
## Week 6: Backend Improvements and Profile Management
### Work Done
- Reviewed the existing backend structure and identified areas that needed improvement.
- Worked on improving request validation and error handling in API routes.
- Reviewed authentication and authorization functionality.
- Worked on profile management functionality for users.
- Planned and worked on APIs for viewing and updating user profile information.
- Checked that tourist and guide information was handled according to their roles.
- Reviewed database model fields and relationships.
- Improved the organization of backend routes and middleware.
- Checked API responses to make them easier for the frontend to use.
### Outcome
- Improved the overall organization of the backend.
- Worked on making API responses and error handling more consistent.
- Prepared user profile functionality for frontend integration.
- Improved understanding of authentication, authorization, and request validation.
## Week 7: Frontend and Backend Integration
### Work Done
- Started integrating the separately developed frontend with the backend.
- Studied the frontend folder structure and identified the pages that required backend data.
- Configured the backend API base URL for frontend communication.
- Worked on connecting the signup and login pages with authentication APIs.
- Started connecting the historical places page with the backend.
- Worked on fetching guide information from the backend APIs.
- Reviewed the request and response formats between the frontend and backend.
- Checked CORS configuration and API communication.
- Worked on handling loading states and error messages during API requests.
### Outcome
- Started connecting the frontend interface with backend services.
- Established the communication flow between the frontend and Express backend.
- Prepared authentication, historical places, and guide listing features for integration.
- Improved understanding of how frontend applications communicate with REST APIs.
## Week 8: Booking, Review, and AI Chatbot Integration
### Work Done
- Continued integrating the frontend with the backend APIs.
- Worked on connecting the guide booking functionality with the Booking APIs.
- Connected booking-related forms with backend requests.
- Worked on displaying booking information and booking status in the frontend.
- Started connecting the review and rating functionality with the Review APIs.
- Reviewed the separately developed AI chatbot and its existing functionality.
- Started integrating the AI chatbot with the Tourism Guide Planner frontend.
- Worked on connecting the chatbot interface with its AI service.
- Reviewed communication between the chatbot and the rest of the application.
### Outcome
- Continued integrating the main booking and review features.
- Worked on connecting the AI chatbot with the project frontend.
- Improved understanding of integrating multiple independently developed modules.
- Prepared the main project features for complete application testing.
## Week 9: Complete Application Testing and Debugging
### Work Done
- Tested the communication between the frontend and backend.
- Checked signup and login functionality through the frontend.
- Reviewed JWT authentication and protected page access.
- Tested historical place information and guide listing functionality.
- Checked the booking process and booking status updates.
- Reviewed review submission and display functionality.
- Tested the AI chatbot interface and its response flow.
- Identified and worked on fixing integration errors.
- Checked API URLs, request methods, response formats, and environment configurations.
- Reviewed error handling and user feedback across the application.
- Checked the application workflow from the tourist's point of view.
### Outcome
- Identified integration issues between different project modules.
- Improved the communication between frontend, backend, and AI chatbot.
- Worked on debugging and improving the overall application workflow.
- Prepared the project for final review and demonstration.
## Week 10: Final Integration, Documentation, and GitHub Preparation
### Work Done
- Reviewed the complete Tourism Guide Planner project.
- Checked the folder structure of the backend, frontend, and AI chatbot.
- Reviewed the integration of the main application features.
- Updated the project README with setup instructions and project details.
- Prepared environment variable examples without including actual secret values.
- Reviewed .gitignore to avoid uploading environment files, dependencies, and sensitive information.
- Checked the project installation and execution instructions.
- Reviewed the GitHub repository and prepared the integrated code for uploading.
- Organized the project documentation for final submission.
- Prepared an overview of the project workflow and implemented features for demonstration.
### Outcome
- Organized the backend, frontend, and AI chatbot into a unified project structure.
- Improved project documentation and setup instructions.
- Prepared the integrated project for final testing and demonstration.
- Prepared the codebase for committing and pushing to the GitHub repository.

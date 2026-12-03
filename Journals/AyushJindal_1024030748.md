# Weekly Work Journal

## Week 1: Project Planning and Documentation


### Work Done

Took part in team discussions to finalize the idea for the Tourism Guide Planner.
Identified the problems tourists face while planning trips, such as finding suitable destinations, organizing itineraries, and getting reliable travel information.
Helped define the project scope and main features: historical place information, guide booking, and an AI chatbot.
Contributed to the initial project proposal.

### Outcome

Gained a clear understanding of the project's objectives, features, target users, and system requirements.

## Week 2: Understanding LLMs and the AI Chatbot

### Work Done

Studied Large Language Models (LLMs) and how they are used in real-world applications.
Learned that an application can use an existing LLM through an API instead of building a language model from scratch.
Identified an LLM-powered chatbot as a useful addition to the project, letting tourists ask questions about destinations, attractions, and travel plans in natural language.

### Outcome

Developed a basic understanding of LLMs and their role in AI applications.
Helped refine the AI component of the project and planned its implementation.

## Week 3: Exploring LLM API Integration

### Work Done

Explored how an application sends user queries to an LLM API and receives generated responses.
Tried different tourism-related queries to see how relevant the responses were.
Explored basic prompt structuring so the model acts as a tourism assistant instead of giving generic answers.

### Outcome

Gained hands-on experience with API requests and responses when interacting with an LLM.
Built an early understanding that served as the foundation for the full chatbot implementation in Week 4.

## Week 4: Chatbot Implementation and Repository Submission


### Work Done

Designed the chatbot around two tasks: answering factual questions about a historical place, and recommending an itinerary on request.
Built it as a standalone Node.js module with separate files for API communication, prompt templates, intent routing, sample data, and testing.
Wrote a grounded prompt for factual answers that restricts the model to stored place data (history, architecture, cultural importance, events, interesting facts) to reduce incorrect answers.
Wrote an itinerary prompt that returns structured JSON (day, place ID, suggested time, duration) so the frontend can display it directly.
Added an intent-detection step that classifies each message as a fact question or an itinerary request.
Created sample data for Red Fort, Qutub Minar, and India Gate so the chatbot can be tested without waiting for the database.
Tested with the Gemini API and resolved API key problems, a retired model name, and server timeouts. Added timeout handling to the request code.
Switched to the Groq API (Llama 3.3 70B) for more reliable free access. Both test cases passed: a grounded fact answer and a valid JSON itinerary.
Stored the API key in a .env file excluded through .gitignore, with an env.example template for teammates.
Uploaded the module to a fork of the team repository and prepared a pull request for review.

## Week 5: Debugging, Testing and Backend Preparation of the Chatbot

### Work Done

Reviewed the chatbot files and the chat page on the website, and found two problems: every itinerary request returned the same plan, and some facts were wrong.
Found three gaps in the chatbot module: it assumed a place was already selected, it took the number of days from outside instead of from the tourist’s message, and it did not check the places in the AI’s itinerary against the database.
Updated the chatbot to:
find the place from the tourist’s own words, including spelling variants like “Amber Fort” and follow-up questions like “when was it built?”
read the city, number of days, interests and start time from the message
plan only with places from the requested city
remove made-up or repeated places from the AI’s itinerary
Added three new features: travel-time estimates between two places (calculated from map coordinates instead of guessed by the AI), general travel advice answers, and support for trips covering more than one city.
Fixed an API failure caused by Groq retiring the model we used (404 error). Read Groq’s deprecation notice, switched to the recommended replacement model, and made the model name a setting in the .env file so future changes need no code edit. Also added a 20-second request timeout and clearer error messages.
Built a test suite with 37 scenarios: single-day and multi-day itineraries, place facts, travel time, general advice, and edge cases such as an unknown city, an unknown place, an empty message, an off-topic request and a prompt-injection attempt. Results are shown as PASS, FAIL, WARN or REVIEW, and the suite waits and retries automatically when the API rate limit is hit.
Ran the suite on the real model: 35 of 37 cases passed, 1 failed, and there were 3 soft warnings about the AI’s wording.
Prepared the backend integration: a controller and route (POST /api/chatbot, login required) that load places from MongoDB, pass them to the chatbot, and return an honest error instead of a fake reply if the chatbot fails. Tested it against a simulated database, with all 18 checks passing.

 ### Outcome

The chatbot now handles four request types (place facts, itineraries, travel time and general advice) and gives different, checked results for different queries.
Learned about handling retired API models, rate limits and timeouts, validating AI output against real data, building a structured test suite, and how grounding works: answers are only as correct as the facts stored in the database.
Next steps: review the 1 failed case and 3 warnings, ask the backend teammate to add coordinates, category, visit duration and area to HistoricalPlace, verify the database facts against reliable sources, and merge the chatbot route and connect it to the frontend.

## Week 6: Chatbot Optimization and Accuracy Improvements
### Work Done
Worked on improving the chatbot based on the testing results from Week 5. Reviewed the failed test case and warning scenarios to identify issues in the generated responses. Improved the prompt instructions to make factual answers more accurate and ensure that itinerary recommendations follow the user's requirements. Refined the intent-detection logic to distinguish between questions about historical places, itinerary planning, travel-time calculations, and general travel advice. Improved the validation process to ensure that AI-generated place IDs match the available database records. Also worked on handling incomplete user queries and asking for additional information whenever important details, such as city or trip duration, were missing.
### Outcome
Improved the chatbot's response accuracy, intent detection, and handling of incomplete queries. Gained a better understanding of prompt optimization, AI response validation, and debugging LLM-based applications.
## Week 7: MongoDB Integration and Backend Connectivity
### Work Done
Worked on connecting the chatbot module with the actual backend of the Tourism Guide Planner. Integrated the chatbot controller and route with the existing Express.js backend. Implemented the process of fetching historical place information from MongoDB and passing the available data to the chatbot for generating responses. Ensured that the chatbot uses actual database information instead of depending entirely on sample data. Worked on handling authenticated requests through the existing login system and managing errors when database records or API responses were unavailable. Tested different chatbot requests to verify communication between the frontend, backend, MongoDB, and the LLM API.
### Outcome
Established the backend integration structure for the AI chatbot and improved its ability to generate responses using actual historical place records. Gained practical experience with MongoDB integration, Express.js controllers, API routes, authentication, and communication between different application components.
## Week 8: Frontend Integration and Chatbot Testing
### Work Done
Worked on integrating the chatbot backend with the frontend chat interface developed by the frontend teammate. Connected the chat interface with the POST /api/chatbot endpoint so that user messages could be processed by the backend and responses displayed on the website. Tested different types of user queries, including historical information, multi-day itineraries, travel-time estimates, and general travel advice. Checked whether structured itinerary responses were properly handled and displayed by the frontend. Identified and resolved issues related to API communication, response formatting, and error handling. Also verified that the chatbot maintained relevant context when users asked follow-up questions about previously discussed places.
### Outcome
Made progress towards connecting the AI chatbot with the complete Tourism Guide Planner application. Gained experience in frontend-backend integration, API testing, response handling, and debugging communication issues between application components.
## Week 9: Final Testing, Bug Fixes and Project Integration
### Work Done
Performed end-to-end testing of the AI chatbot after integrating it with the main Tourism Guide Planner application. Tested the chatbot using different user scenarios to verify the accuracy and relevance of its responses. Checked itinerary generation for different cities, trip durations, and tourist interests. Verified that factual answers were based on the available historical place data and that travel-time estimates were calculated using geographical coordinates. Reviewed error-handling mechanisms for invalid inputs, unavailable database records, API failures, and network timeouts. Made final improvements to the chatbot's prompts, intent detection, and response validation. Reviewed the project files and environment configuration to ensure that API credentials remained secure and that the chatbot module could be maintained and updated easily.
### Outcome
Completed the major development and integration activities for the AI chatbot. Improved its reliability through testing, debugging, and validation. Developed a better understanding of integrating LLM APIs into real-world applications and connecting AI functionality with an existing Node.js, Express.js, and MongoDB backend.

## Conclusion
During the nine weeks of work on the Tourism Guide Planner project, I contributed to the planning, development, testing, and integration of the AI-powered chatbot. Initially, I studied Large Language Models (LLMs), explored their applications, and understood how existing models could be integrated into applications through APIs.

I then developed a standalone chatbot module using Node.js and integrated it with the Groq API using the Llama model. The chatbot was designed to handle different types of tourism-related queries, including historical place information, itinerary recommendations, travel-time estimates, and general travel advice.

Throughout the development process, I worked on prompt engineering, intent detection, database-based response validation, structured JSON generation, error handling, and automated testing. I also worked on preparing the backend integration with Express.js and MongoDB and connecting the chatbot functionality with the frontend.

This project provided valuable practical experience in AI application development, API integration, backend development, database connectivity, and software testing. It also helped me understand the challenges of building reliable AI-powered applications, especially the importance of using accurate data and validating AI-generated responses.

Overall, the project strengthened my technical knowledge of LLMs and full-stack application development while giving me practical experience in developing an AI-powered solution for real-world tourism planning problems.

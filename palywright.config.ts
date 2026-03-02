import dotenv from 'dotenv';

//Determine the environment to load the correct .env file
const environmentPath = process.env.ENVIRONMENT 
? './env/.env${process.env.ENVIRONMENT}' 
: './env/env.dev';

//Load the environment variables
dotenv.config({ 
    path: environmentPath });
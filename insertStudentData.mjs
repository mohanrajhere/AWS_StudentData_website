import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { PutCommand, DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

// Initialize the DynamoDB Client
const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {
    // API Gateway passes the payload differently depending on the integration type.
    // This handles both direct JSON and stringified proxy payloads.
    let body = event;
    if (event.body) {
        body = typeof event.body === 'string' ? JSON.parse(event.body) : event.body;
    }

    const command = new PutCommand({
        TableName: "studentData",
        Item: {
            studentid: body.studentid,
            name: body.name,
            class: body.class,
            age: body.age
        }
    });

    try {
        await docClient.send(command);
        
        // Returning a properly formatted JSON object for API Gateway
        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*", // Required for CORS
                "Content-Type": "application/json"
            },
            body: JSON.stringify('Student data saved successfully!')
        };
    } catch (error) {
        console.error(error);
        return {
            statusCode: 500,
            body: JSON.stringify('Error saving data: ' + error.message)
        };
    }
};
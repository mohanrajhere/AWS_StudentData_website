import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { ScanCommand, DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

// Make sure to specify the region you deployed your DynamoDB table in
const client = new DynamoDBClient({ region: "us-east-2" });
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {
    const items = [];
    let lastEvaluatedKey = undefined;

    try {
        // Handle pagination using a do-while loop
        do {
            const command = new ScanCommand({
                TableName: "studentData",
                ExclusiveStartKey: lastEvaluatedKey,
            });
            
            const response = await docClient.send(command);
            items.push(...response.Items);
            lastEvaluatedKey = response.LastEvaluatedKey;
            
        } while (lastEvaluatedKey);

        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*", // Required for CORS
                "Content-Type": "application/json"
            },
            body: JSON.stringify(items)
        };
    } catch (error) {
        console.error(error);
        return {
            statusCode: 500,
            body: JSON.stringify('Error retrieving data: ' + error.message)
        };
    }
};
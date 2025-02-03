exports.handler = async () => {
    // Your serverless function goes here

    return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Hello, Serverless!' }),
    };
}
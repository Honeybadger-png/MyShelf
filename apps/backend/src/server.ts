import app from "./index.js"; // Import the app instance

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`🚀 Server is running on port ${port}`);
});
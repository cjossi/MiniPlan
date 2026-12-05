import { app } from "./app.js";

const PORT = 3000;

app.listen(PORT, "127.0.0.1", () => {
    console.log(`MiniPlan server running on http://127.0.0.1:${PORT}`);
});
console.log("OPENAI_API_KEY present:", !!process.env.OPENAI_API_KEY);
if (process.env.OPENAI_API_KEY) {
    console.log("Key length:", process.env.OPENAI_API_KEY.length);
    console.log("Starts with:", process.env.OPENAI_API_KEY.substring(0, 3));
}

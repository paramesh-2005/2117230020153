import axios from "axios";

let TOKEN = process.env.NEXT_PUBLIC_API_TOKEN || "";

export const setToken = (token) => {
  TOKEN = token;
};

export const Log = async (stack, level, pkg, message) => {
  try {
    await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );
  } catch (err) {
    // silently fail (DO NOT console.log)
  }
};
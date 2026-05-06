import { Log, setToken } from "./logger.js";

setToken(process.env.NEXT_PUBLIC_API_TOKEN || "");

Log("frontend", "info", "api", "test log working");

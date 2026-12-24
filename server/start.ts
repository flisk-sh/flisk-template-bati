// `npm start`. React and Vike read NODE_ENV when they load, so it is set before the server is imported.
process.env.NODE_ENV ??= "production";
await import("./node");

export {};

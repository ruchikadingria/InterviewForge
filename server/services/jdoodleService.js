const LANGUAGE_CONFIG = {
  cpp: { language: "cpp17", versionIndex: "2" },
  java: { language: "java", versionIndex: "4" },
  python: { language: "python3", versionIndex: "5" },
};

export const executeCode = async ({ language, sourceCode, stdin = "" }) => {
  const config = LANGUAGE_CONFIG[language];
  if (!config) throw new Error("Unsupported programming language");
  if (!sourceCode || sourceCode.trim() === "") {
    throw new Error("Source code cannot be empty");
  }

  const clientId = process.env.JDOODLE_CLIENT_ID;
  const clientSecret = process.env.JDOODLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error("JDoodle credentials are not configured");
  }

  let response;
  try {
    response = await fetch("https://api.jdoodle.com/v1/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId,
        clientSecret,
        script: sourceCode,
        stdin,
        language: config.language,
        versionIndex: config.versionIndex,
      }),
    });
  } catch (error) {
    throw new Error(`Unable to connect to JDoodle: ${error.message}`);
  }

  const data = await response.json();
  if (!response.ok || data.error) {
    throw new Error(data.error || `JDoodle request failed (${response.status})`);
  }

  const output = data.output || "";
  return {
    language: config.language,
    version: config.versionIndex,
    compile: { stdout: "", stderr: "", output: "", code: null, signal: null, message: "", status: null, memory: null, cpuTime: null, wallTime: null },
    run: { stdout: output, stderr: "", output, code: data.statusCode === 200 ? 0 : data.statusCode, signal: null, message: "", status: data.statusCode === 200 ? "success" : "error", memory: data.memory ?? null, cpuTime: data.cpuTime ?? null, wallTime: null },
  };
};

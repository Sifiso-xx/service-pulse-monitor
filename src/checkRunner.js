function classifyCheck({ statusCode, responseMs }) {
  if (statusCode >= 500) {
    return "down";
  }
  if (statusCode >= 400 || responseMs > 2000) {
    return "degraded";
  }
  return "healthy";
}

function shouldOpenIncident(previousState, currentState) {
  return previousState !== "down" && currentState === "down";
}

function summarizeChecks(checks) {
  if (checks.length === 0) {
    return { uptimePercent: 0, averageResponseMs: 0 };
  }

  const successful = checks.filter((check) => check.state === "healthy").length;
  const totalResponseMs = checks.reduce((sum, check) => sum + check.responseMs, 0);

  return {
    uptimePercent: Math.round((successful / checks.length) * 100),
    averageResponseMs: Math.round(totalResponseMs / checks.length)
  };
}

module.exports = {
  classifyCheck,
  shouldOpenIncident,
  summarizeChecks
};

export function evaluateProject(agentResults) {
  const scores = {
    codeQuality: 0,
    security: 0,
    testCoverage: 0,
    performance: 0,
    maintainability: 0,
    documentation: 0
  };

  // Evaluate based on agent outputs
  if (agentResults.planner?.result) {
    scores.maintainability += 15;
    scores.documentation += 10;
  }

  if (agentResults.architect?.result) {
    scores.codeQuality += 20;
    scores.maintainability += 15;
    scores.performance += 15;
  }

  if (agentResults.frontend?.result) {
    scores.codeQuality += 15;
    scores.performance += 10;
  }

  if (agentResults.backend?.result) {
    scores.codeQuality += 15;
    scores.security += 15;
    scores.performance += 15;
  }

  if (agentResults.database?.result) {
    scores.performance += 15;
    scores.maintainability += 10;
  }

  if (agentResults.qa?.result) {
    scores.testCoverage += 70;
    scores.codeQuality += 10;
  }

  if (agentResults.security?.result) {
    scores.security += 70;
    scores.codeQuality += 5;
  }

  if (agentResults.devops?.result) {
    scores.performance += 20;
    scores.maintainability += 15;
  }

  if (agentResults.docs?.result) {
    scores.documentation += 80;
    scores.maintainability += 10;
  }

  if (agentResults.reviewer?.result) {
    scores.codeQuality += 20;
    scores.maintainability += 15;
  }

  // Calculate overall score
  const overall = Math.round(
    Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length
  );

  // Generate recommendations
  const recommendations = [];
  if (scores.security < 70) recommendations.push('Improve security measures and add authentication');
  if (scores.testCoverage < 70) recommendations.push('Add comprehensive test coverage');
  if (scores.documentation < 70) recommendations.push('Enhance documentation and code comments');
  if (scores.performance < 70) recommendations.push('Optimize performance and add caching');
  if (scores.codeQuality < 70) recommendations.push('Refactor code for better quality');
  if (scores.maintainability < 70) recommendations.push('Improve code maintainability and structure');

  return {
    scores,
    overall,
    recommendations,
    readiness: overall >= 80 ? 'production' : overall >= 60 ? 'staging' : 'development'
  };
}

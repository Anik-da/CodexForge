import { EvaluationService } from './services/evaluation.service';

export function evaluateProject(agentResults) {
  return EvaluationService.evaluate(agentResults);
}

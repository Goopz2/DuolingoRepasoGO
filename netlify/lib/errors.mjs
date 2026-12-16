// retryable: si el navegador debe volver a intentarlo solo.
export class GenerationError extends Error {
  constructor(message, status = 502, retryable = status >= 500 || status === 429) {
    super(message);
    this.status = status;
    this.retryable = retryable;
  }
}

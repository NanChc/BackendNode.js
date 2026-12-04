// Error personalizado que lleva consigo el código de estado HTTP
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

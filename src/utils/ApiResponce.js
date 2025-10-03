class ApiResponce {
  constructor(statusCode, data, message = "Success", errors = []) {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.errors = errors;   // now this exists
    this.success = statusCode < 400;
  }
}

export { ApiResponce };

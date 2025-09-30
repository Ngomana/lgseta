export const ApiError = {
  NotFound: (message: string) => ({
    status: 404,
    message: message || 'Resource not found',
  }),
  BadRequest: (message: string) => ({
    status: 400,
    message: message || 'Bad request',
  }),
  InternalServerError: (message: string) => ({
    status: 500,
    message: message || 'Internal server error',
  }),
  Unauthorized: (message: string) => ({
    status: 401,
    message: message || 'Unauthorized access',
  }),
  Forbidden: (message: string) => ({
    status: 403,
    message: message || 'Forbidden access',
  }),
  Conflict: (message: string) => ({
    status: 409,
    message: message || 'Conflict with existing resource',
  }),
  ServiceUnavailable: (message: string) => ({
    status: 503,
    message: message || 'Service is currently unavailable',
  }),
  CustomError: (status: number, message: string) => ({
    status: status,
    message: message || 'An error occurred',
  }),
};
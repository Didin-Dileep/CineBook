export const validateBody = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return next(Object.assign(new Error('Validation failed'), { status: 400, details: result.error.flatten() }));
  }
  req.body = result.data;
  next();
};

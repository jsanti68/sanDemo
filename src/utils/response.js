const success = (res, data, statusCode = 200) =>
  res.status(statusCode).json({ success: true, data });

const paginated = (res, data, meta) =>
  res.status(200).json({ success: true, data, meta });

const error = (res, message, statusCode = 400) =>
  res.status(statusCode).json({ success: false, message });

module.exports = { success, paginated, error };

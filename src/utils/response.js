const response = (h, status, message, data = null, code = 200) => {
  const responseObj = {
    status,
    message,
  };

  if (data !== null) {
    responseObj.data = data;
  }

  return h.response(responseObj).code(code);
};

module.exports = response;
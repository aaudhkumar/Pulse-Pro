
export const getApiErrorMessage = (err, fallback = "Something went wrong") => {
  const errors = err?.response?.data?.errors;
  if (Array.isArray(errors) && errors.length > 0) {
    return errors.map((item) => item.message).join(" ");
  }
  return err?.response?.data?.message || fallback;
};

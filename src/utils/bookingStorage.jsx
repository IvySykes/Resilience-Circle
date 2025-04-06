export const getBookings = () => {
  return JSON.parse(localStorage.getItem("bookings")) || {};
};

export const setBookings = (data) => {
  localStorage.setItem("bookings", JSON.stringify(data));
};

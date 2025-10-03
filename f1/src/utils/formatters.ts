export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

export const formatDateRange = (dateString: string): string => {
  const date = new Date(dateString);
  const endDate = new Date(date);
  endDate.setDate(date.getDate() + 2); // Assuming 3-day weekend

  const startDay = date.getDate();
  const endDay = endDate.getDate();

  return `${startDay}-${endDay}`;
};

export const formatMonth = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "long" });
};
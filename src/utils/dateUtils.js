export const formatDate = (value, options = {}) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...options,
  }).format(new Date(value));

export const isEnded = (event) => new Date(event.date) < new Date();

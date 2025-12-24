import moment from 'moment';

export const formattedDate = (date: string, includeTime?: boolean) =>
  moment(date).format(includeTime ? 'MMMM Do YYYY, h:mm:ss a' : 'MMMM Do YYYY'); // Format the date

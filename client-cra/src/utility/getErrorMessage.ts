import { AxiosError } from 'axios';
import { get } from 'lodash';

export default (error: AxiosError) => {
  return get(error, 'response.data.message', error.message || 'There was an error');
};

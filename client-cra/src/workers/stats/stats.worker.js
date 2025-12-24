/* eslint-disable no-restricted-globals */

import axios from 'axios';

// worker.js

const defaultRefetchInterval = 10000;
const failureLongDelay = 10 * 60 * 1000;
const failureSmallDelay = 20000;

let consecutiveFailures = 0;
let isProcessing = false;
let refetchInterval = defaultRefetchInterval;

/**
 *
 * @param {MessageEvent<{config: {defaultHeaders: {Authorization: string}, baseURL: string, url: string}}>} event
 */
self.onmessage = function (event) {
  const config = event.data.config;

  if (!config) return;

  // Define the function to fetch data from the API
  async function fetchDataFromAPI() {
    try {
      const res = await axios.get(config.url, {
        baseURL: config.baseURL,
        headers: { ...config.defaultHeaders },
      });
      consecutiveFailures = 0; // Reset consecutive failure count on successful request
      isProcessing = false; // Mark processing as complete
      self.postMessage(res.data.package); // Send the data back to the main thread
    } catch (error) {
      console.error('Error: [stats.webworker.js]', error);
      consecutiveFailures++;

      // If consecutive more than 10 failures, increase delay time by long delay millseconds
      if (consecutiveFailures >= 10) {
        refetchInterval = failureLongDelay;
      } else {
        // else just add a small delay
        refetchInterval += failureSmallDelay;
      }

      self.postMessage(null); // Send the data back to the main thread
    } finally {
      console.log('Refetched Interval', refetchInterval);
      setTimeout(() => {
        if (consecutiveFailures >= 10) {
          consecutiveFailures = 0;
          refetchInterval = defaultRefetchInterval;
        }
        fetchDataFromAPI();
      }, refetchInterval);
    }
  }

  // If a request is already being processed, wait for it to complete before starting the next request
  if (!isProcessing) {
    isProcessing = true;
    fetchDataFromAPI();
  }
};

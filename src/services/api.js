import axios from 'axios';

// Public API for currency exchange rates (ExchangeRate-API)
const API_URL = 'https://open.er-api.com/v6/latest/INR';

export const fetchExchangeRates = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    throw error;
  }
};

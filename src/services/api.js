import axios from "axios";

const API = "https://demohotelsapi.pythonanywhere.com/hotels/";

export const getHotels = async () => {
  const response = await axios.get(API);
  console.log(response.data);
  return response.data;
};
import axios from "axios";

const API_URL = "https://api.github.com/users/1";

export const getGithubUser = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
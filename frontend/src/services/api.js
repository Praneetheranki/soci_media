// src/services/api.js
import axios from "axios";

const BASE_URL = "http://localhost:3000/api";

export const fetchOverview = () => axios.get(`${BASE_URL}/overview`);
export const fetchInsights = () => axios.get(`${BASE_URL}/insights`);
export const fetchSearchResults = (query) => axios.get(`${BASE_URL}/search?q=${query}`);
export const fetchTopicAnalysis = (tag) => axios.get(`${BASE_URL}/topic?tag=${tag}`);

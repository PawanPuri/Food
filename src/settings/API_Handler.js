
import {Base_URL} from './baseAPI'
import axios from 'axios';
export const API_Handler = axios.create({ baseURL: Base_URL });

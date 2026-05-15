import crypto from 'crypto';
import { nanoid } from 'nanoid';


export const generateSlug = (size = 10) => {
  
  return nanoid(size); 
};


export const hashData = (data) => {
  if (!data) return null;
  
  
  return crypto
    .createHash('sha256')
    .update(data)
    .digest('hex'); 
};


export const getISOString = (date = new Date()) => {
  return date.toISOString(); 
};
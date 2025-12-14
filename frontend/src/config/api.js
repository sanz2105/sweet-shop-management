// Frontend API Configuration
// Uses environment variable or defaults to localhost for development

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default API_URL;

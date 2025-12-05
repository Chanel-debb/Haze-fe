import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = 'https://hazebackend.sevalla.app/api/v1/';

export async function apiRequest(endpoint: string, method: string, body?: any) {
    const token = await AsyncStorage.getItem('access_token');
    const url = `${API_URL}${endpoint}`;
    console.log("API Request URL:", url);
    
    const options: RequestInit = {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        },
    };
    
    if (body) {
        options.body = JSON.stringify(body);
    }
    
    const response = await fetch(url, options);
    const data = await response.json();
    console.log("API Response Data:", data);
    
    return {
        ok: response.ok,
        status: response.status,
        data,
        message: data.message || data.error || null
    };
}
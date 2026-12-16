// New file for centralized API handling
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;

class APIClient {
    private async delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async request<T>(
        endpoint: string,
        options: RequestInit = {},
        retryCount: number = 0
    ): Promise<T> {
        const url = `${API_URL}${endpoint}`;
        
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 30000);
            
            const response = await fetch(url, {
                ...options,
                signal: controller.signal,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers,
                },
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.detail || `HTTP ${response.status}`);
            }
            
            return await response.json();
            
        } catch (error: any) {
            if (error.name === 'AbortError') {
                throw new Error('Request timeout');
            }
            
            // Retry on network errors
            if (retryCount < MAX_RETRIES && error.message === 'Failed to fetch') {
                await this.delay(RETRY_DELAY * (retryCount + 1));
                return this.request<T>(endpoint, options, retryCount + 1);
            }
            
            throw error;
        }
    }
}

export const apiClient = new APIClient();
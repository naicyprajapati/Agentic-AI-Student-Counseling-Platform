const API_URL = 'http://127.0.0.1:8000';

export const getCourses = async () => {
    try {
        const response = await fetch(`${API_URL}/courses`);
        if (!response.ok) throw new Error('Failed to fetch courses');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return null;
    }
};

export const chatWithAI = async (message, session_id = "default-user") => {
    try {
        const response = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message, session_id })
        });
        if (!response.ok) throw new Error('Failed to chat');
        return await response.json();
    } catch (error) {
        console.error('Chat API Error:', error);
        return { recommendations: [], error: "Connection error" };
    }
}

export const createCheckoutSession = async (data) => {
    try {
        const response = await fetch(`${API_URL}/payments/create-checkout-session`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('Failed to create session');
        return await response.json();
    } catch (error) {
        console.error('Payment API Error:', error);
        return null;
    }
};

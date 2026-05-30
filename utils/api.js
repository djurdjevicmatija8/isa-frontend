import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// Sigurno postavljanje tokena pre slanja zahteva
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
        // Kompatibilnost za Axios 1.x i starije verzije
        if (config.headers.set) {
            config.headers.set('Authorization', `Bearer ${token}`);
        } else {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
    }
    return config;
});

// Presretač za automatsko osvežavanje na 401 i 403 greške
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        
        if (error.response && (error.response.status === 401 || error.response.status === 403) && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refreshToken = localStorage.getItem('refreshToken');
                
                // Povlačimo novi token sa backenda
                const res = await axios.post('http://localhost:8080/api/auth/refresh', { refreshToken });
                const noviToken = res.data.token;

                // Spasavamo novi token u memoriju
                localStorage.setItem('jwtToken', noviToken);
                
                // Sigurno menjamo token u originalnom zahtevu koji je pukao
                if (originalRequest.headers.set) {
                    originalRequest.headers.set('Authorization', `Bearer ${noviToken}`);
                } else {
                    originalRequest.headers['Authorization'] = `Bearer ${noviToken}`;
                }
                
                // Ponovo šaljemo taj isti zahtev sa novim tokenom
                return api(originalRequest);
            } catch (err) {
                // Ako propadne skroz, brišemo sve i vraćamo ga na login
                localStorage.removeItem('jwtToken');
                localStorage.removeItem('refreshToken');
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;
import { api } from "./api";

export const registerUser = (userData) => {
    return api.post('/signup', userData)
}

export const loginUser = (userData) => {
    return api.post('/login', userData)
}

export const getMe = () => {
    return api.get('/me')
}

export const logout = () => {
    return api.post('/logout')
}

import { api } from "./api";

export const askQuestion = (data) => {
    return api.post('/ask', data)
}

export const getAllQuestions = () => {
    return api.get('/getall')
}

export const getQuestionbYSlug = (slug) => {
    return api.get(`/getbyslug/${slug}`)
}

export const deleteQuestion = (id) => {
    return api.delete(`/delete/${id}`)
}

export const pinQuestion = (id) => {
    return api.patch(`/pin/${id}`)
}

export const closeQuestion = (id) => {
    return api.patch(`/close/${id}`)
}

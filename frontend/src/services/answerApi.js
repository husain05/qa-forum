import { api } from "./api";

export const postAnswer = (data, id) => {
    return api.post(`/postanswer/${id}`, data)
}

export const getAllAnswerBySlug = (slug) => {
    return api.get(`/getallanswer/${slug}`)
}

export const upvoteAnswer = (id) => {
    return api.patch(`/upvote/${id}`)
}

export const deleteAnswer = (id) => {
    return api.delete(`/deleteanswer/${id}`)
}

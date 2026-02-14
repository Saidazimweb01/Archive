import { createRandomPost } from "./AtomicProvider";
import { initialState } from "./AtomicStates";

export default function reducer(state, action) {
    switch (action.type) {
        case "POST_faker":
            return { ...state, posts: [...state.posts, createRandomPost()] }
        case "TITLE_VALUE":
            return { ...state, title: action.payload }
        case "BODY_VALUE":
            return { ...state, body: action.payload }
        case "SEARCH":
            return { ...state, search: action.payload }
        case "ADD_post":
            return { ...state, posts: [action.payload, ...state.posts], title: "", body: "" }
        case "ARCHIVE":
            return { ...state, archives: [...state.archives, action.payload] }
        case "DEL":
            return { ...state, archives: action.payload }
        case "SEARCH_end":
            return { ...state, posts: action.payload }
        default:
            throw new Error("Bunday action ishlatma")
    }


}
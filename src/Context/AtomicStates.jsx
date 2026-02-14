import { createRandomPost } from "./AtomicProvider";

export const initialState = {
    posts: Array.from({ length: 30 }, () => createRandomPost()),
    title: "",
    body: "",
    archives: [],
    search: ""
}
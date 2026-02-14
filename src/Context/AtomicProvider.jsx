import React, { createContext, useReducer, useState } from 'react'
import { faker } from '@faker-js/faker'
import { initialState } from './AtomicStates'
import reducer from './AtomicReducer'
export function createRandomPost() {
    return {
        title: `${faker.hacker.adjective()} ${faker.hacker.noun()}`,
        body: faker.hacker.phrase(),

        id: faker.string.uuid()
    }
}

export const PostContext = createContext()
function AtomicProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState)

    console.log(state.posts);


    function handleSubmit(e) {
        e.preventDefault()

        const newPost = {

            title: state.title,
            body: state.body,


        }

        dispatch({ type: "ADD_post", payload: newPost })

    }

    function archivedPosts(id) {
        const isArchived = state.archives.some((el => el.id == id))

        if (isArchived) {
            alert("THis post already in archives!!!")
            return
        }

        const newArchiveds = state.posts.find(el => (el.id == id))

        dispatch({ type: "ARCHIVE", payload: newArchiveds })



    }


    function deleteArchives(id) {
        const newDel = state.archives.filter((el) => {
            return el.id !== id
        })

        dispatch({ type: "DEL", payload: newDel })
    }

    function searched(e) {
        e.preventDefault()
        const newSearchedFilter = state.posts.filter((el) => {
            return el.title.toLowerCase().includes(state.search.toLowerCase())
        })

        dispatch({ type: "SEARCH_end", payload: newSearchedFilter })
    }

    return (
        <PostContext.Provider value={{ state, dispatch, handleSubmit, archivedPosts, deleteArchives, searched }}>
            {children}
        </PostContext.Provider>
    )
}

export default AtomicProvider
import React, { useContext } from 'react'
import { PostContext } from '../../Context/AtomicProvider'

function Items() {
    const { state, dispatch, archivedPosts } = useContext(PostContext)

    console.log(state.archives);



    return (
        <>
            {
                state.posts.map((el, index) => (

                    state.posts.length ? (
                        <li onClick={() => archivedPosts(el.id)} key={index} className='items'>
                            <h2 className='title'>{index + 1}. {el.title}</h2>
                            <p className='text'>{el.body}</p>
                        </li>
                    )
                        :
                        (
                            <>
                                <p>Bunday todo yo'q</p>
                            </>
                        )

                ))
            }
        </>
    )
}

export default Items
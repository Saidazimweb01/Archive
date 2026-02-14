
import React, { useContext } from 'react'
import { PostContext } from '../../Context/AtomicProvider'

function Archives() {
    const { state, dispatch, deleteArchives } = useContext(PostContext)

    return (
        <>
            <div className='archives'>
                <div className="container">
                    <h1 className='archives__title'> Archives:</h1>
                    <ul className='archives__list'>
                        {
                            state.archives.map((el, index) => (
                                <li key={index} onClick={()=> deleteArchives(el.id)} className='archives__item'>
                                    <h3 className='archives__name'>{el.title}</h3>
                                    <p className='archives__info'>{el.body}</p>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Archives
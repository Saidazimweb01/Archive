import React, { useContext } from 'react'
import { PostContext } from '../../Context/AtomicProvider'

function Header() {

    const { state, handleSubmit, dispatch } = useContext(PostContext)
    return (
        <>
            <header className='head'>
                <div className="container">
                      
                    <div className="head__box">
                        <form onSubmit={handleSubmit} action="#">
                            <input type="text" placeholder='Post Title' onChange={(e) => dispatch({ type: "TITLE_VALUE", payload: e.target.value })} value={state.title} className='title-post' />
                            <textarea maxLength={85} onChange={(e) => dispatch({ type: "BODY_VALUE", payload: e.target.value })} value={state.body} placeholder='Post Body'></textarea>
                            <button type='submit'>Add Post</button>
                        </form>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header
import React, { useContext } from 'react'
import { PostContext } from '../../Context/AtomicProvider'

function Search() {

    const { state, dispatch, searched } = useContext(PostContext)

    console.log(state.search);

    return (
        <>
            <div className="container">
                <div className="search-box">
                    <form onSubmit={searched} action="#">
                        <input type="search" className='search-inp' value={state.search} onChange={(e) => dispatch({ type: "SEARCH", payload: e.target.value })} placeholder='Search' />
                        <button type='submit'>Search</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Search
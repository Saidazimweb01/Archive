import React, { useContext, useState } from 'react'
// import Child from '../Child/Child'
import Header from '../Header/Header'
import AtomicProvider, { PostContext } from '../../Context/AtomicProvider'
import Lists from '../Lists/Lists'
import Archives from '../Archives/Archives'
import Search from '../Search/Search'

function App() {
  const { state } = useContext(PostContext)

  // console.log(state.posts);


  return (
    <>
      <Search />
      <Header />
      <Lists />
      <Archives />

    </>
  )
}

export default App
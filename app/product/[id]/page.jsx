import React from 'react'

const page = async ({params}) => {
    const {id} = await params ;
    console.log("id" , id)
  return (
    // <div>page</div>
    <>
    <h1>dynamic routing thorug slug id</h1>
    <h1>{id}</h1>
    </>
  )
}

export default page
import React from 'react'

const page = async ({params}) => {

   const {slug} = await  params
  return (
    // <div>page</div>
    <>
    <h1>mutli urls</h1>

    <h2>
        {/* {slug} */}
         <p>{slug.join(" / ")}</p>
    </h2>
    </>
  )
}

export default page
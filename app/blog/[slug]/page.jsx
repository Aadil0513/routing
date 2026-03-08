import React from 'react'

const page = async ({params}) => {
    const {slug} =  await params
  return (
    // <div>page</div>
    <>

    <h1>user params or dynamic routing</h1>
    <h1>
        {slug}

    </h1>
    </>
  )
}

export default page
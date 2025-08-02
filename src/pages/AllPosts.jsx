import React, { useEffect, useState } from 'react'
import service from "../appwrite/config"
import {Container, Postcard} from "../components/index"

function AllPosts() {
    
    const [posts,setPosts] = useState([])

    //whenever this component will be rendered, useeffect will run
    useEffect(()=>{
        service.getAllPost([]).then((posts)=>{
            if (posts){
                setPosts(posts.documents)
            }
        })
    })
  
    return (
    <div className='w-full py-8'>
        <Container>
            <div className='flex flex-wrap'>
                {
                    posts.map((post)=>(
                        <div key={post.$id} className='p-2 w-1/4'>
                            <Postcard $id = {post.$id} title={post.title} featuresImage={post.featuresImage}></Postcard>
                        </div>
                    ))
                }
            </div>
        </Container>
    </div>
  )
}

export default AllPosts

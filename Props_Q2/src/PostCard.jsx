import React from 'react'

import CommentItem from "./CommentItem";

function PostCard({post}){
    return(
        <>
        <div style={{textAlign:"center", border:"1px solid black",}}>
           <h3>{post.username}</h3> 
           <p>{post.content}</p>

           <h3>

          Likes:

          <span
            style={{
              color:
                post.likes > 50
                  ? "red"
                  : "black",

              fontWeight:
                post.likes > 50
                  ? "bold"
                  : "normal"
            }}
          >

            {post.likes}

          </span>

        </h3>

           <h3>Comments</h3>
           {
            post.comments.map((comment,index)=>(
                <CommentItem key={index} text={comment}/>
            ))
           }
           </div>
        </>
    )

}
export default PostCard
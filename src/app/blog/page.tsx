import React from 'react'
import * as Blog from "@/features/blog/components/index"

const BlogPage =  async () => {
  const posts = await fetch("http://localhost:3000/api/v1/blog/getAllBlogs", {
    cache: "no-cache"
  })
  return (
    <div>
      <Blog.BlogImage/>
      <Blog.BlogList/>
    </div>
  )
}

export default BlogPage
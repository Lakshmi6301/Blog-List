// Write your JS code here
// Write your JS code here
import './index.css'
import BlogItem from '../BlogItem'

const BlogList = ({blogsList}) => (
  <ul className="blog-list">
    {blogsList.map(blog => (
      <BlogItem key={blog.id} blogDetails={blog} />
    ))}
  </ul>
)

export default BlogList

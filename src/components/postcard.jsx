import services from '../appwrite/databases.js'
import { Link } from 'react-router-dom'

function PostCard({ $id, featuredImage, title }) {
  return (
    <Link to={`/post/${$id}`} className="post-card">
      <div>
        <div>
          <img src={services.getFilePreview(featuredImage)} alt={title} />
        </div>
        <h2>{title}</h2>
      </div>
    </Link>
  );
}
export default PostCard;

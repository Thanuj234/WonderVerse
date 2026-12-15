import {useNavigate} from "react-router-dom";
import SocialLayout from "../components/dashboard/SocialLayout";
import PostComposer from "../components/dashboard/PostComposer";
export default function Create(){const navigate=useNavigate();return <SocialLayout><h1>Create</h1><p>Share a discovery, a story, a quest or something you made.</p><PostComposer onPostCreated={post=>navigate(`/posts/${post.id}`)}/><section className="wv-panel social-tip">Photos are publicly accessible. Share only photographs you have permission to publish.</section></SocialLayout>}

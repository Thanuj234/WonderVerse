import {useEffect,useState} from "react";
import {useParams,Link,useNavigate} from "react-router-dom";
import {getPost} from "../api/postApi";
import PostCard from "../components/dashboard/PostCard";
import SocialLayout from "../components/dashboard/SocialLayout";
export default function PostDetails(){const {id}=useParams();const navigate=useNavigate();const [post,setPost]=useState(null);const [error,setError]=useState("");useEffect(()=>{let active=true;setPost(null);setError("");getPost(id).then(p=>{if(active)setPost(p)}).catch(()=>{if(active)setError("This experience is unavailable.")});return()=>{active=false}},[id]);return <SocialLayout><Link to="/home">← Home</Link><h1>Experience</h1>{error?<p>{error}</p>:post?<PostCard post={post} onUpdated={setPost} onDeleted={()=>navigate("/home")}/>:<p>Loading experience...</p>}</SocialLayout>}

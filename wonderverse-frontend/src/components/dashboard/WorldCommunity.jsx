import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import {getFeed} from "../../api/postApi";
import PostCard from "./PostCard";
import PostComposer from "./PostComposer";
import "../../styles/finalEnhancements.css";
export default function WorldCommunity({world}){
 const [posts,setPosts]=useState([]),[page,setPage]=useState(0),[more,setMore]=useState(false),[busy,setBusy]=useState(true),[error,setError]=useState(false),[revision,setRevision]=useState(0);
 useEffect(()=>{let active=true;setBusy(true);setError(false);getFeed(world,page,5).then(data=>{if(!active)return;const rows=Array.isArray(data)?data:data.content;if(!Array.isArray(rows))throw Error("Invalid feed");setPosts(old=>page===0?rows:[...new Map([...old,...rows].map(p=>[p.id,p])).values()]);setMore(Array.isArray(data)?rows.length===5:!data.last);}).catch(()=>{if(active)setError(true)}).finally(()=>{if(active)setBusy(false)});return()=>{active=false}},[world,page,revision]);
 function refresh(){setPage(0);setRevision(v=>v+1)}
 return <section className="wv-final-community"><header><h2>{world[0]+world.slice(1).toLowerCase()} community</h2><Link to={`/home?world=${world}`}>Full feed</Link></header><PostComposer selectedWorld={world} onPostCreated={refresh}/>{error&&<p role="alert">Could not load posts. <button onClick={()=>setRevision(v=>v+1)}>Retry</button></p>}{posts.map(post=><PostCard key={post.id} post={post} onUpdated={refresh} onDeleted={()=>setPosts(old=>old.filter(p=>p.id!==post.id))}/>)}{busy&&<p role="status">Loading experiences…</p>}{!busy&&!error&&!posts.length&&<p>No experiences yet. Share the first one!</p>}{more&&!busy&&!error&&<button className="secondary-button" onClick={()=>setPage(p=>p+1)}>Load more</button>}</section>
}

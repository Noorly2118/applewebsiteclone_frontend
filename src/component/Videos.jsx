import React,{useState,useEffect} from 'react'
import '../Video.css'

function Videos() {
   const [Videos,setVideos]=useState([]);
    const [loading,setloading]=useState(true);
    const [error,setError]=useState(false)
    useEffect(()=>{
        fetch('https://www.googleapis.com/youtube/v3/search?key=AIzaSyBDuglq6r56qMQPCAU4hbFvQfKm-rhTato&channelId=UCE_M8A5yxnLfW0KghEeajjw&part=snippet,id&order=date&maxResults=10')
        .then(res=>res.json())
        .then(data=>{
            setVideos(data.items)
            setloading(false)

        })
        .catch(error=>{
            setloading(false)
            setError(error.message)
        })
       
    },[])
 if(loading)return <p>Loading....</p>
if (error) {
 return <p>Error {error}</p>   
}


  return (
<div className="videos-container">
  <h1>Videos</h1>
  <div className="videos-grid">
    {Videos.map((video) => (
      <div className="video-card" key={video.snippet.videoId}>
        <iframe
          width="100%"
          height="400"
          src={`https://www.youtube.com/embed/${video.id.videoId}`}
          title={video.snippet.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        {/* <img
          src={video.snippet.thumbnails.high.url}
          alt={video.snippet.title}
          className="video-thumb"
        /> */}
        <div className="video-body">
          <h5 className="video-title">{video.snippet.title}</h5>
          <p className="video-desc">{video.snippet.description}</p>
{/* <a href={`https://www.youtube.com/watch?v=${video.id.videoId}`}>
<button className="play-btn" >▶ Play</button></a> */}
 </div>
      </div>
    ))}
  </div>
</div>


  )
}

export default Videos

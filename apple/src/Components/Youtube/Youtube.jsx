

import React, { useState, useEffect } from 'react';
import './youtube.css';
    //UCE_M8A5yxnLfW0KghEeajjw

const API_URL = "https://www.googleapis.com/youtube/v3/search?key=AIzaSyAPwcscF0Hx-8PuSg2wBMSvYkJRfMYzbdA&channelId=UCE_M8A5yxnLfW0KghEeajjw&part=snippet,id&order=date&maxResults=12";

const Youtube = () => {
  const [youTubeVideos, setYouTubeVideos] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then(response => response.json())
      .then((data) => {
        if (data.items) {
          setYouTubeVideos(data.items);
        } else {
          console.error("YouTube API Error:", data);
        }
      })
      .catch(err => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="allVideosWrapper">
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-12">
            <div className="title-wraper">
              Latest Videos <br /><br />
            </div>
          </div>

          {youTubeVideos.map((singleVideo, i) => {
            let vidId = singleVideo.id.videoId;
            let vidLink = `https://www.youtube.com/watch?v=${vidId}`;
            return (
              <div key={i} className="col-sm-12 col-md-6 col-lg-4">
                <div className="singleVideoWrapper">
                  <div className="videoThumbnail">
                    <a href={vidLink} target="_blank" rel="noopener noreferrer">
                      <img src={singleVideo.snippet.thumbnails.high.url} alt={singleVideo.snippet.title} />
                    </a>
                  </div>
                  <div className="videoInfoWrapper">
                    <div className="videoTitle">
                      <a href={vidLink} target="_blank" rel="noopener noreferrer">
                        {singleVideo.snippet.title}
                      </a>
                    </div>
                    <div className="videoDesc">{singleVideo.snippet.description}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Youtube;

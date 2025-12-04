

import React, { useState, useEffect } from 'react';
import './youtube.css';
    //UCE_M8A5yxnLfW0KghEeajjw

const getApiUrl = () => {
  const apiKey = process.env.REACT_APP_YOUTUBE_API_KEY;
  console.log('API Key check:', apiKey ? 'Found' : 'Not found');
  if (!apiKey) {
    console.error('YouTube API key not found. Please add REACT_APP_YOUTUBE_API_KEY to environment variables.');
    return null;
  }
  return `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=UCE_M8A5yxnLfW0KghEeajjw&part=snippet,id&order=date&maxResults=12`;
};

const Youtube = () => {
  const [youTubeVideos, setYouTubeVideos] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiUrl = getApiUrl();
    if (!apiUrl) {
      setError('YouTube API key not configured. Please contact administrator.');
      return;
    }
    fetch(apiUrl)
      .then(response => response.json())
      .then((data) => {
        if (data.items) {
          setYouTubeVideos(data.items);
        } else {
          console.error("YouTube API Error:", data);
          setError("Failed to load videos");
        }
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setError("Failed to load videos");
      });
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
          {error && (
            <div className="col-12">
              <div className="alert alert-danger">{error}</div>
            </div>
          )}

          {youTubeVideos.map((singleVideo, index) => {
            let vidId = singleVideo.id.videoId;
            let vidLink = `https://www.youtube.com/watch?v=${vidId}`;
            return (
              <div key={singleVideo.id.videoId || `video-${index}`} className="col-sm-12 col-md-6 col-lg-4">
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

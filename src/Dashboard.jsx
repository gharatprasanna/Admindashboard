import React from "react";
import RevenueCard from "./RevenueCard";
import SocialStats from "./SocialStats";

import youtubeLogo from '/Images/youtubelogo.webp';
import twitterLogo from '/Images/twitter_bird_blue.webp';
import facebookLogo from '/Images/Facebook_William_Aditya_Sarana.png';
import googleLogo from '/Images/googlelogo.png';
const Dashboard = () => {
  const socialPlatforms = [
    {
      id: 1,
      platform: "YouTube",
      data: {
        logo: youtubeLogo,
        metrics: {
          views: 545721,
          comments: 2256,
          likes: 4129,
          subscribe: 3451945,
        },
      },
    },
    {
      id: 2,
      platform: "Facebook",
      data: {
        logo: facebookLogo,
        metrics: {
          engagement: 1543,
          shares: 846,
          likes: 569,
          comments: 156,
        },
      },
    },
    {
      id: 3,
      platform: "Twitter",
      data: {
        logo: twitterLogo,
        metrics: {
          tweets: 103576,
        },
      },
    },
    {
      id: 4,
      platform: "Google+",
      data: {
        logo: googleLogo,
        metrics: {
          tweets: 103576,
        },
      },
    },
  ];

  return (
    <div className="row g-4">
      <div className="col-md-4">
        <RevenueCard
          title="This Quarter"
          totalRevenue={39452.5}
          onlineRevenue={{ count: 87, percentage: 80 }}
          offlineRevenue={{ count: 68, percentage: 50 }}
        />
      </div>

      <div className="col-md-8">
        <div className="card p-3">
          <h5>Social Network</h5>
          <div className="row">
            {socialPlatforms.map(({ id, platform, data }) => (
              <SocialStats
                key={id}         // 👈 Key is now exactly 1, 2, 3, 4
                platform={platform}
                data={data}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

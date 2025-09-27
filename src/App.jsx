import Navbar from "./Navbar";
import Jhon from "./Jhon.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";

import SelectActionCard from "./SelectActionCard.jsx";
import ChartsOverviewDemo from "./ChartsOverviewDemo.jsx";
import LabelsAboveBars from "./LabelsAboveBars.jsx";
import DashboardCards from "./DashboardCards.jsx";
import BasicTable from "./BasicTable.jsx";
import BasicPie from "./BasicPie.jsx";
import CardList from "./CardList.jsx";
import StatsCard from "./StatsCard.jsx";

function App() {
  const quarterAmount = "39,452.50";
  const onlineRevenue = 87;
  const onlinePercentage = 80;
  const offlineRevenue = 68;
  const offlinePercentage = 50;

  const youtubeStats = {
    views: "545,721",
    engagement: "1,543",
    comments1: "2,256",
    shares: "846",
    likes1: "4,129",
    subscribe: "3,451,945",
    likes2: "569",
    comments2: "156"
  };
  const twitterStats = {
    tweets: "103,576"
  };

  return (
    <div className="app d-flex flex-column flex-lg-row">
      {/* Sidebar */}
      <div className="col-12 col-lg-2 p-0">
        <Navbar />
      </div>

      {/* Main content */}
      <div className="col-12 col-lg-10 p-3">
        <SelectActionCard />

        <div className="row mt-3">
          <div className="col-12 col-md-6 mb-3">
            <ChartsOverviewDemo />
          </div>
          <div className="col-12 col-md-6 mb-3">
            <LabelsAboveBars />
          </div>
        </div>

        <div className="my-3">
          <DashboardCards />
        </div>

        <div className="row mt-3">
          <div className="col-12 col-lg-8 mb-3">
            <BasicTable />
          </div>
          <div className="col-12 col-lg-4 mb-3">
            <BasicPie />
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-12 col-lg-6 mb-3">
            <CardList />
          </div>
          <div className="col-12 col-lg-6 mb-3">
            <StatsCard
              quarterAmount={quarterAmount}
              onlineRevenue={onlineRevenue}
              onlinePercentage={onlinePercentage}
              offlineRevenue={offlineRevenue}
              offlinePercentage={offlinePercentage}
              youtubeStats={youtubeStats}
              twitterStats={twitterStats}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

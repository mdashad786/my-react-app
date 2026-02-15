const Features = () => {
  return (
    <section className="features">
        <div className="feature-wrap">
            <div className="feature-img">
         <img src="VotingIllustration.svg" alt="Voting illustration" style={{ width: "70%" }} />
        </div>
        <div className="feature-card">
            <div className="cards">
          <img src="feature-card1.svg" alt="" style={{ height: "180px" }} />
          <img src="feature-card2.svg" alt="" style={{ height: "148px" }} />
          <img src="feature-card3.svg" alt="" style={{ height: "156px" }} />
        </div>
          <div className="feature-para">
         <p className="short-note">An online voting system that will <br />
            replace the centralized voting system.</p>
      </div>
          
         </div>
        
      <img src="bottom.svg" alt="" style={{ width: "100%", zIndex: "1", position: "absolute", bottom: "0" }} />
      </div>
    </section>
  );
};

export default Features;

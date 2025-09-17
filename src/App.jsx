import React, { useState, useEffect } from 'react';

const TrendingNow = () => {
  const [hoveredRow, setHoveredRow] = useState(null);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [hoveredPeriod, setHoveredPeriod] = useState(null);
  const [activePeriod, setActivePeriod] = useState(1);
  const [stars, setStars] = useState([]);

  // Generate stars for the background
  useEffect(() => {
    const generateStars = () => {
      const starArray = [];
      for (let i = 0; i < 200; i++) {
        starArray.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleDelay: Math.random() * 3
        });
      }
      setStars(starArray);
    };
    generateStars();
  }, []);

  // Generate SVG path for chart
  const generateChartPath = (growth) => {
    const points = 20;
    const width = 100;
    const height = 40;
    const isNegative = growth.includes('-');
    const growthPercent = Math.abs(parseInt(growth.replace('+', '').replace('-', '').replace('%', '')));
    
    let path = '';
    const chartPoints = [];
    
    for (let i = 0; i < points; i++) {
      const x = (i / (points - 1)) * width;
      const progress = i / (points - 1);
      
      // Create growth/decline curve with volatility
      let baseChange;
      if (isNegative) {
        // For negative trends, start high and decline (going down)
        baseChange = Math.pow(progress, 1.3) * (growthPercent / 100) * height * 0.8;
      } else {
        // For positive trends, exponential growth (going up)
        baseChange = Math.pow(progress, 1.5) * (growthPercent / 100) * height;
      }
      
      // Add more dramatic volatility
      const volatility = Math.sin(i * 0.6) * (height * 0.15) + Math.cos(i * 1.2) * (height * 0.08);
      
      let y;
      if (isNegative) {
        // For negative: start low (top of chart) and go down (bottom of chart)
        y = Math.min(height * 0.9, Math.max(height * 0.1, height * 0.2 + baseChange + volatility));
      } else {
        // For positive: start high (bottom of chart) and go up (top of chart)
        y = height - Math.min(height * 0.9, Math.max(height * 0.1, baseChange + volatility + height * 0.1));
      }
      
      chartPoints.push({ x, y });
      
      if (i === 0) {
        path += `M ${x} ${y}`;
      } else {
        path += ` L ${x} ${y}`;
      }
    }
    
    return { path, points: chartPoints, isNegative };
  };

  const trendingData = [
    { trend: "Presidential Address", ticker: "$TRUMP", searchVolume: "8.1M", growth: "+1847%", started: "2 hours ago", breakdown: "+ 1.2k more" },
    { trend: "WW3 Concerns Rising", ticker: "$VIX", searchVolume: "4.7M", growth: "+1234%", started: "3 hours ago", breakdown: "+ 892 more" },
    { trend: "AI Nuclear Warning", ticker: "$NVDA", searchVolume: "8.4M", growth: "-743%", started: "4 hours ago", breakdown: "- 892 more" },
    { trend: "China Taiwan Crisis", ticker: "$TSM", searchVolume: "6.2M", growth: "-1278%", started: "6 hours ago", breakdown: "- 743 more" },
    { trend: "Fed Emergency Meeting", ticker: "$SPY", searchVolume: "4.8M", growth: "+956%", started: "8 hours ago", breakdown: "+ 567 more" },
    { trend: "Musk Mars Colony", ticker: "$TSLA", searchVolume: "3.7M", growth: "-234%", started: "10 hours ago", breakdown: "- 445 more" },
    { trend: "OpenAI Breakthrough", ticker: "$MSFT", searchVolume: "3.1M", growth: "+612%", started: "12 hours ago", breakdown: "+ 389 more" },
    { trend: "Russia Energy Cut", ticker: "$XOM", searchVolume: "2.8M", growth: "-487%", started: "14 hours ago", breakdown: "- 312 more" },
    { trend: "Climate Summit Crisis", ticker: "$ICLN", searchVolume: "2.4M", growth: "-398%", started: "16 hours ago", breakdown: "- 267 more" },
    { trend: "Apple Vision Recall", ticker: "$AAPL", searchVolume: "2.1M", growth: "-845%", started: "18 hours ago", breakdown: "- 234 more" },
    { trend: "Bitcoin Nation Adoption", ticker: "$BTC", searchVolume: "1.9M", growth: "+289%", started: "20 hours ago", breakdown: "+ 198 more" },
    { trend: "Meta Antitrust Ruling", ticker: "$META", searchVolume: "1.7M", growth: "-634%", started: "22 hours ago", breakdown: "- 167 more" },
    { trend: "Google AI Shutdown", ticker: "$GOOGL", searchVolume: "1.5M", growth: "-798%", started: "1 day ago", breakdown: "- 143 more" },
    { trend: "Netflix Password Crackdown", ticker: "$NFLX", searchVolume: "1.3M", growth: "+167%", started: "1 day ago", breakdown: "+ 124 more" },
    { trend: "Amazon Strike Global", ticker: "$AMZN", searchVolume: "1.2M", growth: "-545%", started: "1 day ago", breakdown: "- 108 more" },
    { trend: "Disney Streaming Wars", ticker: "$DIS", searchVolume: "1.1M", growth: "+123%", started: "1 day ago", breakdown: "+ 94 more" },
    { trend: "GameStop NFT Pivot", ticker: "$GME", searchVolume: "987K", growth: "-308%", started: "2 days ago", breakdown: "- 87 more" },
    { trend: "AMC Ape Dividend", ticker: "$AMC", searchVolume: "876K", growth: "+89%", started: "2 days ago", breakdown: "+ 73 more" },
    { trend: "Palantir Defense Contract", ticker: "$PLTR", searchVolume: "765K", growth: "-176%", started: "2 days ago", breakdown: "- 62 more" },
    { trend: "BlackRock Crypto Fund", ticker: "$BLK", searchVolume: "654K", growth: "+65%", started: "2 days ago", breakdown: "+ 54 more" },
    { trend: "JPMorgan Recession Call", ticker: "$JPM", searchVolume: "543K", growth: "-243%", started: "3 days ago", breakdown: "- 41 more" },
    // New additional 21 trends
    { trend: "Quantum Computer Hack", ticker: "$IBM", searchVolume: "432K", growth: "+876%", started: "3 days ago", breakdown: "+ 298 more" },
    { trend: "Space Mining Rights", ticker: "$SPCE", searchVolume: "398K", growth: "-567%", started: "3 days ago", breakdown: "- 234 more" },
    { trend: "AR Glasses Launch", ticker: "$SNAP", searchVolume: "367K", growth: "+445%", started: "4 days ago", breakdown: "+ 189 more" },
    { trend: "Vaccine Side Effects", ticker: "$PFE", searchVolume: "356K", growth: "-923%", started: "4 days ago", breakdown: "- 345 more" },
    { trend: "Solar Flare Warning", ticker: "$ENPH", searchVolume: "334K", growth: "+234%", started: "4 days ago", breakdown: "+ 167 more" },
    { trend: "Deepfake Election", ticker: "$TWTR", searchVolume: "312K", growth: "-678%", started: "4 days ago", breakdown: "- 289 more" },
    { trend: "Gene Therapy Success", ticker: "$GILD", searchVolume: "298K", growth: "+789%", started: "5 days ago", breakdown: "+ 234 more" },
    { trend: "Chip Shortage Ends", ticker: "$AMD", searchVolume: "287K", growth: "+456%", started: "5 days ago", breakdown: "+ 198 more" },
    { trend: "Cyber Attack Banks", ticker: "$BAC", searchVolume: "276K", growth: "-1234%", started: "5 days ago", breakdown: "- 456 more" },
    { trend: "Ocean Cleanup Tech", ticker: "$ESG", searchVolume: "265K", growth: "+345%", started: "5 days ago", breakdown: "+ 123 more" },
    { trend: "Lab Grown Meat FDA", ticker: "$BYND", searchVolume: "254K", growth: "-789%", started: "6 days ago", breakdown: "- 234 more" },
    { trend: "Quantum Internet Test", ticker: "$GOOG", searchVolume: "243K", growth: "+678%", started: "6 days ago", breakdown: "+ 189 more" },
    { trend: "Asteroid Mining Deal", ticker: "$SPCE", searchVolume: "232K", growth: "+234%", started: "6 days ago", breakdown: "+ 145 more" },
    { trend: "Brain Chip Trial", ticker: "$NURO", searchVolume: "221K", growth: "-456%", started: "6 days ago", breakdown: "- 167 more" },
    { trend: "Fusion Energy Breakthrough", ticker: "$NEE", searchVolume: "210K", growth: "+1456%", started: "1 week ago", breakdown: "+ 678 more" },
    { trend: "Hologram Concert Tech", ticker: "$RBLX", searchVolume: "199K", growth: "+567%", started: "1 week ago", breakdown: "+ 234 more" },
    { trend: "Digital Currency War", ticker: "$COIN", searchVolume: "188K", growth: "-890%", started: "1 week ago", breakdown: "- 345 more" },
    { trend: "Vertical Farm IPO", ticker: "$AERO", searchVolume: "177K", growth: "+345%", started: "1 week ago", breakdown: "+ 123 more" },
    { trend: "Drone Delivery Ban", ticker: "$AMZN", searchVolume: "166K", growth: "-234%", started: "1 week ago", breakdown: "- 89 more" },
    { trend: "6G Network Launch", ticker: "$VZ", searchVolume: "155K", growth: "+789%", started: "1 week ago", breakdown: "+ 267 more" },
    { trend: "Robot Waiter Revolt", ticker: "$UBER", searchVolume: "144K", growth: "-567%", started: "1 week ago", breakdown: "- 198 more" },
    { trend: "Smart Contact Lenses", ticker: "$JNJ", searchVolume: "133K", growth: "+456%", started: "1 week ago", breakdown: "+ 145 more" }
  ].map(item => ({
    ...item,
    chartData: generateChartPath(item.growth)
  }));

  const spaceBackgroundStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: `
      radial-gradient(ellipse at top, #1a0033 0%, #000000 50%),
      radial-gradient(ellipse at bottom, #000011 0%, #000000 70%),
      linear-gradient(45deg, #000022 0%, #000000 50%, #001122 100%)
    `,
    zIndex: -3
  };

  // Pixel Grid Overlay
  const pixelGridStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundImage: `
      linear-gradient(90deg, rgba(0, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(rgba(0, 255, 255, 0.03) 1px, transparent 1px)
    `,
    backgroundSize: '8px 8px',
    zIndex: -2,
    animation: 'pixel-drift 20s linear infinite'
  };

  // Scanlines
  const scanlinesStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 255, 255, 0.03) 2px, rgba(0, 255, 255, 0.03) 4px)',
    zIndex: -1,
    animation: 'scanlines 0.1s linear infinite',
    pointerEvents: 'none'
  };

  const starsContainerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    zIndex: -1,
    overflow: 'hidden'
  };

  const getStarStyle = (star) => ({
    position: 'absolute',
    left: `${star.x}%`,
    top: `${star.y}%`,
    width: `${star.size}px`,
    height: `${star.size}px`,
    backgroundColor: '#ffffff',
    borderRadius: '0',
    opacity: star.opacity,
    animation: `twinkle 3s ease-in-out infinite ${star.twinkleDelay}s, float 20s ease-in-out infinite ${star.twinkleDelay * 2}s`,
    boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, 0.5)`,
    imageRendering: 'pixelated'
  });

  const nebulaeStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: `
      radial-gradient(ellipse 800px 400px at 20% 30%, rgba(138, 43, 226, 0.15) 0%, transparent 50%),
      radial-gradient(ellipse 600px 300px at 80% 70%, rgba(30, 144, 255, 0.1) 0%, transparent 50%),
      radial-gradient(ellipse 400px 600px at 50% 20%, rgba(255, 20, 147, 0.08) 0%, transparent 50%)
    `,
    animation: 'nebulae-drift 30s ease-in-out infinite',
    zIndex: -2
  };

  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '60px',
    background: 'rgba(0, 0, 0, 0.25)',
    backdropFilter: 'blur(12px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    zIndex: 1000,
    borderBottom: '2px solid rgba(0, 255, 255, 0.3)',
    boxShadow: '0 2px 20px rgba(0, 0, 0, 0.5), 0 0 30px rgba(0, 255, 255, 0.1)',
    boxSizing: 'border-box',
    filter: 'contrast(1.1) brightness(1.05)',
    imageRendering: 'pixelated'
  };

  const subHeaderStyle = {
    position: 'fixed',
    top: '60px',
    left: 0,
    width: '100vw',
    height: '50px',
    background: 'rgba(0, 0, 0, 0.25)',
    backdropFilter: 'blur(12px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
    borderBottom: '2px solid rgba(0, 255, 255, 0.2)',
    boxShadow: '0 2px 20px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 255, 255, 0.05)',
    filter: 'contrast(1.1) brightness(1.05)',
    imageRendering: 'pixelated'
  };

  const leftSectionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
    flex: '0 0 auto'
  };

  const centerSectionStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: '1 1 auto',
    maxWidth: '400px',
    margin: '0 20px'
  };

  const rightSectionStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: '0 0 auto'
  };

  const brandStyle = {
    fontSize: '20px',
    fontWeight: '900',
    color: '#00ffff',
    fontFamily: 'monospace',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    textShadow: '0 0 15px rgba(0, 255, 255, 0.8), 0 0 30px rgba(0, 255, 255, 0.4)',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    filter: 'contrast(1.2)',
    imageRendering: 'pixelated',
    animation: 'glow-pulse 3s ease-in-out infinite'
  };

  const navContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  };

  const getNavLinkStyle = (isHovered) => ({
    color: isHovered ? '#00ffff' : 'rgba(255, 255, 255, 0.9)',
    fontSize: '14px',
    fontWeight: '500',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textShadow: isHovered ? '0 0 12px rgba(0, 255, 255, 0.8), 0 0 24px rgba(0, 255, 255, 0.4)' : 'none',
    fontFamily: 'monospace',
    whiteSpace: 'nowrap',
    filter: 'contrast(1.1)',
    imageRendering: 'pixelated'
  });

  const searchStyle = {
    background: 'rgba(0, 0, 0, 0.3)',
    border: '2px solid rgba(0, 255, 255, 0.3)',
    borderRadius: '8px',
    padding: '10px 16px',
    color: '#fff',
    fontSize: '14px',
    fontFamily: 'monospace',
    outline: 'none',
    width: '100%',
    maxWidth: '280px',
    backdropFilter: 'blur(8px)',
    textAlign: 'center',
    boxSizing: 'border-box',
    filter: 'contrast(1.1) brightness(1.05)',
    imageRendering: 'pixelated',
    boxShadow: '0 0 15px rgba(0, 255, 255, 0.2)'
  };

  const connectButtonStyle = {
    background: 'linear-gradient(135deg, #4B5563, #6B7280)',
    border: '2px solid rgba(0, 255, 255, 0.4)',
    borderRadius: '8px',
    padding: '8px 16px',
    color: '#fff',
    fontSize: '13px',
    fontWeight: '700',
    fontFamily: 'monospace',
    cursor: 'pointer',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    transition: 'all 0.2s ease',
    boxShadow: '0 0 20px rgba(75, 85, 99, 0.4), 0 0 15px rgba(0, 255, 255, 0.2)',
    whiteSpace: 'nowrap',
    flexShrink: 0,
    filter: 'contrast(1.1) brightness(1.05)',
    imageRendering: 'pixelated'
  };

  const getPeriodButtonStyle = (index, isActive, isHovered) => ({
    color: isActive ? '#00ffff' : (isHovered ? '#00ffff' : 'rgba(255, 255, 255, 0.9)'),
    fontSize: '14px',
    fontWeight: isActive ? '600' : '500',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textShadow: (isActive || isHovered) ? '0 0 12px rgba(0, 255, 255, 0.8), 0 0 24px rgba(0, 255, 255, 0.4)' : 'none',
    fontFamily: 'monospace',
    whiteSpace: 'nowrap',
    background: 'none',
    border: 'none',
    padding: '6px 12px',
    filter: 'contrast(1.1)',
    imageRendering: 'pixelated'
  });

  const containerStyle = {
    position: 'fixed',
    top: '110px',
    left: 0,
    width: '100vw',
    height: 'calc(100vh - 110px)',
    fontFamily: 'monospace',
    color: '#ffffff',
    overflow: 'auto',
    padding: '20px'
  };

  const cardsContainerStyle = {
    width: '100%',
    height: '100%',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gridAutoRows: 'minmax(180px, auto)',
    gap: '15px',
    alignContent: 'start'
  };

  const getCardStyle = (index) => ({
    background: 'rgba(0, 0, 0, 0.4)',
    border: hoveredRow === index ? '2px solid rgba(0, 255, 255, 0.6)' : '2px solid rgba(0, 255, 255, 0.2)',
    borderRadius: '10px',
    padding: '15px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(15px)',
    minHeight: '180px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: hoveredRow === index 
      ? '0 8px 30px rgba(0, 255, 255, 0.3), 0 0 20px rgba(57, 255, 20, 0.1), inset 0 0 15px rgba(0, 255, 255, 0.05)' 
      : '0 3px 10px rgba(0, 0, 0, 0.4), inset 0 0 8px rgba(0, 255, 255, 0.02)',
    transform: hoveredRow === index ? 'translateY(-2px) scale(1.01)' : 'translateY(0) scale(1)',
    filter: hoveredRow === index ? 'contrast(1.2) brightness(1.1)' : 'contrast(1.1) brightness(1.05)',
    imageRendering: 'pixelated',
    position: 'relative',
    overflow: 'hidden'
  });

  const cardHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '8px'
  };

  const trendTitleStyle = {
    fontSize: '16px',
    fontWeight: '800',
    color: '#ffffff',
    lineHeight: '1.1',
    marginBottom: '4px',
    textShadow: '0 2px 8px rgba(0, 0, 0, 0.7), 0 0 15px rgba(0, 255, 255, 0.3)',
    letterSpacing: '-0.025em',
    filter: 'contrast(1.1)',
    imageRendering: 'pixelated'
  };

  const searchVolumeStyle = {
    fontSize: '10px',
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '400',
    marginTop: '1px',
    textShadow: '0 0 10px rgba(0, 255, 255, 0.2)',
    filter: 'contrast(1.05)',
    imageRendering: 'pixelated'
  };

  const getStatusBadgeStyle = (index) => {
    return {
      background: 'rgba(0, 255, 255, 0.1)',
      color: '#00ffff',
      fontSize: '10px',
      fontWeight: '600',
      padding: '4px 8px',
      borderRadius: '6px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      border: '1px solid rgba(0, 255, 255, 0.4)',
      backdropFilter: 'blur(5px)',
      boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
      filter: 'contrast(1.1) brightness(1.1)',
      imageRendering: 'pixelated'
    };
  };

  const chartContainerStyle = {
    height: '50px',
    margin: '10px 0 12px 0',
    position: 'relative',
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: '4px',
    border: '1px solid rgba(0, 255, 255, 0.2)',
    overflow: 'hidden',
    backdropFilter: 'blur(5px)',
    boxShadow: 'inset 0 0 10px rgba(0, 255, 255, 0.05)',
    filter: 'contrast(1.1)',
    imageRendering: 'pixelated'
  };

  const getChartStyle = (index, isNegative) => ({
    width: '100%',
    height: '100%',
    opacity: hoveredRow === index ? 1 : 0.8,
    transition: 'opacity 0.2s ease',
    filter: hoveredRow === index 
      ? `drop-shadow(0 0 6px ${isNegative ? 'rgba(255, 57, 57, 0.6)' : 'rgba(57, 255, 20, 0.6)'}) contrast(1.2)` 
      : 'contrast(1.1)',
    imageRendering: 'pixelated'
  });

  const cardFooterStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: '8px'
  };

  const growthContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '2px'
  };

  const getGrowthStyle = (growth) => ({
    color: growth.includes('-') ? '#ff3939' : '#39ff14',
    fontWeight: '900',
    fontSize: '22px',
    textShadow: growth.includes('-') 
      ? '0 0 12px rgba(255, 57, 57, 0.8), 0 0 24px rgba(255, 57, 57, 0.4)' 
      : '0 0 12px rgba(57, 255, 20, 0.8), 0 0 24px rgba(57, 255, 20, 0.4)',
    letterSpacing: '-0.02em',
    filter: 'contrast(1.2) brightness(1.1)',
    imageRendering: 'pixelated'
  });

  const getArrowStyle = (growth) => ({
    fontSize: '18px',
    color: growth.includes('-') ? '#ff3939' : '#39ff14',
    textShadow: growth.includes('-') 
      ? '0 0 10px rgba(255, 57, 57, 0.8), 0 0 20px rgba(255, 57, 57, 0.4)' 
      : '0 0 10px rgba(57, 255, 20, 0.8), 0 0 20px rgba(57, 255, 20, 0.4)',
    marginRight: '3px',
    filter: 'contrast(1.2) brightness(1.1)',
    imageRendering: 'pixelated'
  });

  const timestampStyle = {
    fontSize: '10px',
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'right',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    paddingTop: '4px',
    textShadow: '0 0 8px rgba(0, 255, 255, 0.2)',
    filter: 'contrast(1.05)',
    imageRendering: 'pixelated'
  };

  return (
    <>
      {/* Animated Space Background */}
      <div style={spaceBackgroundStyle} />
      
      {/* Pixel Grid Overlay */}
      <div style={pixelGridStyle} />
      
      {/* CRT Scanlines */}
      <div style={scanlinesStyle} />
      
      {/* Animated Nebulae */}
      <div style={nebulaeStyle} />
      
      {/* Pixelated Stars */}
      <div style={starsContainerStyle}>
        {stars.map((star) => (
          <div key={star.id} style={getStarStyle(star)} />
        ))}
      </div>

      {/* CSS Animations */}
      <style>
        {`
          @keyframes twinkle {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 1; }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-3px); }
          }
          
          @keyframes nebulae-drift {
            0%, 100% { transform: rotate(0deg) scale(1); }
            25% { transform: rotate(1deg) scale(1.05); }
            50% { transform: rotate(0deg) scale(1.1); }
            75% { transform: rotate(-1deg) scale(1.05); }
          }
          
          @keyframes pixel-drift {
            0% { transform: translateX(0px) translateY(0px); }
            25% { transform: translateX(-2px) translateY(-1px); }
            50% { transform: translateX(0px) translateY(-2px); }
            75% { transform: translateX(2px) translateY(-1px); }
            100% { transform: translateX(0px) translateY(0px); }
          }
          
          @keyframes scanlines {
            0% { transform: translateY(0); }
            100% { transform: translateY(4px); }
          }
          
          @keyframes glow-pulse {
            0%, 100% { 
              text-shadow: 0 0 15px rgba(0, 255, 255, 0.8), 0 0 30px rgba(0, 255, 255, 0.4);
            }
            50% { 
              text-shadow: 0 0 25px rgba(0, 255, 255, 1), 0 0 40px rgba(0, 255, 255, 0.6);
            }
          }
        `}
      </style>

      {/* Fixed Header */}
      <div style={headerStyle}>
        <div style={leftSectionStyle}>
          <div style={brandStyle}>INFLOOENCE</div>
          <div style={navContainerStyle}>
            {['TRADE', 'EXPLORE', 'POSITIONS', 'LEADERBOARD', 'NATIVE TOKEN', 'COMMUNITY', 'MINTING'].map((item, index) => (
              <span
                key={item}
                style={getNavLinkStyle(hoveredNav === index)}
                onMouseEnter={() => setHoveredNav(index)}
                onMouseLeave={() => setHoveredNav(null)}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        
        <div style={centerSectionStyle}>
          <input
            type="text"
            placeholder="SEARCH TOKENS"
            style={searchStyle}
          />
        </div>
        
        <div style={rightSectionStyle}>
          <button style={connectButtonStyle}>CONNECT</button>
        </div>
      </div>

      {/* Sub Header with Time Period Filter */}
      <div style={subHeaderStyle}>
        <div style={{
          display: 'flex',
          gap: '20px'
        }}>
          {['HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].map((period, index) => (
            <button
              key={period}
              style={getPeriodButtonStyle(index, activePeriod === index, hoveredPeriod === index)}
              onMouseEnter={() => setHoveredPeriod(index)}
              onMouseLeave={() => setHoveredPeriod(null)}
              onClick={() => setActivePeriod(index)}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={containerStyle}>        
        <div style={cardsContainerStyle}>
          {trendingData.map((item, index) => (
            <div
              key={index}
              style={getCardStyle(index)}
              onMouseEnter={() => setHoveredRow(index)}
              onMouseLeave={() => setHoveredRow(null)}
            >
              <div style={cardHeaderStyle}>
                <div>
                  <div style={trendTitleStyle}>{item.trend}</div>
                  <div style={searchVolumeStyle}>
                    <span style={{color: 'rgba(255, 255, 255, 0.7)', fontWeight: '600'}}>{item.ticker}</span>
                    {' • '}
                    {item.searchVolume} searches
                  </div>
                </div>
                <div style={getStatusBadgeStyle(index)}>
                  {index % 2 === 0 ? 'INFLOOENCE' : 'COMMUNITY'}
                </div>
              </div>
              
              {/* Custom SVG Chart */}
              <div style={chartContainerStyle}>
                <svg 
                  style={getChartStyle(index, item.chartData.isNegative)}
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                >
                  {/* Grid lines */}
                  <defs>
                    <pattern id={`grid-${index}`} width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0, 255, 255, 0.15)" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100" height="40" fill={`url(#grid-${index})`} />
                  
                  {/* Gradient fill under the line */}
                  <defs>
                    <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
                      {item.chartData.isNegative ? (
                        <>
                          <stop offset="0%" stopColor="rgba(255, 57, 57, 0.4)" />
                          <stop offset="100%" stopColor="rgba(255, 57, 57, 0.08)" />
                        </>
                      ) : (
                        <>
                          <stop offset="0%" stopColor="rgba(57, 255, 20, 0.4)" />
                          <stop offset="100%" stopColor="rgba(57, 255, 20, 0.08)" />
                        </>
                      )}
                    </linearGradient>
                  </defs>
                  
                  {/* Fill area */}
                  <path
                    d={`${item.chartData.path} L 100 40 L 0 40 Z`}
                    fill={`url(#gradient-${index})`}
                  />
                  
                  {/* Main trend line */}
                  <path
                    d={item.chartData.path}
                    fill="none"
                    stroke={item.chartData.isNegative ? "#ff3939" : "#39ff14"}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      filter: hoveredRow === index 
                        ? `drop-shadow(0 0 4px ${item.chartData.isNegative ? 'rgba(255, 57, 57, 1)' : 'rgba(57, 255, 20, 1)'})` 
                        : 'none'
                    }}
                  />
                  
                  {/* Data points */}
                  {hoveredRow === index && item.chartData.points.map((point, i) => (
                    <circle
                      key={i}
                      cx={point.x}
                      cy={point.y}
                      r="0.8"
                      fill={item.chartData.isNegative ? "#ff3939" : "#39ff14"}
                      style={{
                        animation: `pulse-${index}-${i} 2s ease-in-out infinite`,
                        animationDelay: `${i * 0.1}s`
                      }}
                    />
                  ))}
                </svg>
                
                {/* Pulse animation styles */}
                <style>
                  {hoveredRow === index && item.chartData.points.map((_, i) => `
                    @keyframes pulse-${index}-${i} {
                      0%, 100% { opacity: 0.6; transform: scale(1); }
                      50% { opacity: 1; transform: scale(1.2); }
                    }
                  `).join('')}
                </style>
              </div>
              
              <div style={cardFooterStyle}>
                <div style={growthContainerStyle}>
                  <span style={getArrowStyle(item.growth)}>
                    {item.growth.includes('-') ? '▼' : '▲'}
                  </span>
                  <span style={getGrowthStyle(item.growth)}>{item.growth}</span>
                </div>
                <div style={timestampStyle}>{item.started}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default TrendingNow;
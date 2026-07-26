import React, { useEffect, useState } from "react";

const Footer: React.FC = () => {
  const [date, setDate ] = useState(0)

  useEffect(() => {
    setDate(new Date().getFullYear())
  }, [])
  
  return (
    <footer className="site-footer">
      <div className="container-wide footer-inner">
        <a className="brand-mark" href="#hero">
          Isaac Moses Bell<span aria-hidden="true">.</span>
        </a>
        <p>© {date} Isaac Moses Bell. Built with purpose.</p>
        <a href="#hero">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}

export default Footer

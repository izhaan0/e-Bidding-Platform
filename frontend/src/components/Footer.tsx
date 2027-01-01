// const Footer = () => {
//   return (
//     <footer className="footer">
//       <p>
//         © 2026 Delhi Waqf Property e-Bidding Portal. All Rights Reserved.
//       </p>
//     </footer>
//   )
// }

// export default Footer






const Footer = () => {
  // Exact address for Delhi Waqf Board, 5028, Daryaganj, New Delhi - 110002
  const officeAddress =
    'Delhi Waqf Board, 5028, Daryaganj, New Delhi - 110002';
  const encodedAddress = encodeURIComponent(officeAddress);
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-container">
          {/* Address Column */}
          <div className="footer-col footer-address">
            <h3>Address</h3>
            <ul className="footer-contact-list">
              <li>
                <span className="footer-icon" aria-hidden="true">
                  📍
                </span>
                <span>
                  Delhi Waqf Board,
                  <br />
                  5028, Daryaganj, New Delhi - 110002
                </span>
              </li>
              <li>
                <span className="footer-icon" aria-hidden="true">
                  📞
                </span>
                <a href="tel:01123274412">011-23274412</a>,{' '}
                <a href="tel:01123275429">011-23275429</a>
              </li>
              <li>
                <span className="footer-icon" aria-hidden="true">
                  ✉️
                </span>
                <a href="mailto:dwb-5028@delhi.gov.in">
                  dwb-5028[at]delhi[dot]gov[dot]in
                </a>
              </li>
              <li>
                <span className="footer-icon" aria-hidden="true">
                  ✉️
                </span>
                <a href="mailto:dwb_5028@hotmail.com">
                  dwb_5028[at]hotmail[dot]com
                </a>
              </li>
            </ul>
          </div>

          {/* Map Column */}
          <div className="footer-col footer-map">
            <h3>Map of Delhi Waqf Board</h3>
            <div className="footer-map-wrapper">
              <iframe
                title="Map of Delhi Waqf Board"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={mapOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-map-btn"
              >
                Open in Maps ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="footer-copy">
            <p>
              Copyright © 2026 - All Right Reserved - Official Website of
              Government of NCT of Delhi, India
            </p>
            <p>
              Designed, Developed and Maintained by{' '}
              <span className="footer-credit">Programmers of Delhi Waqf Board</span>
            </p>
          </div>

          <div className="footer-meta">
            <span>Last Updated: Recently</span>
            <span className="footer-meta-divider">|</span>
            <span>Total Visitors: __</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
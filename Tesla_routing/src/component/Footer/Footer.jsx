
import "./Footer.css";

function Footer() {
  const footerLinks = [
    {
      name: "Tesla © 2026",
      url: "https://www.tesla.com/about",
    },
    {
      name: "Privacy & Legal",
      url: "https://www.tesla.com/legal",
    },
    {
      name: "Vehicle Recalls",
      url: "https://service.tesla.com/en-US/vin-recall-search",
    },
    {
      name: "Contact",
      url: "https://www.tesla.com/contact",
    },
    {
      name: "News",
      url: "https://www.tesla.com/blog",
    },
    {
      name: "Get Updates",
      url: "https://www.tesla.com/updates",
    },
    {
      name: "Locations",
      url: "https://www.tesla.com/findus/list",
    },
    {
      name: "Learn",
      url: "https://www.tesla.com/learn",
    },
  ];

  return (
    <footer className="footer">

      {/* Legal Disclaimer */}
      <div className="footer-disclaimer">
        <p>
          1 Only available for eligible vehicles.
        </p>

        <p>
          2 Price listed does not include Destination and Order Fees,
          taxes and other fees. Subject to change. The Model Y L Premium
          starting price including the Destination and Order fees but
          excluding taxes and other fees is $65,630.
        </p>
      </div>

      {/* Footer Navigation */}
      <div className="footer-menu">
        {footerLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.name}
          </a>
        ))}
      </div>

    </footer>
  );
}

export default Footer;

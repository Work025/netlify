import "../../Stayles/Footer.css"

function Footer() {
    return (
        <div className="footer">
            <div className="footer-text">
                <p>© 2023 Netlify</p>
            </div>
            <div className="footer-ul">
                <li><a>Trust Center</a></li>
                <li><a>Privacy</a></li>
                <li><a>Security</a></li>
                <li><a>GDPR/CCPA</a></li>
                <li><a>Abuse</a></li>
            </div>
        </div>
    );

}
export default Footer;
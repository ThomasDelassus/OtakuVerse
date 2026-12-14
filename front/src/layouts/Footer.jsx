import { Link } from 'react-router';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer>
            <p className='footer'>Copyright © 2026 Otaku Verse
                <Link className='footer-link' to="/mentions-legales">Mentions légales</Link>
                <Link className='footer-link' to="/politique-confidentialite">Politique de confidentialité</Link>
            </p>
        </footer>
    );
};

export default Footer;
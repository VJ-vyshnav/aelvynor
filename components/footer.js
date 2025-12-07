class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background-color: #1C1C1C;
                    color: #F5F5F5;
                    padding: 4rem 2rem 2rem;
                }
                
                .footer-container {
                    max-width: 1440px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 3rem;
                }
                
                .footer-logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                
                .footer-logo span {
                    color: #00C2A8;
                }
                
                .footer-about p {
                    margin-bottom: 1.5rem;
                    line-height: 1.6;
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                }
                
                .social-links a {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background-color: rgba(245, 245, 245, 0.1);
                    color: #F5F5F5;
                    transition: all 0.3s ease;
                }
                
                .social-links a:hover {
                    background-color: #00C2A8;
                    transform: translateY(-3px);
                }
                
                .footer-links h3 {
                    font-size: 1.25rem;
                    font-weight: 600;
                    margin-bottom: 1.5rem;
                    position: relative;
                }
                
                .footer-links h3::after {
                    content: '';
                    position: absolute;
                    bottom: -8px;
                    left: 0;
                    width: 40px;
                    height: 3px;
                    background-color: #00C2A8;
                }
                
                .footer-links ul {
                    list-style: none;
                    padding: 0;
                }
                
                .footer-links li {
                    margin-bottom: 0.75rem;
                }
                
                .footer-links a {
                    color: #F5F5F5;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                
                .footer-links a:hover {
                    color: #00C2A8;
                }
                
                .footer-newsletter p {
                    margin-bottom: 1.5rem;
                    line-height: 1.6;
                }
                
                .newsletter-form {
                    display: flex;
                }
                
                .newsletter-form input {
                    flex: 1;
                    padding: 0.75rem;
                    border: none;
                    border-radius: 4px 0 0 4px;
                    font-size: 0.9rem;
                }
                
                .newsletter-form button {
                    padding: 0 1.5rem;
                    background-color: #00C2A8;
                    color: white;
                    border: none;
                    border-radius: 0 4px 4px 0;
                    cursor: pointer;
                    transition: background-color 0.3s ease;
                }
                
                .newsletter-form button:hover {
                    background-color: #00a38c;
                }
                
                .footer-bottom {
                    max-width: 1440px;
                    margin: 3rem auto 0;
                    padding-top: 2rem;
                    border-top: 1px solid rgba(245, 245, 245, 0.1);
                    text-align: center;
                    font-size: 0.9rem;
                }
                
                @media (max-width: 768px) {
                    .footer-container {
                        grid-template-columns: 1fr;
                    }
                    
                    .newsletter-form {
                        flex-direction: column;
                    }
                    
                    .newsletter-form input {
                        border-radius: 4px;
                        margin-bottom: 0.5rem;
                    }
                    
                    .newsletter-form button {
                        border-radius: 4px;
                        padding: 0.75rem;
                    }
                }
            </style>
            
            <div class="footer-container">
                <div class="footer-about">
                    <div class="footer-logo">
                        <i data-feather="cpu"></i>
                        Aelvynor<span>LLP</span>
                    </div>
                    <p>Pioneering the future by redefining the boundaries of agriculture, automation, and technology. **Together, we make the unseen real!**</p>
                    <div class="social-links">
                        <a href="https://twitter.com" aria-label="X (formerly Twitter)"><i data-feather="twitter"></i></a>
                        <a href="#" aria-label="LinkedIn"><i data-feather="linkedin"></i></a>
                        <a href="#" aria-label="GitHub"><i data-feather="github"></i></a>
                        <a href="#" aria-label="YouTube"><i data-feather="youtube"></i></a>
                    </div>
                </div>
                
                <div class="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#solutions">Our Divisions</a></li>
                        <li><a href="#contact">Connect</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Careers</a></li>
                    </ul>
                </div>
                
                <div class="footer-links">
                    <h3>Our Focus</h3>
                    <ul>
                        <li><a href="#">Field Robotics & AgriTech</a></li>
                        <li><a href="#">Industrial Automation</a></li>
                        <li><a href="#">Skill-Enablement Platform</a></li>
                        <li><a href="#">Technical Consulting</a></li>
                        <li><a href="#">Smart System Integration</a></li>
                    </ul>
                </div>
                
                <div class="footer-newsletter">
                    <h3>Contact Us</h3>
                    <p>Email: <a href="mailto:aelvynor@gmail.com" style="color: #00C2A8;">aelvynor@gmail.com</a></p>
                    <p>Phone: +91 8527536802 / +91 8089750558</p>
                    <p>Subscribe to our newsletter for the latest updates on robotic innovations and industry trends.</p>
                    <form class="newsletter-form">
                        <input type="email" placeholder="Your email address" required>
                        <button type="submit"><i data-feather="send"></i></button>
                    </form>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; ${new Date().getFullYear()} Aelvynor LLP. All rights reserved. | <a href="#" style="color: #00C2A8;">Privacy Policy</a> | <a href="#" style="color: #00C2A8;">Terms of Service</a></p>
            </div>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);
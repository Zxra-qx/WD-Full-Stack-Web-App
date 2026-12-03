/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This component creates the website footer.
 * It uses predefined company and contact information.
 * The component organizes the information into a footer section.
 * It displays the company name and contact email.
 * The footer appears at the bottom of the website.
 */

export default function Footer() {
    return (
        <footer className="footer">
            <h3>Internet Movies Rental Company</h3>
            <p>Contact: info@imr.example</p>
            <p>Calgary, Alberta, Canada</p>
            <p>© 2026 IMR Movies. All rights reserved.</p>
        </footer>
    );
}
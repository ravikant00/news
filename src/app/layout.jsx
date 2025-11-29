import Footer from "../components/Footer";
import Nav from "../components/Nav";
import "./globals.css";

export const metadata = {
  title: "News Portal",
  description: "Simple responsive news homepage",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}

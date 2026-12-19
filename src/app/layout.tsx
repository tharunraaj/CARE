import "./globals.css";
import "./workspace.css";
import "./botanical.css";
import "./showcase.css";

export const metadata = { title: "CARE | Personal care", icons:{icon:"/care.png"} };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

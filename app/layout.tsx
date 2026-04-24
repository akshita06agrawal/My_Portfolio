import "./globals.css";
import AnimatedBackground from "@/components/AnimatedBackground";

export const metadata = {
  title: "Akshita Agrawal | Portfolio",
  description: "Full Stack Engineer Portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="antialiased text-slate-200 selection:bg-indigo-500/30">
        <AnimatedBackground />
        {children}
      </body>
    </html>
  );
}
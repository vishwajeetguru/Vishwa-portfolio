import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "The Code Alchemist | Vishwajeet.Guru",
 description: "A four-chapter illustrated journey through the creative engineering of Vishwajeet Gawarguru, full-stack web developer and 3D motion architect.",
 applicationName: "Vishwajeet.Guru", robots: {index:true,follow:true},
 openGraph: {title:"The Code Alchemist | Vishwajeet.Guru",description:"Five years of crafting digital experiences that move.",type:"website"},
};
export const viewport: Viewport = {width:"device-width",initialScale:1,themeColor:"#181818"};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}

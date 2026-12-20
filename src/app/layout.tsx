import "@/styles/globals.css";
import { TRPCReactProvider } from "@/trpc/react";
import "@mantine/core/styles.css";
import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";
import Providers from "./_components/providers";

export const metadata: Metadata = {
    title: "Thai Tone Snap",
    description: "Learn Thai tones with a fun game",
    icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${GeistSans.variable}`}>
            <body>

                <Providers
                >
                    <TRPCReactProvider>{children}</TRPCReactProvider>
                </Providers>
            </body>
        </html>
    );
}
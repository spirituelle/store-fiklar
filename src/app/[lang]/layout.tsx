import "./globals.css"

import { Geist, Geist_Mono } from "next/font/google";
import { i18n, type Locale } from "@/i18n-config";
import { getDictionary } from "@/get-dictionary";
import QyeryClientProvider from '@/providers/QueryClientProvider'
import { CartProvider } from "@/providers/cart-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner"
import { SettingProvider } from "@/providers/setting-provider";
import {generalApi} from "@/lib/api/general"
import { Brand } from "@/lib/types";
import { AuthProvider } from "@/providers/auth-provider"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateStaticParams() {
  return i18n.locales.map((locale: string) => ({ lang: locale }));
}

export async function generateMetadata({params}: { params: Promise<{ lang: Locale }>;}) {
    const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return {
    title: dictionary['title'],
    description: dictionary['description']
  }
}

async function getBrands(lang: string){
  try {
      const brands = await generalApi.getBrands(lang);
      return brands;

  } catch {
      return [] as Brand[]
  }
}

export default async function Root({children, params} : {
  children: React.ReactNode;
  params: Promise<{ lang: string }>
}) {
  const {lang} = await params;

  const brands = await getBrands(lang)

  return (
    <html lang={lang}>
      <body  className={`${geistSans.variable} ${geistMono.variable}`}>
        <QyeryClientProvider>
          <AuthProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col">
              <SettingProvider>
                <>
                  <Header brands={brands} />
                  <main className="flex-1">
                    {children}
                  </main>
                  <Footer />
                  <Toaster />
                </>
              </SettingProvider>
              
            </div>
          </CartProvider>
           </AuthProvider>
         
        </QyeryClientProvider>
        
      </body>
    </html>
  );
}
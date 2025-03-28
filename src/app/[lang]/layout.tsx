import FixedHeader from "@/components/fixed-header"
import { Montserrat } from 'next/font/google'


const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat', 
  weight: ['400', '500', '600', '700'],
  display: 'swap',  
})

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${montserrat.className} min-h-screen`}> 
      <FixedHeader />
      <main className="bg-[#F7F7F7] min-h-[calc(100vh-4rem)]"> 
        {children}
      </main>
    </div>
  )
}
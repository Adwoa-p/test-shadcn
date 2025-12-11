import { ThemeProvider } from './components/theme-provider.jsx'
import { ModeToggle } from "@/components/mode-toggle"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar.tsx"
import { Dashboard } from './components/dashboard.js'
import {Cards} from './components/cards.tsx'

function App() {

  return (
    <>
     <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <SidebarProvider>
      <AppSidebar />
      <main>
        <div className='flex '>
          <div className='mt-10 mx-5'> 
            <ModeToggle/>
            <SidebarTrigger />
          </div>
          {/* <ModeToggle></ModeToggle> */}
          <Dashboard />
        </div>
         <Cards/>
      </main>
    </SidebarProvider>
    </ThemeProvider>
    </>
  )
}

export default App

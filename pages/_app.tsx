import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import { useState, useEffect } from 'react'
import Layout from '@/components/Layout'
import { AppData, loadData, saveData } from '@/lib/storage'

export default function App({ Component, pageProps }: AppProps) {
  const [appData, setAppData] = useState<AppData | null>(null)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const data = loadData()
    setAppData(data)
    setDarkMode(data.darkMode)
  }, [])

  useEffect(() => {
    if (appData) {
      saveData({ ...appData, darkMode })
    }
  }, [appData, darkMode])

  const updateData = (newData: AppData) => {
    setAppData(newData)
    saveData(newData)
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  if (!appData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg font-medium">Loading SID OS...</p>
        </div>
      </div>
    )
  }

  return (
    <Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
      <Component 
        {...pageProps} 
        appData={appData} 
        updateData={updateData}
        darkMode={darkMode}
      />
    </Layout>
  )
}

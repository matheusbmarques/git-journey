// import { useState } from 'react'
import styles from './App.module.scss'
import CollectionsBookmarkIcon from '@mui/icons-material/CollectionsBookmark';
import TerminalIcon from '@mui/icons-material/Terminal';
import DoubleArrowIcon from '@mui/icons-material/DoubleArrow';
import EastIcon from '@mui/icons-material/East';
import { Box, Button } from '@mui/material';
import Documentation from './assets/documentation/documentation'
import PracticalExamples from './assets/practical-examples/practical-examples'
import { useEffect, useState } from 'react'

function InfoCard(props: any) {
  const { icon, title, children, buttonText, to, router } = props

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        {icon}
        <h2>{title}</h2>
      </div>
      <div className={styles.description}>{children}</div>
      <div className={styles.actions}>
        <Button
          variant="text"
          className={styles.btnText}
          endIcon={<EastIcon />}
          onClick={() => router.push(to)}
        >
          {buttonText}
        </Button>
      </div>
    </div>
  )
}

function useRouter() {
  const [path, setPath] = useState<string>(window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const push = (to: string) => {
    if (to !== window.location.pathname) {
      window.history.pushState({}, '', to)
      setPath(to)
    }
  }
  return { path, push }
}

function App() {

  const router = useRouter()

  if (router.path === '/documentation') return <Documentation />
  if (router.path === '/practical-examples') return <PracticalExamples />

  return (
    <div className={styles.main}>
      <div className={styles.content}>
        <img src="/logo-gg.png" alt="Logo Git Joruney" />

        <div className={styles.cards}>

          <InfoCard
            icon={<CollectionsBookmarkIcon />}
            title="Documentação"
            buttonText="Acessar documentação"
            to="/documentation"
            router={router}
          >
            <p>git init aprendizado</p>
            <Box sx={{ display: 'flex', gap: '8px' }}>
              <DoubleArrowIcon />
              <p>Entenda os conceitos essenciais do Git de forma simples e direta.</p>
            </Box>
          </InfoCard>

          <InfoCard
            icon={<TerminalIcon />}
            title="Exemplos práticos"
            buttonText="Acessar exemplos práticos"
            to="/practical-examples"
            router={router}
          >
            <p>git add .</p>
            <p>git commit -m <span>"colocando a teoria em prática 🚀"</span></p>
            <p>git push</p>
          </InfoCard>

        </div>

      </div>
    </div>
  )
}

export default App

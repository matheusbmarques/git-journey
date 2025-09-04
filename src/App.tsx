import styles from './App.module.scss'
import CollectionsBookmarkIcon from '@mui/icons-material/CollectionsBookmark';
import TerminalIcon from '@mui/icons-material/Terminal';
import DoubleArrowIcon from '@mui/icons-material/DoubleArrow';
import EastIcon from '@mui/icons-material/East';
import { Box, Button } from '@mui/material';
import Documentation from './assets/documentation/documentation'
import PracticalExamples from './assets/practical-examples/practical-examples'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop';

function InfoCard(props: any) {
  const { icon, title, children, buttonText, to } = props
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        {icon}
        <h2>{title}</h2>
      </div>
      <div className={styles.description}>{children}</div>
      <div className={styles.actions}>
        <Link to={to} style={{ textDecoration: 'none' }}>
          <Button
            variant="text"
            className={styles.btnText}
            endIcon={<EastIcon />}
          >
            {buttonText}
          </Button>
        </Link>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={

          <div className={styles.main}>
            <div className={styles.content}>
              <img src="/logo-gg.png" alt="Logo Git Joruney" className={styles.logo}/>

              <div className={styles.cards}>
                <InfoCard
                  icon={<CollectionsBookmarkIcon />}
                  title="Documentação"
                  buttonText="Acessar documentação"
                  to="/documentation"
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
                >
                  <p>git add .</p>
                  <p>git commit -m <span>"colocando a teoria em prática 🚀"</span></p>
                  <p>git push</p>
                </InfoCard>
              </div>
            </div>
          </div>

        } />

        <Route path="/documentation" element={<Documentation />} />
        <Route path="/practical-examples" element={<PracticalExamples />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
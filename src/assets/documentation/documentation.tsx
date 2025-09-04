import { Divider } from '@mui/material'
import styles from './Documentation.module.scss'
import CustomAccordion from '../../components/CustomAccordion'
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

import { useState } from 'react';
import { useEffect } from 'react';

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



function Documentation() {
    const [darkMode, setDarkMode] = useState(false);
    const router = useRouter();

    return (
        <div className={darkMode ? `${styles.main} ${styles.dark}` : styles.main}>
            <div className={styles.header}>
                <img src={darkMode ? "/logo-dark.png" : "/logo.png"} alt="Logo Git Journey" className={styles.logo} />
                <button className={styles.modeBtn} onClick={() => setDarkMode((d) => !d)}>
                    {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
                </button>
            </div>

            <div className={styles.content}>
                <h1>--documentation</h1>
                <Divider className={styles.divider} />

                <CustomAccordion
                    title="O que é Git?"
                    defaultExpanded
                    darkMode={darkMode}
                >
                    O Git é uma ferramenta que guarda o histórico do seu código.
                    <br />
                    Pensa nele como uma máquina do tempo: você pode salvar versões do seu projeto, voltar no tempo e trabalhar em paralelo sem perder nada.
                    <br />
                    Você pode usar o Git mesmo sem internet, porque cada cópia já tem o histórico completo.
                </CustomAccordion>

                <CustomAccordion
                    title="Qual é a diferença entre Git e GitHub/GitLab?"
                    darkMode={darkMode}
                >
                    Git é a ferramenta que controla as versões do seu projeto (funciona na sua máquina).
                    <br />
                    GitHub e GitLab são plataformas que hospedam repositórios remotos, facilitando colaboração, revisão de código e integração contínua.
                </CustomAccordion>

                <CustomAccordion
                    title="O que é repositório local e remoto?"
                    darkMode={darkMode}
                >
                    Repositório local é a pasta no seu computador com o Git ligado. Ali fica todo o histórico.
                    <br />
                    Repositório remoto é a cópia do seu projeto guardada na internet (GitHub, GitLab, Azure).
                    <br />
                    Assim você pode trabalhar no local e depois manda para o remoto para compartilhar.
                </CustomAccordion>

                <CustomAccordion
                    title="Quais são os benefícios do Git?"
                    darkMode={darkMode}
                >
                    ‍💻 Trabalho em equipe: várias pessoas podem mexer no mesmo projeto sem briga de código.
                    <br />
                    ⚡ Agilidade: cada um cria sua branch (ramo), trabalha separado e depois junta.
                    <br />
                    🔧 Integração fácil: funciona dentro de IDEs como VS Code e conecta com ferramentas de automação.
                    <br />
                    🌍 Comunidade gigante: muito material de ajuda e suporte.
                    <br />
                    📈 Escalável: serve para projetos pequenos ou enormes.
                </CustomAccordion>

                <CustomAccordion
                    title=" O que são arquivos modificados, staged e committed?"
                    darkMode={darkMode}
                >
                    Modificado (modified) → você fez alterações em um arquivo, mas elas ainda não foram registradas para entrar em um commit.
                    <br />
                    Staged (preparado) → você marcou os arquivos para entrarem no próximo commit. Isso é feito com git add.
                    <br />
                    Committed (confirmado) → os arquivos foram gravados de forma permanente no histórico do repositório (no banco de dados interno do Git).
                </CustomAccordion>

                <CustomAccordion
                    title="O que é um commit?"
                    darkMode={darkMode}
                >
                    Um commit é como tirar uma foto do seu projeto.
                    <br />
                    Ele guarda:
                    <ul>
                        <li>O estado dos arquivos.</li>
                        <li>Quem realizou a mudança.</li>
                        <li>Quando foi feito a mudança.</li>
                        <li>Um código único que identifica aquela versão.</li>
                    </ul>
                </CustomAccordion>

                <CustomAccordion
                    title="O que é uma branch?"
                    darkMode={darkMode}
                >
                    Uma branch (ramo) é como criar uma linha paralela de desenvolvimento.
                    <br />
                    Serve para:
                    <ul>
                        <li>Fazer novas funcionalidades sem mexer na versão principal (main).</li>
                        <li>Testar ideias sem estragar o que já funciona.</li>
                        <li>Alternar facilmente entre versões diferentes.</li>
                    </ul>
                </CustomAccordion>

                <CustomAccordion
                    title="O que é um merge?"
                    darkMode={darkMode}
                >
                    O merge é quando você pega duas linhas de desenvolvimento (branches) e junta em uma só.
                    <br />
                    Por exemplo, você pode criar uma branch para desenvolver uma nova funcionalidade sem afetar o código principal. Quando terminar e testar, você faz um merge para incorporar essa funcionalidade ao código principal.
                </CustomAccordion>

                <div className={styles.actions}>
                    <button
                        className={styles.examplesBtn}
                        onClick={() => router.push('/practical-examples')}
                    >
                        Exemplos práticos
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Documentation
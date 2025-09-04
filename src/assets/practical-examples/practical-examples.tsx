import React from 'react';
import { Divider } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import styles from './Practical-examples.module.scss'
import { useState } from 'react';
import { Link } from 'react-router-dom';

import ExampleBlock from '../../components/ExampleBlock';

function PracticalExamples() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  const examples = [
    {
      title: "Início e configuração",
      items: [
        { comment: "# inicia um novo repositório Git", code: "git init" },
        { comment: "# clona um repositório existente", code: "git clone https://github.com/usuario/projeto.git" },
        { comment: "# configura nome de usuário (global)", code: <>git config --global user.name <span className={styles.green}>"Seu Nome"</span></> },
        { comment: "# configura e-mail (global)", code: <>git config --global user.email <span className={styles.green}>"seuemail@email.com"</span></> },
      ]
    },
    {
      title: "Status e histórico",
      items: [
        { comment: "# mostra o estado atual dos arquivos", code: "git status" },
        { comment: "# mostra o histórico detalhado de commits", code: <>git <span className={styles.yellow}>log</span></> },
        { comment: "# histórico resumido (um commit por linha)", code: <>git <span className={styles.yellow}>log</span> --oneline</> }
      ]
    },
    {
      title: "Adicionando e confirmando alterações",
      items: [
        { comment: "# adiciona um arquivo específico", code: "git add arquivo.txt" },
        { comment: "# adiciona todos os arquivos alterados", code: "git add ." },
        { comment: "# cria um commit com mensagem", code: <>git commit -m <span className={styles.green}>“mensagem descritiva”</span></> }
      ]
    },
    {
      title: "Branchs (Ramificações)",
      items: [
        { comment: "# lista as branches", code: "git branch" },
        { comment: "# cria uma nova branch", code: "git branch minha-feature " },
        { comment: "# troca de branch", code: "git checkout minha-feature" },
        { comment: "# cria e troca para a nova branch com apenas um comando", code: "git checkout -b minha-feature" }
      ]
    },
    {
      title: "Sincronização com repositórios remotos",
      items: [
        { comment: "# baixa as alterações do repositório remoto", code: "git pull origin main" },
        { comment: "# envia as alterações para o repositório remoto", code: "git push origin minha-feature" },
        { comment: "# define o repositório remoto (caso não tenha um ainda)", code: "git remote add origin https://github.com/usuario/projeto.git" },
      ]
    },
    {
      title: "Trabalhando em equipe (merge e rebase)",
      items: [
        { comment: "# combinando duas branches", code: "git merge minha-feature" },
        { comment: "# reescreva a base dos commits", code: "git rebase main" },
      ]
    },
    {
      title: "Controle de alterações temporárias",
      items: [
        { comment: "# guarda alterações não commitadas para depois", code: "git stash" },
        { comment: "# lista stashes guardadas", code: "git stash list" },
        { comment: "# recupera mudanças guardadas", code: "git stash pop" },
      ]
    },
    {
      title: "Correções e recuperações",
      items: [
        { comment: "# volta um arquivo modificado ao último commit ", code: "git checkout -- arquivo.txt" },
        { comment: "# desfaz commit mantendo as alterações no stage", code: "git reset --soft HEAD~1" },
        { comment: "# desfaz commit e também remove do stage", code: "git reset --mixed HEAD~1" },
        { comment: "# desfaz commit e apaga alterações", code: "git reset --hard HEAD~1" }
      ]
    },
  ];

  function toggleDarkMode() {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('darkMode', next ? 'true' : 'false');
      return next;
    });
  }

  return (
    <div className={darkMode ? `${styles.main} ${styles.dark}` : styles.main}>
      <div className={styles.header}>
        <Link to={'/'}>
          <img src={darkMode ? "/logo-dark.png" : "/logo.png"} alt="Logo Git Journey" className={styles.logo} />
        </Link>
        <button
          className={styles.modeBtn}
          onClick={toggleDarkMode}>
          {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </button>
      </div>

      <div className={styles.content}>
        <h1>--practical-examples</h1>
        <Divider className={styles.divider} />

        <div className={styles.blocksGrid}>
          {examples.map((ex, idx) => (
            <ExampleBlock key={idx} title={ex.title}>
              {ex.items.map((item, i) => (
                <React.Fragment key={i}>
                  <p className={styles.comment}>{item.comment}</p>
                  <p className={styles.code}>{item.code}</p>
                </React.Fragment>
              ))}
            </ExampleBlock>
          ))}
        </div>

        <div className={styles.actions}>
          <Link to="/documentation" className={styles.examplesBtn}>
            Documentação
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PracticalExamples
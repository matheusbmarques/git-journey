import React from 'react';
import styles from './ExampleBlock.module.scss';

interface ExampleBlockProps {
  title: string;
  children: React.ReactNode;
}

const ExampleBlock: React.FC<ExampleBlockProps> = ({ title, children }) => {
  return (
    <div className={styles.example}>
      <h2>{title}</h2>
      <div className={styles.exampleItem}>
        {children}
      </div>
    </div>
  );
};

export default ExampleBlock;

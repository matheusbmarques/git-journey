import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import React from 'react';
import styles from './CustomAccordion.module.scss';

interface CustomAccordionProps {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  darkMode?: boolean;
}

const CustomAccordion: React.FC<CustomAccordionProps> = ({
  title,
  children,
  defaultExpanded = false,
  darkMode = false,
}) => (
  <Accordion defaultExpanded={defaultExpanded} className={darkMode ? `${styles.accordion} dark` : styles.accordion}>
    <AccordionSummary
      expandIcon={<ExpandMoreIcon style={darkMode ? { color: '#FFFFFF' } : {}} />}
      className={styles.title}
    style={darkMode ? { color: '#FFFFFF' } : {}}
    >
      {title}
    </AccordionSummary>
    <AccordionDetails 
        className={styles.answers}
        style={darkMode ? { color: '#8C8C8C' } : {}}>
      {children}
    </AccordionDetails>
  </Accordion>
);

export default CustomAccordion;

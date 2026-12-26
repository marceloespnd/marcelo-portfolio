import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import {
  Activity,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Cloud,
  Code,
  Code2,
  Download,
  GraduationCap,
  House,
  Languages,
  Mail,
  MapPin,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  Terminal,
  Workflow,
  Wallet,
  X
} from 'lucide-react'
import './styles.css'

const imagePath = file => `${import.meta.env.BASE_URL}images/${file}`
const appVersion = __APP_VERSION__
const currentYear = new Date().getFullYear()
const siteUrl = 'https://marceloesnd.com/'
const socialImage = `${siteUrl}images/social-card.svg`

const profile = {
  name: 'Marcelo Esperândio Lúcio',
  title: {
    PT: 'Quality Engineer Specialist · AI Quality Engineer · APIs e Sistemas Financeiros',
    EN: 'Quality Engineer Specialist · AI Quality Engineer · APIs and Financial Systems'
  },
  location: 'Barueri - SP, Brasil',
  email: 'marcelo.esperandio@outlook.com',
  whatsapp: '5511921600112',
  linkedin: 'https://linkedin.com/in/marceloesperandio',
  github: 'https://github.com/marceloespnd',
  photo: imagePath('marcelo-profile.jpg'),
  resume: {
    PT: `${import.meta.env.BASE_URL}curriculo-marcelo-esperandio.pdf`,
    EN: `${import.meta.env.BASE_URL}resume-marcelo-esperandio-en.pdf`
  }
}

const careerStart = new Date(2009, 6, 1)
const getCareerYears = () => {
  const today = new Date()
  let years = today.getFullYear() - careerStart.getFullYear()
  const anniversaryPending = today.getMonth() < careerStart.getMonth()
    || (today.getMonth() === careerStart.getMonth() && today.getDate() < careerStart.getDate())
  return anniversaryPending ? years - 1 : years
}

const seoContent = {
  PT: {
    title: 'Marcelo Esperândio Lúcio | Quality Engineer Specialist',
    description: 'Quality Engineer Specialist e SDET com foco em automação de APIs, CI/CD, sistemas financeiros e IA aplicada a testes.',
    ogTitle: 'Marcelo Esperândio Lúcio | Quality Engineer Specialist',
    ogDescription: 'Estratégias de qualidade, automação e prevenção de falhas para times que precisam de releases mais confiáveis.',
    locale: 'pt_BR'
  },
  EN: {
    title: 'Marcelo Esperândio Lúcio | Quality Engineer Specialist',
    description: 'Quality Engineer Specialist and SDET focused on API automation, CI/CD, financial systems, and AI applied to testing.',
    ogTitle: 'Marcelo Esperândio Lúcio | Quality Engineer Specialist',
    ogDescription: 'Quality strategy, test automation, and defect prevention for teams that need more reliable releases.',
    locale: 'en_US'
  }
}

const updateMeta = (selector, attributes) => {
  const element = document.head.querySelector(selector)
  if (!element) return
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value))
}

const content = {
  PT: {
    languageAria: 'Selecionar idioma',
    nav: ['Início', 'Sobre mim', 'Estudos de caso', 'Tecnologias', 'Experiência', 'Cursos', 'Formação', 'Contato'],
    heroText: years => `Há ${years} anos em qualidade de software, com atuação em instituições financeiras, telecom e mídia. Uno automação de APIs, estratégia baseada em risco e agentes de IA para tornar as entregas mais confiáveis.`,
    talkButton: 'Conversar pelo WhatsApp',
    resumeButton: 'Baixar currículo',
    stats: ['Anos acelerando qualidade em software', 'Grandes empresas na trajetória', 'Tecnologias e ferramentas aplicadas', 'Setores críticos atendidos'],
    aboutTitle: 'Como eu agrego',
    aboutText: 'Conecto engenharia, produto e negócio para priorizar riscos e definir o que precisa ser validado antes de cada entrega.',
    aboutList: ['Traduzo riscos técnicos em decisões mais claras para o time', 'Estruturo automação que agiliza o retorno dos testes e mantém seu valor ao longo do tempo', 'Elevo maturidade de QA com colaboração, priorização e evidência'],
    casesTitle: 'Estudos de caso',
    casesSubtitle: 'Desafios reais, decisões técnicas e resultados da minha atuação em qualidade de software.',
    caseLabels: ['Desafio', 'Decisão técnica', 'Entrega'],
    cases: [
      {
        title: 'Qualidade ponta a ponta em Oracle e Salesforce | V.tal',
        labels: ['Desafio', 'Estratégia e influência técnica', 'Resultados'],
        context: 'Garantir a qualidade dos fluxos críticos entre Oracle OSM, MuleSoft e Salesforce (Sales Cloud e Service Cloud), conciliando a regressão com as entregas contínuas das sprints.',
        approach: 'Ajudei a direcionar a estratégia de testes com base em risco: mapeei integrações com o time, identifiquei riscos e priorizei os cenários críticos.',
        approachDetails: <>Combinamos <strong>automação de backend e frontend com testes E2E, exploratórios e de contrato</strong>.</>,
        result: 'Maior cobertura dos fluxos críticos e regressão mais eficiente, conciliando a validação dos sistemas existentes com as novas entregas.',
        stack: ['Oracle OSM', 'Salesforce Sales Cloud', 'MuleSoft', 'Salesforce Service Cloud']
      },
      {
        title: 'Automação de testes para APIs e serviços | Banco BTG Pactual (via Evertec)',
        labels: ['Desafio', 'Estratégia e influência técnica', 'Resultados'],
        context: 'Estruturar a automação de testes de APIs e serviços distribuídos em um ambiente com baixa maturidade de automação, para elevar a qualidade das entregas e reduzir o esforço manual.',
        approach: 'Identifiquei os fluxos críticos e priorizei a automação dos cenários de maior risco e impacto para o negócio.',
        approachDetails: <>Desenvolvi testes automatizados de APIs e soluções em <strong>Java e Spring Boot</strong> para gerar e gerenciar massas de teste reutilizáveis.</>,
        result: 'Testes de APIs incorporados ao fluxo de entrega, preparação de massas mais ágil e indicadores de qualidade centralizados.',
        stack: ['Java', 'Spring Boot', 'APIs REST', 'Automação de testes']
      },
      {
        title: 'Liderança técnica de QA na migração para AWS | Banco PAN',
        labels: ['Desafio', 'Estratégia e liderança técnica', 'Resultados'],
        context: 'Manter a estabilidade dos processos de concessão e manutenção de crédito durante a migração das aplicações para a AWS, em um barramento com fluxos transacionais integrados.',
        approach: 'Como QA Lead, direcionei a estratégia de testes funcionais e não funcionais, priorizando os fluxos críticos de negócio e as integrações.',
        approachDetails: <>Integramos testes em <strong>Java, Selenium e RestAssured</strong> aos pipelines <strong>Jenkins</strong>, com análise estática de código no <strong>SonarQube</strong>.</>,
        result: 'Maior cobertura automatizada de frontend, backend e integrações, com regressão executada em CI/CD. Junto a Arquitetura e DevOps, antecipamos falhas e reduzimos os riscos da migração.',
        stack: ['Java', 'Selenium', 'RestAssured', 'AWS', 'Jenkins', 'SonarQube', 'CI/CD']
      }
    ],
    projectsNav: 'Projetos pessoais',
    projectsTitle: 'Projetos pessoais',
    projectsSubtitle: 'Aplicações que desenvolvo além da atuação profissional.',
    featuredProjectTitle: 'Quality Vision',
    featuredProjectDescription: 'Indicadores de qualidade, cenários de testes e histórico de defeitos em uma visão consolidada por projeto.',
    featuredProjectAction: 'Ver projeto no GitHub',
    dashboardTitle: 'Veltrix Dashboard',
    dashboardDescription: 'Gestão de horas e faturamento por cliente e projeto, com fechamento mensal e relatórios em PDF.',
    dashboardAction: 'Ver projeto no GitHub',
    oikonomiaTitle: 'Oikonomia',
    oikonomiaDescription: 'Controle financeiro pessoal com resumo mensal, lançamentos recorrentes, parcelamento e importação de movimentações.',
    oikonomiaAction: 'Ver projeto no GitHub',
    technologiesTitle: 'Tecnologias',
    experienceTitle: 'Experiência profissional',
    certificationsTitle: 'Cursos',
    certificationsSubtitle: 'Formação complementar em qualidade, automação e agilidade. Certificados disponíveis mediante solicitação.',
    educationTitle: 'Formação acadêmica',
    contactTitle: 'Contato',
    contactText: 'Se você precisa aumentar a confiança nas entregas, melhorar a automação ou estruturar qualidade para sistemas críticos, podemos conversar.',
    skipLink: 'Pular para o conteúdo',
    copyright: `© Veltrix ${currentYear}. Portfólio profissional de Marcelo Esperândio Lucio.`,
    skillsCategories: [
      { category: 'Linguagens e automação', icon: Code2, items: ['Java', 'Python', 'JavaScript', 'Selenium', 'Playwright', 'Cypress', 'RestAssured', 'Appium'] },
      { category: 'Qualidade e APIs', icon: ShieldCheck, items: ['Testes de contrato', 'BDD', 'Cucumber', 'APIs REST', 'Testes exploratórios'] },
      { category: 'Testes não funcionais', icon: Activity, items: ['Testes de performance', 'Testes de carga', 'Testes de estresse', 'Apache JMeter', 'Grafana k6', 'Gatling'] },
      { category: 'Nuvem e entrega', icon: Cloud, items: ['Azure DevOps', 'Jenkins', 'GitHub Actions', 'AWS', 'Kubernetes', 'CloudWatch', 'SonarQube'] },
      {
        category: 'IA aplicada à qualidade',
        icon: Bot,
        featured: true,
        tools: ['ChatGPT', 'Claude', 'Gemini', 'Codex', 'GitHub Copilot'],
        items: [
          'Geração e revisão de cenários',
          'Análise de logs e falhas',
          'Apoio à automação e revisão de código',
          'Testes e avaliação de aplicações com IA',
          'Criação de agentes de IA com foco em testes'
        ]
      }
    ],
    experiences: [
      { company: 'Novigi Solution', role: 'Quality Engineer Specialist', employment: 'Tempo integral', location: 'Barueri, São Paulo, Brasil · Remoto', year: 'Jun/2026 - o momento', tools: ['Agentes de IA', 'simISO', 'Setis', 'RestAssured'], highlights: [
        'Desenvolvo ferramentas com abordagem AI First para reduzir o tempo de testes e homologações.',
        'Crio agentes de IA para otimizar o fluxo de trabalho.',
        'Automatizo testes de APIs com RestAssured e a validação de scripts de mensageria com simISO e Setis.',
        'Crio e configuro rebatedores que simulam respostas de transações durante os testes.',
        'Apoio o time de produtos nos testes de usuário final e comunico o status do projeto em relatórios gerenciais.'
      ] },
      { company: 'V.tal', role: 'Quality Engineer', employment: 'Tempo integral', year: 'Ago/2025 - Mai/2026', highlights: [
        'Ampliei a cobertura de qualidade em integrações Salesforce FSL e Oracle OSM/SOM, da validação funcional aos contratos entre serviços.',
        'Incorporei a automação de backend ao fluxo de entrega para acelerar o feedback sobre regressões.',
        'Antecipei riscos de integração com testes exploratórios e de APIs, em colaboração contínua com desenvolvimento e produto.'
      ] },
      { company: 'Evertec', role: 'Software Development Engineer in Test (SDET)', employment: 'Tempo integral', location: 'São Paulo, Brasil · Remoto', year: 'Nov/2023 - Mai/2025', tools: ['RestAssured', 'AWS Web Services', 'BDD', 'Gherkin', 'Azure DevOps', 'Confluence', 'Jira', 'JMeter', 'Postman', 'Insomnia', 'SoapUI', 'Spring Boot', 'Mockito', 'JUnit', 'Teste unitário'], highlights: [
        'Desenvolvi a automação de testes de backend, cobrindo requisitos funcionais e não funcionais, com execução integrada ao Azure Pipelines.',
        'Criei soluções para agilizar homologações e a geração e validação de dados de teste.',
        'Desenvolvi APIs com Spring Boot e usei testes de contrato para dar mais previsibilidade à integração entre serviços.',
        'Monitorei a qualidade do código com SonarQube, identifiquei lacunas e implementei melhorias em processos, técnicas e ferramentas.',
        'Mapeei necessidades de desenvolvedores e stakeholders e elaborei documentação técnica e fluxos de processo, em ambiente Kanban.'
      ] },
      { company: 'Banco PAN', role: 'Quality Engineer | Automação de Testes, Performance e CI/CD', year: 'Out/2019 - Out/2023', tools: ['Selenium', 'RestAssured', 'JUnit', 'BDD', 'Gherkin', 'Cucumber', 'Allure', 'Zephyr', 'AWS Web Services', 'Azure DevOps', 'Jenkins', 'Confluence', 'Jira', 'MySQL', 'Athena', 'DynamoDB'], highlights: [
        'Atuei na liderança técnica do Chapter de QA, padronizando práticas e estratégias de teste ponta a ponta com DevOps e desenvolvimento.',
        'Defini estratégias de teste adequadas a cada entrega, do início do desenvolvimento à validação em produção.',
        'Evoluí a automação de frontend e backend com Java, Selenium WebDriver, RestAssured, JUnit 5 e Cucumber, e construí pipelines CI/CD com Jenkins.',
        'Colaborei na migração de aplicações do Elastic Beanstalk para Kubernetes, incorporando controles de qualidade ao processo.',
        'Executei testes funcionais (ponta a ponta, fumaça e componentes) e de performance, com massas de dados geradas em SQL, NoSQL e Athena.',
        'Analisei logs de defeitos no CloudWatch e monitorei sistemas em produção, em contato direto com negócio, Product Owners e Tech Leads.'
      ] },
      { company: 'Grupo Abril', role: 'Analista de testes sênior | pleno | júnior', employment: 'Tempo integral', location: 'São Paulo, Brasil', year: 'Jan/2013 - Out/2019', positions: [
        { role: 'Analista de testes sênior', period: 'Set/2016 - Out/2019', mode: 'Híbrido' },
        { role: 'Analista de testes pleno', period: 'Set/2014 - Set/2016', mode: 'Presencial', highlights: ['Automatizei testes com Java, Selenium WebDriver e JUnit.', 'Planejei cenários e criei scripts com BDD/Gherkin, conectando requisitos a testes funcionais e não funcionais.', 'Acompanhei homologações com usuários finais e monitorei mudanças em produção (GMUD).'], tools: ['Sikuli', 'MySQL'] },
        { role: 'Analista de testes júnior', period: 'Jan/2013 - Set/2014', mode: 'Presencial', highlights: ['Planejei e executei cenários de testes funcionais e não funcionais.', 'Reportei defeitos e o status dos testes às equipes técnicas e de negócios.'] }
      ], tools: ['Selenium', 'Salesforce', 'Mantis', 'TestLink', 'SQL Developer', 'SoapUI'], highlights: [
        'Expandi a regressão automatizada com Java, Selenium WebDriver e JUnit em uma trajetória de analista júnior a sênior.'
      ] },
      { company: 'NET / Claro', role: 'Analista de Testes Júnior', year: 'Jul/2009 - Dez/2012', highlights: [
        'Validei fluxos críticos com testes funcionais, integrados e não funcionais.',
        'Identifiquei riscos em aplicações móveis e migrações de telecomunicações antes da entrega.',
        'Mantive a rastreabilidade de testes e defeitos com Oracle SQL Developer, SoapUI, TestLink e Bugzilla.'
      ] }
    ],
    certifications: [
      { name: 'QA Practitioner' },
      { name: 'Gestão e Desenvolvimento Agile para QA' },
      { name: 'Liderar com Inteligência Emocional' },
      { name: 'Agile QA Planning' },
      { name: 'Testes funcionais com Selenium WebDriver: Do básico ao GRID' },
      { name: 'Dominando Postman em 10 passos' },
      { name: 'Testando API Rest com REST-assured' },
      { name: 'Aprenda BDD com Cucumber em JAVA' },
      { name: 'Gatling 3' },
      { name: 'Automação de Testes com Selenium WebDriver em Java' }
    ],
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Português', proficiency: 'Nativo' },
      { name: 'Inglês', proficiency: 'Leitura técnica e evolução contínua para comunicação profissional' }
    ],
    education: [
      { title: 'Pós-graduação em Engenharia de IA', place: 'Coders University', period: 'Dez/2026 - Dez/2027', status: 'Em andamento' },
      { title: 'Análise e Desenvolvimento de Sistemas', place: 'UNINOVE', period: 'Jul/2023 - Dez/2026', status: 'Concluído' },
      { title: 'Sistemas e Redes de Computador', place: 'UNINOVE', period: 'Jul/2007 - Dez/2009', status: 'Concluído' }
    ]
  },
  EN: {
    languageAria: 'Select language',
    nav: ['Home', 'About me', 'Case studies', 'Technologies', 'Experience', 'Courses', 'Education', 'Contact'],
    heroText: years => `${years} years in software quality across financial institutions, telecom, and media. I combine API automation, risk-based strategy, and AI agents to make releases more reliable.`,
    talkButton: 'Chat on WhatsApp',
    resumeButton: 'Download resume',
    stats: ['Years in software quality', 'Enterprise companies worked with', 'Technologies and tools used', 'Critical industries served'],
    aboutTitle: 'How I add value',
    aboutText: 'I connect engineering, product, and business to prioritize risks and define what needs validation before each release.',
    aboutList: ['I turn technical risk into clearer delivery decisions', 'I build automation that delivers faster test feedback and remains valuable over time', 'I improve QA maturity through collaboration, prioritization, and evidence-based decisions'],
    casesTitle: 'Case studies',
    casesSubtitle: 'Real challenges, technical decisions, and outcomes from my work in software quality.',
    caseLabels: ['Challenge', 'Technical decision', 'Delivery'],
    cases: [
      {
        title: 'End-to-end quality across Oracle and Salesforce | V.tal',
        labels: ['Challenge', 'Strategy and technical influence', 'Results'],
        context: 'Ensure the quality of critical workflows across Oracle OSM, MuleSoft, and Salesforce (Sales Cloud and Service Cloud) while balancing regression testing with continuous sprint deliveries.',
        approach: 'I helped shape a risk-based test strategy: mapping integrations with the team, identifying risks, and prioritizing critical scenarios.',
        approachDetails: <>We combined <strong>backend and frontend automation with end-to-end, exploratory, and contract testing</strong>.</>,
        result: 'Broader coverage of critical workflows and more efficient regression testing, balancing validation of existing systems with new deliveries.',
        stack: ['Oracle OSM', 'Salesforce Sales Cloud', 'MuleSoft', 'Salesforce Service Cloud']
      },
      {
        title: 'Test automation for APIs and services | Banco BTG Pactual (via Evertec)',
        labels: ['Challenge', 'Strategy and technical influence', 'Results'],
        context: 'Establish test automation for APIs and distributed services in an environment with limited automation maturity, to improve delivery quality and reduce manual effort.',
        approach: 'I identified critical workflows and prioritized automation of the scenarios with the greatest risk and business impact.',
        approachDetails: <>I developed automated API tests and <strong>Java and Spring Boot</strong> solutions to generate and manage reusable test data.</>,
        result: 'API tests embedded in the delivery workflow, faster test data preparation, and centralized quality metrics.',
        stack: ['Java', 'Spring Boot', 'REST APIs', 'Test Automation']
      },
      {
        title: 'Technical QA leadership in an AWS migration | Banco PAN',
        labels: ['Challenge', 'Strategy and technical leadership', 'Results'],
        context: 'Keep credit origination and servicing processes stable while applications migrated to AWS, in a credit integration bus with interconnected transactional workflows.',
        approach: 'As QA Lead, I directed the functional and non-functional test strategy, prioritizing critical business workflows and integrations.',
        approachDetails: <>We integrated <strong>Java, Selenium, and RestAssured</strong> tests into <strong>Jenkins</strong> pipelines, with static code analysis in <strong>SonarQube</strong>.</>,
        result: 'Broader automated coverage of frontend, backend, and integrations, with regression running in CI/CD. Together with Architecture and DevOps, we detected failures earlier and reduced migration risks.',
        stack: ['Java', 'Selenium', 'RestAssured', 'AWS', 'Jenkins', 'SonarQube', 'CI/CD']
      }
    ],
    projectsNav: 'Personal projects',
    projectsTitle: 'Personal projects',
    projectsSubtitle: 'Applications I develop outside of my professional work.',
    featuredProjectTitle: 'Quality Vision',
    featuredProjectDescription: 'Quality metrics, test scenarios, and defect history in a unified view for each project.',
    featuredProjectAction: 'View project on GitHub',
    dashboardTitle: 'Veltrix Dashboard',
    dashboardDescription: 'Time tracking and billing by client and project, with monthly billing cycles and PDF reports.',
    dashboardAction: 'View project on GitHub',
    oikonomiaTitle: 'Oikonomia',
    oikonomiaDescription: 'Personal finance tracking with monthly summaries, recurring entries, installments, and transaction imports.',
    oikonomiaAction: 'View project on GitHub',
    technologiesTitle: 'Technologies',
    experienceTitle: 'Professional experience',
    certificationsTitle: 'Courses',
    certificationsSubtitle: 'Continuing education in quality, automation, and agile practices. Certificates available upon request.',
    educationTitle: 'Education',
    contactTitle: 'Contact',
    contactText: 'If you need stronger release confidence, better automation, or a clearer quality strategy for critical systems, let’s talk.',
    skipLink: 'Skip to content',
    copyright: `© Veltrix ${currentYear}. Marcelo Esperândio Lucio’s professional portfolio.`,
    skillsCategories: [
      { category: 'Languages & Automation', icon: Code2, items: ['Java', 'Python', 'JavaScript', 'Selenium', 'Playwright', 'Cypress', 'RestAssured', 'Appium'] },
      { category: 'Quality & APIs', icon: ShieldCheck, items: ['Contract Testing', 'BDD', 'Cucumber', 'REST APIs', 'Exploratory Testing'] },
      { category: 'Non-functional Testing', icon: Activity, items: ['Performance Testing', 'Load Testing', 'Stress Testing', 'Apache JMeter', 'Grafana k6', 'Gatling'] },
      { category: 'Cloud & Delivery', icon: Cloud, items: ['Azure DevOps', 'Jenkins', 'GitHub Actions', 'AWS', 'Kubernetes', 'CloudWatch', 'SonarQube'] },
      {
        category: 'AI for Quality Engineering',
        icon: Bot,
        featured: true,
        tools: ['ChatGPT', 'Claude', 'Gemini', 'Codex', 'GitHub Copilot'],
        items: ['Test scenario generation and review', 'Log and failure analysis', 'Automation and code review support', 'AI application testing and evaluation', 'AI agent creation focused on testing']
      }
    ],
    experiences: [
      { company: 'Novigi Solution', role: 'Quality Engineer Specialist', employment: 'Full-time', location: 'Barueri, São Paulo, Brazil · Remote', year: 'Jun/2026 - Present', tools: ['AI agents', 'simISO', 'Setis', 'RestAssured'], highlights: [
        'Develop tools with an AI-first approach to reduce testing and acceptance time.',
        'Create AI agents to optimize the workflow.',
        'Automate API tests with RestAssured and the validation of messaging scripts with simISO and Setis.',
        'Create and configure stubs that simulate transaction responses during testing.',
        'Support the product team in end-user testing and communicate project status through management reports.'
      ] },
      { company: 'V.tal', role: 'Quality Engineer', employment: 'Full-time', year: 'Aug/2025 - May/2026', highlights: [
        'Expanded quality coverage across Salesforce FSL and Oracle OSM/SOM integrations, from functional validation to service contracts.',
        'Embedded backend automation into the delivery flow to accelerate regression feedback.',
        'Anticipated integration risks through exploratory and API testing, in continuous collaboration with engineering and product.'
      ] },
      { company: 'Evertec', role: 'Software Development Engineer in Test (SDET)', employment: 'Full-time', location: 'São Paulo, Brazil · Remote', year: 'Nov/2023 - May/2025', tools: ['RestAssured', 'AWS Web Services', 'BDD', 'Gherkin', 'Azure DevOps', 'Confluence', 'Jira', 'JMeter', 'Postman', 'Insomnia', 'SoapUI', 'Spring Boot', 'Mockito', 'JUnit', 'Unit testing'], highlights: [
        'Developed backend test automation covering functional and non-functional requirements, with execution integrated into Azure Pipelines.',
        'Created solutions to streamline acceptance testing and the generation and validation of test data.',
        'Developed APIs with Spring Boot and used contract testing to make service integrations more predictable.',
        'Monitored code quality with SonarQube, identified gaps, and implemented improvements to processes, techniques, and tools.',
        'Mapped developer and stakeholder needs and produced technical documentation and process flows in a Kanban environment.'
      ] },
      { company: 'Banco PAN', role: 'Quality Engineer | Test Automation, Performance and CI/CD', year: 'Oct/2019 - Oct/2023', tools: ['Selenium', 'RestAssured', 'JUnit', 'BDD', 'Gherkin', 'Cucumber', 'Allure', 'Zephyr', 'AWS Web Services', 'Azure DevOps', 'Jenkins', 'Confluence', 'Jira', 'MySQL', 'Athena', 'DynamoDB'], highlights: [
        'Provided technical leadership for the QA Chapter, standardizing practices and end-to-end test strategies with DevOps and development teams.',
        'Defined test strategies suited to each delivery, from early development through production validation.',
        'Advanced frontend and backend automation with Java, Selenium WebDriver, RestAssured, JUnit 5, and Cucumber, and built CI/CD pipelines with Jenkins.',
        'Collaborated on migrating applications from Elastic Beanstalk to Kubernetes, embedding quality controls into the process.',
        'Executed functional (end-to-end, smoke, and component) and performance tests, with test data generated using SQL, NoSQL, and Athena.',
        'Analyzed defect logs in CloudWatch and monitored production systems, working directly with business teams, Product Owners, and Tech Leads.'
      ] },
      { company: 'Grupo Abril', role: 'Senior | Mid-level | Junior Test Analyst', employment: 'Full-time', location: 'São Paulo, Brazil', year: 'Jan/2013 - Oct/2019', positions: [
        { role: 'Senior Test Analyst', period: 'Sep/2016 - Oct/2019', mode: 'Hybrid' },
        { role: 'Mid-level Test Analyst', period: 'Sep/2014 - Sep/2016', mode: 'On-site', highlights: ['Automated tests with Java, Selenium WebDriver, and JUnit.', 'Planned scenarios and created BDD/Gherkin scripts, connecting requirements to functional and non-functional tests.', 'Supported user acceptance testing and monitored production changes through the change management process (GMUD).'], tools: ['Sikuli', 'MySQL'] },
        { role: 'Junior Test Analyst', period: 'Jan/2013 - Sep/2014', mode: 'On-site', highlights: ['Planned and executed functional and non-functional test scenarios.', 'Reported defects and test status to technical and business teams.'] }
      ], tools: ['Selenium', 'Salesforce', 'Mantis', 'TestLink', 'SQL Developer', 'SoapUI'], highlights: [
        'Expanded automated regression testing with Java, Selenium WebDriver, and JUnit while progressing from junior to senior analyst.'
      ] },
      { company: 'NET / Claro', role: 'Junior Test Analyst', year: 'Jul/2009 - Dec/2012', highlights: [
        'Validated critical flows with functional, integration, and non-functional testing.',
        'Identified risks in mobile applications and telecommunications migrations before release.',
        'Maintained test and defect traceability with Oracle SQL Developer, SoapUI, TestLink, and Bugzilla.'
      ] }
    ],
    certifications: [
      { name: 'QA Practitioner' },
      { name: 'Agile Management and Development for QA' },
      { name: 'Leading with Emotional Intelligence' },
      { name: 'Agile QA Planning' },
      { name: 'Functional Testing with Selenium WebDriver: From the Basics to Selenium Grid' },
      { name: 'Mastering Postman in 10 Steps' },
      { name: 'Testing REST APIs with REST Assured' },
      { name: 'Learn BDD with Cucumber in Java' },
      { name: 'Gatling 3' },
      { name: 'Test Automation with Selenium WebDriver in Java' }
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Portuguese', proficiency: 'Native' },
      { name: 'English', proficiency: 'Able to read technical documentation; continuously developing professional communication skills' }
    ],
    education: [
      { title: 'Postgraduate Program in AI Engineering', place: 'Coders University', period: 'Dec/2026 - Dec/2027', status: 'In progress' },
      { title: 'Systems Analysis and Development', place: 'UNINOVE', period: 'Jul/2023 - Dec/2026', status: 'Completed' },
      { title: 'Computer Systems and Networks', place: 'UNINOVE', period: 'Jul/2007 - Dec/2009', status: 'Completed' }
    ]
  }
}

function ActionLink({ variant = 'secondary', className = '', children, ...props }) {
  return <a className={`button button--${variant} font-semibold tracking-tight ${className}`} {...props}>{children}</a>
}

function TagList({ items, className }) {
  return <ul className={className}>{items.map(item => <li key={item}>{item}</li>)}</ul>
}

// Card fictício para testar o carrossel: só existe no servidor de desenvolvimento, nunca no build.
const testCases = import.meta.env.DEV ? {
  PT: [{
    title: '[TESTE] Card fictício para validar o carrossel',
    context: 'Texto de exemplo para conferir o comportamento do carrossel com quatro cards.',
    approach: 'Conteúdo fictício, sem relação com projetos ou empresas reais.',
    result: 'Visível apenas no ambiente de desenvolvimento.',
    stack: ['Teste', 'Exemplo']
  }],
  EN: [{
    title: '[TEST] Placeholder card to validate the carousel',
    context: 'Sample text to check how the carousel behaves with four cards.',
    approach: 'Placeholder content, unrelated to any real project or company.',
    result: 'Visible only in the development environment.',
    stack: ['Test', 'Sample']
  }]
} : { PT: [], EN: [] }

// Adaptado de "Tailwind Portfolio Gallery Slider with Hover Caption Reveal" (CodeFronts, licença MIT).
function CaseRail({ cases, defaultLabels, language }) {
  const railRef = useRef(null)
  const targetRef = useRef(null)
  const [stops, setStops] = useState([0])
  const [active, setActive] = useState(0)
  const [opened, setOpened] = useState(null)
  const text = language === 'PT'
    ? { region: 'Estudos de caso, rolagem horizontal', previous: 'Estudo de caso anterior', next: 'Próximo estudo de caso', choose: 'Escolher estudo de caso', reveal: 'Estratégia e tecnologias' }
    : { region: 'Case studies, horizontal scroll', previous: 'Previous case study', next: 'Next case study', choose: 'Choose a case study', reveal: 'Strategy and technologies' }

  // Paradas de rolagem realmente alcançáveis: em telas largas, vários cards cabem juntos.
  useEffect(() => {
    const rail = railRef.current
    const observer = new ResizeObserver(() => {
      const max = rail.scrollWidth - rail.clientWidth
      const start = rail.children[0].offsetLeft
      const positions = [...rail.children].map(card => Math.min(card.offsetLeft - start, max))
      const reachable = positions.filter((position, index) => index === 0 || position - positions[index - 1] > 8)
      setStops(reachable)
      setActive(current => Math.min(current, reachable.length - 1))
    })
    observer.observe(rail)
    return () => observer.disconnect()
  }, [cases.length])

  // Atualiza o ponto ativo quando a rolagem termina; durante a animação dos botões, vale o destino escolhido.
  useEffect(() => {
    const rail = railRef.current
    let timer
    const handleScroll = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (targetRef.current !== null && Math.abs(targetRef.current - rail.scrollLeft) > 2) return
        targetRef.current = null
        const distances = stops.map(stop => Math.abs(stop - rail.scrollLeft))
        setActive(distances.indexOf(Math.min(...distances)))
      }, 120)
    }
    const releaseTarget = () => { targetRef.current = null }
    const userEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown']
    rail.addEventListener('scroll', handleScroll, { passive: true })
    userEvents.forEach(name => rail.addEventListener(name, releaseTarget, { passive: true }))
    return () => {
      clearTimeout(timer)
      userEvents.forEach(name => rail.removeEventListener(name, releaseTarget))
      rail.removeEventListener('scroll', handleScroll)
    }
  }, [stops])

  const goTo = index => {
    const target = (index + stops.length) % stops.length
    targetRef.current = stops[target]
    setActive(target)
    railRef.current.scrollTo({ left: stops[target], behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return (
    <div className="case-gallery">
      <ul className="case-rail" ref={railRef} tabIndex={0} role="group" aria-label={text.region}>
        {cases.map((item, index) => {
          const labels = item.labels || defaultLabels
          const open = opened === index
          return (
            <li key={index}>
              <article className="case-card" data-open={open}>
                <div className="case-head">
                  <div className="case-number" aria-hidden="true">0{index + 1}</div>
                  <h3>{item.title}</h3>
                </div>
                <div className="case-body">
                  <dl className="case-front">
                    <div><dt>{labels[0]}</dt><dd>{item.context}</dd></div>
                    <div><dt>{labels[2]}</dt><dd>{item.result}</dd></div>
                  </dl>
                  <div className="case-reveal" id={`case-reveal-${index}`}>
                    <dl><div><dt>{labels[1]}</dt><dd>{item.approach}{item.approachDetails && <p className="case-approach-details">{item.approachDetails}</p>}</dd></div></dl>
                    <TagList className="case-stack" items={item.stack} />
                  </div>
                </div>
                <button type="button" className="case-toggle" aria-expanded={open} aria-controls={`case-reveal-${index}`} onClick={() => setOpened(open ? null : index)}>
                  {text.reveal} <ChevronUp size={18} aria-hidden="true" />
                </button>
              </article>
            </li>
          )
        })}
      </ul>
      {stops.length > 1 && (
        <div className="case-controls">
          <button type="button" className="button button--secondary" onClick={() => goTo(active - 1)} aria-label={text.previous}><ChevronLeft size={20} aria-hidden="true" /></button>
          <div className="case-dots" role="radiogroup" aria-label={text.choose}>
            {stops.map((stop, index) => (
              <input key={stop} type="radio" name="case-rail" checked={index === active} onChange={() => goTo(index)} aria-label={cases[index].title} />
            ))}
          </div>
          <button type="button" className="button button--secondary" onClick={() => goTo(active + 1)} aria-label={text.next}><ChevronRight size={20} aria-hidden="true" /></button>
        </div>
      )}
    </div>
  )
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme')
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  // English is the default; only an explicit choice is stored (the old 'portfolio-language' key held auto-detected values).
  const [language, setLanguage] = useState(() => localStorage.getItem('portfolio-language-choice') === 'PT' ? 'PT' : 'EN')
  const chooseLanguage = code => {
    localStorage.setItem('portfolio-language-choice', code)
    setLanguage(code)
  }
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 1199px)').matches)
  const [activeSection, setActiveSection] = useState('home')
  const [profileImageError, setProfileImageError] = useState(false)
  const menuButtonRef = useRef(null)
  const navbarRef = useRef(null)
  const closeMenu = () => {
    setMobileMenuOpen(false)
    requestAnimationFrame(() => menuButtonRef.current?.focus())
  }
  const navigateTo = (event, target) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return
    event.preventDefault()
    setMobileMenuOpen(false)
    window.history.pushState(null, '', `#${target}`)
    requestAnimationFrame(() => {
      const section = document.getElementById(target)
      const heading = section?.querySelector('h1, h2')
      heading?.focus({ preventScroll: true })
      section?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    })
  }
  const t = content[language]
  const careerYears = getCareerYears()

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const cards = [...document.querySelectorAll('.card:not(:has(.case-rail)), .case-card, .skill-category, .experience, .education-card, .stat-card, .profileCard')]
    const bindings = cards.map(card => {
      let frame = 0
      let bounds
      const reset = () => {
        cancelAnimationFrame(frame)
        bounds = undefined
        card.classList.remove('is-tilting')
        for (const property of ['--tilt-x', '--tilt-y', '--glare-x', '--glare-y']) card.style.removeProperty(property)
      }
      const enter = () => { bounds = card.getBoundingClientRect() }
      const move = event => {
        if (!media.matches || event.pointerType !== 'mouse') return
        bounds ||= card.getBoundingClientRect()
        const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
        const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          card.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`)
          card.style.setProperty('--tilt-y', `${(x - 0.5) * 8}deg`)
          card.style.setProperty('--glare-x', `${x * 100}%`)
          card.style.setProperty('--glare-y', `${y * 100}%`)
          card.classList.add('is-tilting')
        })
      }
      card.classList.add('tilt-card')
      card.addEventListener('pointerenter', enter)
      card.addEventListener('pointermove', move)
      card.addEventListener('pointerleave', reset)
      card.addEventListener('pointercancel', reset)
      return { card, enter, move, reset }
    })
    const resetAll = () => bindings.forEach(binding => binding.reset())
    media.addEventListener('change', resetAll)
    window.addEventListener('scroll', resetAll, { passive: true })
    window.addEventListener('resize', resetAll)
    return () => {
      media.removeEventListener('change', resetAll)
      window.removeEventListener('scroll', resetAll)
      window.removeEventListener('resize', resetAll)
      bindings.forEach(({ card, enter, move, reset }) => {
        reset()
        card.classList.remove('tilt-card')
        card.removeEventListener('pointerenter', enter)
        card.removeEventListener('pointermove', move)
        card.removeEventListener('pointerleave', reset)
        card.removeEventListener('pointercancel', reset)
      })
    }
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1199px)')
    const update = () => {
      setIsMobile(media.matches)
      if (!media.matches) setMobileMenuOpen(false)
    }
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const sections = [...document.querySelectorAll('.main-content section[id], .main-content article[id]')]
    const update = () => {
      const scrollRoot = document.scrollingElement || document.documentElement
      const atPageEnd = scrollRoot.scrollHeight > window.innerHeight &&
        window.scrollY + window.innerHeight >= scrollRoot.scrollHeight - 2
      const current = atPageEnd
        ? sections.at(-1)
        : sections.filter(section => section.getBoundingClientRect().top <= 160).at(-1)
      const section = current?.id || 'home'
      const group = { sobre: 'home' }
      setActiveSection(group[section] || section)
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    const seo = seoContent[language]
    document.documentElement.lang = language === 'PT' ? 'pt-BR' : 'en-US'
    document.title = seo.title
    updateMeta('meta[name="description"]', { content: seo.description })
    updateMeta('meta[property="og:title"]', { content: seo.ogTitle })
    updateMeta('meta[property="og:description"]', { content: seo.ogDescription })
    updateMeta('meta[property="og:locale"]', { content: seo.locale })
    updateMeta('meta[property="og:url"]', { content: siteUrl })
    updateMeta('meta[property="og:image"]', { content: socialImage })
    updateMeta('meta[name="twitter:title"]', { content: seo.ogTitle })
    updateMeta('meta[name="twitter:description"]', { content: seo.ogDescription })
    updateMeta('meta[name="twitter:image"]', { content: socialImage })
  }, [language])

  useEffect(() => {
    localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light')
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  useEffect(() => {
    if (!mobileMenuOpen || !isMobile) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusable = navbarRef.current?.querySelectorAll('a, button')
    navbarRef.current?.querySelector('nav a')?.focus()
    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        requestAnimationFrame(() => menuButtonRef.current?.focus())
      }
      if (event.key === 'Tab' && focusable?.length) {
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [mobileMenuOpen, isMobile])

  const navItems = [
    { label: language === 'PT' ? 'Apresentação' : 'Overview', target: 'home', icon: House },
    { label: t.nav[2], target: 'cases', icon: ShieldCheck },
    { label: t.nav[4], target: 'experiencia', icon: Briefcase },
    { label: t.nav[3], target: 'tecnologias', icon: Code },
    { label: language === 'PT' ? 'Projetos' : 'Projects', target: 'projetos', icon: Code2 },
    { label: t.nav[6], target: 'formacao', icon: GraduationCap },
    { label: t.nav[5], target: 'certificacoes', icon: BookOpen },
    { label: t.languagesTitle, target: 'idiomas', icon: Languages },
    { label: t.nav[7], target: 'contato', icon: Mail }
  ]

  return (
    <div className={`portfolio ${darkMode ? 'theme-dark' : 'theme-light'}`}>
      <a className="skip-link" href="#main-content">{t.skipLink}</a>
      {mobileMenuOpen && (
        <button
          type="button"
          className="menu-backdrop"
          aria-label={language === 'PT' ? 'Fechar menu' : 'Close menu'}
          onClick={closeMenu}
        />
      )}
      <header className="navbar" ref={navbarRef}>
        <a className="logo" href="#home" onClick={event => navigateTo(event, 'home')} aria-label={language === 'PT' ? 'MEL, ir para o início' : 'MEL, go to top'}>
          <img src={imagePath('mel-logo.png')} alt="" />
        </a>
        <nav id="main-navigation" inert={isMobile && !mobileMenuOpen} className={mobileMenuOpen ? 'open' : undefined} aria-label={language === 'PT' ? 'Seções do portfólio' : 'Portfolio sections'}>
          {navItems.map(item => (
            <a key={item.target} href={`#${item.target}`} aria-current={activeSection === item.target ? 'location' : undefined} onClick={event => navigateTo(event, item.target)}><item.icon size={18} aria-hidden="true" /><span>{item.label}</span></a>
          ))}
        </nav>
        <div className="navbar-actions">
          <div className="language-toggle" role="group" aria-label={t.languageAria}>
            {['PT', 'EN'].map(code => (
              <button
                key={code}
                type="button"
                className={language === code ? 'active' : ''}
                aria-pressed={language === code}
                onClick={() => chooseLanguage(code)}
              >
                {code}
              </button>
            ))}
          </div>
          <button type="button" title={language === 'PT' ? 'Tema escuro' : 'Dark theme'} className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-pressed={darkMode} aria-label={language === 'PT' ? 'Tema escuro' : 'Dark theme'}>
            {darkMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? (language === 'PT' ? 'Fechar menu' : 'Close menu') : (language === 'PT' ? 'Abrir menu' : 'Open menu')}
            aria-controls="main-navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section inert={isMobile && mobileMenuOpen} className="content">
        <main className="main-content" id="main-content" tabIndex="-1">
        <section className="hero" id="home" aria-labelledby="home-title">
          <div className="hero-copy min-w-0">
            <p className="eyebrow">{profile.title[language]}</p>
            <div className="hero-bubble">
              <h1 id="home-title" tabIndex="-1">{profile.name}</h1>
            </div>
            <p className="heroText text-pretty">{t.heroText(careerYears)}</p>
            <p className="availability"><span aria-hidden="true"></span>{language === 'PT' ? 'Disponível para oportunidades em Quality Engineering e SDET.' : 'Available for quality engineering and SDET roles.'}</p>
            <div className="actions" aria-label={language === 'PT' ? 'Ações principais e perfis profissionais' : 'Primary actions and professional profiles'}>
              <ActionLink variant="primary" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">
                <FaWhatsapp size={18}/> {t.talkButton}
              </ActionLink>
              <ActionLink
                variant="secondary"
                href={profile.resume[language]}
                download={language === 'PT' ? 'Curriculo-Marcelo-Esperandio.pdf' : 'Resume-Marcelo-Esperandio.pdf'}
              >
                <Download size={18}/> {t.resumeButton}
              </ActionLink>
            </div>

          </div>
          <div className="hero-aside">
            <div className="profileCard">
              {profileImageError ? (
                <div className="profile-monogram" role="img" aria-label={profile.name}>
                  <span>ME</span>
                  <small>Quality Engineering</small>
                </div>
              ) : (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="profile-photo"
                  onError={() => setProfileImageError(true)}
                />
              )}
            </div>

          </div>
        </section>

        <section className="stats">
          <a className="stat-card" href="#projetos" onClick={event => navigateTo(event, 'projetos')}><div className="stat-icon"><Code2 size={20}/></div><div className="stat-copy"><strong>3</strong><span>{t.projectsNav}<small>{language === 'PT' ? 'Explorar projetos →' : 'Explore projects →'}</small></span></div></a>
          <a className="stat-card stat-link" href="#experiencia" onClick={event => navigateTo(event, 'experiencia')}>
            <div className="stat-icon"><Briefcase size={20}/></div>
            <div className="stat-copy"><strong>{t.experiences.length}</strong><span>{t.stats[1]}<small>{language === 'PT' ? 'Ver experiência →' : 'View experience →'}</small></span></div>
          </a>
          <a className="stat-card stat-link" href="#tecnologias" onClick={event => navigateTo(event, 'tecnologias')}>
            <div className="stat-icon"><Code size={20}/></div>
            <div className="stat-copy"><strong>20+</strong><span>{t.stats[2]}<small>{language === 'PT' ? 'Ver tecnologias →' : 'View technologies →'}</small></span></div>
          </a>

        </section>

        <section className="section" id="sobre" aria-labelledby="sobre-title">
          <div className="card about">
          <div className="about-copy">
            <h2 id="sobre-title" tabIndex="-1">{t.aboutTitle}</h2>
            <div className="about-text">
              <p>{t.aboutText}</p>
            </div>
          </div>
          <div className="about-list">
            <ul className="about-list-panel">
              <li><Workflow size={16} aria-hidden="true"/> {t.aboutList[0]}</li>
              <li><Terminal size={16} aria-hidden="true"/> {t.aboutList[1]}</li>
              <li><Cloud size={16} aria-hidden="true"/> {t.aboutList[2]}</li>
            </ul>
          </div>
          </div>
        </section>

        <section className="section case-studies" id="cases" aria-labelledby="cases-title">
          <div className="card section-card">
            <div className="section-heading text-pretty">
              <h2 id="cases-title" tabIndex="-1">{t.casesTitle}</h2>
              <p>{t.casesSubtitle}</p>
            </div>
            <CaseRail cases={[...t.cases, ...testCases[language]]} defaultLabels={t.caseLabels} language={language} />
          </div>
        </section>

        <section className="section experience-section" id="experiencia" aria-labelledby="experiencia-title">
          <div className="card section-card">
            <div className="section-bubble">
              <h2 id="experiencia-title" tabIndex="-1">{t.experienceTitle}</h2>
            </div>
            <div className="experiences">
              {t.experiences.map(experience => (
                <article className="experience" key={experience.company}>
                  <div className="experience-head">
                    <h3 className="exp-title">
                      <span>{experience.company}</span>
                      <span className="experience-role">{experience.role}</span>
                      <span className="experience-period">{experience.year}</span>
                    </h3>
                  </div>
                  <p className="experience-summary">{experience.highlights[0]}</p>
                  <details className="experience-details">
                    <summary>{language === 'PT' ? `Ver mais sobre ${experience.company}` : `More about ${experience.company}`}</summary>
                    {experience.positions?.map(position => (
                      <div className="experience-position" key={position.role}>
                        <h4>{position.role}</h4>
                        <p>{position.period}</p>
                        {position.highlights && <ul>{position.highlights.map(highlight => <li key={highlight}><CheckCircle size={15} /><span>{highlight}</span></li>)}</ul>}
                        {position.tools && <TagList className="case-stack" items={position.tools} />}
                      </div>
                    ))}
                    {!experience.positions && <ul>
                      {experience.highlights.slice(1).map(highlight => (
                        <li key={highlight}>
                          <CheckCircle size={15} />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>}
                    {experience.tools && (
                      <div className="experience-tools">
                        <p>{language === 'PT' ? 'Ferramentas e práticas' : 'Tools and practices'}</p>
                        <TagList className="case-stack" items={experience.tools} />
                      </div>
                    )}
                  </details>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="tecnologias" aria-labelledby="tecnologias-title">
          <div className="card section-card">
            <div className="section-bubble"><h2 id="tecnologias-title" tabIndex="-1">{t.technologiesTitle}</h2></div>
            <div className="skills-grid">
              {t.skillsCategories.map(({ category, icon: Icon, items, featured, tools }) => (
                <article key={category} className={`skill-category${featured ? ' featured' : ''}${tools ? ' ai-quality' : ''}`}>
                  <div className="skill-header">
                    <Icon size={20} />
                    <h3>{category}</h3>
                  </div>
                  <div className="skill-panel">
                    {tools ? (
                      <div className="ai-quality-content">
                        <TagList className="ai-tools" items={tools} />
                        <ul className="ai-use-cases">
                          {items.map(item => (
                            <li key={item}>
                              <CheckCircle size={16} aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <TagList className="skill-items" items={items} />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section personal-projects" id="projetos" aria-labelledby="projects-title">
          <div className="card section-card">
            <div className="section-heading text-pretty">
              <h2 id="projects-title" tabIndex="-1">{t.projectsTitle}</h2>
              <p>{t.projectsSubtitle}</p>
            </div>
            <div className="projects-grid">
              <article className="card project-card featured-project">
                <div className="project-heading">
                  <span className="project-icon" aria-hidden="true"><Code2 size={24} /></span>
                  <h3>{t.featuredProjectTitle}</h3>
                </div>
                <p>{t.featuredProjectDescription}</p>
                <TagList className="case-stack" items={['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Chart.js']} />
                <ActionLink variant="secondary" className="project-action" aria-label={`${t.featuredProjectAction}: ${t.featuredProjectTitle}`} href="https://github.com/marceloespnd/quality-vision" target="_blank" rel="noreferrer">
                  <FaGithub size={18} aria-hidden="true" /> {t.featuredProjectAction}
                </ActionLink>
              </article>
              <article className="card project-card">
                <div className="project-heading">
                  <span className="project-icon" aria-hidden="true"><Briefcase size={24} /></span>
                  <h3>{t.dashboardTitle}</h3>
                </div>
                <p>{t.dashboardDescription}</p>
                <TagList className="case-stack" items={['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase']} />
                <ActionLink variant="secondary" className="project-action" aria-label={`${t.dashboardAction}: ${t.dashboardTitle}`} href="https://github.com/marceloespnd/veltrix-workspace" target="_blank" rel="noreferrer">
                  <FaGithub size={18} aria-hidden="true" /> {t.dashboardAction}
                </ActionLink>
              </article>
              <article className="card project-card">
                <div className="project-heading">
                  <span className="project-icon" aria-hidden="true"><Wallet size={24} /></span>
                  <h3>{t.oikonomiaTitle}</h3>
                </div>
                <p>{t.oikonomiaDescription}</p>
                <TagList className="case-stack" items={['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase']} />
                <ActionLink variant="secondary" className="project-action" aria-label={`${t.oikonomiaAction}: ${t.oikonomiaTitle}`} href="https://github.com/marceloespnd/oikonomia" target="_blank" rel="noreferrer">
                  <FaGithub size={18} aria-hidden="true" /> {t.oikonomiaAction}
                </ActionLink>
              </article>
            </div>
          </div>
        </section>

        <section className="section education-section" id="formacao" aria-labelledby="formacao-title">
          <div className="card section-card">
            <div className="section-bubble"><h2 id="formacao-title" tabIndex="-1">{t.educationTitle}</h2></div>
            <div className="education-grid">
              {t.education.map(item => (
                <article className="education-card" key={item.title}>
                  <div className="education-icon" aria-hidden="true">
                    <GraduationCap size={22} />
                  </div>
                  <div className="education-content">
                    <div className="education-heading">
                      <div>
                        <span>{item.place}</span>
                        <h3>{item.title}</h3>
                      </div>
                      <strong>{item.status}</strong>
                    </div>
                    <p>{item.period}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="certificacoes" aria-labelledby="certificacoes-title">
          <article className="card">
            <div className="section-bubble">
            <h2 id="certificacoes-title" tabIndex="-1">{t.certificationsTitle}</h2>
            <p className="section-intro">{t.certificationsSubtitle}</p>
            </div>
            <ul className="certs">
              {t.certifications.map(cert => (
                <li key={cert.name} className="cert-item">
                  {cert.name}
                </li>
              ))}
            </ul>
          </article>

        </section>

        <section className="section" id="idiomas" aria-labelledby="idiomas-title">
          <article className="card languages-block">
            <h2 id="idiomas-title" tabIndex="-1">{t.languagesTitle}</h2>
            <ul>
              {t.languages.map(item => <li key={item.name}><strong>{item.name}:</strong> {item.proficiency}</li>)}
            </ul>
          </article>
        </section>

        <section className="section contact-section" id="contato" aria-labelledby="contato-title">
          <article className="card">
            <div className="section-bubble">
            <h2 id="contato-title" tabIndex="-1">{t.contactTitle}</h2>
            <p className="contact-copy text-pretty">{t.contactText}</p>
            </div>
            <div className="contact-info">
              <span className="button button--secondary contact-location"><MapPin size={16} aria-hidden="true" /> {language === 'PT' ? profile.location : 'Barueri, SP, Brazil'}</span>
              <ActionLink href={`mailto:${profile.email}`}><Mail size={16}/> {profile.email}</ActionLink>
              <ActionLink href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn size={16}/> LinkedIn</ActionLink>
              <ActionLink href={profile.github} target="_blank" rel="noreferrer"><FaGithub size={16}/> GitHub</ActionLink>
              <ActionLink href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer"><FaWhatsapp size={16}/> WhatsApp</ActionLink>
            </div>
          </article>
        </section>
        </main>
        <footer>
            <p><small className="footer-version">v{appVersion}</small> {t.copyright}</p>
        </footer>
      </section>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)

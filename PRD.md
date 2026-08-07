# Documento de Requisitos de Produto (PRD) - Sistema de Gestão Escolar

## 1. Introdução
Este sistema foi desenvolvido para auxiliar educadores e coordenadores na gestão de informações escolares, incluindo registros de alunos, turmas, ocorrências disciplinares/pedagógicas e recursos, utilizando autenticação e persistência de dados em nuvem.

## 2. Público-Alvo
- Educadores/Professores
- Coordenação Escolar

## 3. Funcionalidades Principais

### 3.1 Autenticação
- Login e gerenciamento de perfil de usuário (via Firebase Auth).

### 3.2 Gestão de Dados
- **Alunos:** CRUD completo de alunos, vinculados a turmas.
- **Professores:** Cadastro e gestão de professores.
- **Turmas:** Organização de alunos por turma.

### 3.3 Ocorrências
- Registro de ocorrências pedagógicas/disciplinares vinculadas a alunos, turmas e professores.
- Classificação de gravidade e tipo.
- Funcionalidade de impressão de recibo de ocorrência (exportação TXT para fins fiscais/administrativos).

### 3.4 Outros
- Gestão de Recursos (Reserva/Bookings).
- Configurações do Sistema.

## 4. Requisitos Técnicos
- **Frontend:** React com TypeScript.
- **Estilização:** Tailwind CSS.
- **Backend/Banco de Dados:** Firebase Firestore (persistência) e Firebase Authentication.

## 5. Casos de Teste Sugeridos (Cenários)

| ID | Cenário | Ação | Resultado Esperado |
| :--- | :--- | :--- | :--- |
| CT01 | Autenticação | Efetuar login com credenciais válidas | Redirecionar para o dashboard |
| CT02 | Cadastro Aluno | Preencher formulário de aluno e salvar | Aluno persistido no Firestore |
| CT03 | Registro Ocorrência | Registrar uma ocorrência com campos obrigatórios | Ocorrência listada no dashboard |
| CT04 | Exportação Fiscal | Clicar em "Fiscal" na ocorrência | Download do arquivo .txt com os dados |
| CT05 | Permissões | Tentar acessar dados sem estar logado | Acesso negado |

## 6. Riscos e Observações
- A aplicação depende da conectividade com o Firebase.
- As regras de segurança do Firestore (firestore.rules) estão configuradas para permitir acesso total para usuários autenticados (ajuste necessário para ambiente de produção em auditorias futuras).

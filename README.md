# ⚛️ Quantum Hello World: Simulação de Emaranhamento

![Quantum Dashboard](https://picsum.photos/seed/quantum/1200/400?blur=2)

> "Se você acha que entendeu a mecânica quântica, você não entendeu a mecânica quântica." — Richard Feynman

Este projeto é uma demonstração interativa e visual dos princípios fundamentais da computação quântica. Ele não apenas explica os conceitos, mas simula matematicamente o comportamento de qubits para criar um **Estado de Bell** ($|\Phi^+\rangle$), o verdadeiro "Hello World" do universo quântico.

## 🚀 O que este projeto demonstra?

Diferente da computação clássica, onde bits são 0 ou 1, este simulador utiliza lógica vetorial para demonstrar:

- **Superposição:** O estado onde um qubit existe em múltiplos estados simultaneamente através da porta **Hadamard (H)**.
- **Emaranhamento:** A conexão intrínseca entre dois qubits via porta **CNOT**, onde o estado de um determina instantaneamente o estado do outro, independentemente da distância.
- **Colapso da Função de Onda:** A transição de probabilidades quânticas para resultados clássicos (0 ou 1).

## 🛠️ Tecnologias Utilizadas

- **React 19 & TypeScript:** Interface robusta e tipagem estrita para a lógica quântica.
- **Tailwind CSS:** Design de dashboard técnico e imersivo.
- **Motion (Framer Motion):** Animações fluidas para representar a transição de estados.
- **Custom Quantum Engine:** Um simulador de álgebra linear desenvolvido do zero para processar as portas lógicas.

## 🕹️ Como Executar

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/quantum-hello-world.git
   ```
2. **Instale as dependências:**
   ```bash
   npm install
   ```
3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
4. **Acesse no navegador:** `http://localhost:3000`

## 🧠 Por trás do Código

O coração do projeto reside no `QuantumSimulator.ts`, que implementa:
- Representação de estado via vetores complexos.
- Operações de produto tensorial para sistemas multi-qubit.
- Aplicação de matrizes de transformação para portas lógicas quânticas.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---
Desenvolvido com ❤️ para entusiastas da ciência e tecnologia.

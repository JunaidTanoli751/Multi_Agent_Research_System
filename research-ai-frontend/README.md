# 🔎 Multi-Agent AI Research Pipeline

A multi-agent AI research system built with **LangChain, Mistral AI, Tavily Search, Web Scraping, and Streamlit**.

The system automatically searches the web, reads relevant sources, writes a structured research report, and evaluates the report using a dedicated critic.

## 🚀 Project Overview

The project divides research into specialized components:

```text
User
  │
  ▼
Search Agent
  │
  ▼
Reader Agent
  │
  ▼
Writer
  │
  ▼
Critic
  │
  ▼
Final Research Report
```

## ✨ Features

- 🤖 Multi-agent research workflow
- 🔎 Web search using Tavily
- 🌐 Web page scraping
- 🧠 Mistral AI as the LLM
- ✍️ Automated research report generation
- 🧐 AI-powered report critique
- 📊 Report score and feedback
- 🖥️ Streamlit web interface
- 📥 Markdown report download
- 🕘 Research history in the UI

## 🧠 Components

### 1. Search Agent

Finds recent, reliable, and detailed information about the requested topic using Tavily.

### 2. Reader Agent

Selects a relevant URL from the search results and scrapes it for deeper information.

### 3. Writer

Combines the search results and scraped content to generate a structured research report containing:

- Introduction
- Key Findings
- Conclusion
- Sources

### 4. Critic

Reviews the generated report and provides:

```text
Score: X/10

Strengths:
- ...
- ...

Areas to Improve:
- ...
- ...

One line verdict:
...
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Programming language |
| LangChain | Agent and LLM orchestration |
| Mistral AI | Large Language Model |
| Tavily | Web search |
| BeautifulSoup | Web scraping |
| Requests | HTTP requests |
| Streamlit | Web interface |
| python-dotenv | Environment variables |

## 📁 Project Structure

```text
Multi Agent System/
│
├── agent.py
├── tools.py
├── pipeline.py
├── app.py
├── requirements.txt
├── .env
├── .gitignore
└── README.md
```

## ⚙️ Installation

### 1. Create a virtual environment

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\activate
```

### 2. Install dependencies

Using uv:

```bash
uv pip install -r requirements.txt
```

Or using pip:

```bash
pip install -r requirements.txt
```

## 🔑 Environment Variables

Create a `.env` file in the project root:

```env
MISTRAL_API_KEY=your_mistral_api_key
TAVILY_API_KEY=your_tavily_api_key
```

Never upload `.env` to GitHub.

Add this to `.gitignore`:

```gitignore
.env
.venv/
__pycache__/
*.pyc
```

## 🤖 Mistral AI Setup

Install the LangChain Mistral integration:

```bash
uv pip install langchain-mistralai
```

Use the correct import:

```python
from langchain_mistralai import ChatMistralAI
```

Example:

```python
from langchain_mistralai import ChatMistralAI

llm = ChatMistralAI(
    model="mistral-large-latest",
    temperature=0
)
```

> Note: The package is `langchain-mistralai` and the Python module is `langchain_mistralai`.

## ▶️ Run the Pipeline

Run the terminal version:

```bash
python pipeline.py
```

Enter a research topic when prompted:

```text
Enter a research topic: Impact of artificial intelligence on cybersecurity
```

The pipeline then performs:

```text
Step 1 → Search Agent
Step 2 → Reader Agent
Step 3 → Writer
Step 4 → Critic
```

## 🖥️ Run the Streamlit App

Start the web application:

```bash
streamlit run app.py
```

Open:

```text
http://localhost:8501
```

The application provides:

- 📄 Final Report
- 🧐 Critic Feedback
- 🔍 Search Results
- 📖 Scraped Content

Reports can be downloaded as Markdown files.

## 🔄 Example Workflow

For a topic such as:

```text
Impact of war on stock markets
```

The system performs:

```text
                 Research Topic
                       │
                       ▼
                🔎 Search Agent
                       │
                       ▼
                 Tavily Search
                       │
                       ▼
                 Search Results
                       │
                       ▼
                📖 Reader Agent
                       │
                       ▼
                Web Scraping
                       │
                       ▼
                  Research
                       │
                       ▼
                   ✍️ Writer
                       │
                       ▼
                Final Report
                       │
                       ▼
                  🧐 Critic
                       │
                       ▼
               Score + Feedback
```

## 📄 Report Structure

The Writer generates a report containing:

### Introduction

Background and context about the research topic.

### Key Findings

At least three well-explained findings based on the gathered research.

### Conclusion

A concise summary of the major findings.

### Sources

URLs used during the research.

## 🧐 Critic Output

The critic evaluates the report using a structured format:

```text
Score: 8/10

Strengths:
- Clear structure
- Relevant research
- Good explanation

Areas to Improve:
- Add more quantitative evidence
- Include additional reliable sources

One line verdict:
A strong report with opportunities for deeper analysis.
```

## 🔐 Security

Never hard-code API keys inside Python files.

❌ Avoid:

```python
MISTRAL_API_KEY = "your-secret-key"
```

✅ Use:

```env
MISTRAL_API_KEY=your-secret-key
```

and load it with:

```python
from dotenv import load_dotenv

load_dotenv()
```

## 🔮 Future Improvements

- 🔄 Automatic retry and error handling
- 🧠 Agent memory
- 📚 PDF research support
- 📊 Research charts and visualizations
- 🔗 Citation verification
- 📝 PDF report export
- 💾 Database-backed research history
- ⚡ Asynchronous agent execution
- 🎯 Specialized domain agents
- 🔍 Source credibility scoring
- 🕸️ LangGraph workflow
- 👤 Human approval step

## 📚 Learning Objectives

This project demonstrates practical concepts in:

- Large Language Models
- LangChain
- AI Agents
- Multi-Agent Systems
- Tool Calling
- Web Search
- Web Scraping
- Prompt Engineering
- LLM Pipelines
- AI Evaluation
- Streamlit
- API Integration

## 👨‍💻 Author

**Junaid Tanoli**

BS Computer Science

Interests:

- Artificial Intelligence
- Machine Learning
- Data Science
- Generative AI
- Agentic AI
- Multi-Agent Systems

---

⭐ If you find this project useful, consider giving the repository a star.

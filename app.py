import streamlit as st
from datetime import datetime

from agent import build_search_agent, build_reader_agent, writer_chain, critic_chain

# ---------------------------------------------------------------------------
# Page config
# ---------------------------------------------------------------------------
st.set_page_config(
    page_title="Multi-Agent System | AI Research",
    page_icon="🤖",
    layout="wide",
    initial_sidebar_state="expanded",
)

# ---------------------------------------------------------------------------
# Custom CSS
# ---------------------------------------------------------------------------
st.markdown(
    """
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');

    html, body, [class*="css"] { font-family: 'Inter', sans-serif; }

    #MainMenu, footer, header { visibility: hidden; }

    .stApp {
        background: radial-gradient(circle at 10% 0%, #1b1035 0%, #0d0a1f 45%, #08060f 100%);
    }

    /* Hero header */
    .hero {
        padding: 2.2rem 2.5rem;
        border-radius: 20px;
        background: linear-gradient(120deg, #6a3df5 0%, #8e2de2 45%, #e94584 100%);
        box-shadow: 0 10px 40px rgba(142, 45, 226, 0.35);
        margin-bottom: 1.8rem;
        position: relative;
        overflow: hidden;
    }
    .hero::after {
        content: "";
        position: absolute;
        top: -50%; right: -10%;
        width: 320px; height: 320px;
        background: radial-gradient(circle, rgba(255,255,255,0.18) 0%, transparent 70%);
        border-radius: 50%;
    }
    .hero h1 {
        font-family: 'Poppins', sans-serif;
        font-weight: 800;
        font-size: 2.4rem;
        color: white;
        margin: 0;
        letter-spacing: -0.5px;
    }
    .hero p {
        color: rgba(255,255,255,0.9);
        font-size: 1.05rem;
        margin-top: 0.4rem;
        margin-bottom: 0;
    }
    .hero .badge {
        display: inline-block;
        background: rgba(255,255,255,0.18);
        border: 1px solid rgba(255,255,255,0.35);
        color: white;
        padding: 4px 14px;
        border-radius: 20px;
        font-size: 0.78rem;
        font-weight: 600;
        margin-bottom: 0.8rem;
        letter-spacing: 0.5px;
    }

    /* Agent pipeline cards */
    .agent-card {
        background: rgba(255,255,255,0.04);
        border: 1px solid rgba(255,255,255,0.08);
        border-radius: 16px;
        padding: 1.1rem 1rem;
        text-align: center;
        transition: all 0.3s ease;
        height: 100%;
    }
    .agent-card .icon { font-size: 1.8rem; margin-bottom: 0.3rem; }
    .agent-card .title {
        font-family: 'Poppins', sans-serif;
        font-weight: 700;
        color: #f2f0ff;
        font-size: 0.95rem;
        margin-bottom: 0.2rem;
    }
    .agent-card .desc { color: #a9a3c9; font-size: 0.78rem; line-height: 1.3; }

    .agent-card.pending { opacity: 0.45; }
    .agent-card.active {
        border-color: #a970ff;
        box-shadow: 0 0 0 1px #a970ff, 0 8px 24px rgba(169,112,255,0.35);
        background: rgba(169,112,255,0.10);
        animation: pulse 1.6s infinite;
    }
    .agent-card.done {
        border-color: #35d18f;
        background: rgba(53,209,143,0.08);
    }
    .agent-card.done .icon::after { content: " ✓"; color: #35d18f; }

    @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(169,112,255,0.45); }
        70% { box-shadow: 0 0 0 10px rgba(169,112,255,0); }
        100% { box-shadow: 0 0 0 0 rgba(169,112,255,0); }
    }

    /* Result cards */
    .result-card {
        background: rgba(255,255,255,0.035);
        border: 1px solid rgba(255,255,255,0.08);
        border-radius: 16px;
        padding: 1.4rem 1.6rem;
        color: #e8e6f5;
    }

    /* Inputs */
    .stTextInput > div > div {
        background: #ffffff !important;
        border-radius: 12px !important;
    }
    .stTextInput input {
        background: #ffffff !important;
        border: 1px solid rgba(255,255,255,0.18) !important;
        border-radius: 12px !important;
        color: #000000 !important;
        caret-color: #000000 !important;
        padding: 0.7rem 1rem !important;
        -webkit-text-fill-color: #000000 !important;
    }
    .stTextInput input::placeholder {
        color: #6b6b6b !important;
        opacity: 1 !important;
        -webkit-text-fill-color: #6b6b6b !important;
    }
    .stTextInput input:focus {
        border-color: #a970ff !important;
        box-shadow: 0 0 0 1px #a970ff !important;
    }
    .stButton button {
        background: linear-gradient(120deg, #8e2de2, #e94584) !important;
        color: white !important;
        border: none !important;
        border-radius: 12px !important;
        font-weight: 600 !important;
        padding: 0.6rem 1.2rem !important;
        box-shadow: 0 6px 18px rgba(142,45,226,0.35);
        transition: transform 0.15s ease;
    }
    .stButton button:hover { transform: translateY(-2px); }

    section[data-testid="stSidebar"] {
        background: linear-gradient(180deg, #150c2e 0%, #0d0a1f 100%);
        border-right: 1px solid rgba(255,255,255,0.06);
    }
    section[data-testid="stSidebar"] * { color: #e8e6f5 !important; }

    .stTabs [data-baseweb="tab-list"] { gap: 6px; }
    .stTabs [data-baseweb="tab"] {
        background: rgba(255,255,255,0.04);
        border-radius: 10px 10px 0 0;
        color: #c9c4e8;
        font-weight: 600;
    }
    .stTabs [aria-selected="true"] {
        background: rgba(142,45,226,0.25) !important;
        color: white !important;
    }
    </style>
    """,
    unsafe_allow_html=True,
)

# ---------------------------------------------------------------------------
# Session state
# ---------------------------------------------------------------------------
if "history" not in st.session_state:
    st.session_state.history = []
if "result" not in st.session_state:
    st.session_state.result = None

AGENTS = [
    {"key": "search", "icon": "🔍", "title": "Search Agent", "desc": "Finds recent, reliable sources"},
    {"key": "reader", "icon": "📖", "title": "Reader Agent", "desc": "Scrapes the best source deeply"},
    {"key": "writer", "icon": "✍️", "title": "Writer Agent", "desc": "Drafts the full report"},
    {"key": "critic", "icon": "🧐", "title": "Critic Agent", "desc": "Reviews & gives feedback"},
]

# ---------------------------------------------------------------------------
# Sidebar
# ---------------------------------------------------------------------------
with st.sidebar:
    st.markdown("## 🤖 Multi-Agent System")
    st.caption("Autonomous AI research crew")
    st.markdown("---")
    st.markdown("#### Pipeline")
    for a in AGENTS:
        st.markdown(f"**{a['icon']} {a['title']}**  \n<span style='color:#a9a3c9;font-size:0.82rem'>{a['desc']}</span>", unsafe_allow_html=True)
    st.markdown("---")
    st.markdown("#### Past Runs")
    if st.session_state.history:
        for i, h in enumerate(reversed(st.session_state.history)):
            if st.button(f"🕘 {h['topic'][:28]}", key=f"hist_{i}", use_container_width=True):
                st.session_state.result = h
                st.rerun()
    else:
        st.caption("No runs yet.")

# ---------------------------------------------------------------------------
# Hero header
# ---------------------------------------------------------------------------
st.markdown(
    """
    <div class="hero">
        <span class="badge">⚡ MULTI-AGENT SYSTEM</span>
        <h1>Multi-Agent Research System</h1>
        <p>Search → Read → Write → Critique — a team of AI agents that researches any topic for you, end to end.</p>
    </div>
    """,
    unsafe_allow_html=True,
)

# ---------------------------------------------------------------------------
# Topic input
# ---------------------------------------------------------------------------
col1, col2 = st.columns([5, 1])
with col1:
    topic = st.text_input(
        "Research topic",
        placeholder="e.g. Impact of quantum computing on cryptography",
        label_visibility="collapsed",
    )
with col2:
    run_clicked = st.button("Run Agents 🚀", type="primary", use_container_width=True)


# ---------------------------------------------------------------------------
# Agent pipeline tracker
# ---------------------------------------------------------------------------
def render_pipeline(active_key=None, done_keys=()):
    cols = st.columns(4)
    for col, a in zip(cols, AGENTS):
        if a["key"] in done_keys:
            state = "done"
        elif a["key"] == active_key:
            state = "active"
        else:
            state = "pending"
        col.markdown(
            f"""
            <div class="agent-card {state}">
                <div class="icon">{a['icon']}</div>
                <div class="title">{a['title']}</div>
                <div class="desc">{a['desc']}</div>
            </div>
            """,
            unsafe_allow_html=True,
        )


def as_text(x):
    return x.content if hasattr(x, "content") else str(x)


def run_pipeline_with_ui(topic: str):
    state = {}
    tracker = st.empty()
    log = st.container()

    done = []

    with tracker:
        render_pipeline(active_key="search", done_keys=done)
    with log:
        st.write("🔍 **Search agent** is looking for recent, reliable sources...")
    search_agent = build_search_agent()
    search_result = search_agent.invoke(
        {"messages": [("user", f"find recent and reliable and detailed information about: {topic}")]}
    )
    state["search_result"] = search_result["messages"][-1].content
    done.append("search")

    with tracker:
        render_pipeline(active_key="reader", done_keys=done)
    with log:
        st.write("📖 **Reader agent** is scraping the most relevant source...")
    reader_agent = build_reader_agent()
    reader_result = reader_agent.invoke(
        {
            "messages": [
                (
                    "user",
                    f"Based on the search result about the topic:'{topic}'"
                    f"Pick the most relevant URL and scrape it for deeper content.\n\n"
                    f"Search Results:\n{state['search_result'][:800]}",
                )
            ]
        }
    )
    state["scraped_content"] = reader_result["messages"][-1].content
    done.append("reader")

    with tracker:
        render_pipeline(active_key="writer", done_keys=done)
    with log:
        st.write("✍️ **Writer** is drafting the report...")
    research_combined = (
        f"Search Results:\n{state['search_result']}\n\n"
        f"Scraped Content:\n{state['scraped_content']}"
    )
    state["report"] = writer_chain.invoke({"topic": topic, "research": research_combined})
    done.append("writer")

    with tracker:
        render_pipeline(active_key="critic", done_keys=done)
    with log:
        st.write("🧐 **Critic** is reviewing the report...")
    state["feedback"] = critic_chain.invoke({"report": state["report"]})
    done.append("critic")

    with tracker:
        render_pipeline(active_key=None, done_keys=done)
    with log:
        st.success("✅ Pipeline finished!")

    return state


if run_clicked:
    if not topic.strip():
        st.warning("Please enter a topic before running the pipeline.")
    else:
        try:
            state = run_pipeline_with_ui(topic.strip())
            record = {
                "topic": topic.strip(),
                "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M"),
                "search_result": as_text(state["search_result"]),
                "scraped_content": as_text(state["scraped_content"]),
                "report": as_text(state["report"]),
                "feedback": as_text(state["feedback"]),
            }
            st.session_state.result = record
            st.session_state.history.append(record)
            st.rerun()
        except Exception as e:
            st.error(f"Pipeline failed: {e}")
else:
    render_pipeline()

# ---------------------------------------------------------------------------
# Results
# ---------------------------------------------------------------------------
result = st.session_state.result
if result:
    st.markdown("<br>", unsafe_allow_html=True)
    st.markdown(f"### 📊 Results — *{result['topic']}*")
    st.caption(f"Run at {result['timestamp']}")

    tab_report, tab_feedback, tab_search, tab_scraped = st.tabs(
        ["📄 Final Report", "🧐 Critic Feedback", "🔍 Search Results", "📖 Scraped Content"]
    )

    with tab_report:
        st.markdown(f'<div class="result-card">{result["report"]}</div>', unsafe_allow_html=True)
        st.download_button(
            "⬇️ Download report (.md)",
            data=result["report"],
            file_name=f"report_{result['topic'][:30].replace(' ', '_')}.md",
            mime="text/markdown",
        )

    with tab_feedback:
        st.markdown(f'<div class="result-card">{result["feedback"]}</div>', unsafe_allow_html=True)

    with tab_search:
        st.markdown(f'<div class="result-card">{result["search_result"]}</div>', unsafe_allow_html=True)

    with tab_scraped:
        st.markdown(f'<div class="result-card">{result["scraped_content"]}</div>', unsafe_allow_html=True)
else:
    st.info("Topic likho aur **Run Agents 🚀** dabao — pipeline shuru ho jayega.")
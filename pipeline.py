from agent import build_search_agent, build_reader_agent, writer_chain, critic_chain

def run_research_pipeline(topic: str):
    state ={}

    print("\n"+" ="*50)
    print("step 1 - search agent is working ...")
    print("="*50)
    search_agent = build_search_agent()
    search_result = search_agent.invoke({
        "messages": [("user",f"find recent and reliable and detailed information about: {topic}")]
    })
    state['search_result']= search_result['messages'][-1].content
    print("\n search result: ", state['search_result'])


    print("\n"+" ="*50)
    print("step 2 - reader  agent is working ...")
    print("="*50)

    reader_agent = build_reader_agent()
    reader_result = reader_agent.invoke({
        "messages":[("user",
                     f"Based on the search result about the topic:'{topic}'"
                     f"Pick the most relevant URL and scrape it for deeper content.\n\n"
                    f"Search Results:\n{state['search_result'][:800]}")]
    })

    state['scraped_content']= reader_result['messages'][-1].content
    print("\n scraped content: ", state['scraped_content'])

    print("\n"+" ="*50)
    print("step 3 - writer agent is working ...")
    print("="*50)

    research_combined = (
        f"Search Results:\n{state['search_result']}\n\n"
        f"Scraped Content:\n{state['scraped_content']}"
    )

    state["report"] = writer_chain.invoke({
        "topic": topic,
        "research": research_combined
    })

    print("\n Final report: ", state['report'])

    print("\n"+" ="*50)
    print("step 4 - critic  is reviewing the report  ...")
    print("="*50)

    state['feedback'] = critic_chain.invoke({
        "report": state['report']
    })
    print("\n critic report \n,", state['feedback'])
    return state
if __name__ == "__main__":
    topic = input("Enter a research topic: ")
    run_research_pipeline(topic)

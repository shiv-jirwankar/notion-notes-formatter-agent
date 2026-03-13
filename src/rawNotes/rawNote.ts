export const rawNote = `
Course Link: [Model Context Protocols (MCPs) in EliteA | AI-Based EliteA Platform | AI-Based EliteA Platform | elearn.epam.com](https://elearn.epam.com/learning/course/course-v1:EPAM+AIBEPQE+1124/block-v1:EPAM+AIBEPQE+1124+type@sequential+block@12a8317589da415087d84d7219a6b075/block-v1:EPAM+AIBEPQE+1124+type@vertical+block@b54fdfd906f843f9b26dc8fc7de54a70)

# **Understanding Model Context Protocols (MCPs)**

Currently, the majority of AI applications need to connect to external resources — custom databases and data sources, specialized tools and services, or proprietary systems. But here's the challenge: each AI-powered entity (like an AI agent) typically requires custom integration code for every tool it connects to.

This creates the **M×N problem**: *M* different AI agents connecting to ***N*** different tools means ***M×N*** separate integrations. Even with just three AI agents and five tools, you need 3*5 = 15 custom integrations — each with unique code, authentication, and data formats.

This is where the **Model Context Protocol (MCP)** comes in.

> ***MCP** is a **standardized communication format** or set of rules that define how AI solutions interact with external tools and resources. It acts like a universal connector — similar to Bluetooth or USB and enables agents to link with databases, services and tools without custom code.*
> 

So, instead of building 15 separate integrations, MCP transforms this into 3+5 = 8 standard implementations. Each AI agent implements MCP once, each tool supports MCP once, and they all work together seamlessly.

# **Types of MCP Connections**

MCP allows you to create different types of connections, each designed to give specific capabilities to AI models. There are various MCP types, including:

### **Knowledge Base MCP**

These are like giving your AI its own private library:

- Company documents, manuals, and databases
- Specialized content libraries
- Information that wasn't part of the AI's original training
- Structured data in spreadsheets and databases

**Examples:**

- **Filesystem MCP:** Access documents across network drives and Confluence
- **PostgreSQL MCP:** Query product databases and customer information
- **Brave-Search MCP:** Research market trends and competitor information

### **Tool/Function MCP**

These are like giving your AI a toolbox:

- Run calculations or process data
- Call other software programs or services
- Connect to your existing business systems
- Perform actions beyond just conversation

**Examples:**

- **GitHub MCP:** Review code, open pull requests, run security scans
- **Kubernetes MCP:** Deploy services and monitor system performance
- **Slack MCP:** Send formatted notifications and incident reports
- **Jira MCP:** Update tickets and manage project workflows

---

# MCP Architecture and Components

MCP uses a client-server architecture with four distinct components:

![image.png](attachment:9059c894-f125-40cf-916e-5c38a72fe380:image.png)

## Host Application

The **Host** is the AI application or platform that you interact with directly. It initiates connections to MCP Servers via MCP Clients. The Host manages user interactions and permissions, and orchestrates the overall flow between user requests, AI processing, and external tools.

Examples of Hosts:

- AI chat applications (ChatGPT, Claude Desktop)
- AI Agent platforms (EliteA platform, AI/Run CodeMie)
- AI-enhanced development environments (VS Code, Cursor)

## **MCP Client**

The **MCP Client** is a component within the Host application that manages communication with MCP Servers. It sends requests, receives results, and passes them to the AI. Each Client connects to exactly one Server (1:1 relationship). It acts like a messenger between the Host and the Server and handles all technical communication details.

As a user, you typically don't interact with MCP Clients directly.

## **MCP Server**

The **MCP Server** is a specialized connector — a smart adaptor that provides access to specific capabilities (tools and actions) and data sources for AI applications.

**What the MCP server does:**

- Connects to the relevant resource or tool
- Translates the request into commands that the tool or resource understands
- Validates permissions to ensure secure access
- Processes raw data (structured or unstructured) and reformats it into a format the AI model can use
- Returns results to MCP Clients

If the requested information is unavailable, the Server informs the MCP Client that the resource can't be found. If successful, it retrieves the data, cleans it, and sends it back to the MCP Client as a completed package.

MCP Servers can run **locally** (on the same machine as the Host) or **remotely** (over a network)

## **External Services**

**External Services** are the **actual tools or data sources** the AI needs to use to solve the task.

These could be:

- **Local:** Files on your device, folders, applications running locally (such as network drive files, Git repositories, SQLite, or PostgreSQL databases, Excel, Word, etc.)
- **Remote:** Cloud-based tools (such as Google Drive, AWS databases, APIs from external services).

MCP Servers are the gateway to these services.

---

# **How MCP Components Interact**

Here's how MCP components work together. There are **two separate processes** that happen at different times:

## **Process 1: MCP Connection Setup**

This process occurs when you first configure MCP connections or when the Host application starts up:

![image.png](attachment:ef3b1e4b-cc2e-409e-a8b5-1f4fb2b2a276:image.png)

*Steps 1-2: Configuration initiation"*

You configure MCP connection settings in the Host application. The Host then instructs its MCP Client to establish a connection with the specified MCP Server.

*"Steps 3-4: Discovery phase"*

The MCP Client connects to the MCP Server using standardized protocols. The MCP Client asks the MCP Server what capabilities it offers. The MCP Server responds with a complete list of available tools or resources. This creates a "catalog" of what's possible.

*"Steps 5-6: Ready state"*

The MCP Client reports back to the Host that the connection is established and ready. The Host now knows exactly what external capabilities are available and confirms that the MCP connection is successfully configured.

This setup phase happens **before** you start interacting with the AI. The Host now has a complete inventory of external capabilities ready for use.

## **Process 2: User Interaction Flow**

This process occurs each time you use an AI application for something that **requires external data or actions (through MCP)**:

![image.png](attachment:740c8283-712f-4c45-9ab7-ff01a1979e41:image.png)

*"Step 1: User initiates the process"*

The process begins when you interact with the Host application (for example, an AI Agent on the EliteA platform) and ask for information (for example, "I need information A").

*"Step 2: The AI agent decides to get external help"*

The AI agent, powered by an LLM, analyzes your request and sees it needs external data for a complete answer. Because discovery was done during setup, it knows which external capabilities are available. Instead of a generic reply, it uses MCP connections to perform the action or fetch the needed information.

*"Steps 3-4: Capability invocation"*

The AI agent formulates a proper request and sends it to the MCP Client. The MCP Client sends the detailed request to the appropriate MCP Server.

*"Steps 5-6: The MCP Server connects to external systems"*

The MCP Server **connects** to the actual external service or data source, **executes** the requested functionality, and **receives** the raw data.

*"Steps 7-8: The processed data travels back to the AI agent"*

The MCP Server formats the data and returns results to the MCP Client. Then, the MCP Client passes the results back to the AI agent (Host).

Now empowered with the external resources and context it needs, the AI agent uses the retrieved data to prepare a clear response that directly answers your question.

*"Step 9: The AI agent provides the final answer"*

Finally, the AI agent uses its language-generation ability to deliver a helpful, well-structured response to your original request.

This process only occurs **when external data is needed**. Many AI conversations don't require external resources and can be answered using the AI's built-in knowledge.

---

# **Transport Mechanisms**

The transport mechanism in MCP specifies how exactly messages are transferred between the MCP Client and MCP Server. MCP supports two ways for Clients and Servers to communicate: **Standard Input/Output (STDIO)** and **Server-Sent Events (SSE)**, also called **HTTP + SSE or Streamable HTTP**.

Here is a comparison table highlighting the main differences:

| **Transport** | **Connection Type** | **How It Works** | **When to Use** |
| --- | --- | --- | --- |
| **STDIO** | Local (MCP Client and MCP Server run on the same machine) | Client launches Server as a subprocess and communicates via standard input/output streams | Development environments, local tools, command-line workflows |
| **HTTP + SSE** | Local or remote (MCP Client and MCP Server run on different machines) | HTTP requests with Server-Sent Events to the MCP Client for real-time updates over persistent connections | Web services, cloud APIs, distributed systems, serverless environments |

**STDIO Advantages:**

- Simple setup with no network configuration required
- Securely sandboxed by the operating system
- Perfect for local development and testing

**HTTP + SSE Advantages:**

- Works across networks and enables remote integrations
- Compatible with web services and cloud platforms
- Supports real-time updates and streaming data

***Remember:***

- *MCP is not an agent brain. It just standardizes communication between AI models and tools/data.*
- *MCP is not tied to any single model provider. It's model- and vendor-agnostic.*
- *MCP differs from simple "function calling" by providing a full standard for discovering, describing, and safely invoking tools across different applications and transports.*
- *MCP connections are configured once but can be used many times.*

# **Key Advantages of MCP Architecture**

The key advantage of this architecture is its **modularity and extensibility**:

- A single Host can connect to multiple Servers simultaneously via different Clients
- New Servers can be added to the ecosystem without requiring changes to existing Hosts
- Capabilities can be easily composed across different Servers
- Tool makers implement one server that any MCP-aware client can use with any model that supports tool calling

This design creates a flexible system where AI models can easily connect to a constantly growing pool of different tools and data sources.
`
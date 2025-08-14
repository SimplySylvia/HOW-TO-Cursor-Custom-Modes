# 🖥️ HOW TO: Custom Cursor Modes
> 📝 [Cursor Modes Documentation](https://docs.cursor.com/en/agent/modes#agent)

## Summary

Custom cursor modes in development environments allow developers to define specialized interaction patterns and behaviors for different coding contexts. These modes enhance productivity by adapting the cursor's functionality to specific tasks, workflows, or project requirements.

> NOTE: We will be running through how to create a custom mode and leveraging it in this repo to add a new feature *freaky fast* 🔥. 

## 🏁 Default Cursor Modes

Cursor provides two default modes out of the box:

- **Agent Mode**: This is the primary mode where the AI agent assists you with code generation, editing, explanations, and other development tasks directly in your editor.
- **Ask Mode**: This mode allows you to ask questions or request help from the AI without making changes to your code, ideal for quick lookups, clarifications, or learning more about your project.

These default modes are always available and serve as the foundation for any custom modes you may create.

### Main Use Cases of Custom Modes

- **Context-Aware Editing**: Automatically adjust cursor behavior based on file type, syntax, or project structure
- **Workflow Optimization**: Create mode-specific shortcuts and commands for repetitive development tasks
- **Code Navigation**: Implement intelligent cursor movement patterns for faster code traversal
- **Multi-Language Support**: Define language-specific cursor behaviors for polyglot development environments
- **Accessibility**: Customize cursor behavior to accommodate different user needs and preferences
- **Debugging and Testing**: Specialized modes for stepping through code, setting breakpoints, or running tests
- **Documentation**: Enhanced cursor modes for writing and navigating technical documentation

---

## ⚙️ Pre-Setup
To enable custom modes in Cursor you will first have to enable the feature as it is not currently enabled by default. 

##### Open Cursor settings 
You can open the settings for cursor two ways. 

1. Click on the top right settings icon (⛭) 
![Settings Gear](./assets/settings_gear.png)
2. Use the command palette (cmd+p) 
![Command Palette](./assets/command_pallet.png)

##### Navigate to Chat and Enable
In the left hand column you will see a `Chat` option. Select that and then enable the custom modes in the list on the right hand side. 

![enable](./assets/enable.png)

---

## Creating Custom Modes
Now that we have the feature enabled we can start creating some custom modes! 

> 📝 NOTE: Currently you can only have a **max of 5 custom modes**. But you can further drive these modes with cursor rules for each project you work on.

### Accessing Create Mode

To add a custom mode you will have to do so under the mode selection dropdown. 

![selection](./assets/cursor%20selection.png)

Choose `Add custom mode`.
![custom selection](./assets/add_custom.png)

You will now be greeted with the custom mode form.

![create custom](./assets/create_custom.png)

---

### Define Tool Access

Now all you will need to do is select the tools you want the mode to be able to use. 
> In this example I am setting the tools for the **Plan mode**. You can see the breakdown in the [Plan Mode Template Settings](./mode_templates/Plan/suggested_settings.md). 
You can see a variety of modes in the mode_templates directory. 

![add settings](./assets/settings.png)

###### Why Set Different Tools for Cursor Custom Modes?

Each development workflow is unique, and different tasks require access to different sets of tools. By customizing which tools are enabled for each Cursor mode, you can:

- **Streamline Your Workflow**: Only see and use the tools relevant to your current task, reducing clutter and distraction.
- **Enhance Focus**: Prevent accidental use of tools that aren't appropriate for the mode's purpose (e.g., disabling terminal access in a planning mode).
- **Improve Security**: Limit access to sensitive actions (like running code or editing files) in modes where they're not needed.
- **Boost Productivity**: Quickly switch between modes optimized for planning, coding, reviewing, or auditing, each with the ideal toolset pre-configured.
- **Encourage Best Practices**: Guide yourself and your team to use the right tools for the right job, reinforcing consistent and efficient development habits.

**Example:**  
For the **Plan** mode you would typically enable only the tools for searching the codebase and reading files, while keeping editing and terminal access disabled. This matches the settings in [`@suggested_settings.md`](./mode_templates/Plan/suggested_settings.md), where only "Codebase" and "Read file" are enabled under Search, and editing or running code is not allowed. With this configuration, when you're generating a project plan, you can thoroughly analyze and break down tasks without the risk of making code changes or executing commands.

**In summary:** Customizing the enabled tools for each mode ensures that every mode is purpose-built, secure, and perfectly aligned with its intended workflow, making your development process smoother and more effective.

---

### Setting the starting prompt

Now that you have added the tools the next step is to set the starting prompt. To do this select the advanced options and add your starting prompt. 
> In this example I am adding the prompt from **Plan Mode** which can be found in the [Plan mode prompt file](./mode_templates/Plan/prompt.md).

![add prompt](./assets/prompt.png)

##### Why Use a Starting Prompt in Cursor Custom Modes?

A starting prompt is the foundation of how your custom mode behaves in Cursor. Here's why it's important:

- **Defines the Mode's Purpose**: The starting prompt tells the AI what its role is (e.g., code reviewer, refactoring assistant, security auditor) and sets the expectations for its responses.
- **Guides the AI's Behavior**: By specifying instructions, tone, and boundaries, the prompt ensures the AI acts consistently and stays focused on your intended workflow.
- **Customizes Output**: You can tailor the prompt to match your team's standards, preferred terminology, or specific project needs, resulting in more relevant and actionable suggestions.
- **Improves Efficiency**: A well-crafted prompt reduces the need for repeated clarifications, making interactions smoother and saving you time.
- **Enforces Best Practices**: Embedding checklists, style guides, or security requirements in the prompt helps ensure the AI always considers these factors in its output.

**In summary:** The starting prompt is what transforms a generic AI assistant into a specialized tool that fits seamlessly into your development process. Taking the time to write a clear, focused prompt will make your custom mode far more effective and valuable.

---

## 🚀 Custom Cursor Modes Workflow

Now that you understand how to create custom modes, let's explore the comprehensive workflow we've designed using our custom modes. This workflow takes you from initial concept to feature completion using specialized AI assistance at each stage.

### 📋 Available Custom Modes

Our repository includes four specialized custom modes, each designed for a specific phase of the development process:

#### 1. **PRD Mode** 📝
- **Purpose**: Create comprehensive Product Requirements Documents
- **When to Use**: First step in any new feature or project
- **Key Capabilities**: 
  - Generates detailed PRDs with user stories and acceptance criteria
  - Defines business goals, user personas, and technical requirements
  - Creates structured documentation for stakeholder alignment
- **Tool Access**: Full search capabilities, editing, and terminal access
- **Shortcut**: `cmd+p`

#### 2. **Plan Mode** 📕
- **Purpose**: Transform PRDs into detailed development roadmaps
- **When to Use**: After PRD completion, before implementation begins
- **Key Capabilities**:
  - Analyzes PRDs to create comprehensive task breakdowns
  - Covers frontend, backend, testing, and deployment phases
  - Provides structured development checklists
- **Tool Access**: Codebase search and file reading (no editing)
- **Shortcut**: `cmd+shift+p`

#### 3. **Refactor Mode** ✏️
- **Purpose**: Improve code quality and maintainability
- **When to Use**: During and after implementation to clean up code
- **Key Capabilities**:
  - Identifies structural improvements and code duplication
  - Suggests performance optimizations and better patterns
  - Maintains functionality while improving code quality
- **Tool Access**: Editing capabilities only (no search or terminal)
- **Shortcut**: `cmd+shift+r`

#### 4. **Audit Mode** 🔎
- **Purpose**: Security and code quality review
- **When to Use**: Before deployment or major releases
- **Key Capabilities**:
  - Comprehensive security vulnerability assessment
  - Code quality and best practice review
  - Generates actionable security reports
- **Tool Access**: Full search, editing, and terminal access
- **Shortcut**: `cmd+shift+s`

### 🔧 Mode Configuration Best Practices

Each mode has been carefully configured with specific tool access to prevent scope creep and maintain focus:

- **PRD Mode**: Full access for comprehensive documentation creation
- **Plan Mode**: Read-only access to analyze existing code and PRDs
- **Refactor Mode**: Edit-only access to focus on code improvements
- **Audit Mode**: Full access for thorough security and quality review

This workflow ensures that each phase of development receives the right level of AI assistance while maintaining focus on the specific task at hand. By following this sequence, you'll have a structured approach that takes you from concept to production-ready code. 
> NOTE: AI assistive programming is still in early phases. Use your expertise to guide the development process and course correct when needed. Results will vary based on the model you are using and the quality of prompts you are providing. 

### 🔄 Development Workflow Sequence

The custom modes are designed to be used in a specific sequence to maximize efficiency and ensure quality throughout the development process:

```mermaid
flowchart LR
    subgraph "📋 Phase 1: Planning"
        A[📝 PRD Mode<br/>Define Requirements]
        B[📕 Plan Mode<br/>Create Roadmap]
    end
    
    subgraph "🚀 Phase 2: Implementation"
        C[🤖 Agent Mode<br/>Build Feature]
    end
    
    subgraph "✅ Phase 3: Quality"
        D[✏️ Refactor Mode<br/>Optimize Code]
        E[🔎 Audit Mode<br/>Security Review]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F[🎉 Feature Complete]
    
    style A fill:#e3f2fd
    style B fill:#e8f5e8
    style C fill:#fff3e0
    style D fill:#fce4ec
    style E fill:#fff8e1
    style F fill:#e8f5e8
    
    %% Force minimum spacing
    classDef phaseBox min-width:200px, min-height:120px
    class A,B,C,D,E phaseBox
```

### 🎯 When to Use Each Mode

#### **Phase 1: Planning & Documentation**
1. **PRD Mode** → Define what you're building
2. **Plan Mode** → Determine how to build it

#### **Phase 2: Implementation**
3. **Agent Mode** (Default) → Build the feature using the roadmap

#### **Phase 3: Quality Assurance**
4. **Refactor Mode** → Clean up and optimize the code
5. **Audit Mode** → Security and final quality review

### 💡 Pro Tips for Maximum Efficiency

- **Stay in Mode**: Don't mix modes during a single task - each is optimized for specific workflows
- **Use Shortcuts**: Memorize the keyboard shortcuts for quick mode switching
- **Follow the Sequence**: The modes are designed to build upon each other's outputs
- **Leverage Agent Mode**: Use the default Agent Mode for the actual implementation work
- **Iterate**: You can cycle back through Refactor and Audit modes as needed




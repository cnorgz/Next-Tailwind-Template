# Markdown Triage Report

| Path                                                             | Title                                              | Class (KEEP/KEEP-REF/IGNORE) | Conflict? (Y/N) |
| ---------------------------------------------------------------- | -------------------------------------------------- | ---------------------------- | --------------- |
| .internal/TEMPLATE_REFINEMENT_WORKFLOW.md                        | Template Refinement Workflow                       | IGNORE                       | N               |
| AGENTS.md                                                        | Website Drafting Tool — AGENT RULES (Codex CLI)    | KEEP                         | N               |
| AI_GUIDANCE_OPTIMIZATION_PLAN.md                                 | AI Guidance Optimization Refinement Plan           | IGNORE                       | Y               |
| docs/AI_PROMPTING_EXAMPLES.md                                    | AI Prompting Examples                              | IGNORE                       | N               |
| docs/ai-agents/context-files.md                                  | AI Agent Context Files                             | IGNORE                       | Y               |
| docs/ai-agents/contextual-guidance.md                            | Contextual AI Guidance System                      | IGNORE                       | Y               |
| docs/ai-agents/decision-trees.md                                 | AI Agent Decision Trees                            | IGNORE                       | Y               |
| docs/ai-agents/smart-guidance-implementation.md                  | Smart AI Guidance Implementation Guide             | IGNORE                       | Y               |
| docs/architecture/complete-file-system-tree.md                   | Complete File System Tree - Next Tailwind Template | KEEP-REF                     | N               |
| docs/architecture/folder-structure.md                            | Folder Structure & Architecture                    | KEEP-REF                     | N               |
| docs/DEVELOPER_ONBOARDING.md                                     | Developer Onboarding Guide                         | KEEP                         | N               |
| docs/ENVIRONMENT_GUIDE.md                                        | Environment Variable Guide                         | KEEP                         | N               |
| docs/REFERENCE.md                                                | Template Reference Guide                           | KEEP-REF                     | N               |
| docs/references/official-links.md                                | Official Documentation & References                | KEEP-REF                     | N               |
| docs/testing-patterns.md                                         | Testing Patterns Guide                             | KEEP                         | N               |
| docs/WEBSITE_DRAFTING_PROJECT_PLAN.md                            | Website Drafting Tool — Development Plan           | KEEP                         | N               |
| docs/WEBSITE_DRAFTING_SPEC.md                                    | Website Drafting Tool — Product & UX Spec (V1)     | KEEP                         | N               |
| README.md                                                        | Next.js + Tailwind Template                        | KEEP                         | N               |
| REFINEMENT_PLAN_TRACKING.md                                      | Template Refinement Plan - Implementation Tracking | IGNORE                       | N               |
| Template_archive/.internal/TEMPLATE_REFINEMENT_WORKFLOW.md       | Template Refinement Workflow                       | IGNORE                       | N               |
| Template_archive/docs/AI_PROMPTING_EXAMPLES.md                   | AI Prompting Examples                              | IGNORE                       | N               |
| Template_archive/docs/ai-agents/context-files.md                 | AI Agent Context Files                             | IGNORE                       | Y               |
| Template_archive/docs/ai-agents/contextual-guidance.md           | Contextual AI Guidance System                      | IGNORE                       | Y               |
| Template_archive/docs/ai-agents/decision-trees.md                | AI Agent Decision Trees                            | IGNORE                       | Y               |
| Template_archive/docs/ai-agents/smart-guidance-implementation.md | Smart AI Guidance Implementation Guide             | IGNORE                       | Y               |
| Template_archive/docs/architecture/folder-structure.md           | Folder Structure & Architecture                    | KEEP-REF                     | N               |
| Template_archive/docs/DEVELOPER_ONBOARDING.md                    | Developer Onboarding Guide                         | IGNORE                       | N               |
| Template_archive/docs/ENVIRONMENT_GUIDE.md                       | Environment Variable Guide                         | IGNORE                       | N               |
| Template_archive/docs/REFERENCE.md                               | Template Reference Guide                           | KEEP-REF                     | N               |
| Template_archive/docs/references/official-links.md               | Official Documentation & References                | KEEP-REF                     | N               |
| Template_archive/docs/testing-patterns.md                        | Testing Patterns Guide                             | IGNORE                       | N               |
| Template_archive/README.md                                       | Next.js + Tailwind Template                        | IGNORE                       | N               |
| Template_archive/TEMPLATE_FILE_TREE.md                           | Next.js Tailwind Template - Complete File Tree     | IGNORE                       | N               |
| TEMPLATE_FILE_TREE.md                                            | Next.js Tailwind Template - Complete File Tree     | KEEP-REF                     | N               |

## Analysis Notes

- **Proposed IGNORE list:**
  - .internal/TEMPLATE_REFINEMENT_WORKFLOW.md
  - AI_GUIDANCE_OPTIMIZATION_PLAN.md
  - docs/AI_PROMPTING_EXAMPLES.md
  - docs/ai-agents/context-files.md
  - docs/ai-agents/contextual-guidance.md
  - docs/ai-agents/decision-trees.md
  - docs/ai-agents/smart-guidance-implementation.md
  - REFINEMENT_PLAN_TRACKING.md
  - Template_archive/.internal/TEMPLATE_REFINEMENT_WORKFLOW.md
  - Template_archive/docs/AI_PROMPTING_EXAMPLES.md
  - Template_archive/docs/ai-agents/context-files.md
  - Template_archive/docs/ai-agents/contextual-guidance.md
  - Template_archive/docs/ai-agents/decision-trees.md
  - Template_archive/docs/ai-agents/smart-guidance-implementation.md
  - Template_archive/docs/DEVELOPER_ONBOARDING.md
  - Template_archive/docs/ENVIRONMENT_GUIDE.md
  - Template_archive/docs/testing-patterns.md
  - Template_archive/README.md
  - Template_archive/TEMPLATE_FILE_TREE.md
- **Proposed KEEP-REF list:**
  - docs/architecture/complete-file-system-tree.md
  - docs/architecture/folder-structure.md
  - docs/REFERENCE.md
  - docs/references/official-links.md
  - Template_archive/docs/architecture/folder-structure.md
  - Template_archive/docs/REFERENCE.md
  - Template_archive/docs/references/official-links.md
  - TEMPLATE_FILE_TREE.md
- **Potential conflicts found:**
  - AI_GUIDANCE_OPTIMIZATION_PLAN.md
  - docs/ai-agents/context-files.md
  - docs/ai-agents/contextual-guidance.md
  - docs/ai-agents/decision-trees.md
  - docs/ai-agents/smart-guidance-implementation.md
  - Template_archive/docs/ai-agents/context-files.md
  - Template_archive/docs/ai-agents/contextual-guidance.md
  - Template_archive/docs/ai-agents/decision-trees.md
  - Template_archive/docs/ai-agents/smart-guidance-implementation.md
- **Actions I recommend for next step:**
  1. Review IGNORE candidates and move them into an archive if still needed.
  2. Keep AGENTS.md and project plans synchronized as canonical guidance.
  3. Note KEEP-REF docs for contextual lookup but avoid treating them as binding rules.

## File Snapshots

- `.internal/TEMPLATE_REFINEMENT_WORKFLOW.md`: Template Refinement Workflow _Critical Analysis & Systematic Implementation Plan_ > **Context**: This workflow consolidates refinement tasks based on deep codebase analysis. Each task has been verifie… | Headings: # Template Refinement Workflow / ## 🎯 **Execution Principles** / ## 🔥 **Phase 0: Critical Foundation Gaps** ✅ COMPLETED
- `AGENTS.md`: Website Drafting Tool — AGENT RULES (Codex CLI) Mission Implement an interactive **Website Drafting** tool inside this Next.js + Tailwind project. It scaffolds a website with the client by guiding dec… | Headings: # Website Drafting Tool — AGENT RULES (Codex CLI) / ## Mission / ## Scope (V1)
- `AI_GUIDANCE_OPTIMIZATION_PLAN.md`: AI Guidance Optimization Refinement Plan **Created**: January 2025 **Focus**: Mitigating AI-Assisted Development Anti-Patterns **Goal**: Eliminate token waste and iteration loops through systematic wo… | Headings: # AI Guidance Optimization Refinement Plan / ## 🎯 **Executive Summary** / ## 📊 **Implementation Priority Matrix**
- `docs/AI_PROMPTING_EXAMPLES.md`: AI Prompting Examples Effective prompts for AI assistants when working with this Next.js + Tailwind CSS template. 🎨 UI Component Prompts Creating New Components Styling & Animation 📊 Data & Forms Pr… | Headings: # AI Prompting Examples / ## 🎨 UI Component Prompts / ### Creating New Components
- `docs/ai-agents/context-files.md`: AI Agent Context Files Overview This document provides key context files and information patterns that AI agents should reference when working with the Next.js Tailwind Template. These context snippet… | Headings: # AI Agent Context Files / ## Overview / ## 📁 Project Structure Context
- `docs/ai-agents/contextual-guidance.md`: Contextual AI Guidance System _Smart Development Reminders & Best Practice Suggestions_ > **Purpose**: Provide contextual, non-intrusive guidance to developers about template capabilities and best pra… | Headings: # Contextual AI Guidance System / ## 🎯 **Guidance Philosophy** / ### **When to Guide**:
- `docs/ai-agents/decision-trees.md`: AI Agent Decision Trees Overview This document provides decision trees to help AI agents make consistent, optimal choices when working with the Next.js Tailwind Template. Each tree represents a decisi… | Headings: # AI Agent Decision Trees / ## Overview / ## 🎨 Styling Decision Tree
- `docs/ai-agents/smart-guidance-implementation.md`: Smart AI Guidance Implementation Guide _Making the Template's AI Assistant Contextually Intelligent_ > **Goal**: Transform the AI from a passive code generator into an active development partner that … | Headings: # Smart AI Guidance Implementation Guide / ## 🎯 **Quick Start for Developers** / ### **Activate Smart Guidance**
- `docs/architecture/complete-file-system-tree.md`: Complete File System Tree - Next Tailwind Template **Generated**: January 2025 **Purpose**: 100% comprehensive file system inventory for AI guidance and automation **Total Files**: 116 files (excludin… | Headings: # Complete File System Tree - Next Tailwind Template / ## 🎯 **AI GUIDANCE & RULES** / ### Core AI Configuration
- `docs/architecture/folder-structure.md`: Folder Structure & Architecture Overview This document explains the architectural decisions and folder structure of the Next.js Tailwind Template. The structure is designed for scalability, maintainab… | Headings: # Folder Structure & Architecture / ## Overview / ## 📁 Root Level Structure
- `docs/DEVELOPER_ONBOARDING.md`: Developer Onboarding Guide _Welcome to the Next.js + Tailwind Template - Your AI-Powered Development Experience_ > **Goal**: Get you building production-ready applications immediately while learning t… | Headings: # Developer Onboarding Guide / ## 🚀 **5-Minute Quick Start** / ### **1. Environment Setup**
- `docs/ENVIRONMENT_GUIDE.md`: Environment Variable Guide _Complete reference for all environment variables and feature flags in the Next.js Tailwind Template_ 🎯 Overview This template uses environment variables for configuration … | Headings: # Environment Variable Guide / ## 🎯 Overview / ## 🔧 Required Variables
- `docs/REFERENCE.md`: Template Reference Guide _Complete reference for all technologies, capabilities, and code patterns in this Next.js + Tailwind template_ > **Purpose**: Single source of truth for template features, cod… | Headings: # Template Reference Guide / ## 🎯 **Template Capabilities Overview** / ### **Production-Ready Stack**
- `docs/references/official-links.md`: Official Documentation & References 🎯 Core Framework & Language Next.js 15 - **Official Documentation** - Complete Next.js guide - **App Router** - Modern routing system (used in this template) - \*\*A… | Headings: # Official Documentation & References / ## 🎯 Core Framework & Language / ### Next.js 15
- `docs/testing-patterns.md`: Testing Patterns Guide _Comprehensive testing strategies for the Next.js Tailwind Template_ 🎯 Testing Philosophy Testing Pyramid Approach 1. **Unit Tests** (70%) - Fast, isolated, component and utili… | Headings: # Testing Patterns Guide / ## 🎯 Testing Philosophy / ### Testing Pyramid Approach
- `docs/WEBSITE_DRAFTING_PROJECT_PLAN.md`: Website Drafting Tool — Development Plan Context - You are starting from a local copy of the **Next-Tailwind-Template** already running on port 3000. - GitHub remote can be added later; this plan assu… | Headings: # Website Drafting Tool — Development Plan / ## Context / ## Toolchain
- `docs/WEBSITE_DRAFTING_SPEC.md`: --- Website Drafting Tool — Product & UX Spec (V1) Purpose Guide a client + designer through drafting a complete website plan: structure, content, visuals, SEO and integrations. Produce a single JSON … | Headings: # Website Drafting Tool — Product & UX Spec (V1) / ## Purpose / ## User Roles
- `README.md`: Next.js + Tailwind Template **AI-powered development experience** with modern React stack, comprehensive tooling, and intelligent contextual guidance. 🚀 **5-Minute Start** 🧠 **AI-Powered Development… | Headings: # Next.js + Tailwind Template / ## 🚀 **5-Minute Start\*\* / # Install and setup
- `REFINEMENT_PLAN_TRACKING.md`: Template Refinement Plan - Implementation Tracking Meta-Analysis Integration: Claude + GeminiPro + o3 Assessments **Created**: January 2025 **Status**: ✅ COMPLETED **Overall Progress**: 5/5 Phases Com… | Headings: # Template Refinement Plan - Implementation Tracking / ### Meta-Analysis Integration: Claude + GeminiPro + o3 Assessments / ## 🎯 **Execution Philosophy**
- `Template_archive/.internal/TEMPLATE_REFINEMENT_WORKFLOW.md`: Template Refinement Workflow _Critical Analysis & Systematic Implementation Plan_ > **Context**: This workflow consolidates refinement tasks based on deep codebase analysis. Each task has been verifie… | Headings: # Template Refinement Workflow / ## 🎯 **Execution Principles** / ## 🔥 **Phase 0: Critical Foundation Gaps** ✅ COMPLETED
- `Template_archive/docs/AI_PROMPTING_EXAMPLES.md`: AI Prompting Examples Effective prompts for AI assistants when working with this Next.js + Tailwind CSS template. 🎨 UI Component Prompts Creating New Components Styling & Animation 📊 Data & Forms Pr… | Headings: # AI Prompting Examples / ## 🎨 UI Component Prompts / ### Creating New Components
- `Template_archive/docs/ai-agents/context-files.md`: AI Agent Context Files Overview This document provides key context files and information patterns that AI agents should reference when working with the Next.js Tailwind Template. These context snippet… | Headings: # AI Agent Context Files / ## Overview / ## 📁 Project Structure Context
- `Template_archive/docs/ai-agents/contextual-guidance.md`: Contextual AI Guidance System _Smart Development Reminders & Best Practice Suggestions_ > **Purpose**: Provide contextual, non-intrusive guidance to developers about template capabilities and best pra… | Headings: # Contextual AI Guidance System / ## 🎯 **Guidance Philosophy** / ### **When to Guide**:
- `Template_archive/docs/ai-agents/decision-trees.md`: AI Agent Decision Trees Overview This document provides decision trees to help AI agents make consistent, optimal choices when working with the Next.js Tailwind Template. Each tree represents a decisi… | Headings: # AI Agent Decision Trees / ## Overview / ## 🎨 Styling Decision Tree
- `Template_archive/docs/ai-agents/smart-guidance-implementation.md`: Smart AI Guidance Implementation Guide _Making the Template's AI Assistant Contextually Intelligent_ > **Goal**: Transform the AI from a passive code generator into an active development partner that … | Headings: # Smart AI Guidance Implementation Guide / ## 🎯 **Quick Start for Developers** / ### **Activate Smart Guidance**
- `Template_archive/docs/architecture/folder-structure.md`: Folder Structure & Architecture Overview This document explains the architectural decisions and folder structure of the Next.js Tailwind Template. The structure is designed for scalability, maintainab… | Headings: # Folder Structure & Architecture / ## Overview / ## 📁 Root Level Structure
- `Template_archive/docs/DEVELOPER_ONBOARDING.md`: Developer Onboarding Guide _Welcome to the Next.js + Tailwind Template - Your AI-Powered Development Experience_ > **Goal**: Get you building production-ready applications immediately while learning t… | Headings: # Developer Onboarding Guide / ## 🚀 **5-Minute Quick Start** / ### **1. Environment Setup**
- `Template_archive/docs/ENVIRONMENT_GUIDE.md`: Environment Variable Guide _Complete reference for all environment variables and feature flags in the Next.js Tailwind Template_ 🎯 Overview This template uses environment variables for configuration … | Headings: # Environment Variable Guide / ## 🎯 Overview / ## 🔧 Required Variables
- `Template_archive/docs/REFERENCE.md`: Template Reference Guide _Complete reference for all technologies, capabilities, and code patterns in this Next.js + Tailwind template_ > **Purpose**: Single source of truth for template features, cod… | Headings: # Template Reference Guide / ## 🎯 **Template Capabilities Overview** / ### **Production-Ready Stack**
- `Template_archive/docs/references/official-links.md`: Official Documentation & References 🎯 Core Framework & Language Next.js 15 - **Official Documentation** - Complete Next.js guide - **App Router** - Modern routing system (used in this template) - \*\*A… | Headings: # Official Documentation & References / ## 🎯 Core Framework & Language / ### Next.js 15
- `Template_archive/docs/testing-patterns.md`: Testing Patterns Guide _Comprehensive testing strategies for the Next.js Tailwind Template_ 🎯 Testing Philosophy Testing Pyramid Approach 1. **Unit Tests** (70%) - Fast, isolated, component and utili… | Headings: # Testing Patterns Guide / ## 🎯 Testing Philosophy / ### Testing Pyramid Approach
- `Template_archive/README.md`: Next.js + Tailwind Template _Archive reference: this folder now reuses the root workspace dependencies; its standalone was removed to avoid duplicate manifests._ **AI-powered development experience** … | Headings: # Next.js + Tailwind Template / ## 🚀 **5-Minute Start** / # Install and setup
- `Template_archive/TEMPLATE_FILE_TREE.md`: Next.js Tailwind Template - Complete File Tree 📁 Root Structure 📁 Source Code Structure (src/) 📁 Node Modules Major Folders (300+ total) 📊 Summary - **Total Project Files**: ~50 essential files - … | Headings: # Next.js Tailwind Template - Complete File Tree / ## 📁 Root Structure / ## 📁 Source Code Structure (src/)
- `TEMPLATE_FILE_TREE.md`: Next.js Tailwind Template - Complete File Tree 📁 Root Structure 📁 Source Code Structure (src/) 📁 Node Modules Major Folders (300+ total) 📊 Summary - **Total Project Files**: ~50 essential files - … | Headings: # Next.js Tailwind Template - Complete File Tree / ## 📁 Root Structure / ## 📁 Source Code Structure (src/)

---

**Cleanup applied**: moved IGNORE set to docs/archive, updated AGENTS.md ignore patterns, refreshed README, added docs/INDEX.md.

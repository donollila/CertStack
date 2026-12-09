// Question banks. One entry per certification.
// a = list of correct option indexes (0 = A). Questions with two correct answers have two indexes.
// src = where the question came from. Questions from Chris Brand's study guides are shared with his permission.
// Companies shown in the "Choose what to study" screen, in this order.
// A company with no certifications yet still shows, with a link to request one.
window.VENDORS = ["Salesforce","ServiceNow","Workday","Oracle PeopleSoft"];

window.CERTS = [
 {
  "id": "agentforce-specialist",
  "vendor": "Salesforce",
  "name": "Agentforce Specialist",
  "full": "Salesforce Certified Agentforce Specialist",
  "examQuestions": 60,
  "examMinutes": 105,
  "passPct": 73,
  "outline": "Spring '26 exam outline",
  "sections": [
   {
    "id": "agents",
    "name": "AI Agents",
    "weight": 35
   },
   {
    "id": "prompt",
    "name": "Prompt Engineering",
    "weight": 20
   },
   {
    "id": "data",
    "name": "Data 360 Fundamentals",
    "weight": 20
   },
   {
    "id": "deploy",
    "name": "Testing, Deployment, and Maintenance",
    "weight": 10
   },
   {
    "id": "gov",
    "name": "Governance and Observability",
    "weight": 10
   },
   {
    "id": "multi",
    "name": "Multi-Agent Orchestration",
    "weight": 5
   }
  ],
  "questions": [
   {
    "id": "afs-01",
    "s": "agents",
    "q": "A customer sends a message to an Agentforce agent. What does the reasoning engine do FIRST?",
    "o": [
     "Runs every action in the agent and picks the best output",
     "Classifies the utterance into the most relevant topic",
     "Calls the LLM to write a reply with no grounding",
     "Hands the conversation to a human"
    ],
    "a": [
     1
    ],
    "e": "The Atlas Reasoning Engine first matches the request to a topic, then decides which of that topic's actions to run, then writes the reply from the results.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-02",
    "s": "agents",
    "q": "Which topic field does the reasoning engine mainly use to decide whether a topic matches the user's request?",
    "o": [
     "Topic Label",
     "Instructions",
     "Classification Description",
     "API Name"
    ],
    "a": [
     2
    ],
    "e": "The Classification Description says what kinds of requests belong to the topic. If the agent picks the wrong topic, this is the first field to fix. Instructions guide behavior only after the topic is chosen.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-03",
    "s": "agents",
    "q": "An admin wants the agent to always confirm the order number before calling 'Get Order Status'. Where does that guidance belong?",
    "o": [
     "Topic Instructions",
     "Classification Description",
     "Agent's system name",
     "A validation rule on Order"
    ],
    "a": [
     0
    ],
    "e": "Instructions tell the agent how to behave and use actions inside a topic. For rules that must always happen in a fixed order, deterministic logic (Agent Script, filters) is stronger than instructions alone.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-04",
    "s": "agents",
    "q": "A Service Agent on the website can't read Case records, but works fine in testing as an admin. Most likely fix?",
    "o": [
     "Make the Case object Public Read/Write",
     "Give the agent's running user (the agent user) the right object and field permissions",
     "Add the customer as a Salesforce user",
     "Turn off the Einstein Trust Layer"
    ],
    "a": [
     1
    ],
    "e": "Service agents run as a dedicated agent user. That user needs permission sets for the objects, fields, Apex classes and flows its actions use.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-05",
    "s": "agents",
    "q": "Which of these can NOT be used directly as an agent action?",
    "o": [
     "Autolaunched flow",
     "Invocable Apex method",
     "Prompt template",
     "Screen flow"
    ],
    "a": [
     3
    ],
    "e": "Agent actions can be autolaunched flows, invocable Apex, prompt templates, and API/MuleSoft actions. Screen flows need a person clicking through screens, so they don't work as agent actions.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-06",
    "s": "agents",
    "q": "An action updates a customer's shipping address. The business wants the customer to approve before anything changes. Which setting helps?",
    "o": [
     "Require user confirmation on the action",
     "Mark the output as 'Show in conversation'",
     "Raise the LLM temperature",
     "Add the action to two topics"
    ],
    "a": [
     0
    ],
    "e": "Requiring confirmation makes the agent ask the user before it runs an action, which suits actions that change data.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-07",
    "s": "agents",
    "q": "The 'Issue Refund' action must only be available after the customer's identity has been verified. Most reliable approach?",
    "o": [
     "Write 'Please verify first' in the classification description",
     "Have the verification action set a variable, and use it in a filter/condition on the refund action",
     "Put both actions in separate agents",
     "Rely on the LLM to remember"
    ],
    "a": [
     1
    ],
    "e": "Variables plus filters (or deterministic logic in Agent Script) enforce the rule every time. Instructions alone are probabilistic and can be skipped.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-08",
    "s": "agents",
    "q": "What is 'hybrid reasoning' in Agentforce?",
    "o": [
     "Running two LLMs and averaging their answers",
     "Mixing fixed, scripted steps with LLM reasoning in the same agent",
     "Using both Sales and Service Cloud licenses",
     "Letting a human and an agent share a chat"
    ],
    "a": [
     1
    ],
    "e": "Hybrid reasoning combines deterministic logic (for example, written in Agent Script) for steps that must always happen, with LLM flexibility for open-ended conversation.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-09",
    "s": "agents",
    "q": "To put a Service Agent on a company website, which setup is needed?",
    "o": [
     "A Visualforce page calling the LLM",
     "Messaging for In-App and Web (Embedded Service) with an Omni-Channel flow routing to the agent",
     "Email-to-Case",
     "An Experience Cloud login for every visitor"
    ],
    "a": [
     1
    ],
    "e": "Enhanced chat via Messaging for In-App and Web, plus an Omni-Channel flow that routes conversations to the agent, is the standard web deployment.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-10",
    "s": "prompt",
    "q": "Sales reps want an AI-drafted 'Next Steps' value filled into a field on the Opportunity record page. Which prompt template type?",
    "o": [
     "Sales Email",
     "Field Generation",
     "Record Summary",
     "Flex"
    ],
    "a": [
     1
    ],
    "e": "Field Generation templates attach to a field on a Lightning record page and fill it in.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-11",
    "s": "prompt",
    "q": "You need a template that takes two different objects as inputs and is called from a flow or agent action. Which type?",
    "o": [
     "Flex",
     "Field Generation",
     "Sales Email",
     "Record Summary"
    ],
    "a": [
     0
    ],
    "e": "Flex templates let you define your own inputs and aren't tied to one UI surface.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-12",
    "s": "prompt",
    "q": "A template must include only open, high-priority cases from the last 30 days for an Account. Merge fields can't filter like that. Best grounding?",
    "o": [
     "Paste the cases into the template text",
     "Use a template-triggered prompt flow (or Apex) to get and format the filtered records",
     "Use a related list merge field with no filter",
     "Ask the LLM to ignore old cases"
    ],
    "a": [
     1
    ],
    "e": "Flow and Apex grounding let you apply logic and filters before the data goes into the prompt.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-13",
    "s": "prompt",
    "q": "A user should be able to run prompt templates but NOT create or edit them. Which permission set?",
    "o": [
     "Prompt Template Manager",
     "Prompt Template User",
     "Data Cloud Admin",
     "Agentforce Service Agent Configuration"
    ],
    "a": [
     1
    ],
    "e": "Prompt Template User lets people run templates. Prompt Template Manager lets them create and manage templates.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-14",
    "s": "prompt",
    "q": "Which practice most improves prompt quality?",
    "o": [
     "Keep instructions vague so the LLM is creative",
     "Give a clear role, task, grounding data, format and limits (e.g., length, tone)",
     "Put all records in the org into the prompt",
     "Leave out examples"
    ],
    "a": [
     1
    ],
    "e": "Strong prompts name the role, task, data, output format and constraints. Use Preview in Prompt Builder to check the resolved prompt and response.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-15",
    "s": "prompt",
    "q": "Which Einstein Trust Layer feature hides PII like emails and phone numbers before the prompt reaches the LLM?",
    "o": [
     "Toxicity detection",
     "Data masking",
     "Dynamic grounding",
     "Audit trail"
    ],
    "a": [
     1
    ],
    "e": "Data masking swaps sensitive values for placeholders before sending, then puts them back in the response (demasking).",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-16",
    "s": "data",
    "q": "Put the RAG setup in order for grounding an agent in product PDFs.",
    "o": [
     "Retriever → search index → ingest files → prompt",
     "Ingest files → search index (chunk + vectorize) → retriever → prompt template / agent",
     "Prompt → retriever → ingest files → index",
     "Search index → prompt → ingest files → retriever"
    ],
    "a": [
     1
    ],
    "e": "Data comes into Data 360, a search index chunks and embeds it, a retriever queries the index, and the prompt or agent uses the results.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-17",
    "s": "data",
    "q": "What is the quickest way to ground an agent in uploaded files or Knowledge articles without building the index and retriever by hand?",
    "o": [
     "Agentforce Data Library",
     "A custom Apex class",
     "A report folder",
     "Salesforce Files sharing settings"
    ],
    "a": [
     0
    ],
    "e": "An Agentforce Data Library sets up the search index and retriever for you and links them to the agent.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-18",
    "s": "data",
    "q": "Data from a data stream lands first in which object type?",
    "o": [
     "Data Model Object (DMO)",
     "Data Lake Object (DLO)",
     "Calculated Insight",
     "Custom Metadata Type"
    ],
    "a": [
     1
    ],
    "e": "Streams write into DLOs. You then map DLOs to DMOs, the shared model used by segments, insights and retrievers.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-19",
    "s": "data",
    "q": "Users search for exact part numbers like 'XJ-4410' and also ask loose questions. Which search index type fits best?",
    "o": [
     "Vector only",
     "Hybrid (vector + keyword)",
     "No index; use SOQL",
     "Keyword only"
    ],
    "a": [
     1
    ],
    "e": "Hybrid search blends semantic matching with exact keyword matching, so codes and IDs are found as well as meaning.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-20",
    "s": "data",
    "q": "The agent should only pull help articles for the customer's product line. What should you configure?",
    "o": [
     "A custom retriever with filters",
     "A second LLM",
     "A higher temperature",
     "Field-level security on Account"
    ],
    "a": [
     0
    ],
    "e": "Custom retrievers can filter results (for example by product or language) so only relevant chunks are used.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-21",
    "s": "deploy",
    "q": "You want to run 200 sample utterances and check the expected topic, actions and response for each. Which tool?",
    "o": [
     "Agentforce Testing Center",
     "Debug logs",
     "Prompt Builder Preview",
     "Developer Console"
    ],
    "a": [
     0
    ],
    "e": "Testing Center runs batch tests from a CSV or AI-generated test cases and compares results to the expected topic, actions and outcome.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-22",
    "s": "deploy",
    "q": "You need to change an agent that is active in production. Best practice?",
    "o": [
     "Edit the active version directly during business hours",
     "Create a new version, test it, then activate it",
     "Delete the agent and rebuild",
     "Change the agent user's profile"
    ],
    "a": [
     1
    ],
    "e": "Active versions are locked. Make a new version, test it in Testing Center or a sandbox, then activate it.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-23",
    "s": "deploy",
    "q": "An agent deploys from sandbox to production but its actions fail. What was most likely missed?",
    "o": [
     "Its dependencies (flows, Apex, prompt templates) and the agent user's permissions",
     "The org's logo",
     "A new Trailhead badge",
     "The production org's time zone"
    ],
    "a": [
     0
    ],
    "e": "Agent metadata references flows, Apex and templates. Those must deploy too, and the agent user in production needs matching permissions.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-24",
    "s": "gov",
    "q": "Where can you review prompts, masked data, toxicity scores and user feedback for AI requests?",
    "o": [
     "Setup Audit Trail",
     "Einstein audit and feedback data stored in Data 360",
     "Login History",
     "Field History Tracking"
    ],
    "a": [
     1
    ],
    "e": "The Trust Layer's audit trail and feedback data are stored in Data 360, where you can report on them.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-25",
    "s": "gov",
    "q": "A manager wants to see what customers actually ask the agent and where it fails to help. What should you use?",
    "o": [
     "Agentforce analytics / utterance analysis and session tracing",
     "Change sets",
     "Sharing rules",
     "Email logs"
    ],
    "a": [
     0
    ],
    "e": "Agentforce observability tools (analytics, utterance analysis, session tracing) show request patterns, unmet requests and each reasoning step.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-26",
    "s": "multi",
    "q": "What is the difference between MCP and A2A?",
    "o": [
     "They are two names for the same thing",
     "MCP connects an agent to tools and data; A2A lets agents talk to and hand work to other agents",
     "A2A is for databases; MCP is for email",
     "MCP only works inside Salesforce"
    ],
    "a": [
     1
    ],
    "e": "Model Context Protocol (MCP) is a standard way to expose tools and data to an agent. Agent2Agent (A2A) is a protocol for agents to communicate and work together, even across vendors.",
    "src": "CertStack practice set"
   },
   {
    "id": "afs-cb-001",
    "s": "prompt",
    "q": "Cosmic Electronics is testing a new prompt template that allows its sales team to draft personalized emails for prospects. However, the generated email occasionally contains placeholders instead of actual field values from the recipient's lead record.",
    "o": [
     "The user lacks permission to access specific fields on the lead record.",
     "The user needs to refresh their browser session before drafting emails.",
     "The user is not assigned to the Einstein Sales Emails permission set."
    ],
    "a": [
     0
    ],
    "e": "When a user does not have permission to access a field in an AI-generated email, a placeholder instead of the actual field value is displayed in the email content. Refreshing the browser session does not affect data access or permissions. While the Einstein Sales Emails permission set is required to use the feature, lacking it would prevent drafting emails entirely rather than displaying placeholders.",
    "src": "Agentforce Specialist Mock Exam 1, Q1"
   },
   {
    "id": "afs-cb-002",
    "s": "agents",
    "q": "Cosmic Electronics uses an Agentforce agent with a custom Create Warranty Claim action. The company wants the agent to run this action only when the related product's Warranty_Status__c field is Active. How should an Agentforce Specialist enforce this deterministically?",
    "o": [
     "Add detailed instructions in the prompt template telling the agent to check Warranty_Status__c before creating a claim.",
     "Create a custom conversation variable sourced from Warranty_Status__c and apply a conditional filter on the Create Warranty Claim action so it runs only when the variable equals Active.",
     "Add a validation rule that blocks claim creation if Warranty_Status__c is false."
    ],
    "a": [
     1
    ],
    "e": "Using a custom conversation variable in Agentforce Builder and applying an action-level filter makes the action deterministic. The action is only available when the condition evaluates to true. Prompt instructions guide the LLM but cannot guarantee enforcement. Validation rules prevent invalid data after execution rather than preventing the action itself.",
    "src": "Agentforce Specialist Mock Exam 1, Q2"
   },
   {
    "id": "afs-cb-003",
    "s": "prompt",
    "q": "Cosmic Computers wants to draft a newsletter using generative AI. The newsletter requires data from multiple unrelated standard and custom objects. Which prompt template should be used?",
    "o": [
     "Record Summary",
     "Flex",
     "Sales Email"
    ],
    "a": [
     1
    ],
    "e": "The Flex prompt template is designed for scenarios requiring data from multiple unrelated standard and custom objects. The Sales Email template is intended specifically for sales email generation. The Record Summary template summarizes a single record and is not intended for combining information from multiple unrelated objects.",
    "src": "Agentforce Specialist Mock Exam 1, Q3"
   },
   {
    "id": "afs-cb-004",
    "s": "prompt",
    "q": "An administrator has built a Flex prompt template and wants to invoke it. What should the Agentforce Specialist recommend?",
    "o": [
     "Use the Connect REST API to call the template.",
     "Build a Flow that uses a Prompt Template action.",
     "Create a custom Quick Action that directly calls the template."
    ],
    "a": [
     1
    ],
    "e": "The recommended approach is to invoke the Flex prompt template from a Salesforce Flow using the Prompt Template Action. Once activated, prompt templates are exposed as invocable actions. Custom Quick Actions cannot directly invoke prompt templates. Although the Connect REST API can invoke templates, it is generally unnecessary for standard administrator use cases.",
    "src": "Agentforce Specialist Mock Exam 1, Q4"
   },
   {
    "id": "afs-cb-005",
    "s": "prompt",
    "q": "Cosmic Solutions is building reusable prompt templates in Prompt Builder. Which instruction-writing practice helps the model generate responses in the appropriate business voice and context?",
    "o": [
     "Include unrelated test scenarios in the prompt to check interpretation.",
     "Assign a clear role or persona that matches the business task.",
     "Train the foundation model by adding emojis, slang, and many writing styles to each prompt."
    ],
    "a": [
     1
    ],
    "e": "Assigning a clear role or persona anchors the model's tone, behavior, and context for the business task. Unrelated test scenarios introduce unnecessary noise. Adding emojis, slang, or arbitrary writing styles does not train the model and may reduce consistency unless specifically required.",
    "src": "Agentforce Specialist Mock Exam 1, Q5"
   },
   {
    "id": "afs-cb-006",
    "s": "prompt",
    "q": "Cosmic Electronics is building an Account-based prompt template and wants to ground it with related-list data. Which related-list consideration should the Agentforce Specialist know?",
    "o": [
     "The Activities related list on Account is not supported because it uses a polymorphic relationship.",
     "The LLM always returns no response when a supported related list has no records.",
     "Related-list merge fields are unavailable whenever Person Accounts are enabled."
    ],
    "a": [
     0
    ],
    "e": "Some related lists are unsupported when the underlying relationship is polymorphic, and Activities on Account is a common example. Person Accounts do not automatically disable all related-list merge fields. A supported related list with no records should be handled through prompt design and grounding behavior; it does not mean the LLM must always return no response.",
    "src": "Agentforce Specialist Mock Exam 1, Q6"
   },
   {
    "id": "afs-cb-007",
    "s": "agents",
    "q": "Cosmic Resorts uses an Agentforce agent to schedule spa appointments. The agent exposes three actions: Hold Slot, Capture Payment, and Confirm Appointment. The sales department requires that Confirm Appointment is available only when a slot is currently on hold and the customer's payment was authorized within the last 10 minutes. The solution must be deterministic.",
    "o": [
     "Create custom variables, such as slotHeld and paymentAuthorizedAt, populated by corresponding actions, and add an action-level filter so Confirm Appointment executes only when slotHeld = true and the payment authorization is within the last 10 minutes.",
     "Describe the ideal order and 10-minute window in Subagent instructions with numbered steps.",
     "Assign higher priority to Hold Slot and Capture Payment and lower priority to Confirm Appointment."
    ],
    "a": [
     0
    ],
    "e": "Deterministic behavior should be enforced through explicit state and eligibility rules rather than natural-language instructions. Store the required state in variables and use filters or Agent Script conditions so the action is only available when the required conditions are met. Subagent instructions guide the LLM but cannot guarantee compliance with mandatory business rules. Validation rules occur after execution and do not control whether an action is available.",
    "src": "Agentforce Specialist Mock Exam 1, Q7"
   },
   {
    "id": "afs-cb-008",
    "s": "data",
    "q": "Cosmic Service Solutions is creating an Agentforce Data Library. Only the File Upload data source appears, and the administrator cannot select Salesforce Knowledge. What is the most likely cause?",
    "o": [
     "The administrator is using Salesforce Classic.",
     "Salesforce Knowledge is not enabled in the org, making the Knowledge source unavailable.",
     "The org lacks the Einstein for Service add-on."
    ],
    "a": [
     1
    ],
    "e": "Salesforce Knowledge must be enabled and available before it can be selected as a Knowledge source for an Agentforce Data Library. A missing add-on or use of Salesforce Classic is not the primary reason the Knowledge source is unavailable. The Data Library only exposes supported and configured sources.",
    "src": "Agentforce Specialist Mock Exam 1, Q8"
   },
   {
    "id": "afs-cb-009",
    "s": "agents",
    "q": "Cosmic Financial uses an Agentforce agent that performs sensitive actions such as View Account SSN and Change Payout Bank. Security policy requires customers to successfully complete Verify Identity before any sensitive action becomes available.",
    "o": [
     "Add validation rules on the underlying records.",
     "Add detailed Subagent instructions telling the agent to verify identity before any sensitive action.",
     "Create a context variable named isVerified, populate it from the Verify Identity action, and use Agent Script conditions or action availability filters so sensitive actions are available only when isVerified = true."
    ],
    "a": [
     2
    ],
    "e": "Deterministic behavior should be enforced through explicit state and eligibility rules. A context variable populated by the verification action allows Agent Script conditions or filters to control action availability. Subagent instructions provide guidance but cannot enforce mandatory security requirements. Validation rules occur after execution and do not prevent an action from being selected.",
    "src": "Agentforce Specialist Mock Exam 1, Q9"
   },
   {
    "id": "afs-cb-010",
    "s": "data",
    "q": "Cosmic Appliances indexes specification sheets and troubleshooting guides. Users submit both exact identifiers (such as product SKUs) and natural-language questions. Precision is required when identifiers are supplied, while semantic recall is needed for open-ended questions. Which retrieval strategy best fits this requirement?",
    "o": [
     "Vector (semantic) search",
     "Keyword search with field filters",
     "Hybrid search combining keyword precision with semantic matching"
    ],
    "a": [
     2
    ],
    "e": "Hybrid retrieval combines lexical matching for exact identifiers with semantic similarity for intent-based questions. This provides high precision when identifiers are supplied while maintaining strong recall for natural-language queries.",
    "src": "Agentforce Specialist Mock Exam 1, Q10"
   },
   {
    "id": "afs-cb-011",
    "s": "prompt",
    "q": "Cosmic Electronics wants to customize the case-summary output used by an Agentforce experience so the response follows its support standards. What should the Agentforce Specialist create?",
    "o": [
     "A modified standard Record Summary prompt template for Case",
     "A standard agent action with no prompt-template changes",
     "A custom Record Summary prompt template for Case"
    ],
    "a": [
     2
    ],
    "e": "A custom Record Summary prompt template allows the team to define summary instructions specifically for the Caseobject while preserving the standard template as a baseline. Modifying a standard template directly is not the recommended approach when customized output is required. A standard agent action can invoke supported behavior, but it does not customize the prompt instructions used to generate the summary.",
    "src": "Agentforce Specialist Mock Exam 1, Q11"
   },
   {
    "id": "afs-cb-012",
    "s": "prompt",
    "q": "Cosmic Banking notices that two users execute the same prompt template but receive different levels of detail in the generated output. The business wants to understand how Salesforce prevents unauthorized grounded data from being included. How does Secure Data Retrieval enforce access?",
    "o": [
     "It retrieves Salesforce data based on a separate Run As user configured for every prompt.",
     "It retrieves Salesforce data based only on object permissions stored on the prompt template.",
     "It retrieves Salesforce data based on the permissions of the user executing the prompt."
    ],
    "a": [
     2
    ],
    "e": "Secure Data Retrieval respects the Salesforce security model of the user executing the prompt, including object permissions, field-level security, and record access. This prevents AI-generated responses from exposing data that the user is not authorized to access. A separate Run As user is not the standard execution model. Prompt templates do not replace Salesforce's native security model by carrying their own object permissions.",
    "src": "Agentforce Specialist Mock Exam 1, Q12"
   },
   {
    "id": "afs-cb-013",
    "s": "data",
    "q": "Cosmic Solutions wants to configure an Agentforce Data Library that uses file uploads as its data source. What occurs after the files are uploaded?",
    "o": [
     "The files are uploaded as raw data and require manual processing before retrieval.",
     "The files are stored in Salesforce Files and must be manually linked to an agent.",
     "The uploaded files are indexed in Data Cloud, and a search index and retriever are automatically created."
    ],
    "a": [
     2
    ],
    "e": "Agentforce Data Library provides a low-code method for grounding AI responses. When supported content is uploaded, Data Cloud automatically indexes the content and creates the required retrieval assets, including the search index and retriever. The content is not simply stored as Salesforce Files, nor is manual processing required for standard supported data sources.",
    "src": "Agentforce Specialist Mock Exam 1, Q13"
   },
   {
    "id": "afs-cb-014",
    "s": "prompt",
    "q": "An Agentforce Specialist has created a Field Generation prompt template for a custom Account field. What must be true for users to populate that field using the AI-enabled field experience?",
    "o": [
     "The Lightning record page containing the field must use Dynamic Forms.",
     "The custom field must be a Long Text Area with at least 2,048 characters.",
     "The custom field API name must use a generative AI prefix."
    ],
    "a": [
     0
    ],
    "e": "The AI-enabled field experience requires the field to appear on a Dynamic Forms-enabled Lightning Record Page. A minimum text length is not the requirement for displaying the AI icon. Salesforce does not require any special API naming convention for AI-enabled fields.",
    "src": "Agentforce Specialist Mock Exam 1, Q14"
   },
   {
    "id": "afs-cb-015",
    "s": "multi",
    "q": "In which situation is the Agent-to-Agent (A2A) Protocol the correct architectural choice?",
    "o": [
     "When multiple agents need to communicate, exchange context, and coordinate work on a task.",
     "When an agent must directly call a single third-party API.",
     "When a model needs standardized access to external tools and data sources."
    ],
    "a": [
     0
    ],
    "e": "The Agent-to-Agent (A2A) protocol is specifically designed to enable communication and collaboration between specialized AI agents, including agents operating on different platforms. Calling a third-party API is an integration or tool-access scenario rather than agent collaboration. Accessing external tools and data is the primary use case for the Model Context Protocol (MCP), not A2A.",
    "src": "Agentforce Specialist Mock Exam 1, Q15"
   },
   {
    "id": "afs-cb-016",
    "s": "data",
    "q": "Cosmic Financial Services wants to deploy an AI-powered virtual assistant that retrieves regulatory compliance guidelines and loan policy documents stored as PDF files. Responses must be strictly grounded in approved financial documentation. What should the Agentforce Specialist do before setting up the Agentforce agent?",
    "o": [
     "Configure the agent's scope in Agent Builder to search the stored information.",
     "Manually extract key information from the PDF documents and store it in a custom object.",
     "Set up an Agentforce Data Library to index and retrieve the PDF documents for grounding."
    ],
    "a": [
     2
    ],
    "e": "Before deploying an Agentforce agent, an Agentforce Data Library should be configured to index and retrieve the PDF documents containing the regulatory and loan policy information. This enables the agent to ground its responses in approved documentation. Agent Builder does not configure an agent's search scope in this manner, and manually extracting PDF content into custom objects is neither efficient nor the recommended approach.",
    "src": "Agentforce Specialist Mock Exam 1, Q16"
   },
   {
    "id": "afs-cb-017",
    "s": "prompt",
    "q": "Cosmic Hardware Solutions has created a prompt template to summarize records for a custom Shipment object. Users report mismatches in the generated summaries. Which prompt engineering best practice should be followed?",
    "o": [
     "Submit a Salesforce Support case and perform sandbox testing.",
     "Create clear, concise prompt templates using consistent writing style, effective grounding, contextual role-playing, direct instructions, and iterative feedback.",
     "Enable prompt test mode, test multiple versions with users, and select the best-performing version."
    ],
    "a": [
     1
    ],
    "e": "Clear and concise prompt templates combined with proper grounding, contextual role-playing, explicit instructions, and iterative refinement are key to improving AI-generated summaries. While testing prompt versions is useful, it does not address underlying prompt quality or grounding issues. Likewise, relying on Salesforce Support is not the primary solution for improving prompt design.",
    "src": "Agentforce Specialist Mock Exam 1, Q17"
   },
   {
    "id": "afs-cb-018",
    "s": "prompt",
    "q": "Cosmic Sales uses an Employee Agent to provide account summaries. The default sales summary is too generic, and the team wants one tailored to its sales methodology. What should the Agentforce Specialist recommend?",
    "o": [
     "Update the standard Record Summary action directly.",
     "Create a custom Record Summary prompt template.",
     "Create a custom Knowledge Answer prompt template."
    ],
    "a": [
     1
    ],
    "e": "A custom Record Summary prompt template allows the organization to customize the generated summary, including the tone, emphasis, and business-specific instructions for record summaries. Knowledge Answer templates are intended for answering questions from knowledge sources rather than summarizing Salesforce records. Standard summary actions are not intended to be directly customized.",
    "src": "Agentforce Specialist Mock Exam 1, Q18"
   },
   {
    "id": "afs-cb-019",
    "s": "prompt",
    "q": "Cosmic Support deploys prompt templates that use standard Salesforce foundation models. Leadership wants every generated customer response to sound empathetic and professional without fine-tuning a model. Which prompt engineering technique should be used?",
    "o": [
     "Train the prompt template on a dataset of previous writing styles.",
     "Use a role-based prompt such as \"Act as an empathetic customer support agent.\"",
     "Add multiple-choice picklist questions so the model can test its tone before responding."
    ],
    "a": [
     1
    ],
    "e": "Assigning a role or persona helps establish the desired tone, expertise, and behavior while continuing to use a standard foundation model. Training a model with datasets implies fine-tuning, which is outside the scope of prompt engineering. Adding picklist questions does not consistently establish tone or professional behavior.",
    "src": "Agentforce Specialist Mock Exam 1, Q19"
   },
   {
    "id": "afs-cb-020",
    "s": "data",
    "q": "Cosmic Service Solutions is configuring grounding in Agentforce Builder. The team wants a single agent to use both a public Knowledge library and a warranty document library. Which statement is accurate?",
    "o": [
     "An Agentforce agent can only be associated with a single Data Library. Sources must be combined into one library or separate agents created.",
     "Multiple Data Libraries can be attached to one agent and merged automatically.",
     "Data Libraries are selected per topic, allowing different libraries for different topics."
    ],
    "a": [
     0
    ],
    "e": "Agentforce Builder currently supports one Data Library per agent. If multiple sources are required, they must either be consolidated into a single library or separate agents must be created. Multiple Data Libraries cannot be attached simultaneously, nor are they selected dynamically by topic.",
    "src": "Agentforce Specialist Mock Exam 1, Q20"
   },
   {
    "id": "afs-cb-021",
    "s": "agents",
    "q": "Cosmic Footwear is launching a partner portal on Experience Cloud. The company needs an AI agent that answers product questions from Knowledge and allows signed-in partners to submit new leads. Which type of Agentforce agent should the Agentforce Specialist recommend?",
    "o": [
     "Commerce Agent",
     "Sales Agent",
     "Service Agent"
    ],
    "a": [
     2
    ],
    "e": "A Service Agent is the appropriate choice for customer- or partner-facing service experiences delivered through channels such as Experience Cloud. It can answer Knowledge-based questions and execute configured service actions. A Sales Agent is designed for internal sales productivity scenarios, while a Commerce Agent is intended for commerce-specific buyer experiences rather than a general partner service portal.",
    "src": "Agentforce Specialist Mock Exam 1, Q21"
   },
   {
    "id": "afs-cb-022",
    "s": "data",
    "q": "Cosmic Manuals wants a quick-start Retrieval-Augmented Generation (RAG) solution for PDF service guides. Salesforce should automatically create the indexed content, retriever, and agent action with minimal configuration. Which feature best meets this requirement?",
    "o": [
     "Agentforce Data Library",
     "Ensemble Retriever",
     "Search Index"
    ],
    "a": [
     0
    ],
    "e": "Agentforce Data Library is Salesforce's quick-start capability for grounding agents with trusted file or Knowledge content. It automatically creates the key retrieval assets required for RAG, allowing agents to retrieve approved content with minimal configuration. An Ensemble Retriever combines multiple retrievers but does not create the complete solution. A Search Index is only one component of the retrieval pipeline.",
    "src": "Agentforce Specialist Mock Exam 1, Q22"
   },
   {
    "id": "afs-cb-023",
    "s": "data",
    "q": "Cosmic Mortgage must retain every historical version of its mortgage policy documents because each version is legally binding for customers who signed under it. A Service Agent must answer questions using only the version applicable to the customer's contract. Which recommendation best satisfies this requirement?",
    "o": [
     "Create a separate data stream for every policy version.",
     "Configure a custom retriever with a dynamic filter on policy-version metadata populated from the customer's Contract record before similarity ranking.",
     "Add the policy version as a prepend field so the LLM can choose the correct version after retrieval."
    ],
    "a": [
     1
    ],
    "e": "A custom retriever with a dynamic metadata filter ensures that only documents matching the customer's policy version are considered before semantic ranking occurs. This creates deterministic retrieval boundaries and reduces the risk of returning content from an incorrect policy version. Adding version labels provides useful context but still relies on the LLM to make the final selection after retrieval. Creating separate data streams for every version introduces unnecessary operational complexity.",
    "src": "Agentforce Specialist Mock Exam 1, Q23"
   },
   {
    "id": "afs-cb-024",
    "s": "agents",
    "q": "The Agentforce Specialist at Cosmic Hospitality Group needs to create an AI agent capable of handling guest service issues including room complaints, billing issues, amenities, offering remedies, updating cases, and escalating serious issues to human representatives. Following Salesforce best practices, which type of agent should be configured?",
    "o": [
     "Custom Agent with a Flex Prompt Template",
     "Service Agent with a Flex Prompt Template",
     "Sales Agent with a Flex Prompt Template"
    ],
    "a": [
     1
    ],
    "e": "This scenario centers on customer service, including handling cases, offering remedies, and escalating complex issues. A Service Agent combined with a Flex Prompt Template is specifically designed for these types of workflows. A Sales Agent focuses on sales processes and pipeline activities, while a generic Custom Agent is not optimized for standard service workflows.",
    "src": "Agentforce Specialist Mock Exam 1, Q24"
   },
   {
    "id": "afs-cb-025",
    "s": "data",
    "q": "Cosmic Compliance maintains published product-compliance guidelines in Salesforce Knowledge. Subject matter experts update the articles regularly. A customer-facing Service Agent must answer questions using semantic understanding while ensuring that draft or outdated articles are never surfaced. Which approach should the specialist use?",
    "o": [
     "Create a custom retriever that relies only on a Current document tag in a Data 360 Search Index.",
     "Build a Flow action that queries Salesforce Knowledge records directly for every customer question.",
     "Create an Agentforce Data Library connected to Salesforce Knowledge and restrict it to the current published article set."
    ],
    "a": [
     2
    ],
    "e": "An Agentforce Data Library connected directly to Salesforce Knowledge is the recommended approach for grounding responses in published Knowledge content. It supports semantic retrieval while respecting the Knowledge publishing lifecycle, ensuring only approved content is returned. Using a custom Flow is more manual and does not leverage the standard retrieval-augmented Knowledge pattern. A custom \"Current\" tag strategy is less direct than using Salesforce Knowledge as the governed source.",
    "src": "Agentforce Specialist Mock Exam 1, Q25"
   },
   {
    "id": "afs-cb-026",
    "s": "data",
    "q": "Cosmic Distribution is indexing long partner support guides so an agent can answer inventory and order-support questions. The team wants to understand how the documents are prepared before retrieval.",
    "o": [
     "It sends the full document to the LLM each time a user asks a question.",
     "It uses interchangeable strategies that have no impact on retrieval quality.",
     "It breaks large documents into smaller passages (chunks) for indexing and retrieval."
    ],
    "a": [
     2
    ],
    "e": "Chunking divides large documents into smaller, retrievable passages. This allows the retriever to return only the portions of the document that are most relevant to the user's question, improving both efficiency and answer quality. Sending an entire document to the LLM is inefficient and may exceed token limits. Additionally, chunking strategy does affect retrieval quality because poorly defined chunks can lose context or introduce irrelevant information.",
    "src": "Agentforce Specialist Mock Exam 1, Q26"
   },
   {
    "id": "afs-cb-027",
    "s": "data",
    "q": "Cosmic Service Solutions configured an Agentforce Data Library for Salesforce Knowledge. The company wants the library to index only public Knowledge articles and display clickable citations in agent responses.",
    "o": [
     "Enable Use Public Knowledge Articles Only; citations are not supported.",
     "Use Data Categories to tag public articles; citations display automatically.",
     "Enable Use Public Knowledge Articles and select Show Sources."
    ],
    "a": [
     2
    ],
    "e": "Enabling Use Public Knowledge Articles limits the Data Library to publicly available Knowledge articles, while enabling Show Sources displays citations alongside grounded responses. Simply enabling public articles does not automatically display citations, and Data Categories organize Knowledge but do not replace the required Data Library settings.",
    "src": "Agentforce Specialist Mock Exam 1, Q27"
   },
   {
    "id": "afs-cb-028",
    "s": "agents",
    "q": "Cosmic Service Solutions is deploying an Agentforce Service Agent on the Email channel so incoming support emails can receive AI-generated responses. Which configuration is required to connect the agent to the email channel?",
    "o": [
     "Omni-Channel Flow",
     "Email Configuration",
     "Embedded Service Deployment"
    ],
    "a": [
     1
    ],
    "e": "Email Configuration is the channel-specific configuration required to connect a Service Agent to Salesforce Email. Omni-Channel Flows support routing and escalation but do not establish the email channel itself. Embedded Service Deployment is intended for web and Experience Cloud messaging experiences, not email.",
    "src": "Agentforce Specialist Mock Exam 1, Q28"
   },
   {
    "id": "afs-cb-029",
    "s": "data",
    "q": "Cosmic Logistics needs an agent to ground responses using live structured inventory data that remains in an external system. The company wants real-time accuracy without duplicating the data into Data Cloud. Which Data 360 capability best satisfies this requirement?",
    "o": [
     "Use Zero Copy to access external data without ingestion.",
     "Create a semantic index for the external content.",
     "Configure a Data Stream to import the external records into Data Cloud."
    ],
    "a": [
     0
    ],
    "e": "Zero Copy provides live access to external data without physically copying it into Data Cloud. This allows Agentforce to access current information while eliminating duplicated storage. A semantic index alone does not prevent data duplication, and Data Streams explicitly import data into Data Cloud, which contradicts the stated requirement.",
    "src": "Agentforce Specialist Mock Exam 1, Q29"
   },
   {
    "id": "afs-cb-030",
    "s": "data",
    "q": "Cosmic Engineering built a custom retriever for technical documentation. The team wants every retrieved result to include a Summary field from the search index so prompts receive a concise overview of each document. What should the specialist do?",
    "o": [
     "Edit the retriever configuration to add the Summary field to the returned fields, save a new version, and activate it.",
     "Delete the existing retriever and create a completely new one because returned fields cannot be modified.",
     "Switch to the default retriever because it automatically returns every field from the search index."
    ],
    "a": [
     0
    ],
    "e": "A custom retriever controls which fields are returned during grounding. Updating the retriever configuration, saving a new version, and activating it allows the Summary field to become available to prompts. A complete rebuild of the retriever is unnecessary because retrievers support versioning. Likewise, the default retriever should not be assumed to return every field in the format required by the business.",
    "src": "Agentforce Specialist Mock Exam 1, Q30"
   },
   {
    "id": "afs-cb-031",
    "s": "agents",
    "q": "Cosmic Retail wants a Service Agent to answer customer questions requiring current public information from the web, such as active recall notices and manufacturer advisories. The team has enabled web search and wants the agent to use the appropriate web-search configuration rather than the existing FAQ subagent. Which configuration step is required?",
    "o": [
     "Keep the General FAQ subagent and enable the Answer Questions with Knowledge action for public web content.",
     "Map a web-search retriever to a manually created Data 360 Search Index before activating the agent.",
     "Configure the General Web Search subagent and its Search the Web action."
    ],
    "a": [
     2
    ],
    "e": "The correct configuration is to use the General Web Search subagent together with the Search the Web action. This is specifically designed for retrieving current public web information. The General FAQ subagent is intended for FAQ and Knowledge scenarios, while manually creating a Data 360 Search Index is not required for the standard web-search capability.",
    "src": "Agentforce Specialist Mock Exam 1, Q31"
   },
   {
    "id": "afs-cb-032",
    "s": "agents",
    "q": "Cosmic Services built an Employee Agent action that calls Apex to retrieve entitlement information from an external API. The Apex method currently authenticates by reading the current user's Salesforce Session ID. This works from a custom button but fails when executed by the Employee Agent. What architectural change should the specialist recommend?",
    "o": [
     "Extend the Apex class to every employee profile that uses the agent.",
     "Assign the Service Agent User Permission Set Group to the Employee Agent.",
     "Replace the Session ID authentication approach with a Named Credential."
    ],
    "a": [
     2
    ],
    "e": "A Named Credential is Salesforce's recommended approach for authenticating external callouts. It removes the dependency on a user Session ID, which may not be available or appropriate when an agent executes an action. Granting additional profile access or assigning the Service Agent User permission set does not solve the underlying authentication design issue.",
    "src": "Agentforce Specialist Mock Exam 1, Q32"
   },
   {
    "id": "afs-cb-033",
    "s": "agents",
    "q": "The sales team at Cosmic Electronics uses Agentforce to identify similar opportunities that can help sales representatives learn from previous wins. Which records should be used?",
    "o": [
     "Opportunities created with any status.",
     "Historical opportunities that were Closed Won and are comparable to the current opportunity.",
     "Opportunities opened and closed within 24 hours for the same account."
    ],
    "a": [
     1
    ],
    "e": "Similar-opportunity recommendations should focus on Closed Won opportunities because they provide proven examples of successful sales outcomes. Including all opportunities would mix successful, unsuccessful, and active deals, reducing the usefulness of the recommendations. Limiting opportunities to those opened and closed within 24 hours is unrelated to identifying comparable successful deals.",
    "src": "Agentforce Specialist Mock Exam 1, Q33"
   },
   {
    "id": "afs-cb-034",
    "s": "agents",
    "q": "Cosmic Billing Solutions notices that customers with clear billing-dispute questions are consistently routed to a general troubleshooting subagent. The manager wants a quick fix while preserving the agent's ability to support non-linear conversations. What should the Agentforce Specialist do?",
    "o": [
     "Add forbidden billing keywords to unrelated subagents.",
     "Build a router Flow with Decision elements that manually assign every request.",
     "Review competing subagent instructions for semantic overlap and add deterministic routing filters where appropriate."
    ],
    "a": [
     2
    ],
    "e": "The most effective solution is to remove ambiguity between competing subagents and use deterministic filters where business rules require strict routing. Keyword-based routing is brittle because users phrase requests in many different ways. Using a Flow to manually route every request reduces the conversational flexibility that Agentforce is designed to provide.",
    "src": "Agentforce Specialist Mock Exam 1, Q34"
   },
   {
    "id": "afs-cb-035",
    "s": "agents",
    "q": "A sales representative asks the Agentforce agent: \"Show me all customers in San Francisco.\" Which standard Agentforce action is most appropriate for retrieving matching CRM records?",
    "o": [
     "Identify Key Contacts",
     "Query Records",
     "Identify Records"
    ],
    "a": [
     1
    ],
    "e": "Query Records is the standard action used to retrieve Salesforce records that match user-defined criteria. Identify Records is intended to determine which record the user is referring to when multiple possibilities exist. Identify Key Contacts is designed for contact identification rather than general record retrieval.",
    "src": "Agentforce Specialist Mock Exam 1, Q35"
   },
   {
    "id": "afs-cb-036",
    "s": "agents",
    "q": "Cosmic Credit Union is creating a loan prequalification agent. The agent can ask flexible follow-up questions when applicants omit information, but compliance requires identity verification to complete before the credit-check step and before moving to a specialist subagent. Which statement correctly differentiates the instruction patterns the specialist should use?",
    "o": [
     "Declarative instructions are required whenever a Flow is used for business logic, while procedural instructions are native to Agent Script but cannot access Flows, Apex, or APIs.",
     "Declarative instructions provide conversational flexibility through LLM interpretation, while procedural instructions use the -> prefix with constructs such as run, if, and transitions to control required execution paths.",
     "Declarative instructions can be represented only in Canvas View, while procedural instructions require Script View and cannot be shown in the visual interface."
    ],
    "a": [
     1
    ],
    "e": "Declarative or prompt instructions guide the LLM and support flexible conversation. Procedural logic instructions start with the -> prefix and are used when the agent must follow a reliable path, such as checking conditions, running actions, setting variables, or transitioning to another subagent. Procedural instructions are not prevented from using actions that connect to Flows, Apex, or APIs. Canvas View and Script View do not create mutually exclusive instruction types; they are different ways to work with the same agent definition and behavior.",
    "src": "Agentforce Specialist Mock Exam 1, Q36"
   },
   {
    "id": "afs-cb-037",
    "s": "prompt",
    "q": "Cosmic Retail requires a Flex prompt template that summarizes orders for support agents. Which best practice should an Agentforce Specialist follow when building the prompt template?",
    "o": [
     "Mix context and instructions in a single long paragraph so the LLM can infer which parts are important.",
     "Ask the Large Language Model (LLM) to role-play as a specific persona, such as a support representative, and clearly state that persona's goal in concise, natural language.",
     "Use detailed industry jargon and internal acronyms so the LLM learns Cosmic Retail's terminology as quickly as possible."
    ],
    "a": [
     1
    ],
    "e": "The Agentforce Specialist should ask the LLM to act as a clearly defined character, such as a sales or support representative, and define that character's goal in the prompt. Doing so gives the model rich context and a clear objective while keeping the template concise and easy to understand, which aligns with Salesforce best practices for building prompt templates. Using heavy jargon or combining all context and instructions in one block does not follow these recommendations and can lead to less predictable responses.",
    "src": "Agentforce Specialist Mock Exam 1, Q37"
   },
   {
    "id": "afs-cb-038",
    "s": "agents",
    "q": "Cosmic Loans divided a customer onboarding agent into a Verification Subagent and a Disclosures Subagent. The specialist placed required setup logic for disclosure variables inside the Disclosures Subagent's before_reasoning block. During tests, the agent transitions to Disclosures in the middle of a conversation turn, but the next step occasionally behaves as if the setup values are not ready. What timing consideration should the specialist account for?",
    "o": [
     "The before_reasoning block runs only on the first turn after the overall agent launches.",
     "The before_reasoning block runs once and then makes all variables immutable for the session.",
     "The before_reasoning block runs at the start of the next processing turn after the transition."
    ],
    "a": [
     2
    ],
    "e": "The specialist must account for the Subagent lifecycle. Setup placed in the target Subagent's before_reasoning block is evaluated at the start of that Subagent's next reasoning cycle, so logic needed immediately at the moment of transition should be initialized before the transition or guarded carefully. The block is not limited to the first turn of the entire agent, and it does not make variables immutable. Treating before_reasoning as an immediate global initializer can leave required state unavailable when the handoff occurs mid-flow.",
    "src": "Agentforce Specialist Mock Exam 1, Q38"
   },
   {
    "id": "afs-cb-039",
    "s": "agents",
    "q": "Cosmic Insurance has a Claims Intake Subagent and a Policy Inquiry Subagent. Customers who clearly ask to start a claim are consistently routed to Policy Inquiry, even after the specialist adds guard conditions to some actions. What is the most likely routing problem?",
    "o": [
     "Salesforce Flows are required to route users to the correct Subagent.",
     "Global system instructions must define all Subagent routing in regulated environments.",
     "The Claims Intake and Policy Inquiry Subagents have overlapping descriptions or entry conditions."
    ],
    "a": [
     2
    ],
    "e": "Persistent routing to the wrong Subagent usually points to semantic overlap in the Subagent descriptions, scopes, or entry conditions. The agent needs clear distinctions so claims-related intent is classified into the claims capability rather than a broader policy topic. Flows are not required as the normal mechanism for Subagent selection. Global instructions can influence behavior, but they should not replace clear, non-overlapping Subagent descriptions for routing.",
    "src": "Agentforce Specialist Mock Exam 1, Q39"
   },
   {
    "id": "afs-cb-040",
    "s": "agents",
    "q": "Cosmic Solutions assigned an Agentforce Data Library with Knowledge content to an Agentforce agent. During testing, the agent cannot use the Data Library content for grounded answers. Which permission change should the administrator check first for the Agent User?",
    "o": [
     "Assign the Data Cloud User permission set to the Agent User.",
     "Assign the Prompt Template Manager permission set to the Agent User.",
     "Select the Knowledge User checkbox on the Agent User."
    ],
    "a": [
     0
    ],
    "e": "Agentforce Data Library content is prepared and retrieved through Data 360/Data Cloud assets, so the Agent User must have the required Data Cloud access to retrieve from the Data Library. The Knowledge User checkbox is for authoring or managing Knowledge in Service Cloud and does not by itself grant Data Cloud retrieval access. Prompt Template Manager lets users create and manage Prompt Templates, not grant an Agent User access to a Data Library.",
    "src": "Agentforce Specialist Mock Exam 1, Q40"
   },
   {
    "id": "afs-cb-041",
    "s": "agents",
    "q": "Cosmic Manufacturing is piloting a customer-facing Service Agent for warranty claim status. The agent invokes a Flow that reads a private Warranty Claim custom object. During testing, the Service Agent User can execute the Flow but cannot retrieve the regional claim records the agent is expected to support. Security requires the agent to retrieve only claims within its assigned region.",
    "o": [
     "Change the Warranty Claim organization-wide default to Public Read Only so the Service Agent User can read all claims.",
     "Grant the Service Agent User the required object and field permissions, then provide scoped record access through sharing rules or another least-privilege sharing mechanism.",
     "Configure the Flow to bypass sharing for claim lookups so the agent can retrieve any matching claim."
    ],
    "a": [
     1
    ],
    "e": "The issue is that the Service Agent User can execute the action but does not have access to the required records. The correct solution is to grant the appropriate object, field, and record-level access while maintaining the principle of least privilege. Making all claims public would expose data beyond the required regional scope, and bypassing sharing rules would violate the organization's security requirements.",
    "src": "Agentforce Specialist Mock Exam 1, Q41"
   },
   {
    "id": "afs-cb-042",
    "s": "agents",
    "q": "Cosmic Events wants to understand how an Agentforce agent handles a request such as: \"Move my product demo to next Tuesday.\" The agent contains multiple configured subagents and actions, but not every possible user phrase has been explicitly configured.",
    "o": [
     "The reasoning engine identifies actions only from the action input instructions and ignores subagent configuration.",
     "Each subagent stores a fixed list of accepted utterances, and the agent responds only when there is an exact match.",
     "The reasoning process selects the best matching subagent and action based on the user's intent and the configured agent behavior."
    ],
    "a": [
     2
    ],
    "e": "Agentforce uses its reasoning engine to interpret natural language and determine which configured subagent and action best satisfy the user's request. The platform does not rely on fixed utterance lists, nor does it ignore subagent configuration when determining the appropriate execution path.",
    "src": "Agentforce Specialist Mock Exam 1, Q42"
   },
   {
    "id": "afs-cb-043",
    "s": "agents",
    "q": "Cosmic Healthcare is configuring an appointment scheduling agent. Patients must successfully verify their identity before any scheduling action becomes available, and the solution should use standard Agent Script functionality without custom code.",
    "o": [
     "Create a custom Apex @InvocableMethod to dynamically control scheduling action availability.",
     "Use @utils.setVariables to update a mutable verification-status variable and use available when conditions to control scheduling actions.",
     "Place template expressions inside scheduling action descriptions so the LLM can determine whether verification has occurred."
    ],
    "a": [
     1
    ],
    "e": "A mutable variable can be updated using @utils.setVariables to represent the user's verification status. The available when condition can then deterministically control whether scheduling actions are visible to the reasoning engine. This provides reliable gating without requiring Apex. Template expressions can modify wording but do not reliably prevent an action from being executed.",
    "src": "Agentforce Specialist Mock Exam 1, Q43"
   },
   {
    "id": "afs-cb-044",
    "s": "agents",
    "q": "An Agentforce Specialist at Cosmic Solutions needs to create a custom action for an Agentforce agent. Which target types are supported for Agent Script actions?",
    "o": [
     "Apex, Flow, and Prompt Template",
     "SOQL, Apex Trigger, and Flow",
     "Approval Process, Report, and Dashboard"
    ],
    "a": [
     0
    ],
    "e": "Agent Script actions support executable resources such as Apex, Flow, and Prompt Templates. SOQL and Apex Triggers are not standalone Agent Script target types, and Approval Processes, Reports, and Dashboards are not supported action targets.",
    "src": "Agentforce Specialist Mock Exam 1, Q44"
   },
   {
    "id": "afs-cb-045",
    "s": "agents",
    "q": "Cosmic SaaS is building an onboarding agent. After the Create Account action succeeds, the agent must immediately send a verification email before continuing to profile setup, without waiting for another user interaction.",
    "o": [
     "Add the Send Verification Email step directly after successful account creation in the procedural instructions.",
     "Make the Send Verification Email action available when account_created = true and allow the reasoning engine to select it later.",
     "Move the Send Verification Email action ahead of the Create Account action in the action list."
    ],
    "a": [
     0
    ],
    "e": "Mandatory follow-up activities belong in procedural instructions, ensuring they execute immediately after the account creation step before the workflow continues. Simply making the action available does not guarantee execution, and reordering the action list does not provide deterministic behavior.",
    "src": "Agentforce Specialist Mock Exam 1, Q45"
   },
   {
    "id": "afs-cb-046",
    "s": "agents",
    "q": "Cosmic Resorts uses an Agentforce agent for reservations. The company wants the Apply Special Rate action to execute only for customers whose Loyalty_Tier__c is Premium or Elite. All other customers should receive the Apply Standard Rate action. This rule must be enforced deterministically.",
    "o": [
     "Create a context variable sourced from Loyalty_Tier__c and configure Agent Script conditions or action availability filters so Apply Special Rate is available only for Premium or Elite customers, while Apply Standard Rate is available for all others.",
     "Add a validation rule that prevents saving a booking if an ineligible customer receives the special rate.",
     "Add absolute Subagent instructions such as \"Always apply the special rate for Premium or Elite customers.\""
    ],
    "a": [
     0
    ],
    "e": "Deterministic behavior should be enforced through explicit state management and action eligibility rules rather than relying on natural-language instructions. By storing the customer's loyalty tier in a context variable and applying Agent Script conditions or action filters, only the appropriate pricing action becomes available. Validation rules execute after an action is attempted, while Subagent instructions remain advisory and cannot guarantee compliance.",
    "src": "Agentforce Specialist Mock Exam 1, Q46"
   },
   {
    "id": "afs-cb-047",
    "s": "deploy",
    "q": "Cosmic Resorts built a Service Agent grounded in a Knowledge Data Library containing hundreds of articles about reservations, amenities, and cancellations. The team wants to create an initial test suite quickly without manually writing every test case.",
    "o": [
     "Generate test cases based on the knowledge available to the agent.",
     "Upload manually authored test cases.",
     "Generate test cases only from configured subagents and actions."
    ],
    "a": [
     0
    ],
    "e": "Testing Center can automatically generate test cases from the knowledge available to the agent, providing broad initial coverage for Knowledge-grounded scenarios. Uploading manual test cases remains useful but is more time-consuming, while generating tests only from subagents and actions does not adequately validate Knowledge retrieval.",
    "src": "Agentforce Specialist Mock Exam 1, Q47"
   },
   {
    "id": "afs-cb-048",
    "s": "deploy",
    "q": "An administrator deploys a new Agentforce Service Agent from Sandbox to Production using a Change Set. The deployment includes the agent, topics, and a Flow-based custom action. After deployment: The agent does not appear in the Agentforce panel. Testing fails whenever the Flow action executes. What post-deployment step should the administrator perform?",
    "o": [
     "Activate both the Flow and the Agent in Production before testing.",
     "Activate only the Agent because Flows deploy as active.",
     "Activate only the Flow because Agents deploy as active."
    ],
    "a": [
     0
    ],
    "e": "Following deployment, both the Flow and the Agent must be activated in Production. Flows are typically deployed in an inactive state, and Agentforce agents must also be manually activated before they become available to users. Activating both components ensures the agent appears correctly and can execute Flow-based actions.",
    "src": "Agentforce Specialist Mock Exam 1, Q48"
   },
   {
    "id": "afs-cb-049",
    "s": "deploy",
    "q": "Cosmic Knowledge is testing an agent grounded in a Data Library. The agent retrieves the correct information, but its final response is returned as a raw JSON object instead of a readable conversational answer. Which quality evaluation is most affected?",
    "o": [
     "Coherence",
     "Completeness",
     "Conciseness"
    ],
    "a": [
     0
    ],
    "e": "Coherence measures whether responses are understandable, logically organized, and appropriate for human conversation. Although the correct information is present, presenting it as raw JSON makes the response difficult for end users to consume. Completeness concerns missing information, while Conciseness focuses on unnecessary verbosity.",
    "src": "Agentforce Specialist Mock Exam 1, Q49"
   },
   {
    "id": "afs-cb-050",
    "s": "deploy",
    "q": "Cosmic Warranty is configuring Testing Center for a Service Agent handling product safety incidents. The agent must follow the company's proprietary SAFE response standard: Acknowledge the concern State only known facts Avoid speculation Provide next steps The SAFE framework does not match any standard Testing Center quality metric.",
    "o": [
     "Rely only on the default Instruction Adherence evaluation.",
     "Modify the standard Coherence evaluation to include SAFE criteria.",
     "Create a custom evaluation with an LLM-as-a-Judge prompt describing the SAFE standard and scoring rules."
    ],
    "a": [
     2
    ],
    "e": "A custom LLM-as-a-Judge evaluation is the appropriate approach when organizations have proprietary quality standards. The evaluation prompt can explicitly assess whether the response acknowledges the concern, limits itself to known facts, avoids speculation, and provides appropriate next steps. Standard Coherence and Instruction Adherence evaluations are too general to evaluate organization-specific safety frameworks.",
    "src": "Agentforce Specialist Mock Exam 1, Q50"
   },
   {
    "id": "afs-cb-051",
    "s": "deploy",
    "q": "Cosmic Hotels wants Testing Center to verify that agent responses consistently match its luxury brand voice and service standards—not merely whether the response is generally acceptable.",
    "o": [
     "A custom evaluation using a Large Language Model (LLM) judge",
     "The standard Coherence quality evaluation",
     "The default Response Evaluation metric only"
    ],
    "a": [
     0
    ],
    "e": "A custom LLM-as-a-Judge evaluation allows an organization to define its own quality criteria, such as luxury tone, approved phrasing, empathy, and brand standards. This is the recommended approach whenever evaluation criteria extend beyond Salesforce's standard quality metrics. The standard Coherence evaluation only measures readability and logical flow, while the default Response Evaluation metrics are too generic for organization-specific branding requirements.",
    "src": "Agentforce Specialist Mock Exam 1, Q51"
   },
   {
    "id": "afs-cb-052",
    "s": "deploy",
    "q": "Cosmic Financial wants to validate 300 representative utterances before go-live and automatically verify that each utterance invokes the expected subagent and action. Which Testing Center strategy should the team use?",
    "o": [
     "Use Data Loader to insert utterances as records and assume Testing Center evaluates them automatically.",
     "Manually test each utterance through chat and track results in a spreadsheet.",
     "Download the Testing Center CSV template, populate the expected routing outcomes, upload the file, and execute structured batch tests."
    ],
    "a": [
     2
    ],
    "e": "Testing Center supports structured batch testing by importing a CSV containing expected utterances, routing behavior, and expected outcomes. This provides repeatable, automated validation for large numbers of test cases. Manual testing does not scale effectively, while Data Loader is unrelated to Testing Center's automated validation framework.",
    "src": "Agentforce Specialist Mock Exam 1, Q52"
   },
   {
    "id": "afs-cb-053",
    "s": "gov",
    "q": "Cosmic Resorts reviews Agentforce Observability reports that include intents and session metrics. The operations team asks why these metrics are important.",
    "o": [
     "They help evaluate the agent's overall performance.",
     "They measure only the agent's deflection rate.",
     "They explain every detail of why a single user question could not be answered."
    ],
    "a": [
     0
    ],
    "e": "Intent and session metrics provide a broad understanding of how an agent is being used, including adoption, behavior, and overall effectiveness across many conversations. They are not limited to deflection metrics, nor are they intended to diagnose the detailed root cause of a single failed interaction.",
    "src": "Agentforce Specialist Mock Exam 1, Q53"
   },
   {
    "id": "afs-cb-054",
    "s": "gov",
    "q": "Cosmic Care wants to determine which Agentforce Observability metrics best evaluate the effectiveness of a customer service agent after deployment.",
    "o": [
     "LLM temperature, chunk size, and field-level security errors",
     "Deflection rate, escalation (handoff) rate, and abandoned session rate",
     "Call deflection rate, cost per interaction, and model memory consumption"
    ],
    "a": [
     1
    ],
    "e": "Service-focused observability emphasizes metrics such as deflection rate, escalation/handoff rate, and abandoned session rate because these directly measure whether the agent successfully resolves customer requests and provides a positive customer experience. Metrics like model memory consumption and LLM temperature are not primary operational KPIs for evaluating customer service outcomes.",
    "src": "Agentforce Specialist Mock Exam 1, Q54"
   },
   {
    "id": "afs-cb-055",
    "s": "gov",
    "q": "Cosmic Health wants to review complete customer interactions—from the initial request through final resolution—to understand the agent's behavior, decision path, and response quality within individual conversations. Which Agentforce capability should the specialist recommend?",
    "o": [
     "Agent Analytics",
     "Agent Optimization",
     "Prompt Builder"
    ],
    "a": [
     1
    ],
    "e": "Agent Optimization is designed for reviewing complete agent sessions, allowing administrators to inspect conversation paths, identify quality issues, and discover opportunities to improve agent behavior. Agent Analytics focuses on aggregate adoption and effectiveness metrics, while Prompt Builder is used to create and manage prompt templates rather than analyze production conversations.",
    "src": "Agentforce Specialist Mock Exam 1, Q55"
   },
   {
    "id": "afs-cb-056",
    "s": "gov",
    "q": "Cosmic Retail notices that customers frequently abandon conversations after the agent attempts to answer questions about product returns. Leadership wants to identify this trend quickly using Agentforce reporting.",
    "o": [
     "Agent Analytics dashboards showing conversation outcomes and abandonment metrics",
     "Prompt Builder preview results",
     "Flow debug logs"
    ],
    "a": [
     0
    ],
    "e": "Agent Analytics provides aggregate operational metrics such as abandonment rates, escalation rates, successful resolutions, and overall usage trends. These dashboards help identify where customers disengage and where the agent should be improved. Prompt Builder previews validate prompts during development, while Flow debug logs troubleshoot individual Flow executions rather than overall agent performance.",
    "src": "Agentforce Specialist Mock Exam 1, Q56"
   },
   {
    "id": "afs-cb-057",
    "s": "gov",
    "q": "Following deployment of a Service Agent, Cosmic Insurance wants to continuously improve response quality by reviewing real customer conversations, identifying failure patterns, and making iterative improvements. Which capability best supports this process?",
    "o": [
     "Agent Optimization",
     "Prompt Builder",
     "Data Cloud Data Streams"
    ],
    "a": [
     0
    ],
    "e": "Agent Optimization enables administrators to review production conversations, identify recurring issues, analyze reasoning paths, and improve prompts, instructions, actions, and routing over time. Prompt Builder focuses on authoring prompts, while Data Streams are used for data ingestion and are unrelated to operational optimization.",
    "src": "Agentforce Specialist Mock Exam 1, Q57"
   },
   {
    "id": "afs-cb-058",
    "s": "gov",
    "q": "Cosmic Manufacturing wants to establish an ongoing governance process for its Agentforce deployment to ensure the agent continues to meet business expectations after release. Which practice aligns with Salesforce recommendations?",
    "o": [
     "Treat deployment as the final milestone and make updates only when users report issues.",
     "Continuously monitor analytics, review conversations, test improvements, and iteratively optimize the agent.",
     "Freeze prompts and instructions after production deployment to maintain consistent LLM behavior."
    ],
    "a": [
     1
    ],
    "e": "Agentforce is intended to improve through continuous monitoring and refinement. Organizations should regularly review analytics, inspect conversations, test enhancements, and deploy iterative improvements based on observed behavior. Waiting for user complaints or freezing prompts after deployment does not follow recommended governance practices.",
    "src": "Agentforce Specialist Mock Exam 1, Q58"
   },
   {
    "id": "afs-cb-059",
    "s": "gov",
    "q": "An administrator observes that one subagent handles significantly more requests than expected, while another rarely receives traffic despite being configured correctly. What should be investigated first?",
    "o": [
     "Whether the subagent descriptions, instructions, or routing conditions overlap",
     "Whether Data Cloud indexing has completed",
     "Whether Prompt Builder is using the latest template version"
    ],
    "a": [
     0
    ],
    "e": "Uneven routing often indicates that subagents have overlapping descriptions, scopes, or entry conditions. Reviewing and refining these definitions is the first step in improving routing accuracy. Data Cloud indexing and prompt template versions are not the primary causes of subagent traffic imbalance.",
    "src": "Agentforce Specialist Mock Exam 1, Q59"
   },
   {
    "id": "afs-cb-060",
    "s": "gov",
    "q": "After several weeks in production, Cosmic Enterprises wants to establish a long-term operational model for Agentforce that balances governance, quality, and continuous business value. Which approach represents Salesforce best practice?",
    "o": [
     "Review analytics and conversation data regularly, evaluate quality with Testing Center, refine prompts and instructions, and redeploy improvements as part of an ongoing optimization cycle.",
     "Lock all prompts and actions after deployment to ensure consistent responses.",
     "Measure only conversation volume because it is the primary indicator of agent success."
    ],
    "a": [
     0
    ],
    "e": "Successful Agentforce implementations follow a continuous improvement lifecycle that includes monitoring analytics, reviewing conversations, validating changes through Testing Center, and refining agent behavior over time. This iterative approach ensures the agent continues to meet evolving business and customer needs. Simply locking configurations or measuring conversation volume alone does not provide sufficient governance or quality assurance.",
    "src": "Agentforce Specialist Mock Exam 1, Q60"
   },
   {
    "id": "afs-cb-061",
    "s": "prompt",
    "q": "Cosmic Hardware wants to ensure that Field Generation Prompt Templates produce consistent responses across all records. However, users report intermittent failures because some records exceed the token limit while others complete successfully. What is the most likely cause of this behavior?",
    "o": [
     "The dynamic nature of the prompt template causes the number of tokens to vary for each record.",
     "The prompt template uses deprecated syntax that randomly causes parsing failures.",
     "The Large Language Model's token capacity changes depending on overall system usage."
    ],
    "a": [
     0
    ],
    "e": "Field Generation Prompt Templates are built dynamically using Salesforce record data. As different records contain varying amounts of information, the assembled prompt changes in size from one execution to another. Some records may remain within the supported prompt size, while others exceed the maximum supported template size, resulting in token limit errors. Deprecated syntax would consistently produce parsing or template errors rather than intermittent token-limit failures. Likewise, the token capacity of an LLM is fixed and does not fluctuate based on platform usage or user activity.",
    "src": "Agentforce Specialist Mock Exam 2, Q1"
   },
   {
    "id": "afs-cb-062",
    "s": "deploy",
    "q": "Cosmic Solutions is preparing to deploy an Agentforce Service Agent with custom Subagents and Agent Actions into production. What should the Agentforce Specialist prioritize before go-live?",
    "o": [
     "Validate dependencies, Apex test coverage, permissions, channels, and production configuration before deployment.",
     "Deploy Subagents and Actions separately after users begin testing.",
     "Deploy the agent first and configure everything else directly in production."
    ],
    "a": [
     0
    ],
    "e": "Successful production deployments require more than transferring metadata. Before deployment, administrators should verify: - Metadata dependencies - Apex test requirements - User permissions - Deployment channels - Environment-specific configuration - Production readiness Completing these validations minimizes deployment failures and ensures that the production implementation behaves consistently with the sandbox environment.",
    "src": "Agentforce Specialist Mock Exam 2, Q2"
   },
   {
    "id": "afs-cb-063",
    "s": "deploy",
    "q": "An Agentforce Specialist is deploying a custom Agent Action that depends on Apex classes. What must be considered for a successful deployment?",
    "o": [
     "Include all metadata dependencies and ensure Apex tests pass with the required 75% organization-wide code coverage.",
     "Unit tests must pass, but Apex code coverage is unnecessary.",
     "High code coverage alone guarantees successful deployment."
    ],
    "a": [
     0
    ],
    "e": "Agentforce deployments that include Apex are subject to Salesforce deployment requirements. Administrators must: Deploy all required metadata dependencies. Pass Apex tests. Meet Salesforce's required 75% organization-wide Apex code coverage. High code coverage alone is insufficient unless the associated tests also validate expected business behavior.",
    "src": "Agentforce Specialist Mock Exam 2, Q3"
   },
   {
    "id": "afs-cb-064",
    "s": "prompt",
    "q": "Cosmic Parts wants a Prompt Template that extracts only: Product model number Requested quantity from customer emails before drafting a response. The output must remain highly consistent. Which prompt engineering practice should be used?",
    "o": [
     "Provide clear instructions together with few-shot examples showing the desired extraction format.",
     "Increase temperature so responses become more varied.",
     "Include open-ended questions encouraging elaboration."
    ],
    "a": [
     0
    ],
    "e": "Structured extraction tasks benefit from few-shot prompting, where sample input/output pairs demonstrate exactly what information should be extracted and how it should be formatted. Clear instructions combined with examples produce significantly more consistent results than open-ended prompts or higher creativity settings. Increasing temperature encourages variability, which is undesirable for deterministic extraction tasks.",
    "src": "Agentforce Specialist Mock Exam 2, Q4"
   },
   {
    "id": "afs-cb-065",
    "s": "data",
    "q": "Cosmic Manufacturing stores equipment bulletins as PDF and HTML files. Operations wants a clicks-only implementation so an Agentforce agent can retrieve this content without custom development. What should the Agentforce Specialist recommend?",
    "o": [
     "Create an Agentforce Data Library using uploaded files so Data 360 automatically builds the Search Index and Retriever.",
     "Build a custom ingestion pipeline and manually configure the Search Index.",
     "Add document links directly into Subagent instructions."
    ],
    "a": [
     0
    ],
    "e": "A File Upload Agentforce Data Library provides a low-code implementation for Retrieval-Augmented Generation. Salesforce automatically performs: - Content ingestion - Chunking - Indexing - Retriever creation allowing Prompt Templates and Agentforce agents to immediately use the uploaded documents without custom pipelines.",
    "src": "Agentforce Specialist Mock Exam 2, Q5"
   },
   {
    "id": "afs-cb-066",
    "s": "multi",
    "q": "Which statement best describes the primary advantage of the Agent-to-Agent (A2A) protocol?",
    "o": [
     "It automatically trusts every third-party AI agent.",
     "It provides a vendor-neutral standard that allows agents on different platforms to discover, authenticate, and communicate.",
     "It provides a runtime platform for hosting AI agents."
    ],
    "a": [
     1
    ],
    "e": "The Agent-to-Agent (A2A) protocol enables heterogeneous AI agents to collaborate across vendors and platforms by standardizing discovery, authentication, capability exchange, and communication. A2A does not eliminate governance or security requirements, nor does it function as an AI hosting platform.",
    "src": "Agentforce Specialist Mock Exam 2, Q6"
   },
   {
    "id": "afs-cb-067",
    "s": "prompt",
    "q": "An Agentforce Specialist is configuring Prompt Builder access. Which statement correctly describes Prompt Builder permissions?",
    "o": [
     "Standard Salesforce users can create Prompt Templates without additional permissions.",
     "Users who create and manage Prompt Templates require the Prompt Template Manager permission.",
     "Users executing Prompt Templates require Prompt Template Manager instead of Prompt Template User."
    ],
    "a": [
     1
    ],
    "e": "The Prompt Template Manager permission set provides the ability to create, edit, manage, and publish Prompt Templates. Users who simply execute Prompt Templates require Prompt Template User, while standard Salesforce profiles alone do not grant Prompt Builder administration capabilities.",
    "src": "Agentforce Specialist Mock Exam 2, Q7"
   },
   {
    "id": "afs-cb-068",
    "s": "multi",
    "q": "Cosmic Investments wants an Agentforce agent to dynamically discover enterprise APIs, inspect authentication requirements, and invoke the appropriate service without hard-coded endpoints. Which capability should be used?",
    "o": [
     "Model Context Protocol (MCP)",
     "MuleSoft Connector",
     "Agent-to-Agent (A2A)"
    ],
    "a": [
     0
    ],
    "e": "Model Context Protocol (MCP) provides a standardized mechanism that allows AI applications to discover, inspect, and invoke external tools and services dynamically at runtime. Unlike MuleSoft integrations or A2A communication, MCP focuses specifically on connecting AI applications to external tools, APIs, and contextual resources.",
    "src": "Agentforce Specialist Mock Exam 2, Q8"
   },
   {
    "id": "afs-cb-069",
    "s": "prompt",
    "q": "Cosmic Resorts needs a Flex Prompt Template that summarizes case histories using exactly three headings: Issue Steps Taken Next Action What should the specialist recommend?",
    "o": [
     "Explicitly define the required headings within the prompt instructions.",
     "Use a Prompt Template-triggered Flow solely to reformat responses.",
     "Ask the model to use Chain-of-Thought reasoning."
    ],
    "a": [
     0
    ],
    "e": "Clearly specifying the required output structure—including the exact section headings—is the most reliable way to produce consistent formatting. Chain-of-Thought reasoning focuses on reasoning quality rather than output formatting, while using a Flow solely for formatting introduces unnecessary complexity.",
    "src": "Agentforce Specialist Mock Exam 2, Q9"
   },
   {
    "id": "afs-cb-070",
    "s": "data",
    "q": "Cosmic Electronics updates release notes and FAQs every day. An Agentforce agent retrieves answers from a Data 360 Search Index built from those files. What should the team do to ensure retrieval remains current?",
    "o": [
     "Keep the existing embeddings and instruct the prompt to prefer newer content.",
     "Rebuild or refresh the Search Index on a regular schedule.",
     "Increase Max Token and Overlap Token settings."
    ],
    "a": [
     1
    ],
    "e": "Whenever source documents change, the Search Index must be refreshed or rebuilt so that updated content is: - Reprocessed - Re-chunked - Re-indexed - Made available for retrieval Prompt instructions cannot retrieve information that has not been indexed, and token settings affect chunk construction rather than index freshness.",
    "src": "Agentforce Specialist Mock Exam 2, Q10"
   },
   {
    "id": "afs-cb-071",
    "s": "prompt",
    "q": "An Agentforce Specialist at Cosmic Electronics created a custom Prompt Template to summarize Opportunities. Sales representatives report that the generated summaries often omit important opportunity details or contain inconsistent information. What is the most likely cause of the poor performance?",
    "o": [
     "The grounding data used by the Prompt Template is incomplete or unreliable.",
     "The Prompt Template does not contain enough instructions.",
     "The Large Language Model has not been trained on enough Opportunity data."
    ],
    "a": [
     0
    ],
    "e": "The quality of AI-generated responses depends heavily on the grounding data supplied to the Prompt Template. If important Opportunity fields, related records, or other contextual information are missing or inaccurate, the LLM lacks the necessary context to generate reliable summaries. Although prompt instructions influence formatting and style, they cannot compensate for missing or poor-quality grounding data. Likewise, LLMs do not require Opportunity-specific training because they generate responses using the supplied prompt and context.",
    "src": "Agentforce Specialist Mock Exam 2, Q11"
   },
   {
    "id": "afs-cb-072",
    "s": "agents",
    "q": "A sales representative at Cosmic Software Solutions asks Agentforce: \"How did we win deals similar to this opportunity in the past?\" Which Agentforce capability should be used to answer this request?",
    "o": [
     "A standard Agent Action for finding similar opportunities.",
     "A custom Prompt Template that replaces opportunity analysis.",
     "A custom Flow Action built specifically for this use case."
    ],
    "a": [
     0
    ],
    "e": "Agentforce includes standard sales productivity actions capable of identifying and analyzing similar opportunities. When the user's request matches this built-in capability, Agentforce can invoke the standard action without requiring custom development. Custom Flows and Prompt Templates remain valuable for specialized business logic, but they are unnecessary when an appropriate standard Agent Action already exists.",
    "src": "Agentforce Specialist Mock Exam 2, Q12"
   },
   {
    "id": "afs-cb-073",
    "s": "multi",
    "q": "Cosmic Retail is building an Agentforce shopping concierge. The agent must call a partner's external recommendation service through APIs and receive structured JSON responses. Which capability should be used to discover and invoke the external service?",
    "o": [
     "Agent-to-Agent (A2A) Protocol",
     "Model Context Protocol (MCP)",
     "Agent API"
    ],
    "a": [
     1
    ],
    "e": "Model Context Protocol (MCP) enables AI applications to discover, inspect, and invoke external APIs, tools, and services dynamically at runtime. It provides a standardized mechanism for integrating external systems into Agentforce without relying on hard-coded endpoints. The A2A Protocol is intended for communication between autonomous agents, while Agent API allows external applications to invoke an Agentforce agent rather than enabling an agent to consume external services.",
    "src": "Agentforce Specialist Mock Exam 2, Q13"
   },
   {
    "id": "afs-cb-074",
    "s": "prompt",
    "q": "Cosmic Electronics wants reusable prompts so its sales and service teams no longer need to manually write prompts for every interaction. Which Salesforce capability should the Agentforce Specialist recommend?",
    "o": [
     "Agentforce",
     "Prompt Builder",
     "Einstein Next Best Action"
    ],
    "a": [
     1
    ],
    "e": "Prompt Builder allows administrators to create reusable Prompt Templates that standardize interactions with Large Language Models. Templates improve consistency, reduce manual effort, and can be reused across Salesforce applications and workflows. Agentforce delivers AI-powered assistance during user interactions but does not provide reusable Prompt Template management. Einstein Next Best Action recommends business actions rather than generating reusable prompts.",
    "src": "Agentforce Specialist Mock Exam 2, Q14"
   },
   {
    "id": "afs-cb-075",
    "s": "agents",
    "q": "Cosmic Furniture wants Salesforce users to spend less time performing repetitive manual work. How can Agentforce help?",
    "o": [
     "It streamlines workflows and automates configured repetitive tasks through Agent Actions.",
     "It automatically cleanses all Salesforce data without configuration.",
     "It performs every business task without user interaction, permissions, or business rules."
    ],
    "a": [
     0
    ],
    "e": "Agentforce improves productivity by automating repetitive business processes through configured Agent Actions, Topics, Flows, and Prompt Templates. It does not automatically cleanse Salesforce data, nor does it bypass security, permissions, or established business processes.",
    "src": "Agentforce Specialist Mock Exam 2, Q15"
   },
   {
    "id": "afs-cb-076",
    "s": "gov",
    "q": "Cosmic Travel notices that customer abandonment has increased for its booking agent. Leadership wants to determine whether a specific Subagent or Agent Action is responsible. Which Agent Analytics capability should be used?",
    "o": [
     "Performance Insights with breakdowns by Subagents, Intents, and Actions.",
     "Digital Wallet threshold alerts.",
     "Overall usage totals without segmentation."
    ],
    "a": [
     0
    ],
    "e": "Performance Insights provides detailed analytics segmented by: - Subagents - Intents - Actions These breakdowns help administrators identify exactly where abandonment or other performance issues occur, enabling targeted optimization. Digital Wallet measures AI credit usage rather than conversational performance, while overall usage totals do not isolate specific problem areas.",
    "src": "Agentforce Specialist Mock Exam 2, Q16"
   },
   {
    "id": "afs-cb-077",
    "s": "prompt",
    "q": "Cosmic Travel Services notices that its Service Agent occasionally generates fictional Knowledge article URLs. The implementation uses a Flex Prompt Template together with a Knowledge Retriever. Which troubleshooting step should be performed first?",
    "o": [
     "Review the Topic name and Topic description.",
     "Inspect the Prompt Template, resolved prompt, instructions, and retrieved Knowledge chunks in Prompt Builder.",
     "Strengthen the Topic instructions by emphasizing \"ALWAYS use real links.\""
    ],
    "a": [
     1
    ],
    "e": "The first troubleshooting step should be to examine the resolved prompt, Prompt Template instructions, and retrieved grounding data to determine whether the hallucinated URLs originated from: - Poor prompt instructions - Missing grounding information - Noisy retrieval results Reviewing the resolved prompt provides significantly more insight than simply modifying Topic instructions.",
    "src": "Agentforce Specialist Mock Exam 2, Q17"
   },
   {
    "id": "afs-cb-078",
    "s": "agents",
    "q": "Cosmic Software Solutions deployed a Service Agent on an Experience Cloud site. Although the Knowledge Action is assigned, the agent cannot answer using Salesforce Knowledge. Which permission should be granted to the Agent User?",
    "o": [
     "Agentforce Service Agent User",
     "Allow View Knowledge",
     "Manage Knowledge"
    ],
    "a": [
     1
    ],
    "e": "The Agent User must have Allow View Knowledge so it can read published Knowledge Articles during agent execution. Manage Knowledge grants authoring and administrative capabilities that are unnecessary for simply retrieving Knowledge Articles.",
    "src": "Agentforce Specialist Mock Exam 2, Q18"
   },
   {
    "id": "afs-cb-079",
    "s": "prompt",
    "q": "Cosmic Retail wants to ground Prompt Templates using Data 360 loyalty information while remaining entirely within supported Prompt Builder capabilities. Which grounding approach should be used?",
    "o": [
     "Use Data 360 DMO or Related List grounding together with Prompt-Triggered Flows where necessary.",
     "Query any Data Model Object directly through free-text prompts.",
     "Import Data 360 information through external APIs during execution."
    ],
    "a": [
     0
    ],
    "e": "Prompt Builder supports native grounding using: - Data 360 Data Model Objects (DMOs) - Related List grounding - Prompt-Triggered Flows Prompt-Triggered Flows are especially valuable when filtering, transforming, or calculating Data 360 information before returning it to the Prompt Template.",
    "src": "Agentforce Specialist Mock Exam 2, Q19"
   },
   {
    "id": "afs-cb-080",
    "s": "gov",
    "q": "Cosmic Support has operated a Service Agent in production for one month. Leadership wants a high-level view of: Deflection Escalation Abandonment Success Task Resolution Where should the Agentforce Specialist begin the analysis?",
    "o": [
     "Digital Wallet",
     "Effectiveness metrics in Agent Analytics",
     "Testing Center pass rates"
    ],
    "a": [
     1
    ],
    "e": "Agent Analytics provides production performance dashboards that include Effectiveness metrics such as: - Deflection - Escalation - Abandonment - Engagement - Success - Task Resolution Testing Center evaluates controlled test scenarios rather than live production performance, while Digital Wallet measures AI credit consumption instead of service outcomes.",
    "src": "Agentforce Specialist Mock Exam 2, Q20"
   },
   {
    "id": "afs-cb-081",
    "s": "prompt",
    "q": "Cosmic Electronics wants Prompt Builder to dynamically add fresh Data 360 information from unified data objects whenever a prompt is executed. Which Flow type should the Agentforce Specialist use?",
    "o": [
     "Template-Triggered Prompt Flow",
     "Data Cloud-Triggered Flow",
     "Record-Triggered Flow"
    ],
    "a": [
     0
    ],
    "e": "A Template-Triggered Prompt Flow executes as part of Prompt Template generation. It can retrieve, transform, and inject dynamic grounding data immediately before the prompt is sent to the Large Language Model (LLM). Neither Data Cloud-Triggered Flows nor Record-Triggered Flows execute within the runtime of a Prompt Template, making them unsuitable for dynamic prompt grounding.",
    "src": "Agentforce Specialist Mock Exam 2, Q21"
   },
   {
    "id": "afs-cb-082",
    "s": "prompt",
    "q": "An Agentforce Specialist needs to create custom Prompt Templates but cannot access Prompt Builder in Setup. Which missing permission is the most likely cause?",
    "o": [
     "Data Cloud User",
     "Prompt Template User",
     "Prompt Template Manager"
    ],
    "a": [
     2
    ],
    "e": "The Prompt Template Manager permission set grants access to create, edit, and manage Prompt Templates within Prompt Builder. Prompt Template User allows users to execute templates but not administer them, while Data Cloud User enables Data 360 functionality rather than Prompt Builder administration.",
    "src": "Agentforce Specialist Mock Exam 2, Q22"
   },
   {
    "id": "afs-cb-083",
    "s": "prompt",
    "q": "Cosmic Financial Solutions created a Field Generation Prompt Template for a custom Market Insights field on the Account object. One salesperson cannot see the AI-enabled field icon, even though the field appears on the Lightning page. What is the most likely cause?",
    "o": [
     "The user does not have the Prompt Template User permission set.",
     "The user requires the Prompt Template Manager permission set.",
     "The Prompt Template must be shared through a report folder."
    ],
    "a": [
     0
    ],
    "e": "Users who execute Field Generation Prompt Templates require the Prompt Template User permission. Without this permission, they cannot invoke AI-generated field content, even if the field itself is visible on the record page. Prompt Template Manager is intended for administrators and template authors rather than end users, and report-folder sharing has no impact on Prompt Builder access.",
    "src": "Agentforce Specialist Mock Exam 2, Q23"
   },
   {
    "id": "afs-cb-084",
    "s": "data",
    "q": "Cosmic Electronics plans to use Data 360 Retrievers to ground Prompt Templates. How does a Retriever augment a Prompt Template?",
    "o": [
     "It retrieves information directly from any external database.",
     "It returns relevant indexed content from a Data 360 Search Index to ground the prompt.",
     "It creates Salesforce objects used by the Prompt Template."
    ],
    "a": [
     1
    ],
    "e": "A Retriever searches a Data 360 Search Index and returns the most relevant indexed passages to ground AI responses. These retrieved chunks provide trusted business context before the prompt is sent to the LLM. Retrievers do not query arbitrary external databases directly and are not responsible for creating Salesforce objects.",
    "src": "Agentforce Specialist Mock Exam 2, Q24"
   },
   {
    "id": "afs-cb-085",
    "s": "prompt",
    "q": "Cosmic Electronics wants to ground a custom Prompt Template using information already displayed on the current Salesforce record page. Which grounding technique should the Agentforce Specialist use?",
    "o": [
     "Retrieval-Augmented Generation (RAG)",
     "Apex Merge Field",
     "Record Snapshot Merge Field"
    ],
    "a": [
     2
    ],
    "e": "A Record Snapshot Merge Field allows a Prompt Template to use the current record's visible Salesforce data as grounding. This provides an efficient, low-code way to include contextual information already available to the running user. RAG is intended for retrieving unstructured content such as Knowledge Articles or indexed documents, while Apex Merge Fields are used when programmatic logic or external integrations are required.",
    "src": "Agentforce Specialist Mock Exam 2, Q25"
   },
   {
    "id": "afs-cb-086",
    "s": "data",
    "q": "Cosmic Insurance wants its Service Agent to answer claims-processing questions using the latest approved insurance policies and Salesforce Knowledge. What should the Agentforce Specialist implement?",
    "o": [
     "Maintain predefined responses inside Agent Builder.",
     "Allow the agent to reference previous customer conversations.",
     "Configure an Agentforce Data Library that indexes current policy and Knowledge content."
    ],
    "a": [
     2
    ],
    "e": "An Agentforce Data Library provides Retrieval-Augmented Generation by indexing approved organizational knowledge, including policy documentation and Salesforce Knowledge Articles. As source content changes, retrieval automatically reflects those updates without requiring manual reconfiguration. Static responses and historical conversations cannot reliably provide current policy guidance.",
    "src": "Agentforce Specialist Mock Exam 2, Q26"
   },
   {
    "id": "afs-cb-087",
    "s": "data",
    "q": "Cosmic Support is configuring a Knowledge-based Agentforce Data Library. The agent should retrieve only articles belonging to selected product categories. What does enabling \"Filter by Knowledge Data Categories\" accomplish?",
    "o": [
     "Organizes indexed articles into visual category sections.",
     "Applies custom metadata to improve retrieval.",
     "Limits indexing to Knowledge Articles assigned to the selected data categories."
    ],
    "a": [
     2
    ],
    "e": "Filtering by Knowledge Data Categories determines which Knowledge Articles are indexed and therefore eligible for retrieval. This improves retrieval precision by excluding unrelated product documentation before retrieval occurs. The feature does not modify metadata or create user interface groupings.",
    "src": "Agentforce Specialist Mock Exam 2, Q27"
   },
   {
    "id": "afs-cb-088",
    "s": "data",
    "q": "Cosmic Legal stores lengthy legal agreements where definitions often appear several paragraphs away from the clause heading. Retrieval returns only the clause itself without the surrounding context. Which adjustment should be considered first?",
    "o": [
     "Reduce the chunk size.",
     "Increase the chunk size so related legal context remains together.",
     "Switch to keyword-based chunking."
    ],
    "a": [
     1
    ],
    "e": "Increasing the chunk size helps preserve related clauses, definitions, and exceptions within a single indexed passage. This allows retrieval to return more complete legal context rather than isolated fragments. Reducing chunk size risks separating important information, while keyword matching alone cannot preserve document structure.",
    "src": "Agentforce Specialist Mock Exam 2, Q28"
   },
   {
    "id": "afs-cb-089",
    "s": "data",
    "q": "Cosmic Electronics has indexed warranty PDFs and HTML documentation. Results should be limited to a specific Product_Line, and newer documents should appear first. Which configuration should be implemented?",
    "o": [
     "Use the default Retriever because freshness is handled automatically.",
     "Create an Individual Retriever with a Product_Line filter and enable RECENCY ranking.",
     "Create an Ensemble Retriever to improve document freshness."
    ],
    "a": [
     1
    ],
    "e": "An Individual Retriever allows administrators to apply business-specific filters before retrieval occurs. Combining a Product_Line filter with the RECENCY ranking factor ensures that only relevant documents are searched and that newer documents are prioritized in retrieval results. Neither the default Retriever nor an Ensemble Retriever automatically provides this combination of filtering and freshness ranking.",
    "src": "Agentforce Specialist Mock Exam 2, Q29"
   },
   {
    "id": "afs-cb-090",
    "s": "data",
    "q": "Cosmic Financial Services created a Data 360 Search Index to support grounded Prompt Templates and Agentforce agents. Which artifact is automatically created when the Search Index is generated?",
    "o": [
     "A Default Retriever associated with the Search Index.",
     "A Custom Retriever configured with business filters.",
     "A Dynamic Retriever that automatically selects runtime filters."
    ],
    "a": [
     0
    ],
    "e": "Whenever a Search Index is created, Salesforce automatically provisions a Default Retriever linked to that index. This enables Prompt Templates and Agentforce agents to begin retrieving indexed content immediately. Custom Retrievers and Dynamic Retrievers are created separately when organizations require advanced filtering, runtime parameters, or specialized retrieval behavior.",
    "src": "Agentforce Specialist Mock Exam 2, Q30"
   },
   {
    "id": "afs-cb-091",
    "s": "data",
    "q": "Cosmic Electronics stores warranty records in Data Cloud, including the fields WarrantyStatus and AccountActive. The Service Agent should retrieve warranty information only for active accounts with active warranties. Which retrieval approach should the Agentforce Specialist recommend?",
    "o": [
     "Use Vector Search and allow the agent to discard ineligible records after retrieval.",
     "Add Subagent instructions telling the agent to respond only when both fields indicate active status.",
     "Configure a Hybrid Search Index together with a Custom Retriever that filters on WarrantyStatus = Active and AccountActive = True."
    ],
    "a": [
     2
    ],
    "e": "The most reliable approach is to enforce business rules during retrieval, not after retrieval. A Custom Retriever can apply field-based filters before semantic ranking occurs, ensuring that only eligible warranty records are considered for grounding. Relying on prompt instructions or expecting the LLM to ignore ineligible records introduces unnecessary risk because the incorrect data has already been retrieved.",
    "src": "Agentforce Specialist Mock Exam 2, Q31"
   },
   {
    "id": "afs-cb-092",
    "s": "data",
    "q": "Cosmic Research has indexed meeting transcripts in a Data 360 Search Index. A Flex Prompt Template needs to search these indexed transcripts and include the most relevant passages in the generated prompt. How should the Prompt Template connect to this indexed data?",
    "o": [
     "Reference the Data Model Object directly.",
     "Reference the Data Lake Object directly.",
     "Reference a Retriever from the Flex Prompt Template."
    ],
    "a": [
     2
    ],
    "e": "A Retriever is responsible for searching indexed content and returning the most relevant passages for grounding. Flex Prompt Templates interact with Retrievers rather than directly querying Data Lake Objects or Data Model Objects. This architecture separates retrieval from prompt generation while improving scalability and maintainability.",
    "src": "Agentforce Specialist Mock Exam 2, Q32"
   },
   {
    "id": "afs-cb-093",
    "s": "data",
    "q": "Cosmic Insurance stores standardized clause identifiers such as CL-7.3.12. Auditors retrieve clauses using these exact identifiers together with filters such as jurisdiction and status. Which search type should be implemented?",
    "o": [
     "Keyword Search",
     "Hybrid Search",
     "Vector Search"
    ],
    "a": [
     0
    ],
    "e": "Keyword Search is optimized for precise lexical matching and is ideal when users search using exact identifiers such as clause numbers, SKUs, or policy IDs. Vector and Hybrid Search are designed primarily for semantic similarity rather than deterministic identifier retrieval.",
    "src": "Agentforce Specialist Mock Exam 2, Q33"
   },
   {
    "id": "afs-cb-094",
    "s": "data",
    "q": "Cosmic Policies is preparing a file-based Agentforce Data Library and wants uploaded PDF policies to be evaluated using Intelligent Context during initial configuration. How should the Agentforce Specialist proceed?",
    "o": [
     "Enable Intelligent Context manually before uploading documents.",
     "Upload up to five PDF files that are 10 MB or less.",
     "Upload up to five PDF files that are 100 MB or less."
    ],
    "a": [
     1
    ],
    "e": "During the Intelligent Context evaluation phase, Salesforce recommends uploading a small collection of qualifying PDF files that meet the documented size requirements. The platform analyzes these documents to recommend or apply appropriate indexing strategies before processing larger document collections. Uploading significantly larger files or manually enabling Intelligent Context is not the supported workflow.",
    "src": "Agentforce Specialist Mock Exam 2, Q34"
   },
   {
    "id": "afs-cb-095",
    "s": "agents",
    "q": "Cosmic Electronics implemented a custom Agent Action that invokes an existing Flow. During Conversation Preview, the agent produces unexpected results. What should the Agentforce Specialist review first?",
    "o": [
     "Open a Dynamic Panel and verify only the selected Action name.",
     "Review the user utterance together with the session event logs inside Agentforce Builder.",
     "Enable automatic Flow debugging mode."
    ],
    "a": [
     1
    ],
    "e": "The session event logs reveal how the agent interpreted the user's request, which Subagent or Agent Action was selected, and what occurred during execution. Reviewing these logs together with the original user utterance provides the most effective starting point for troubleshooting unexpected behavior. Simply checking the selected Action or expecting automatic Flow debugging provides far less diagnostic information.",
    "src": "Agentforce Specialist Mock Exam 2, Q35"
   },
   {
    "id": "afs-cb-096",
    "s": "agents",
    "q": "Cosmic Financial wants sales representatives to receive AI-generated guidance for closing opportunities. Which standard Agentforce capability should be used?",
    "o": [
     "Create Close Plan",
     "Create Sales Plan in Prompt Builder",
     "Create Einstein Sales Plan in Flow Builder"
    ],
    "a": [
     0
    ],
    "e": "Create Close Plan is the standard Agentforce sales productivity capability designed to generate strategic recommendations for advancing and closing opportunities. Prompt Builder creates reusable Prompt Templates rather than providing this standard sales planning functionality, while Flow Builder does not include a standard Create Einstein Sales Plan action.",
    "src": "Agentforce Specialist Mock Exam 2, Q36"
   },
   {
    "id": "afs-cb-097",
    "s": "agents",
    "q": "Cosmic Software Solutions is considering implementing the Agentforce SDR (Sales Development Representative)agent. Which requirement should the company understand before assigning records to the SDR agent?",
    "o": [
     "SDR emails may be rescheduled but cannot be canceled.",
     "Prospects must always be assigned manually.",
     "The Owner field must be populated before assigning the record."
    ],
    "a": [
     2
    ],
    "e": "Agentforce SDR supports Leads, Contacts, and Person Accounts. Before assigning a record to the SDR agent, the associated Owner field must already contain a valid owner. For Contacts, the related Account owner must also be populated. Prospects may be assigned manually or automatically, and SDR emails can be edited, rescheduled, or canceled.",
    "src": "Agentforce Specialist Mock Exam 2, Q37"
   },
   {
    "id": "afs-cb-098",
    "s": "agents",
    "q": "Cosmic Field Services created one Appointment Subagent containing Actions to: Schedule appointments Cancel appointments Check technician availability The correct Subagent is consistently selected, but the wrong Action is occasionally executed. Which Action configuration most influences the reasoning engine's decision?",
    "o": [
     "The order of Actions within the Subagent.",
     "Clear Action names together with well-defined Action instructions.",
     "Numeric priority values assigned to each Action."
    ],
    "a": [
     1
    ],
    "e": "The Agentforce reasoning engine relies primarily on each Action's name and instructions to determine which Action best matches the user's request. Clear, distinct descriptions reduce ambiguity and improve Action selection accuracy. Display order and priority values do not replace meaningful Action definitions.",
    "src": "Agentforce Specialist Mock Exam 2, Q38"
   },
   {
    "id": "afs-cb-099",
    "s": "agents",
    "q": "Cosmic Utilities wants its Service Agent to retrieve the customer's service tier and current outages before generating an AI response. The first procedural instruction inside reasoning.instructions performs these lookups. What is true about this design?",
    "o": [
     "Guaranteed Actions can only execute from the configuration block.",
     "Only the before_reasoning block guarantees Actions execute before the LLM.",
     "The first instruction inside reasoning.instructions executes before the assembled prompt is sent to the LLM."
    ],
    "a": [
     2
    ],
    "e": "Procedural logic placed at the beginning of reasoning.instructions executes before the prompt is assembled and sent to the Large Language Model. This allows deterministic retrieval of business information—such as service tier or outage status—before the LLM generates its response. This design ensures the model receives accurate contextual information without requiring post-generation corrections.",
    "src": "Agentforce Specialist Mock Exam 2, Q39"
   },
   {
    "id": "afs-cb-100",
    "s": "agents",
    "q": "Cosmic Electronics wants support representatives to retrieve shipment status using natural language. An existing auto-launched Flow already retrieves shipment information from a third-party shipping system. How should the Agentforce Specialist implement this capability?",
    "o": [
     "Create a Flex Prompt Template.",
     "Configure a standard Integration Process Action.",
     "Create a Custom Agent Action that invokes the existing Flow."
    ],
    "a": [
     2
    ],
    "e": "The recommended solution is to create a Custom Agent Action that launches the existing auto-launched Flow. This allows Agentforce to understand natural-language requests while reusing the organization's existing integration logic with the external shipping platform. A Flex Prompt Template alone does not integrate with third-party systems, and there is no standard Integration Process Action for this use case.",
    "src": "Agentforce Specialist Mock Exam 2, Q40"
   },
   {
    "id": "afs-cb-101",
    "s": "agents",
    "q": "Cosmic Bank restricts its Card Unlock action with the condition: available when @variables.isVerified == true During testing, the agent verifies the customer and updates isVerified to true within the same conversation turn. However, the Card Unlock action does not become available until the customer's next message. What should the Agentforce Specialist understand about action availability?",
    "o": [
     "The reasoning engine can ignore the available when condition if the customer's intent is clear.",
     "available when conditions are continuously re-evaluated after every variable update during the same reasoning cycle.",
     "available when determines action visibility for the current reasoning cycle, so an action hidden at the beginning of the cycle becomes available only during a later reasoning cycle."
    ],
    "a": [
     2
    ],
    "e": "The available when expression is evaluated at the beginning of a reasoning cycle. If an action is unavailable when the reasoning cycle starts, updating a variable later in that same cycle does not immediately expose the action. Instead, the updated variable value becomes effective during the next reasoning cycle, ensuring deterministic behavior and preventing actions from unexpectedly becoming available mid-cycle. The reasoning engine cannot bypass availability conditions, and conditions are not continuously re-evaluated during a single reasoning cycle.",
    "src": "Agentforce Specialist Mock Exam 2, Q41"
   },
   {
    "id": "afs-cb-102",
    "s": "agents",
    "q": "Cosmic Service Solutions operates multiple Salesforce organizations, each containing its own Agentforce Service Agent. A verification agent must securely pass a verified ContactId to a downstream agent responsible for account updates. The identifier must remain immutable and unavailable for modification by the LLM. Which implementation should the Agentforce Specialist recommend?",
    "o": [
     "Use the Agent-to-Agent (A2A) protocol and include the ContactId in the handoff message.",
     "Expose a GetVerifiedContact tool through Model Context Protocol (MCP).",
     "Start the downstream session using the Agent API and inject the ContactId as a read-only context variable."
    ],
    "a": [
     2
    ],
    "e": "The Agent API supports creating new agent sessions while injecting read-only context variables. This approach keeps sensitive identifiers immutable throughout the session and prevents the Large Language Model from modifying the verified value. Passing identifiers through A2A messages or retrieving them through MCP would expose the value to the model rather than enforcing runtime immutability.",
    "src": "Agentforce Specialist Mock Exam 2, Q42"
   },
   {
    "id": "afs-cb-103",
    "s": "agents",
    "q": "Cosmic HealthTech is deploying a Service Agent for a public Messaging channel. The organization stores highly sensitive clinical research information in a custom object named Clinical_Study__c. The Service Agent must access Cases and Contacts but should never access the clinical research object. Which security configuration follows Salesforce best practices?",
    "o": [
     "Create a dedicated Agent User with minimal permissions and grant access only to the required objects.",
     "Use an existing System Administrator account and rely on Topic filters.",
     "Grant View All Data and restrict access through Prompt Templates."
    ],
    "a": [
     0
    ],
    "e": "Agentforce public-facing agents should operate using a dedicated Agent User configured according to the principle of least privilege. Administrators should grant access only to the objects and fields required for the agent's responsibilities while excluding sensitive objects such as Clinical_Study__c. Using a System Administrator account or granting broad permissions significantly increases the risk of exposing confidential information.",
    "src": "Agentforce Specialist Mock Exam 2, Q43"
   },
   {
    "id": "afs-cb-104",
    "s": "agents",
    "q": "Cosmic Support Services created a Service Agent for public Messaging channels. The agent must read a custom Warranty Claim object together with two custom fields. Which implementation best follows the principle of least privilege?",
    "o": [
     "Create a new permission set granting only the required object and field permissions, then assign it to the Agent User.",
     "Modify the packaged Agentforce permission set group directly.",
     "Grant Modify All Data to eliminate permission errors."
    ],
    "a": [
     0
    ],
    "e": "Creating a dedicated permission set that grants only the required object and field permissions follows Salesforce security best practices while allowing the Agent Action to function correctly. Editing packaged permission sets complicates future upgrades, while granting Modify All Data provides far more access than necessary.",
    "src": "Agentforce Specialist Mock Exam 2, Q44"
   },
   {
    "id": "afs-cb-105",
    "s": "agents",
    "q": "Cosmic Orders declares the following variable in Agent Script: order_id: string = \"\" The variable is not declared as mutable. Later, the agent attempts to update the value using: @utils.setVariables What happens?",
    "o": [
     "The variable behaves as read-only and cannot be updated during runtime.",
     "Variables are mutable by default.",
     "The declaration is invalid syntax."
    ],
    "a": [
     0
    ],
    "e": "Variables that are not declared as mutable cannot be modified during an Agentforce session. Runtime operations such as @utils.setVariables require the variable to be declared using the mutable keyword before updates are permitted. The declaration itself remains syntactically valid, but runtime modification fails because the variable is treated as immutable.",
    "src": "Agentforce Specialist Mock Exam 2, Q45"
   },
   {
    "id": "afs-cb-106",
    "s": "agents",
    "q": "Cosmic Footwear is building a custom website containing its own chat interface. The website must: Start Agentforce sessions. Send user messages. Receive AI responses in real time. Which capability should be used?",
    "o": [
     "Model Context Protocol (MCP)",
     "Agent-to-Agent (A2A)",
     "Agent API"
    ],
    "a": [
     2
    ],
    "e": "The Agent API exposes REST endpoints that allow external applications—including custom websites—to: Create Agentforce sessions. Exchange conversational messages. Receive agent responses. A2A is intended for communication between autonomous agents, while MCP standardizes access to external tools and services rather than external client applications.",
    "src": "Agentforce Specialist Mock Exam 2, Q46"
   },
   {
    "id": "afs-cb-107",
    "s": "agents",
    "q": "Cosmic Support already has a verification Subagent that confirms customer identity. After successful verification, the agent should execute an existing Password Reset Flow. Which implementation best organizes this solution?",
    "o": [
     "Create a dedicated Password Reset Subagent containing the Flow Action and pass the verified status as context.",
     "Add the Password Reset Flow directly into the Verification Subagent.",
     "Use natural-language instructions to tell the Verification Subagent when to execute the Flow."
    ],
    "a": [
     0
    ],
    "e": "Separating verification from password reset keeps responsibilities clearly defined. The verification Subagent focuses exclusively on identity verification, while the Password Reset Subagent performs the operational task after receiving verified context. Combining both responsibilities into one Subagent reduces maintainability and weakens separation of concerns.",
    "src": "Agentforce Specialist Mock Exam 2, Q47"
   },
   {
    "id": "afs-cb-108",
    "s": "agents",
    "q": "Cosmic Refunds requires every refund to pass through a mandatory Risk Check before the refund is issued. The specialist changes the procedural instructions to execute: run @actions.risk_check run @actions.issue_refund What effect does this change have?",
    "o": [
     "The Risk Check executes only if the LLM decides it is necessary.",
     "The Risk Check always executes before the Refund Action whenever that procedural path is followed.",
     "The Risk Check becomes a stronger suggestion but may still be skipped."
    ],
    "a": [
     1
    ],
    "e": "Using sequential run statements creates deterministic execution. Whenever the procedural path reaches these instructions, the Risk Check executes first, followed immediately by the Refund Action. This ensures mandatory compliance steps cannot be bypassed by the reasoning engine while still allowing the agent to produce an appropriate customer-facing response afterward.",
    "src": "Agentforce Specialist Mock Exam 2, Q48"
   },
   {
    "id": "afs-cb-109",
    "s": "agents",
    "q": "A newly hired IT analyst wants to understand how the default Agentforce agent processes customer requests using a Large Language Model (LLM). Which statement correctly describes this process?",
    "o": [
     "The agent performs an Apex callout directly to the LLM.",
     "The agent always invokes a Prompt Template through Flow.",
     "The agent analyzes the user's request, and the LLM generates an appropriate response."
    ],
    "a": [
     2
    ],
    "e": "Agentforce analyzes each customer request and provides relevant context to the Large Language Model. The LLM interprets the request, determines an execution plan when necessary, and generates an appropriate response based on the available instructions, actions, and grounding. Flows and Prompt Templates may participate in execution, but they are not mandatory for every conversation.",
    "src": "Agentforce Specialist Mock Exam 2, Q49"
   },
   {
    "id": "afs-cb-110",
    "s": "agents",
    "q": "Cosmic Returns calculates restocking fees using an existing Flow. During a customer conversation, the Service Agent must quote the exact fee and later reuse the same value in the final refund summary. How should the Agentforce Specialist configure the agent?",
    "o": [
     "Execute the Flow once and rely on conversational memory.",
     "Store the Flow output inside a context variable and reference that variable whenever the fee is needed.",
     "Place the fee calculation inside the system instructions."
    ],
    "a": [
     1
    ],
    "e": "The Flow performs the deterministic calculation, while the resulting value should be stored in a context variable. The agent can then reference that same value consistently throughout the conversation without recalculating or relying on the LLM's memory. Using conversational memory or asking the model to remember financial values introduces unnecessary risk of inconsistencies or hallucinations.",
    "src": "Agentforce Specialist Mock Exam 2, Q50"
   },
   {
    "id": "afs-cb-111",
    "s": "agents",
    "q": "Cosmic Payments wants the Process Credit action to be available only when the variable: @variables.AccountActive == true Which operator should be used when comparing the variable value?",
    "o": [
     "Use == because Agent Script uses it for equality comparisons in conditional expressions.",
     "Use = because assignment and comparison use the same operator.",
     "Use either = or == because both operators are interchangeable."
    ],
    "a": [
     0
    ],
    "e": "Agent Script distinguishes between assignment and comparison operations. When evaluating conditions such as available when, the equality operator (==) must be used to compare values. Using the assignment operator (=) would not correctly evaluate the condition and could result in validation errors or incorrect action availability.",
    "src": "Agentforce Specialist Mock Exam 2, Q51"
   },
   {
    "id": "afs-cb-112",
    "s": "agents",
    "q": "Cosmic Dealers created an is_verified variable and configured the Order Details Subagent so it is available only when is_verified equals true. The Verify Dealer action completes successfully, but the restricted Subagent never becomes available. What additional step is required?",
    "o": [
     "Update the mutable is_verified variable to true after successful verification.",
     "Add only the available when condition to the Order Details Subagent.",
     "Declare is_verified as immutable."
    ],
    "a": [
     0
    ],
    "e": "Availability conditions evaluate the value stored in the associated variable. Successfully verifying the customer does not automatically update the variable. After verification succeeds, the agent must explicitly assign the value true to the mutable is_verified variable so that future reasoning cycles recognize the customer as verified. Simply defining an availability condition without updating the variable leaves the condition permanently false.",
    "src": "Agentforce Specialist Mock Exam 2, Q52"
   },
   {
    "id": "afs-cb-113",
    "s": "deploy",
    "q": "Cosmic Service is validating an Agentforce implementation using Testing Center. The test confirms that the correct Subagent was selected, but the expected Agent Action was never executed. Which Testing Center evaluation identifies this problem?",
    "o": [
     "Subagent Assertion",
     "Action Assertion",
     "Response Evaluation"
    ],
    "a": [
     1
    ],
    "e": "Action Assertion verifies whether the expected Agent Action was selected and executed during the conversation. Because the Subagent routing succeeded, Subagent Assertion would already pass. Response Evaluation measures the quality of the final answer rather than validating Action execution.",
    "src": "Agentforce Specialist Mock Exam 2, Q53"
   },
   {
    "id": "afs-cb-114",
    "s": "deploy",
    "q": "Cosmic Cloud Resorts plans to execute a large batch of Testing Center scenarios before production deployment. The implementation team wants to: Monitor AI credit consumption. Measure response times. Evaluate answer accuracy. Determine whether each request was successfully resolved. Which approach should the Agentforce Specialist recommend?",
    "o": [
     "Use Digital Wallet to monitor AI credit consumption and Testing Center to review response quality and execution metrics.",
     "Use Agentforce Analytics together with production CSAT scores.",
     "Use only Testing Center and manually calculate token usage."
    ],
    "a": [
     0
    ],
    "e": "The Digital Wallet provides near real-time visibility into AI credit consumption across both sandbox and production environments. - Agentforce Testing Center supplies detailed execution metrics, including: - Response time - Accuracy - Resolution success - Per-test execution results Using these two capabilities together provides comprehensive visibility into both quality and operational cost before production deployment.",
    "src": "Agentforce Specialist Mock Exam 2, Q54"
   },
   {
    "id": "afs-cb-115",
    "s": "deploy",
    "q": "Cosmic Kicks created multiple versions of a Prompt Template while developing in a sandbox. What should the administrator understand before deploying the template to production?",
    "o": [
     "Deployment removes every previous production version.",
     "All previous versions must be activated before deployment.",
     "Deployment includes every version of the Prompt Template contained in the source organization."
    ],
    "a": [
     2
    ],
    "e": "When Salesforce deploys a Prompt Template, all versions that exist in the source organization are transferred to the target organization. This preserves version history and allows administrators to continue using earlier versions if needed. Deployment neither deletes previous history nor requires every version to be activated beforehand.",
    "src": "Agentforce Specialist Mock Exam 2, Q55"
   },
   {
    "id": "afs-cb-116",
    "s": "deploy",
    "q": "Cosmic Service Solutions created an Agentforce Service Agent in a Full Sandbox. The implementation includes Topics, Prompt Templates, Agent Actions, Flows, and Apex classes. Which deployment approach should the implementation team use?",
    "o": [
     "Deploy the complete solution using Change Sets or Salesforce CLI, including Planner Bundles, Prompt Templates, Flows, Apex classes, and all dependencies.",
     "Deploy only Flows and Apex, then recreate the Agent manually.",
     "Export the Agent as JSON and import it into production."
    ],
    "a": [
     0
    ],
    "e": "Salesforce recommends deploying Agentforce implementations using supported deployment tools such as: - Change Sets - Salesforce CLI - Metadata API Deploying all related metadata together preserves configuration integrity, maintains dependencies, and minimizes production inconsistencies. Manual reconstruction or JSON exports introduce unnecessary administrative effort and increase deployment risk.",
    "src": "Agentforce Specialist Mock Exam 2, Q56"
   },
   {
    "id": "afs-cb-117",
    "s": "gov",
    "q": "Cosmic Retail discovers that its Returns Subagent has a low success rate. Before changing instructions, the team wants to inspect actual conversations and review routing decisions, retrieval steps, variable updates, and executed actions. Which Agentforce capability should the specialist use?",
    "o": [
     "Increase model temperature.",
     "Deploy revised instructions immediately.",
     "Review Sessions & Intents together with the Session Trace view before making targeted improvements."
    ],
    "a": [
     2
    ],
    "e": "Sessions & Intents combined with Session Trace provide detailed visibility into how an Agentforce conversation unfolded, including: - Routing decisions - Retrieval events - Variable updates - Agent Actions - Execution sequence These diagnostics allow administrators to identify the root cause before modifying the implementation. Increasing model temperature or deploying changes without investigation risks making the problem worse.",
    "src": "Agentforce Specialist Mock Exam 2, Q57"
   },
   {
    "id": "afs-cb-118",
    "s": "gov",
    "q": "Cosmic Help deployed a customer-service Agent one month ago. Leadership wants aggregate reporting showing: Escalation rate Session duration Topic resolution rates Which Salesforce capability should be used?",
    "o": [
     "Agentforce Observability using Agent Analytics inside Agentforce Studio.",
     "Einstein Trust Layer Audit Trail.",
     "Salesforce Optimization reports."
    ],
    "a": [
     0
    ],
    "e": "Agentforce Observability provides the analytics capabilities needed to evaluate agent performance over time. Agent Analytics includes dashboards for: - Adoption - Escalation - Session duration - Resolution - Performance trends Trust Layer audit information focuses on AI governance rather than operational analytics, while Salesforce Optimization reports do not provide Agentforce performance metrics.",
    "src": "Agentforce Specialist Mock Exam 2, Q58"
   },
   {
    "id": "afs-cb-119",
    "s": "gov",
    "q": "Cosmic Service leadership requests a 90-day dashboard showing: Weekly deflection trends Escalation volume Which approach should the Agentforce Specialist recommend first?",
    "o": [
     "Configure health-monitoring alerts and export them into Tableau.",
     "Use Agent Analytics in Agentforce Studio.",
     "Build custom dashboards directly from Session Trace data."
    ],
    "a": [
     1
    ],
    "e": "Agent Analytics provides built-in dashboards for common operational metrics such as: - Usage - Deflection - Escalation - Abandonment - Success trends These dashboards satisfy standard executive reporting requirements without requiring custom analytics development.",
    "src": "Agentforce Specialist Mock Exam 2, Q59"
   },
   {
    "id": "afs-cb-120",
    "s": "gov",
    "q": "Cosmic Support has operated a Service Agent for one month. Agent Optimization reports a low-quality support intent cluster, and Session Traces reveal that the reasoning engine frequently selects the wrong Subagent. What is the most appropriate corrective action?",
    "o": [
     "Create additional Subagents for every misrouted phrase.",
     "Refine the descriptions, scopes, and responsibilities of the competing Subagents to eliminate semantic overlap.",
     "Add more Knowledge Articles covering the affected topics."
    ],
    "a": [
     1
    ],
    "e": "Subagent misrouting is commonly caused by overlapping descriptions, scopes, or instructions. Refining these definitions gives the reasoning engine clearer semantic boundaries, improving routing accuracy. Adding more Subagents often increases ambiguity, while additional Knowledge content improves answers after routing but does not address incorrect Subagent selection.",
    "src": "Agentforce Specialist Mock Exam 2, Q60"
   },
   {
    "id": "afs-cb-121",
    "s": "agents",
    "q": "Cosmic Electronics created a custom agent action that invokes a Flow to retrieve warranty details from related purchase and claim records. What should the Agentforce Specialist evaluate to understand which records the Flow action can access?",
    "o": [
     "The assumption that all Flow actions bypass object permissions, field-level security, and sharing.",
     "The Flow's configured run context together with the agent or verified user's permissions.",
     "The prompt template type assigned to the action."
    ],
    "a": [
     1
    ],
    "e": "The records a Flow-based custom action can access depend on both the Flow's configured run context and the security context of the agent or verified user. Depending on how the Flow is configured, it may execute in user context or system context, while the agent or verified user's permissions still determine record visibility where applicable. Agentforce actions should not be assumed to bypass object permissions, field-level security (FLS), or sharing rules unless the invoked automation has been explicitly configured to do so. The recommended design is to intentionally configure both the Flow execution context and the permissions assigned to the agent user.",
    "src": "Agentforce Specialist - AI Agents, Q1"
   },
   {
    "id": "afs-cb-122",
    "s": "agents",
    "q": "An Agentforce Specialist at Cosmic Solutions has enabled the default Agentforce agent for company users using only standard actions. A user reports that the agent cannot delete activities after requesting it through natural language. What explains this behavior?",
    "o": [
     "Agents do not support deleting records by default.",
     "The user does not have the Agentforce Delete Record permission.",
     "The agent does not have permission to delete the user's records."
    ],
    "a": [
     0
    ],
    "e": "The default Agentforce agent does not include record deletion as part of its standard actions. Standard actions primarily focus on retrieving, summarizing, and interacting with CRM data. Deleting records requires the administrator to expose that capability through a custom agent action. The limitation is not caused by a missing user permission or insufficient access assigned to the agent.",
    "src": "Agentforce Specialist - AI Agents, Q2"
   },
   {
    "id": "afs-cb-123",
    "s": "agents",
    "q": "An Agentforce Specialist at Cosmic Electronics needs to add or remove actions available to one of an Agentforce agent's subagents. Where should this configuration change be made?",
    "o": [
     "On the Prompt Templates page in Prompt Builder.",
     "In the subagent's Actions configuration within Agentforce Builder.",
     "In the Metadata API deployment status."
    ],
    "a": [
     1
    ],
    "e": "Actions are assigned directly to the subagent responsible for executing them. Administrators configure these assignments within Agentforce Builder, where they determine which actions each subagent can invoke during reasoning. Prompt Builder manages prompt templates rather than action assignments, while Metadata API deployment status only reports deployment results and does not provide configuration capabilities.",
    "src": "Agentforce Specialist - AI Agents, Q3"
   },
   {
    "id": "afs-cb-124",
    "s": "agents",
    "q": "An Agentforce Specialist wants to carefully design the instructions for a custom agent action to maximize successful action selection. Which best practice should be followed?",
    "o": [
     "Use concise, single-step instructions to avoid overwhelming the action.",
     "Include examples of user messages that should trigger the action.",
     "Write highly technical instructions to cover every possible scenario."
    ],
    "a": [
     1
    ],
    "e": "Including example user utterances helps the reasoning engine understand when the action should be selected. Well-written examples improve semantic matching between user requests and available actions, resulting in more reliable action selection. Salesforce also recommends documenting dependent actions and illustrating expected behavior. Overly technical instructions or artificially limiting instructions to single steps are not identified as best practices.",
    "src": "Agentforce Specialist - AI Agents, Q4"
   },
   {
    "id": "afs-cb-125",
    "s": "agents",
    "q": "Cosmic Logistics already has an autolaunched Flow that calculates shipment rerouting fees. A Service Agent must execute this business logic during conversations because no standard action performs the calculation. What should the Agentforce Specialist configure?",
    "o": [
     "Add natural-language instructions asking the LLM to estimate the fee.",
     "Create a custom agent action that invokes the autolaunched Flow and assign it to the appropriate subagent.",
     "Modify an unrelated standard action so it executes the rerouting Flow."
    ],
    "a": [
     1
    ],
    "e": "Existing business logic implemented in Flow should be exposed through a custom agent action. Assigning that action to the appropriate subagent allows the reasoning engine to execute the organization's validated business process whenever required. Estimating fees through natural language risks inaccurate calculations, while modifying unrelated standard actions is not the supported extension model.",
    "src": "Agentforce Specialist - AI Agents, Q5"
   },
   {
    "id": "afs-cb-126",
    "s": "agents",
    "q": "Cosmic Electronics is configuring a custom agent action for a customer service process. Which component should be reviewed to ensure the agent understands when and how to use the action?",
    "o": [
     "Instructions or description.",
     "Action triggers.",
     "Input and output data types only."
    ],
    "a": [
     0
    ],
    "e": "The instructions or description explain the action's purpose and provide guidance to the reasoning engine about when the action should be selected. Clear descriptions improve action selection during natural-language conversations. Although input and output definitions determine the data passed into and out of the action, they do not explain its intended use. Action triggers are not the primary mechanism for teaching the reasoning engine when to invoke a custom action.",
    "src": "Agentforce Specialist - AI Agents, Q6"
   },
   {
    "id": "afs-cb-132",
    "s": "agents",
    "q": "How does an Agentforce agent identify the intent of a user who starts a conversation in the Agentforce panel?",
    "o": [
     "It sends a prompt through the Trust Layer to the Large Language Model (LLM) for analysis.",
     "It triggers a Flow that uses a standard invocable action.",
     "It analyzes the user's conversation history and context."
    ],
    "a": [
     0
    ],
    "e": "When a conversation begins, Agentforce sends a prompt through Salesforce's Trust Layer to the Large Language Model. The LLM analyzes the user's request and identifies the intent, allowing the reasoning engine to determine the most appropriate subagent and actions. Conversation history can provide context later in an interaction, but it is not the mechanism used to identify the user's initial intent. Likewise, Flows perform automation after planning rather than determining intent.",
    "src": "Agentforce Specialist - AI Agents, Q12"
   },
   {
    "id": "afs-cb-133",
    "s": "agents",
    "q": "An Agentforce Specialist wants to understand how the Large Language Model (LLM) contributes to generating responses. How does the LLM assist in responding to a user's request?",
    "o": [
     "It generates a friendly response and returns the output as rich text or structured content.",
     "It executes the actions in the plan and returns structured JSON.",
     "It uses conversation history to generate an XML response."
    ],
    "a": [
     0
    ],
    "e": "The LLM is responsible for generating the conversational response presented to the user. After the reasoning engine determines the appropriate plan and any required actions are executed, the LLM produces natural-language output as rich text or structured content. The LLM itself does not execute Agentforce actions, nor does it generate XML responses.",
    "src": "Agentforce Specialist - AI Agents, Q13"
   },
   {
    "id": "afs-cb-134",
    "s": "agents",
    "q": "An Agentforce Specialist wants to understand how an Agentforce agent decides what to do with a user's request. What is the primary role of the reasoning engine (planner)?",
    "o": [
     "Provide real-time language translation.",
     "Generate record queries only from conversation history.",
     "Select the appropriate subagent and action for the user's request."
    ],
    "a": [
     2
    ],
    "e": "The reasoning engine evaluates the user's request together with the configured agent definition to determine which subagent and actions should be used. This planning capability enables Agentforce to support flexible natural-language interactions while invoking the appropriate business logic. Translation services and record queries may occur as part of an interaction, but they are not the planner's primary responsibility.",
    "src": "Agentforce Specialist - AI Agents, Q14"
   },
   {
    "id": "afs-cb-136",
    "s": "agents",
    "q": "A system administrator wants to understand how the reasoning engine uses a Large Language Model during conversations. When does the reasoning engine call the LLM?",
    "o": [
     "Only once at the beginning of an interaction.",
     "At different times throughout an interaction.",
     "Only once at the end of an interaction."
    ],
    "a": [
     1
    ],
    "e": "The reasoning engine communicates with the LLM multiple times throughout a conversation. The number and timing of these calls depend on the complexity of the interaction, the actions being executed, and the reasoning required to fulfill the user's request. This iterative interaction allows Agentforce to combine conversational AI with business actions while adapting to the evolving context of the conversation.",
    "src": "Agentforce Specialist - AI Agents, Q16"
   },
   {
    "id": "afs-cb-139",
    "s": "agents",
    "q": "A system administrator created a Flow that returns order information. The Flow will be executed through a custom Agentforce action. Which permission should be assigned to the Service Agent user to execute the Flow?",
    "o": [
     "Manage Flow",
     "Run Flows",
     "Automated Actions User"
    ],
    "a": [
     1
    ],
    "e": "The Run Flows permission enables users, including Agentforce Service Agent users, to execute active Flows. This permission is required whenever a custom agent action invokes Flow automation. Manage Flow is intended for administrators who create and modify Flows and is unnecessary for simply executing existing automation. Automated Actions User is unrelated to Flow execution permissions.",
    "src": "Agentforce Specialist - AI Agents, Q19"
   },
   {
    "id": "afs-cb-141",
    "s": "agents",
    "q": "An Agentforce Specialist at Cosmic Electronics is configuring an inbound Omni-Channel Flow so customer messages from an Experience Cloud site are handled by an Agentforce Service Agent. Which Flow element should be used to connect the messaging work to the agent?",
    "o": [
     "Assignment",
     "Route Work",
     "Apex Action"
    ],
    "a": [
     1
    ],
    "e": "The Route Work element is the standard Omni-Channel routing mechanism used to direct messaging conversations to an Agentforce Service Agent or to transfer work to human support queues. An Assignment element only updates Flow variables and does not route conversations, while an Apex Action is unnecessary because Omni-Channel already provides built-in routing capabilities.",
    "src": "Agentforce Specialist - AI Agents, Q21"
   },
   {
    "id": "afs-cb-142",
    "s": "agents",
    "q": "Cosmic Solutions uses SMS messaging for customer service. When an Agentforce Service Agent transfers an SMS conversation to a human representative through an outbound Omni-Channel Flow, which Service Channel should the Route Work action use?",
    "o": [
     "Live Agent",
     "Chat",
     "Messaging"
    ],
    "a": [
     2
    ],
    "e": "The Messaging Service Channel is used for SMS and Messaging for In-App and Web conversations routed through Omni-Channel. Selecting the correct Service Channel ensures the transferred work item matches the communication channel from which the customer initiated the conversation. Live Agent and Chat represent legacy chat technologies and are not the appropriate channel for SMS messaging.",
    "src": "Agentforce Specialist - AI Agents, Q22"
   },
   {
    "id": "afs-cb-143",
    "s": "agents",
    "q": "A system administrator notices that an Agentforce agent sometimes executes subagent actions out of sequence. The team wants deterministic control over action execution order. What should the Agentforce Specialist recommend?",
    "o": [
     "List the desired action order using numbered Subagent instructions.",
     "Specify the LLM provider and model version.",
     "Use conversation variables together with Agent Script conditions or action availability filters so later actions become available only after earlier steps complete."
    ],
    "a": [
     2
    ],
    "e": "Deterministic sequencing should be implemented through conversation variables, Agent Script conditions, and action availability filters. Each action updates the appropriate state variable, allowing subsequent actions to become eligible only after required business conditions have been satisfied. Natural-language instructions can guide the LLM but cannot guarantee execution order, while choosing a different model version does not provide deterministic workflow control.",
    "src": "Agentforce Specialist - AI Agents, Q23"
   },
   {
    "id": "afs-cb-144",
    "s": "agents",
    "q": "Cosmic Service Solutions is deploying an Agentforce agent that delivers case notifications. The Email Case Summaryaction should execute only when: The customer's identity has been verified during the current session. Email_Consent__c = true on the Contact. Which deterministic approach should be used?",
    "o": [
     "Create context variables for verification status and email consent, then configure an action-level filter requiring both variables to evaluate to true.",
     "Add absolute Subagent instructions telling the LLM always to verify identity and consent first.",
     "Create a Case validation rule preventing email delivery without verification."
    ],
    "a": [
     0
    ],
    "e": "Business-critical gating should be enforced through context variables and action availability filters, not through natural-language instructions. The verification action updates one variable, while Contact data populates the consent variable. The Email action becomes available only when both conditions evaluate to true. Instructions alone remain advisory, and validation rules only prevent record updates after an action has already been attempted.",
    "src": "Agentforce Specialist - AI Agents, Q24"
   },
   {
    "id": "afs-cb-147",
    "s": "agents",
    "q": "Cosmic Resorts uses an Agentforce agent for reservations. A Gather Guest Preferences action captures the guest's preferred room type and dietary requirements. The information must remain available throughout the conversation and Create Reservation should not be available until both preferences have been captured. Which implementation best satisfies this requirement?",
    "o": [
     "Rely on conversation memory and remind the agent to remember the preferences.",
     "Map the outputs of Gather Guest Preferences into conversation variables and use those variables in downstream actions with an action-level filter requiring both variables to be populated.",
     "Store the preferences in a Knowledge article and retrieve them later."
    ],
    "a": [
     1
    ],
    "e": "Conversation variables provide deterministic session state. Mapping the outputs from Gather Guest Preferences into variables such as roomType and dietaryNeeds allows downstream actions to reuse the information while action filters ensure that Create Reservation becomes available only after both values have been collected. Conversation memory is not deterministic, and Knowledge articles are not intended to store temporary conversational state.",
    "src": "Agentforce Specialist - AI Agents, Q27"
   },
   {
    "id": "afs-cb-148",
    "s": "agents",
    "q": "Cosmic Resorts uses an Agentforce agent for guest support. During business hours, customer requests should create a support case. Outside business hours, requests should be escalated directly to a concierge. Which deterministic approach should be implemented?",
    "o": [
     "Create an isAfterHours variable and use action filters so Create Support Case executes only during business hours while Escalate to Concierge executes only after hours.",
     "Implement the routing logic using IF/THEN instructions inside the Subagent prompt.",
     "Create a validation rule preventing case creation after business hours."
    ],
    "a": [
     0
    ],
    "e": "The recommended implementation uses a computed isAfterHours variable together with action availability filters. This ensures that only the appropriate action is eligible for execution based on business hours, providing deterministic routing behavior. Prompt instructions remain advisory, and validation rules only prevent record updates after the action has already been attempted.",
    "src": "Agentforce Specialist - AI Agents, Q28"
   },
   {
    "id": "afs-cb-151",
    "s": "agents",
    "q": "Cosmic Revenue Solutions is configuring an Agentforce Lead Nurturing agent. Leads are private, and the business wants the agent to access only North America leads. Which configuration follows the principle of least privilege?",
    "o": [
     "Grant the agent user View All access to the Lead object.",
     "Create a criteria-based sharing rule that shares only North America leads with the agent user.",
     "Place the agent user at the highest level of the sales role hierarchy."
    ],
    "a": [
     1
    ],
    "e": "With Lead organization-wide defaults set to Private, the recommended approach is to use a criteria-based sharing rulethat grants access only to the records the agent needs. This aligns with Salesforce's least-privilege security model while limiting visibility to North America leads. Granting View All or placing the agent user high in the role hierarchy would unnecessarily broaden access beyond the business requirement.",
    "src": "Agentforce Specialist - AI Agents, Q31"
   },
   {
    "id": "afs-cb-152",
    "s": "agents",
    "q": "Cosmic Care Appliances recently introduced a custom Service_Plan__c object. The Service Agent can work with Cases but cannot read or update Service Plan records. Which change should be made while following the principle of least privilege?",
    "o": [
     "Create a permission set associated with the Einstein Agent license that grants only the required object and field permissions for Service_Plan__c.",
     "Grant the agent user View All Data.",
     "Move the agent user into a higher role within the role hierarchy."
    ],
    "a": [
     0
    ],
    "e": "The recommended approach is to create a separate permission set associated with the Einstein Agent license that grants only the required access to Service_Plan__c. This preserves the delivered Agentforce permission sets while extending access only where necessary. Granting View All Data or relying on role hierarchy would provide far broader access than required and violate the principle of least privilege.",
    "src": "Agentforce Specialist - AI Agents, Q32"
   },
   {
    "id": "afs-cb-153",
    "s": "agents",
    "q": "During testing, Cosmic Service Solutions notices that its Agentforce Service Agent never suggests Knowledge articles even though the Answer Questions with Knowledge action is assigned. Which permission change should the administrator make?",
    "o": [
     "Add a permission set for the agent user that grants Read access to Knowledge and the Allow View Knowledge app permission.",
     "Add Run Flows and Execute Prompt Templates permissions to the agent user.",
     "Grant the agent user Manage Knowledge."
    ],
    "a": [
     0
    ],
    "e": "For the Answer Questions with Knowledge action to retrieve and surface Knowledge articles, the agent user must have permission to read Knowledge and the Allow View Knowledge application permission. Without these permissions, the agent cannot access the published articles needed to answer questions. Run Flows and Execute Prompt Templates support other automation scenarios but do not provide Knowledge access. Manage Knowledge grants unnecessary administrative capabilities and exceeds the permissions required for simply reading published articles.",
    "src": "Agentforce Specialist - AI Agents, Q33"
   },
   {
    "id": "afs-cb-155",
    "s": "agents",
    "q": "Cosmic Claims has a Service Agent action that runs an autolaunched Flow to read and update Warranty Claim records. The Flow succeeds when tested by an administrator, but the deployed agent receives an authorization error. What should the Agentforce Specialist do?",
    "o": [
     "Give the agent user the required Run Flows, object, field, and record access through least-privilege permissions and sharing.",
     "Configure the action to always run using administrator access.",
     "Mark the action as public so Salesforce security is ignored."
    ],
    "a": [
     0
    ],
    "e": "Agentforce actions execute within a defined security context. The agent user must have the required Run Flowspermission together with appropriate object permissions, field-level security, and record-level access. Applying least-privilege security and selective sharing resolves authorization issues without exposing unnecessary data. Running every action with administrator privileges or assuming public actions bypass Salesforce security violates recommended security practices.",
    "src": "Agentforce Specialist - AI Agents, Q35"
   },
   {
    "id": "afs-cb-158",
    "s": "agents",
    "q": "Cosmic Travel Club uses an Experience Cloud site with Messaging for In-App and Web. Members should initially interact with an Agentforce Service Agent and later transfer to a human queue if necessary. Which configuration best supports this requirement?",
    "o": [
     "Configure a Prompt Template and assign it to the Experience Cloud site.",
     "Add the Service Agent directly to the Messaging component.",
     "Build an Omni-Channel Flow that routes Messaging conversations to the Service Agent."
    ],
    "a": [
     2
    ],
    "e": "Messaging conversations are routed through Omni-Channel, making an Omni-Channel Flow the correct solution for directing conversations first to an Agentforce Service Agent and then, if required, transferring them to a human queue. Adding the Messaging component only provides the user interface, while Prompt Templates generate AI responses but do not perform routing.",
    "src": "Agentforce Specialist - AI Agents, Q38"
   },
   {
    "id": "afs-cb-159",
    "s": "agents",
    "q": "Cosmic Service Solutions uses an Agentforce Service Agent on its website. For complex support issues, the conversation should be transferred to a human support queue. Which Salesforce automation should be used for the handoff?",
    "o": [
     "Template-Triggered Prompt Flow",
     "Outbound Omni-Channel Flow",
     "Record-Triggered Flow"
    ],
    "a": [
     1
    ],
    "e": "An Outbound Omni-Channel Flow supports routing or transferring live conversations from an Agentforce Service Agent to a human support queue. This is the supported automation for live conversation handoff. Record-Triggered Flows respond to data changes rather than live conversations, while Prompt Flows generate AI content but do not manage routing.",
    "src": "Agentforce Specialist - AI Agents, Q39"
   },
   {
    "id": "afs-cb-162",
    "s": "agents",
    "q": "Cosmic Technologies built an Employee Agent that employees will access through Slack. Before users can chat with the agent in Slack, what must be configured first?",
    "o": [
     "An Embedded Service deployment for Slack.",
     "An Omni-Channel Flow that routes Slack messages.",
     "A connection between Salesforce and the Slack workspace."
    ],
    "a": [
     2
    ],
    "e": "Before an Employee Agent can be used in Slack, Salesforce must be connected to the organization's Slack workspace. This integration enables Agentforce to deploy the agent and make it available within Slack. Omni-Channel routing is unrelated to establishing the Slack integration, while Embedded Service deployments apply to web messaging rather than Slack.",
    "src": "Agentforce Specialist - AI Agents, Q42"
   },
   {
    "id": "afs-cb-163",
    "s": "agents",
    "q": "Cosmic Travel is configuring Messaging for In-App and Web with Omni-Channel routing. Which routing target is valid for customer messaging conversations?",
    "o": [
     "Agentforce Employee Agent",
     "Agentforce Service Agent",
     "Autolaunched Flow"
    ],
    "a": [
     1
    ],
    "e": "Customer-facing messaging channels are routed to an Agentforce Service Agent. Service Agents are specifically designed for external customer interactions and can participate in Omni-Channel routing together with human agents. Employee Agents support internal users, while an autolaunched Flow is automation rather than the conversational routing destination.",
    "src": "Agentforce Specialist - AI Agents, Q43"
   },
   {
    "id": "afs-cb-164",
    "s": "agents",
    "q": "Cosmic Financial Services wants employees to use a Salesforce-built Agentforce agent directly from Slack while allowing administrators to control which Slack users have access. Which setup approach should be used?",
    "o": [
     "Create the Slack connection in Salesforce, then use Manage Agentforce in Slack to install the agent and assign user access.",
     "Enable the default Slack app and distribute the agent URL.",
     "Build a custom Slack bot that calls the Agent API for every message."
    ],
    "a": [
     0
    ],
    "e": "The supported deployment approach is to create the Slack connection in Salesforce and then use Manage Agentforce in Slack to install the agent and manage which Slack users may access it. Sharing URLs or building a custom Slack bot is unnecessary when Salesforce provides a supported Slack integration specifically for Agentforce.",
    "src": "Agentforce Specialist - AI Agents, Q44"
   },
   {
    "id": "afs-cb-167",
    "s": "agents",
    "q": "Cosmic Club authenticates members and classifies them as Bronze, Silver, or Gold. Membership level determines which booking and concierge actions are available. What is the best implementation?",
    "o": [
     "Set custom variables before reasoning and use them in filters and Flow logic.",
     "Set the variables after reasoning so the LLM decides first.",
     "Use only the Agent Router to manage entitlement."
    ],
    "a": [
     0
    ],
    "e": "Entitlement information should be established before reasoning begins so the reasoning engine can determine which actions are eligible. Context variables representing membership level can then drive available when conditions, Flow inputs, and other deterministic logic. Updating variables after reasoning occurs too late to affect the current reasoning cycle, while Agent Router alone is not intended to manage entitlement state.",
    "src": "Agentforce Specialist - AI Agents, Q47"
   },
   {
    "id": "afs-cb-168",
    "s": "agents",
    "q": "Cosmic Technologies wants new Account Executives to practice complete discovery conversations, experiment with questioning techniques, and receive AI-generated coaching. Which Agentforce capability should be recommended?",
    "o": [
     "SDR Agent",
     "Sales Coach Agent",
     "Employee Agent"
    ],
    "a": [
     1
    ],
    "e": "The Sales Coach Agent is specifically designed to help sales representatives practice opportunity-specific conversations, improve questioning techniques, and receive personalized coaching on discovery and value articulation. The SDR Agent focuses on prospect engagement and qualification, while the Employee Agent supports broader internal productivity rather than opportunity coaching.",
    "src": "Agentforce Specialist - AI Agents, Q48"
   },
   {
    "id": "afs-cb-170",
    "s": "agents",
    "q": "Cosmic Electronics recently launched a new product line and is capturing thousands of new leads from web forms, webinars, and digital marketing campaigns. Leadership wants an AI solution that can: Engage and qualify leads 24/7 Answer common product and pricing questions Automatically schedule meetings Free sales reps to focus on closing deals Which Agentforce capability should be implemented?",
    "o": [
     "Commerce Agent",
     "SDR Agent",
     "Sales Coach Agent"
    ],
    "a": [
     1
    ],
    "e": "The SDR Agent (Sales Development Representative) is designed specifically for top-of-funnel sales activities. It engages prospects, answers common questions, qualifies leads, schedules meetings, and hands qualified opportunities to sales representatives. A Sales Coach Agent improves sales skills through coaching rather than interacting with prospects. A Commerce Agentfocuses on commerce and shopping experiences rather than lead qualification.",
    "src": "Agentforce Specialist - AI Agents, Q50"
   },
   {
    "id": "afs-cb-171",
    "s": "agents",
    "q": "Cosmic Loyalty created an Issue Refund action. Business rules state that refunds may only be issued to Platinumcustomers, but relying on system instructions alone occasionally allows Standard customers to receive refunds. How should this rule be enforced?",
    "o": [
     "Configure an Action Condition filter so Issue Refund is available only when the customer's Account Tier equals Platinum.",
     "Strengthen the system instructions by emphasizing that only Platinum customers may receive refunds.",
     "Block the word refund unless the customer is Platinum."
    ],
    "a": [
     0
    ],
    "e": "Business rules controlling action execution should be enforced using Action Condition filters. Making the Issue Refundaction available only when the customer's account tier equals Platinum provides deterministic enforcement and prevents the reasoning engine from invoking the refund action for ineligible customers. System instructions guide behavior but cannot guarantee compliance, while keyword filtering is overly simplistic and may interfere with legitimate conversations.",
    "src": "Agentforce Specialist - AI Agents, Q51"
   },
   {
    "id": "afs-cb-174",
    "s": "agents",
    "q": "Cosmic Manufacturing wants an internal assistant available in Salesforce and Slack that can search company policies, summarize records users are authorized to access, and initiate approved IT requests. Which agent type should be configured?",
    "o": [
     "Sales Email Prompt Template",
     "Employee Agent",
     "Service Agent"
    ],
    "a": [
     1
    ],
    "e": "An Employee Agent is designed specifically for internal users and can operate within Salesforce, Salesforce Mobile, Slack, and other supported employee channels. It leverages each employee's security context while executing approved internal actions. A Service Agent supports external customer interactions, while a Prompt Template generates content but is not itself a conversational agent.",
    "src": "Agentforce Specialist - AI Agents, Q54"
   },
   {
    "id": "afs-cb-176",
    "s": "agents",
    "q": "Cosmic Learning wants an agent on its customer support site that can answer learner questions, create support cases, and transfer unresolved conversations to service representatives. Which agent type best fits this requirement?",
    "o": [
     "Employee Agent",
     "Service Agent",
     "Prompt Builder Template"
    ],
    "a": [
     1
    ],
    "e": "A Service Agent is purpose-built for customer-facing support experiences. It can answer questions, create Cases, invoke service actions, and escalate conversations to human representatives when necessary. An Employee Agent is intended for internal users, while a Prompt Template generates AI content but does not provide conversation orchestration, case management, or escalation capabilities.",
    "src": "Agentforce Specialist - AI Agents, Q56"
   },
   {
    "id": "afs-cb-182",
    "s": "agents",
    "q": "Cosmic Rentals is building a Service Agent for equipment returns. The conversation should remain natural, but rental eligibility must always be validated before discussing return authorization or pickup scheduling. Which implementation should the Agentforce Specialist use?",
    "o": [
     "Procedural instructions in Agent Script that enforce eligibility validation before later steps.",
     "A Salesforce Flow that merely guides the LLM toward checking eligibility.",
     "A custom Apex @InvocableMethod that controls the entire conversation."
    ],
    "a": [
     0
    ],
    "e": "Procedural instructions provide deterministic sequencing while still allowing conversational flexibility. The eligibility check becomes a required business step before return authorization or scheduling can occur. A Flow can execute validation logic but does not itself enforce conversation sequencing. Likewise, moving the entire conversation into Apex is unnecessary when Agent Script provides built-in orchestration capabilities.",
    "src": "Agentforce Specialist - AI Agents, Q63"
   },
   {
    "id": "afs-cb-183",
    "s": "agents",
    "q": "Cosmic Auto configured a Repair_Status subagent. Its classification description states that it handles repair-status requests and estimated completion dates, while its scope limits usage to authenticated customers with repairs opened within the past 60 days. Which information guides the reasoning engine when deciding whether to select this subagent?",
    "o": [
     "The subagent name and scope.",
     "The classification description and scope.",
     "The subagent name and classification description."
    ],
    "a": [
     1
    ],
    "e": "The reasoning engine primarily relies on the classification description together with the scope to determine when a subagent is appropriate. These two components define both the intent the subagent handles and the boundaries under which it should be selected. The subagent name improves administrator readability but is not the primary factor used during intent matching.",
    "src": "Agentforce Specialist - AI Agents, Q64"
   },
   {
    "id": "afs-cb-186",
    "s": "agents",
    "q": "Cosmic Orders has a Service Agent for cancellation requests. The Check Cancellation Eligibility action must execute every time before processing a cancellation. A developer asks why the specialist used: run @actions.check_cancellation_eligibility instead of simply listing the action for the reasoning engine. What should the specialist explain?",
    "o": [
     "Listing an action and using run are equivalent.",
     "Listing an action makes it available for LLM selection, while run forces deterministic execution when that procedural path is reached.",
     "The run command is valid only inside reasoning.actions."
    ],
    "a": [
     1
    ],
    "e": "Listing an action simply makes it available for the reasoning engine to choose if appropriate. Using run instructs Agent Script to execute the action deterministically whenever that procedural path is followed. For mandatory business rules such as eligibility checks, run guarantees execution, whereas simply exposing the action leaves execution to the LLM's planning process.",
    "src": "Agentforce Specialist - AI Agents, Q67"
   },
   {
    "id": "afs-cb-190",
    "s": "agents",
    "q": "Cosmic Communities enabled credential-based user verification for its Experience Cloud portal. An authenticated member updates mailing preferences through the Service Agent, and the audit history shows the verified member as the user performing the update. What should the Agentforce Specialist explain?",
    "o": [
     "The Service Agent always runs as the generic Agent User.",
     "Token-based verification should be used instead.",
     "Credential-based verification causes supported actions to execute in the verified site user's security context."
    ],
    "a": [
     2
    ],
    "e": "Credential-based verification associates the interaction with the authenticated Experience Cloud user. Supported actions execute using that verified user's permissions, sharing rules, and field-level security, and audit history reflects that user's identity. This behavior is expected and does not require token-based verification or a generic Agent User.",
    "src": "Agentforce Specialist - AI Agents, Q71"
   },
   {
    "id": "afs-cb-192",
    "s": "agents",
    "q": "Cosmic Support is creating a Service Agent that triages warranty cases. During the same conversation, the agent must: Remember the selected product family Transition from the triage subagent to the warranty subagent Escalate to a human representative if the customer requests a supervisor The team wants to accomplish this without writing custom backend code. Which implementation approach should the Agentforce Specialist recommend?",
    "o": [
     "Use Agent Script utilities and logic instructions to set variables, transition between subagents, and use the escalation utility for human handoff.",
     "Use a Flex Prompt Template to store the product family, transition to the warranty subagent, and perform escalation.",
     "Create custom Apex for all three tasks because Agent Script utilities cannot update state, transition subagents, or escalate conversations."
    ],
    "a": [
     0
    ],
    "e": "Agent Script provides built-in utilities for deterministic orchestration, including setting variables, transitioning between subagents, and escalating conversations to human representatives. These capabilities allow the agent to maintain conversational state and manage workflow without requiring custom Apex. A Flex Prompt Template generates AI content but does not orchestrate subagent transitions or escalation. Custom Apex is unnecessary because Agent Script already provides the required orchestration features.",
    "src": "Agentforce Specialist - AI Agents, Q73"
   },
   {
    "id": "afs-cb-194",
    "s": "agents",
    "q": "Cosmic Resorts is designing a Service Agent that answers open-ended questions about loyalty benefits. Before discussing cancellation-fee waivers, the agent must verify both the guest's loyalty tier and reservation type while still maintaining conversational flexibility. Which Agent Script pattern best supports this requirement?",
    "o": [
     "Combine natural-language prompt instructions with logic instructions using the -> prefix to enforce ordered business rules.",
     "Use separate foundation models for conversation and policy validation.",
     "Use Canvas View for conversations and Script View for required checks because they create different execution models."
    ],
    "a": [
     0
    ],
    "e": "Agent Script supports hybrid reasoning, allowing natural-language prompt instructions to provide conversational flexibility while logic instructions (identified by the -> prefix) enforce deterministic business rules such as required validation sequences. Separate foundation models are unnecessary, and Canvas View and Script View are simply different authoring experiences for the same underlying Agent Script.",
    "src": "Agentforce Specialist - AI Agents, Q75"
   },
   {
    "id": "afs-cb-196",
    "s": "agents",
    "q": "Cosmic Alpine Resorts has successfully tested a Service Agent in Enhanced Chat. The contact center now wants callers to interact with the same agent over the telephone. What implementation should the Agentforce Specialist recommend?",
    "o": [
     "Configure a Telephony connection for the Service Agent and validate the phone channel.",
     "Connect the Service Agent to Slack and route phone calls into Slack channels.",
     "Create a Voice Prompt Template and invoke it from the chat deployment."
    ],
    "a": [
     0
    ],
    "e": "Agentforce Service Agents support deployment to telephony channels. Administrators should configure the Telephony connection within Agentforce Builder and validate the experience before production deployment. Slack is intended for Employee Agents, while Prompt Templates do not establish telephony connectivity.",
    "src": "Agentforce Specialist - AI Agents, Q77"
   },
   {
    "id": "afs-cb-197",
    "s": "agents",
    "q": "Cosmic Clothing wants to improve productivity for Salesforce users through conversational AI. Which supported Agentforce capability should be recommended?",
    "o": [
     "Provide a conversational interface for AI-assisted interactions and business actions.",
     "Create and train foundation models using CRM data.",
     "Create reusable Prompt Templates only."
    ],
    "a": [
     0
    ],
    "e": "Agentforce provides conversational AI experiences that understand natural-language requests, reason through business processes, and execute configured actions. This enables users to perform CRM work more efficiently. Training foundation models is not an Agentforce capability, while Prompt Templates represent only one component of the overall Agentforce platform.",
    "src": "Agentforce Specialist - AI Agents, Q78"
   },
   {
    "id": "afs-cb-199",
    "s": "agents",
    "q": "Cosmic Enterprises is reviewing permissions for two deployments: An Employee Agent used internally by account managers. A customer-facing Service Agent on Experience Cloud where credential-based verification is not enabled. Which statement accurately describes the execution context?",
    "o": [
     "The Employee Agent uses the logged-in employee's permissions, while the Service Agent uses the configured Service Agent User permissions.",
     "Both agents always use the logged-in customer's permissions.",
     "Both agents use the Experience Cloud Guest User profile."
    ],
    "a": [
     0
    ],
    "e": "An Employee Agent executes actions using the logged-in employee's Salesforce security context, including their profile, permission sets, and sharing access. A customer-facing Service Agent that does not use credential-based verification executes actions using the configured Service Agent User. Service Agents do not automatically inherit customer permissions, and Experience Cloud Guest User permissions are not used as the execution context in this scenario.",
    "src": "Agentforce Specialist - AI Agents, Q80"
   },
   {
    "id": "afs-cb-201",
    "s": "agents",
    "q": "Cosmic Electronics wants marketing users to generate personalized customer emails using AI based on customer interactions, interests, and recent orders. Which Agentforce capability should the specialist recommend?",
    "o": [
     "Prompt Builder",
     "Agentforce",
     "Model Builder"
    ],
    "a": [
     1
    ],
    "e": "The default Agentforce experience provides Salesforce users with a conversational AI assistant capable of performing business tasks and generating personalized content based on CRM data, including customer interactions, interests, and order history. Prompt Builder creates reusable prompts but is not the end-user conversational assistant itself. Model Builder is intended for configuring AI models rather than generating personalized customer communications.",
    "src": "Agentforce Specialist - AI Agents, Q82"
   },
   {
    "id": "afs-cb-202",
    "s": "agents",
    "q": "Cosmic Fitness uses Service Cloud for case management and is evaluating Agentforce to assist service representatives. How can Agentforce benefit the service team?",
    "o": [
     "It automatically replaces all security and compliance controls.",
     "It can streamline support workflows and improve response times by helping users answer questions and perform configured actions.",
     "It optimizes marketing campaigns without using service data."
    ],
    "a": [
     1
    ],
    "e": "Agentforce improves service productivity by helping representatives answer questions, retrieve relevant information, and execute configured service actions. This streamlines support workflows and improves customer response times while still respecting Salesforce security, permissions, and governance. Agentforce does not replace security controls, nor is marketing optimization the focus of this service-oriented use case.",
    "src": "Agentforce Specialist - AI Agents, Q83"
   },
   {
    "id": "afs-cb-204",
    "s": "agents",
    "q": "A service representative at Cosmic Travel Solutions needs guidance from Salesforce Knowledge articles regarding flight cancellations and rebooking. How can Agentforce assist?",
    "o": [
     "Use a standard action to answer questions using accessible Salesforce Knowledge articles.",
     "Invoke a Flow that creates a Knowledge article in an external database.",
     "Automatically generate and publish a new Knowledge article from the representative's prompt."
    ],
    "a": [
     0
    ],
    "e": "The Answer Questions with Knowledge capability allows Agentforce to retrieve information from accessible Salesforce Knowledge articles and generate grounded responses for service representatives. Creating new Knowledge articles or external integrations are separate use cases and are not required simply to answer questions from an existing Knowledge base.",
    "src": "Agentforce Specialist - AI Agents, Q85"
   },
   {
    "id": "afs-cb-208",
    "s": "data",
    "q": "Cosmic Support configures the Answer Questions with Knowledge action so its Service Agent can answer questions using Salesforce Knowledge articles. How is Data 360 involved in this architecture?",
    "o": [
     "Data 360 stores and manages the indexed Knowledge content used for retrieval.",
     "Data 360 updates Salesforce Knowledge articles in real time.",
     "Data 360 is unnecessary because the agent reads Knowledge articles directly from CRM during execution."
    ],
    "a": [
     0
    ],
    "e": "For Retrieval-Augmented Generation, Knowledge articles are indexed and managed within the Data 360 retrieval layer. When a user asks a question, the retriever searches this indexed content and provides relevant passages to the LLM for grounded responses. Data 360 does not author or update Knowledge articles, nor does the agent read CRM records directly at runtime without retrieval.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q3"
   },
   {
    "id": "afs-cb-209",
    "s": "data",
    "q": "Cosmic Finance is testing RAG over loan disclosure PDFs. Tables containing headers, values, and footnotes lose their structure after ingestion, causing retrieval to separate related information. What should the specialist change?",
    "o": [
     "Add an Ensemble Retriever.",
     "Change the index to keyword-only scoring.",
     "Use the Docling parser for the search index."
    ],
    "a": [
     2
    ],
    "e": "The issue originates during document parsing rather than retrieval. Docling provides stronger layout understanding for structured content such as tables, preserving row, column, and header relationships before chunking and indexing occur. Changing retrieval methods or search ranking cannot restore table structure that was already lost during document ingestion.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q4"
   },
   {
    "id": "afs-cb-211",
    "s": "data",
    "q": "Cosmic Academy is preparing a semantic search index for training guides. After the guides are chunked, each chunk is vectorized. What does vectorization accomplish?",
    "o": [
     "Compresses the original document to reduce storage.",
     "Creates numerical representations that capture each chunk's semantic meaning.",
     "Encrypts the chunk before indexing."
    ],
    "a": [
     1
    ],
    "e": "Vectorization converts text into numerical embeddings that represent semantic meaning rather than exact words. These embeddings allow similarity searches so related concepts can be found even when different wording is used. Vectorization is unrelated to compression or encryption, both of which address different technical concerns.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q6"
   },
   {
    "id": "afs-cb-213",
    "s": "data",
    "q": "Cosmic Travel stores Spanish Knowledge articles, but guests may submit questions in English, French, or Spanish. Which embedding model strategy should the specialist recommend?",
    "o": [
     "Use multilingual-e5-large only for English and Spanish.",
     "Use multilingual-e5-large across the entire search index.",
     "Use multilingual-e5-large only for Spanish and French."
    ],
    "a": [
     1
    ],
    "e": "A multilingual embedding model places semantically similar content from multiple languages into the same vector space. Using the same multilingual model consistently across indexed documents and incoming queries enables accurate cross-language retrieval. Limiting multilingual support to only a subset of languages would reduce retrieval quality for users querying in unsupported languages.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q8"
   },
   {
    "id": "afs-cb-216",
    "s": "data",
    "q": "Cosmic Energy grounds an Agentforce agent using both internal Salesforce Knowledge articles and an external partner portal. During testing, the agent occasionally provides conflicting answers, and the specialist wants to determine which source supplied the retrieved content. Which Data 360 process should the specialist investigate?",
    "o": [
     "RAG synthesis, because the LLM automatically appends source-system tags.",
     "Data harmonization, because it standardizes source metadata across all systems.",
     "Retriever processing, because retrieved chunks include and can be filtered by source metadata before ranking."
    ],
    "a": [
     2
    ],
    "e": "The Retriever is responsible for searching indexed content and returning relevant passages before the LLM generates a response. During retrieval, metadata such as document source, author, document type, or publication date can be used for filtering and troubleshooting. If conflicting answers appear, examining the retriever's returned chunks and associated metadata helps determine which source grounded the response. Data harmonization focuses on data modeling rather than retrieval behavior, while the LLM should not be relied upon to generate trustworthy source attribution.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q11"
   },
   {
    "id": "afs-cb-217",
    "s": "data",
    "q": "Cosmic Support wants customers to receive answers based only on the current approved version of support procedures maintained in Salesforce Knowledge. What should the Agentforce Specialist recommend?",
    "o": [
     "Use either file-based or Knowledge-based Data Libraries because both manage versions identically.",
     "Use a Knowledge-based Agentforce Data Library so retrieval uses current published Knowledge content.",
     "Use a file-based Agentforce Data Library with version management enabled."
    ],
    "a": [
     1
    ],
    "e": "A Knowledge-based Agentforce Data Library integrates directly with Salesforce Knowledge and respects its publishing lifecycle. This ensures retrieval uses only current, approved Knowledge articles while excluding outdated or draft content. File-based libraries do not provide the same native version management and publishing controls as Salesforce Knowledge.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q12"
   },
   {
    "id": "afs-cb-220",
    "s": "data",
    "q": "Cosmic Legal wants to validate that a custom retriever returns the most relevant legal document chunks before deploying the solution to production. Which no-code tool should be used?",
    "o": [
     "Agentforce Testing Center",
     "Data 360 Query Editor",
     "Retriever Playground"
    ],
    "a": [
     2
    ],
    "e": "Retriever Playground allows administrators to test retriever behavior, inspect returned chunks, and evaluate retrieval quality without writing code. It is specifically designed for validating retrieval relevance before deployment. Agentforce Testing Center evaluates complete agent conversations rather than retriever performance, while Query Editor is intended for querying data rather than testing retrieval.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q15"
   },
   {
    "id": "afs-cb-221",
    "s": "data",
    "q": "Cosmic Insurance wants a Service Agent to answer questions using both uploaded claim-policy PDFs and Salesforce Knowledge articles. Which retriever type should be recommended?",
    "o": [
     "Dynamic Retriever",
     "Individual Retriever",
     "Ensemble Retriever"
    ],
    "a": [
     2
    ],
    "e": "An Ensemble Retriever combines results from multiple retrievers or content sources into a single retrieval strategy. This makes it ideal when an agent must search across multiple repositories such as uploaded PDFs and Salesforce Knowledge simultaneously. An Individual Retriever searches only one source, while a Dynamic Retriever is intended for runtime parameterization rather than combining multiple repositories.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q16"
   },
   {
    "id": "afs-cb-224",
    "s": "data",
    "q": "Cosmic Policy Team is preparing a file-upload Data Library containing text, HTML, and PDF documents. Which file size limits apply?",
    "o": [
     "50 MB for all supported file types.",
     "100 MB for text/HTML and 4 MB for PDFs.",
     "4 MB for text/HTML and 100 MB for PDFs."
    ],
    "a": [
     2
    ],
    "e": "Agentforce Data Library applies different upload limits depending on the document type. Text and HTML files have a smaller maximum size, while PDF documents support significantly larger uploads to accommodate document-heavy use cases. Understanding these limits helps administrators prepare documents before ingestion.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q19"
   },
   {
    "id": "afs-cb-225",
    "s": "data",
    "q": "Cosmic Electronics built a Data 360 search index. While configuring an Individual Retriever, the administrator cannot select a field that should be returned and used for filtering. What should be done?",
    "o": [
     "Create a new custom Data Model Object containing the field.",
     "Update the search index configuration to include the field, then rebuild or refresh the index.",
     "Add the field directly within the retriever configuration."
    ],
    "a": [
     1
    ],
    "e": "Retrievers can only filter or return fields that already exist within the search index. If a required field was omitted during index creation, the search index must be updated and rebuilt (or refreshed) so the field becomes available to retrievers. Simply adding the field within the retriever is not possible because the retriever cannot retrieve information that was never indexed.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q20"
   },
   {
    "id": "afs-cb-227",
    "s": "data",
    "q": "Cosmic Appliances stores multilingual FAQs in a single search index. The support team wants the agent to search only German hardware FAQs without modifying the existing index. What is the primary purpose of applying filters in a custom retriever?",
    "o": [
     "Restrict retrieval to documents matching specified field conditions, such as Category = Hardware and Language = German.",
     "Automatically mask confidential information before retrieval.",
     "Combine results from multiple searches into a single summary."
    ],
    "a": [
     0
    ],
    "e": "Retriever filters narrow the set of indexed content considered during retrieval by applying conditions to indexed fields. This improves retrieval precision by ensuring only relevant documents—such as German-language hardware FAQs—are searched. Filters do not perform data masking or combine results from multiple retrieval operations.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q22"
   },
   {
    "id": "afs-cb-228",
    "s": "data",
    "q": "An Agentforce Specialist wants to improve the relevance of content returned to a Prompt Template. Which type of retriever should be created?",
    "o": [
     "Ensemble Retriever",
     "Individual Retriever",
     "Default Retriever"
    ],
    "a": [
     1
    ],
    "e": "An Individual Retriever allows administrators to customize retrieval behavior by configuring filters, ranking options, and returned fields. This provides significantly greater control over retrieval quality than the automatically created Default Retriever. An Ensemble Retriever is intended for combining multiple retrieval sources rather than improving retrieval precision within a single search index.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q23"
   },
   {
    "id": "afs-cb-229",
    "s": "data",
    "q": "Cosmic Electronics wants grounded responses to appear as quickly as possible while maintaining retrieval accuracy. Which retriever configuration should be prioritized?",
    "o": [
     "Apply highly selective filters to narrow search results.",
     "Use an Ensemble Retriever to improve latency.",
     "Increase the maximum number of returned results."
    ],
    "a": [
     0
    ],
    "e": "Applying selective retriever filters reduces the number of indexed documents that must be searched, improving both retrieval precision and response time. By limiting the search space before ranking occurs, the retriever can identify relevant content more efficiently. Returning more results generally increases processing time, while Ensemble Retrievers are designed for multi-source retrieval rather than latency optimization.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q24"
   },
   {
    "id": "afs-cb-230",
    "s": "data",
    "q": "Cosmic Appliances is building a Data 360 search index so an Agentforce agent can retrieve answers from product manuals and HTML guides. Which statement best describes the preparation process before retrieval?",
    "o": [
     "Consolidate records into one structured dataset and apply governance labels.",
     "Stream files directly to the LLM at runtime.",
     "Ingest the content, apply chunking, generate embeddings, and store the chunks in a search-optimized index."
    ],
    "a": [
     2
    ],
    "e": "Preparing content for Retrieval-Augmented Generation involves several sequential steps: Ingesting the source documents. Dividing documents into appropriately sized chunks. Generating semantic vector embeddings. Storing those chunks within a search index optimized for retrieval. This preparation enables the retriever to locate relevant passages efficiently during prompt execution.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q25"
   },
   {
    "id": "afs-cb-232",
    "s": "data",
    "q": "Cosmic Solutions is building a search index containing product names, model codes, and troubleshooting documentation. Why should the organization use Hybrid Search?",
    "o": [
     "It automatically ranks the newest documents first.",
     "It eliminates the need for vector embeddings.",
     "It combines keyword matching with semantic similarity."
    ],
    "a": [
     2
    ],
    "e": "Hybrid Search combines traditional lexical (keyword) matching with semantic vector search. This allows retrieval to perform well for both: Exact identifiers such as product codes or SKUs. Natural-language questions containing synonyms or paraphrased descriptions. Hybrid Search therefore provides greater flexibility than using keyword or vector search alone.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q27"
   },
   {
    "id": "afs-cb-233",
    "s": "data",
    "q": "Cosmic Travel frequently receives queries containing misspelled package names and paraphrased descriptions. Which retrieval approach should the Agentforce Specialist recommend?",
    "o": [
     "Keyword Search",
     "Vector Search",
     "Hybrid Search"
    ],
    "a": [
     1
    ],
    "e": "Vector Search retrieves documents based on semantic similarity rather than exact wording. This enables it to successfully match misspellings, synonyms, paraphrases, and conceptually related phrases that traditional keyword searches may overlook. Keyword Search relies heavily on exact terms, while Hybrid Search still incorporates keyword matching that may reduce recall in scenarios dominated by spelling variations and paraphrased queries.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q28"
   },
   {
    "id": "afs-cb-234",
    "s": "data",
    "q": "Cosmic Service Solutions notices that Hybrid Search sometimes ranks older Knowledge articles ahead of newer revisions. Which configuration should be changed?",
    "o": [
     "Enable the RECENCY ranking factor using LastModifiedDate.",
     "Disable keyword search.",
     "Switch to semantic-based chunking."
    ],
    "a": [
     0
    ],
    "e": "The RECENCY ranking factor uses a date field—such as LastModifiedDate—to bias retrieval toward newer content while preserving the benefits of Hybrid Search. Changing chunking affects document segmentation rather than ranking, while disabling keyword search reduces retrieval precision without improving document freshness.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q29"
   },
   {
    "id": "afs-cb-236",
    "s": "data",
    "q": "Cosmic Electronics is indexing troubleshooting manuals and FAQs. Support representatives search using both exact identifiers (for example, PX-4421 or ERR-17) and natural-language questions such as \"screen flickers after update.\" Which retrieval approach should be configured?",
    "o": [
     "Vector (semantic) search across all fields.",
     "Hybrid Search that combines keyword precision with vector similarity.",
     "Keyword Search with boosted identifier fields only."
    ],
    "a": [
     1
    ],
    "e": "Hybrid Search combines the strengths of traditional keyword matching with semantic vector search. Exact identifiers such as error codes and product numbers benefit from keyword precision, while natural-language questions benefit from semantic understanding. This balanced approach delivers accurate results for structured identifiers while improving recall for conversational queries.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q31"
   },
   {
    "id": "afs-cb-237",
    "s": "data",
    "q": "Cosmic Computers launched an Agentforce Service Agent grounded by an Agentforce Data Library containing uploaded PDF files. Support reports that the agent frequently ignores relevant PDF content. Which diagnostic step should the Agentforce Specialist perform first?",
    "o": [
     "Verify source-to-DMO mappings.",
     "Review Salesforce File permissions.",
     "Verify the Data Library status and confirm retriever filters are not excluding the PDFs."
    ],
    "a": [
     2
    ],
    "e": "The first troubleshooting step is to confirm that the Data Library has completed indexing successfully and that retriever filters are not unintentionally excluding relevant documents. For Data Library-based retrieval, retriever configuration has a much greater impact than Salesforce File permissions or DMO mappings, which are not responsible for retrieval behavior in this architecture.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q32"
   },
   {
    "id": "afs-cb-240",
    "s": "data",
    "q": "Cosmic Electronics wants an Agentforce agent that can answer questions using current company documentation through a clicks-only implementation. How does an Agentforce Data Library support this requirement?",
    "o": [
     "It automatically creates a search index and default retriever for the selected data source.",
     "It performs OCR and exposes the results through SOQL.",
     "It automatically classifies every article into a taxonomy."
    ],
    "a": [
     0
    ],
    "e": "One of the primary benefits of Agentforce Data Library is that Salesforce automatically provisions the ingestion pipeline, search index, and default retriever for supported content sources. This enables organizations to implement Retrieval-Augmented Generation without building custom ingestion or indexing pipelines.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q35"
   },
   {
    "id": "afs-cb-241",
    "s": "data",
    "q": "Cosmic Support created an Agentforce Data Library using uploaded files. Later, the company wants to change the same library to use Salesforce Knowledge instead. What is true?",
    "o": [
     "The Data Library's data source is fixed, so a new Data Library must be created.",
     "The default retriever can simply be redirected.",
     "The data source can be changed in Library Settings."
    ],
    "a": [
     0
    ],
    "e": "Once created, an Agentforce Data Library's data source cannot be changed. If a different content source is required, administrators must create a new Data Library, allowing Salesforce to provision the appropriate ingestion pipeline, search index, and retriever. Simply changing the retriever or editing the settings cannot convert an existing library to a different source.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q36"
   },
   {
    "id": "afs-cb-243",
    "s": "data",
    "q": "What is the primary advantage of using Salesforce Knowledge as the source for an Agentforce Data Library?",
    "o": [
     "It always provides faster responses than standard retrievers.",
     "It is the only way to expose Knowledge internally and externally.",
     "It creates a governed, indexed repository of approved Knowledge articles for reliable retrieval."
    ],
    "a": [
     2
    ],
    "e": "Using Salesforce Knowledge as the Data Library source ensures that retrieval is grounded in approved, governed Knowledge content. The indexed repository supports semantic retrieval while respecting the Knowledge publishing lifecycle. Performance depends on overall retrieval configuration, so Knowledge alone does not inherently guarantee faster or more accurate responses.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q38"
   },
   {
    "id": "afs-cb-244",
    "s": "data",
    "q": "After an Agentforce Data Library is created, which Data 360 artifacts are automatically provisioned?",
    "o": [
     "Only a retriever.",
     "A Knowledge connection, dashboard, and analytics report.",
     "A data stream, search index, and default retriever."
    ],
    "a": [
     2
    ],
    "e": "Creating an Agentforce Data Library automatically provisions the major retrieval components required for Retrieval-Augmented Generation: A data stream (where applicable) A search index A default retriever These components work together to prepare content for semantic retrieval without requiring administrators to build the retrieval pipeline manually.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q39"
   },
   {
    "id": "afs-cb-247",
    "s": "data",
    "q": "Cosmic Electronics uses Salesforce Knowledge for Agentforce answers, but important troubleshooting steps are stored in PDF attachments rather than in the article body. What should the team configure?",
    "o": [
     "Enable indexing of Knowledge article attachments so their content becomes searchable.",
     "Increase Max Token and Overlap Tokens.",
     "Add prompt instructions directing the LLM to search every attachment."
    ],
    "a": [
     0
    ],
    "e": "Attachment content must be included in the indexed retrieval corpus before it can be returned by a retriever. If attachment indexing is enabled, the retriever can return relevant passages from PDFs alongside Knowledge article content. Changing token settings or adding prompt instructions cannot make the LLM retrieve information that was never indexed.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q42"
   },
   {
    "id": "afs-cb-248",
    "s": "data",
    "q": "Cosmic Legal Services indexed lengthy policy manuals for an Agentforce solution. Testing shows that retrieved passages frequently combine unrelated sections while omitting the clause actually needed to answer the question. Which improvement should the Agentforce Specialist evaluate first?",
    "o": [
     "Send the complete manuals to the LLM for every request.",
     "Select a chunking strategy that preserves meaningful policy sections, rebuild the index, and retest retrieval.",
     "Increase the model's creativity setting."
    ],
    "a": [
     1
    ],
    "e": "The quality of Retrieval-Augmented Generation depends heavily on chunking. Well-designed chunk boundaries preserve complete policy sections, definitions, and related clauses, improving retrieval accuracy. Increasing model creativity cannot compensate for poorly indexed content, while sending complete manuals to the LLM defeats the purpose of retrieval and can exceed context limits.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q43"
   },
   {
    "id": "afs-cb-250",
    "s": "data",
    "q": "Cosmic Electronics is indexing HTML FAQs that contain inconsistent headings. The company wants highly accurate passage retrieval. Which chunking strategy should be recommended?",
    "o": [
     "Section-aware chunking",
     "Conversation-based chunking",
     "Semantic-based passage extraction"
    ],
    "a": [
     2
    ],
    "e": "When document headings are inconsistent, Semantic-based Passage Extraction identifies meaningful content boundaries based on context instead of relying on document structure alone. Section-aware chunking performs best when headings are reliable, while conversation-based chunking is intended for conversational data rather than documentation.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q45"
   },
   {
    "id": "afs-cb-251",
    "s": "data",
    "q": "Cosmic Health plans to build a Data 360 search index from patient history notes containing names, phone numbers, and medical record numbers. What should be done before using these notes for Retrieval-Augmented Generation?",
    "o": [
     "Rely on prompt instructions to prevent sensitive information from appearing.",
     "Encrypt only the vector embeddings.",
     "Mask or remove personally identifiable information (PII) before indexing."
    ],
    "a": [
     2
    ],
    "e": "Sensitive information should be governed before becoming searchable retrieval content. Removing or masking PII protects privacy and reduces the risk of exposing confidential information through grounded responses. Prompt instructions alone cannot reliably prevent retrieval of sensitive content, and encryption protects stored data but does not stop retrievers from returning sensitive values.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q46"
   },
   {
    "id": "afs-cb-252",
    "s": "data",
    "q": "Cosmic Solutions wants an Agentforce agent to answer questions using historical case-resolution PDFs and HTML documents. Which preparation best supports retrieval of this unstructured content?",
    "o": [
     "Create a standard Data Model Object and rely on Keyword Search.",
     "Create an unstructured data model object, process the content into chunks, and build a search index.",
     "Store document links in Subagent Instructions."
    ],
    "a": [
     1
    ],
    "e": "Unstructured documents such as PDFs and HTML files should be prepared by ingesting them, chunking the content, generating embeddings, and building a search index. This enables semantic retrieval of relevant passages during prompt execution. Simply storing links or relying on structured data objects does not prepare unstructured content for Retrieval-Augmented Generation.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q47"
   },
   {
    "id": "afs-cb-253",
    "s": "data",
    "q": "Cosmic Learning Center uses an Agentforce Data Library containing uploaded training documents. Employees report that responses sometimes reference outdated training material. What should the Agentforce Specialist recommend?",
    "o": [
     "Rebuild the entire Data Library whenever new documents are added.",
     "Configure a custom retriever that filters documents based on upload or update date.",
     "Replace the File-based Data Library with a Knowledge-based Data Library."
    ],
    "a": [
     1
    ],
    "e": "A custom retriever can apply metadata filters that restrict retrieval to newer or approved documents. Filtering on upload or update dates improves retrieval relevance while avoiding unnecessary rebuilding of the Data Library. Replacing the Data Library type does not automatically prioritize newer documents.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q48"
   },
   {
    "id": "afs-cb-254",
    "s": "data",
    "q": "Cosmic Technologies wants Agentforce responses to be grounded in indexed company documentation. How does a Data 360 retriever support this objective?",
    "o": [
     "It performs contextual searches over indexed content and returns relevant passages for grounding.",
     "It validates data quality across every connected system.",
     "It transforms raw data into the Salesforce data model."
    ],
    "a": [
     0
    ],
    "e": "A Retriever searches indexed content using semantic and/or keyword matching and returns the most relevant passages to ground prompts and agent responses. Data quality management and data transformation occur elsewhere within the platform and are not responsibilities of the retriever itself.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q49"
   },
   {
    "id": "afs-cb-255",
    "s": "data",
    "q": "An Agentforce Specialist is configuring a custom retriever in Einstein Studio. Which configuration is required?",
    "o": [
     "Write an SQL query defining which information should be returned.",
     "Select the Data Cloud Search Index that the retriever will search.",
     "Configure filters before selecting a search index."
    ],
    "a": [
     1
    ],
    "e": "Every custom retriever must be associated with an existing Data Cloud Search Index, which provides the indexed content that will be searched during retrieval. After selecting the search index, administrators can further customize the retriever by defining filters, ranking behavior, and returned fields. SQL queries are not required for retriever configuration, and while filters are valuable for refining retrieval, they are configured after the retriever has been associated with a search index.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q50"
   },
   {
    "id": "afs-cb-257",
    "s": "data",
    "q": "An Agentforce Specialist wants to improve the relevance of AI-generated responses by using a Custom Retriever. How should the Custom Retriever be configured to improve retrieval quality?",
    "o": [
     "Select additional search index fields for grounding.",
     "Reduce the maximum number of returned results.",
     "Apply filters that narrow retrieval based on specific business conditions."
    ],
    "a": [
     2
    ],
    "e": "Custom Retriever filters improve retrieval precision by limiting the documents eligible for retrieval before ranking occurs. Examples include filtering by product category, language, publication status, or effective date. While reducing returned results may reduce response size, it does not improve the relevance of the candidate documents. Likewise, simply returning more indexed fields does not improve which documents are selected.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q52"
   },
   {
    "id": "afs-cb-258",
    "s": "data",
    "q": "Cosmic Electronics indexed product manuals and technical documentation in Data 360. During testing, agents occasionally retrieve expired documentation or information for the wrong product category. Which configuration should the Agentforce Specialist implement?",
    "o": [
     "Remove outdated documents manually before each test.",
     "Configure a Custom or Individual Retriever with filters for product category and expiration (or effective) date.",
     "Increase the maximum number of returned results."
    ],
    "a": [
     1
    ],
    "e": "Retriever filters allow administrators to limit the search space before ranking occurs. Applying filters for product category and document validity ensures that only eligible documentation is considered during retrieval. Increasing the number of returned results or manually removing documents before testing is inefficient and does not provide an ongoing retrieval strategy.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q53"
   },
   {
    "id": "afs-cb-260",
    "s": "data",
    "q": "Cosmic Insurance wants AI-generated responses to be grounded only in approved company documentation that is regularly updated. When is an Agentforce Data Library most beneficial?",
    "o": [
     "When AI responses should be generated from customer interactions and external knowledge sources.",
     "When responses must be generated from indexed, approved internal knowledge maintained within the Data Library.",
     "When AI requires direct access to transactional warehouse data for real-time analytics."
    ],
    "a": [
     1
    ],
    "e": "An Agentforce Data Library provides a governed repository of approved organizational knowledge. The content is indexed for semantic retrieval and can be updated over time without requiring administrators to redesign the retrieval architecture. Data Libraries are intended for trusted organizational content rather than raw transactional data or unrestricted external information.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q55"
   },
   {
    "id": "afs-cb-261",
    "s": "data",
    "q": "An Agentforce Specialist is configuring an Agentforce Data Library that uses Salesforce Knowledge as its source. What should be considered when selecting identifying fields and content fields?",
    "o": [
     "Identifying fields help locate the correct information, while content fields provide the information used to ground responses.",
     "Identifying fields should contain article bodies, while content fields contain only titles.",
     "These fields are ignored after the Data Library is created."
    ],
    "a": [
     0
    ],
    "e": "Identifying fields distinguish and locate the correct Knowledge articles during retrieval. Content fields contain the actual information that is indexed and supplied to the Large Language Model for grounding responses. Selecting these fields appropriately improves both retrieval accuracy and the quality of generated answers.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q56"
   },
   {
    "id": "afs-cb-265",
    "s": "data",
    "q": "An Agentforce Specialist at Cosmic Software Solutions is creating a new Field Generation Prompt Template. How can they help ensure the template produces consistent results?",
    "o": [
     "Enable Dynamic Forms to control prompt processing.",
     "Generate multiple responses for different records and compare the results during testing.",
     "Create a custom model configuration for every record."
    ],
    "a": [
     1
    ],
    "e": "Salesforce recommends validating Field Generation Prompt Templates by testing them against multiple records and generating several responses. This iterative testing process helps identify inconsistencies, refine prompt instructions, and improve the reliability of generated output before deployment. Dynamic Forms are required to enable Field Generation on Lightning record pages, but they do not directly improve response consistency. Likewise, custom model configurations influence model behavior but are not the primary mechanism for validating prompt reliability.",
    "src": "Agentforce Specialist - Data360 Fundamentals, Q60"
   },
   {
    "id": "afs-cb-269",
    "s": "gov",
    "q": "Cosmic Insurance runs a regulated customer service agent that handles thousands of interactions each week. Operations sees unexpected escalations but needs a way to cluster interaction patterns, score quality, and pinpoint underperforming subagents or actions. Which Agentforce feature best supports this analysis?",
    "o": [
     "Agent Optimization.",
     "Agent Analytics.",
     "Agentforce Session Tracing."
    ],
    "a": [
     0
    ],
    "e": "Agent Optimization analyzes production sessions across many conversations, identifying recurring patterns, intent clusters, quality issues, and configuration improvements. It is specifically designed to surface opportunities for optimization across an entire deployment. Agent Analytics focuses on aggregate usage and effectiveness metrics, while Session Tracing is intended for detailed investigation of individual conversations rather than identifying large-scale behavioral trends.",
    "src": "Agentforce Specialist - Governance and Observability, Q4"
   },
   {
    "id": "afs-cb-270",
    "s": "gov",
    "q": "Cosmic Telecom suspects that the Service Agent is classifying many billing disputes as general inquiries. The specialist needs to find the pattern across production sessions without manually reading individual transcripts. What should the specialist use?",
    "o": [
     "Agent Optimization, which analyzes production sessions into patterns such as intent clusters and quality issues.",
     "Session Tracing only, followed by manual queries against the Data 360 session tracing model.",
     "Testing Center batch tests, because stored tests automatically measure all production intent clusters."
    ],
    "a": [
     0
    ],
    "e": "Agent Optimization is designed to analyze behavior across production sessions and automatically identify recurring issues such as misclassified intents, low-quality interaction clusters, and underperforming agent behavior. This makes it the most efficient tool for discovering patterns at scale. Session Tracing is valuable for investigating specific conversations but is not intended for large-scale clustering analysis. Testing Center validates predefined test scenarios and does not automatically discover trends from live production interactions.",
    "src": "Agentforce Specialist - Governance and Observability, Q5"
   },
   {
    "id": "afs-cb-273",
    "s": "gov",
    "q": "Cosmic Support is troubleshooting a reported issue from a customer, but the specialist cannot find the conversation in the Processed Sessions tab of Agentforce Observability. What should the specialist check first?",
    "o": [
     "Sessions are processed only once per day, so the specialist must wait until tomorrow before checking anything.",
     "The session may still be queued and visible in the Unprocessed Sessions tab.",
     "The agent is probably not registered in Observability, so no sessions will ever be processed."
    ],
    "a": [
     1
    ],
    "e": "If a conversation does not appear under Processed Sessions, the first step is to check the Unprocessed Sessions queue. The session may still be waiting to be processed before becoming available for analysis. A missing session does not necessarily indicate an agent registration problem, nor is there a requirement to wait for a daily processing cycle before checking its status.",
    "src": "Agentforce Specialist - Governance and Observability, Q8"
   },
   {
    "id": "afs-cb-275",
    "s": "gov",
    "q": "Cosmic Solutions wants to understand whether agents are being used successfully across the organization and where adoption can be improved. What should the Agentforce Specialist recommend?",
    "o": [
     "Agentforce Session Tracing",
     "Agent Analytics",
     "Agent Optimization"
    ],
    "a": [
     1
    ],
    "e": "Agent Analytics provides organization-wide visibility into agent adoption, usage, and effectiveness. It includes dashboards that help leaders understand how frequently agents are used, where adoption is growing, and where improvements may be needed. Agent Optimization focuses on improving conversation quality and identifying optimization opportunities, while Session Tracing provides detailed troubleshooting information for individual conversations rather than organization-wide adoption trends.",
    "src": "Agentforce Specialist - Governance and Observability, Q10"
   },
   {
    "id": "afs-cb-276",
    "s": "gov",
    "q": "Cosmic Solutions launched an Agentforce pilot and wants to understand agent adoption, user engagement, and which actions the agent is using. What should the Agentforce Specialist use?",
    "o": [
     "Metadata API",
     "Agent Analytics",
     "Platform Debug Logs"
    ],
    "a": [
     1
    ],
    "e": "Agent Analytics is the primary capability for monitoring agent adoption, user engagement, and action usage. It provides dashboards and reports that allow administrators and leadership to understand how frequently agents are used, what users are asking, and which actions are executed during conversations. The Metadata API is intended for retrieving and deploying metadata, while Platform Debug Logs provide low-level troubleshooting information rather than business-level adoption metrics.",
    "src": "Agentforce Specialist - Governance and Observability, Q11"
   },
   {
    "id": "afs-cb-277",
    "s": "gov",
    "q": "Cosmic Electronics enabled conversation-data enrichment for an Agentforce agent's event logs. What session data can the Agentforce Specialist inspect for recent sessions?",
    "o": [
     "User inputs and agent responses for recent sessions, based on the event-log retention window.",
     "User actions unrelated to the agent session.",
     "Automatically generated executive dashboards for all historical conversations."
    ],
    "a": [
     0
    ],
    "e": "Conversation-data enrichment allows administrators to inspect user inputs and agent responses for recent sessions within the supported event-log retention period. This information is valuable for troubleshooting and monitoring deployed agents. It does not capture unrelated user activity, nor does it automatically generate executive dashboards for historical conversations.",
    "src": "Agentforce Specialist - Governance and Observability, Q12"
   },
   {
    "id": "afs-cb-278",
    "s": "gov",
    "q": "An Agentforce Specialist wants to gain insights into the adoption of the default Agentforce agent. Which dashboard can the Agentforce Specialist access to see how users are using the agent?",
    "o": [
     "Utterance Analysis",
     "User Adoption",
     "Adoption Rate"
    ],
    "a": [
     0
    ],
    "e": "The Utterance Analysis dashboard within the Agentforce (Default) folder provides insight into how users interact with the default Agentforce agent. It shows what users are requesting and whether the agent successfully handled those requests. The User Adoption and Adoption Rate reports provide valuable adoption statistics but are separate reports rather than the dashboard specifically designed to analyze user utterances and interaction patterns.",
    "src": "Agentforce Specialist - Governance and Observability, Q13"
   },
   {
    "id": "afs-cb-279",
    "s": "gov",
    "q": "Cosmic Electronics wants to store detailed traces of agent reasoning, actions, prompts, gateway calls, errors, and responses, then build Data Cloud reports over complete sessions. Which approach should the team use?",
    "o": [
     "Use Platform Debug Logs and manually export text files for dashboarding.",
     "Use Agentforce Session Tracing and report on the AIAgentSession Data Lake Object for the overall session.",
     "Use Agentforce Analytics only and report on message objects as the session container."
    ],
    "a": [
     1
    ],
    "e": "Agentforce Session Tracing is designed to capture detailed reasoning, prompts, actions, gateway calls, responses, and errors throughout an agent session. The AIAgentSession Data Lake Object serves as the primary session container for reporting and analytics within Data Cloud. Platform Debug Logs are not intended for comprehensive observability reporting, while message-level objects do not represent the complete session structure.",
    "src": "Agentforce Specialist - Governance and Observability, Q14"
   },
   {
    "id": "afs-cb-284",
    "s": "gov",
    "q": "An Agentforce Specialist wants to build custom Data Cloud reports and dashboards for agent adoption and performance. Which data model should they use?",
    "o": [
     "Prompt Template Usage only.",
     "Platform Event Usage Metrics only.",
     "Agent Analytics data model objects, such as AIAgentSession and related interaction objects."
    ],
    "a": [
     2
    ],
    "e": "Custom reporting for Agentforce adoption and performance should be built using the Agent Analytics data model, including AIAgentSession and related interaction objects. These Data Cloud objects are specifically designed to support reporting on sessions, interactions, and overall agent performance. Prompt Template Usage measures only prompt activity, while Platform Event metrics are not the primary reporting model for Agentforce observability.",
    "src": "Agentforce Specialist - Governance and Observability, Q19"
   },
   {
    "id": "afs-cb-285",
    "s": "multi",
    "q": "Cosmic Enterprises has separate Employee Agents for IT Help, HR Support, and Procurement. Employees frequently choose the wrong agent—for example, asking the HR agent to reset a network password. Leadership wants a single entry point that understands user intent and automatically routes requests to the correct specialized capability. Which architecture should the Agentforce Specialist recommend?",
    "o": [
     "Add validation rules that block prompts when the selected agent's instructions do not match the request.",
     "Use a Single-Org Multi-Agent (SOMA) architecture with a central entry point that routes requests to specialized agents.",
     "Keep all agents separate and require users to confirm their department before each request."
    ],
    "a": [
     1
    ],
    "e": "A Single-Org Multi-Agent (SOMA) architecture provides one unified entry point within a Salesforce org. An orchestrating agent interprets the user's intent and delegates the request to the most appropriate specialized agent while preserving context throughout the interaction. This approach improves scalability, simplifies the user experience, and eliminates the need for users to determine which agent should handle their request. Validation rules merely block requests instead of intelligently routing them, while maintaining standalone agents still requires users to understand the underlying architecture.",
    "src": "Agentforce Specialist - Multi-Agent Orchestration, Q1"
   },
   {
    "id": "afs-cb-286",
    "s": "multi",
    "q": "Cosmic Financial Services is expanding from a single customer service agent to specialized Fraud, Loan Origination, and Billing agents. All agents operate within the same Salesforce organization, and leadership wants centralized governance with shared customer context. Which architecture best satisfies these requirements?",
    "o": [
     "Implement a Single-Org Multi-Agent (SOMA) architecture with a primary orchestrator agent.",
     "Use Model Context Protocol (MCP) to federate external third-party agents.",
     "Implement a Multi-Org Multi-Agent architecture using Agent-to-Agent (A2A)."
    ],
    "a": [
     0
    ],
    "e": "A Single-Org Multi-Agent architecture is designed for organizations operating multiple specialized agents within the same Salesforce org. A central orchestrator receives customer requests, preserves conversational context, and delegates work to the appropriate specialized agent. Using MCP addresses external tool connectivity rather than native multi-agent orchestration, while a multi-org approach introduces unnecessary complexity when all agents already reside within one Salesforce organization.",
    "src": "Agentforce Specialist - Multi-Agent Orchestration, Q2"
   },
   {
    "id": "afs-cb-287",
    "s": "multi",
    "q": "Cosmic Research uses both a third-party research agent and an Agentforce Service Agent. These agents must communicate across vendor platforms so research findings can be incorporated into customer service workflows. Which protocol is specifically designed for this type of agent communication?",
    "o": [
     "Generic Application Programming Interface (API)",
     "Agent-to-Agent (A2A)",
     "Model Context Protocol (MCP)"
    ],
    "a": [
     1
    ],
    "e": "The Agent-to-Agent (A2A) protocol is specifically designed to enable autonomous agents from different vendors or platforms to discover one another, exchange context, and collaborate on completing tasks. Generic APIs can integrate applications but are not purpose-built for agent collaboration, while MCP focuses on connecting AI applications to tools and resources rather than facilitating communication between autonomous agents.",
    "src": "Agentforce Specialist - Multi-Agent Orchestration, Q3"
   },
   {
    "id": "afs-cb-288",
    "s": "multi",
    "q": "Cosmic Freight operates an Agentforce customer service agent alongside a logistics partner's autonomous AI agent. When customers request shipment rerouting, the Agentforce agent must securely delegate work to the partner's agent. Which open standard supports this type of delegation?",
    "o": [
     "Agent-to-Agent (A2A) Protocol",
     "Model Context Protocol (MCP)",
     "OpenAPI Specification (OAS)"
    ],
    "a": [
     0
    ],
    "e": "The Agent-to-Agent (A2A) protocol enables autonomous agents to securely communicate, exchange context, and delegate work across organizational and vendor boundaries. It is specifically intended for scenarios where one AI agent collaborates directly with another AI agent. MCP connects AI systems to tools and services, while OpenAPI defines REST APIs but is not designed for autonomous agent collaboration.",
    "src": "Agentforce Specialist - Multi-Agent Orchestration, Q4"
   },
   {
    "id": "afs-cb-289",
    "s": "multi",
    "q": "Cosmic Retail uses Agentforce for customer service and a separate warehouse AI agent for logistics. The customer service agent must collaborate with the warehouse agent to coordinate shipment reroutes. Which open standard should be used?",
    "o": [
     "Agent-to-Agent (A2A) Protocol",
     "Advanced Data Retrieval Standard",
     "Model Context Protocol (MCP)"
    ],
    "a": [
     0
    ],
    "e": "The Agent-to-Agent (A2A) protocol enables AI agents running on different platforms to communicate and coordinate work. It supports cross-platform collaboration while allowing each agent to specialize in different business domains. MCP is intended for accessing external tools and context rather than coordinating work between autonomous agents. \"Advanced Data Retrieval\" is not an established multi-agent standard.",
    "src": "Agentforce Specialist - Multi-Agent Orchestration, Q5"
   },
   {
    "id": "afs-cb-294",
    "s": "multi",
    "q": "Cosmic Manufacturing wants AI applications to securely connect to multiple enterprise systems and developer resources without creating custom integrations for every new context source. What is the primary purpose of Model Context Protocol (MCP)?",
    "o": [
     "Standardize secure access to external tools, services, and context sources for AI applications.",
     "Replace Retrieval-Augmented Generation by storing enterprise data inside the LLM.",
     "Allow autonomous agents to negotiate task delegation directly with one another."
    ],
    "a": [
     0
    ],
    "e": "Model Context Protocol (MCP) provides a standardized mechanism for AI applications to securely connect with external tools, services, APIs, and contextual data sources. By adopting MCP, organizations avoid creating custom integrations for every new system while maintaining consistent access patterns. MCP does not replace Retrieval-Augmented Generation or store enterprise data inside model weights. Likewise, direct communication between autonomous agents is the responsibility of the Agent-to-Agent (A2A) protocol rather than MCP.",
    "src": "Agentforce Specialist - Multi-Agent Orchestration, Q10"
   },
   {
    "id": "afs-cb-295",
    "s": "multi",
    "q": "Cosmic Legal is building an Agentforce agent that must call a partner's DocClassify API to analyze legal filings and return structured JSON results. The company wants a vendor-agnostic approach that allows the agent to: Discover the external service at runtime. Understand the service's schema and authentication requirements. Invoke the service without hard-coded integrations. Which capability should the Agentforce Specialist recommend?",
    "o": [
     "Agent API",
     "Agent-to-Agent (A2A) Protocol",
     "Model Context Protocol (MCP)"
    ],
    "a": [
     2
    ],
    "e": "Model Context Protocol (MCP) is an open, vendor-agnostic standard that enables AI applications and agents to securely discover, understand, and invoke external tools, APIs, services, and data sources at runtime. MCP allows an agent to inspect a service's available operations, schema, and authentication requirements without relying on hard-coded endpoints or custom integrations. In this scenario, the DocClassify service functions as an external tool rather than another autonomous agent. MCP is therefore the appropriate protocol because it standardizes tool discovery and invocation while supporting flexible integration with enterprise services. The Agent-to-Agent (A2A) protocol is designed for communication and collaboration between autonomous AI agents rather than connecting to external APIs. Likewise, Agent API enables external applications to invoke an Agentforce agent but does not provide runtime discovery and invocation of third-party services.",
    "src": "Agentforce Specialist - Multi-Agent Orchestration, Q11"
   },
   {
    "id": "afs-cb-296",
    "s": "prompt",
    "q": "An Agentforce Specialist at Cosmic Electronics needs to create a prompt template to populate a custom field called Latest Cases Summary on the Account object. The field should display information from the five most recently opened Casesassociated with the Account. What is the best method to gather this data to ground the prompt template?",
    "o": [
     "Use a record merge field.",
     "Build a Flow to retrieve the Cases.",
     "Use a related list merge field."
    ],
    "a": [
     1
    ],
    "e": "A Flow should be created to retrieve the five most recently opened Cases associated with the Account. The Flow can then expose the results through a Flow merge field, allowing the prompt template to ground its response using the required records. A related list merge field can retrieve related records but cannot selectively return only the five most recent Cases. A record merge field retrieves values from a single record rather than a filtered collection of related records.",
    "src": "Agentforce Specialist - Prompt Engineering, Q1"
   },
   {
    "id": "afs-cb-297",
    "s": "prompt",
    "q": "Cosmic Electronics is exploring public generative AI models to assist its sales and service teams. Users find it difficult and time-consuming to write prompts manually for every interaction. Which feature should the Agentforce Specialist recommend?",
    "o": [
     "Einstein Next Best Action",
     "Agentforce",
     "Prompt Builder"
    ],
    "a": [
     2
    ],
    "e": "Prompt Builder enables administrators to create reusable prompt templates that standardize prompts across multiple use cases. These templates improve consistency, reduce manual effort, and can be reused across workflows and Salesforce experiences. Agentforce provides conversational AI experiences but is not primarily responsible for managing reusable prompt templates. Einstein Next Best Action recommends business actions rather than generating standardized prompts.",
    "src": "Agentforce Specialist - Prompt Engineering, Q2"
   },
   {
    "id": "afs-cb-298",
    "s": "prompt",
    "q": "Cosmic Electronics wants support managers to generate a consistent draft bulletin about upcoming products using Salesforce context and approved instructions. Which use case is appropriate for Prompt Builder?",
    "o": [
     "Generate a draft bulletin post about upcoming products.",
     "Forecast case volume from historical trends.",
     "Calculate a performance score for each support agent."
    ],
    "a": [
     0
    ],
    "e": "Prompt Builder is designed for reusable generative text scenarios such as drafting newsletters, bulletins, emails, summaries, and other written communications grounded in Salesforce data. Forecasting and performance scoring are analytics or predictive use cases rather than prompt-template generation scenarios.",
    "src": "Agentforce Specialist - Prompt Engineering, Q3"
   },
   {
    "id": "afs-cb-299",
    "s": "prompt",
    "q": "A support manager asks what Prompt Builder is primarily used for.",
    "o": [
     "Create reusable prompt templates for consistent generative AI responses grounded in business context.",
     "Provide real-time translation for support calls.",
     "Generate Apex code prompts only."
    ],
    "a": [
     0
    ],
    "e": "Prompt Builder enables administrators to create and manage reusable prompt templates that generate consistent AI responses using Salesforce data and business context as grounding. It is not a translation product and is not limited to generating Apex code.",
    "src": "Agentforce Specialist - Prompt Engineering, Q4"
   },
   {
    "id": "afs-cb-300",
    "s": "prompt",
    "q": "Cosmic Resorts wants to generate personalized travel itineraries for guests based on previous stays, preferences, and special requests. The itinerary should appear only on the Contact record. Which feature should be recommended?",
    "o": [
     "Agentforce (Default)",
     "Prompt Builder",
     "Model Builder"
    ],
    "a": [
     1
    ],
    "e": "A Field Generation Prompt Template built in Prompt Builder can populate a field directly on the Contact record using CRM data and prompt instructions. Users generate the itinerary directly from the record page while maintaining the desired user experience. Agentforce could generate an itinerary conversationally, but the requirement is specifically for a record-level field experience. Model Builder is intended for custom AI model development rather than text generation from Salesforce records.",
    "src": "Agentforce Specialist - Prompt Engineering, Q5"
   },
   {
    "id": "afs-cb-304",
    "s": "prompt",
    "q": "An Agentforce Specialist created a Sales Email prompt template and is preparing to activate it. Which statement correctly describes prompt template version management?",
    "o": [
     "Multiple versions of the same template can be active simultaneously.",
     "Activating a prompt template version makes that version immutable.",
     "Creating a new version automatically activates it."
    ],
    "a": [
     1
    ],
    "e": "Once a prompt template version is activated, that version becomes immutable, ensuring stable and auditable behavior. Future changes require creating and activating a new version. Only one version should be active at a time, and creating a new version does not activate it automatically.",
    "src": "Agentforce Specialist - Prompt Engineering, Q9"
   },
   {
    "id": "afs-cb-305",
    "s": "prompt",
    "q": "A data scientist must manage models in Einstein Studio and create prompt templates in Prompt Builder. Which permission-set combination should be assigned?",
    "o": [
     "Prompt Template Admin + Data Cloud Admin",
     "Prompt Template User + Data Cloud Admin",
     "Prompt Template Manager + Data Cloud Admin"
    ],
    "a": [
     2
    ],
    "e": "Prompt Template Manager provides access to create and manage prompt templates, while Data Cloud Admin supports administrative capabilities within Data Cloud and Einstein Studio. Prompt Template User supports template execution rather than authoring, and Prompt Template Admin is not the current permission-set name used for Prompt Builder.",
    "src": "Agentforce Specialist - Prompt Engineering, Q10"
   },
   {
    "id": "afs-cb-306",
    "s": "prompt",
    "q": "Cosmic Electronics has an active standard prompt template that does not fully meet business requirements. The template is not overridable. How should the Agentforce Specialist customize it?",
    "o": [
     "Use Save as a New Version in Prompt Builder.",
     "Use Save as a New Template in Prompt Builder.",
     "Use Clone Template in Prompt Builder."
    ],
    "a": [
     1
    ],
    "e": "For non-overridable standard prompt templates, Salesforce recommends using Save as a New Template. This creates a new custom template based on the standard template while preserving the original for future use. Only overridable templates support creating new versions. \"Clone Template\" is not the supported Prompt Builder option for this scenario.",
    "src": "Agentforce Specialist - Prompt Engineering, Q11"
   },
   {
    "id": "afs-cb-307",
    "s": "prompt",
    "q": "Cosmic Media wants a small AI governance team to create, edit, and activate prompt templates. Sales representatives should only execute approved templates. Which permission model should be used?",
    "o": [
     "Assign Prompt Template Manager to the governance team and Prompt Template User to sales representatives.",
     "Assign Prompt Template User to the governance team and no prompt permissions to sales representatives.",
     "Assign Prompt Template Manager to every user."
    ],
    "a": [
     0
    ],
    "e": "Following the principle of least privilege, Prompt Template Manager should be assigned only to users responsible for creating and maintaining templates, while Prompt Template User allows business users to execute approved templates without administrative capabilities. Giving all users manager permissions unnecessarily expands administrative access.",
    "src": "Agentforce Specialist - Prompt Engineering, Q12"
   },
   {
    "id": "afs-cb-309",
    "s": "prompt",
    "q": "Cosmic Manufacturing saved a new Flex Prompt Template and built a Flow that should invoke it. The template does not appear among the available Prompt Template actions. What should the Agentforce Specialist verify first?",
    "o": [
     "The prompt template has been activated.",
     "A new custom object was created.",
     "The Flow runs in System Context."
    ],
    "a": [
     0
    ],
    "e": "Only activated prompt templates are exposed as invocable Prompt Template actions within Flow Builder. If the template remains in Draft status, it will not appear for selection. Custom objects and Flow execution context do not determine whether the template is available.",
    "src": "Agentforce Specialist - Prompt Engineering, Q14"
   },
   {
    "id": "afs-cb-310",
    "s": "prompt",
    "q": "Cosmic Pharmaceuticals has an active prompt template that summarizes an Account together with a confidential Clinical Notes field. A sales representative can execute the template but cannot see the Clinical Notes value. What explains this behavior?",
    "o": [
     "Prompt template execution respects object, field, and record security.",
     "Activating another template version exposes the field.",
     "Prompt Template Manager bypasses field-level security."
    ],
    "a": [
     0
    ],
    "e": "Prompt Builder always respects Salesforce security. Users may execute a prompt template while still being unable to access fields they lack permission to view. The missing field therefore remains unavailable during prompt grounding. Neither activating another version nor assigning Prompt Template Manager bypasses Salesforce object permissions, field-level security, or sharing.",
    "src": "Agentforce Specialist - Prompt Engineering, Q15"
   },
   {
    "id": "afs-cb-311",
    "s": "prompt",
    "q": "A sales manager wants AI-generated content to populate a custom Account field. Which prompt template type and page capability are required?",
    "o": [
     "Field Summary with Dynamic Fields.",
     "Flex Prompt Template with Dynamic Forms.",
     "Field Generation Prompt Template with Dynamic Forms enabled on the Lightning Record Page."
    ],
    "a": [
     2
    ],
    "e": "Field Generation Prompt Templates are specifically designed to populate Salesforce record fields using AI-generated content. The Lightning Record Page must also use Dynamic Forms to support the AI-enabled field experience. Flex Prompt Templates support broader custom scenarios but are not intended for the standard field-generation user interface.",
    "src": "Agentforce Specialist - Prompt Engineering, Q16"
   },
   {
    "id": "afs-cb-312",
    "s": "prompt",
    "q": "An Agentforce Specialist wants to verify how a custom prompt template will be processed. How does the Resolved Prompt section help?",
    "o": [
     "It displays the LLM's generated response.",
     "It displays the complete prompt after merge fields have been resolved and before it is processed by the Einstein Trust Layer.",
     "It displays masking details for every merge field."
    ],
    "a": [
     1
    ],
    "e": "The Resolved Prompt shows exactly what Prompt Builder sends through the Einstein Trust Layer after merge fields have been resolved using Salesforce data. This allows administrators to verify the final prompt before it reaches the LLM. Generated responses appear separately, and masking details are not the primary purpose of the Resolved Prompt view.",
    "src": "Agentforce Specialist - Prompt Engineering, Q17"
   },
   {
    "id": "afs-cb-313",
    "s": "prompt",
    "q": "An Agentforce Specialist wants to create a reusable prompt template for Sales and Service teams. Which sequence best reflects the Prompt Builder process?",
    "o": [
     "Create Data Cloud Flows, write Apex, deploy models, then create the prompt.",
     "Select a predefined template, test once, and assign it directly to an action.",
     "Select the template type, write instructions, add grounding resources, choose a model, test using sample records, then activate the approved version."
    ],
    "a": [
     2
    ],
    "e": "The standard Prompt Builder workflow consists of: Selecting the appropriate template type. Writing prompt instructions. Adding grounding resources. Choosing a supported model configuration. Testing with representative data. Activating the approved version. This sequence supports iterative development and controlled deployment.",
    "src": "Agentforce Specialist - Prompt Engineering, Q18"
   },
   {
    "id": "afs-cb-314",
    "s": "prompt",
    "q": "An Agentforce Specialist grounds a prompt template using the Account Name field. How will the merge field appear?",
    "o": [
     "Resource:Account.Name",
     "Input:Account.Name",
     "Field:Account.Name"
    ],
    "a": [
     1
    ],
    "e": "Prompt Builder represents record merge fields using the format: Input:Object.Field For the Account Name field, the merge field appears as: Input:Account.Name",
    "src": "Agentforce Specialist - Prompt Engineering, Q19"
   },
   {
    "id": "afs-cb-315",
    "s": "prompt",
    "q": "Cosmic Solutions wants prompt templates to combine Data 360 Data Model Objects (DMOs) with Salesforce CRM data. Which capability creates these relationships?",
    "o": [
     "Data Cloud Enrichments",
     "Individual Retrievers",
     "Template-Triggered Prompt Flow only"
    ],
    "a": [
     0
    ],
    "e": "Data Cloud Enrichments establish relationships between Data 360 DMOs and Salesforce CRM objects, allowing Prompt Builder to ground prompts using unified customer data. Retrievers return indexed content but do not establish object relationships. Prompt-triggered Flows can contribute grounding data but rely on Data Cloud relationships already being configured.",
    "src": "Agentforce Specialist - Prompt Engineering, Q20"
   },
   {
    "id": "afs-cb-317",
    "s": "prompt",
    "q": "An Agentforce Specialist is configuring a Field Generation prompt template for the Account object and wants to include related Contact information. Which grounding technique should be used?",
    "o": [
     "Record Merge Field",
     "Apex Merge Field",
     "Related List Merge Field"
    ],
    "a": [
     2
    ],
    "e": "A Related List Merge Field is specifically designed to ground prompt templates using related Salesforce records. In this scenario, the Account → Contacts related list supplies the information needed by the prompt. Record Merge Fields retrieve fields from the current record only, while Apex Merge Fields are intended for more advanced programmatic retrieval scenarios.",
    "src": "Agentforce Specialist - Prompt Engineering, Q22"
   },
   {
    "id": "afs-cb-318",
    "s": "prompt",
    "q": "Cosmic Furniture wants a prompt template to include data returned from an external REST API. How should the API response be incorporated into the prompt?",
    "o": [
     "Create a Flow that performs the API callout and uses Add Prompt Instructions to add the response to the prompt.",
     "Add an External Service merge field directly to the prompt template.",
     "Add a JSON merge field directly to the prompt template."
    ],
    "a": [
     0
    ],
    "e": "The supported approach is to use a Template-Triggered Prompt Flow that performs the REST callout and injects the returned data into the prompt using Add Prompt Instructions. This allows external data to become part of the grounded prompt during execution. Prompt Builder does not support direct External Service or generic JSON merge fields for importing REST responses.",
    "src": "Agentforce Specialist - Prompt Engineering, Q23"
   },
   {
    "id": "afs-cb-319",
    "s": "prompt",
    "q": "Cosmic Insurance is creating an Account handoff summary. The prompt should include: High-priority Cases Open Cases only Cases created within the last 14 days A calculated count of affected policies Which grounding technique best satisfies these requirements?",
    "o": [
     "Use a prompt-triggered Flow that filters Cases, performs calculations, and returns the results as prompt instructions.",
     "Use only an Account Record Merge Field.",
     "Use Retrieval-Augmented Generation (RAG) over policy documents."
    ],
    "a": [
     0
    ],
    "e": "A Template-Triggered Prompt Flow is the appropriate solution when prompt grounding requires filtering, calculations, or data transformation before generation. The Flow can retrieve only qualifying Cases, calculate policy counts, and return exactly the information required. Record Merge Fields cannot perform filtering or calculations, and RAG is intended for unstructured content rather than transactional CRM filtering.",
    "src": "Agentforce Specialist - Prompt Engineering, Q24"
   },
   {
    "id": "afs-cb-320",
    "s": "prompt",
    "q": "Cosmic Fitness wants to generate personalized sales emails using customer assets, nearby trade shows, and tone-and-voice guidance stored in Salesforce. How should the required data be retrieved?",
    "o": [
     "Add Record Merge Fields directly to the prompt.",
     "Invoke a Flow triggered by the prompt template.",
     "Create a Flex Prompt Template that receives free-text input."
    ],
    "a": [
     1
    ],
    "e": "A Template-Triggered Prompt Flow can retrieve complex Salesforce data such as assets, nearby trade shows, and stored tone-and-voice guidance. The Flow then exposes this information through Flow merge fields for prompt grounding. Record Merge Fields cannot easily retrieve complex, filtered collections of related data, while free-text inputs are intended for user-supplied information rather than Salesforce records.",
    "src": "Agentforce Specialist - Prompt Engineering, Q25"
   },
   {
    "id": "afs-cb-325",
    "s": "prompt",
    "q": "Cosmic Care Health is designing a Flex Prompt Template to help support representatives respond to sensitive patient billing complaints. Responses should be empathetic, reassuring, concise, and solution-oriented. Which prompt element best supports this requirement?",
    "o": [
     "Instruct the LLM to role-play as a compassionate support representative with a clearly defined goal.",
     "Include billing keywords and error codes only.",
     "Supply historical case comments without explicit instructions."
    ],
    "a": [
     0
    ],
    "e": "Providing the LLM with a clearly defined role, goal, and tone helps produce consistent responses that match the organization's desired communication style. Explicit persona instructions are a Prompt Engineering best practice. Keywords alone provide insufficient behavioral guidance, while relying entirely on historical conversations leaves the desired tone and structure ambiguous.",
    "src": "Agentforce Specialist - Prompt Engineering, Q30"
   },
   {
    "id": "afs-cb-326",
    "s": "prompt",
    "q": "Cosmic Service Solutions is rolling out a new generative AI initiative using Prompt Builder. The governance team wants to understand limitations that may affect the use of Field Generation and Flex prompt templates. Which Prompt Builder limitation should the Agentforce Specialist be aware of?",
    "o": [
     "Creating or updating a prompt template is not tracked in the Setup Audit Trail.",
     "Field Generation prompt templates can be created only for custom objects.",
     "Flex prompt templates automatically package their Flows and Apex classes during deployment."
    ],
    "a": [
     0
    ],
    "e": "Prompt Builder configuration changes are not recorded in the Salesforce Setup Audit Trail. Organizations should therefore rely on release management, documentation, and deployment governance processes to track prompt template changes. Field Generation templates work with both standard and custom objects, and Flex templates do not automatically package related metadata such as Flows or Apex classes.",
    "src": "Agentforce Specialist - Prompt Engineering, Q31"
   },
   {
    "id": "afs-cb-327",
    "s": "prompt",
    "q": "A developer built a Lightning Web Component that must invoke a reusable prompt template to generate social media posts using campaign information, brand guidelines, and audience inputs. Which prompt template type should be used?",
    "o": [
     "Flex",
     "Field Generation",
     "Record Summary"
    ],
    "a": [
     0
    ],
    "e": "A Flex Prompt Template is intended for highly customizable use cases and can be invoked from custom code, Lightning Web Components, Flows, and other automation. It accepts varied inputs and supports complex business scenarios. Field Generation is designed for populating Salesforce record fields, while Record Summary generates summaries of Salesforce records rather than custom content experiences.",
    "src": "Agentforce Specialist - Prompt Engineering, Q32"
   },
   {
    "id": "afs-cb-328",
    "s": "prompt",
    "q": "A sales enablement manager wants Prompt Builder to generate follow-up emails after product demonstrations. The email should: Restate customer needs. Highlight two or three relevant benefits. End with a clear call to action. Use simple conversational language without technical jargon. Which prompt template best follows Salesforce prompt design best practices?",
    "o": [
     "A loosely structured template with no response-length restrictions and additional sales tips.",
     "A prompt that clearly defines the role, task, context, constraints, and instructions while limiting the output to only the email body.",
     "A template that asks the LLM to explain why it structured the email as it did."
    ],
    "a": [
     1
    ],
    "e": "Salesforce recommends prompts that clearly define: The role of the LLM. The task to perform. Relevant context. Explicit constraints (tone, length, style). Clear instructions regarding exactly what should be returned. Restricting the output to only the email body improves consistency and avoids unnecessary reasoning or commentary.",
    "src": "Agentforce Specialist - Prompt Engineering, Q33"
   },
   {
    "id": "afs-cb-332",
    "s": "prompt",
    "q": "Cosmic Hardware wants users to enter a sales order number on a custom Salesforce screen and receive an AI-generated order summary from an existing prompt template. Which solution should be implemented?",
    "o": [
     "Build a Screen Flow that invokes a Prompt Template Flow Action.",
     "Build a Template-Triggered Prompt Flow that invokes Add Prompt Instructions.",
     "Build a Record-Triggered Flow that invokes Prompt Response."
    ],
    "a": [
     0
    ],
    "e": "A Screen Flow provides the user interface for collecting the sales order number and can invoke an activated Prompt Template through the Prompt Template Action. This is the recommended approach for interactive Salesforce experiences. Template-Triggered Prompt Flows contribute grounding information during prompt execution, while Record-Triggered Flows respond to database changes rather than user interactions.",
    "src": "Agentforce Specialist - Prompt Engineering, Q37"
   },
   {
    "id": "afs-cb-333",
    "s": "prompt",
    "q": "Cosmic Furniture wants AI to populate a dynamic form field with an editable product description so users can review and modify the content before saving it. Which prompt template type should be created?",
    "o": [
     "Flex",
     "Field Generation",
     "Record Summary"
    ],
    "a": [
     1
    ],
    "e": "Field Generation Prompt Templates populate editable Salesforce fields using AI-generated content while maintaining a human-in-the-loop review process. Users may inspect and modify the generated content before saving the record. Flex templates generally automate broader processes, while Record Summary templates generate summaries rather than editable field content.",
    "src": "Agentforce Specialist - Prompt Engineering, Q38"
   },
   {
    "id": "afs-cb-336",
    "s": "prompt",
    "q": "Cosmic Privacy is configuring Data Masking in the Einstein Trust Layer before enabling generative AI features for support agents. What can the Agentforce Specialist configure in this area?",
    "o": [
     "Encryption keys used to mask and unmask data.",
     "Privacy data entities that should be masked.",
     "User profiles that are exempt from masking."
    ],
    "a": [
     1
    ],
    "e": "Data Masking within the Einstein Trust Layer is configured by identifying the privacy data entities (such as sensitive personal information) that should be detected and masked before prompts are processed by the large language model. The feature is designed to protect sensitive information during prompt execution. It is not used to configure encryption keys or exempt particular user profiles from masking.",
    "src": "Agentforce Specialist - Prompt Engineering, Q41"
   },
   {
    "id": "afs-cb-337",
    "s": "prompt",
    "q": "Cosmic Lights wants to send personalized marketing emails that recommend products matching each customer's interests. What should the Agentforce Specialist recommend?",
    "o": [
     "Create a Flex Prompt Template that uses Apex to generate the email.",
     "Create a Sales Email Prompt Template grounded in customer interests and preferences.",
     "Build a custom model using Model Builder."
    ],
    "a": [
     1
    ],
    "e": "A Sales Email Prompt Template is specifically designed to generate personalized customer emails using Salesforce data such as customer interests, preferences, and previous interactions. Users can invoke the template directly from supported email experiences such as Draft with Einstein. Using Apex or Model Builder introduces unnecessary complexity for a standard sales email generation scenario.",
    "src": "Agentforce Specialist - Prompt Engineering, Q42"
   },
   {
    "id": "afs-cb-339",
    "s": "prompt",
    "q": "Cosmic Training has used a Flex Prompt Template for several months and now wants it to accept a PDF resource for analysis. What should the specialist do?",
    "o": [
     "Reindex the existing template.",
     "Add the PDF as a new resource within the existing Flex Prompt Template.",
     "Delete the template and recreate it."
    ],
    "a": [
     1
    ],
    "e": "Flex Prompt Templates can be extended by adding new Resources within Prompt Builder. The existing template does not need to be recreated simply to support an additional PDF resource. Reindexing is unrelated to adding template resources.",
    "src": "Agentforce Specialist - Prompt Engineering, Q44"
   },
   {
    "id": "afs-cb-340",
    "s": "prompt",
    "q": "Cosmic Solutions is configuring an Account-based prompt template that includes several related lists. Which consideration should the Agentforce Specialist understand?",
    "o": [
     "The text encoding can be selected for each related list.",
     "Prompt Builder limits the number of related-list merge fields that can be included.",
     "Related lists can be rendered as XML or JSON."
    ],
    "a": [
     1
    ],
    "e": "Prompt Builder places limits on the number of Related List Merge Fields that can be included in a prompt. Administrators should therefore include only the related lists necessary to accomplish the business objective. Prompt Builder does not expose encoding or XML/JSON rendering options for related-list merge fields.",
    "src": "Agentforce Specialist - Prompt Engineering, Q45"
   },
   {
    "id": "afs-cb-341",
    "s": "prompt",
    "q": "Cosmic Products wants a reusable AI-generated overview of Product records for marketing reviewers. The content should describe the Product using current Salesforce data but should not populate a field or generate an email. Which prompt template type should be used?",
    "o": [
     "Sales Email",
     "Field Generation",
     "Record Summary"
    ],
    "a": [
     2
    ],
    "e": "A Record Summary Prompt Template is designed to generate summaries or overviews of Salesforce records. This matches the requirement to generate reusable Product summaries without writing into a field or composing an email. Sales Email templates generate emails, while Field Generation templates populate editable Salesforce fields.",
    "src": "Agentforce Specialist - Prompt Engineering, Q46"
   },
   {
    "id": "afs-cb-343",
    "s": "prompt",
    "q": "Cosmic Secure requires one customer-service prompt to always use an approved Amazon Bedrock model rather than the default OpenAI model. How should this routing be configured?",
    "o": [
     "Configure Data 360 Private Connect.",
     "Register the model as a BYOLLM model and explicitly select it for the Prompt Template.",
     "Restrict metadata permissions for default LLMs."
    ],
    "a": [
     1
    ],
    "e": "Organizations can register approved external models through Bring Your Own LLM (BYOLLM) and then explicitly assign those models to individual Prompt Templates. This ensures prompts execute against the approved model rather than the default provider. Private Connect addresses networking, while metadata permissions do not control Prompt Template model routing.",
    "src": "Agentforce Specialist - Prompt Engineering, Q48"
   },
   {
    "id": "afs-cb-346",
    "s": "prompt",
    "q": "An Agentforce Specialist at Cosmic Furniture is creating a prompt template to generate tailored follow-up emails for customers interested in furniture customization services. The emails must strictly follow company messaging guidelines, use only Opportunity information, and include a clear call to action. How should the Agentforce Specialist format the instructions in the prompt template?",
    "o": [
     "Surround the instructions with triple quotes (\"\"\") in a separate Instructions section.",
     "Ensure all Opportunity merge fields are defined.",
     "Surround the instructions with square brackets ([])."
    ],
    "a": [
     0
    ],
    "e": "Salesforce recommends placing prompt instructions in a dedicated Instructions: section and surrounding them with triple quotes (\"\"\"). This clearly separates instructions from grounding context and helps the LLM consistently follow the required business guidance. Merge fields provide data but do not structure instructions, and square brackets are not the supported syntax for Prompt Builder instructions.",
    "src": "Agentforce Specialist - Prompt Engineering, Q51"
   },
   {
    "id": "afs-cb-347",
    "s": "prompt",
    "q": "Cosmic Energy wants its Account summary prompt to use Salesforce record data so generated responses reflect current customer information instead of relying on general model knowledge. Which Einstein Trust Layer capability supports this?",
    "o": [
     "Data Masking",
     "Prompt Defense",
     "Dynamic Grounding"
    ],
    "a": [
     2
    ],
    "e": "Dynamic Grounding injects trusted Salesforce business data into prompts before they are processed by the LLM. This allows generated responses to reflect current CRM information instead of relying solely on the model's general knowledge. Data Masking protects sensitive information, while Prompt Defense protects against prompt injection and unsafe prompt behavior.",
    "src": "Agentforce Specialist - Prompt Engineering, Q52"
   },
   {
    "id": "afs-cb-348",
    "s": "prompt",
    "q": "Cosmic Software Solutions wants a prompt template that uses a related list from the current User record. Which consideration is valid?",
    "o": [
     "User related lists require View All Data.",
     "User related lists are not supported in Prompt Builder.",
     "User related lists must appear on the User page layout."
    ],
    "a": [
     1
    ],
    "e": "Prompt Builder currently does not support User related lists as grounding resources. Neither page layout configuration nor elevated permissions change this limitation. Adding related lists to the page layout or granting View All Data does not enable unsupported Prompt Builder functionality.",
    "src": "Agentforce Specialist - Prompt Engineering, Q53"
   },
   {
    "id": "afs-cb-349",
    "s": "prompt",
    "q": "Cosmic Sales created a prompt template grounded with Account Notes and related Opportunities. It succeeds for small Accounts but exceeds token limits for large Accounts. What should the specialist review?",
    "o": [
     "The selected model's limits compared with the total size of the prompt and grounding data.",
     "Whether grounding queries use OFFSET.",
     "The Einstein Trust Layer token limit setting."
    ],
    "a": [
     0
    ],
    "e": "The total prompt—including instructions and all grounding data—must fit within the context window supported by the selected LLM. Large Accounts may contribute substantially more grounded data, causing the assembled prompt to exceed model limits. OFFSET does not reduce prompt size automatically, and the Trust Layer does not define the model's context window.",
    "src": "Agentforce Specialist - Prompt Engineering, Q54"
   },
   {
    "id": "afs-cb-350",
    "s": "prompt",
    "q": "Cosmic Bank has approved only a limited set of Large Language Models for use in Prompt Builder. How should the specialist prevent builders from selecting unapproved models?",
    "o": [
     "Create an Attribute-Based Access Control policy.",
     "Enable only the approved models in Model Provider configuration.",
     "Add a system instruction stating that only approved models should be used."
    ],
    "a": [
     1
    ],
    "e": "Model availability should be governed through Model Provider configuration in Einstein Setup. By enabling only approved models, administrators prevent builders from selecting unsupported providers when creating prompt templates. Policies and prompt instructions do not control which models are available for selection.",
    "src": "Agentforce Specialist - Prompt Engineering, Q55"
   },
   {
    "id": "afs-cb-352",
    "s": "prompt",
    "q": "Cosmic Support is building a prompt template that should extract only: Customer Name Phone Number Case Number The response must contain no greetings or additional explanations. How should the prompt be structured?",
    "o": [
     "Ask the LLM to extract only the important information.",
     "Tell the LLM to use name-value pairs without examples.",
     "Provide explicit output instructions together with examples of the desired format."
    ],
    "a": [
     2
    ],
    "e": "Structured extraction tasks benefit from explicit output instructions combined with examples showing the exact format expected. This reduces extra conversational text and improves consistency across responses. General instructions or simple name-value requests are less precise and more likely to produce inconsistent output.",
    "src": "Agentforce Specialist - Prompt Engineering, Q57"
   },
   {
    "id": "afs-cb-356",
    "s": "prompt",
    "q": "An Agentforce Specialist at Cosmic Solutions wants to test a prompt template using a different available LLM configuration in Prompt Builder. What should the specialist consider?",
    "o": [
     "Users can select any external model version at runtime regardless of organization-level controls.",
     "Prompt Builder can use supported standard or custom model configurations that are available to the organization and not blocked by model-access controls.",
     "The model configuration must be written directly into the prompt text."
    ],
    "a": [
     1
    ],
    "e": "Prompt Builder can use supported standard or custom model configurations that have been made available within the Salesforce organization. Model selection remains subject to the organization's model-provider settings and access controls. Users cannot bypass organization-level restrictions to select arbitrary external models. Likewise, the model is selected through Prompt Builder configuration rather than by adding model details to the natural-language prompt.",
    "src": "Agentforce Specialist - Prompt Engineering, Q61"
   },
   {
    "id": "afs-cb-357",
    "s": "prompt",
    "q": "Cosmic Health needs a Flex Prompt Template to create case handoff notes. Every response must: Include the headings Summary, Evidence, and Next Step Remain under 120 words Exclude internal reasoning How should the prompt be written?",
    "o": [
     "Ask for a helpful handoff note and allow the model to choose the format and length.",
     "Clearly state the role, task, relevant context, exact headings, length limit, and output-only requirement.",
     "Increase the temperature and repeat the request until the output is acceptable."
    ],
    "a": [
     1
    ],
    "e": "The most reliable approach is to provide clear and explicit instructions covering the role, task, context, required structure, word limit, and output constraints. Naming the exact headings and specifying that only the final output should be returned gives the model a precise and testable response format. A vague request leaves too much discretion to the model, while increasing temperature produces more variation rather than greater consistency.",
    "src": "Agentforce Specialist - Prompt Engineering, Q62"
   },
   {
    "id": "afs-cb-359",
    "s": "deploy",
    "q": "Cosmic Solutions wants to ensure its Agentforce agents are trustworthy and reliable before launching them into production. The company needs to efficiently test a large number of customer utterances. Which approach should the Agentforce Specialist recommend?",
    "o": [
     "Thoroughly test the agent using the Conversation Preview panel in Agent Builder.",
     "Test the utterances directly in the Large Language Model's user interface.",
     "Use Agentforce Testing Center to create and execute batch tests from a CSV file."
    ],
    "a": [
     2
    ],
    "e": "Agentforce Testing Center is designed for large-scale, repeatable testing. By importing a structured CSV containing representative customer utterances and expected outcomes, administrators can efficiently validate routing, action selection, and response quality before deployment. Although Conversation Preview is valuable for quick interactive testing, it is not practical for validating hundreds of utterances. Likewise, testing directly against an LLM does not accurately represent the behavior of an Agentforce agent operating within Salesforce.",
    "src": "Agentforce Specialist - Testing Deployment and Maintenance, Q1"
   },
   {
    "id": "afs-cb-360",
    "s": "deploy",
    "q": "An Agentforce Specialist plans to execute batch tests against an agent capable of creating and updating Salesforce records. Which consideration is most important?",
    "o": [
     "Testing templates must be plain-text files.",
     "Testing Center limits execution to five jobs every five hours.",
     "Execute the tests in a sandbox or non-production environment because agent actions may modify CRM data."
    ],
    "a": [
     2
    ],
    "e": "If an agent executes actions that create, update, or delete Salesforce records, testing should occur in a sandbox or another isolated environment. This prevents unintended changes to production CRM data while still allowing realistic testing. Testing Center supports structured input rather than plain-text scenarios, and arbitrary execution limits are not the primary consideration in this scenario.",
    "src": "Agentforce Specialist - Testing Deployment and Maintenance, Q2"
   },
   {
    "id": "afs-cb-364",
    "s": "deploy",
    "q": "Cosmic Footwear created an Agentforce Sales Agent whose Planner Bundle references a BYOLLM model named Cosmic_Product_LLM. Deployment to production fails because the model cannot be found. What should the developer do?",
    "o": [
     "Ensure the BYOLLM model configuration exists in production and deploy the Planner Bundle together with all required dependencies.",
     "Deploy only the EinsteinAiPlannerBundle metadata because BYOLLM models are created automatically.",
     "Remove the BYOLLM reference because custom models cannot be used in production."
    ],
    "a": [
     0
    ],
    "e": "Planner Bundles that reference Bring Your Own LLM (BYOLLM) configurations require those model configurations to already exist in the target production environment. Administrators must also deploy all dependent metadata to ensure the Planner Bundle functions correctly. Salesforce does not automatically create BYOLLM configurations during deployment.",
    "src": "Agentforce Specialist - Testing Deployment and Maintenance, Q6"
   },
   {
    "id": "afs-cb-366",
    "s": "deploy",
    "q": "Cosmic Health Systems plans to validate a new Agentforce agent using Testing Center while avoiding changes to live CRM data. Which testing environment should be used?",
    "o": [
     "Individual Developer Edition orgs.",
     "Production with a small batch of tests.",
     "A sandbox that is regularly refreshed from production."
    ],
    "a": [
     2
    ],
    "e": "A sandbox refreshed from production provides realistic configuration and representative business data while protecting live customer records from unintended updates during testing. Developer Edition organizations rarely mirror production accurately, while executing tests in production introduces unnecessary business risk.",
    "src": "Agentforce Specialist - Testing Deployment and Maintenance, Q8"
   },
   {
    "id": "afs-cb-367",
    "s": "deploy",
    "q": "Cosmic Electronics created a custom Check Order Status Agent Action. The team wants to validate that: The action is selected correctly for many different customer phrasings. The action instructions are optimized before production deployment. What approach should be taken?",
    "o": [
     "Write lengthy instructions and manually test a few conversations.",
     "Write concise, purpose-focused instructions and validate them using Testing Center with representative and AI-generated utterances.",
     "Launch immediately and evaluate production conversations later."
    ],
    "a": [
     1
    ],
    "e": "Effective Agent Actions should contain clear, concise instructions describing exactly when the action should be used. Testing Center can then validate routing across hundreds of representative and AI-generated utterances, helping administrators confirm consistent action selection before deployment. Manual testing and post-production monitoring provide far less comprehensive validation.",
    "src": "Agentforce Specialist - Testing Deployment and Maintenance, Q9"
   },
   {
    "id": "afs-cb-369",
    "s": "deploy",
    "q": "Cosmic Marketing is preparing a seasonal campaign Prompt Template. Version 6 contains major content updates that are still under review. Meanwhile, the legal team requests a small disclaimer correction to the currently active version and wants it published immediately. What should the Agentforce Specialist do to preserve the ongoing Version 6 work?",
    "o": [
     "Save the in-progress Version 6 work, then publish the disclaimer correction as a separate new version.",
     "Copy Version 6 into an external document, overwrite the template, and rebuild Version 6 later.",
     "Duplicate the Prompt Template, deploy the duplicate, and delete the original."
    ],
    "a": [
     0
    ],
    "e": "Prompt Template versioning is designed to support multiple iterations while preserving development history. Saving the unfinished Version 6 work protects ongoing changes, while the legal correction can be implemented and published as a separate version without disrupting work already in progress. Creating duplicate templates or relying on external copies introduces unnecessary administrative overhead and weakens version control.",
    "src": "Agentforce Specialist - Testing Deployment and Maintenance, Q11"
   },
   {
    "id": "afs-cb-373",
    "s": "deploy",
    "q": "Cosmic Communications recently enhanced its Billing Subagent with a new refund escalation process. Following deployment, some billing requests are incorrectly routed to the General FAQ Subagent. What should the Agentforce Specialist do?",
    "o": [
     "Reproduce a few failures using Conversation Preview.",
     "Review production logs and continue editing Billing instructions.",
     "Re-run the existing Testing Center suite, review Subagent Pass % and Action Pass %, and add tests covering the new refund process."
    ],
    "a": [
     2
    ],
    "e": "Testing Center supports repeatable regression testing. Reviewing: Subagent Pass % Action Pass % helps determine whether failures originate from routing or action selection. Expanding the suite with new refund scenarios ensures future regressions are detected before deployment. Manual spot testing cannot accurately measure the overall impact across hundreds of conversations.",
    "src": "Agentforce Specialist - Testing Deployment and Maintenance, Q15"
   },
   {
    "id": "afs-cb-378",
    "s": "deploy",
    "q": "An Agentforce Specialist wants to repeatedly validate that a custom Agent Action is selected correctly across hundreds of representative customer utterances. Which Salesforce tool should be used?",
    "o": [
     "Einstein Studio",
     "Agentforce Testing Center",
     "Agentforce Builder Conversation Preview"
    ],
    "a": [
     1
    ],
    "e": "Agentforce Testing Center is designed for structured, repeatable testing at scale. It validates: Subagent routing Agent Action selection Response quality Expected outcomes Conversation Preview is useful for exploratory testing, while Einstein Studio focuses on AI model configuration rather than agent validation.",
    "src": "Agentforce Specialist - Testing Deployment and Maintenance, Q20"
   },
   {
    "id": "afs-cb-379",
    "s": "deploy",
    "q": "Cosmic Services successfully deployed a tested Service Agent and its supporting Flows from a sandbox to production. Although the metadata deployment completed successfully: The agent is unavailable in the production web experience. Flow-based Agent Actions fail to execute. Which post-deployment tasks should the Agentforce Specialist complete?",
    "o": [
     "Verify the agent is active, create and assign permissions to the production Agent User, confirm deployed Flow versions are active, and publish the Embedded Service deployment.",
     "Activate only the Prompt Templates because channel publication and Agent User permissions are inherited automatically from the sandbox.",
     "Rebuild the entire Agent manually in production because Agentforce metadata cannot be deployed."
    ],
    "a": [
     0
    ],
    "e": "A successful metadata deployment is only one step in preparing an Agentforce solution for production. After deployment, administrators should verify that all runtime components are correctly configured, including: Activating the deployed Agent. Creating and assigning permissions to the production Agent User. Activating any deployed Flow versions required by Agent Actions. Publishing channel-specific assets, such as Embedded Service deployments. Confirming that the necessary licenses, permissions, and production configurations are in place. Sandbox settings, active Flow versions, user permissions, and published channels are not automatically transferred to production during deployment. These post-deployment tasks are essential to ensure the agent functions correctly for end users.",
    "src": "Agentforce Specialist - Testing Deployment and Maintenance, Q21"
   },
   {
    "id": "afs-cb-380",
    "s": "deploy",
    "q": "Cosmic Energy created a Prompt Template in a sandbox. The template references both a Prompt-Triggered Flow and an Apex resource to assemble grounding data. The company wants the production version to behave exactly the same after deployment. What should be included in the deployment package?",
    "o": [
     "Only the Flow and Apex class because the Prompt Template is recreated automatically.",
     "Only the Prompt Template metadata because Salesforce automatically deploys every referenced dependency.",
     "The Prompt Template metadata together with all referenced dependencies, while verifying permissions and active resource versions in production."
    ],
    "a": [
     2
    ],
    "e": "A Prompt Template depends on all referenced resources functioning correctly in the target environment. To ensure identical behavior after deployment, the deployment package should include: The Prompt Template metadata. Referenced Prompt-Triggered Flows. Apex classes and supporting metadata. Any additional dependencies required by the template. After deployment, administrators should also verify that: Required permissions are assigned. Flow versions are activated. Referenced resources exist and are properly configured in the production environment. Deploying only the Prompt Template or only its dependencies would result in an incomplete implementation and could cause runtime failures.",
    "src": "Agentforce Specialist - Testing Deployment and Maintenance, Q22"
   }
  ],
  "credit": "Most questions by Chris Brand. Shared with permission."
 },
 {
  "id": "data-360-consultant",
  "vendor": "Salesforce",
  "name": "Data 360 Consultant",
  "full": "Salesforce Certified Data 360 Consultant",
  "examQuestions": 60,
  "examMinutes": 105,
  "passPct": 70,
  "outline": "current exam guide",
  "credit": "Most questions by Chris Brand. Shared with permission.",
  "sections": [
   {
    "id": "pos",
    "name": "Solution Positioning",
    "weight": 14
   },
   {
    "id": "setup",
    "name": "Data 360 Setup and Administration",
    "weight": 13
   },
   {
    "id": "ingest",
    "name": "Data Source Connection and Ingestion",
    "weight": 18
   },
   {
    "id": "harm",
    "name": "Harmonization and Unification",
    "weight": 17
   },
   {
    "id": "enh",
    "name": "Data Enhancements, Sharing, and Analysis",
    "weight": 18
   },
   {
    "id": "act",
    "name": "Data Activations and Utilization",
    "weight": 20
   }
  ],
  "questions": [
   {
    "id": "d360-01",
    "s": "pos",
    "q": "A retailer keeps years of order history in Snowflake and doesn't want to copy it into Salesforce, but wants to use it for segmentation in Data 360. What should a consultant recommend?",
    "o": [
     "Export nightly CSV files from Snowflake to Amazon S3 and ingest them",
     "Use zero-copy Data Federation so Data 360 queries the Snowflake data in place",
     "Rebuild the order history as custom objects in Sales Cloud",
     "Use the Ingestion API to stream each historical order"
    ],
    "a": [
     1
    ],
    "e": "Zero-copy Data Federation lets Data 360 read data where it lives (for example Snowflake, Databricks or BigQuery) without moving it. The other options all copy the data.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-02",
    "s": "pos",
    "q": "A company runs two brands with separate marketing teams in one Salesforce org. Each team must only see and segment its own brand's customers in Data 360. Which feature fits best?",
    "o": [
     "Two separate Data 360 orgs",
     "Data spaces, one per brand",
     "Field-level security on the Individual DMO",
     "Separate identity resolution rulesets in the same data space"
    ],
    "a": [
     1
    ],
    "e": "Data spaces split data, metadata and processes logically inside one Data 360 instance, so each brand's team works only with its own data.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-03",
    "s": "pos",
    "q": "Which business problem is Data 360 primarily designed to solve?",
    "o": [
     "Replacing the company's ERP system",
     "Bringing customer data from many systems together into unified profiles that can be used across Salesforce",
     "Hosting the company's public website",
     "Storing Salesforce debug logs long term"
    ],
    "a": [
     1
    ],
    "e": "Data 360's core purpose is to ingest data from many sources, harmonize and unify it into profiles, and make those profiles usable for analytics, segmentation, AI and automation.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-04",
    "s": "pos",
    "q": "A customer wants an Agentforce agent to answer questions using a customer's full profile and recent purchases in real time. Which Data 360 capability supports this?",
    "o": [
     "Data graphs",
     "Waterfall segments",
     "Data kits",
     "Batch data transforms"
    ],
    "a": [
     0
    ],
    "e": "Data graphs pre-combine a profile and its related records into one structure that can be read quickly, which makes them a good fit for real-time uses such as agents and personalization.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-05",
    "s": "setup",
    "q": "A finance lead asks where to track how many Data 360 consumption credits each feature is using. Where should the consultant point them?",
    "o": [
     "Setup Audit Trail",
     "Digital Wallet",
     "Company Information page",
     "Data Explorer"
    ],
    "a": [
     1
    ],
    "e": "Digital Wallet shows consumption-based usage, so admins can see which features and processes are using credits.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-06",
    "s": "setup",
    "q": "A consultant has built data streams, mappings and calculated insights in a development org and needs to move them to production in a repeatable way. What should they use?",
    "o": [
     "Recreate everything by hand in production",
     "A data kit, deployed with a package or change set",
     "The Data Import Wizard",
     "Copy Field Enrichment"
    ],
    "a": [
     1
    ],
    "e": "Data kits package Data 360 metadata such as data streams, mappings and insights so it can be deployed to another org.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-07",
    "s": "setup",
    "q": "A new marketing analyst should build segments and activate them, but must not change data streams or identity resolution. What is the best approach?",
    "o": [
     "Give them the System Administrator profile",
     "Assign the Data 360 permission set meant for marketing/segmentation work, not the admin one",
     "Share the admin's login",
     "Give them Modify All Data"
    ],
    "a": [
     1
    ],
    "e": "Data 360 ships role-based permission sets. Assigning the marketing/segmentation one follows least privilege and keeps setup tasks with admins.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-08",
    "s": "setup",
    "q": "After turning on Data 360, what must happen before data from the home Salesforce org can be ingested with the Salesforce CRM Connector?",
    "o": [
     "The CRM org connection must be set up and the objects selected in a data stream",
     "Every record must be exported to CSV",
     "A MuleSoft license must be purchased",
     "Identity resolution must run first"
    ],
    "a": [
     0
    ],
    "e": "The CRM Connector needs an org connection, and then you create data streams for the objects you want. Identity resolution runs later, after data is ingested and mapped.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-09",
    "s": "ingest",
    "q": "A data stream holds website clicks, each with a timestamp. Which category should it use, and what extra field does that category require?",
    "o": [
     "Profile, with a primary key only",
     "Engagement, with an Event Time field",
     "Other, with a Last Modified field",
     "Engagement, with no extra field"
    ],
    "a": [
     1
    ],
    "e": "Event-style data belongs in the Engagement category, which requires an event time field so the data can be used for time-based segmentation and insights.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-10",
    "s": "ingest",
    "q": "A custom app needs to send data to Data 360 both as real-time events and as large nightly batches. Which option supports both?",
    "o": [
     "Ingestion API, with streaming and bulk patterns",
     "Salesforce CRM Connector",
     "Data Import Wizard",
     "Web and Mobile SDK only"
    ],
    "a": [
     0
    ],
    "e": "The Ingestion API supports both a streaming pattern for small near-real-time payloads and a bulk pattern for large files. Its schema is defined with an OpenAPI (YAML) file.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-11",
    "s": "ingest",
    "q": "A nightly S3 file always contains the complete product catalog, and products removed from the file should disappear in Data 360. Which refresh mode fits?",
    "o": [
     "Upsert",
     "Full Refresh",
     "Append only",
     "Streaming"
    ],
    "a": [
     1
    ],
    "e": "Full Refresh replaces the data each time, so items missing from the new file are removed. Upsert only inserts and updates.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-12",
    "s": "ingest",
    "q": "What is the fastest way to start ingesting standard Sales Cloud objects such as Account, Contact and Lead with sensible default mappings?",
    "o": [
     "Build a custom Ingestion API schema",
     "Use the CRM Connector's data bundles",
     "Export reports to S3",
     "Create batch transforms first"
    ],
    "a": [
     1
    ],
    "e": "Data bundles for the Salesforce CRM Connector come with pre-built data streams and mappings to the standard data model, which saves setup time.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-13",
    "s": "harm",
    "q": "A consultant sets a match rule using only first and last name. Afterwards, different people with common names are merged into one profile. What is the best fix?",
    "o": [
     "Change the name match to fuzzy",
     "Add a stronger identifier such as email or phone to the match rule",
     "Turn off reconciliation rules",
     "Delete the Unified Individual DMO"
    ],
    "a": [
     1
    ],
    "e": "Matching on name alone over-merges. Adding a reliable identifier such as a normalized email or phone makes matches much more precise.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-14",
    "s": "harm",
    "q": "Customers have a loyalty number that appears in the loyalty system and the web store. Where should it be mapped so identity resolution can match on it?",
    "o": [
     "Party Identification",
     "Contact Point Address",
     "Sales Order",
     "Account Contact"
    ],
    "a": [
     0
    ],
    "e": "Party Identification stores external IDs such as loyalty numbers, which can then be used in match rules.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-15",
    "s": "harm",
    "q": "Which match method is available only for the first name field in identity resolution?",
    "o": [
     "Exact",
     "Exact normalized",
     "Fuzzy",
     "Party identification"
    ],
    "a": [
     2
    ],
    "e": "Fuzzy matching handles nicknames and small spelling differences, and it is supported on first name only.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-16",
    "s": "harm",
    "q": "For contact point data such as email to link to the right person, what must be mapped on the Contact Point Email DMO?",
    "o": [
     "The Party field, linking it to the Individual ID",
     "The Account Name",
     "The Event Time field",
     "Nothing; it links automatically by email domain"
    ],
    "a": [
     0
    ],
    "e": "Contact point DMOs link to a person through the Party field. If it isn't mapped to the Individual ID, the contact point can't be tied to the profile.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-17",
    "s": "enh",
    "q": "Marketing wants each customer's total lifetime spend available for segmentation, recalculated on a schedule. What should be built?",
    "o": [
     "A calculated insight",
     "A streaming insight",
     "A data action",
     "A related list enrichment"
    ],
    "a": [
     0
    ],
    "e": "Calculated insights compute batch metrics such as lifetime value at the profile level, and the result can be used in segments.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-18",
    "s": "enh",
    "q": "A data science team wants Data 360 unified profiles available in Databricks without building an export pipeline. What should the consultant use?",
    "o": [
     "Data Share (zero-copy sharing) to Databricks",
     "Weekly CSV exports",
     "Copy Field Enrichment",
     "A Marketing Cloud activation"
    ],
    "a": [
     0
    ],
    "e": "Data Shares let external platforms such as Snowflake, Databricks and BigQuery read Data 360 data without copying it out.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-19",
    "s": "enh",
    "q": "What is the main difference between a calculated insight and a streaming insight?",
    "o": [
     "Calculated insights run in batch over historical data; streaming insights evaluate incoming events in near real time",
     "They are the same feature with different names",
     "Streaming insights can only be used in reports",
     "Calculated insights can only use engagement data"
    ],
    "a": [
     0
    ],
    "e": "Calculated insights are batch aggregations. Streaming insights look at events as they arrive and can trigger data actions.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-20",
    "s": "enh",
    "q": "Sales reps want to see a customer's Data 360 loyalty tier as a field on the Contact record. Which feature fits?",
    "o": [
     "Copy Field Enrichment",
     "Related List Enrichment",
     "Data kit",
     "Waterfall segment"
    ],
    "a": [
     0
    ],
    "e": "Copy Field Enrichment copies a Data 360 field value onto a CRM record field. Related List Enrichment shows related records as a list.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-21",
    "s": "act",
    "q": "Before a segment can be activated, what must be set up?",
    "o": [
     "An activation target for the destination platform",
     "A data kit",
     "A streaming insight",
     "A Data Share"
    ],
    "a": [
     0
    ],
    "e": "An activation target defines where segment members are sent (for example Marketing Cloud Engagement, cloud storage or an ad platform). Activation then uses that target.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-22",
    "s": "act",
    "q": "A campaign needs segment membership refreshed every few hours, using only recent engagement data. Which publish option fits?",
    "o": [
     "Standard publish",
     "Rapid Publish",
     "Data kit deployment",
     "Manual export"
    ],
    "a": [
     1
    ],
    "e": "Rapid Publish refreshes segments more often than standard publishing, with a shorter lookback on engagement data.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-23",
    "s": "act",
    "q": "When a streaming insight detects a high-value cart abandonment, the business wants a Salesforce Flow to start right away. What connects the two?",
    "o": [
     "A data action",
     "A calculated insight",
     "A waterfall segment",
     "Copy Field Enrichment"
    ],
    "a": [
     0
    ],
    "e": "Data actions send near-real-time events, for example to Platform Events, webhooks or Marketing Cloud, which can then start a Flow or journey.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-24",
    "s": "act",
    "q": "When activating a segment, how do you send extra details such as each customer's last purchase date to the target?",
    "o": [
     "Add related attributes in the activation",
     "Create a second segment",
     "Rename the segment",
     "Use a data kit"
    ],
    "a": [
     0
    ],
    "e": "Activations can include direct and related attributes, so the target receives extra profile or related data along with each member.",
    "src": "CertStack practice set"
   },
   {
    "id": "d360-cb-001",
    "s": "act",
    "q": "Cosmic Telecom is preparing a multi-tier promotional campaign with three distinct offers: a premium offer for its highest-value customers, a standard offer for mid-tier customers, and a win-back offer for lapsed customers. Each customer must receive exactly one offer, and no customer should appear in more than one group. The campaign manager wants to ensure that the highest-value customers are evaluated first and that any customer who qualifies for more than one group is assigned to the highest priority group only. Which segmentation feature in Data 360 should a consultant recommend?",
    "o": [
     "A calculated insight that ranks customers by lifetime value and assigns a tier label to each unified individual.",
     "A waterfall segment that evaluates each tier in priority order and assigns each customer to exactly one group.",
     "Three separate segments combined using an AND operator in the activation configuration.",
     "A nested segment that uses the premium-customer segment as a base and applies additional filters for each tier."
    ],
    "a": [
     1
    ],
    "e": "Waterfall segmentation in Data 360 evaluates a prioritized list of segment criteria in sequence. Each customer is assigned to the first group for which they qualify and cannot appear in any subsequent group, directly fulfilling the requirement for mutually exclusive, priority-ordered audience assignment across the three campaign tiers. Combining three separate segments with an AND operator in an activation would produce an audience that must meet all three criteria simultaneously, which is the opposite of the intended behavior and would not create mutually exclusive groups. A nested segment uses an existing segment as a filter within a new segment but does not enforce mutual exclusivity or evaluate tiers in a defined priority order. A calculated insight can compute and label customer tiers but does not directly produce mutually exclusive segment membership for activation, and priority ordering would not be automatically enforced.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q1"
   },
   {
    "id": "d360-cb-002",
    "s": "act",
    "q": "Cosmic Grocery Chain wants to send a personalized voucher for each individual product purchase a customer has made in the last 30 days, so that the voucher references the specific product bought. A customer who bought three different products should receive three separate vouchers, each tied to a distinct purchase. All purchases are recorded in a custom Purchase Events DMO categorized as an Engagement object in Data 360. How should the consultant configure the segment?",
    "o": [
     "Segment on the Unified Individual object and use a calculated insight to count purchases, then activate with a single voucher per customer.",
     "Use a nested segment where the base segment includes all customers who made any purchase, and an inner filter narrows to purchases within the last 30 days.",
     "Segment on the Purchase Events DMO so that one segment record is produced per transaction, enabling a distinct voucher for each purchase.",
     "Create a waterfall segment with three tiers, one for each possible purchase count, and activate each tier with a different voucher."
    ],
    "a": [
     2
    ],
    "e": "When the activation requirement is to produce one record per related object, in this case, one record per individual purchase, the segment must be built on that engagement object rather than on the Unified Individual. Data 360 supports segmenting directly on the Engagement category DMOs. Segmenting on the Purchase Events DMO produces one segment entry for each qualifying transaction, regardless of how many transactions a single customer has. This allows the activation to include the specific product details from each purchase in the corresponding voucher payload. Only purchase records with an associated contact point, such as an email address, are eligible for activation. Segmenting on the Unified Individual object produces one record per customer. A customer with three purchases would appear only once, making it impossible to generate three distinct vouchers each referencing a different product. A waterfall segment assigns customers to mutually exclusive tiers based on priority and does not produce multiple records for the same customer based on their individual transactions. A nested segment refines the inclusion criteria for an audience of individuals but still produces one record per customer, not one per transaction.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q2"
   },
   {
    "id": "d360-cb-003",
    "s": "act",
    "q": "Cosmic Bookstore wants to build a segment of customers who meet either of the following criteria: they have purchased more than ten books in the last year, or they are a member of the Gold loyalty tier. Customers who meet both criteria should also be included. Which logical operator and segment structure should the consultant use?",
    "o": [
     "Use a nested segment where the Gold loyalty tier segment is the base and the purchase count filter is added as an additional AND condition.",
     "Use a waterfall segment with the Gold loyalty tier as the first priority and the purchase count as the second priority, excluding customers who appear in both.",
     "Use two separate containers connected by an OR operator, so that customers meeting either or both criteria are included.",
     "Use two separate containers connected by an AND operator, so that only customers meeting both criteria are included."
    ],
    "a": [
     2
    ],
    "e": "The OR operator in Segment Canvas connects containers so that a customer is included when they satisfy either condition or both conditions. This directly matches the requirement: customers who purchased more than ten books, customers who are Gold tier members, and customers who meet both criteria are all included in the audience. Using an AND operator would include only customers who satisfy both conditions simultaneously, excluding customers who meet only one requirement. A waterfall segment assigns customers into mutually exclusive groups and prevents overlap across segment tiers, which conflicts with the requirement to include customers who satisfy both criteria. A nested segment using Gold tier as the base and purchase count as an AND condition would also require customers to satisfy both criteria rather than either one.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q3"
   },
   {
    "id": "d360-cb-004",
    "s": "act",
    "q": "Cosmic Event Ticketing is running a flash sale for 24 hours only and wants its promotional segment to refresh as frequently as possible during the sale window so that customers who become eligible mid-sale are included quickly. The segment is built on the Unified Individual object with filters based on calculated insights, and the activation target is Marketing Cloud Engagement. Which two configurations support the most frequent possible segment refresh during the flash sale?",
    "o": [
     "Set the activation to Incremental Activation, which automatically triggers a segment refresh before each activation run.",
     "Enable Rapid Publish on the segment, which instructs Data 360 to recalculate segment membership as frequently as every hour.",
     "Set the segment to Full Publish with a manual refresh triggered by the marketing team every four hours during the sale.",
     "Ensure the calculated insights that the segment depends on are also set to refresh on the most frequent schedule available."
    ],
    "a": [
     1,
     3
    ],
    "e": "Rapid Publish is intended for time-sensitive scenarios where segment membership should update more responsively than standard publishing schedules. However, segment results are only as current as the underlying data used by the segment filters. If the calculated insights supporting the segment are not refreshed frequently, newly eligible customers may not appear in updated segment results. A manual refresh every four hours introduces dependency on the marketing team's availability and is less frequent than Rapid Publish at its minimum interval of one hour, making it a slower and less reliable approach for a 24-hour flash sale. Incremental Activation controls which records are transferred to the activation target in each run, specifically only new or changed members, but it does not trigger or accelerate segment membership recalculation; that is governed by the segment's publish settings.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q4"
   },
   {
    "id": "d360-cb-005",
    "s": "act",
    "q": "Cosmic Insurance Group has a universal suppression rule that must be applied to every segment created across five different marketing teams: customers who are currently in an active claims process must never receive promotional communications. The compliance team updates this suppression criterion monthly. The marketing operations manager wants the suppression to be automatically reflected in all team segments without requiring each team to manually update their own segment every month. Which feature should the consultant recommend?",
    "o": [
     "Create a waterfall segment that places the active claims population in the highest priority tier so they are excluded from lower tiers.",
     "Create a reusable segmentation component containing the active claims suppression criteria, so all team segments inherit updates automatically.",
     "Ask each marketing team to manually add the suppression filter to their own segment at the start of each month following the compliance team's update.",
     "Configure a data action that fires whenever a customer enters an active claims process and flags their Individual record, which teams can then filter on in their own segments."
    ],
    "a": [
     1
    ],
    "e": "Reusable segmentation components allow shared criteria to be defined once and referenced by multiple segments. Updating the shared suppression logic automatically propagates changes to segments that reference it, reducing maintenance effort and improving consistency across teams. Asking each team to manually update suppression logic is operationally risky and does not meet the requirement for automatic updates. Waterfall segments enforce prioritization and mutual exclusivity within a segment rather than centralized suppression across multiple segments. Data actions and flags still require teams to manually incorporate those fields into their segment definitions.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q5"
   },
   {
    "id": "d360-cb-006",
    "s": "act",
    "q": "Cosmic Travel Agency wants to build a segment of customers who have booked at least one flight to a destination in Southeast Asia in the last six months. The booking data is stored in a Booking data model object that is related to the Unified Individual DMO. The destination region field is on the Booking object. How should the consultant configure the segment filter?",
    "o": [
     "Build a separate segment on the Booking DMO filtered by destination region, then use it as a nested segment within the Unified Individual segment.",
     "Add a direct attribute filter on the Unified Individual object for the destination region field, since it is available through the unified profile.",
     "Create a calculated insight that counts Southeast Asia bookings per customer and filter the segment on customers with a count greater than zero.",
     "Use a related attribute filter from Unified Individual to the Booking DMO and apply the destination region field and booking date criteria."
    ],
    "a": [
     3
    ],
    "e": "When a segment filter references fields stored on a related data model object rather than on the segment-on object itself, a related attribute filter should be used in Segment Canvas. This allows the segment to traverse the relationship from Unified Individual to Booking and apply filtering conditions directly on Booking fields, such as destination region and booking date. The destination region field is not a direct attribute of Unified Individual because it resides on the Booking DMO. A calculated insight counting Southeast Asia bookings could work, but it introduces additional configuration, refresh, and maintenance overhead that is unnecessary for this requirement. Building a separate Booking segment and nesting it adds complexity when the relationship can be traversed directly through a related attribute filter.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q6"
   },
   {
    "id": "d360-cb-007",
    "s": "act",
    "q": "Cosmic Fashion Group is configuring its first activation from Data 360 to Marketing Cloud Engagement for an email campaign. The activation setup is complete but the marketing team wants to confirm the two requirements that must be met at the individual record level for a unified individual to be successfully included in the activation payload sent to Marketing Cloud. Which conditions are required?",
    "o": [
     "The unified individual must be a member of the segment that is being activated.",
     "The unified individual must have at least one Contact Point Email record mapped in Data 360, as this is the required contact point for email channel activation.",
     "The unified individual must have a calculated insight attribute mapped as a personalization field in the activation configuration.",
     "The unified individual must have a Salesforce CRM Contact record that is linked to the corresponding Marketing Cloud subscriber."
    ],
    "a": [
     0,
     1
    ],
    "e": "For a unified individual to be successfully included in a Marketing Cloud Engagement email activation, two conditions must be met at the record level. First, the individual must have at least one Contact Point Email record mapped in Data 360. For email channel activations, Marketing Cloud requires an email address to create or update a subscriber record; records without a mapped Contact Point Email of the matching channel type are excluded from the activation payload. Note that for other channel types, such as SMS or push, the required contact point would be a phone number or a mobile app, respectively. Second, the individual must be a member of the segment being activated; only records that satisfy the segment criteria are included in the activation payload. A calculated insight attribute used for personalisation enriches the activation payload but is not a mandatory requirement for a record to be activated; records without the insight value may still be transferred depending on configuration. A linked Salesforce CRM Contact record is not required for Data 360 activation to Marketing Cloud; the activation creates or updates Marketing Cloud subscribers directly using the Contact Point Email and the activation payload, independently of the CRM Contact object.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q7"
   },
   {
    "id": "d360-cb-008",
    "s": "act",
    "q": "Cosmic Supermarket activates a segment of 2 million unified individuals to its Marketing Cloud Engagement instance on a daily basis. Each day, only a small proportion of the segment membership changes—typically around 5,000 new entries or exits. The marketing team wants to reduce the activation transfer time and the volume of records sent to Marketing Cloud each day. Which activation setting should the consultant configure?",
    "o": [
     "Incremental Refresh, which transfers only the records that have joined or left the segment since the last activation run, significantly reducing the daily transfer volume.",
     "Waterfall Segmentation, which splits the 2 million records into smaller tiers that are activated separately to reduce per-activation volume.",
     "Rapid Publish, which accelerates the segment membership recalculation and automatically applies Incremental Refresh in the background.",
     "Full Refresh, which transfers all 2 million records every day to ensure Marketing Cloud always has the complete, up-to-date segment membership."
    ],
    "a": [
     0
    ],
    "e": "Incremental Refresh instructs Data 360 to transfer only the records that are new to the segment or that have exited the segment since the previous activation run. When the daily change is only around 5,000 records out of 2 million, incremental activation reduces the daily transfer from 2 million records to approximately 5,000, dramatically shortening activation time and reducing the processing load on Marketing Cloud. Full Refresh transfers all segment members on every run regardless of whether they have changed; transferring 2 million records daily when only 5,000 change is inefficient and slow. Rapid Publish accelerates the recalculation of segment membership; it is a segment publishing option, not an activation setting, and it does not automatically apply Incremental Refresh. Waterfall Segmentation divides a population into mutually exclusive priority tiers for the purpose of audience targeting logic; it is not a mechanism for reducing the volume of records in an individual activation run.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q8"
   },
   {
    "id": "d360-cb-009",
    "s": "act",
    "q": "Cosmic Airline has scheduled a daily segment activation to a Marketing Cloud Engagement instance. The marketing operations team wants to receive an automatic notification if the activation fails for any reason, so they can investigate and re-run it before the campaign sends. Which Data 360 feature should the consultant configure?",
    "o": [
     "A Rapid Publish segment that retries the activation automatically when a failure is detected.",
     "A Streaming Insight that monitors the Activation History object and fires a data action when a failed status is detected.",
     "A Data Cloud-Triggered Flow configured on the Activation History DMO that fires when the activation status changes to Failed and sends an email notification to the marketing operations team.",
     "A Calculated Insight that counts failed activations per day and displays the result in a CRM Analytics dashboard for the team to review each morning."
    ],
    "a": [
     2
    ],
    "e": "A Data Cloud-Triggered Flow can be configured to fire when a record in a Data 360 DMO meets a defined condition. By targeting the Activation History DMO and setting the entry condition to trigger when the activation status changes to Failed, the flow automatically sends an email notification to the marketing operations team without requiring manual checks or custom polling logic. This is the supported declarative pattern for responding to data changes in Data 360, including operational status changes. A Streaming Insight evaluates incoming event data from streaming data sources such as web or mobile SDKs. The Activation History object is not a streaming event source, so a Streaming Insight cannot monitor it for failure statuses. A Calculated Insight aggregating failed activations into a dashboard metric requires the team to proactively check the dashboard each morning and does not provide automatic notification when a failure occurs. Rapid Publish is a segment recalculation frequency setting and has no capability to detect or retry failed activations.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q9"
   },
   {
    "id": "d360-cb-010",
    "s": "act",
    "q": "Cosmic Retail Group wants to automatically update a customer's CRM Contact record with a 'VIP' status flag within minutes of their cumulative spend calculated insight exceeding a defined threshold. The threshold is evaluated in near real time as new transaction data arrives. Which two configurations must the consultant set up to achieve this requirement?",
    "o": [
     "Configure a Rapid Publish Segment that recalculates membership every hour and includes all customers above the spend threshold.",
     "Configure a Batch Data Transform that runs hourly to identify customers whose spend has crossed the threshold and writes a flag to their DLO.",
     "Configure a Streaming Insight that monitors the cumulative spend calculated insight value and fires when the threshold is crossed.",
     "Configure a Data Action triggered by the Streaming Insight that fires a Salesforce platform event."
    ],
    "a": [
     2,
     3
    ],
    "e": "Achieving near-real-time CRM record updates in response to a threshold condition requires a two-part configuration. A Streaming Insight monitors the cumulative spend value as new transaction data arrives and fires when a customer's spend crosses the defined threshold. A Data Action is then triggered by the Streaming Insight and fires a Salesforce platform event; a Flow subscribed to that platform event can update the CRM Contact record with the VIP status flag, all within minutes of the threshold being crossed. A Batch Data Transform runs on a schedule and processes data in bulk; it introduces a delay of up to one hour between the threshold being crossed and the flag being written, and it writes to a DLO rather than directly updating a CRM record. A Rapid Publish Segment recalculates audience membership on an accelerated schedule but is a segmentation-to-activation tool; it does not trigger near-real-time individual record updates in CRM and does not fire platform events.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q10"
   },
   {
    "id": "d360-cb-011",
    "s": "act",
    "q": "Cosmic Wealth Management wants its account managers to see each client's calculated risk tolerance score—computed in Data 360—displayed directly on the client's Contact record in Salesforce CRM. The score should update automatically whenever the calculated insight is refreshed, without requiring the account manager to open a separate application or trigger any manual process. Which Data 360 feature should the consultant configure?",
    "o": [
     "Related List Enrichment, which displays the risk tolerance score as a row in a related list component on the Contact record page.",
     "Copy Field Enrichment, which automatically writes the calculated insight value to a mapped Salesforce CRM Contact object field.",
     "Activation Target configured to export the risk tolerance scores to an Amazon S3 file that account managers can download.",
     "Query API integration, requiring a custom Lightning Web Component on the Contact page to retrieve and display the score at runtime."
    ],
    "a": [
     1
    ],
    "e": "Copy Field Enrichment is designed to write a field value, such as a calculated insight metric, from Data 360 to a mapped Salesforce CRM field. Once configured, refreshed values are synchronized automatically so the score appears directly on the Contact record page without custom code or manual actions. An Activation Target exporting to S3 requires users to access an external file and does not surface information directly in CRM. Related List Enrichment is intended for displaying collections of related records rather than a single field value. A custom Lightning Web Component using Query API would require development effort and runtime data retrieval that Copy Field Enrichment avoids.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q11"
   },
   {
    "id": "d360-cb-012",
    "s": "act",
    "q": "Cosmic Membership Club has configured a Streaming Insight in Data 360 that detects when a member's engagement score drops below a threshold, indicating low activity. The club wants this event to automatically enroll the member into a Salesforce flow that sends them a personalized re-engagement offer via email directly from the CRM. Which configuration connects the Streaming Insight outcome to the flow?",
    "o": [
     "Configure a Data Action triggered by the Streaming Insight that fires a Salesforce platform event, and create a platform event-triggered flow and process each member.",
     "Configure a batch Data Transform that runs nightly to identify low-engagement members and write a flag to their DMO record, which a daily scheduled flow then reads to trigger the email.",
     "Configure a scheduled Apex class that queries Data 360 every hour for members whose engagement score has dropped and triggers the flow for each qualifying member.",
     "Configure a Rapid Publish Segment that includes low-engagement members and activate it to a Marketing Cloud journey that sends the re-engagement email."
    ],
    "a": [
     0
    ],
    "e": "Connecting a Streaming Insight to a Salesforce flow requires a two-step configuration. A Data Action is triggered by the Streaming Insight when the engagement score condition is met; the Data Action fires a Salesforce platform event. A platform event-triggered flow (autolaunched flow subscribes to that platform event) is automatically invoked for each event instance, processing the member's record and sending the personalized re-engagement offer via email from the CRM. This pattern connects the near-real-time Data 360 detection to the Salesforce automation layer without custom code. A scheduled Apex class polling every hour introduces up to a 60-minute delay and requires custom code development and maintenance; it also does not leverage the event-driven capability of Streaming Insights and Data Actions. A Rapid Publish Segment activating to a Marketing Cloud journey is a batch-oriented, scheduled approach that does not provide near-real-time event-driven enrollment into a CRM flow. A nightly batch transform and a daily scheduled flow introduce a delay of up to 24 hours between the engagement drop being detected and the re-engagement offer being sent, which is too slow for a time-sensitive intervention.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q12"
   },
   {
    "id": "d360-cb-013",
    "s": "act",
    "q": "Cosmic Wealth Management wants its customer service agents to be able to retrieve a caller's unified Data 360 profile, including their policy summary and recent claims, directly within a Salesforce Service Cloud screen flow during a live call. The agent initiates the retrieval by clicking a button within the flow. Which configuration enables this capability?",
    "o": [
     "Use the Ingestion API to push the caller's policy data from Service Cloud into Data 360 in real time, then display the ingested data within the flow.",
     "Use Flow Builder to retrieve the caller's unified profile attributes from Data 360 and display the returned values in screen flow components for agent review.",
     "Configure a Streaming Insight that detects incoming call events and automatically displays the caller's profile on the agent's screen before the flow is launched.",
     "Configure the Salesforce CRM Connector in Data 360 to sync the unified profile back to a custom object in Service Cloud, which the screen flow reads."
    ],
    "a": [
     1
    ],
    "e": "Flow Builder can be configured to retrieve integrated data and surface returned information directly within screen flow components. This enables agents to retrieve and review profile information inside Service Cloud without leaving the console or relying on synchronization into custom objects. Synchronizing profile data into custom objects introduces maintenance complexity and does not support agent-initiated retrieval at a specific point in a call. Streaming Insights processes events rather than powering user-driven screen interactions. The Ingestion API loads information into Data 360 and is not designed for retrieving unified profile data into a screen flow.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q13"
   },
   {
    "id": "d360-cb-014",
    "s": "act",
    "q": "Cosmic Logistics wants to run a campaign targeting individual shipment records rather than individual customers. The goal is to send a unique notification for each shipment that has been in 'In Transit' status for more than five days, even if the same customer has multiple such shipments. How should the consultant configure the segment to meet this requirement?",
    "o": [
     "Segment on the Shipment data model object so that one segment record is created per shipment, not per customer.",
     "Use a waterfall segment to prioritize shipments by transit duration and activate the top tier.",
     "Use a calculated insight to flag shipments older than five days and then segment on the Individual object using that insight.",
     "Segment on the Unified Individual object and add a filter for shipments with more than five days in transit."
    ],
    "a": [
     0
    ],
    "e": "By default, segments in Data 360 create one record per unified individual. However, when the requirement is to produce one record per related object—such as one record per shipment—the consultant should segment on the relevant data model object rather than on the Unified Individual. This ensures that each shipment meeting the criteria generates a distinct entry in the segment, even when the same customer owns multiple qualifying shipments. Segmenting on the Unified Individual object would produce one record per customer regardless of how many qualifying shipments they have, so a customer with three overdue shipments would still appear only once. Using a calculated insight to flag shipments and then segmenting on the Individual object has the same limitation; the segment would still deduplicate to one record per customer. A waterfall segment is used to assign individuals to mutually exclusive priority tiers; it does not help produce one record per shipment.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q14"
   },
   {
    "id": "d360-cb-015",
    "s": "act",
    "q": "Cosmic Bank has defined a foundational segment called 'High Net Worth Customers' that includes several complex eligibility criteria. Multiple marketing teams need to create their own more specific segments—such as 'High Net Worth Customers in London' and 'High Net Worth Customers with Mortgage Products'—that always start from the same foundational criteria. The segment manager wants to ensure that any future changes to the foundational criteria automatically apply to all derived segments. Which feature should the consultant recommend?",
    "o": [
     "Creating a calculated insight that flags high net worth customers with a binary value, then using that insight as a filter in each team's segment.",
     "Using nested segments, where the 'High Net Worth Customers' segment is embedded as a base filter within each team's segment.",
     "Cloning the 'High Net Worth Customers' segment for each team and asking them to add their specific filters.",
     "Publishing the 'High Net Worth Customers' segment as a data kit so that other teams can import it into their own configurations."
    ],
    "a": [
     1
    ],
    "e": "Nested segments allow one segment to be used as a filter within another segment. By embedding 'High Net Worth Customers' as the base of each team's segment, any update to the foundational segment's criteria is automatically inherited by all nested segments that reference it, eliminating the need to update each derived segment individually. Cloning the segment creates independent copies; changes to the original do not propagate to the clones, so each copy would need to be updated separately when the foundational criteria change. Packaging the segment as a data kit allows configuration to be deployed to another org, but once deployed the segments are independent and changes to the source are not automatically inherited. A calculated insight flag requires each team to manually apply it as a filter, and updates to the underlying eligibility logic would need to be reflected in the insight and verified across all segments.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q15"
   },
   {
    "id": "d360-cb-016",
    "s": "act",
    "q": "Cosmic Travel Agency is running a reengagement campaign targeting customers who have not booked a trip in the last 12 months. After the initial segment is built, the campaign manager realizes that customers who have made a booking in the last 30 days should be excluded, as they are already engaged and should not receive the reengagement messaging. What should the consultant use to remove the recently active customers from the segment?",
    "o": [
     "A second separate segment for recent bookers, then merging the two segments using a NOT operator in the activation target.",
     "A batch transform that removes recent booking records from the data lake object before the segment is evaluated.",
     "Exclusion filters within the segment, removing individuals with a booking date in the last 30 days.",
     "Nested segment, by using the 'recent bookers' segment as an AND condition inside the main segment."
    ],
    "a": [
     2
    ],
    "e": "Segmentation exclusion logic allows consultants to suppress records that meet specific criteria directly within the segment configuration. By excluding customers with booking activity in the last 30 days, recently engaged travelers are removed from the audience before activation while all other re-engagement criteria remain intact. Using an AND condition with recent bookers would produce the opposite result by including recently active customers. Applying exclusion logic at the activation target is not the standard segmentation workflow in Data 360. Removing records from the data lake through a batch transform would affect downstream data usage across the platform and is not appropriate for campaign-specific suppression logic.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q16"
   },
   {
    "id": "d360-cb-017",
    "s": "act",
    "q": "A marketing analyst at Cosmic Sports Club is building a segment and needs to filter customers by their preferred sport, which is stored as a text field on a custom data model object. The analyst is unfamiliar with the exact values stored in the system and is spending a lot of time asking the data team for the correct spelling of each sport name. Which Data 360 configuration would allow the analyst to select from existing field values instead of typing them manually?",
    "o": [
     "Create a global picklist in Salesforce Setup and map it to the preferred sport field in the data stream configuration.",
     "Configure the preferred sport field to surface selectable existing values in the Segmentation Canvas.",
     "Ask the data team to create a reference table in the data lake and join it to the custom object using a batch transform before segmentation.",
     "Use the CAST formula function in the data stream to convert the text field into a picklist data type that is natively supported by the Segmentation Canvas."
    ],
    "a": [
     1
    ],
    "e": "Data 360 segmentation interfaces can surface existing values from configured fields so users can select from actual stored values instead of manually typing filter criteria. This improves usability and reduces issues caused by inconsistent spelling or formatting. Global picklists are Salesforce CRM metadata features and do not control Data 360 segmentation field behavior. CAST functions change data types during processing but do not create selectable value experiences in segmentation. Building reference-table joins through batch transforms is unnecessarily complex for a filtering usability requirement.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q17"
   },
   {
    "id": "d360-cb-018",
    "s": "act",
    "q": "Cosmic Fashion House has built a segment of customers who have purchased more than five times in the last six months and wants to activate this segment to Marketing Cloud Engagement for an email campaign. In addition to the email address, the marketing team wants to include each customer's most recent purchase date and their preferred clothing category in the activation payload for personalization. The purchase date is on the Sales Order object and the preferred category is on the Individual object. How should the consultant configure the activation attributes?",
    "o": [
     "Add both the preferred clothing category and the most recent purchase date as direct attributes from the Unified Individual object.",
     "Add the preferred clothing category as a direct attribute and the most recent purchase date as a related attribute from the Sales Order object.",
     "Map both fields to the Contact Point Email object before configuring the activation so they are available as direct attributes.",
     "Create a calculated insight to combine the preferred category and most recent purchase date into a single metric, then add the insight as a direct attribute."
    ],
    "a": [
     1
    ],
    "e": "Direct attributes come directly from the object the segment is based on and have a 1:1 relationship with the segmented individual. Since the preferred clothing category is on the Individual object, it is configured as a direct attribute and appears as its own column in the Marketing Cloud data extension. Related attributes pull data from objects with a 1:N relationship, such as Sales Order, so the most recent purchase date is configured as a related attribute. Related attributes from 1:N objects are delivered to Marketing Cloud as a JSON blob in a single column, which may require parsing for personalization use. The purchase date cannot be a direct attribute because it resides on the related Sales Order object. Using a calculated insight would combine the values into a single metric and add unnecessary complexity. Mapping the fields to Contact Point Email is also incorrect because that object is intended only for email address data, not transactional or preference attributes.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q18"
   },
   {
    "id": "d360-cb-019",
    "s": "act",
    "q": "Cosmic Campaigns Co. needs to activate a segment to an Amazon S3 bucket so that the resulting file can be imported into a downstream direct mail system. The direct mail system requires the filename to include the campaign name, and the S3 bucket uses Access Key and Secret Key authentication. Which two configurations must the consultant apply when setting up this activation?",
    "o": [
     "Set the activation target authentication type to \"Access Key/Secret Based\" when configuring the Cloud File Storage activation target.",
     "Include the campaign name in the filename specification within the activation configuration to ensure the exported file is named correctly.",
     "Set the activation target authentication type to \"Identity Provider Based\" to meet enterprise security standards for S3 connections.",
     "Include the campaign name in the segment name, since Data 360 automatically uses the segment name as the activation filename."
    ],
    "a": [
     0,
     1
    ],
    "e": "When setting up a Cloud File Storage activation target for Amazon S3, the supported authentication options are \"Access Key/Secret Based\" and \"Identity Provider Based\". For a bucket using Access Key and Secret Key credentials, the consultant selects \"Access Key/Secret Based\", which allows Data 360 to connect to and write files to the S3 bucket securely using those credentials. The filename specification within the activation configuration allows the consultant to define a custom filename pattern, including static text such as a campaign name, so that the exported file is named in the format the downstream direct mail system expects. Identity Provider Based is the alternative supported authentication type for S3 connections in Data 360 and would be used when the organisation authenticates via an identity provider rather than direct access keys. It is not appropriate for a bucket configured with Access Key and Secret Key credentials. Data 360 does not automatically use the segment name as the activation filename; the filename must be explicitly specified in the activation configuration.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q19"
   },
   {
    "id": "d360-cb-020",
    "s": "act",
    "q": "Cosmic Streaming Service wants to automatically update a customer's profile in Salesforce CRM with a 'Churn Risk: High' flag within minutes of a Streaming Insight detecting that the customer has not logged in for 30 consecutive days. The update should happen without manual intervention. Which Data 360 feature should the consultant configure to act on this insight?",
    "o": [
     "Calculated Insight, configured to compute a churn risk score daily and surface it in a Data 360 dashboard.",
     "Data Action, which is triggered by the Streaming Insight and fires a platform event or invocable action that updates the CRM record in near real time.",
     "Batch Data Transform, scheduled to run nightly and write the churn risk flag to the CRM via the Ingestion API.",
     "Rapid Publish Segment, which recalculates membership every hour and activates the high-risk customers to a Marketing Cloud journey."
    ],
    "a": [
     1
    ],
    "e": "Data Actions are used to operationalize Streaming Insight outcomes in near real time. When the Streaming Insight detects that a customer has not logged in for 30 consecutive days, it can trigger a Data Action that launches a platform event, Flow, or other automation to update the customer's CRM record automatically. Batch Data Transforms operate on scheduled processing cycles and do not provide near-real-time updates. Calculated Insights generate analytical metrics but do not trigger operational actions. Rapid Publish Segments accelerate audience recalculation for activations but are not designed for immediate CRM record updates driven by streaming events.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q20"
   },
   {
    "id": "d360-cb-021",
    "s": "act",
    "q": "Cosmic E-Commerce receives a nightly file of all completed orders from the previous day. Segment membership and activation payloads depend on a calculated insight that computes each customer's cumulative spend. The marketing team has noticed that some activations are using stale spend values because the calculated insight has not yet been refreshed when the segment publishes. What should the consultant implement to ensure data freshness is maintained across the entire pipeline?",
    "o": [
     "Enable Rapid Publish on the segment so that segment membership is recalculated as soon as new orders arrive.",
     "Configure the activation to use Incremental Activation so that only new records are transferred, reducing the risk of stale data being included.",
     "Use Flow Builder to orchestrate the refresh sequence across the data stream, identity resolution, calculated insight, and segment pipeline.",
     "Set the calculated insight to refresh every 30 minutes, so it is always up to date before any segment runs."
    ],
    "a": [
     2
    ],
    "e": "The root cause of stale activation data is that the steps in the pipeline are not being executed in the correct order. Using Flow Builder to orchestrate the pipeline ensures that each step completes before the next begins: first the data stream is refreshed to ingest the new order file, then identity resolution is run to update unified profiles, then the calculated insight is refreshed to recompute spend values, and finally, the segment is published, and the activation runs. This guaranteed sequence eliminates the timing dependency issue. Setting the calculated insight to refresh every 30 minutes introduces unnecessary compute overhead and does not guarantee that the insight has been refreshed with the latest data before a specific segment run executes. Enabling Rapid Publish accelerates segment membership recalculation but does not control when the calculated insight is refreshed; stale insight values would still be used. Incremental Activation controls which records are included in an activation delta, not the freshness of the calculated insight values used to evaluate segment membership.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q21"
   },
   {
    "id": "d360-cb-022",
    "s": "act",
    "q": "Cosmic Financial Services wants to display a list of all open support cases associated with a unified customer directly on the Contact record page in Salesforce CRM, so that relationship managers can see the full case history without switching applications. The case data has already been ingested and unified in Data 360. Which Data 360 feature should the consultant configure to meet this requirement?",
    "o": [
     "Related List Enrichment, which displays related Data 360 records such as open cases directly within the CRM record page.",
     "Activation Target, configured to export the case data to a Marketing Cloud data extension linked to the Contact record.",
     "Copy Field Enrichment, which copies the most recent case subject into a text field on the Contact object.",
     "Calculated Insight, which aggregates the count of open cases per customer and displays the total as a field on the Contact record."
    ],
    "a": [
     0
    ],
    "e": "Related List Enrichment allows Data 360 to surface related object records, such as open support cases, directly within Salesforce CRM record pages. This provides users with a browsable list of related records from Data 360 without requiring them to leave the CRM interface or open another application. Activation Targets are used for outbound data delivery to external systems rather than embedded CRM experiences. Calculated Insights generate aggregated metrics instead of displaying detailed related records. Copy Field Enrichment writes individual field values to CRM fields but does not create a scrollable list of related records.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q22"
   },
   {
    "id": "d360-cb-023",
    "s": "act",
    "q": "Cosmic Financial Services wants to automatically refresh a calculated insight in Data 360 every time a sales representative marks an opportunity as Closed Won in Salesforce CRM, so that the customer's lifetime value score is updated before the next segment run. Which approach should the consultant implement?",
    "o": [
     "Set the calculated insight to refresh on a 15-minute schedule so it stays current regardless of when opportunities close.",
     "Use a record-triggered flow on the opportunity to publish a platform event that resumes an autolaunched flow containing a calculated insight refresh action.",
     "Configure a Streaming Insight to detect the Closed Won opportunity stage and trigger the calculated insight refresh via a data action.",
     "Use the Ingestion API to push the Closed Won event into a data stream, which automatically triggers all downstream calculated insights to refresh."
    ],
    "a": [
     1
    ],
    "e": "Data 360 exposes calculated insight refresh as an action available in autolaunched flows. The documented pattern for connecting a CRM event to this action is a record-triggered flow that fires on the Closed Won stage change, publishes a platform event, and resumes an autolaunched flow that executes the refresh. This ensures the lifetime value score is updated immediately after the opportunity is closed, without manual intervention. A scheduled refresh introduces unnecessary overhead and does not guarantee execution immediately after a specific opportunity closes. The Ingestion API makes event data available in Data 360, but does not automatically trigger downstream calculated insight refreshes. Streaming Insights evaluates data from ingested streaming sources, such as web or mobile SDKs, and cannot directly detect changes to Salesforce CRM object records.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q23"
   },
   {
    "id": "d360-cb-024",
    "s": "act",
    "q": "Cosmic Insurance has configured a Streaming Insight in Data 360 that detects when a policyholder's engagement score drops below a defined threshold, indicating a high churn risk. The company wants this event to automatically create a follow-up Task in Salesforce CRM and assign it to the policyholder's account manager within minutes of detection, without any manual steps. Which configuration should the consultant implement?",
    "o": [
     "Configure a Data Action triggered by the Streaming Insight that launches an automated Salesforce Flow process to create and assign the Task.",
     "Configure a Rapid Publish Segment that includes policyholders below the engagement threshold, activate it to a Marketing Cloud journey that sends an internal alert email to the account manager.",
     "Configure a scheduled Apex job in Salesforce CRM that queries Data 360 using the Query API every hour and creates Tasks for customers whose engagement score is below the threshold.",
     "Configure a calculated insight that computes the engagement score daily and use a batch Data Transform to write a flag to the policyholder's Individual record, prompting a manual review."
    ],
    "a": [
     0
    ],
    "e": "Data Actions can be triggered directly from Streaming Insights when defined conditions are detected. The Data Action can launch downstream Salesforce automation, such as a platform event and Flow process, to automatically create and assign a CRM Task within minutes of the threshold breach. A scheduled Apex polling process introduces delays and requires custom code maintenance. Rapid Publish Segments and Marketing Cloud journeys are designed for audience activation rather than operational CRM Task creation. Calculated Insights and batch transforms operate on scheduled processing cycles and do not satisfy the near-real-time automation requirement.",
    "src": "Data 360 Consultant - Data Activations & Utilizaton, Q24"
   },
   {
    "id": "d360-cb-025",
    "s": "ingest",
    "q": "Cosmic Outdoors, a sporting goods retailer, uploads a daily transaction file to an Amazon S3 bucket. Each file contains only the transactions from the previous 24 hours, and the filenames include a timestamp. Files older than seven days are automatically removed from the bucket by an S3 lifecycle policy. A Data 360 consultant is setting up a data stream to ingest this data. Which two configurations should the consultant apply to ensure that only new files are processed and that the stream does not fail when older files are no longer available?",
    "o": [
     "Set the refresh mode to 'Full Refresh' so that the entire bucket is re-read on every run.",
     "Set the data stream category to 'Engagement' to allow time-based filtering of transaction records.",
     "Include a wildcard character in the filename pattern to accommodate the timestamp portion of the filename.",
     "Set the refresh mode to 'Upsert' and enable the 'Refresh Only New Files' option."
    ],
    "a": [
     2,
     3
    ],
    "e": "Setting the refresh mode to 'Upsert' and enabling 'Refresh Only New Files' ensures that the data stream processes only files that have not been ingested before, preventing re-processing of existing data and avoiding failures caused by files deleted by the S3 lifecycle policy. Including a wildcard in the filename pattern is also necessary because each file has a unique timestamp in its name; without a wildcard, the connector would look for a static filename that never exists. Setting the refresh mode to 'Full Refresh' would attempt to read all files in the bucket on every run, and because files older than seven days are deleted, this could encounter missing files and produce inconsistent results. The data stream category determines how data is used within Data 360 for time-based segmentation but does not control which files are read from S3 or how the refresh behaves.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q1"
   },
   {
    "id": "d360-cb-026",
    "s": "ingest",
    "q": "Cosmic Shipping Co. is ingesting order data from a legacy system into Data 360. The source data does not contain a single field that uniquely identifies each order record. However, the combination of the 'Region Code' field and the 'Order Number' field is always unique. A Data 360 consultant needs to create a primary key for the data stream without modifying the source system. What should the consultant do?",
    "o": [
     "Map both Region Code and Order Number to the Party Identification object and use the combination as a match rule in identity resolution.",
     "Ask the source system team to add a surrogate key field to the data export before ingesting the data into Data 360.",
     "Use a formula field with the CONCAT function to combine Region Code and Order Number into a single composite key field during ingestion.",
     "Select Region Code as the primary key and add Order Number as a key qualifier in the data stream configuration."
    ],
    "a": [
     2
    ],
    "e": "Data 360 supports formula fields within the data stream configuration that can transform or derive new field values from existing source fields during ingestion. Using the CONCAT function to combine Region Code and Order Number produces a single, unique composite key field that can then be designated as the primary key for the data stream without requiring any changes to the source system. Selecting only Region Code as the primary key would not guarantee uniqueness since the same region code can appear across many orders. Mapping both fields to the Party Identification object is an identity resolution technique used to match individuals across systems; it is not a mechanism for defining a data stream's primary key. Requesting a surrogate key from the source system team is a valid long-term solution, but it requires source system changes; the formula field approach achieves the same result immediately within Data 360.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q2"
   },
   {
    "id": "d360-cb-027",
    "s": "ingest",
    "q": "Cosmic Hotels ingests loyalty account data from a custom Salesforce CRM object that stores both hotel points and airline points as separate fields on the same record. The data team wants to split these into two distinct records in Data 360 (one per loyalty program), so that each program's points can be tracked and analyzed independently. What should the Data 360 consultant recommend?",
    "o": [
     "Use a batch transform to reshape the ingested data lake object and produce two separate output data lake objects, one for each loyalty program.",
     "Map both hotel points and airline points to separate fields on the Sales Order data model object and use calculated insights to separate the values.",
     "Create two separate data streams from the same CRM object, each with a different filter applied to isolate hotel and airline records.",
     "Use a streaming transform to duplicate each incoming record and write one copy to a hotel points data lake object and another to an airline points data lake object."
    ],
    "a": [
     0
    ],
    "e": "Batch transforms in Data 360 allow a consultant to define a reusable transformation that reads from one or more input data lake objects and writes the results to one or more output data lake objects. This makes them well-suited for reshaping a source record that contains two logical entities (hotel points and airline points) into two separate output records, each stored in its own data lake object for independent tracking and analysis. Creating two separate data streams from the same CRM object with different filters would not split a single record into two; it would simply produce two data streams that each contain the full record. Streaming transforms process data in near real time as records arrive and are best suited for enriching or routing individual records; they are not designed for the kind of structural reshaping required here. Mapping both point types to fields on the Sales Order DMO merges them into the same object rather than separating them, and calculated insights would only compute metrics, not produce separate records.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q3"
   },
   {
    "id": "d360-cb-028",
    "s": "ingest",
    "q": "Cosmic Healthcare Services is ingesting patient registration data into Data 360. The source data includes a 'Date of Birth' field and a 'Patient ID' field that contains leading zeros, which must be preserved. The data team wants to add a derived 'Age in Years' field to the data stream without modifying the source system. Which two formula functions should the consultant use to address these requirements?",
    "o": [
     "ROUND, to round the calculated age to the nearest whole number before storing it in the data lake object.",
     "CAST, to convert the Patient ID field to a Text data type so that leading zeros are preserved during ingestion.",
     "COALESCE, to replace null Date of Birth values with a default date before the age calculation is performed.",
     "DATEDIFF, to determine the number of days between the Date of Birth and today's date to derive the years."
    ],
    "a": [
     1,
     3
    ],
    "e": "DATEDIFF is the appropriate formula function for calculating elapsed time between two dates. In the data stream formula field context, DATEDIFF returns the number of days between two dates. Dividing the result by 365 produces the patient's approximate age in years as a derived field that can be added to the data stream without any source system changes. CAST converts a field from one data type to another. Casting the Patient ID field to a Text data type ensures that the ingestion pipeline treats the value as a string, preserving any leading zeros that would be dropped if the field were interpreted as a numeric type. ROUND is a numeric rounding function that adjusts decimal values to a specified precision; while it could be applied to round the result of the age calculation to a whole number, the scenario does not explicitly require this, making it an optional rather than necessary step. COALESCE returns the first non-null value from a list of expressions and is useful for handling null fields, but the scenario does not describe a requirement to handle null Date of Birth values.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q4"
   },
   {
    "id": "d360-cb-029",
    "s": "ingest",
    "q": "Cosmic Logistics wants to stream real-time package tracking events from its warehouse management system directly into Data 360 as they occur. The warehouse system can make outbound HTTP API calls when a package status changes, but it cannot write files to cloud storage or connect to Salesforce as a CRM. Which Data 360 ingestion method should the consultant recommend?",
    "o": [
     "Cloud Storage Connector with an Amazon S3 bucket that the warehouse system writes event files to.",
     "Salesforce CRM Connector configured to pull the package tracking object from the warehouse system.",
     "Ingestion API, which allows the warehouse system to push event records directly into Data 360 via authenticated HTTP POST requests.",
     "Marketing Cloud Connector using a custom data extension to receive tracking events from the warehouse system."
    ],
    "a": [
     2
    ],
    "e": "The Ingestion API is designed for exactly this use case: it allows external systems to push data directly into Data 360 in near real time using authenticated HTTP POST requests. Because the warehouse system can make outbound HTTP calls, it can send package tracking events to the Ingestion API endpoint as they occur, without requiring file-based transfers or a Salesforce CRM connection. The Cloud Storage Connector requires the source system to write files to a cloud storage bucket such as Amazon S3, which the warehouse system is not able to do. The Salesforce CRM Connector is used to ingest data from a Salesforce CRM org; it cannot connect to a non-Salesforce warehouse management system. The Marketing Cloud Connector ingests engagement and subscriber data from Marketing Cloud into Data 360; it is not a mechanism for receiving operational event data from a warehouse management system.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q5"
   },
   {
    "id": "d360-cb-030",
    "s": "ingest",
    "q": "Cosmic Retail Group uses both Salesforce CRM and Marketing Cloud Engagement. The company wants to bring two years of historical email engagement data—including opens, clicks, and unsubscribes—from Marketing Cloud into Data 360. Which connector or bundle should the consultant use to ingest this data?",
    "o": [
     "Ingestion API, by writing a custom script that queries the Marketing Cloud REST API and pushes the records into Data 360.",
     "Amazon S3 Cloud Storage Connector, after exporting the engagement data to a flat file using Marketing Cloud Automation Studio.",
     "Salesforce CRM Connector, configured to pull the EmailMessage standard object from the CRM org.",
     "Marketing Cloud Engagement Connector with the Email Studio Starter Bundle, which includes standard data streams for email engagement events."
    ],
    "a": [
     3
    ],
    "e": "The Marketing Cloud Engagement Connector in Data 360 includes the Email Studio Starter Bundle, which provides pre-built data streams for standard Marketing Cloud engagement objects such as email sends, opens, clicks, bounces, and unsubscribes. This bundle is the recommended and most efficient way to ingest historical and ongoing email engagement data from Marketing Cloud Engagement into Data 360. The Salesforce CRM Connector reads data from Salesforce CRM objects; the EmailMessage object in CRM stores email records related to CRM activities, not Marketing Cloud email engagement metrics such as opens and clicks. Using the S3 connector after an Automation Studio export is a valid workaround but introduces unnecessary complexity and operational overhead when a native Marketing Cloud Engagement Connector bundle is available. Using the Ingestion API with a custom script is technically feasible but requires significant development effort and ongoing maintenance; the native connector bundle is the preferred approach.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q6"
   },
   {
    "id": "d360-cb-031",
    "s": "ingest",
    "q": "A Data 360 consultant at Cosmic Electronics needs to delete a data stream that was created in error. When the consultant attempts to delete the stream, Data 360 displays an error indicating that the stream cannot be deleted. Which two conditions would prevent a data stream from being deleted?",
    "o": [
     "The data stream has been refreshed at least once and contains ingested records.",
     "The underlying Data Lake Object is mapped to a Data Model Object.",
     "The underlying Data Lake Object is referenced in a batch data transform.",
     "The data stream is connected to a data source that is shared with another data stream."
    ],
    "a": [
     1,
     2
    ],
    "e": "Data 360 prevents deletion of a data stream when its underlying Data Lake Object has active dependencies. If the DLO has been mapped to a Data Model Object, deleting the data stream would break the mapping and the data model configuration that depends on it. Similarly, if the DLO is referenced in a data transform, deleting it would invalidate the transform's input, so Data 360 blocks the deletion until these dependencies are removed. A data stream that has been refreshed and contains ingested records can still be deleted; the presence of data in the DLO is not a blocking dependency. A data stream being connected to a shared data source connection does not prevent deletion; the data source connection and the data stream are separate configurations, and removing one data stream does not affect other streams using the same source.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q7"
   },
   {
    "id": "d360-cb-032",
    "s": "ingest",
    "q": "Cosmic Streaming Service is ingesting data from three different sources into Data 360: a customer profile export containing name and contact information, a viewing history export containing individual content watch events with timestamps, and a subscription billing export containing monthly payment records. A consultant is configuring the data stream categories for each source. Which assignment correctly maps each data source to its appropriate data stream category?",
    "o": [
     "Customer profile → Other; Viewing history → Engagement; Billing records → Profile",
     "Customer profile → Profile; Viewing history → Engagement; Billing records → Other",
     "Customer profile → Profile; Viewing history → Other; Billing records → Engagement",
     "Customer profile → Engagement; Viewing history → Profile; Billing records → Other"
    ],
    "a": [
     1
    ],
    "e": "Data 360 has three data stream categories: Profile, Engagement, and Other. Profile is for data that describes who a person is, making it the right fit for the customer profile export, which contains identity attributes like name and contact information. Engagement is for time-stamped behavioral event data describing what a person did, which matches the viewing history export since it captures individual watch events over time. Other is a catch-all for data that provides business context without describing identity or behavior directly, making it the appropriate category for the billing export since monthly payment records are financial in nature rather than identity or interaction data.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q8"
   },
   {
    "id": "d360-cb-033",
    "s": "ingest",
    "q": "Cosmic Fitness App wants to capture real-time behavioral data from its mobile application into Data 360, including screen views, workout starts, and in-app purchase events. The mobile development team has access to Salesforce's native mobile SDK. Which Data 360 connector is designed for this use case?",
    "o": [
     "Salesforce CRM Connector",
     "Amazon S3 Cloud Storage Connector",
     "MuleSoft Direct Connector",
     "Web and Mobile App Connector"
    ],
    "a": [
     3
    ],
    "e": "The Web and Mobile App Connector in Data 360 is specifically designed to capture real-time behavioral and interaction data from websites and mobile applications. It uses Salesforce's native Web SDK and Mobile SDK to track events such as page views, screen interactions, and custom behavioral events, streaming them directly into Data 360 as they occur. The Salesforce CRM Connector is used to ingest object and field data from a Salesforce CRM org; it is not designed to capture real-time behavioral events from a mobile application. The Amazon S3 Cloud Storage Connector ingests data from files stored in an S3 bucket; it requires data to be written to a file first and is not suitable for capturing live in-app events. The MuleSoft Direct Connector is designed for connecting Data 360 to data sources accessible via MuleSoft APIs; while it could be used for custom integrations, it is not the native or recommended solution for mobile SDK event collection.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q9"
   },
   {
    "id": "d360-cb-034",
    "s": "ingest",
    "q": "Cosmic Analytics Corp. stores a large volume of customer behavior data in Snowflake. The data team wants to run segmentation queries in Data 360 against this Snowflake data without physically copying or moving the data into Data 360's storage. Which Data 360 capability enables this approach?",
    "o": [
     "File federation, which reads Parquet files stored in Snowflake's internal stage and makes them available in Data 360 as a Data Lake Object.",
     "The Ingestion API, which allows Snowflake to push records into Data 360 at regular intervals without moving the underlying files.",
     "Batch data transforms, which read data from Snowflake using a scheduled extract and write the results to a Data Lake Object.",
     "Query federation, which pushes SQL queries to Snowflake's compute engine and returns results without storing a copy of the data in Data 360."
    ],
    "a": [
     3
    ],
    "e": "Query federation in Data 360 implements a Zero-Copy pattern by pushing SQL queries directly to the external system's compute engine, in this case, Snowflake, and returning only the query results. The underlying data remains in Snowflake and is never physically copied into Data 360's storage, meeting the requirement to avoid data duplication. Batch data transforms do read and process data, but they write the output to a Data Lake Object in Data 360, which means a copy of the data is created inside Data 360's storage, contrary to the requirement. The Ingestion API is used to push data into Data 360; it results in the data being stored within Data 360, which also creates a copy. File federation reads files from an external object store and makes them accessible as a Data Lake Object; while it avoids full ingestion, it still involves Data 360 reading and processing the files, and it is not the same as query federation against Snowflake.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q10"
   },
   {
    "id": "d360-cb-035",
    "s": "ingest",
    "q": "Cosmic Media Group wants to collaborate with a third-party data partner to find overlapping audiences without exposing raw customer records to the partner. Both parties want to run joint queries on their combined datasets and share only the aggregated results, while the underlying data remains in each party's own environment. Which Data 360 feature supports this requirement?",
    "o": [
     "Data spaces, which allow both parties to share a single Data 360 org and define access rules for each dataset.",
     "Data 360 Clean Rooms, where both parties contribute data to a shared environment, run joint queries, and receive only aggregated results.",
     "Data kits, which package the company's data model and share it with the partner's Data 360 org for joint analysis.",
     "Activation targets, which allow the segment membership list to be exported to a shared Amazon S3 bucket accessible by the partner."
    ],
    "a": [
     1
    ],
    "e": "Data 360 Clean Rooms enable privacy-safe data collaboration between two parties by allowing both to contribute data to a shared environment where queries are executed against the combined dataset. The raw underlying data remains in each party's environment, preventing either party from viewing the other's data; only the query results, such as audience overlap counts or aggregate metrics, are shared. This directly addresses the requirement to collaborate without exposing raw customer records. Data spaces are a within-org feature for separating data between business units in the same Data 360 instance; they are not a cross-organization collaboration tool. Activation targets are used to export segment membership to a destination system for campaign execution; exporting to a shared S3 bucket would expose raw record-level data to the partner, violating the privacy requirement. Data kits are used for migrating Data 360 configurations between orgs; they do not enable joint data analysis.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q11"
   },
   {
    "id": "d360-cb-036",
    "s": "ingest",
    "q": "Cosmic Payments processes millions of card transactions each day. The company wants to tag each incoming transaction event in near real time with a 'high-value' flag whenever the transaction amount exceeds a defined threshold, before the record is written to the data model object. Which Data 360 transformation capability should the consultant use?",
    "o": [
     "Calculated insight, configured to compute a binary high-value indicator for all transaction records on a daily refresh schedule.",
     "Formula field on the data stream, which applies the CASE function to stamp the high-value flag on each record during the initial ingestion mapping.",
     "Streaming data transform, which evaluates each incoming event in near real time and enriches it with the derived flag before writing to the output data lake.",
     "Batch data transform, scheduled to run every hour to evaluate and flag all transactions ingested in the previous period."
    ],
    "a": [
     2
    ],
    "e": "Streaming data transforms in Data 360 process event records as they arrive, evaluating conditions and enriching each record in near real time before writing the output to a data lake object. This makes them the appropriate tool for stamping a derived flag, such as a high-value indicator, on each transaction event at the moment of ingestion, without waiting for a scheduled batch process. A batch data transform runs on a schedule and processes data in bulk; it introduces a delay between ingestion and enrichment that does not meet the near-real-time requirement. A formula field on the data stream applies transformations during the initial field mapping, such as concatenating fields or converting data types, but does not support conditional branching logic like a threshold-based high-value flag in the way a streaming transform does. A calculated insight computes aggregate metrics on a scheduled basis and is not a record-level enrichment tool applied at the moment of ingestion.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q12"
   },
   {
    "id": "d360-cb-037",
    "s": "ingest",
    "q": "Cosmic Recruitment Agency is ingesting candidate profile data into Data 360. The source data includes a 'Preferred Job Title' field, but approximately 30% of records have this field left blank. The data team wants to ensure that a default value of 'Not Specified' is stored whenever the field is null, so that segmentation filters on this field do not produce unexpected results. Which formula function should the consultant use to achieve this?",
    "o": [
     "CAST, to convert the null value to a text type that displays as 'Not Specified'.",
     "DATEDIFF, to calculate the number of days since the field was last updated and replace nulls based on recency.",
     "COALESCE, to return the Preferred Job Title value when present and fall back to 'Not Specified' when it is null.",
     "CONCAT, to combine the Preferred Job Title field with a static default string."
    ],
    "a": [
     2
    ],
    "e": "The COALESCE function returns the first non-null value from a list of expressions. By wrapping the Preferred Job Title field in COALESCE with a static fallback string of 'Not Specified', the formula returns the actual job title when it is populated and substitutes 'Not Specified' for any record where the field is null. This ensures a consistent, non-null value is always present in the data lake object for segmentation purposes. CONCAT combines two or more string values together; it cannot evaluate whether a field is null and substitute a fallback value. CAST converts a field from one data type to another; a null value cast to text remains null and does not produce the string 'Not Specified'. DATEDIFF calculates the elapsed time between two date fields; it is a date arithmetic function and is not applicable to handling null text values.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q13"
   },
   {
    "id": "d360-cb-038",
    "s": "ingest",
    "q": "A data architect at Cosmic Manufacturing wants to understand when batch data transforms are the appropriate tool in a Data 360 implementation. Which two scenarios are valid use cases for a batch data transform?",
    "o": [
     "Detecting a specific sequence of real-time events, such as a cart add followed by no purchase within 10 minutes, and triggering an immediate data action.",
     "Combining fields from two separate data lake objects into a new, enriched data lake object that is refreshed on a nightly schedule.",
     "Pushing a customer's unified profile attributes in real time to an external CRM record the moment a new data stream record is ingested.",
     "Reshaping a single source data lake object that contains multiple entity types into two separate, purpose-built data lake objects."
    ],
    "a": [
     1,
     3
    ],
    "e": "Batch data transforms are designed for scheduled, bulk data processing operations. Combining fields from two separate data lake objects into a new enriched output DLO is a classic join-and-reshape use case that batch transforms handle well, with the output refreshed on a defined schedule. Similarly, reshaping a single source DLO that contains multiple entity types, such as a loyalty record with hotel and airline points in the same row, into two separate purpose-built DLOs is a record-splitting pattern that is ideally suited to batch transforms. Detecting a specific real-time event sequence and triggering an immediate data action is the use case for Streaming Insights, not batch transforms; batch transforms operate on a schedule and cannot respond to individual events as they arrive. Pushing unified profile attributes in real time to an external CRM record requires a Streaming Insight and Data Action combination, or a Flow-based invocable action; batch transforms do not operate in real time and do not write directly to CRM records.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q14"
   },
   {
    "id": "d360-cb-039",
    "s": "ingest",
    "q": "Cosmic Utilities manages customer account data in a legacy on-premise billing system that exposes data through a REST API. The company wants to ingest this data into Data 360 without writing intermediate files to cloud storage. The company's integration team already uses MuleSoft Anypoint Platform. Which connector should the consultant recommend?",
    "o": [
     "Salesforce CRM Connector, configured to pull billing records from the legacy system through a CRM integration object.",
     "Amazon S3 Cloud Storage Connector, after configuring MuleSoft to write billing data to an S3 bucket on a scheduled basis.",
     "MuleSoft Direct Connector for Data Cloud, which ingests unstructured data from sources such as Confluence, Google Drive, and SharePoint directly into Data 360.",
     "MuleSoft Anypoint Connector for Data Cloud, configured to pull records from the billing REST API and push them into Data 360 via the Ingestion API."
    ],
    "a": [
     3
    ],
    "e": "The MuleSoft Anypoint Connector for Data Cloud enables organizations already using MuleSoft Anypoint Platform to connect any MuleSoft-reachable source, including legacy systems that expose REST APIs, directly to Data 360 via the Ingestion API, with no intermediate file storage or custom middleware required. Because the company already has MuleSoft in place, this is the native, low-effort path to ingestion. The Amazon S3 connector requires MuleSoft to first write data to a cloud storage bucket, introducing an intermediate file step that the requirement explicitly rules out. The MuleSoft Direct Connector is designed for ingesting unstructured data from specific knowledge repositories such as Confluence, Google Drive, and SharePoint — it is not intended for structured transactional data from a billing REST API. The Salesforce CRM Connector ingests data from a Salesforce CRM org and cannot connect to a non-Salesforce legacy billing system.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q15"
   },
   {
    "id": "d360-cb-040",
    "s": "ingest",
    "q": "Cosmic Recruitment Agency sends a daily file to an Amazon S3 bucket that contains only the candidate records that were created or updated in the previous 24 hours. The consultant needs to configure the data stream refresh mode so that new records are added, and existing records are updated, without deleting records that are absent from the daily file. Which refresh mode should the consultant select?",
    "o": [
     "Full Refresh, which replaces all existing records in the data lake object with the records in the current file.",
     "Upsert, which inserts new records and updates existing records based on the primary key, leaving records not present in the file unchanged.",
     "Delete and Replace, which deletes all existing records before loading the new file to ensure a clean dataset each day.",
     "Append Only, which adds all records from the new file as additional rows without checking for duplicates or updates."
    ],
    "a": [
     1
    ],
    "e": "Upsert mode in Data 360 compares each incoming record's primary key against the existing records in the data lake object. Records with a matching primary key are updated with the new field values, and records with a new primary key are inserted as new rows. Records in the data lake object that are not present in the incoming file are left unchanged. This is the correct behaviour for a daily incremental file that contains only created or updated records. Full Refresh replaces all existing records with the contents of the current file; records absent from the daily file would be deleted, which is incorrect for an incremental load scenario. The actual refresh modes depend on the connector type. For the S3 connector specifically, the available refresh mode options are Upsert and Full Refresh. \"Delete and Replace\" and \"Append Only\" are not actual refresh modes available in Data 360 for S3 data streams.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q16"
   },
   {
    "id": "d360-cb-041",
    "s": "ingest",
    "q": "A data architect at Cosmic Logistics is setting up a data stream for shipment tracking records in Data 360. The data team expects to frequently query the data lake object by 'Carrier Code' and 'Destination Country' fields in calculated insights and data transforms, even though neither of these fields is the primary key. The architect wants to ensure these queries perform efficiently. Which two configurations should the consultant implement?",
    "o": [
     "Set the primary key of the data stream to 'Carrier Code' to improve lookup performance on that field.",
     "Add a secondary index on the 'Destination Country' field in the data lake object configuration.",
     "Add a secondary index on the 'Carrier Code' field in the data lake object configuration.",
     "Create a batch transform that pre-aggregates records by Carrier Code and Destination Country into a summary data lake object to eliminate the need for indexing."
    ],
    "a": [
     1,
     2
    ],
    "e": "Secondary indexes in Data 360 can be added to non-primary-key fields on a data lake object to enable efficient querying on those fields. Adding a secondary index on 'Carrier Code' and another on 'Destination Country' allows Data 360's query engine to retrieve records filtered or joined on these fields without performing a full table scan, significantly improving the performance of calculated insights and data transforms that reference these fields. Changing the primary key of the data stream to 'Carrier Code' is incorrect because the primary key must uniquely identify each shipment record; Carrier Code is not unique and is not appropriate as a primary key. Changing the primary key would also break upsert behaviour and identity tracking. Creating a pre-aggregated summary DLO via a batch transform addresses query performance in a roundabout way for aggregate queries, but it does not help with row-level queries on individual records and introduces additional complexity; secondary indexes are the purpose-built solution.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q17"
   },
   {
    "id": "d360-cb-042",
    "s": "ingest",
    "q": "Cosmic Architecture Group stores historical project data in Azure Blob Storage as a collection of Parquet files. The data team wants to make this data available in Data 360 for analytical queries without physically copying the files into Data 360's data lake. The files are organized by project year, and a manifest file is used to track which files belong to each dataset. Which Data 360 capability should the consultant configure?",
    "o": [
     "MuleSoft Direct Connector, configured to read from Azure Blob Storage and push the Parquet records into Data 360 via streaming ingestion.",
     "File federation, which uses the manifest file to reference Parquet files in Azure Blob Storage and exposes them as a data lake object without copying the data.",
     "Query federation, which pushes SQL queries from Data 360 to Azure Blob Storage's compute layer and returns the results in real time.",
     "Amazon S3 Cloud Storage Connector, after migrating the Azure Blob Storage files to an S3 bucket."
    ],
    "a": [
     1
    ],
    "e": "File federation in Data 360 is designed for exactly this scenario: it reads Parquet files stored in an external object store, such as Azure Blob Storage, using a manifest file that defines the metadata and paths of the relevant files, and makes them available as a data lake object in Data 360 without physically copying the data. This allows analytical queries to be run against the external files while keeping the data in its original location. Migrating to Amazon S3 first contradicts the requirement to avoid physically copying the data and introduces unnecessary migration effort and cost. The MuleSoft Direct Connector streams data into Data 360, which would result in a copy of the data being stored in Data 360's data lake, again contradicting the no-copy requirement. Query federation pushes SQL queries to an external system's compute engine, such as Snowflake or Redshift; Azure Blob Storage is a file store, not a SQL compute engine, so query federation is not applicable here.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q18"
   },
   {
    "id": "d360-cb-043",
    "s": "ingest",
    "q": "Cosmic Staffing Solutions is configuring a Salesforce CRM Connector data stream to ingest Opportunity records into Data 360. During setup, the consultant notices that some standard Opportunity fields are missing from the available field list in the data stream configuration. What is the most likely explanation for the missing fields?",
    "o": [
     "The integration user in the source CRM org does not have field-level security access to the missing fields, so they are not visible in the data stream configuration.",
     "Data 360 only supports ingestion of custom fields from Salesforce CRM; standard fields must be mapped using a formula field in the data stream.",
     "The Opportunity object must first be activated in the Data 360 Data Model section before its fields become available for mapping in the data stream.",
     "Fields with a data type of 'Formula' or 'Roll-Up Summary' cannot be displayed in the data stream field list and must be recreated using Data 360 formula fields."
    ],
    "a": [
     0
    ],
    "e": "The Salesforce CRM Connector uses a designated integration user in the source CRM org to access objects and their fields. Field-level security settings in the source org control which fields the integration user can read. If a standard Opportunity field has field-level security configured so that the integration user's profile or permission set cannot read it, that field will not appear in the available field list in the Data 360 data stream configuration. Granting the integration user read access to the missing fields in the source org resolves the issue. Data 360 supports ingestion of both standard and custom fields from Salesforce CRM; there is no restriction that limits ingestion to custom fields only. Fields on the Opportunity object do not need to be activated in a separate Data 360 configuration step before they appear; their visibility in the data stream configuration is determined by the integration user's field-level security in the source org. While it is true that some formula and roll-up summary fields may have limitations in certain contexts, the most common and likely cause of missing fields is field-level security, not field type restrictions.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q19"
   },
   {
    "id": "d360-cb-044",
    "s": "ingest",
    "q": "A Data 360 consultant at Cosmic Airlines is reviewing the data stream configurations for two new sources: a flight booking history export and a frequent flyer engagement events export. The data team wants to use both sources in time-based segmentation. Which two data stream category assignments are correct for these sources?",
    "o": [
     "Frequent flyer engagement events → Engagement, because the events capture individual customer interactions and behaviours over time.",
     "Frequent flyer engagement events → Other, because loyalty points earned are a form of non-profile data.",
     "Flight booking history → Profile, because booking records describe attributes of the customer relationship.",
     "Flight booking history → Engagement, because bookings are time-based events with specific occurrence dates."
    ],
    "a": [
     0,
     3
    ],
    "e": "Data stream categories in Data 360 determine how data is classified and used for segmentation and analytics. Flight booking history represents time-based events with specific dates, making Engagement the correct category. This enables time-based segmentation operators based on booking dates. Frequent flyer engagement events capture individual customer interactions and behaviours over time, such as check-ins, upgrades, or lounge visits, making Engagement the correct category as well. This supports event-based and time-window segmentation. Assigning flight booking history to Profile is incorrect because the Profile category is reserved for descriptive attributes and identity data about a person, not their transactional or event history. Assigning frequent flyer engagement events to Other is also incorrect because these are clearly time-series behavioural events that belong in the Engagement category.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q20"
   },
   {
    "id": "d360-cb-045",
    "s": "ingest",
    "q": "Cosmic Research Institute runs complex analytical queries several times per hour against a large dataset stored in an external Amazon Redshift cluster. The data does not change more frequently than once per day. The consultant wants to avoid the cost and latency of running the same SQL against Redshift's compute engine on every request while still keeping the data in its original location without full ingestion into Data 360. Which query federation approach should the consultant recommend?",
    "o": [
     "Cached acceleration query federation, which caches query results in Data 360 and refreshes them on a schedule to serve repeat queries without hitting Redshift each time.",
     "Ingesting the Redshift data fully into Data 360 via the Ingestion API, so all queries run against Data 360's own compute layer.",
     "Live query federation without acceleration, so every request is sent directly to the Redshift compute engine for the freshest possible results.",
     "File federation, which reads the Redshift data as Parquet files from an S3 bucket and makes them available in Data 360 as a data lake object."
    ],
    "a": [
     0
    ],
    "e": "Cached acceleration query federation stores the results of an external query in Data 360 and refreshes the cache on a defined schedule. Because the Redshift data changes only once per day, the cache can be refreshed daily while repeat analytical queries throughout the day are served from the cache, dramatically reducing both the compute cost on Redshift and the query latency compared to hitting the external engine on every request. The data remains in Redshift and is not fully copied into Data 360. Live query federation without acceleration sends every request directly to the Redshift compute engine; running multiple complex queries per hour against Redshift this way incurs high compute costs and latency, which the requirement explicitly aims to avoid. File federation is designed for Parquet files stored in object stores such as Azure Blob Storage or Amazon S3; it is not designed for querying a Redshift cluster directly. Full ingestion via the Ingestion API physically copies the data into Data 360's storage, which contradicts the requirement to keep the data in its original location without full ingestion.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q21"
   },
   {
    "id": "d360-cb-046",
    "s": "ingest",
    "q": "Cosmic Streaming Co. wants to collaborate with an advertising partner to measure the overlap between its subscriber base and the partner's audience data, in order to plan a co-branded campaign. Both parties agree that neither should be able to see the other's raw customer records. Cosmic Streaming Co. uses Data 360. Which capability should the consultant recommend to facilitate this privacy-safe collaboration?",
    "o": [
     "Data spaces, configured so that the advertising partner's data is stored in a dedicated data space within Cosmic Streaming Co.'s Data 360 instance.",
     "Data 360 Clean Rooms, which enable secure collaboration by sharing only aggregate results, such as audience overlap, without exposing raw records.",
     "Activation Target, configured to export Cosmic Streaming Co.'s segment to a shared Amazon S3 bucket that the advertising partner can access.",
     "File federation, configured to read the advertising partner's audience files from their S3 bucket and make them available in Data 360 as a data lake object for direct segmentation."
    ],
    "a": [
     1
    ],
    "e": "Data 360 Clean Rooms are purpose-built for privacy-safe data collaboration between two organisations. Both parties contribute their data to a shared Clean Room environment where joint queries can be executed, such as calculating the audience overlap between Cosmic Streaming Co.'s subscribers and the partner's audience. Only the aggregated results of those queries are shared. Neither party can see the other's individual raw customer records, directly satisfying the mutual privacy requirement. An Activation Target exporting a segment to a shared S3 bucket would expose Cosmic Streaming Co.'s individual subscriber records to the advertising partner, violating the requirement that raw customer records must not be shared. Data spaces provide logical separation of data within a single Data 360 instance. They are designed for internal multi-brand governance, not for cross-organisation privacy-safe collaboration where neither party should see the other's records. File federation makes an external dataset accessible within Data 360 as a data lake object, which would give Cosmic Streaming Co.'s users visibility into the partner's raw audience files, again violating the partner's privacy requirement.",
    "src": "Data 360 Consultant - Data Source Connection & Ingestion, Q22"
   },
   {
    "id": "d360-cb-047",
    "s": "enh",
    "q": "Cosmic Banking wants to build a custom service agent portal that displays a real-time, 360-degree view of each customer, including their unified attributes, contact points, and calculated loyalty score, whenever an agent opens a customer record. The portal is a custom web application hosted outside of Salesforce. Which Data 360 API should the consultant recommend for retrieving this unified profile data?",
    "o": [
     "Profile API",
     "Metadata API",
     "Bulk API",
     "Ingestion API"
    ],
    "a": [
     0
    ],
    "e": "The Profile API is optimized for retrieving a complete, unified customer profile from Data 360 in real time. It returns unified attributes, contact points, and related objects—including calculated insights such as a loyalty score—for a specific individual, making it the ideal choice for powering a live agent-facing portal that needs to display a 360-degree customer view on demand. The Ingestion API is used to push data into Data 360 from external systems; it is not used for reading profile data out of Data 360. The Metadata API is used to manage and deploy metadata definitions such as data model objects and data stream configurations; it does not retrieve customer profile records. The Bulk API is designed for large-volume batch data operations; it is not optimized for real-time, single-record profile retrieval in a customer-facing portal.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q1"
   },
   {
    "id": "d360-cb-048",
    "s": "enh",
    "q": "A senior data analyst at Cosmic Investment Group wants to create a calculated insight that computes the average portfolio value for each customer segment tier—Gold, Silver, and Bronze—only for customers who have held their account for more than two years. The analyst is comfortable with SQL and wants to use the Query Editor approach rather than the Visual Insights Builder. Which SQL components are required to produce this result?",
    "o": [
     "A SELECT with a MAX function, a FROM clause referencing the Portfolio DMO, and a PARTITION BY clause to separate results by segment tier.",
     "A SELECT with a COUNT function, a FROM clause referencing the Unified Individual DMO, and a HAVING clause filtering tiers with fewer than 100 members.",
     "A SELECT with an AVG function, a FROM clause referencing the relevant DMOs, a WHERE clause filtering for accounts older than two years, and a GROUP BY clause on the segment tier field.",
     "A SELECT with a SUM function, a FROM clause referencing the Account DMO, and an ORDER BY clause to rank tiers by average value."
    ],
    "a": [
     2
    ],
    "e": "Computing average portfolio value per segment tier for a filtered customer subset requires several SQL components. The AVG aggregate function calculates the average portfolio value. The FROM clause references the relevant data model objects. The WHERE clause filters records to include only accounts older than two years. The GROUP BY clause then groups records by segment tier so the average is calculated independently for Gold, Silver, and Bronze segments. Using SUM instead of AVG would calculate total portfolio value rather than the average. ORDER BY sorts result rows but does not create grouped aggregations and cannot replace GROUP BY. COUNT returns the number of records within groups rather than average portfolio value. PARTITION BY is generally used with window functions and addresses different analytical use cases from grouped aggregation.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q2"
   },
   {
    "id": "d360-cb-049",
    "s": "enh",
    "q": "A data engineer at Cosmic Supermarket is planning the refresh schedule for a calculated insight that computes each customer's weekly spend. The insight depends on unified individual profiles produced by identity resolution and on transaction records ingested via a nightly S3 data stream. Which two scheduling best practices should the consultant recommend?",
    "o": [
     "Schedule the calculated insight refresh to run immediately after the S3 data stream refresh and identity resolution have both completed, to ensure the insight uses the latest unified data.",
     "Align refresh schedules so data ingestion, identity resolution, and calculated insights run in dependency order.",
     "Run the calculated insight refresh before identity resolution so that the latest transaction data is available in the insight even if unification has not yet been updated.",
     "Schedule the calculated insight to refresh every 15 minutes throughout the day to minimize the time between a new transaction being ingested and the insight being updated."
    ],
    "a": [
     0,
     1
    ],
    "e": "A calculated insight that depends on unified profiles and transaction data should refresh only after upstream dependencies have completed. Running the calculated insight after both the S3 data stream refresh and identity resolution ensures calculations use the latest processed and unified data. Refresh schedules should also be aligned so ingestion, identity resolution, and calculated insight processing occur in dependency order and avoid overlapping execution windows. Refreshing the calculated insight every 15 minutes throughout the day is unnecessary when the source data only updates nightly. More frequent refreshes would consume additional processing resources without producing meaningfully newer results. Running the calculated insight before identity resolution is incorrect because the insight depends on updated unified profiles; otherwise, calculations may use incomplete or outdated profile data.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q3"
   },
   {
    "id": "d360-cb-050",
    "s": "enh",
    "q": "Cosmic Streaming Service wants to identify subscribers who watch more than five hours of content within a single day and trigger a 'Power User' badge award automatically. The viewing event data is already ingested in near real time through the Web and Mobile App Connector. Which Data 360 feature should the consultant configure to detect this condition and initiate the badge award?",
    "o": [
     "Rapid Publish Segment that recalculates membership every hour and activates qualifying subscribers to a Marketing Cloud journey that sends a badge award notification.",
     "Batch Data Transform that runs nightly to identify subscribers whose total daily view time exceeded five hours and writes a flag to the Unified Individual object.",
     "Calculated Insight with a WHERE clause filtering for daily view duration greater than five hours, refreshed every four hours.",
     "Streaming Insight that accumulates viewing event data within a defined time window and triggers a data action when the five-hour threshold is crossed within a single day."
    ],
    "a": [
     3
    ],
    "e": "A Streaming Insight in Data 360 can be configured to evaluate incoming event data within a defined time window and accumulate viewing activity over a rolling daily period. When the accumulated viewing duration exceeds the threshold, the Streaming Insight can drive downstream orchestration or data actions in near real time. This event-driven approach enables responsive detection of qualifying subscribers compared with scheduled batch processing. A Calculated Insight refreshed every four hours would detect the condition with processing delay and is intended for scheduled aggregation rather than near-real-time event analysis. A Rapid Publish Segment activating to a Marketing Cloud journey introduces additional latency because segmentation and activation are not designed for immediate event-threshold detection workflows. A nightly Batch Data Transform would only identify the condition during the next processing cycle, which is too delayed for a same-day badge experience.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q4"
   },
   {
    "id": "d360-cb-051",
    "s": "enh",
    "q": "Cosmic Mortgage Co. has built a single-dimension calculated insight in Data 360 that computes each customer's current loan-to-value (LTV) ratio, with a 1:1 relationship to the Individual DMO. The company wants to display this ratio directly on the Contact record page in Salesforce CRM so that relationship managers can see it without leaving the CRM. Which Data 360 feature should the consultant configure to surface the calculated insight value on the CRM record page?",
    "o": [
     "Copy Fields Enrichment, which writes the calculated insight value from Data 360 to a mapped field on the Salesforce CRM Contact object so it appears on the record page.",
     "Related List Enrichment, which adds a related list component to the Contact page layout, showing the LTV ratio as a row in a list.",
     "Profile API, which the CRM page must call at runtime to retrieve and display the LTV ratio from the unified profile.",
     "Activation Target, configured to export the LTV ratio to a Marketing Cloud data extension linked to the Contact."
    ],
    "a": [
     0
    ],
    "e": "Copy Field Enrichment in Data 360 is designed to write a single field value, such as a calculated insight metric, from a Data 360 Calculated Insight Object directly to a mapped field on a Salesforce CRM object. For Copy Field Enrichment to be applicable, the source Calculated Insight Object must be 1-dimensional with a 1:1 relationship to the Individual DMO or Unified Individual. Once configured, the LTV ratio is automatically written to a designated field on the Contact object, making it natively visible on the Contact record page without any custom development or API calls from the CRM side. An Activation Target exports segment data to an external destination such as Marketing Cloud; it is not a mechanism for writing individual field values to CRM records. Related List Enrichment surfaces a list of related records from Data 360 on a CRM page, such as a list of open cases or recent transactions, but is not designed for displaying a single aggregate metric like an LTV ratio. The Profile API requires the CRM page to make a programmatic API call at runtime to retrieve the value; this requires custom development and does not provide the native field-on-a-record-page experience that Copy Field Enrichment delivers without code.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q5"
   },
   {
    "id": "d360-cb-052",
    "s": "enh",
    "q": "Cosmic Analytics Hub operates a third-party business intelligence (BI) platform that needs to pull a nightly extract of aggregated customer segment metrics from Data 360 for inclusion in its executive reporting suite. The BI platform can execute SQL queries against an external endpoint. Which Data 360 capability should the consultant configure to support this integration?",
    "o": [
     "Profile API, which the BI platform calls for each customer record to retrieve individual profile data that it then aggregates locally.",
     "Ingestion API, which the BI platform uses to push its own reporting metadata into Data 360 for centralized storage.",
     "Query API, which allows the BI platform to submit SQL queries against Data 360 data model objects and calculated insights.",
     "Activation Target, configured to export segment membership to a flat file in an S3 bucket that the BI platform reads nightly."
    ],
    "a": [
     2
    ],
    "e": "The Query API is the appropriate interface for external tools that need to run SQL-based queries against Data 360 data model objects and calculated insights. The BI platform can submit a nightly SQL query to the Query API endpoint, receive aggregated segment metrics in response, and incorporate the results into its reporting suite, all without requiring a file-based export or individual record lookups. The Profile API is optimized for retrieving a complete unified profile for a single individual on demand; using it to retrieve and then aggregate metrics for all customers in a BI platform would require thousands of individual API calls and is not designed for batch analytical use. The Ingestion API is used to push data into Data 360, not to extract data from it; the BI platform would be consuming data, not producing it. An Activation Target exports segment membership as a flat file, which the BI platform could read, but this is a file-based workaround that requires storage infrastructure and scheduling; the Query API provides a more direct, SQL-native integration for a BI tool that already supports SQL queries against external endpoints.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q6"
   },
   {
    "id": "d360-cb-053",
    "s": "enh",
    "q": "Cosmic Property Management wants to surface Data 360 insights directly within Salesforce CRM so that property managers can see relevant customer data without leaving the CRM interface. The team has two specific requirements: display the customer's calculated lifetime spend value as a field on the Contact record, and show a list of the customer's recent maintenance requests (stored as a custom DMO in Data 360) as a related list on the Contact record. Which two features should the consultant configure?",
    "o": [
     "Related List Enrichment, to display the recent maintenance request records from the custom Data 360 DMO as a related list component on the Contact record page.",
     "Profile API, called from a Visualforce page embedded on the Contact record to retrieve and display both the spend value and the maintenance request list.",
     "Activation Target, to export the lifetime spend value to a Marketing Cloud data extension linked to the Contact.",
     "Copy Fields Enrichment, to write the lifetime spend calculated insight value to a mapped field on the Salesforce CRM Contact object."
    ],
    "a": [
     0,
     3
    ],
    "e": "Copy Fields Enrichment writes a single calculated value, such as a lifetime spend metric, from a Data 360 calculated insight to a mapped field on a Salesforce CRM object, making it natively visible on the Contact record page without custom development. Related List Enrichment surfaces related records from a Data 360 DMO, such as maintenance request records, on a CRM record page so users can access customer context directly within Salesforce. Using an Activation Target to export the spend value to Marketing Cloud is an outbound activation mechanism and does not write values directly to CRM record fields. Using the Profile API from an embedded Visualforce page is technically possible but requires custom development to retrieve and render data at runtime. Copy Field Enrichment and Related List Enrichment provide declarative approaches for achieving these outcomes.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q7"
   },
   {
    "id": "d360-cb-054",
    "s": "enh",
    "q": "Cosmic Technology Group wants its business users across multiple departments to access Data 360 data through Tableau dashboards without needing to understand the underlying data model or write SQL. The company wants a centralized layer where business metrics and KPIs are defined once and automatically available to all Tableau users with consistent definitions. Which Data 360 analytics capability addresses this requirement?",
    "o": [
     "Marketing Cloud Intelligence, which centralizes marketing KPI definitions and makes them available to Tableau through a standard data connector.",
     "CRM Analytics Direct Data, which allows Tableau users to query Data 360 data in real time through the CRM Analytics interface.",
     "Data 360 Reports and Dashboards, which provides a native reporting tool where administrators can pre-build reports for all users to access.",
     "Tableau Semantics, which provides a semantic layer with shared business definitions and trusted metrics."
    ],
    "a": [
     3
    ],
    "e": "Tableau Semantics provides a semantic layer that allows organizations to define business metrics, KPIs, and relationships once using familiar business terminology rather than requiring users to understand technical schemas or SQL. These definitions can then be reused to support consistent analytics experiences and trusted metrics across reporting environments. CRM Analytics Direct Data supports access to Data 360 information, but does not function as a centralized semantic layer for KPI definition management. Data 360 Reports and Dashboards provides reporting capabilities rather than semantic abstraction. Marketing Cloud Intelligence focuses primarily on marketing analytics and performance measurement rather than enterprise-wide semantic modeling.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q8"
   },
   {
    "id": "d360-cb-055",
    "s": "enh",
    "q": "Cosmic Contact Centre wants to monitor key service performance metrics, including average handle time, first contact resolution rate, and top customer complaint themes, using a unified analytics solution built on Salesforce data. The solution should combine Data 360 unified customer data, CRM Analytics dashboards, and Einstein Conversation Mining to derive insights from call transcripts. Which Salesforce product combines all three of these capabilities into a single solution?",
    "o": [
     "Data 360 Reports and Dashboards",
     "Marketing Cloud Intelligence",
     "Service Intelligence",
     "Tableau Next"
    ],
    "a": [
     2
    ],
    "e": "Service Intelligence is a Salesforce solution designed to bring together service analytics capabilities into a unified experience. It supports service performance metrics such as handle time and resolution rates while incorporating insights derived from customer interactions and conversational analysis. This enables contact center leaders to analyze operational performance and customer experience in a single environment. Marketing Cloud Intelligence focuses on marketing analytics use cases such as campaign performance and attribution. Tableau Next supports analytics and visualization capabilities, but is not a packaged contact center analytics solution with built-in conversation intelligence functionality. Data 360 Reports and Dashboards provides native reporting capabilities but does not combine CRM Analytics and Einstein Conversation Mining into a service analytics offering.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q9"
   },
   {
    "id": "d360-cb-056",
    "s": "enh",
    "q": "Cosmic Automotive wants to predict the expected trade-in value of each customer's current vehicle, expressed as a continuous dollar amount, based on the vehicle's age, mileage, make, model, and the customer's service history stored in Data 360. Which model type in AI Models (formerly Einstein Studio) Model Builder should the consultant select for this use case?",
    "o": [
     "Predictive Similarity model, to group vehicles into clusters of similar customer and vehicle characteristics.",
     "Regression model, to predict a continuous numeric dollar amount as the target outcome.",
     "Multiclass Classification model, to assign each vehicle to one of five predefined value tiers.",
     "Binary Classification model, to predict whether the trade-in value is above or below a defined threshold."
    ],
    "a": [
     1
    ],
    "e": "A Regression model is the correct choice when the target outcome is a continuous numeric value rather than a discrete category. Predicting trade-in value in dollars, which can take any value within a range rather than a fixed set of labels, is a regression problem. Regression models are designed for scenarios where the goal is to estimate a specific numeric value. A Binary Classification model predicts one of two outcomes, such as whether a vehicle's trade-in value is above or below a threshold, rather than an exact dollar amount. A Multiclass Classification model assigns records to one of several predefined categories, such as value tiers, but cannot predict a precise numeric result. Predictive Similarity model is not an actual AI Models (formerly Einstein Studio) Model Builder model type.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q10"
   },
   {
    "id": "d360-cb-057",
    "s": "enh",
    "q": "A data scientist at Cosmic Insurance has built and deployed a churn prediction model in AI Models (formerly Einstein Studio) that scores each policyholder with a churn probability. The team now wants to use these prediction scores in two ways: to create a segment of high-risk policyholders for a retention campaign, and to trigger a service case in Salesforce CRM when a policyholder's score crosses a defined threshold. Which two configurations support these requirements?",
    "o": [
     "Use a Batch Data Transform to write the churn probability scores to a Data Model Object, then use the score field as a filter in a Segment Canvas to build the high-risk segment.",
     "Export the prediction scores to an Amazon S3 file and re-ingest them as a separate data stream, then build the segment from the re-ingested data stream.",
     "Build a calculated insight that averages the churn scores across all policyholders and activate the insight to a Marketing Cloud journey for the retention campaign.",
     "Configure a Data Cloud-Triggered Flow on the churn score DMO that fires when the score crosses the defined threshold and creates a service case in Salesforce CRM."
    ],
    "a": [
     0,
     3
    ],
    "e": "Writing prediction scores to a Data Model Object via a Batch Data Transform makes them available as a structured field that can be filtered in the Segment Canvas. A high-risk segment is built by filtering for policyholders whose churn probability score exceeds the defined threshold, which can then be activated to a Marketing Cloud retention campaign. Configuring a Data Cloud-Triggered Flow on the churn score DMO provides the event-driven case creation in CRM. When the churn score recalculates and crosses the defined threshold, the flow fires and creates a service case in Salesforce CRM. This is the correct pattern for acting on batch-scored prediction output within Salesforce workflows. Exporting scores to S3 and re-ingesting them as a separate data stream is technically possible, but introduces unnecessary intermediate steps and operational overhead that the Batch Data Transform approach eliminates. Averaging churn scores across all policyholders in a calculated insight produces an aggregate metric, not individual-level scores. This would not identify which specific policyholders are at high risk, and activating an average score to a Marketing Cloud journey does not create targeted retention communications for high-risk individuals.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q11"
   },
   {
    "id": "d360-cb-058",
    "s": "enh",
    "q": "Cosmic Hospitality wants to automatically generate a personalized welcome message for each guest the moment they check in to a hotel. The message should reference the guest's name, their loyalty tier, and their most frequently requested room type, all stored in their unified Data 360 profile. The company wants the message to be generated by a large language model using real guest data, not a static template. Which Salesforce capability enables this use case?",
    "o": [
     "Streaming Insight, which detects the check-in event and sends a hardcoded welcome message template via a data action.",
     "Marketing Cloud Journey Builder, which triggers a personalized welcome email using a template that references merge fields from the guest's subscriber profile.",
     "Calculated Insight, configured to assemble the guest's name, loyalty tier, and room preference into a single concatenated text field.",
     "Prompt Builder, which allows the consultant to create a prompt template that dynamically injects the guest's unified Data 360 profile attributes into a prompt."
    ],
    "a": [
     3
    ],
    "e": "Prompt Builder is Salesforce's declarative tool for creating generative AI prompt templates that dynamically inject Salesforce data, including unified Data 360 profile attributes, into prompts sent to a large language model. Guest information, such as name, loyalty tier, and room preference, can be used as grounding data to generate a uniquely personalized welcome message rather than a fixed template response. A Calculated Insight can concatenate fields into a text value, but it produces stored data rather than dynamically generated natural-language output from an LLM. A Streaming Insight can detect events and trigger actions, but it does not itself generate personalized LLM content. Journey Builder supports template-based personalization using merge fields, but it relies on predefined content rather than generating dynamic responses from a language model.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q12"
   },
   {
    "id": "d360-cb-059",
    "s": "enh",
    "q": "A data analyst at Cosmic Grocery plans to build a calculated insight that computes each customer's total purchase amount over the last 12 months. The analyst opens the Visual Insights Builder in Data 360. What are the minimum components required to create a calculated insight?",
    "o": [
     "A SUM function, a GROUP BY clause, and a join between the Unified Individual and Sales Order objects.",
     "At least two data model objects joined together, plus one measure and one dimension.",
     "At least one measure, one dimension, and a WHERE clause that filters records to the last 12 months.",
     "At least one measure or one dimension, with no additional components required."
    ],
    "a": [
     3
    ],
    "e": "The minimum requirement for creating a calculated insight using the Visual Insights Builder is at least one measure, which defines the numeric computation, such as total purchase amount, or at least one dimension, which defines the grouping, such as the Unified Individual ID. No other components are strictly required to create and save a valid calculated insight. A WHERE clause is optional and not a minimum requirement; it can be added to filter records, but is not needed to produce a valid calculated insight. Joining two or more data model objects is common but not a minimum requirement; a calculated insight can be built on a single object when the required data is already present. Explicitly specifying a SUM function and a GROUP BY clause refers to the SQL Editor approach, not the Visual Insights Builder; the builder abstracts these into measure and dimension selections.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q13"
   },
   {
    "id": "d360-cb-060",
    "s": "enh",
    "q": "Cosmic Electronics wants to trigger a personalized push notification within ten minutes whenever a customer adds a product to their online shopping cart but does not complete the purchase. The company has already ingested real-time website events into Data 360 using the Web and Mobile App Connector. Which Data 360 feature should the consultant use to detect the cart abandonment event and trigger the notification?",
    "o": [
     "Batch Data Transform, scheduled to run every 10 minutes to identify cart events without a corresponding purchase.",
     "Rapid Publish Segment, set to refresh every 10 minutes and activate to a push notification target.",
     "Calculated Insight, configured to run on a 10-minute refresh schedule.",
     "Streaming Insight, which evaluates incoming event data in near real time and triggers a data action when the abandonment condition is met."
    ],
    "a": [
     3
    ],
    "e": "Streaming Insights evaluates data as it arrives in near real time, allowing Data 360 to detect specific event conditions, such as a cart add event without a subsequent purchase event within a defined window, and immediately trigger a data action. This makes them the right tool for time-sensitive use cases like cart abandonment notifications that must fire within minutes of the triggering event. Calculated Insights are batch-based computations that run on a scheduled refresh; even with a 10-minute schedule, there is a lag between the event and the computation, and they are not designed to evaluate streaming event sequences. Batch Data Transforms are also scheduled processes that reshape or aggregate data in bulk; they introduce the same scheduling latency and are not optimized for near-real-time event detection. Rapid Publish Segments reduce the time for segment membership to be refreshed, but still operate on a scheduled basis and do not support event-driven triggering within minutes.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q14"
   },
   {
    "id": "d360-cb-061",
    "s": "enh",
    "q": "A consultant at Cosmic Publishing has created a calculated insight to count the number of articles each customer has read in the last 30 days. However, when the marketing team tries to use this calculated insight in the Segmentation Canvas, it does not appear as an available filter. Which two conditions must be met for a calculated insight to appear in the Segmentation Canvas?",
    "o": [
     "The calculated insight must include a WHERE clause that limits the data to the last 90 days or fewer.",
     "The calculated insight must contain at least one numeric measure in addition to the required dimension.",
     "The calculated insight must contain the Unified Individual ID as a dimension, since this is the primary key of the object being segmented on.",
     "The data model object being segmented on must be included as a JOIN in the calculated insight, with its primary key listed as a dimension."
    ],
    "a": [
     2,
     3
    ],
    "e": "For a calculated insight to appear in the Segmentation Canvas, two conditions must be met. First, the Unified Individual ID must be present as a dimension in the calculated insight. This is the primary key of the Unified Individual object, which is the object the segment is built on, and its presence as a dimension allows the canvas to join the calculated metric back to each individual being segmented. Second, the Unified Individual object must be included as a JOIN in the calculated insight, with its primary key listed as a dimension. Without this join and the corresponding dimension, the calculated insight cannot be evaluated in the context of the segment's base object and will not appear as an available filter. There is no requirement for a WHERE clause or a specific date restriction for a calculated insight to be visible in the Segmentation Canvas; date filtering can be applied within the canvas itself. While calculated insights commonly include numeric measures, the presence of a measure alone is not the condition that controls visibility in the Segmentation Canvas. It is the correct dimension configuration that determines whether the insight appears as an available filter.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q15"
   },
   {
    "id": "d360-cb-062",
    "s": "enh",
    "q": "A data analyst at Cosmic Finance needs to run ad hoc queries against Data 360 data model objects from an external business intelligence tool. The analyst wants to write SQL-style queries to join multiple data model objects and retrieve aggregated results for reporting purposes. Which Data 360 API should the consultant recommend?",
    "o": [
     "Query API",
     "Metadata API",
     "Ingestion API",
     "Profile API"
    ],
    "a": [
     0
    ],
    "e": "The Query API allows external tools and systems to submit SQL-based queries against Data 360 data model objects and data lake objects. It supports joins across multiple objects and can return aggregated results, making it well-suited for ad hoc analytical queries from an external business intelligence tool. The Profile API is optimized for retrieving a complete unified profile for a specific individual; it is not designed for ad hoc multi-object SQL queries or aggregated reporting. The Ingestion API is used to push data into Data 360 from external systems; it is not used for reading or querying data out of Data 360. The Metadata API is used to retrieve metadata about Data 360 entities, but does not execute SQL queries or return data records, making it unsuitable for analytical reporting.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q16"
   },
   {
    "id": "d360-cb-063",
    "s": "enh",
    "q": "Marketing operations manager at Cosmic Travel wants to build a standard report in Data 360 that shows the number of unified individuals grouped by their country of residence, using data from the Individual data model object. Which tool within Data 360 should the consultant recommend for this requirement?",
    "o": [
     "Data Explorer, filtered by country to count records in each group.",
     "Profile Explorer, used to search for individuals and export the results by country.",
     "Data 360 Reports and Dashboards, which allow building standard reports on data model objects and visualizing KPIs in dashboards.",
     "Calculated Insights, which can aggregate the count of individuals by country and display the result as a metric."
    ],
    "a": [
     2
    ],
    "e": "Data 360 Reports and Dashboards is the native reporting tool that allows users to create standard reports directly on data model objects, including the Individual object. Reports can group, filter, and count records by any field, and the results can be visualized as dashboard components to track KPIs and trends over time, making it the appropriate tool for this requirement. Data Explorer is a data inspection tool designed for browsing individual records and applying ad hoc filters; it is not designed for building structured, shareable reports with grouping and aggregation. Profile Explorer is used to look up and inspect specific unified individual profiles; it is not a reporting tool and does not support grouped aggregations. Calculated Insights can compute the count of individuals by country as a metric, but they are a data enrichment feature, not a reporting tool; the output is a derived field, not a formatted report that can be saved and shared.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q17"
   },
   {
    "id": "d360-cb-064",
    "s": "enh",
    "q": "Cosmic Automotive wants to allow its executive team to explore customer engagement data from Data 360 through an interactive analytics platform that supports drill-down filtering, trend visualizations, and the ability to act on records directly from the dashboard. The company already has CRM Analytics licenses. Which analytics option should the consultant recommend?",
    "o": [
     "Data 360 Reports and Dashboards, which provide native reporting on data model objects within the Data 360 interface.",
     "CRM Analytics Direct Data for Data 360, which enables real-time querying of Data 360 data from CRM Analytics dashboards.",
     "Marketing Cloud Intelligence, which connects and harmonizes marketing data for campaign performance reporting.",
     "Profile Explorer, which allows executives to search and filter unified individual profiles interactively."
    ],
    "a": [
     1
    ],
    "e": "CRM Analytics Direct Data for Data 360 enables real-time querying of Data 360 data directly within CRM Analytics dashboards. It supports interactive drill-down, trend visualizations, and the ability to act on Salesforce records from the dashboard, all without requiring a separate data loading step. Because the company already has CRM Analytics licenses, this is the most efficient and appropriate recommendation. Data 360 Reports and Dashboards provide native reporting within Data 360 but do not offer the advanced interactive analytics capabilities, such as drill-down filtering across multiple dimensions and direct record actions, that CRM Analytics provides. Marketing Cloud Intelligence is designed for marketing performance reporting, such as campaign ROI and channel attribution; it is not a general-purpose analytics platform for customer engagement data. Profile Explorer is a record-lookup tool for inspecting individual unified profiles; it is not an analytics platform and does not support trend visualizations or executive dashboards.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q18"
   },
   {
    "id": "d360-cb-065",
    "s": "enh",
    "q": "Cosmic Telecom wants to use AI Models (formerly Einstein Studio) in Data 360 to build a predictive model that identifies customers who are likely to cancel their subscription within the next 60 days. The prediction should result in a clear yes-or-no determination for each customer: either the customer will churn or they will not. Which model type in Einstein Studio's Model Builder should the consultant select?",
    "o": [
     "Clustering model, because the goal is to group customers by their churn risk level.",
     "Binary Classification model, because the target outcome has exactly two possible values.",
     "Multiclass Classification model, because there are multiple customer segments that could churn.",
     "Regression model, because the churn probability is a numeric score between zero and one."
    ],
    "a": [
     1
    ],
    "e": "Binary Classification models are designed for predicting outcomes that have exactly two possible values, in this case, churn or no churn. Einstein Studio's Model Builder supports this model type and produces a probability score for each individual, allowing the Telecom to prioritize outreach for those with the highest predicted churn risk. A Regression model predicts a continuous numeric value, such as expected revenue or days until cancellation; it is not appropriate for a binary yes-or-no outcome. A Multiclass Classification model is used when the outcome can take three or more distinct values; a two-outcome churn prediction does not require this model type. Clustering is an unsupervised learning approach that groups records by similarity without a predefined target outcome; it is used for exploratory segmentation, not for predicting a specific labeled outcome like churn.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q19"
   },
   {
    "id": "d360-cb-066",
    "s": "enh",
    "q": "Cosmic Financial Services is implementing Einstein Generative AI features that use Data 360 customer data to generate personalized financial summaries for relationship managers. The company's compliance team wants to ensure that sensitive customer data is not retained by any third-party large language model provider, and that all AI-generated outputs are logged for audit purposes. Which capability ensures both of these requirements are met?",
    "o": [
     "Data spaces in Data 360, which restrict which users can access the data used in AI prompts.",
     "The Einstein Trust Layer, which prevents third-party LLMs from retaining customer data and stores AI audit and feedback data in Data 360.",
     "Identity resolution, which anonymizes customer records before they are sent to the generative AI model.",
     "Data masking in the data stream configuration, which replaces sensitive field values with placeholder tokens before the data reaches the AI."
    ],
    "a": [
     1
    ],
    "e": "The Einstein Trust Layer is Salesforce's built-in security framework for generative AI. It ensures that data sent to third-party large language models is not used for model training or retained outside of Salesforce, protecting customer data privacy. It also enables the collection and storage of AI audit and feedback data in Data 360, giving compliance teams a complete record of AI-generated outputs for review and governance purposes. Data spaces control which users and data streams are accessible within a particular business unit boundary in Data 360; they do not govern how data is handled by external LLMs or manage AI audit logging. Identity resolution merges and reconciles customer records into unified profiles; it is not an anonymization tool and does not control what data is sent to generative AI models. Data stream masking can obscure field values during ingestion, but it is a data preparation step, not an AI governance mechanism; it does not address LLM data retention or audit logging.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q20"
   },
   {
    "id": "d360-cb-067",
    "s": "enh",
    "q": "Cosmic Retail Group has an existing customer propensity-to-buy model trained in Amazon SageMaker by its internal data science team. The team wants to use the prediction scores from this model within Salesforce workflows, such as triggering a Next Best Action recommendation for sales reps, without retraining the model in Salesforce. Which AI Models (formerly Einstein Studio) capability allows the team to achieve this?",
    "o": [
     "Create a predictive AI model from scratch using Model Builder, reimplementing the existing model's logic in AI Models.",
     "Use Bring Your Own Large Language Model (BYOLLM) to connect SageMaker as a foundation model for generating propensity scores.",
     "Export the SageMaker model scores to an Amazon S3 file and ingest them into Data 360 as a data stream for use in calculated insights.",
     "Use Bring Your Own Model (BYOM) to connect the SageMaker model to AI Models and consume its predictions within Salesforce workflows."
    ],
    "a": [
     3
    ],
    "e": "Bring Your Own Model (BYOM) in AI Models allows organizations to connect externally trained predictive AI models, such as those built in Amazon SageMaker, Google Cloud Vertex AI, or Databricks, directly to AI Models. Once connected, the model's predictions can be consumed within Salesforce workflows through invocable actions in Flow Builder, making it possible to trigger Next Best Actions or other automations based on the model's output without retraining or reimplementing the model. Reimplementing the model in Model Builder from scratch defeats the purpose of leveraging the existing SageMaker model and introduces unnecessary duplication of effort. Exporting scores to S3 and ingesting them as a data stream is technically feasible but introduces operational overhead that BYOM eliminates. BYOLLM is specifically designed for connecting large language models for generative AI use cases, such as text generation; it is not used for connecting predictive classification models like a propensity-to-buy model.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q21"
   },
   {
    "id": "d360-cb-068",
    "s": "enh",
    "q": "A data architect at Cosmic Retail Group wants to create a calculated insight that computes the lifetime value (LTV) of each unified customer by summing all of their historical purchase amounts. The purchase data is stored in the Sales Order data model object, and customers are unified in the Unified Individual data model object. Which sequence of data model object joins is required in the calculated insight to enable this calculation?",
    "o": [
     "Unified Individual → Unified Link Individual → Sales Order",
     "Sales Order → Individual → Unified Individual",
     "Unified Individual → Individual → Sales Order",
     "Sales Order → Unified Individual"
    ],
    "a": [
     0
    ],
    "e": "To compute a metric at the Unified Individual level using data from the Sales Order object, the calculated insight must traverse the relationship from the Unified Individual through the Unified Link Individual to the Sales Order. The Unified Link Individual is an intermediary object that links Unified Individuals to their constituent source Individual records, which in turn are associated with Sales Order records. This join path correctly attributes all related sales orders to each unified customer profile. Starting the join from Sales Order and traversing through Individual to Unified Individual is the reverse direction and does not correctly anchor the metric at the Unified Individual level for segmentation use. Joining Unified Individual directly to Individual and then to Sales Order skips the Unified Link Individual, which is the required intermediary connecting unified profiles to their constituent source records. Joining Sales Order directly to Unified Individual without the intermediary objects does not follow the correct data model relationship and would not produce accurate results.",
    "src": "Data 360 Consultant - Enhancements Sharing & Analysis, Q22"
   },
   {
    "id": "d360-cb-069",
    "s": "harm",
    "q": "Cosmic Banking has implemented Data 360 and configured an identity resolution ruleset that uses email address as the sole matching criterion. After running the ruleset, a data steward notices that several distinct individuals who share a corporate email address, such as a shared department inbox, are being merged into a single unified profile, which is causing inaccurate customer records. The data steward wants to correct this without disrupting the existing ruleset that is used in production segments. What should the consultant recommend?",
    "o": [
     "Modify the existing production ruleset to add additional matching criteria, then re-run it immediately to update all unified profiles.",
     "Increase the consolidation rate threshold in the existing ruleset settings to reduce the number of merged profiles.",
     "Delete the existing ruleset and create a new one that removes the email address matching criterion entirely.",
     "Create a stricter identity resolution ruleset, compare results with the current version, and migrate after validation."
    ],
    "a": [
     3
    ],
    "e": "The recommended approach when correcting over-matching in identity resolution is to create a new ruleset with stricter criteria—such as requiring a match on both email address and full name, or adding a Party Identification match—and then compare the results of both rulesets before migrating. This protects the existing production segments while the new ruleset is validated. Deleting the existing ruleset immediately removes the configuration that production segments depend on and does not allow for a comparison of results before the change takes effect. Modifying the existing production ruleset directly and re-running it immediately puts production segments at risk of using incorrect unified profiles during the transition period. There is no consolidation rate threshold setting that controls the strictness of matching; the consolidation rate is a read-only metric that reflects the outcome of the ruleset, not a configurable parameter.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q1"
   },
   {
    "id": "d360-cb-070",
    "s": "harm",
    "q": "During a project review meeting, the head of data at Cosmic Grocery explains that the company has customer records spread across a point-of-sale system, an online ordering platform, and a loyalty app. Many customers have accounts in more than one of these systems under slightly different names or email addresses. The consultant recommends using identity resolution in Data 360 to address this challenge. Which outcome does identity resolution produce?",
    "o": [
     "It exports a deduplicated list of customers to a CSV file that can be shared with each source system for cleanup.",
     "It merges all source records into a single data lake object and assigns a new primary key to the combined record.",
     "It deletes duplicate records from the source systems to ensure each customer exists only once across all platforms.",
     "It uses match and reconciliation rules to link related customer records into a Unified Individual profile without changing the source data."
    ],
    "a": [
     3
    ],
    "e": "Identity resolution in Data 360 applies configurable match rules to identify records across data sources that likely belong to the same real-world individual, and then applies reconciliation rules to determine which attribute values to surface on the resulting Unified Individual profile. The source data in the Data Lake Objects is never modified; identity resolution creates a new, separate layer of unified profiles that link back to the originating source records. Identity resolution does not delete or alter records in the source systems; it operates on the data already ingested into Data 360 without writing back to the originating platforms. Records from different sources are not merged into a single data lake object; each source retains its own DLO, and the Unified Individual DMO is a separate, derived object that references them. Identity resolution does not produce an exportable CSV file; its output is the Unified Individual DMO within Data 360.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q2"
   },
   {
    "id": "d360-cb-071",
    "s": "harm",
    "q": "Cosmic Banking wants to match customer records across its CRM system and its mobile banking app. The email addresses in both systems are stored in consistent formats, but the names are sometimes entered with different capitalizations or minor spelling variations. The data team wants to match on email address with strict precision and match on name with tolerance for minor variations. Which combination of match methods should the consultant configure in the identity resolution ruleset?",
    "o": [
     "Exact match on email address and fuzzy match on name.",
     "Exact match on email address and exact match on name.",
     "Fuzzy match on email address and exact match on name.",
     "Normalized match on email address and fuzzy match on name."
    ],
    "a": [
     0
    ],
    "e": "Exact match compares field values character-for-character and only produces a match when the values are identical. Since email addresses in both systems are consistently formatted, exact match is appropriate and provides the strictest, most reliable matching for this field. Fuzzy match uses phonetic and similarity algorithms to identify values that are likely the same despite minor variations in spelling or capitalization, making it suitable for name fields where slight differences are common. Using exact match on both fields would fail to match records where the name is spelled slightly differently, even when the email addresses are identical. Using fuzzy match on email addresses introduces unnecessary risk of false positives; email addresses either match exactly or they do not. Normalized match is designed for fields like email, phone, and address, where formatting variations are common; while it could work for email, exact match is more precise when the formats are already consistent.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q3"
   },
   {
    "id": "d360-cb-072",
    "s": "harm",
    "q": "Cosmic Bank Trust has multiple data sources feeding customer records into Data 360. The bank's CRM system is considered the most authoritative source for customer names and addresses. However, for phone numbers, the bank wants to always use the most recently updated value regardless of which source it comes from. Which combination of reconciliation rules should the consultant configure?",
    "o": [
     "Source Priority for name and address fields, with CRM ranked first; Last Updated for phone number.",
     "Most Frequent for name and address fields; Source Priority for phone number.",
     "Source Priority for name and address fields, with CRM ranked first; Most Frequent for phone number.",
     "Last Updated for name and address fields; Source Priority for phone number, with CRM ranked first."
    ],
    "a": [
     0
    ],
    "e": "Reconciliation rules determine which value Data 360 selects for each field on the Unified Individual profile when the same field has different values across sources. Source Priority allows the consultant to rank data sources in order of trustworthiness; by ranking CRM first, name and address values from CRM will always take precedence. Last Updated selects the value from whichever source was most recently modified, regardless of source—this directly satisfies the requirement to always use the most recently updated phone number. Most Frequent selects the value that appears most frequently across all sources; this is not appropriate for name and address because it does not guarantee the CRM value is chosen, and it is not appropriate for phone number because frequency does not indicate recency. Applying Last Updated to name and address would override the CRM's authoritative values whenever another source has a more recent update, which conflicts with the stated requirement. Most Frequent for phone number selects the most common value across sources, not the most recent one.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q4"
   },
   {
    "id": "d360-cb-073",
    "s": "harm",
    "q": "Cosmic Rewards Program uses a unique Loyalty Member ID as the primary identifier across all of its customer-facing systems. This Loyalty Member ID is different from the internal system IDs used in the company's CRM and its point-of-sale system. The data team wants to use the Loyalty Member ID as the matching criterion in identity resolution to link records from both systems that belong to the same customer. Which data model object should the consultant map the Loyalty Member ID to?",
    "o": [
     "Contact Point Email",
     "Unified Individual",
     "Individual",
     "Party Identification"
    ],
    "a": [
     3
    ],
    "e": "The Party Identification data model object is designed to store external or custom identifiers that can be used to match individuals across data sources. By mapping the Loyalty Member ID from both the CRM and the point-of-sale system to Party Identification with the same Identification Name, the identity resolution match rule can use this shared identifier to link records that belong to the same customer. The Individual object stores core identity attributes such as first name, last name, and date of birth; it is not designed to hold custom external identifiers like a loyalty ID. Contact Point Email stores email address records and is used for matching based on email; it is not the appropriate object for a custom loyalty identifier. The Unified Individual is the output of identity resolution, not an input; it cannot be mapped to during data stream configuration.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q5"
   },
   {
    "id": "d360-cb-074",
    "s": "harm",
    "q": "Cosmic Insurance has configured an identity resolution ruleset that includes a reconciliation rule using the 'Last Updated' method for the phone number field. Some source records have a null value in the phone number field. The data team wants to ensure that null values are not considered when the reconciliation rule selects the phone number to display on the unified profile. Which option in the identity resolution configuration should the consultant enable?",
    "o": [
     "Ignore Empty Value",
     "Filter Blank Attributes",
     "Skip Null Fields",
     "Exclude Empty Records"
    ],
    "a": [
     0
    ],
    "e": "The 'Ignore Empty Value' option in the identity resolution reconciliation rule configuration instructs Data 360 to skip null or empty values when applying the reconciliation logic. When enabled, the reconciliation rule will select the best non-null value for the field according to the configured method, in this case, the most recently updated non-null phone number, rather than potentially surfacing a null value on the unified profile. The other options, Exclude Empty Records, Skip Null Fields, and Filter Blank Attributes, are not valid configuration options within Data 360's identity resolution reconciliation settings. 'Ignore Empty Value' is the correct and only supported option for this behavior.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q6"
   },
   {
    "id": "d360-cb-075",
    "s": "harm",
    "q": "Cosmic Department Store is mapping its customer data to the Data 360 data model. The store has three types of data to map: individual customer records with names and contact details, purchase transaction records with order amounts and dates, and product catalog records with product names and categories. Which subject area assignment correctly maps each data type to the Customer 360 Data Model?",
    "o": [
     "Customer records → Party; Purchase transactions → Sales Order; Product catalog → Product",
     "Customer records → Engagement; Purchase transactions → Product; Product catalog → Party",
     "Customer records → Sales Order; Purchase transactions → Party; Product catalog → Engagement",
     "Customer records → Product; Purchase transactions → Engagement; Product catalog → Sales Order"
    ],
    "a": [
     0
    ],
    "e": "The Customer 360 Data Model organizes data into subject areas based on what the data represents. The 'Party' subject area is used for individuals, organizations, and their identifying attributes, making it the correct mapping for customer records. The 'Sales Order' subject area is designed for transactional purchase data, including order amounts, dates, and line items. The 'Product' subject area stores product catalog information such as names, descriptions, and categories. Mapping customer records to Sales Order is incorrect because Sales Order is reserved for transactional data, not identity attributes. Mapping purchase transactions to Party is incorrect because Party describes who an entity is, not what they have purchased. Engagement is a subject area for interaction events, such as email opens or website visits, not for customer identity or purchase records.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q7"
   },
   {
    "id": "d360-cb-076",
    "s": "harm",
    "q": "Cosmic Retail Group stores customer email addresses in a custom Salesforce CRM object called 'Customer_Email__c', which has a lookup relationship to the standard Contact object. The marketing team needs these email addresses to be available in Data 360 so they can be used as contact points during activation to Marketing Cloud Engagement. To which data model object should the consultant map the email address field?",
    "o": [
     "Individual",
     "Contact Point Email",
     "Party Identification",
     "Contact"
    ],
    "a": [
     1
    ],
    "e": "The Contact Point Email data model object in Data 360 is specifically designed to store email address records for individuals. When email addresses are mapped to this object, they become available as contact points that can be used during activation to email-based channels such as Marketing Cloud Engagement. Data 360 requires a Contact Point Email to be present for a unified individual to be included in a Marketing Cloud activation. The Individual object stores identity attributes such as first name, last name, and date of birth; it does not store email addresses, which belong in a dedicated Contact Point object. The Contact object in the Customer 360 Data Model is distinct from the Contact Point Email DMO; mapping email addresses to Contact would not make them available as activation contact points. Party Identification stores external identifiers used for matching purposes; it is not used for email addresses.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q8"
   },
   {
    "id": "d360-cb-077",
    "s": "harm",
    "q": "Cosmic Airlines is ingesting flight booking data into Data 360. The standard Sales Order data model object covers most of the booking attributes, but the airline also needs to capture a 'Seat Class' field (Economy, Business, or First Class) that is not part of the standard model. What should the consultant recommend to capture this additional field while maintaining alignment with the standard data model?",
    "o": [
     "Use a calculated insight to derive the Seat Class value from existing Sales Order fields and display it as a metric.",
     "Map the Seat Class field to the Party Identification object using a custom Identification Name.",
     "Map the standard booking fields to the Sales Order data model object and add a custom attribute for the Seat Class field directly on the Sales Order object.",
     "Create an entirely new custom data model object to store all booking fields, including those already available in the standard Sales Order object."
    ],
    "a": [
     2
    ],
    "e": "The recommended approach is to use the standard Sales Order data model object for all standard booking fields and extend it by adding a custom attribute for the Seat Class field. Data 360 allows standard DMOs to be extended with custom attributes, enabling organizations to capture unique business data while still benefiting from the standard model's compatibility with identity resolution, segmentation, and activation features. Creating an entirely new custom DMO for all booking fields is unnecessary and would lose the built-in benefits of the standard Sales Order object. Mapping Seat Class to Party Identification is incorrect because Party Identification is designed for external identifiers used in matching, not for describing transaction attributes. A calculated insight can compute metrics from existing data but cannot introduce a new data capture field; if Seat Class is not stored somewhere in the data model, a calculated insight cannot derive it.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q9"
   },
   {
    "id": "d360-cb-078",
    "s": "harm",
    "q": "Cosmic Telecom is configuring an identity resolution ruleset. The data team has decided to create two separate match rules within the same ruleset: Rule 1 matches on email address only, and Rule 2 matches on mobile phone number only. The team wants Data 360 to merge records into a single unified profile if either rule finds a match. How does Data 360 evaluate multiple match rules within a single ruleset?",
    "o": [
     "Data 360 evaluates each match rule independently and merges records if any rule produces a match.",
     "Data 360 assigns a confidence score to each match rule and only merges records when the combined score exceeds a manually configured threshold.",
     "Data 360 evaluates the match rules in sequence and stops at the first rule that produces a match, discarding the remaining rules for that record pair.",
     "Data 360 requires all match rules within a ruleset to be satisfied simultaneously before records are merged into a unified profile."
    ],
    "a": [
     0
    ],
    "e": "Within a single identity resolution ruleset in Data 360, multiple match rules are evaluated independently and combined with a logical OR. This means that if any one of the defined match rules finds a link between two records, such as a match on email address or mobile phone number, those records are merged into a unified profile. This approach allows a ruleset to catch matches that share only one type of identifier. Requiring all match rules to be satisfied simultaneously would apply a logical AND, which is much stricter and would miss many valid matches. Data 360 does not stop at the first matching rule. All rules are evaluated independently for each record pair. Data 360 also does not use a manually configured confidence threshold score across multiple rules. The evaluation is rule-based rather than score-based.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q10"
   },
   {
    "id": "d360-cb-079",
    "s": "harm",
    "q": "Cosmic Real Estate has three data sources contributing to identity resolution: a CRM system, a property portal, and a call centre database. For the customer's preferred contact method field, the company wants to use the value that appears most frequently across all three sources, on the basis that a consistently recorded preference is more reliable than the most recent or most authoritative one. Which reconciliation rule should the consultant configure for this field?",
    "o": [
     "Last Updated, selecting the value from whichever source recorded the preference most recently.",
     "First Occurring, selecting the value that was recorded earliest across all contributing source records.",
     "Source Priority, ranking the CRM as the most authoritative source for the preferred contact method.",
     "Most Frequent, selecting the value that appears most frequently across all source records."
    ],
    "a": [
     3
    ],
    "e": "The Most Frequent reconciliation rule selects the field value that appears most frequently across all the source records linked to a unified individual. When a preference is consistently recorded the same way across multiple systems, this rule surfaces the consensus value. It is well-suited for scenarios where agreement across sources matters more than recency or source authority. Source Priority ranks sources by trustworthiness and selects the value from the highest-ranked source. This does not account for consensus across all three systems. Last Updated selects the most recently recorded value regardless of consistency. A single recent update from one system could override a preference that is consistent in the other two. First Occurring is not a standard reconciliation rule option in Data 360. The available options are Source Priority, Most Frequent, and Last Updated.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q11"
   },
   {
    "id": "d360-cb-080",
    "s": "harm",
    "q": "A Data 360 consultant has been asked to tighten the identity resolution matching criteria for Cosmic Credit Services after the marketing team reported that some unified profiles appear to contain records from different individuals. The production ruleset is actively used by multiple segments and activations. Which two steps should the consultant take to implement the changes safely?",
    "o": [
     "Compare the consolidation rate and individual profile results of the new ruleset against the existing ruleset to validate accuracy.",
     "Delete the existing production ruleset before creating the new one to avoid conflicts between the two rulesets during validation.",
     "Directly edit the existing production ruleset to add the stricter criteria and immediately re-run it to apply the changes.",
     "Create a new identity resolution ruleset with the stricter matching criteria and run it alongside the existing production ruleset."
    ],
    "a": [
     0,
     3
    ],
    "e": "The safe approach to changing an active identity resolution ruleset is to create a new ruleset with stricter criteria and run it alongside the existing one. This allows the consultant to compare the results of both rulesets, including consolidation rate and individual profile composition, to validate that the new criteria produce more accurate unified profiles before switching production segments and activations. Directly editing the existing production ruleset puts active segments and activations at risk during the transition. Deleting the existing ruleset before validation would break all dependent segments and activations, leaving the production environment without valid unified profiles.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q12"
   },
   {
    "id": "d360-cb-081",
    "s": "harm",
    "q": "Cosmic Pharmaceutical has run identity resolution and the data steward notices that many customers who are clearly the same person have not been merged into a unified profile. Investigation reveals that phone numbers in one source system are stored with a country code prefix such as '+44 7911 123456', while the other source stores them as '07911123456' without a country code. Which match method should the consultant configure to handle this formatting inconsistency?",
    "o": [
     "Custom match rule using a CAST formula to convert both fields to a numeric type, removing all non-numeric characters before comparison.",
     "Fuzzy match, which uses phonetic similarity algorithms to identify phone numbers that sound alike when spoken aloud.",
     "Exact match, which will correctly identify the numbers as equivalent once the data streams are refreshed.",
     "Exact Normalized match, which standardises phone number formats, such as stripping country codes and formatting, before comparing values."
    ],
    "a": [
     3
    ],
    "e": "The Exact Normalized match method is specifically designed for fields like phone numbers, where the same value can appear in different formats across source systems. It applies standardization logic, such as removing country codes, spaces, and special characters, before comparing the values. This correctly identifies '+44 7911 123456' and '07911123456' as the same phone number. Exact match performs a character-for-character comparison and would not recognise the two formats as equivalent. Fuzzy match is intended for name variations and is not suitable for phone numbers. A custom CAST formula approach adds unnecessary complexity compared to using the built-in Exact Normalized match option.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q13"
   },
   {
    "id": "d360-cb-082",
    "s": "harm",
    "q": "A data architect at Cosmic Apparel is explaining the identity resolution data model to a new team member. The team member asks what the Unified Link Individual object is and what role it plays in the unified data model. Which statement correctly describes the Unified Link Individual object?",
    "o": [
     "The Unified Link Individual stores reconciled customer attributes, such as name and email, for each unified profile.",
     "The Unified Link Individual records links between a Unified Individual profile and related source Individual records.",
     "The Unified Link Individual is a preserved copy of source Individual records created before identity resolution runs.",
     "The Unified Link Individual stores the match and reconciliation rule configurations used by the active identity resolution ruleset."
    ],
    "a": [
     1
    ],
    "e": "The Unified Link Individual is an intermediary data model object that acts as a bridge between the Unified Individual and the source Individual records that were linked together to form it. For every source Individual record that contributed to a Unified Individual profile, there is a corresponding Unified Link Individual record that records this relationship. This linkage is essential for joining unified profiles back to transactional and engagement data, such as Sales Orders, in calculated insights, because the join path must pass through Unified Link Individual. The reconciled attribute values, such as name and email, are stored on the Unified Individual object itself, not on the Unified Link Individual. The identity resolution ruleset configuration, including match rules and reconciliation rules, is stored in the ruleset definition, not in the Unified Link Individual object. The Unified Link Individual is not a pre-ingestion backup copy of source records; it is created as an output of the identity resolution process after matching and reconciliation have been performed.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q14"
   },
   {
    "id": "d360-cb-083",
    "s": "harm",
    "q": "Cosmic Food Delivery has ingested new driver partner data through an Amazon S3 data stream. The operations team wants to run identity resolution on the updated data, then refresh the calculated insight that scores each driver's reliability rating, and finally publish a new segment of high-reliability drivers for an activation. In which order should these processes be run to ensure the segment reflects the latest data?",
    "o": [
     "Identity Resolution → Refresh Data Stream → Calculated Insight → Publish Segment",
     "Calculated Insight → Refresh Data Stream → Identity Resolution → Publish Segment",
     "Refresh Data Stream → Identity Resolution → Calculated Insight → Publish Segment",
     "Refresh Data Stream → Calculated Insight → Identity Resolution → Publish Segment"
    ],
    "a": [
     2
    ],
    "e": "The correct processing sequence follows the dependency chain in Data 360. The data stream should be refreshed first so the latest driver partner records from S3 are ingested into the data lake object. Identity resolution is then run so updated records can be processed into unified profiles using the latest available data. The calculated insight is refreshed next because it depends on updated profile data to compute reliability ratings correctly. Finally, the segment is published using the refreshed calculated insight values, so the activation reflects the latest processed data. Running identity resolution before the data stream refresh would process outdated data that does not include the new driver records. Running the calculated insight before identity resolution could produce metrics based on incomplete profile data. Running the calculated insight immediately after the data stream refresh also breaks the dependency chain because the profile data has not yet been updated through identity resolution.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q15"
   },
   {
    "id": "d360-cb-084",
    "s": "harm",
    "q": "Cosmic Events Co. is ingesting event attendance records into Data 360. Each record captures which event a customer attended, the date of attendance, and the customer's satisfaction rating after the event. None of the standard Data 360 data model objects map well to this type of data. The consultant decides to create a custom data model object. To which subject area should the custom DMO be assigned, given that the attendance records capture time-stamped customer interactions?",
    "o": [
     "Party, because the records are linked to individual customers.",
     "Sales Order, because the customer paid for a ticket to attend the event.",
     "Product, because the event itself is a product that the company offers.",
     "Engagement, because the records capture time-based customer interactions."
    ],
    "a": [
     3
    ],
    "e": "Custom DMOs should be assigned to the subject area that best reflects the nature of the data they contain. Event attendance records capture a customer interaction at a specific point in time, including a timestamp, satisfaction rating, and reference to the event attended. This aligns with engagement data, which represents behavioral interactions over time. The Party subject area is intended for data describing the identity and attributes of a person or organization, not their interactions. Sales Order is used for commercial transaction records involving financial exchanges; while a ticket purchase could be modeled separately as a Sales Order, the attendance event itself is an interaction record rather than a transaction. Product is used for catalog or offering information and is not intended for records that capture customer attendance at individual event instances.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q16"
   },
   {
    "id": "d360-cb-085",
    "s": "harm",
    "q": "Cosmic Telecom is mapping customer records from three source objects into Data 360. The mapping team asks which data model objects they should use to store: (1) the customer's mobile phone number for use as a contact point during activation, and (2) an external account reference number used by the billing system to identify the customer. Which two mappings are correct?",
    "o": [
     "External billing account reference number → Contact Point Email DMO, by creating a custom attribute on the Contact Point Email object.",
     "Mobile phone number → Individual DMO, by mapping it to a custom attribute added to the Individual object.",
     "Mobile phone number → Contact Point Phone DMO, so it is available as a contact point for SMS activations.",
     "External billing account reference number → Party Identification DMO, using a shared Identification Name across systems."
    ],
    "a": [
     2,
     3
    ],
    "e": "The Contact Point Phone data model object is designed to store phone numbers that can be used as contact points for SMS or voice-based activations. Mapping a mobile phone number to this object makes it available as a selectable contact point in activation configuration. The Party Identification object is designed to store external identifiers such as account reference numbers, loyalty IDs, and identifiers from external systems. A shared Identification Name can also support identity resolution configurations across multiple data sources. Mapping the mobile phone number to the Individual DMO as a custom attribute would store it as a profile attribute rather than a contact point and would not be recognized by the activation framework as a phone number contact point for SMS campaigns. Mapping the external billing account reference number to Contact Point Email is incorrect because that object is intended for email address records rather than non-email identifiers.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q17"
   },
   {
    "id": "d360-cb-086",
    "s": "harm",
    "q": "Cosmic Furniture is ingesting product catalog data into Data 360 and mapping it to the standard Product data model object. The standard Product DMO covers most required fields, but the business also needs to track a 'Sustainability Rating' score (ranging from 1 to 5) for each product, which is not part of the standard model. What is the recommended approach?",
    "o": [
     "Create a new custom data model object dedicated to sustainability ratings and link it to the Product DMO through a custom relationship.",
     "Add a custom attribute for the Sustainability Rating field directly to the standard Product data model object.",
     "Use a batch data transform to compute the Sustainability Rating from existing Product fields and store it as a calculated insight metric.",
     "Map the Sustainability Rating field to the Sales Order data model object, since it relates to the products that customers purchase."
    ],
    "a": [
     1
    ],
    "e": "The recommended approach when a standard data model object covers most required fields but is missing organization-specific attributes is to extend the standard DMO by adding custom attributes. Data 360 supports adding custom fields to standard DMOs, allowing the Sustainability Rating score to be stored alongside standard product fields without creating unnecessary complexity or additional objects. This keeps product-related information in a single object and simplifies usage across segmentation and related processes. Creating a separate custom DMO for sustainability ratings introduces an additional object that would need to be joined to the Product DMO in queries or calculated insights requiring both standard and custom attributes. Mapping Sustainability Rating to Sales Order is semantically incorrect because Sales Order stores transaction data rather than product catalog attributes. Using a batch transform assumes the rating can be derived from existing fields, while the scenario states the value comes from source data. Calculated insights are intended for computed metrics rather than persistent attribute storage.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q18"
   },
   {
    "id": "d360-cb-087",
    "s": "harm",
    "q": "Cosmic Fitness Chain is ingesting two types of data into Data 360: member profile records containing name, date of birth, and membership tier from its CRM, and gym visit records containing the member ID, the branch visited, and the visit timestamp from its access control system. A consultant is configuring the data stream categories. Which assignment is correct?",
    "o": [
     "Member profile records → Profile; Gym visit records → Other",
     "Member profile records → Engagement; Gym visit records → Profile",
     "Member profile records → Profile; Gym visit records → Engagement",
     "Member profile records → Other; Gym visit records → Engagement"
    ],
    "a": [
     2
    ],
    "e": "Member profile records contain descriptive identity attributes such as name, date of birth, and membership tier that characterize who the customer is. The Profile category is the correct assignment for this type of data. Gym visit records capture time-stamped behavioral interactions, including which branch a member visited and when. These records represent how the customer engages with the company over time. The Engagement category is the correct assignment for event-based interaction data because it is intended for behavioral activities and interactions. Reversing the assignments incorrectly categorizes identity attributes as interactions and vice versa. Assigning member profile records to Other is incorrect because Other is intended for data that does not fit the standard Profile or Engagement patterns. Profile data specifically represents descriptive customer attributes and identity information. Assigning gym visit records to Other is also incorrect because gym visits are time-stamped customer interaction events and therefore align with Engagement rather than miscellaneous data categories.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q19"
   },
   {
    "id": "d360-cb-088",
    "s": "harm",
    "q": "A Data 360 consultant at Cosmic Entertainment is setting up a data stream to ingest customer support case data from Salesforce CRM. The data team wants to use this data in time-based segmentation and calculated insights. Which two configurations should the consultant apply to ensure the data is available for time-based operations?",
    "o": [
     "Set the data stream category to 'Engagement' so that the data is treated as an event-based record.",
     "Map the Case 'Status' field to the 'Event Time' field to allow segmentation by case resolution state.",
     "Map the Case 'Created Date' or 'Last Modified Date' field to the 'Event Time' field in the data stream configuration.",
     "Set the data stream category to 'Profile' so that case records are linked to the Individual data model object."
    ],
    "a": [
     0,
     2
    ],
    "e": "Setting the data stream category to 'Engagement' tells Data 360 that the records represent time-based events, which is required to make the data available for time-based segmentation operators—such as 'within the last X days'—and time-aware calculated insights. Mapping a date field such as 'Created Date' or 'Last Modified Date' to the 'Event Time' field provides the timestamp that Data 360 uses to evaluate the recency and timing of each case event during segmentation. Setting the category to 'Profile' is incorrect for case data because the 'Profile' category is reserved for records that describe an individual's identity attributes; it does not enable time-based segmentation operators. Mapping the 'Status' field to 'Event Time' is incorrect because 'Status' is a text-based categorical field, not a date or timestamp; the 'Event Time' field requires a date or datetime value.",
    "src": "Data 360 Consultant - Harmonization and Unification, Q20"
   },
   {
    "id": "d360-cb-089",
    "s": "pos",
    "q": "Cosmic Lifestyle is a global wellness brand that manages customer data across three separate systems: an e-commerce platform, a loyalty program database, and a marketing automation tool. The company's chief marketing officer has identified that the marketing team is sending duplicate and sometimes conflicting messages to the same customers because each system holds a different version of the customer record. Which initial use case for Data 360 would most directly address this problem?",
    "o": [
     "Replacing the existing e-commerce platform with a Commerce Cloud instance.",
     "Ingesting data from all three systems into Data 360 to create a unified customer profile that resolves duplicate identities.",
     "Configuring a master data management (MDM) policy that designates the loyalty database as the single source of truth.",
     "Building a Marketing Cloud Engagement journey that reads customer records from each system in sequence."
    ],
    "a": [
     1
    ],
    "e": "Data 360's core use case is ingesting data from multiple, disparate sources and resolving duplicate or conflicting records into a single, unified customer profile through Identity Resolution. This directly eliminates the duplicate-messaging problem caused by fragmented records across the three systems. Replacing the e-commerce platform with Commerce Cloud is an infrastructure project that does not resolve the underlying data fragmentation across all three systems. A Marketing Cloud Engagement journey reads from existing systems sequentially but does not merge or reconcile the records, so duplicate messages would persist. Designating the loyalty database as the sole source of truth ignores the data held in the other two systems and does not produce a genuinely unified profile.",
    "src": "Data 360 Consultant - Mock Exam 1, Q1"
   },
   {
    "id": "d360-cb-090",
    "s": "pos",
    "q": "Cosmic Insurance has ingested policyholder data from four separate source systems into Data 360. After ingestion, the data team notices that the field names, data types, and formats differ significantly between the sources. A senior consultant explains that Data 360 addresses this challenge through a specific capability. Which term best describes the process of standardizing data from different sources into a common structure within Data 360?",
    "o": [
     "Data replication",
     "Data masking",
     "Data harmonization",
     "Data virtualization"
    ],
    "a": [
     2
    ],
    "e": "Data harmonization is the process of mapping ingested data from diverse source systems into the standard Customer 360 Data Model in Data 360. This involves aligning field names, normalizing data types, and establishing consistent structures so that data from all sources can be compared, unified, and analyzed together. Data virtualization refers to providing access to data without physically moving it, which is related to Zero-Copy federation rather than harmonization. Data replication is the process of copying data from one location to another without transforming its structure. Data masking is a security technique that obscures sensitive field values to protect personally identifiable information, which is unrelated to structural standardization.",
    "src": "Data 360 Consultant - Mock Exam 1, Q2"
   },
   {
    "id": "d360-cb-091",
    "s": "setup",
    "q": "Cosmic Furniture has two Data 360 orgs; a sandbox org and a production org. A Data 360 consultant has finished configuring and testing a new set of data streams, identity resolution rules, and calculated insights in the development org. The project team needs to move this configuration to the production org in a repeatable, version-controlled way without manual re-configuration. What should the consultant do to meet this requirement?",
    "o": [
     "Create a data kit in the development org that packages the configurations, then deploy it to the production org using change sets.",
     "Export each data stream configuration as a CSV file and import it manually into the production org.",
     "Re-create the data streams, identity resolution rules, and calculated insights directly in the production org using the same settings.",
     "Use the Salesforce CRM Connector to synchronize the Data 360 metadata from the development org to the production org."
    ],
    "a": [
     0
    ],
    "e": "Data kits are the recommended mechanism for packaging Data 360 configurations, including data streams, identity resolution rules, and calculated insights. They can be deployed across orgs in a repeatable and version-controlled manner using change sets or the Metadata API. This is the standard development lifecycle tool for Data 360. Exporting configurations as CSV files is not a supported method for migrating Data 360 metadata and would require significant manual effort to reconstruct relationships between objects. Manually re-creating configurations in production is error-prone, non-repeatable, and bypasses the governance controls that a proper deployment process provides. The Salesforce CRM Connector is designed for ingesting CRM data into Data 360, not for synchronizing Data 360 metadata between orgs.",
    "src": "Data 360 Consultant - Mock Exam 1, Q3"
   },
   {
    "id": "d360-cb-095",
    "s": "pos",
    "q": "Cosmic Automotive wants to use artificial intelligence to predict which customers are most likely to purchase a vehicle service package within the next 30 days. The company's data science team has already built a predictive model in Amazon SageMaker using historical service records. A Data 360 consultant explains that Data 360 plays a foundational role in making this AI use case possible. Which statement accurately describes how Data 360 supports this requirement?",
    "o": [
     "Data 360 replaces the need for an external model by providing a built-in machine learning engine that trains on ingested data without any configuration.",
     "Data 360 sends the raw service records directly to Amazon SageMaker for model training and retrieves the predictions using the Ingestion API.",
     "Data 360 generates the predictive model automatically by analyzing the historical service records stored in Marketing Cloud.",
     "Data 360 unifies customer data into harmonized profiles that support AI model integration and activation workflows."
    ],
    "a": [
     3
    ],
    "e": "Data 360 serves as the AI data foundation by unifying and harmonizing customer data from all touchpoints into complete, real-time profiles. AI Models (formerly Einstein Studio) then connects to this unified data layer, allowing organizations to bring in externally trained models, such as those built in Amazon SageMaker, through the Bring Your Own Model (BYOM) capability and operationalize predictions directly within Salesforce workflows. Data 360 does not generate predictive models automatically; model creation requires configuration in AI Models (formerly Einstein Studio) or an external platform. While AI Models (formerly Einstein Studio) does support building native predictive models, it does not replace external platforms entirely, especially for organizations with existing data science infrastructure. Data 360 does not send raw records to SageMaker using the Ingestion API; the Ingestion API is used to bring external data into Data 360, not to send data out.",
    "src": "Data 360 Consultant - Mock Exam 1, Q7"
   },
   {
    "id": "d360-cb-096",
    "s": "pos",
    "q": "Cosmic Media Group wants to use Salesforce Data 360 and AI Models (formerly Einstein Studio) to support two distinct AI use cases. The first use case is to forecast which subscribers are at risk of canceling their subscription in the next 90 days. The second use case is to automatically draft personalized renewal offer emails for those at-risk subscribers. Which statement correctly matches each use case to its AI type?",
    "o": [
     "Both use cases require a predictive AI model because they both rely on historical subscriber data.",
     "Forecasting churn risk requires a generative AI model, and drafting renewal emails requires a predictive AI model.",
     "Both use cases require a generative AI model because both outputs (predictions and emails) are produced by the AI.",
     "Forecasting churn risk requires a predictive AI model, and drafting renewal emails requires a generative AI model."
    ],
    "a": [
     3
    ],
    "e": "Predictive AI analyzes historical data to forecast future outcomes, making it the appropriate type for identifying subscribers who are at risk of canceling based on their past behavior. Generative AI creates new content, such as personalized email copy, based on context and instructions, making it the right tool for drafting individualized renewal messages. Labeling both use cases as predictive AI is incorrect because drafting email content is a content-creation task, not a forecasting task. Reversing the assignment is also incorrect; churn forecasting is a classification or regression problem suited to predictive models, not a content-generation task. Labeling both as generative AI is incorrect because churn risk forecasting depends on statistical pattern recognition from historical data, which is the domain of predictive AI.",
    "src": "Data 360 Consultant - Mock Exam 1, Q8"
   },
   {
    "id": "d360-cb-097",
    "s": "pos",
    "q": "Cosmic Healthcare Services operates a network of clinics across multiple regions. Patient information is stored separately in a scheduling system, an electronic health record platform, and a billing system. When a patient contacts the support center, agents must switch between three applications to piece together the patient's history, leading to long handle times and frequent escalations. Which Data 360 use case would most directly improve this situation?",
    "o": [
     "Using Data 360 segments to send automated appointment reminder emails to patients.",
     "Replacing the scheduling, health record, and billing systems with a single Salesforce Health Cloud instance.",
     "Using Data 360 calculated insights to generate a monthly report on patient visit frequency.",
     "Connecting the three systems to Data 360 to create a unified patient profile that service agents can access."
    ],
    "a": [
     3
    ],
    "e": "Creating a 360-degree view of the customer, or in this case, the patient, is one of the most common and impactful use cases for Data 360. By connecting all three source systems, Data 360 unifies the patient profile so that service agents can see scheduling, health, and billing information in one place, directly reducing handle time and the need for escalations. Sending appointment reminder emails addresses patient communication but does not solve the agent-facing problem of fragmented data access. Replacing the three existing systems with Health Cloud is a large platform migration project that goes far beyond the Data 360 use case and is not the recommended approach. Generating a monthly visit frequency report provides analytical value but does not give service agents real-time access to unified patient information during a support interaction.",
    "src": "Data 360 Consultant - Mock Exam 1, Q9"
   },
   {
    "id": "d360-cb-098",
    "s": "pos",
    "q": "Cosmic Retail Group has received a formal request from a customer asking to have all of their personal data permanently deleted from the company's systems. The company uses Data 360 to unify customer data ingested from Salesforce CRM and an Amazon S3 data stream. A Data 360 consultant needs to fulfill this request in compliance with the company's data ethics policy. What is the correct approach?",
    "o": [
     "Use Profile Explorer to find the customer's unified profile and click the delete button to remove the record from Data 360.",
     "Manually locate and delete the customer's records from each data stream using Data Explorer, then re-run identity resolution.",
     "Delete the Amazon S3 source file and disconnect the CRM data stream, then wait for the next scheduled refresh to clear the records.",
     "Use the Consent API to submit a data deletion request for the customer's Individual profile, targeting all DMOs related to the Individual DMO."
    ],
    "a": [
     3
    ],
    "e": "The Consent API is the supported mechanism for submitting a Right to Be Forgotten or data deletion request in Data 360. When submitted, Data 360 deletes the specified Individual record along with all records from DMOs that have a defined relationship to the Individual DMO. The deletion request is reprocessed at 30, 60, and 90 days to ensure completeness. Two important limitations apply: data stored in DMOs that are not related to the Individual DMO will not be deleted, and the deletion request does not automatically propagate to connected Salesforce clouds such as Salesforce CRM. Manually deleting records through Data Explorer is not a supported deletion method and does not guarantee that all related records across linked objects are removed. Deleting the source file and disconnecting the data stream does not remove records that have already been ingested and stored in Data 360's data lake. Profile Explorer is a read-only tool for viewing unified profile data; it does not provide a delete function for individual records.",
    "src": "Data 360 Consultant - Mock Exam 1, Q10"
   },
   {
    "id": "d360-cb-099",
    "s": "pos",
    "q": "Cosmic Loyalty Co. is redesigning its customer data strategy to align with ethical data practices. The chief privacy officer has asked the Data 360 consultant to explain what it means to build a trust-based, first-party data asset. Which two statements correctly describe the principles of a trust-based, first-party data approach?",
    "o": [
     "Collecting data from third-party data brokers to supplement gaps in the company's own customer records.",
     "Being transparent with customers about how their data is collected, used, and protected.",
     "Storing all customer data in a single encrypted database to prevent unauthorized access by external parties.",
     "Gathering only the data that is necessary for the stated purpose and providing customers with value in exchange for sharing their information."
    ],
    "a": [
     1,
     3
    ],
    "e": "A trust-based, first-party data strategy is built on transparency and value exchange. Transparency means clearly communicating to customers what data is collected, how it will be used, and how it is protected, so that customers can make informed consent decisions. Value exchange means that customers willingly share their data because they receive something meaningful in return—such as personalized experiences, discounts, or improved service. Purchasing data from third-party brokers is not a first-party data practice; first-party data is collected directly from customers through the company's own interactions and with their consent. Storing data in an encrypted database is a security best practice but is a technical control rather than an ethical data principle; encryption alone does not make a data strategy trust-based.",
    "src": "Data 360 Consultant - Mock Exam 1, Q11"
   },
   {
    "id": "d360-cb-100",
    "s": "pos",
    "q": "During a project kickoff meeting, a business analyst at Cosmic Energy asks the Data 360 consultant to explain the difference between a Data Lake Object and a Data Model Object. Which statement correctly distinguishes the two?",
    "o": [
     "A Data Lake Object stores raw ingested data in its original structure, while a Data Model Object represents harmonized data mapped to the standard Customer 360 Data Model.",
     "A Data Lake Object is used for segmentation and activation, while a Data Model Object is used only for raw data storage and cannot be queried.",
     "A Data Lake Object is created manually by administrators, while a Data Model Object is automatically generated by Data 360 when a data stream is activated.",
     "A Data Lake Object contains unified individual profiles, while a Data Model Object contains the source records before identity resolution is applied."
    ],
    "a": [
     0
    ],
    "e": "When data is ingested into Data 360, it is first stored in a Data Lake Object (DLO), which preserves the raw structure and content of the source data. The data is then mapped to a Data Model Object (DMO), which aligns it to the standard Customer 360 Data Model. DMOs are the harmonized, structured representation of data that is used for identity resolution, segmentation, calculated insights, and activation. Segmentation and activation operate on DMOs, not on DLOs directly; DLOs hold raw data that has not yet been harmonized. DLOs are created automatically when a data stream is set up; they are not manually created by administrators. Unified individual profiles are stored in the Unified Individual DMO, which is a specific DMO produced by identity resolution, not the DLO, which holds raw source data.",
    "src": "Data 360 Consultant - Mock Exam 1, Q12"
   },
   {
    "id": "d360-cb-101",
    "s": "setup",
    "q": "Cosmic Publishing has hired a new marketing analyst whose responsibilities include building audience segments and configuring activations in Data 360. The analyst should not have the ability to create or modify data streams, configure identity resolution rulesets, or change organization-wide Data 360 settings. Which permission set should the Data 360 administrator assign to the analyst?",
    "o": [
     "System Administrator",
     "Data Cloud Architect",
     "Data Cloud Activation Specialist",
     "Data Cloud User"
    ],
    "a": [
     2
    ],
    "e": "The Data Cloud Activation Specialist permission set grants access to segmentation, activation, and related marketing functions in Data 360, without providing access to administrative tasks such as creating data streams, configuring identity resolution rulesets, or modifying org-wide settings. This makes it the appropriate choice for a marketing analyst whose work is limited to building and activating audiences. Data Cloud Architect grants full access to all Data 360 functionality, including data stream creation and identity resolution configuration, which exceeds the analyst's required scope. Data Cloud User, on the other hand, is a more general-purpose permission set designed for basic access to Data 360 data, such as viewing unified profiles and interacting with existing data assets. However, it does not provide the focused segmentation and activation capabilities required for marketing execution, making it insufficient for this role. The System Administrator profile provides platform-wide access and is not a Data 360-specific permission set; assigning it for this use case would grant far more access than required.",
    "src": "Data 360 Consultant - Mock Exam 1, Q13"
   },
   {
    "id": "d360-cb-102",
    "s": "setup",
    "q": "A Data 360 consultant at Cosmic Logistics is setting up a new data stream using the Salesforce CRM Connector. The connector is already configured, but when the consultant attempts to add a custom object called 'Shipment Tracking' to the data stream, the object does not appear in the list of available objects. What is the most likely cause of this issue?",
    "o": [
     "The custom object has not been activated in Data 360 Setup under the Data Model section.",
     "The Salesforce integration user in the source CRM org does not have the 'View All' permission on the Shipment Tracking object.",
     "The Data 360 org does not have sufficient data storage to accommodate the Shipment Tracking records.",
     "The custom object must first be converted into a standard object before it can be ingested using the CRM Connector."
    ],
    "a": [
     1
    ],
    "e": "The Salesforce CRM Connector uses a dedicated integration user in the source CRM org to access objects and fields. If the integration user does not have the 'View All' object-level permission on a custom object, that object will not appear as an available option when configuring the data stream. Granting the integration user the appropriate permission resolves the issue. Data 360 does not require objects to be manually activated in a Data Model section before they appear in the data stream setup; availability is controlled by the integration user's permissions in the source org. Data storage limitations in Data 360 do not prevent objects from appearing in the data stream configuration interface. Custom objects are fully supported by the CRM Connector; there is no requirement to convert them to standard objects before ingestion.",
    "src": "Data 360 Consultant - Mock Exam 1, Q14"
   },
   {
    "id": "d360-cb-103",
    "s": "setup",
    "q": "Cosmic Financial Services is subject to data privacy regulations that require the company to track customer consent for marketing communications. The company wants to map consent data ingested from its CRM into Data 360 so that consent preferences can be enforced during segmentation and activation. Which data model object in Data 360 should the consultant map the consent data to?",
    "o": [
     "Party Identification",
     "Contact Point",
     "Individual",
     "Authorization Form Consent"
    ],
    "a": [
     3
    ],
    "e": "The Authorization Form Consent data model object is part of Data 360's Privacy Data Model and is specifically designed to store consent preferences captured from customers. Mapping consent data to this object allows Data 360 to enforce consent during segmentation and activation, ensuring that only individuals who have provided the required consent are included in marketing audiences. The Individual object stores core identity attributes such as name and date of birth; it is not designed to hold consent records. Contact Point objects store communication channel details such as email addresses and phone numbers; they represent how to reach an individual, not whether the individual has consented to being contacted. Party Identification stores identifiers used for matching individuals across data sources, such as loyalty IDs or external system keys; it is not used for consent tracking.",
    "src": "Data 360 Consultant - Mock Exam 1, Q15"
   },
   {
    "id": "d360-cb-104",
    "s": "setup",
    "q": "Cosmic Conglomerate operates two distinct business units (a retail brand and an insurance brand) within the same Salesforce organization. Each business unit has its own customer data and is subject to different regulatory requirements. Marketing users from the retail brand must not be able to see or access the insurance brand's customer data, and vice versa. Which two configurations should a Data 360 consultant implement to meet these governance requirements?",
    "o": [
     "Use record-type filtering on the Individual object to separate records belonging to each business unit.",
     "Create a separate Data 360 org for each business unit so that their data is physically isolated.",
     "Assign permission sets that limit each business unit's users to their respective data space.",
     "Create a separate data space for each business unit and assign the relevant data streams and data model objects to each space."
    ],
    "a": [
     2,
     3
    ],
    "e": "Data spaces in Data 360 provide logical separation of data and metadata within a single org. Creating a dedicated data space for each business unit and assigning the relevant data streams and data model objects to each space ensures that the retail and insurance data are kept separate. Combining this with permission sets that restrict users to their assigned data space prevents cross-brand data access while allowing both units to operate within the same Salesforce organization. Record-type filtering on the Individual object is a CRM-level configuration that does not apply to data separation within Data 360 data spaces. Provisioning separate Data 360 orgs for each business unit would achieve physical isolation but introduces significant operational overhead and prevents shared infrastructure benefits; data spaces are the recommended approach for this scenario.",
    "src": "Data 360 Consultant - Mock Exam 1, Q16"
   },
   {
    "id": "d360-cb-105",
    "s": "setup",
    "q": "Cosmic Enterprises uses a Full Sandbox for performance testing of its Data 360 implementation. The development team has decided to perform a sandbox refresh to bring over the latest schema changes and configuration updates from the production environment. A Data 360 consultant is asked what impact the sandbox refresh will have on the existing Data 360 configuration in that sandbox. What should the consultant communicate to the team?",
    "o": [
     "The sandbox Data 360 instance will automatically import all Data 360 configuration from the production org, including live data streams and ingested data, during the refresh.",
     "The sandbox Data 360 instance will be paused during the refresh and will resume automatically once the sandbox refresh is complete, with all configurations intact.",
     "The sandbox Data 360 instance will retain all its existing data streams and identity resolution rules, but all segment memberships will be cleared and must be recalculated.",
     "The sandbox Data 360 instance will have its Data 360 metadata and configuration replicated from production, but all data, authentication credentials, and connector authorizations will be lost."
    ],
    "a": [
     3
    ],
    "e": "When a Salesforce sandbox is refreshed, Data 360 metadata and configuration (such as data stream definitions, identity resolution rules, and object mappings) are replicated from the production org into the refreshed sandbox. However, all ingested data, authentication credentials, and connector authorizations are deleted as part of the refresh process. After the refresh, the team must reauthenticate connectors, re-establish CRM connections, and reingest data before the sandbox Data 360 instance is fully operational again. This is an important consideration when planning sandbox refresh schedules for teams that use Data 360 heavily for testing. The sandbox Data 360 instance does not survive a full sandbox refresh; all configurations, data streams, and identity resolution rules are lost. A sandbox refresh does not pull live Data 360 configurations or data from the production org; Data 360 metadata and data must be re-configured after the refresh using data kits or manual setup. Data 360 does not have a pause-and-resume capability that preserves configurations through a sandbox refresh.",
    "src": "Data 360 Consultant - Mock Exam 1, Q17"
   },
   {
    "id": "d360-cb-106",
    "s": "setup",
    "q": "A data engineer at Cosmic Sports has just completed the mapping of a new data stream to a custom data model object. Before proceeding with identity resolution, the engineer wants to verify that the ingested records have been correctly mapped and that the expected field values are present in the data model object. Which tool in Data 360 should the engineer use for this validation?",
    "o": [
     "Profile Explorer",
     "Data Explorer",
     "Segment Canvas",
     "Activation History"
    ],
    "a": [
     1
    ],
    "e": "Data Explorer allows users to browse the contents of Data Lake Objects and Data Model Objects, view individual records, and apply filters to inspect field values. It is the appropriate tool for verifying that ingested data has been correctly mapped to a data model object and that the expected values are present after a data stream refresh. Profile Explorer is used to view unified individual profiles after identity resolution has been run; it displays the merged attributes and contact points of a specific unified customer, not the raw or mapped records in a data model object. Activation History shows the results of past segment activations, including accepted and rejected record counts; it is not used for inspecting data model object contents. Segment Canvas is the tool for building and previewing audience segments; it does not provide a direct view of the underlying field values in a data model object.",
    "src": "Data 360 Consultant - Mock Exam 1, Q18"
   },
   {
    "id": "d360-cb-107",
    "s": "setup",
    "q": "Cosmic Travel Agency has set up a segment of 50,000 unified individuals and configured an activation to send the segment to Marketing Cloud Engagement for an email campaign. After the activation runs, the marketing team notices that only 38,000 records appear in Marketing Cloud, and the Activation History shows a high number of rejected records. What is the most likely reason for the discrepancy?",
    "o": [
     "The activation was configured without a publish schedule, causing only a partial batch of records to be transferred.",
     "Marketing Cloud Engagement has a subscriber limit that prevents more than 38,000 records from being imported in a single activation run.",
     "The rejected records do not have a Contact Point Email mapped in Data 360, which is required for activation to Marketing Cloud Engagement.",
     "The segment was published using Rapid Publish, which limits the number of records that can be activated to Marketing Cloud Engagement."
    ],
    "a": [
     2
    ],
    "e": "When activating to Marketing Cloud Engagement for email campaigns, Data 360 requires each unified individual to have a Contact Point Email record mapped in the data model. Records that do not have a valid Contact Point Email are rejected during activation because there is no email address to associate with the Marketing Cloud subscriber. This is the most common cause of a high rejected count when the segment membership is larger than the number of records successfully transferred. Rapid Publish is a segment refresh option that controls how quickly segment membership is recalculated; it does not impose a record limit on activations. Marketing Cloud Engagement does not impose a fixed subscriber limit that would cap activations at a specific record count in the way described. The absence of a publish schedule affects when the activation runs but does not cause partial record transfers within a single activation run.",
    "src": "Data 360 Consultant - Mock Exam 1, Q19"
   },
   {
    "id": "d360-cb-149",
    "s": "pos",
    "q": "Cosmic Property Group is preparing to ingest tenant records from its property management system into Data 360. During a data mapping workshop, a junior consultant asks why every data stream requires a primary key to be designated. Which statement best explains the role of a primary key in a Data 360 data stream?",
    "o": [
     "The primary key uniquely identifies each record in the data lake object and is used by Data 360 to perform upsert operations, preventing duplicate records during incremental refreshes.",
     "The primary key is only required for data streams that are connected to identity resolution rulesets and can be omitted for engagement data streams.",
     "The primary key is used as the default sort order for records displayed in Data Explorer and Profile Explorer.",
     "The primary key is automatically generated by Data 360 when records are ingested and cannot be mapped from a source field."
    ],
    "a": [
     0
    ],
    "e": "Every data stream in Data 360 requires a primary key because it is the field that uniquely identifies each record within the data lake object. When an incremental refresh runs, Data 360 uses the primary key to determine whether an incoming record is new (and should be inserted) or already exists (and should be updated). This upsert behaviour prevents duplicate records from accumulating across multiple refresh cycles. The primary key is not used for display sorting in Data Explorer or Profile Explorer; those tools have their own filtering and sorting controls independent of the primary key definition. Data 360 does not auto-generate primary keys; the consultant must designate an existing source field, or a formula field that derives a composite key, as the primary key during data stream configuration. The primary key is required for all data stream categories, not only those connected to identity resolution; engagement and transaction data streams also require a primary key to manage upsert operations.",
    "src": "Data 360 Consultant - Mock Exam 2, Q1"
   },
   {
    "id": "d360-cb-150",
    "s": "pos",
    "q": "A solution architect at Cosmic Hospitality is presenting Data 360 to a group of hotel general managers. One manager asks how Data 360 differs from a traditional data warehouse. Which statement best captures the key distinction?",
    "o": [
     "A traditional data warehouse is optimised for historical batch reporting, whereas Data 360 is designed to unify customer data in near real time and resolve identities.",
     "Data 360 stores data in relational tables using a star schema, whereas a traditional data warehouse uses a flat file format that cannot be queried with SQL.",
     "A traditional data warehouse supports identity resolution natively, whereas Data 360 requires an external matching engine to link records from different source systems.",
     "Data 360 permanently replaces the data warehouse by migrating all historical records into a proprietary Salesforce storage format that cannot be accessed by external tools."
    ],
    "a": [
     0
    ],
    "e": "Traditional data warehouses are optimised for historical, batch-oriented analytical reporting. Data 360, by contrast, is designed to ingest data from multiple sources in near real time, resolve customer identities into unified profiles, build insights, and activate that data directly to downstream channels such as Marketing Cloud, CRM, or custom applications. This real-time unification and activation capability is the fundamental differentiator. Data 360 does not use a relational star schema; it stores data in a cloud data lake and maps it to the Customer 360 Data Model. Data 360 also complements, rather than replaces, existing data warehouses, and Zero-Copy federation allows Data 360 to query external data stores without migrating records. Identity resolution is a core native capability of Data 360, not a feature of traditional data warehouses; most warehouses require external tools or custom logic to perform cross-source record matching.",
    "src": "Data 360 Consultant - Mock Exam 2, Q2"
   },
   {
    "id": "d360-cb-151",
    "s": "pos",
    "q": "Cosmic Energy wants to deploy a generative AI assistant that answers customer questions about their energy usage and billing history. The assistant must be grounded in each customer's actual account data stored in Data 360 rather than producing generic responses. A consultant explains that two Salesforce capabilities must work together to achieve this. Which combination is correct?",
    "o": [
     "Data 360 identity resolution to merge account records, combined with Service Cloud Einstein to generate case summaries from historical case notes.",
     "Data 360 to provide the unified, real-time customer data that grounds the AI response, combined with Prompt Builder in Einstein Studio to construct the prompt template that instructs the large language model using that customer data.",
     "Data 360 Streaming Insights to detect billing anomalies, combined with a flow that automatically generates a response using a hardcoded email template.",
     "Data 360 Calculated Insights to summarise billing data, combined with a Marketing Cloud journey to deliver the summary via email."
    ],
    "a": [
     1
    ],
    "e": "Grounding a generative AI response in real customer data requires two things: a source of accurate, unified customer data and a mechanism to inject that data into the AI prompt. Data 360 provides the unified, real-time customer account data, such as energy usage history, billing records, and contact details, through its harmonised data model. Prompt Builder in Einstein Studio allows the consultant to define a prompt template that dynamically pulls specific fields from the Data 360 profile and passes them to the large language model, ensuring that the generated response is specific to that customer's actual situation. Calculated Insights produces aggregate metrics that can be useful as inputs, but combined with a Marketing Cloud email journey, they create a one-way batch communication rather than a real-time conversational AI assistant. Streaming Insights detects event conditions and triggers data actions, but a hardcoded email template is not a generative AI response. Service Cloud Einstein case summary is a specific generative AI feature focused on support cases; it does not address energy usage and billing queries grounded in Data 360 account data.",
    "src": "Data 360 Consultant - Mock Exam 2, Q3"
   },
   {
    "id": "d360-cb-152",
    "s": "pos",
    "q": "A chief data officer (CDO) at Cosmic Pharma is evaluating the AI capabilities available through Einstein Studio in Data 360. The CDO wants to understand which options are available to bring AI models into the platform. Which two options are supported methods for connecting AI models to Einstein Studio?",
    "o": [
     "Bring Your Own Large Language Model (BYOLLM), which connects an external foundation model such as OpenAI GPT or Azure OpenAI to serve as the generative AI engine.",
     "Bring Your Own Pipeline (BYOP), which connects a data transformation pipeline from an external ETL tool to pre-process data before model scoring.",
     "Bring Your Own Dataset (BYOD), which allows the CDO to upload a labelled training dataset so that Einstein Studio trains a model from scratch using Salesforce infrastructure.",
     "Bring Your Own Model (BYOM), which connects an externally trained predictive model hosted on a platform such as Amazon SageMaker or Google Vertex AI."
    ],
    "a": [
     0,
     3
    ],
    "e": "Einstein Studio supports three pathways for using AI models: building a predictive model from scratch using Model Builder, connecting an externally trained predictive model through Bring Your Own Model (BYOM), and connecting an external large language model through Bring Your Own Large Language Model (BYOLLM). BYOM allows organisations with existing data science investments in platforms like SageMaker or Vertex AI to operationalise those models within Salesforce workflows. BYOLLM allows organisations to use foundation models from providers such as OpenAI or Azure OpenAI as their generative AI engine within the Einstein Trust Layer. Bring Your Own Dataset (BYOD) is not a named capability within Einstein Studio; model training from scratch is supported through Model Builder using Data 360 data directly, without requiring a separate dataset upload mechanism. Bring Your Own Pipeline (BYOP) is not an Einstein Studio feature; data preparation and transformation is handled through Data 360's own batch and streaming transform capabilities before data reaches the model.",
    "src": "Data 360 Consultant - Mock Exam 2, Q4"
   },
   {
    "id": "d360-cb-153",
    "s": "pos",
    "q": "Cosmic Banking wants to present each customer with a personalised product recommendation on its mobile banking app the moment the customer opens the app. The recommendation must reflect the customer's most recent transaction behaviour and calculated savings propensity score. A consultant explains that Data 360 can enable this use case. Which capability makes real-time personalisation at the moment of interaction possible?",
    "o": [
     "Batch-based calculated insights refreshed nightly, combined with a Marketing Cloud email journey that sends the recommendation the following morning.",
     "A waterfall segment that ranks customers by savings propensity and activates the top tier to a Marketing Cloud push notification channel.",
     "An Amazon S3 data stream that exports unified profiles to a flat file each night, which the mobile app reads from a shared storage bucket.",
     "Real-time unified customer profiles in Data 360 that combine transaction data and propensity scores, surfaced to the mobile app via the Profile API."
    ],
    "a": [
     3
    ],
    "e": "Real-time personalisation at the moment of interaction requires both a current unified profile and a low-latency retrieval mechanism. Data 360 maintains unified profiles that combine data from all ingested sources—including recent transactions and calculated propensity scores—and the Profile API allows the mobile app to retrieve that profile in real time when the customer opens the app. This enables the app to render a recommendation that reflects the customer's most current state without any batch delay. Batch-calculated insights refreshed nightly and delivered via a Marketing Cloud email the following morning introduce a multi-hour delay that does not meet the real-time requirement at the moment of app interaction. An S3 flat file export is a batch approach that similarly introduces lag and requires the mobile app to read from a shared file rather than a real-time API. A waterfall segment and push notification targets a pre-defined audience in advance; it does not support the on-demand, per-customer personalisation that occurs at the moment each individual opens the app.",
    "src": "Data 360 Consultant - Mock Exam 2, Q5"
   },
   {
    "id": "d360-cb-154",
    "s": "pos",
    "q": "Cosmic Publishing wants to personalise the content displayed on its news website based on each visitor's reading preferences and subscription status. Registered subscribers should see content tailored to their known interests, while anonymous visitors should see recommendations based on their current browsing session. Which Data 360 use case addresses both scenarios?",
    "o": [
     "Use identity resolution to merge all anonymous visitor records with existing subscriber records before any content is served.",
     "Create a single segment of all website visitors and activate it to a Marketing Cloud email journey that delivers a weekly personalised newsletter.",
     "Use the Web and Mobile App Connector to capture browsing events and activate personalised content through the Profile API for known users and session-based data for anonymous users.",
     "Configure a batch data transform that reads browsing history from a nightly S3 export and writes personalised content recommendations back to the website's CMS database."
    ],
    "a": [
     2
    ],
    "e": "The Web and Mobile App Connector captures real-time behavioural events from the website for both anonymous and authenticated visitors. For known subscribers who log in, Data 360 can link their session identity to their unified subscriber profile through identity resolution, enabling the Profile API to return a rich, personalised profile to the content recommendation engine. For anonymous visitors, the session-level engagement events captured during that browsing session can be used to drive in-session personalisation without requiring a known identity. Running identity resolution across all anonymous visitors before any content is served would introduce unacceptable latency and is not a feasible approach for real-time web personalisation. Activating all website visitors to a weekly email newsletter is a batch, outbound approach that does not support real-time on-site content personalisation for either known or anonymous visitors. A nightly batch transform writing recommendations to a CMS database introduces a 24-hour lag and cannot respond to the current session's browsing behaviour for anonymous visitors.",
    "src": "Data 360 Consultant - Mock Exam 2, Q6"
   },
   {
    "id": "d360-cb-155",
    "s": "pos",
    "q": "Cosmic Wellness Co. is building a Data 360 implementation and wants to ensure its data practices align with ethical data governance principles. The data governance lead asks the consultant to explain the principle of data minimisation. Which statement best describes data minimisation in the context of a Data 360 implementation?",
    "o": [
     "Collecting and retaining only the customer data that is necessary for the specific, stated business purpose.",
     "Deleting all records older than 12 months from the data lake to keep storage costs within budget.",
     "Compressing all ingested data files to the smallest possible storage footprint before loading them into the data lake.",
     "Restricting access to Data 360 by assigning the minimum permission set required for each user role."
    ],
    "a": [
     0
    ],
    "e": "Data minimisation is an ethical and regulatory principle that states organisations should collect, process, and retain only the personal data that is strictly necessary for the stated purpose. In a Data 360 implementation, this means not ingesting fields or data sources that have no defined use case, avoiding the accumulation of sensitive attributes that are not needed for segmentation or activation, and regularly reviewing whether retained data still serves its original purpose. Compressing data files is a technical storage optimisation, not an ethical data governance principle; it does not relate to what data is collected. Applying the principle of least privilege to user permissions is a security best practice known as the principle of least privilege, not data minimisation. Deleting records older than 12 months is a data retention policy that may support minimisation goals in some contexts, but data minimisation is specifically about limiting what is collected in the first place, not about a fixed time-based deletion schedule.",
    "src": "Data 360 Consultant - Mock Exam 2, Q7"
   },
   {
    "id": "d360-cb-156",
    "s": "pos",
    "q": "Cosmic Beauty is implementing Data 360 and wants to ensure that customer marketing preferences collected through its online preference centre are respected across all downstream activation channels. The data privacy manager asks which two capabilities in Data 360 support this requirement.",
    "o": [
     "Using data stream filters to exclude all records that have opted out before data is ingested into the data lake object.",
     "Using a batch transform to overwrite opt-out flags with a default opt-in value to maximise the reachable audience.",
     "Referencing the consent status stored in the Authorization Form Consent object during segmentation and activation to automatically exclude individuals who have not provided the required consent.",
     "Mapping preference centre consent data to the Authorization Form Consent data model object so that consent status is stored and accessible within Data 360."
    ],
    "a": [
     2,
     3
    ],
    "e": "Mapping preference centre consent data to the Authorization Form Consent DMO ensures that each customer's opt-in or opt-out status is stored in a structured, queryable format within Data 360's Privacy Data Model. Once stored there, the consent status can be referenced during segmentation to exclude non-consenting individuals from audiences, and during activation to prevent records without the required consent from being transferred to downstream channels. Together, these two steps create a compliant, end-to-end consent enforcement mechanism. Filtering records at the data stream level before ingestion would prevent opted-out customers from being stored in the data lake entirely, which means their records could not be used for Right to Be Forgotten processing or consent audit purposes; the correct approach is to ingest the data and enforce consent downstream during segmentation and activation. Overwriting opt-out flags with a default opt-in value is an unethical and likely illegal practice that directly violates data privacy regulations and contradicts the purpose of a preference centre.",
    "src": "Data 360 Consultant - Mock Exam 2, Q8"
   },
   {
    "id": "d360-cb-157",
    "s": "setup",
    "q": "Cosmic Logistics Group has just provisioned a new Data 360 instance. A senior Salesforce administrator needs to configure the initial data source connections, set up the identity resolution rules, and define the organisation-wide data space defaults before the project team begins building segments. Which permission set should the administrator be assigned?",
    "o": [
     "Data Cloud Architect",
     "System Administrator profile with no additional permission set required",
     "Data Cloud Activation Manager",
     "Data Cloud Activation Specialist"
    ],
    "a": [
     0
    ],
    "e": "The Data Cloud Architect permission set grants full access to all Data 360 administrative functions, including configuring data source connections, setting up identity resolution rulesets, managing data spaces, and defining organisation-wide settings. It is the appropriate permission set for a user who needs to perform initial platform setup and configuration tasks. Data Cloud Activation Specialist is designed for marketing users who build segments and configure activations; it does not include the administrative access needed to create data source connections or configure identity resolution. Data Cloud Activation Manager is focused on managing segmentation strategy, activation targets, and activations; it does not grant full administrative access to org-wide settings and identity resolution configuration. The System Administrator profile provides broad Salesforce platform access but does not automatically grant the Data 360-specific permissions needed to administer the Data 360 application; the Data Cloud Architect permission set must be assigned explicitly.",
    "src": "Data 360 Consultant - Mock Exam 2, Q9"
   },
   {
    "id": "d360-cb-158",
    "s": "setup",
    "q": "Cosmic Global Group operates three brands (luxury, mid-market, and budget) within a single Salesforce org and a single Data 360 instance. Each brand has its own data space. Brand managers from the luxury team must be able to build segments and activations within the luxury data space only and should not see data from the other two brands. Which two steps must the administrator complete to enforce this access restriction?",
    "o": [
     "Create a separate Data 360 instance for each brand to ensure physical data isolation between the three teams.",
     "Assign the luxury brand managers to the luxury data space within Data 360's data space configuration.",
     "Create a dedicated permission set for the luxury data space and assign it to the luxury brand managers.",
     "Enable field-level security on the Unified Individual object so that luxury records are hidden from non-luxury users at the field level."
    ],
    "a": [
     1,
     2
    ],
    "e": "Controlling access to a specific data space in Data 360 requires two complementary configurations. First, the data space must be associated with a permission set that grants access to it, and that permission set must be assigned to the relevant users, which in this case are the luxury brand managers. Second, the users must be assigned to the luxury data space within Data 360's data space configuration so that their session context defaults to that space. Together, these two steps ensure that luxury brand managers can only see and work within their designated data space. Creating a separate Data 360 instance for each brand would achieve physical isolation but is not the recommended approach; data spaces are designed precisely to provide logical isolation within a single instance, and multiple instances introduce significant management overhead. Field-level security on Salesforce objects controls visibility of individual fields on CRM records; it does not control access to Data 360 data spaces or the data within them.",
    "src": "Data 360 Consultant - Mock Exam 2, Q10"
   },
   {
    "id": "d360-cb-159",
    "s": "setup",
    "q": "Cosmic Mobility has received a data subject access request from a customer asking for confirmation that all their personal data has been erased from the company's systems. The customer's records were ingested into Data 360 from both a Salesforce CRM data stream and an Amazon S3 data stream. A Data 360 consultant has already submitted a deletion request via the Consent API. How does Data 360 ensure the deletion is complete and ongoing?",
    "o": [
     "Data 360 immediately purges all matching records from the data lake, and the deletion is complete in a single operation with no further processing required.",
     "Data 360 sends a deletion webhook to the Salesforce CRM and the Amazon S3 bucket to trigger record deletion at the source, then removes the corresponding records from Data 360.",
     "Data 360 deletes the Individual and all related records from the mapped data model and data lake objects, and automatically reruns the deletion at 30, 60, and 90 days to address any re-ingested records.",
     "Data 360 flags the Individual record as deleted and excludes it from future segments and activations, but the raw data remains in the data lake for audit purposes."
    ],
    "a": [
     2
    ],
    "e": "When a deletion request is submitted through the Consent API, Data 360 deletes the specified Individual record and all related records from any mapped data model objects and data lake objects. To ensure completeness, particularly in cases where data may be re-ingested from a source that has not yet been updated, Data 360 automatically reprocesses the deletion request at 30, 60, and 90 days after the initial deletion. This multi-pass approach provides a stronger compliance guarantee than a single deletion operation. Data 360 does not complete the deletion in a single pass without further processing; the automatic reprocessing at 30, 60, and 90 days is a defined part of the deletion workflow. Data 360 does not simply flag the record and retain the raw data; the deletion physically removes the records from the data lake objects. Data 360 does not send deletion webhooks to source systems; it is the responsibility of the organisation to manage source system deletions separately, and Data 360 handles only the data within its own environment.",
    "src": "Data 360 Consultant - Mock Exam 2, Q11"
   },
   {
    "id": "d360-cb-160",
    "s": "setup",
    "q": "Cosmic Healthcare Network is subject to strict data residency requirements that mandate patient data for its European clinics must never be co-mingled with data from its North American clinics within the same analytical environment. The company uses a single Salesforce org and a single Data 360 instance. Which configuration should the consultant implement to meet these governance requirements?",
    "o": [
     "Configure two separate Salesforce CRM connectors—one for each region—and tag each data stream with a region identifier field during ingestion.",
     "Create separate data spaces for each region, assign the relevant data streams and DMOs to each space, and restrict access via permission sets.",
     "Map European patient records to a custom DMO with a 'Region' field set to 'Europe' and apply a filter on all segments to ensure only the correct region is included.",
     "Use a batch data transform to split European and North American records into separate data lake objects after ingestion, then apply separate identity resolution rulesets to each."
    ],
    "a": [
     1
    ],
    "e": "Data spaces in Data 360 are the purpose-built mechanism for logically separating data and metadata within a single instance to meet governance, compliance, or organisational requirements. By creating a dedicated data space for each region, assigning the relevant data streams and data model objects to each space, and controlling user access through permission sets, the consultant ensures that European patient data is kept separate from North American data and that users from one region cannot access the other region's data. Applying a region field and segment filters is a reporting convention, not a data governance control; it does not prevent users from inadvertently or deliberately accessing the other region's records. Using a batch transform to split records into separate DLOs after ingestion does not enforce access controls; users with sufficient permissions could still query either DLO. Configuring two separate CRM connectors and tagging data with a region identifier is a data labelling approach, not an access control mechanism; it does not prevent co-mingling at the data space level.",
    "src": "Data 360 Consultant - Mock Exam 2, Q12"
   },
   {
    "id": "d360-cb-161",
    "s": "setup",
    "q": "A Data 360 consultant at Cosmic Architecture Firm is preparing to move a new configuration from a sandbox org to production using a change set. The configuration includes a data kit that bundles a new identity resolution ruleset and several data stream definitions. When adding components to the outbound change set, which component type should the consultant select to include the data kit?",
    "o": [
     "Data Package Kit Definition",
     "Data Stream Configuration",
     "Identity Resolution Ruleset",
     "Data Cloud Metadata Bundle"
    ],
    "a": [
     0
    ],
    "e": "When deploying a data kit using a Salesforce change set, the consultant must add the kit using the 'Data Package Kit Definition' component type. This component type packages the entire data kit, including all its constituent configurations such as data stream definitions and identity resolution rulesets, as a single deployable unit. Selecting this component type ensures that all related configurations are transferred together and correctly. Selecting 'Data Stream Configuration' as the component type would attempt to deploy only individual data stream configurations rather than the full data kit, which may not capture all dependencies correctly. Selecting 'Identity Resolution Ruleset' would deploy only the ruleset and not the other components bundled in the kit. 'Data Cloud Metadata Bundle' is not a valid component type name in the Salesforce change set framework for Data 360 deployments.",
    "src": "Data 360 Consultant - Mock Exam 2, Q13"
   },
   {
    "id": "d360-cb-162",
    "s": "setup",
    "q": "Cosmic Digital Agency manages Data 360 implementations for multiple clients and wants to automate the deployment of data kit configurations between sandbox and production orgs as part of a CI/CD pipeline. Which two approaches support automated deployment of Data 360 configurations without manual change set creation?",
    "o": [
     "Using the Salesforce Metadata API to retrieve Data 360 metadata from the source org and deploy it to the target org programmatically.",
     "Using the Data 360 Ingestion API to push configuration metadata from the source org to the target org as a structured JSON payload.",
     "Using the Salesforce CRM Connector to synchronise Data 360 configuration metadata automatically between orgs at a scheduled interval.",
     "Using Salesforce CLI (sf commands) to retrieve and deploy Data 360 metadata definitions as part of a scripted deployment pipeline."
    ],
    "a": [
     0,
     3
    ],
    "e": "Both the Salesforce Metadata API and the Salesforce CLI (sf commands) support programmatic retrieval and deployment of Data 360 metadata, including data kit definitions. The Metadata API can be integrated into CI/CD tools such as Jenkins, GitHub Actions, or Azure DevOps to automate the promotion of Data 360 configurations between orgs without requiring manual change set creation. The Salesforce CLI provides the same capability through command-line scripting, making it suitable for developer-driven deployment workflows. The Salesforce CRM Connector is an ingestion connector used to bring CRM object data into Data 360; it does not have a mechanism for synchronising Data 360 configuration metadata between orgs. The Ingestion API is designed to push customer data records into Data 360 data streams; it is not a metadata deployment tool and cannot transfer configuration definitions such as data kits or identity resolution rulesets between orgs.",
    "src": "Data 360 Consultant - Mock Exam 2, Q14"
   },
   {
    "id": "d360-cb-163",
    "s": "setup",
    "q": "A data engineer at Cosmic Media Corp has completed the initial setup of a calculated insight that aggregates total video views per unified individual over the last 90 days. Before sharing the results with the analytics team, the engineer wants to run a quick ad hoc SQL query directly within Data 360 to verify that the calculated insight is returning the expected record counts. Which tool should the engineer use?",
    "o": [
     "Activation History, by reviewing the record count from the most recent activation run that used this calculated insight.",
     "Data Explorer, by browsing the calculated insight object and applying a count filter.",
     "Profile Explorer, by searching for individual profiles and reviewing the calculated insight attribute value on each record.",
     "Query Editor in Data 360, which allows writing and running SQL queries directly against data model objects and calculated insight objects."
    ],
    "a": [
     3
    ],
    "e": "The Query Editor in Data 360 is an interactive SQL tool that allows users to write and execute queries directly against data model objects, data lake objects, and calculated insight objects. It is the appropriate tool for running an ad hoc verification query to check record counts or inspect the values produced by a calculated insight before sharing results with stakeholders. Data Explorer is designed for browsing records in data lake objects and data model objects in a tabular, point-and-click interface; while it supports filtering, it is not an SQL query tool and is not designed for running aggregation queries against calculated insight objects. Profile Explorer is used to inspect individual unified profiles; it shows the attribute values for a specific person but does not support writing or running SQL queries across a population of records. Activation History shows the results of past segment activation runs; it reflects how many records were transferred to a destination system, not the underlying data values computed by the calculated insight.",
    "src": "Data 360 Consultant - Mock Exam 2, Q15"
   },
   {
    "id": "d360-cb-164",
    "s": "setup",
    "q": "A Data 360 consultant at Cosmic Credit Union has run an identity resolution ruleset for the first time. After reviewing the results, the marketing director expresses concern because the number of unified individual profiles is dramatically lower than expected, far fewer than the known number of unique members. The consultant needs to diagnose the issue. Which metric in the identity resolution results should the consultant examine first to understand the degree of merging that occurred?",
    "o": [
     "The segment membership count for a segment built on the Unified Individual object, which reflects how many unified profiles were created.",
     "The data stream record count in Data Explorer, which shows how many records were ingested from each source before identity resolution was run.",
     "The consolidation rate, which shows the ratio of source records to Unified Individual profiles, indicating how aggressively records are merged.",
     "The activation rejected count from the most recent segment activation run."
    ],
    "a": [
     2
    ],
    "e": "The consolidation rate is the identity resolution metric that directly indicates how aggressively the ruleset is merging source records. It expresses the ratio of the number of source Individual records to the number of resulting Unified Individual profiles. A consolidation rate that is unexpectedly high, meaning far fewer unified profiles than source records, signals that the match rules are too broad and are merging records that belong to different people. Reviewing this metric first gives the consultant the clearest signal of the problem before examining individual match rule configurations. The activation rejected count reflects records excluded during an activation run due to missing contact points or other activation-specific issues; it is not a useful metric for diagnosing identity resolution over-merging. The data stream record count in Data Explorer shows how many raw records were ingested before identity resolution; while useful for confirming the input volume, it does not reveal how the ruleset combined those records. The segment membership count reflects the output of identity resolution but requires building a segment first; the consolidation rate is directly available in the identity resolution results without additional steps.",
    "src": "Data 360 Consultant - Mock Exam 2, Q16"
   }
  ]
 },
 {
  "id": "platform-administrator",
  "vendor": "Salesforce",
  "name": "Platform Administrator",
  "full": "Salesforce Certified Platform Administrator",
  "examQuestions": 60,
  "examMinutes": 105,
  "passPct": 68,
  "outline": "current exam guide",
  "sections": [
   {
    "id": "cfg",
    "name": "Configuration and Setup",
    "weight": 15
   },
   {
    "id": "obj",
    "name": "Object Manager and Lightning App Builder",
    "weight": 15
   },
   {
    "id": "sales",
    "name": "Sales and Marketing Applications",
    "weight": 10
   },
   {
    "id": "svc",
    "name": "Service and Support Applications",
    "weight": 10
   },
   {
    "id": "prod",
    "name": "Productivity and Collaboration",
    "weight": 10
   },
   {
    "id": "data",
    "name": "Data and Analytics Management",
    "weight": 17
   },
   {
    "id": "auto",
    "name": "Automation",
    "weight": 15
   },
   {
    "id": "af",
    "name": "Agentforce",
    "weight": 8
   }
  ],
  "questions": [
   {
    "id": "platform-administrator-001",
    "s": "cfg",
    "q": "A new admin needs to change the org's default time zone, locale and fiscal year start month. Where are these settings managed?",
    "o": [
     "Each user's personal settings",
     "The System Administrator profile",
     "Company Information (and Fiscal Year) in Setup",
     "Session Settings"
    ],
    "a": [
     2
    ],
    "e": "Org-wide defaults such as default locale, time zone and currency live on the Company Information page, with fiscal year settings beside it. Users can override their own locale and time zone, but the org default is set here.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-002",
    "s": "cfg",
    "q": "A sales rep is locked out after entering the wrong password too many times. What is the quickest way for the admin to restore access?",
    "o": [
     "Unlock the user from their user record",
     "Change the rep's profile",
     "Delete and recreate the user",
     "Turn off password policies for the org"
    ],
    "a": [
     0
    ],
    "e": "When a user is locked out, an Unlock button appears on the user record. The admin can also reset the password if needed.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-003",
    "s": "cfg",
    "q": "Five members of the sales team need permission to export reports. Everyone else on their profile must not have it. What should the admin do?",
    "o": [
     "Add the five users to a public group",
     "Grant the permission on the profile and remove it with a sharing rule",
     "Clone the profile and give the clone the permission",
     "Create a permission set with Export Reports and assign it to the five users"
    ],
    "a": [
     3
    ],
    "e": "Permission sets add access to specific users without changing their profile. Profiles set the baseline; permission sets add to it.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-004",
    "s": "cfg",
    "q": "An admin wants to bundle several permission sets that together make up the 'Sales Operations' job role, but remove one permission from the bundle. What should be used?",
    "o": [
     "A new profile",
     "A role in the role hierarchy",
     "A permission set group with a muting permission set",
     "A sharing set"
    ],
    "a": [
     2
    ],
    "e": "Permission set groups combine permission sets by job role. A muting permission set inside the group turns off specific permissions without editing the original permission sets.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-005",
    "s": "cfg",
    "q": "Call center agents must only be able to log in between 6 AM and 8 PM. How can the admin enforce this?",
    "o": [
     "Use a validation rule on the User object",
     "Freeze the users every evening",
     "Set login hours on the agents' profile",
     "Set session timeout to 14 hours"
    ],
    "a": [
     2
    ],
    "e": "Login hours on a profile limit when users with that profile can log in. Users already logged in are logged out when their hours end.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-006",
    "s": "cfg",
    "q": "Users should only be able to log in from the corporate network. Logins from any other IP address must be blocked, not just challenged. What should be configured?",
    "o": [
     "Health Check",
     "Trusted IP ranges under Network Access",
     "Login IP ranges on the users' profile",
     "A permission set with API Only User"
    ],
    "a": [
     2
    ],
    "e": "Login IP ranges on a profile block logins from outside the range. Trusted IP ranges under Network Access only skip identity verification; they don't block other IPs.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-007",
    "s": "cfg",
    "q": "A company wants Opportunity records to be private by default, with access opened up only where needed. Where does the admin start?",
    "o": [
     "Create a criteria-based sharing rule",
     "Disable the role hierarchy",
     "Remove Read access on all profiles",
     "Set the Opportunity organization-wide default to Private"
    ],
    "a": [
     3
    ],
    "e": "Organization-wide defaults set the most restrictive baseline. Roles, sharing rules, teams and manual sharing then open access up from there.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-008",
    "s": "cfg",
    "q": "Sales managers need to see opportunities owned by the reps who report to them, while the OWD for Opportunity is Private. What provides this access?",
    "o": [
     "The role hierarchy, with Grant Access Using Hierarchies enabled",
     "A page layout assignment",
     "Field-level security",
     "A queue"
    ],
    "a": [
     0
    ],
    "e": "Users higher in the role hierarchy get the same access as their subordinates to records those subordinates own, when Grant Access Using Hierarchies is on (it is for standard objects).",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-009",
    "s": "cfg",
    "q": "All Accounts where Industry = Healthcare must be shared with read access to the Healthcare Specialists public group, no matter who owns them. What should be created?",
    "o": [
     "An owner-based sharing rule",
     "A new role",
     "A criteria-based sharing rule",
     "Manual sharing on each record"
    ],
    "a": [
     2
    ],
    "e": "Criteria-based sharing rules share records based on field values. Owner-based rules share records based on who owns them.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-010",
    "s": "cfg",
    "q": "A rep wants to share one specific Account with a colleague in another region. The Sharing button doesn't appear on the record. What is the most likely reason?",
    "o": [
     "The colleague is inactive",
     "The page layout is missing the Account Owner field",
     "The Account organization-wide default is Public Read/Write",
     "The rep's profile lacks Modify All Data"
    ],
    "a": [
     2
    ],
    "e": "Manual sharing (the Sharing button) only applies when the OWD is Private or Public Read Only. With Public Read/Write there's nothing more to share.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-011",
    "s": "cfg",
    "q": "A field holding salary data has been removed from the page layout, but some users can still see it in reports and list views. How should the admin truly hide it?",
    "o": [
     "Remove the field from all list views",
     "Make the field required",
     "Move the field to a different section",
     "Use field-level security to hide the field from those profiles or permission sets"
    ],
    "a": [
     3
    ],
    "e": "Page layouts only control what appears on the record page. Field-level security controls whether a user can see the field anywhere, including reports, list views and the API.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-012",
    "s": "cfg",
    "q": "A departing employee is the default owner of several automation processes. The admin needs to stop the user logging in today but can't deactivate them yet. What should the admin do?",
    "o": [
     "Remove the user's role",
     "Freeze the user",
     "Delete the user",
     "Change the user's email address"
    ],
    "a": [
     1
    ],
    "e": "Freezing a user stops them logging in immediately while the admin reassigns things that block deactivation.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-013",
    "s": "cfg",
    "q": "Regional managers should be able to reset passwords and unlock users for their own team, without being system administrators. What feature supports this?",
    "o": [
     "Delegated administration",
     "Login hours",
     "Login As",
     "A public group"
    ],
    "a": [
     0
    ],
    "e": "Delegated administration lets chosen users manage users in specified roles, for example resetting passwords and unlocking accounts, without full admin rights.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-014",
    "s": "cfg",
    "q": "The security team asks for a quick view of how the org's security settings compare with Salesforce's recommended baseline. What should the admin use?",
    "o": [
     "Login History",
     "Field History Tracking",
     "Setup Audit Trail",
     "Health Check"
    ],
    "a": [
     3
    ],
    "e": "Health Check scores the org's security settings against a baseline and points out risky settings.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-015",
    "s": "cfg",
    "q": "Which TWO verification methods satisfy Salesforce's multi-factor authentication requirement for logging in to the user interface?",
    "o": [
     "A code sent by email",
     "Salesforce Authenticator mobile app",
     "A code sent by SMS text message",
     "A time-based one-time password (TOTP) authenticator app"
    ],
    "a": [
     1,
     3
    ],
    "e": "Salesforce Authenticator, third-party TOTP authenticator apps, and security keys count as strong verification for MFA. Email, SMS and phone calls do not.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-016",
    "s": "obj",
    "q": "Inspection records must be deleted automatically when their parent Property record is deleted, and Property needs a count of its inspections. Which relationship should be used?",
    "o": [
     "Hierarchical",
     "External lookup",
     "Master-detail",
     "Lookup"
    ],
    "a": [
     2
    ],
    "e": "In a master-detail relationship, deleting the master deletes its details, and the master can have roll-up summary fields such as a count of details.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-017",
    "s": "obj",
    "q": "A Project record can optionally be linked to a Contact. Deleting a Contact must not delete its Projects. Which relationship fits?",
    "o": [
     "Many-to-many",
     "Master-detail",
     "Lookup",
     "Indirect lookup"
    ],
    "a": [
     2
    ],
    "e": "Lookup relationships are loosely coupled: the field can be optional, and deleting the parent doesn't delete the child by default.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-018",
    "s": "obj",
    "q": "An admin wants a roll-up summary field on a custom Vendor object that totals amounts from a custom Invoice object, but the option isn't available. The objects use a lookup relationship. What must change?",
    "o": [
     "Change the lookup to a master-detail relationship (if all Invoices have a Vendor)",
     "Enable field history tracking",
     "Change Invoice amounts to text fields",
     "Add the field to the page layout"
    ],
    "a": [
     0
    ],
    "e": "Roll-up summary fields require a master-detail relationship (apart from a few standard pairs such as Account and Opportunity). Converting requires every child record to have a parent value.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-019",
    "s": "obj",
    "q": "Students can enroll in many Courses, and each Course has many Students. How should this be modeled?",
    "o": [
     "Two record types",
     "A multi-select picklist on Student",
     "A junction object with two master-detail relationships, to Student and to Course",
     "A lookup from Student to Course"
    ],
    "a": [
     2
    ],
    "e": "A many-to-many relationship uses a junction object (for example Enrollment) with master-detail relationships to both objects.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-020",
    "s": "obj",
    "q": "The support and sales teams use Cases differently and need different picklist values and page layouts. What should the admin create?",
    "o": [
     "Validation rules",
     "Different list views",
     "Two separate custom objects",
     "Record types, each with its own page layout assignment"
    ],
    "a": [
     3
    ],
    "e": "Record types let different business processes use different picklist values and page layouts on the same object.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-021",
    "s": "obj",
    "q": "For a validation rule to block a record from saving, what must its error condition formula return?",
    "o": [
     "NULL",
     "A text error message",
     "TRUE",
     "FALSE"
    ],
    "a": [
     2
    ],
    "e": "When the formula evaluates to TRUE, the record fails validation and the error message appears. Write the formula to describe the bad data.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-022",
    "s": "obj",
    "q": "An admin needs a field that always shows the number of days since an Opportunity was created, calculated from other fields on the same record. Which field type fits?",
    "o": [
     "Auto-number",
     "Text",
     "Roll-up summary",
     "Formula"
    ],
    "a": [
     3
    ],
    "e": "Formula fields are read-only fields calculated from other fields and functions each time the record is viewed, such as TODAY() - DATEVALUE(CreatedDate).",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-023",
    "s": "obj",
    "q": "The values available in a 'Sub-Category' picklist should depend on the value chosen in 'Category'. What should be configured?",
    "o": [
     "A global value set",
     "A record type per category",
     "A validation rule",
     "A dependent picklist with Category as the controlling field"
    ],
    "a": [
     3
    ],
    "e": "Dependent picklists filter available values based on a controlling field's value.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-024",
    "s": "obj",
    "q": "Five picklist fields on different objects must always share the same list of region values. What is the best way to maintain them?",
    "o": [
     "A dependent picklist",
     "A custom setting",
     "Copy values manually into each field",
     "A global value set used by all five fields"
    ],
    "a": [
     3
    ],
    "e": "A global value set holds one list of values that many picklist fields can share, so a change is made once.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-025",
    "s": "obj",
    "q": "On the Opportunity record page, a 'Loss Reason' field should appear only when Stage is Closed Lost. Without code, how can this be done?",
    "o": [
     "Create a second page layout",
     "Use Dynamic Forms and set a component visibility filter on the field",
     "Use a formula field",
     "Make the field required"
    ],
    "a": [
     1
    ],
    "e": "With Dynamic Forms, fields and sections are individual components in Lightning App Builder, each with its own visibility rules.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-026",
    "s": "obj",
    "q": "A new Lightning record page should be shown only to sales users when they view Accounts in the Sales app. How should the admin activate it?",
    "o": [
     "Set it as the org default",
     "Add it to the utility bar",
     "Assign it by app, record type and profile",
     "Assign it in the page layout editor"
    ],
    "a": [
     2
    ],
    "e": "Lightning record pages can be assigned as the org default, the app default, or for a specific app, record type and profile combination.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-027",
    "s": "obj",
    "q": "Which layout controls the key fields shown in the highlights panel at the top of a record and on the mobile record preview?",
    "o": [
     "Compact layout",
     "Lightning page template",
     "Search layout",
     "Page layout"
    ],
    "a": [
     0
    ],
    "e": "The compact layout determines which fields appear in the record highlights panel and in compact views in the mobile app.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-028",
    "s": "obj",
    "q": "An admin wants a visual diagram of custom objects, their fields and relationships, and to create fields from that view. What tool helps?",
    "o": [
     "Data Loader",
     "Report Builder",
     "Lightning App Builder",
     "Schema Builder"
    ],
    "a": [
     3
    ],
    "e": "Schema Builder shows objects and relationships graphically and allows creating objects and fields.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-029",
    "s": "obj",
    "q": "Records are imported regularly from an ERP system that uses its own customer numbers. What field setting lets imports match and update existing records by that number?",
    "o": [
     "Mark the ERP number field as an External ID",
     "Use an auto-number field",
     "Make the field required",
     "Add the field to the compact layout"
    ],
    "a": [
     0
    ],
    "e": "External ID fields can be used to match records during import and upsert, so existing records are updated instead of duplicated.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-030",
    "s": "obj",
    "q": "Which TWO actions make a field required for every record no matter how it is created, including through the API and imports?",
    "o": [
     "Mark the field as Required in its field definition",
     "Mark the field as required on the page layout",
     "Add the field to the compact layout",
     "Use a validation rule that checks the field is not blank"
    ],
    "a": [
     0,
     3
    ],
    "e": "Universally required fields and validation rules are enforced everywhere. Required on the page layout only applies when users edit through that layout.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-031",
    "s": "sales",
    "q": "When a qualified Lead is converted, which records can be created?",
    "o": [
     "A Case and a Contact",
     "An Opportunity only",
     "An Account, a Contact, and optionally an Opportunity",
     "Only a Contact"
    ],
    "a": [
     2
    ],
    "e": "Lead conversion creates (or matches) an Account and Contact, and can optionally create an Opportunity.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-032",
    "s": "sales",
    "q": "Leads from the website should go to different queues depending on their country. What should the admin configure?",
    "o": [
     "Escalation rules",
     "Duplicate rules",
     "Sharing rules",
     "Lead assignment rules"
    ],
    "a": [
     3
    ],
    "e": "Lead assignment rules route new leads to users or queues based on criteria such as country.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-033",
    "s": "sales",
    "q": "Marketing wants visitors to fill in a form on the company website and have the details captured automatically as Leads. Which feature fits?",
    "o": [
     "Web-to-Lead",
     "Lead conversion",
     "Data Import Wizard",
     "Email-to-Case"
    ],
    "a": [
     0
    ],
    "e": "Web-to-Lead generates an HTML form that creates Lead records when submitted.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-034",
    "s": "sales",
    "q": "Marketing runs a webinar and wants to track which Leads and Contacts registered and attended, and how much pipeline it influenced. What should be used?",
    "o": [
     "A Campaign with Campaign Members and member statuses",
     "An Opportunity team",
     "A Chatter group",
     "A custom Webinar object only"
    ],
    "a": [
     0
    ],
    "e": "Campaigns track members and their statuses (such as Registered and Attended) and connect to Opportunities to measure influence.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-035",
    "s": "sales",
    "q": "What determines an Opportunity's default Probability and Forecast Category?",
    "o": [
     "The account owner's role",
     "The close date",
     "Its Stage, based on the stage picklist settings",
     "The opportunity amount"
    ],
    "a": [
     2
    ],
    "e": "Each Opportunity Stage value has a default probability and forecast category set in the Stage picklist.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-036",
    "s": "sales",
    "q": "An admin adds a new product to a custom price book, but it isn't offered. What must be done first?",
    "o": [
     "Add the product to a campaign",
     "Activate forecasting",
     "Create a quote",
     "Give the product a price in the standard price book"
    ],
    "a": [
     3
    ],
    "e": "A product needs a standard price in the standard price book before it can be added to custom price books.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-037",
    "s": "sales",
    "q": "Sales leadership wants reps to submit monthly forecasts based on their opportunities and roll them up through the management chain. Which feature fits?",
    "o": [
     "Path",
     "Reporting snapshots",
     "Collaborative Forecasts",
     "Opportunity teams"
    ],
    "a": [
     2
    ],
    "e": "Collaborative Forecasts roll up opportunity amounts by forecast category through the forecast hierarchy, with adjustments by managers.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-038",
    "s": "sales",
    "q": "Several people (a rep, a sales engineer and a manager) work together on large deals and need defined roles and access on each Opportunity. What should be used?",
    "o": [
     "Queues",
     "Opportunity Teams",
     "Territories only",
     "Public groups"
    ],
    "a": [
     1
    ],
    "e": "Opportunity Teams let users add teammates with roles and access levels to individual opportunities.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-039",
    "s": "sales",
    "q": "Reps need tips and key fields shown at each stage of the Opportunity sales process. Which feature provides this?",
    "o": [
     "Path with guidance for success",
     "Compact layout",
     "Kanban view",
     "Validation rules"
    ],
    "a": [
     0
    ],
    "e": "Path shows the stages visually and can show key fields and guidance for success for each stage.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-040",
    "s": "sales",
    "q": "A custom 'Lead Source Detail' field on Lead must carry over to a custom field on Contact during conversion. What should the admin do?",
    "o": [
     "Map the Lead field to the Contact field in Lead field mapping",
     "Create a formula on Contact",
     "Use the Data Import Wizard",
     "Nothing; custom fields map automatically by name"
    ],
    "a": [
     0
    ],
    "e": "Custom Lead fields must be mapped to Account, Contact or Opportunity fields in Map Lead Fields to carry over during conversion.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-041",
    "s": "svc",
    "q": "New cases about billing should go to the Billing queue, and all others to General Support. What should be configured?",
    "o": [
     "Case assignment rules",
     "Auto-response rules",
     "Escalation rules",
     "Support processes"
    ],
    "a": [
     0
    ],
    "e": "Case assignment rules route cases to users or queues based on criteria.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-042",
    "s": "svc",
    "q": "High-priority cases not closed within 4 hours should be reassigned to a supervisor and a notification sent. Which feature fits?",
    "o": [
     "Duplicate rules",
     "Assignment rules",
     "Escalation rules",
     "Workflow queues"
    ],
    "a": [
     2
    ],
    "e": "Escalation rules act on cases that meet criteria after a set time, reassigning them and sending notifications.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-043",
    "s": "svc",
    "q": "Customers send support requests to support@company.com. How can these emails create Cases automatically?",
    "o": [
     "Einstein Activity Capture",
     "Email-to-Case",
     "Web-to-Lead",
     "Email templates"
    ],
    "a": [
     1
    ],
    "e": "Email-to-Case turns incoming emails to a routing address into Cases.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-044",
    "s": "svc",
    "q": "The website needs a simple 'Contact Support' form that creates Cases. Which feature fits?",
    "o": [
     "Experience Cloud only",
     "Data Loader",
     "Web-to-Lead",
     "Web-to-Case"
    ],
    "a": [
     3
    ],
    "e": "Web-to-Case creates an HTML form that submits Cases.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-045",
    "s": "svc",
    "q": "Premium customers are promised a first response within 1 hour. How can the support team track this commitment on Cases?",
    "o": [
     "Record types",
     "Queues",
     "Case teams",
     "Entitlements with milestones"
    ],
    "a": [
     3
    ],
    "e": "Entitlements define the support a customer is owed, and milestones track required steps such as first response time.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-046",
    "s": "svc",
    "q": "Support articles should be visible to customers only for the products they own. Which Knowledge feature controls article visibility by category?",
    "o": [
     "Data categories",
     "Article numbers",
     "Validation rules",
     "Record types"
    ],
    "a": [
     0
    ],
    "e": "Data categories organize Knowledge articles and, with category visibility settings, control who can see which articles.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-047",
    "s": "svc",
    "q": "Incoming chats and cases should be pushed to available agents based on their capacity and skills. Which feature does this?",
    "o": [
     "Case assignment rules alone",
     "Escalation rules",
     "Queues alone",
     "Omni-Channel"
    ],
    "a": [
     3
    ],
    "e": "Omni-Channel routes work items to agents in real time based on availability, capacity and (with skills-based routing) skills.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-048",
    "s": "svc",
    "q": "Customers who submit a case should immediately get an email confirming it was received. What should be set up?",
    "o": [
     "Case auto-response rules",
     "Escalation rules",
     "Support processes",
     "Assignment rules"
    ],
    "a": [
     0
    ],
    "e": "Auto-response rules send automatic email replies to people who submit cases, using templates based on criteria.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-049",
    "s": "svc",
    "q": "Unassigned cases should sit in a shared list so any Tier 1 agent can pick one up. What should be used?",
    "o": [
     "A permission set",
     "A public list view only",
     "A role",
     "A queue with Tier 1 agents as members"
    ],
    "a": [
     3
    ],
    "e": "Queues hold records until a member takes ownership. Queue members can see and accept records in the queue's list view.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-050",
    "s": "svc",
    "q": "Hardware cases need the statuses New, Diagnosing, Parts Ordered and Closed, while Software cases use different statuses. How should the admin set this up?",
    "o": [
     "Use a dependent picklist on Priority",
     "Create two Case objects",
     "Use a validation rule",
     "Create support processes and assign them through Case record types"
    ],
    "a": [
     3
    ],
    "e": "Support processes define which Case Status values are available, and they are applied through record types.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-051",
    "s": "prod",
    "q": "A meeting involves three Contacts from the same account. The rep wants one Event linked to all three. What allows this?",
    "o": [
     "Event series",
     "Chatter groups",
     "Shared Activities",
     "Public calendars"
    ],
    "a": [
     2
    ],
    "e": "With Shared Activities enabled, a task or event can be related to multiple contacts.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-052",
    "s": "prod",
    "q": "Managers want to be notified in Chatter when an Opportunity's Amount changes. What should the admin set up?",
    "o": [
     "An email template",
     "A report subscription",
     "Feed tracking on the Opportunity Amount field",
     "Field history tracking only"
    ],
    "a": [
     2
    ],
    "e": "Feed tracking posts field changes to the record's Chatter feed, which followers see.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-053",
    "s": "prod",
    "q": "Mobile users want to log a call and set its fields with one tap from an Account record. What should the admin create?",
    "o": [
     "A validation rule",
     "A new page layout",
     "A report",
     "An object-specific quick action with predefined field values"
    ],
    "a": [
     3
    ],
    "e": "Quick actions let users create or update records quickly. Predefined values fill fields automatically.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-054",
    "s": "prod",
    "q": "Users need to create a Task from anywhere in Salesforce, not tied to a particular record. Which action type fits?",
    "o": [
     "Custom button on Account",
     "Global action",
     "Mass action",
     "Object-specific action"
    ],
    "a": [
     1
    ],
    "e": "Global actions are available from anywhere, such as the global actions menu, and the new record isn't automatically related to another record.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-055",
    "s": "prod",
    "q": "Reps send the same follow-up email many times a week with the customer's name and account filled in. What should the admin provide?",
    "o": [
     "A validation rule",
     "Lightning email templates with merge fields",
     "A Chatter post",
     "A report subscription"
    ],
    "a": [
     1
    ],
    "e": "Email templates with merge fields fill in record data automatically when the email is sent.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-056",
    "s": "prod",
    "q": "Reps want their Gmail or Outlook emails and calendar events added to related Salesforce records automatically. Which feature fits?",
    "o": [
     "Data Import Wizard",
     "Einstein Activity Capture",
     "Web-to-Lead",
     "Email-to-Case"
    ],
    "a": [
     1
    ],
    "e": "Einstein Activity Capture syncs emails and events from connected Google or Microsoft accounts to related records.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-057",
    "s": "prod",
    "q": "An admin found an AppExchange app to install. What is the recommended approach?",
    "o": [
     "Install and test it in a sandbox first, then install in production",
     "Install it straight to production for all users",
     "Ask each user to install it",
     "Copy its code by hand"
    ],
    "a": [
     0
    ],
    "e": "Testing packages in a sandbox first shows how they affect the org before production use.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-058",
    "s": "prod",
    "q": "Reps want to see their opportunities as cards they can drag between stages. Which list view display fits?",
    "o": [
     "Table",
     "Split view",
     "Calendar",
     "Kanban"
    ],
    "a": [
     3
    ],
    "e": "Kanban shows records as cards grouped by a picklist field such as Stage, and users can drag cards to update them.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-059",
    "s": "prod",
    "q": "Users want a notes panel and recent items available at the bottom of every page in the Sales app. What should the admin add?",
    "o": [
     "A global action",
     "Utility bar items in the app",
     "A compact layout",
     "A home page component only"
    ],
    "a": [
     1
    ],
    "e": "The utility bar gives quick access to tools such as notes, history and recent items from anywhere in a Lightning app.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-060",
    "s": "prod",
    "q": "Some users only use Salesforce on their phones. How can the admin control the items they see in the mobile app's navigation menu?",
    "o": [
     "Configure the app's navigation items (and mobile navigation settings)",
     "Change the compact layout",
     "Edit the search layout",
     "Use a permission set group"
    ],
    "a": [
     0
    ],
    "e": "Navigation items in Lightning apps (and the mobile navigation settings) control what appears in the mobile app's menu.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-061",
    "s": "data",
    "q": "An admin needs to import 20,000 Contacts and their Accounts from a spreadsheet, with duplicate checking, without installing any software. Which tool fits?",
    "o": [
     "Data Export Service",
     "Data Import Wizard",
     "Data Loader",
     "Schema Builder"
    ],
    "a": [
     1
    ],
    "e": "The Data Import Wizard runs in the browser, handles up to 50,000 records at a time for supported objects, and can prevent duplicates.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-062",
    "s": "data",
    "q": "Which situation requires Data Loader instead of the Data Import Wizard?",
    "o": [
     "Importing Contacts with matching",
     "Importing Campaign Members",
     "Importing 100 Leads",
     "Importing 500,000 records"
    ],
    "a": [
     3
    ],
    "e": "Data Loader handles large volumes (beyond 50,000 records), objects the wizard doesn't support, and deletes and exports.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-063",
    "s": "data",
    "q": "Reps keep creating Accounts that already exist. The admin wants to warn them when a similar Account name and website already exist. What should be configured?",
    "o": [
     "A matching rule and a duplicate rule",
     "An assignment rule",
     "A sharing rule",
     "A validation rule"
    ],
    "a": [
     0
    ],
    "e": "Matching rules define how records are compared; duplicate rules decide whether to alert or block when matches are found.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-064",
    "s": "data",
    "q": "The company wants a scheduled weekly backup of all its data as CSV files. Which feature provides this?",
    "o": [
     "Recycle Bin",
     "Data Export Service",
     "Data Loader only",
     "Reporting snapshots"
    ],
    "a": [
     1
    ],
    "e": "The Data Export Service exports org data as CSV files, either now or on a weekly or monthly schedule depending on edition.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-065",
    "s": "data",
    "q": "A report must show Accounts that have no Opportunities. Which report feature does this most easily?",
    "o": [
     "A joined report",
     "A bucket field",
     "A cross filter: Accounts without Opportunities",
     "A summary formula"
    ],
    "a": [
     2
    ],
    "e": "Cross filters can include or exclude records based on related objects, for example Accounts without Opportunities.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-066",
    "s": "data",
    "q": "Managers want Accounts grouped as Small, Medium or Large based on Annual Revenue in a report, without creating a new field on the object. What should be used?",
    "o": [
     "A dependent picklist",
     "A validation rule",
     "A bucket field",
     "A formula field"
    ],
    "a": [
     2
    ],
    "e": "Bucket fields group values into categories within a report without changing the object.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-067",
    "s": "data",
    "q": "A report needs to show the win rate (Closed Won count ÷ total count) for each sales rep group. What should be added?",
    "o": [
     "A cross filter",
     "A row-level formula",
     "A summary formula",
     "A bucket field"
    ],
    "a": [
     2
    ],
    "e": "Summary formulas calculate using grouped totals, such as a percentage of counts per grouping.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-068",
    "s": "data",
    "q": "Which report format allows grouping by both rows and columns, such as Stage by Close Month?",
    "o": [
     "List view",
     "Summary",
     "Tabular",
     "Matrix"
    ],
    "a": [
     3
    ],
    "e": "Matrix reports group records by both rows and columns.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-069",
    "s": "data",
    "q": "Every sales manager should see a dashboard showing only their own team's numbers, without building separate dashboards. What should be configured?",
    "o": [
     "A separate dashboard per manager",
     "A public report folder",
     "A dynamic dashboard running as the logged-in user",
     "A report snapshot"
    ],
    "a": [
     2
    ],
    "e": "Dynamic dashboards run as the person viewing them, so each user sees data according to their own access.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-070",
    "s": "data",
    "q": "A dashboard is set to run as a specific user (the VP). What data do viewers see?",
    "o": [
     "Only their own records",
     "Only records they created",
     "Data visible to the VP, regardless of the viewer's own access",
     "No data unless they're admins"
    ],
    "a": [
     2
    ],
    "e": "A dashboard's running user determines whose access is used to show the data to everyone who views it.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-071",
    "s": "data",
    "q": "A sales director wants a report emailed every Monday, but only when total pipeline is under target. What should be used?",
    "o": [
     "A report subscription with conditions",
     "A cross filter",
     "A Chatter post",
     "A dashboard filter"
    ],
    "a": [
     0
    ],
    "e": "Report subscriptions send reports on a schedule and can include conditions that must be met.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-072",
    "s": "data",
    "q": "Auditors need to see who changed the Status field on Contracts and when, including old and new values. What should be enabled?",
    "o": [
     "Debug logs",
     "Login History",
     "Setup Audit Trail",
     "Field history tracking on Contract Status"
    ],
    "a": [
     3
    ],
    "e": "Field history tracking records changes to selected fields, including the old value, new value, user and time.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-073",
    "s": "data",
    "q": "A rep has left the company and all of their Accounts must go to their replacement. What is the quickest declarative tool?",
    "o": [
     "Mass Transfer Records",
     "Delete and re-import the accounts",
     "Update each record by hand",
     "Change the OWD"
    ],
    "a": [
     0
    ],
    "e": "The Mass Transfer Records tool reassigns ownership of many records at once.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-074",
    "s": "data",
    "q": "A user deleted an important Account by mistake last week. How long do deleted records normally stay in the Recycle Bin?",
    "o": [
     "Forever",
     "24 hours",
     "15 days",
     "90 days"
    ],
    "a": [
     2
    ],
    "e": "Deleted records stay in the Recycle Bin for 15 days, after which they are permanently removed.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-075",
    "s": "data",
    "q": "The team needs to test a data migration against a full copy of production data, including all records. Which sandbox type fits?",
    "o": [
     "Full sandbox",
     "Developer Pro sandbox",
     "Developer sandbox",
     "Scratch org"
    ],
    "a": [
     0
    ],
    "e": "Full sandboxes copy all production data and metadata. Partial Copy sandboxes include a sample; Developer sandboxes include metadata only.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-076",
    "s": "data",
    "q": "Leadership wants to see how open pipeline changed week to week over the past quarter. Which feature captures this trend data?",
    "o": [
     "A reporting snapshot",
     "Field-level security",
     "A bucket field",
     "A list view"
    ],
    "a": [
     0
    ],
    "e": "Reporting snapshots save report results into a custom object on a schedule, building history for trend reporting.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-077",
    "s": "data",
    "q": "Which TWO are true about custom report types?",
    "o": [
     "They are required to create any report",
     "They define which related objects and fields are available in reports",
     "They can include records 'with or without' related records",
     "They change field-level security"
    ],
    "a": [
     1,
     2
    ],
    "e": "Custom report types set the primary object, related objects and available fields, and whether related records must exist. Standard report types cover many needs without them.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-078",
    "s": "auto",
    "q": "When an Opportunity is saved, its Region field must be set from the Account's billing state. The update should be as fast as possible. Which flow type fits?",
    "o": [
     "A schedule-triggered flow",
     "A record-triggered flow optimized for Fast Field Updates (before-save)",
     "A screen flow",
     "An approval process"
    ],
    "a": [
     1
    ],
    "e": "Before-save (Fast Field Updates) record-triggered flows update fields on the triggering record very efficiently, before it is saved.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-079",
    "s": "auto",
    "q": "When a Case is closed, a follow-up Task must be created for the case owner. Which flow setting fits?",
    "o": [
     "Record-triggered flow, Actions and Related Records (after-save)",
     "Login flow",
     "Screen flow",
     "Fast Field Updates (before-save)"
    ],
    "a": [
     0
    ],
    "e": "Creating related records requires an after-save record-triggered flow.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-080",
    "s": "auto",
    "q": "Agents need a guided, step-by-step form for troubleshooting a device, with questions that change based on earlier answers. Which tool fits?",
    "o": [
     "Escalation rule",
     "Report",
     "Validation rule",
     "Screen flow"
    ],
    "a": [
     3
    ],
    "e": "Screen flows show screens to users and branch based on their input.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-081",
    "s": "auto",
    "q": "Every night at 1 AM, Contracts that expired yesterday must have their status set to Expired. Which automation fits?",
    "o": [
     "Before-save record-triggered flow",
     "Screen flow",
     "Assignment rule",
     "Schedule-triggered flow"
    ],
    "a": [
     3
    ],
    "e": "Schedule-triggered flows run at a set time and frequency on a batch of records that match conditions.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-082",
    "s": "auto",
    "q": "Discounts over 20% must be approved by the rep's manager and then by Finance, with the record locked during approval. What should be used?",
    "o": [
     "A sharing rule",
     "A validation rule",
     "Path",
     "An approval process with two steps"
    ],
    "a": [
     3
    ],
    "e": "Approval processes support multiple steps, approver selection and record locking while a request is pending.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-083",
    "s": "auto",
    "q": "An org still has old workflow rules and Process Builder processes. What does Salesforce recommend?",
    "o": [
     "Convert them to Apex triggers",
     "Migrate them to Flow, for example with the Migrate to Flow tool",
     "Keep building new ones",
     "Replace them with validation rules"
    ],
    "a": [
     1
    ],
    "e": "Workflow rules and Process Builder are retired in favor of Flow. The Migrate to Flow tool helps convert them.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-084",
    "s": "auto",
    "q": "A record-triggered flow sometimes fails when an update hits a validation error, and users see an unhelpful error. How should the admin handle failures in the flow?",
    "o": [
     "Make the flow run in system mode",
     "Turn off the validation rule",
     "Add more decisions before the start",
     "Add a fault path to the element that can fail"
    ],
    "a": [
     3
    ],
    "e": "Fault paths let the flow catch errors from elements like Update Records and respond, for example by logging or sending a notification.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-085",
    "s": "auto",
    "q": "Several flows need the same set of steps to calculate a shipping fee. How can the admin avoid rebuilding those steps each time?",
    "o": [
     "Build an autolaunched flow and call it as a subflow",
     "Copy the elements into each flow",
     "Use an email template",
     "Use a formula field"
    ],
    "a": [
     0
    ],
    "e": "A subflow (an autolaunched flow called from other flows) lets logic be built once and reused.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-086",
    "s": "auto",
    "q": "A flow loops over 500 records and has an Update Records element inside the loop. What is the main risk?",
    "o": [
     "Records are shared publicly",
     "The loop runs only once",
     "The flow becomes a screen flow",
     "Hitting governor limits for DML statements"
    ],
    "a": [
     3
    ],
    "e": "Database operations inside a loop can exceed governor limits. Best practice is to collect changes in a collection variable and update once after the loop.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-087",
    "s": "auto",
    "q": "Three days before an Opportunity's Close Date, the owner should receive a reminder. How can a record-triggered flow do this?",
    "o": [
     "Use Fast Field Updates",
     "Use a duplicate rule",
     "Add a scheduled path based on the Close Date",
     "Use a screen flow"
    ],
    "a": [
     2
    ],
    "e": "Scheduled paths in record-triggered flows run actions at a time relative to a date field or the trigger time.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-088",
    "s": "auto",
    "q": "A flow should run only the first time a Case's Priority changes to High, not on every later edit. Which setting achieves this?",
    "o": [
     "Run when a record is updated to meet the condition requirements",
     "Run only on create",
     "Use a schedule-triggered flow",
     "Run every time a record is updated and meets the condition"
    ],
    "a": [
     0
    ],
    "e": "'Only when a record is updated to meet the condition requirements' fires when the record changes from not meeting to meeting the conditions.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-089",
    "s": "auto",
    "q": "Which flow element is used to set or change the value of a variable?",
    "o": [
     "Screen",
     "Get Records",
     "Decision",
     "Assignment"
    ],
    "a": [
     3
    ],
    "e": "The Assignment element sets or changes variable values, including adding records to collection variables.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-090",
    "s": "auto",
    "q": "Several record-triggered flows run on the Account object. Where can the admin see and set the order in which they run?",
    "o": [
     "Flow Trigger Explorer",
     "Setup Audit Trail",
     "Schema Builder",
     "Debug logs only"
    ],
    "a": [
     0
    ],
    "e": "Flow Trigger Explorer shows the record-triggered flows for an object and their run order, which can be set with trigger order values.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-091",
    "s": "auto",
    "q": "In an approval process, which TWO can be chosen as the approver for a step?",
    "o": [
     "A queue",
     "A report",
     "A public list view",
     "The submitter's manager (from the user's Manager field)"
    ],
    "a": [
     0,
     3
    ],
    "e": "Approvers can be a related user such as the manager, specific users, or a queue, among other options.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-092",
    "s": "auto",
    "q": "When a high-value Opportunity is marked Closed Won, the finance team must receive an email. What can a record-triggered flow use?",
    "o": [
     "A Send Email action (or an email alert)",
     "A validation rule",
     "A matching rule",
     "A dependent picklist"
    ],
    "a": [
     0
    ],
    "e": "Flows can send emails with the Send Email action or by running an email alert.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-093",
    "s": "af",
    "q": "An admin is building an Agentforce agent. Which TWO building blocks define what the agent can help with and what it can do?",
    "o": [
     "Record types",
     "Actions",
     "Page layouts",
     "Topics"
    ],
    "a": [
     1,
     3
    ],
    "e": "Agents are organized into topics (the jobs they handle, with instructions) and actions (what they can do, such as running a flow or prompt template).",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-094",
    "s": "af",
    "q": "Which Einstein Trust Layer feature hides sensitive data such as email addresses before a prompt is sent to the large language model?",
    "o": [
     "Data masking",
     "Field history tracking",
     "Login IP ranges",
     "Sharing rules"
    ],
    "a": [
     0
    ],
    "e": "Data masking replaces sensitive values with placeholders before the prompt goes to the model, then restores them in the response.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-095",
    "s": "af",
    "q": "What does zero data retention in the Einstein Trust Layer mean?",
    "o": [
     "Salesforce deletes all records after 15 days",
     "Reports are not stored",
     "The external LLM provider does not keep prompts or responses after processing",
     "Users can't save records"
    ],
    "a": [
     2
    ],
    "e": "Under zero data retention, prompts and outputs are not stored or used for training by the third-party model provider.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-096",
    "s": "af",
    "q": "An admin wants AI to draft a summary of an Account using its fields and related records, shown on the record page. Which tool is used to build this?",
    "o": [
     "Prompt Builder",
     "Report Builder",
     "Schema Builder",
     "Data Loader"
    ],
    "a": [
     0
    ],
    "e": "Prompt Builder creates prompt templates grounded with Salesforce data, which can be used on record pages, in flows and by agents.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-097",
    "s": "af",
    "q": "A customer-facing Agentforce Service Agent can't read Order records. What should the admin check first?",
    "o": [
     "The permissions assigned to the agent's running user",
     "The Order page layout",
     "The Recycle Bin",
     "The admin's own profile"
    ],
    "a": [
     0
    ],
    "e": "Service agents run as an agent user. That user needs object and field access for the data its actions use.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-098",
    "s": "af",
    "q": "Why is grounding a prompt in Salesforce data important?",
    "o": [
     "It makes AI responses more relevant and accurate by giving the model real business context",
     "It removes the need for permissions",
     "It makes the model larger",
     "It turns off the Trust Layer"
    ],
    "a": [
     0
    ],
    "e": "Grounding adds relevant CRM data or knowledge to the prompt so responses are specific and accurate.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-099",
    "s": "af",
    "q": "Before activating an agent, the admin wants to type sample requests and see which topic and actions the agent chooses. Where can this be done?",
    "o": [
     "The Recycle Bin",
     "A list view",
     "The conversation preview in Agentforce Builder",
     "Login History"
    ],
    "a": [
     2
    ],
    "e": "The conversation preview in Agentforce Builder lets admins try requests and see the agent's reasoning, including the topic and actions selected.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-administrator-100",
    "s": "af",
    "q": "Sales reps want an AI assistant inside Salesforce that can answer questions about their records and take actions for them. Which type of agent fits?",
    "o": [
     "A reporting snapshot",
     "An employee-facing Agentforce agent (for example Agentforce for Sales or an employee agent)",
     "A Web-to-Lead form",
     "An escalation rule"
    ],
    "a": [
     1
    ],
    "e": "Employee-facing agents work inside Salesforce for internal users, using their access to answer questions and act on records.",
    "src": "CertStack practice set"
   }
  ]
 },
 {
  "id": "platform-app-builder",
  "vendor": "Salesforce",
  "name": "Platform App Builder",
  "full": "Salesforce Certified Platform App Builder",
  "examQuestions": 60,
  "examMinutes": 105,
  "passPct": 73,
  "outline": "current exam guide",
  "sections": [
   {
    "id": "fund",
    "name": "Salesforce Fundamentals",
    "weight": 18
   },
   {
    "id": "dm",
    "name": "Data Modeling and Management",
    "weight": 20
   },
   {
    "id": "logic",
    "name": "Business Logic and Process Automation",
    "weight": 32
   },
   {
    "id": "ui",
    "name": "User Interface",
    "weight": 17
   },
   {
    "id": "deploy",
    "name": "App Deployment",
    "weight": 13
   }
  ],
  "questions": [
   {
    "id": "platform-app-builder-001",
    "s": "fund",
    "q": "A business requirement can be met with either a record-triggered flow or an Apex trigger. Following Salesforce best practice, which should the app builder choose first?",
    "o": [
     "The declarative option (the flow), since it is easier to maintain",
     "A Visualforce page",
     "Apex, because it always performs better",
     "Both, so one can back up the other"
    ],
    "a": [
     0
    ],
    "e": "Salesforce recommends 'clicks before code': use declarative tools when they can meet the requirement, and code only when they can't.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-002",
    "s": "fund",
    "q": "Which requirement would most likely need programmatic development instead of declarative tools?",
    "o": [
     "Calling an external web service with complex custom logic and error handling",
     "Sending an email when a Case closes",
     "Showing a field only when Stage is Closed Lost",
     "Adding a related list to a page"
    ],
    "a": [
     0
    ],
    "e": "Complex integrations and custom logic beyond what Flow and configuration offer usually need Apex or other code.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-003",
    "s": "fund",
    "q": "A company wants a ready-made solution for e-signatures instead of building one. Where should the app builder look first?",
    "o": [
     "Setup Audit Trail",
     "Schema Builder",
     "AppExchange",
     "The Developer Console"
    ],
    "a": [
     2
    ],
    "e": "AppExchange offers prebuilt apps, components and agents from Salesforce partners that can extend an org without custom development.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-004",
    "s": "fund",
    "q": "The OWD for a custom Expense object is Public Read Only. Contractors must not see Expense records at all, even though their profile has Read on the object. Which feature narrows record access below the sharing model?",
    "o": [
     "Restriction rules",
     "Manual sharing",
     "Sharing rules",
     "Role hierarchy"
    ],
    "a": [
     0
    ],
    "e": "Restriction rules narrow which records certain users can see. Sharing rules, roles and manual sharing can only widen access.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-005",
    "s": "fund",
    "q": "Users must be able to see the Account Rating field but not edit it, on every page and in reports. What should the app builder use?",
    "o": [
     "Field-level security set to read-only for their profiles or permission sets",
     "A validation rule",
     "Remove the field from the page layout",
     "A formula field"
    ],
    "a": [
     0
    ],
    "e": "Field-level security controls visibility and editability everywhere, not just on a layout.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-006",
    "s": "fund",
    "q": "A user can edit an Account record but cannot see the Edit button for a custom object called Project. Sharing gives them Read/Write on the record. What is the most likely cause?",
    "o": [
     "Their profile or permission sets lack Edit permission on the Project object",
     "The field history is full",
     "The Project OWD is Public Read/Write",
     "The record is owned by their manager"
    ],
    "a": [
     0
    ],
    "e": "Users need both object permission (CRUD) and record access. Sharing can't grant more than the object permissions allow.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-007",
    "s": "fund",
    "q": "Which statement about organization-wide defaults is true?",
    "o": [
     "They can grant Delete access",
     "They override field-level security",
     "They only apply to the System Administrator",
     "They set the baseline record access, and other sharing tools can only open access further"
    ],
    "a": [
     3
    ],
    "e": "OWDs define the most restrictive baseline. Roles, sharing rules, teams and manual sharing open access from there.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-008",
    "s": "fund",
    "q": "A Recruiting team needs access to Candidate records owned by anyone in the HR department role and its subordinates. What is the most efficient option?",
    "o": [
     "Make all recruiters system administrators",
     "Manual sharing on each record",
     "Change the OWD to Public Read/Write",
     "An owner-based sharing rule sharing records owned by 'Roles and Subordinates: HR' with the Recruiting group"
    ],
    "a": [
     3
    ],
    "e": "Owner-based sharing rules share records owned by a role, role and subordinates, or group with another set of users.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-009",
    "s": "fund",
    "q": "An app builder needs a report showing Projects with their related Timesheets, both custom objects with a lookup relationship. No standard report type exists. What should be created?",
    "o": [
     "A dashboard",
     "A custom report type with Projects as the primary object and Timesheets as the related object",
     "A bucket field",
     "A joined report"
    ],
    "a": [
     1
    ],
    "e": "Custom report types define the primary object and related objects available for reporting, including custom objects.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-010",
    "s": "fund",
    "q": "Managers want a report of Projects that have no Timesheets logged. How should the custom report type be set up?",
    "o": [
     "Projects 'with or without' related Timesheets, then filter for no Timesheets (or use a cross filter)",
     "Projects with Timesheets only",
     "A summary formula",
     "Timesheets as the primary object"
    ],
    "a": [
     0
    ],
    "e": "'With or without' related records includes parents that have no children. A cross filter ('Projects without Timesheets') also works.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-011",
    "s": "fund",
    "q": "A dashboard must show each sales manager only the data they can access, using one dashboard. What should be configured?",
    "o": [
     "A reporting snapshot",
     "Dynamic dashboard (run as the logged-in user)",
     "A dashboard per manager",
     "A public folder only"
    ],
    "a": [
     1
    ],
    "e": "Dynamic dashboards display data according to the viewer's access.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-012",
    "s": "fund",
    "q": "A report needs a column showing Amount minus Discount for each row, without adding a field to the object. What should be used?",
    "o": [
     "A bucket field",
     "A cross filter",
     "A row-level formula",
     "A summary formula"
    ],
    "a": [
     2
    ],
    "e": "Row-level formulas calculate values for each record in the report without creating a field.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-013",
    "s": "fund",
    "q": "Which TWO features control what a user can do with an object and its fields, regardless of record sharing?",
    "o": [
     "Field-level security",
     "Organization-wide defaults",
     "Sharing rules",
     "Object permissions on profiles and permission sets"
    ],
    "a": [
     0,
     3
    ],
    "e": "Object permissions and field-level security control what a user can do with the object and its fields. OWDs and sharing rules control which records they can reach.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-014",
    "s": "fund",
    "q": "A team wants a Chatter-like discussion and approvals around a custom Contract Review object, without code. What is the first thing to consider?",
    "o": [
     "Use Apex email services",
     "Create a new app",
     "Build a custom Lightning web component",
     "Enable feed tracking on the object so collaboration happens on each record"
    ],
    "a": [
     3
    ],
    "e": "Feed tracking adds a Chatter feed to records, giving built-in collaboration without code.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-015",
    "s": "fund",
    "q": "Which TWO are standard capabilities of the Salesforce platform available without code?",
    "o": [
     "Compiling Java on the server",
     "Hosting a relational database the admin manages directly",
     "Lightning App Builder pages",
     "Custom objects and fields"
    ],
    "a": [
     2,
     3
    ],
    "e": "Custom objects and fields and Lightning App Builder pages are core declarative platform features.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-016",
    "s": "fund",
    "q": "A partner portal user should see only Cases related to their own account. Which tool is commonly used to grant Experience Cloud users access based on their account?",
    "o": [
     "Permission set groups only",
     "Sharing sets",
     "Role hierarchy for internal users",
     "Field history tracking"
    ],
    "a": [
     1
    ],
    "e": "Sharing sets give Experience Cloud users access to records related to their account or contact.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-017",
    "s": "fund",
    "q": "A report must be shared with a group of users without giving them edit rights to change it. What is the best approach?",
    "o": [
     "Make it a private report",
     "Save it in a report folder shared with View access to that group",
     "Email the report as a spreadsheet each week",
     "Give the users Modify All Data"
    ],
    "a": [
     1
    ],
    "e": "Folder sharing controls who can view, edit or manage reports in the folder.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-018",
    "s": "fund",
    "q": "Leadership wants to see how a pipeline metric trends over time on a dashboard. Report data must be saved regularly to allow this. Which feature fits?",
    "o": [
     "Joined reports",
     "Reporting snapshots",
     "Bucket fields",
     "Custom report types"
    ],
    "a": [
     1
    ],
    "e": "Reporting snapshots store report results on a schedule in a custom object for trend analysis.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-019",
    "s": "dm",
    "q": "Each Invoice Line must belong to exactly one Invoice, inherit its sharing, and be deleted when the Invoice is deleted. Which relationship fits?",
    "o": [
     "External lookup",
     "Lookup from Invoice Line to Invoice",
     "Master-detail from Invoice Line to Invoice",
     "Hierarchical"
    ],
    "a": [
     2
    ],
    "e": "Master-detail makes the child depend on the parent: required parent, inherited sharing and cascade delete.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-020",
    "s": "dm",
    "q": "Why does a detail record in a master-detail relationship have no Owner field?",
    "o": [
     "Owners are optional for all custom objects",
     "Detail records are always private",
     "It is owned by the system administrator",
     "Its ownership and sharing come from the master record"
    ],
    "a": [
     3
    ],
    "e": "Detail records inherit ownership and sharing from their master record.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-021",
    "s": "dm",
    "q": "An app builder wants to relate each User to the User who mentors them. Which relationship type is available only on the User object?",
    "o": [
     "Master-detail",
     "External lookup",
     "Indirect lookup",
     "Hierarchical relationship"
    ],
    "a": [
     3
    ],
    "e": "Hierarchical relationships are a special lookup available only on the User object, for example a mentor or manager field.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-022",
    "s": "dm",
    "q": "Order data lives in an external ERP. Users need to view it in Salesforce in real time without copying it in. What should be used?",
    "o": [
     "A reporting snapshot",
     "A custom object updated by hand",
     "The Data Import Wizard nightly",
     "Salesforce Connect with external objects"
    ],
    "a": [
     3
    ],
    "e": "Salesforce Connect exposes external data as external objects, read live from the source system.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-023",
    "s": "dm",
    "q": "Salesforce Accounts must relate to external Order records, where the external data holds the account's unique ERP number (an External ID on Account). Which relationship type fits?",
    "o": [
     "Indirect lookup",
     "Master-detail",
     "Lookup to a custom object",
     "Hierarchical"
    ],
    "a": [
     0
    ],
    "e": "An indirect lookup links an external object to a Salesforce object using a custom unique External ID field on the parent.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-024",
    "s": "dm",
    "q": "An existing lookup from Expense to Report needs to become master-detail. What must be true first?",
    "o": [
     "The Report object must have no fields",
     "The Expense object must be empty",
     "Every Expense record must have a value in the lookup field",
     "Roll-up summaries must already exist"
    ],
    "a": [
     2
    ],
    "e": "Converting to master-detail requires every child record to have a parent, because the field becomes required.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-025",
    "s": "dm",
    "q": "What is a risk of changing a field's data type, for example from Text to Number?",
    "o": [
     "Existing data that doesn't fit the new type can be lost",
     "Its formulas update automatically",
     "Its field history is always kept",
     "Nothing; it's always safe"
    ],
    "a": [
     0
    ],
    "e": "Changing data types can truncate or delete values that don't convert. Fields referenced elsewhere may also block the change.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-026",
    "s": "dm",
    "q": "A text field is used in Apex code and formulas. The app builder can't change its data type. Why?",
    "o": [
     "Only managed packages can change field types",
     "The org has too many fields",
     "Fields referenced by other components, such as Apex or formulas, can't have their type changed until the references are removed",
     "Text fields can never change type"
    ],
    "a": [
     2
    ],
    "e": "Salesforce blocks some data type changes when the field is referenced elsewhere.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-027",
    "s": "dm",
    "q": "A Course can have many Students and a Student many Courses. Each enrollment record needs a Grade. How should this be modeled?",
    "o": [
     "Two lookup fields on Student",
     "A junction object (Enrollment) with master-detail relationships to Course and Student, holding the Grade",
     "A long text area on Course",
     "A multi-select picklist"
    ],
    "a": [
     1
    ],
    "e": "A junction object models many-to-many relationships and can hold data about each link, such as Grade.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-028",
    "s": "dm",
    "q": "In a junction object with two master-detail relationships, which master controls the junction record's look and feel (such as its icon and tab style)?",
    "o": [
     "The primary master-detail relationship (the first one created)",
     "Neither",
     "The secondary relationship",
     "Whichever has more records"
    ],
    "a": [
     0
    ],
    "e": "The first master-detail relationship created on a junction object is the primary one and determines things like look and feel. Record access requires access to both masters.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-029",
    "s": "dm",
    "q": "A weekly import of 200,000 Contacts from another system must update existing records and add new ones without creating duplicates. What is the best approach?",
    "o": [
     "Use the Data Import Wizard insert",
     "Enter them manually",
     "Delete all Contacts and re-insert",
     "Use Data Loader upsert matched on an External ID field"
    ],
    "a": [
     3
    ],
    "e": "Data Loader handles large volumes, and upsert on an External ID updates matches and inserts the rest.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-030",
    "s": "dm",
    "q": "Which TWO statements about the Data Import Wizard are true?",
    "o": [
     "It can import up to 50,000 records at a time",
     "It can export data",
     "It can delete records",
     "It supports Accounts, Contacts, Leads and custom objects"
    ],
    "a": [
     0,
     3
    ],
    "e": "The Data Import Wizard handles up to 50,000 records for supported standard and custom objects. Data Loader is needed for export and delete.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-031",
    "s": "dm",
    "q": "A field should hold a customer's country and only allow approved values. Reporting must group by it cleanly. Which field type fits best?",
    "o": [
     "Picklist",
     "Long text area",
     "Text",
     "Text area (rich)"
    ],
    "a": [
     0
    ],
    "e": "Picklists restrict values to a defined list, which keeps data clean for reporting.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-032",
    "s": "dm",
    "q": "Which field type stores a value from another system and is used to match records during imports?",
    "o": [
     "Formula",
     "Auto-number",
     "A text or number field marked as External ID",
     "Roll-up summary"
    ],
    "a": [
     2
    ],
    "e": "External ID fields store identifiers from other systems and are used for matching in upsert operations.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-033",
    "s": "dm",
    "q": "An object needs a human-readable, sequential record identifier such as INV-0001. Which option fits?",
    "o": [
     "A formula field",
     "A picklist",
     "Make the Name field an Auto Number with a display format",
     "A validation rule"
    ],
    "a": [
     2
    ],
    "e": "Auto Number fields (including the record Name) generate sequential identifiers using a display format such as INV-{0000}.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-034",
    "s": "dm",
    "q": "A lookup from Case to a custom Asset Detail object should prevent users from deleting an Asset Detail record that is still linked to Cases. What lookup option fits?",
    "o": [
     "Clear the value of this field",
     "Don't allow deletion of the lookup record that's part of a lookup relationship",
     "Delete this record also",
     "Make the lookup a formula"
    ],
    "a": [
     1
    ],
    "e": "Lookup fields let you choose what happens when the parent is deleted: clear the field, block deletion, or (for some lookups) cascade delete.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-035",
    "s": "dm",
    "q": "A lookup on Opportunity to a custom Partner object should show only Partners whose Status is Active. What should be used?",
    "o": [
     "A dependent picklist",
     "A validation rule only",
     "A lookup filter",
     "A sharing rule"
    ],
    "a": [
     2
    ],
    "e": "Lookup filters limit which records can be selected in a lookup field.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-036",
    "s": "dm",
    "q": "Which statement about roll-up summary fields is true?",
    "o": [
     "They can be built on any lookup relationship",
     "They can reference fields on unrelated objects",
     "They update only once a day",
     "They live on the master object and can count, sum, or find the min or max of detail records"
    ],
    "a": [
     3
    ],
    "e": "Roll-up summary fields on the master calculate COUNT, SUM, MIN or MAX from related detail records, with optional filters.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-037",
    "s": "dm",
    "q": "A company needs to back up all its data weekly to files it can store elsewhere. Which feature should be used?",
    "o": [
     "Field history tracking",
     "Schema Builder",
     "Recycle Bin",
     "Data Export Service"
    ],
    "a": [
     3
    ],
    "e": "The Data Export Service creates scheduled exports of org data as CSV files.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-038",
    "s": "dm",
    "q": "An app builder needs to see all objects in a new app and how they relate, and wants to add a few fields from that view. Which tool fits?",
    "o": [
     "Schema Builder",
     "Flow Builder",
     "Report Builder",
     "Lightning App Builder"
    ],
    "a": [
     0
    ],
    "e": "Schema Builder displays objects and relationships and allows creating objects and fields.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-039",
    "s": "logic",
    "q": "A formula must check whether a picklist field Status equals 'Closed'. Which expression works?",
    "o": [
     "ISPICKVAL(Status__c, \"Closed\")",
     "ISBLANK(Status__c)",
     "CONTAINS(Status__c, \"Closed\")",
     "Status__c = \"Closed\""
    ],
    "a": [
     0
    ],
    "e": "Picklist fields can't be compared directly in formulas. Use ISPICKVAL, or TEXT(Status__c) = \"Closed\".",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-040",
    "s": "logic",
    "q": "A validation rule should stop users from changing the Close Date once an Opportunity is Closed Won. Which functions help detect the change?",
    "o": [
     "ISCHANGED and PRIORVALUE",
     "HYPERLINK and IMAGE",
     "VLOOKUP and REGEX",
     "TODAY and NOW"
    ],
    "a": [
     0
    ],
    "e": "ISCHANGED (and PRIORVALUE) detect changes to a field during an edit. They're available in validation rules and some automation, but not in formula fields.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-041",
    "s": "logic",
    "q": "Which TWO functions can be used in a validation rule but not in a formula field?",
    "o": [
     "ISCHANGED",
     "IF",
     "TODAY",
     "PRIORVALUE"
    ],
    "a": [
     0,
     3
    ],
    "e": "ISCHANGED and PRIORVALUE compare the record before and after an edit, so they only work where an edit is happening, such as validation rules.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-042",
    "s": "logic",
    "q": "An Opportunity formula should show the parent Account's Industry. What is this called?",
    "o": [
     "A cross-object formula",
     "A roll-up summary",
     "A lookup filter",
     "A bucket field"
    ],
    "a": [
     0
    ],
    "e": "Cross-object formulas reference fields on related parent records, such as Account.Industry.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-043",
    "s": "logic",
    "q": "A formula field should show 'High' when Amount is over 100,000 and 'Standard' otherwise. Which expression fits?",
    "o": [
     "CASE(Amount, \"High\")",
     "ISPICKVAL(Amount, \"High\")",
     "VALUE(\"High\")",
     "IF(Amount > 100000, \"High\", \"Standard\")"
    ],
    "a": [
     3
    ],
    "e": "IF returns one value when the condition is true and another when it is false.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-044",
    "s": "logic",
    "q": "A field must contain exactly 10 digits. Which validation approach fits best?",
    "o": [
     "A validation rule using NOT(REGEX(Phone_Ext__c, \"\\\\d{10}\"))",
     "A lookup filter",
     "A dependent picklist",
     "A roll-up summary"
    ],
    "a": [
     0
    ],
    "e": "REGEX checks text against a pattern. The rule fires (returns TRUE) when the value does not match.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-045",
    "s": "logic",
    "q": "A Project (master) must show the total Hours from only its Billable Timesheets (detail). What should be built?",
    "o": [
     "A roll-up summary field (SUM of Hours) with a filter for Billable = true",
     "A validation rule",
     "A cross-object formula",
     "A lookup filter"
    ],
    "a": [
     0
    ],
    "e": "Roll-up summaries can include filter criteria to count or total only certain detail records.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-046",
    "s": "logic",
    "q": "Account and Opportunity have a standard roll-up option even though it's a lookup. Which roll-up can be built on Account?",
    "o": [
     "MAX of Case Subject",
     "COUNT of Users",
     "SUM of Opportunity Amount where the Opportunity is Closed Won",
     "SUM of Contact phone numbers"
    ],
    "a": [
     2
    ],
    "e": "Account supports roll-up summaries of Opportunities (and some other standard children) such as total closed-won amount.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-047",
    "s": "logic",
    "q": "A validation rule should require Discount Reason only when Discount is greater than 10%. Which formula fits?",
    "o": [
     "Discount__c > 0.10",
     "AND(Discount__c > 0.10, ISBLANK(Discount_Reason__c))",
     "OR(Discount__c > 0.10, ISBLANK(Discount_Reason__c))",
     "ISBLANK(Discount__c)"
    ],
    "a": [
     1
    ],
    "e": "The rule should fire (TRUE) only when the discount is over 10% AND the reason is blank.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-048",
    "s": "logic",
    "q": "When a new Account is created, a related onboarding Task must be created for the owner. Which tool fits best?",
    "o": [
     "A roll-up summary",
     "A formula field",
     "A validation rule",
     "A record-triggered flow (after save)"
    ],
    "a": [
     3
    ],
    "e": "After-save record-triggered flows can create related records when a record is created.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-049",
    "s": "logic",
    "q": "When an Opportunity's Stage changes, its Next Step field must be cleared on the same record, as efficiently as possible. Which flow configuration fits?",
    "o": [
     "Screen flow",
     "Scheduled path",
     "Record-triggered flow optimized for Fast Field Updates (before save)",
     "Autolaunched flow called from a button"
    ],
    "a": [
     2
    ],
    "e": "Before-save flows update the triggering record without an extra save, which is faster.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-050",
    "s": "logic",
    "q": "Every Monday at 6 AM, all open Cases older than 30 days should be flagged. Which flow type fits?",
    "o": [
     "Before-save flow",
     "Schedule-triggered flow",
     "Platform event-triggered flow",
     "Screen flow"
    ],
    "a": [
     1
    ],
    "e": "Schedule-triggered flows run on a schedule against records that meet conditions.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-051",
    "s": "logic",
    "q": "A guided wizard should walk agents through a return, asking questions and creating records based on answers. Which flow type fits?",
    "o": [
     "Record-triggered flow",
     "Platform event-triggered flow",
     "Schedule-triggered flow",
     "Screen flow"
    ],
    "a": [
     3
    ],
    "e": "Screen flows collect input from users through screens.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-052",
    "s": "logic",
    "q": "An external system publishes an event when a shipment is delivered, and Salesforce must update the related Order. Which flow type fits?",
    "o": [
     "Platform event-triggered flow",
     "Before-save flow",
     "Screen flow",
     "Schedule-triggered flow"
    ],
    "a": [
     0
    ],
    "e": "Platform event-triggered flows run when a platform event message is received.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-053",
    "s": "logic",
    "q": "Seven days after a Contract's End Date, a renewal Task should be created if the contract hasn't renewed. What should the record-triggered flow use?",
    "o": [
     "A scheduled path set relative to the End Date",
     "A loop",
     "A subflow only",
     "A screen"
    ],
    "a": [
     0
    ],
    "e": "Scheduled paths run later, at a time relative to a date field or when the record was triggered.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-054",
    "s": "logic",
    "q": "A flow needs to get all open Cases for an Account and update their Priority. What is the best practice for performance?",
    "o": [
     "Use a screen for each Case",
     "Update Records inside the loop for each Case",
     "Get Records, loop to change values in a collection, then one Update Records after the loop",
     "Use a separate flow per Case"
    ],
    "a": [
     2
    ],
    "e": "Putting data operations inside loops can hit governor limits. Update the collection once after the loop.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-055",
    "s": "logic",
    "q": "A flow fails with an error, and users see a generic message. How can the app builder handle errors gracefully?",
    "o": [
     "Add fault paths to elements that can fail, and show or log a helpful message",
     "Add a validation rule",
     "Delete the flow",
     "Turn off error emails"
    ],
    "a": [
     0
    ],
    "e": "Fault connectors route the flow to error handling when an element fails.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-056",
    "s": "logic",
    "q": "Where can an app builder step through a flow with test values and see each element's result before activating it?",
    "o": [
     "Schema Builder",
     "Login History",
     "Debug in Flow Builder",
     "Setup Audit Trail"
    ],
    "a": [
     2
    ],
    "e": "Debug runs the flow with test inputs and shows the path taken and values at each step.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-057",
    "s": "logic",
    "q": "When a flow fails in production, who receives the flow error email by default?",
    "o": [
     "Every user in the org",
     "The admin who last modified the flow (or the address set in Process Automation Settings)",
     "The record owner",
     "Nobody"
    ],
    "a": [
     1
    ],
    "e": "Flow error emails go to the admin who last modified the flow, or to recipients set in Process Automation Settings.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-058",
    "s": "logic",
    "q": "Several record-triggered flows run on Opportunity. The app builder needs them to run in a set order. What should be used?",
    "o": [
     "Validation rules",
     "Duplicate rules",
     "Assignment rules",
     "Trigger order values, reviewed in Flow Trigger Explorer"
    ],
    "a": [
     3
    ],
    "e": "Trigger order sets the sequence of record-triggered flows. Flow Trigger Explorer shows them for each object.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-059",
    "s": "logic",
    "q": "A purchase request over $10,000 needs approval from the manager, then Finance, with the record locked while pending. Which TWO tools can provide this without code?",
    "o": [
     "An approval process",
     "A flow approval process built in Flow Builder",
     "A roll-up summary",
     "A validation rule"
    ],
    "a": [
     0,
     1
    ],
    "e": "Classic approval processes and newer flow-based approval processes both support multi-step approvals.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-060",
    "s": "logic",
    "q": "Which flow element is used to branch the flow down different paths based on conditions?",
    "o": [
     "Decision",
     "Get Records",
     "Loop",
     "Assignment"
    ],
    "a": [
     0
    ],
    "e": "Decision elements evaluate conditions and route the flow down different outcomes.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-061",
    "s": "logic",
    "q": "A flow needs to make the same price calculation used by three other flows. What should the app builder do?",
    "o": [
     "Build the logic once as an autolaunched flow and call it as a subflow",
     "Use a report",
     "Use a validation rule",
     "Copy the logic into all four flows"
    ],
    "a": [
     0
    ],
    "e": "Subflows let you reuse logic across flows.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-062",
    "s": "logic",
    "q": "A record-triggered flow should run when an Opportunity's Stage changes to Closed Won, but not when other fields change later. Which setting fits?",
    "o": [
     "Run on create only",
     "Run every time the record is updated",
     "Use a schedule-triggered flow",
     "Entry condition Stage = Closed Won, run 'only when a record is updated to meet the condition requirements'"
    ],
    "a": [
     3
    ],
    "e": "This option fires only when the record changes from not meeting the conditions to meeting them.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-063",
    "s": "logic",
    "q": "An app builder wants a flow to send a notification to the record owner's phone and desktop. Which action fits?",
    "o": [
     "Post to Chatter only",
     "Create Records",
     "Send Custom Notification",
     "Get Records"
    ],
    "a": [
     2
    ],
    "e": "The Send Custom Notification action sends notifications in Salesforce desktop and mobile.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-064",
    "s": "logic",
    "q": "An org still uses Process Builder for some automation. What should the app builder do?",
    "o": [
     "Build new automation in Process Builder",
     "Delete it without replacing it",
     "Convert it to validation rules",
     "Migrate it to Flow, for example with the Migrate to Flow tool"
    ],
    "a": [
     3
    ],
    "e": "Process Builder and workflow rules are retired in favor of Flow. The Migrate to Flow tool helps convert them.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-065",
    "s": "logic",
    "q": "A business wants an AI agent to handle routine order-status requests from customers and hand off to a human when needed. Which Salesforce capability fits?",
    "o": [
     "A validation rule",
     "A roll-up summary",
     "An Agentforce Service Agent with topics and actions (for example flows that look up orders)",
     "A report subscription"
    ],
    "a": [
     2
    ],
    "e": "Agentforce agents use topics and actions, such as flows or Apex, to automate conversations and can escalate to humans.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-066",
    "s": "logic",
    "q": "An Agentforce agent needs to look up an order's status from Salesforce data. How can an app builder give the agent this ability without code?",
    "o": [
     "Create an autolaunched flow that returns the status and add it as an agent action",
     "Create a bucket field",
     "Use field history tracking",
     "Add the Order object to a page layout"
    ],
    "a": [
     0
    ],
    "e": "Autolaunched flows can be used as agent actions, giving agents declarative abilities.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-067",
    "s": "logic",
    "q": "Which TWO statements about prompt templates in Prompt Builder are true?",
    "o": [
     "They are only available to developers writing Apex",
     "They can be called from flows and agents",
     "They replace validation rules",
     "They can be grounded with record fields and related data"
    ],
    "a": [
     1,
     3
    ],
    "e": "Prompt templates merge Salesforce data into prompts and can be used in record pages, flows and Agentforce.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-068",
    "s": "logic",
    "q": "A formula field needs to show the number of days between today and a Due Date. Which expression fits?",
    "o": [
     "NOW()",
     "DATEVALUE(\"Due Date\")",
     "TODAY() + Due_Date__c",
     "Due_Date__c - TODAY()"
    ],
    "a": [
     3
    ],
    "e": "Subtracting two dates returns the number of days between them.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-069",
    "s": "logic",
    "q": "A validation rule must apply to all users except system administrators. How can this be done?",
    "o": [
     "Add a condition that checks $Profile.Name (or a custom permission) and exclude admins",
     "Create a separate rule per user",
     "It isn't possible",
     "Use field-level security"
    ],
    "a": [
     0
    ],
    "e": "Validation rules can reference $Profile, $Permission or $User to bypass certain users. Custom permissions are the more maintainable option.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-070",
    "s": "logic",
    "q": "A roll-up summary isn't possible because the relationship is a lookup that can't become master-detail. Which declarative option can keep a parent total up to date?",
    "o": [
     "A bucket field",
     "A lookup filter",
     "A formula field on the parent",
     "A record-triggered flow on the child that recalculates and updates the parent total"
    ],
    "a": [
     3
    ],
    "e": "When a roll-up summary isn't available, a record-triggered flow can aggregate child records and update the parent.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-071",
    "s": "ui",
    "q": "Users need a button on Account that opens the company's credit-check website with the account name in the URL. What should be created?",
    "o": [
     "A formula field",
     "A JavaScript button in Lightning Experience",
     "A custom button or link using a URL with merge fields",
     "A validation rule"
    ],
    "a": [
     2
    ],
    "e": "URL custom buttons and links can pass record values in the URL. JavaScript buttons aren't supported in Lightning Experience.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-072",
    "s": "ui",
    "q": "Reps want to update a Case's Priority and Status from the record page with one quick form, without opening full edit. What should be added?",
    "o": [
     "A report",
     "An Update a Record quick action with those fields",
     "A new record type",
     "A list view"
    ],
    "a": [
     1
    ],
    "e": "Update a Record quick actions let users edit selected fields quickly.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-073",
    "s": "ui",
    "q": "An action should be available from the global actions menu to create a new Contact from anywhere. What type of action is this?",
    "o": [
     "A list view button",
     "A custom link",
     "A global Create a Record action",
     "An object-specific action on Account"
    ],
    "a": [
     2
    ],
    "e": "Global actions are available from anywhere and aren't tied to a specific object.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-074",
    "s": "ui",
    "q": "An object-specific quick action that creates a Contact from an Account record has an advantage over a global action. What is it?",
    "o": [
     "It can delete records",
     "It automatically relates the new Contact to that Account",
     "It works without a page layout",
     "It bypasses validation rules"
    ],
    "a": [
     1
    ],
    "e": "Object-specific create actions automatically link the new record to the record the action was launched from.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-075",
    "s": "ui",
    "q": "An app builder wants to add a third-party mapping component to the Account record page without writing code. Where can they find one?",
    "o": [
     "Setup Audit Trail",
     "The Data Loader",
     "AppExchange",
     "Schema Builder"
    ],
    "a": [
     2
    ],
    "e": "AppExchange offers Lightning components that can be installed and placed with Lightning App Builder.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-076",
    "s": "ui",
    "q": "The business needs a highly custom interactive UI on a record page that no standard or AppExchange component provides. What is the programmatic option?",
    "o": [
     "A compact layout",
     "A record type",
     "A formula field",
     "A custom Lightning Web Component"
    ],
    "a": [
     3
    ],
    "e": "Lightning Web Components are the modern programmatic way to build custom UI.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-077",
    "s": "ui",
    "q": "On the Case record page, a component showing warranty details should appear only when Type is Hardware. How can this be done declaratively?",
    "o": [
     "Use a page layout section",
     "Create a validation rule",
     "Use a formula field",
     "Set component visibility filters in Lightning App Builder"
    ],
    "a": [
     3
    ],
    "e": "Component visibility rules show or hide components based on record fields, user attributes, device and more.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-078",
    "s": "ui",
    "q": "Which feature lets app builders place individual fields and sections on a Lightning record page, each with its own visibility rules?",
    "o": [
     "Record types",
     "Search layouts",
     "Dynamic Forms",
     "Compact layouts"
    ],
    "a": [
     2
    ],
    "e": "Dynamic Forms break the record detail into individual field and section components in Lightning App Builder.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-079",
    "s": "ui",
    "q": "Which fields appear in the highlights panel at the top of a record and on mobile cards?",
    "o": [
     "Those on the related list",
     "Those in the compact layout",
     "All required fields",
     "Those in the search layout"
    ],
    "a": [
     1
    ],
    "e": "Compact layouts define the key fields in the highlights panel and mobile views.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-080",
    "s": "ui",
    "q": "The support team and sales team should see different Account record pages in their respective apps. How should the pages be activated?",
    "o": [
     "Assign each page as the app default for its app (or by app, record type and profile)",
     "Use the page layout editor",
     "Use one org default for everyone",
     "Add both pages to the utility bar"
    ],
    "a": [
     0
    ],
    "e": "Lightning pages can be assigned per app, and per app, record type and profile combination.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-081",
    "s": "ui",
    "q": "Mobile field workers need to log a site visit with photos from their phone with a single tap. What is the best option?",
    "o": [
     "A report",
     "A desktop-only Visualforce page",
     "A quick action added to the mobile action bar via the page layout",
     "A Kanban list view"
    ],
    "a": [
     2
    ],
    "e": "Quick actions appear in the Salesforce mobile app action bar and are optimized for quick entry.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-082",
    "s": "ui",
    "q": "Where does an app builder control which actions appear on the action bar of a record in Lightning Experience and mobile?",
    "o": [
     "The Salesforce Mobile and Lightning Experience Actions section of the page layout (or the Dynamic Actions settings)",
     "Field-level security",
     "The search layout",
     "The compact layout"
    ],
    "a": [
     0
    ],
    "e": "Record actions are set in the page layout's Mobile & Lightning Actions section, or with Dynamic Actions in Lightning App Builder.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-083",
    "s": "ui",
    "q": "An action should appear on the record page only for users with a specific permission and only when the record is Approved. What should be used?",
    "o": [
     "A permission set group",
     "Dynamic Actions with visibility rules",
     "A page layout only",
     "A validation rule"
    ],
    "a": [
     1
    ],
    "e": "Dynamic Actions let actions appear based on record fields, user permissions and other conditions.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-084",
    "s": "ui",
    "q": "Users want quick access to a call script and recent records while working in any tab of the Service Console. What should be configured?",
    "o": [
     "Compact layouts",
     "The utility bar",
     "Global value sets",
     "Record types"
    ],
    "a": [
     1
    ],
    "e": "The utility bar gives persistent access to tools such as notes, history and flows at the bottom of a Lightning app.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-085",
    "s": "ui",
    "q": "A custom app needs its own set of tabs, branding and navigation for the recruiting team. What should be created?",
    "o": [
     "A report folder",
     "A Lightning app in App Manager",
     "A new profile only",
     "A record type"
    ],
    "a": [
     1
    ],
    "e": "Lightning apps group navigation items, branding and utility bar items for a team.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-086",
    "s": "ui",
    "q": "Which TWO can be launched from a quick action?",
    "o": [
     "A Lightning Web Component",
     "A screen flow",
     "A validation rule",
     "A report type"
    ],
    "a": [
     0,
     1
    ],
    "e": "Quick actions can launch flows and Lightning components, as well as create, update, log a call and send email.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-087",
    "s": "ui",
    "q": "A list view button should let users select several Leads and change their status at once with a screen flow. What should be used?",
    "o": [
     "A record type",
     "A list view action or button that launches the flow with the selected records",
     "A formula field",
     "A compact layout"
    ],
    "a": [
     1
    ],
    "e": "List view buttons and actions can pass selected records to a flow for mass updates.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-088",
    "s": "deploy",
    "q": "A team needs to test new configuration with a complete copy of production data, including all records. Which sandbox fits?",
    "o": [
     "Developer Pro sandbox",
     "Developer sandbox",
     "Full sandbox",
     "Partial Copy sandbox"
    ],
    "a": [
     2
    ],
    "e": "Full sandboxes copy all metadata and all data, making them suited to performance and full user acceptance testing.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-089",
    "s": "deploy",
    "q": "Developers need an isolated environment with metadata but no production data for building features. Which sandbox is the most efficient?",
    "o": [
     "Full sandbox",
     "Production",
     "Partial Copy sandbox",
     "Developer sandbox"
    ],
    "a": [
     3
    ],
    "e": "Developer sandboxes copy metadata only and refresh daily, ideal for individual development.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-090",
    "s": "deploy",
    "q": "QA needs a sample of production data defined by a sandbox template for testing. Which sandbox fits?",
    "o": [
     "Scratch org from a Developer Edition",
     "Developer sandbox",
     "Developer Pro sandbox",
     "Partial Copy sandbox"
    ],
    "a": [
     3
    ],
    "e": "Partial Copy sandboxes include metadata and a sample of data chosen by a template.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-091",
    "s": "deploy",
    "q": "What must be set up before deploying a change set from a sandbox to production?",
    "o": [
     "A managed package",
     "A deployment connection allowing inbound changes in production from that sandbox",
     "A Data Loader job",
     "A new production org"
    ],
    "a": [
     1
    ],
    "e": "Change sets require a deployment connection between related orgs, with inbound changes allowed in the target.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-092",
    "s": "deploy",
    "q": "Which TWO statements about change sets are true?",
    "o": [
     "They can only move metadata between orgs connected to the same production org",
     "They work between any two unrelated orgs",
     "They can't delete components in the target org",
     "They move data records"
    ],
    "a": [
     0,
     2
    ],
    "e": "Change sets move metadata between related orgs. They don't move data and can't delete components.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-093",
    "s": "deploy",
    "q": "A change set deployment fails because a field it references isn't in production. What should the app builder do?",
    "o": [
     "Add the missing dependent component to the outbound change set and upload again",
     "Deploy the field manually after the failure",
     "Create the field with Data Loader",
     "Ignore the error"
    ],
    "a": [
     0
    ],
    "e": "Change sets must include dependent components (or those components must already exist in the target). The View/Add Dependencies option helps find them.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-094",
    "s": "deploy",
    "q": "Before deploying a large change set during business hours, the team wants to check it will succeed without making changes. What should they do?",
    "o": [
     "Deploy it twice",
     "Delete the deployment connection",
     "Validate the inbound change set first",
     "Clone the change set"
    ],
    "a": [
     2
    ],
    "e": "Validating runs the deployment checks, including tests, without committing changes.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-095",
    "s": "deploy",
    "q": "An ISV wants to distribute an app on AppExchange that customers can upgrade and whose code is protected. Which package type fits?",
    "o": [
     "Managed package",
     "Sandbox refresh",
     "Unmanaged package",
     "Change set"
    ],
    "a": [
     0
    ],
    "e": "Managed packages are upgradable, use a namespace and protect intellectual property.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-096",
    "s": "deploy",
    "q": "A consultant wants to share a sample app template that customers can freely edit, with no upgrades needed. Which package type fits?",
    "o": [
     "Managed package",
     "Data export",
     "Unmanaged package",
     "Change set"
    ],
    "a": [
     2
    ],
    "e": "Unmanaged packages deliver editable components and can't be upgraded.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-097",
    "s": "deploy",
    "q": "Which deployment tool lets admins track work items and move changes through a pipeline of environments using a point-and-click interface backed by source control?",
    "o": [
     "DevOps Center",
     "Setup Audit Trail",
     "Schema Builder",
     "Data Loader"
    ],
    "a": [
     0
    ],
    "e": "DevOps Center provides a declarative interface for change tracking and pipeline deployments with source control.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-098",
    "s": "deploy",
    "q": "A large release includes many new objects, flows, Apex classes and profile changes. The team uses source control. Which approach fits?",
    "o": [
     "Deploy with the Salesforce CLI or DevOps Center from source control",
     "Recreate everything manually in production",
     "Use the Data Import Wizard",
     "Use only manual configuration"
    ],
    "a": [
     0
    ],
    "e": "For larger, repeatable releases, source-driven deployments with Salesforce CLI or DevOps Center are recommended.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-099",
    "s": "deploy",
    "q": "Why should changes be tested in a sandbox before production?",
    "o": [
     "To avoid writing documentation",
     "To find problems without affecting real users and data",
     "Because production doesn't support flows",
     "Because sandboxes have more features"
    ],
    "a": [
     1
    ],
    "e": "Sandboxes isolate changes so they can be tested before reaching users.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-app-builder-100",
    "s": "deploy",
    "q": "When a change set includes a profile, what is deployed for that profile?",
    "o": [
     "Nothing; profiles can't be included",
     "The entire profile, including all users",
     "The users assigned to the profile",
     "Only the permissions related to the other components in the change set"
    ],
    "a": [
     3
    ],
    "e": "Profile settings in a change set only cover permissions for the components included in that change set.",
    "src": "CertStack practice set"
   }
  ]
 },
 {
  "id": "platform-developer",
  "vendor": "Salesforce",
  "name": "Platform Developer",
  "full": "Salesforce Certified Platform Developer",
  "examQuestions": 60,
  "examMinutes": 105,
  "passPct": 68,
  "outline": "current exam guide",
  "sections": [
   {
    "id": "fund",
    "name": "Developer Fundamentals",
    "weight": 27
   },
   {
    "id": "logic",
    "name": "Process Automation and Logic",
    "weight": 28
   },
   {
    "id": "ui",
    "name": "User Interface",
    "weight": 25
   },
   {
    "id": "test",
    "name": "Testing, Debugging, and Deployment",
    "weight": 20
   }
  ],
  "questions": [
   {
    "id": "platform-developer-001",
    "s": "fund",
    "q": "Why does Salesforce enforce governor limits on Apex code?",
    "o": [
     "Because the platform is multitenant, so no single org's code can monopolize shared resources",
     "Because Apex is interpreted in the browser",
     "To make code run faster on a developer's laptop",
     "To force developers to use Visualforce"
    ],
    "a": [
     0
    ],
    "e": "Salesforce runs many orgs on shared infrastructure. Governor limits keep any one transaction from using too many shared resources.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-002",
    "s": "fund",
    "q": "What is the maximum number of SOQL queries allowed in a single synchronous Apex transaction?",
    "o": [
     "200",
     "150",
     "100",
     "20"
    ],
    "a": [
     2
    ],
    "e": "Synchronous transactions allow 100 SOQL queries (200 for asynchronous). DML statements are limited to 150.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-003",
    "s": "fund",
    "q": "A developer needs each Account with all of its Contacts in one query. Which SOQL is correct?",
    "o": [
     "SELECT Name, Contacts.LastName FROM Account",
     "SELECT Name FROM Account JOIN Contact",
     "SELECT Name, Contact.LastName FROM Account",
     "SELECT Name, (SELECT LastName FROM Contacts) FROM Account"
    ],
    "a": [
     3
    ],
    "e": "Parent-to-child queries use a subquery with the child relationship name (Contacts).",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-004",
    "s": "fund",
    "q": "How does a SOQL query on Contact retrieve the parent Account's Industry?",
    "o": [
     "SELECT LastName FROM Contact WHERE Industry != null",
     "SELECT LastName, (SELECT Industry FROM Account) FROM Contact",
     "SELECT LastName, Account.Industry FROM Contact",
     "SELECT LastName, Accounts.Industry FROM Contact"
    ],
    "a": [
     2
    ],
    "e": "Child-to-parent queries use dot notation through the relationship name, such as Account.Industry. For custom relationships use the __r suffix.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-005",
    "s": "fund",
    "q": "A search box must find a term across Accounts, Contacts and Leads in one call. Which should be used?",
    "o": [
     "Schema.describe",
     "A DML statement",
     "SOSL",
     "SOQL"
    ],
    "a": [
     2
    ],
    "e": "SOSL searches text across multiple objects at once. SOQL queries one object (plus its relationships) at a time.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-006",
    "s": "fund",
    "q": "A class must respect the running user's record sharing. Which declaration enforces this?",
    "o": [
     "public without sharing class",
     "public virtual class",
     "global class",
     "public with sharing class"
    ],
    "a": [
     3
    ],
    "e": "The 'with sharing' keyword enforces the current user's sharing rules. 'inherited sharing' takes the sharing mode of the caller.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-007",
    "s": "fund",
    "q": "A utility class is called from both 'with sharing' and 'without sharing' classes and should follow whatever sharing mode called it. Which keyword fits?",
    "o": [
     "static",
     "with sharing",
     "inherited sharing",
     "without sharing"
    ],
    "a": [
     2
    ],
    "e": "Classes declared with 'inherited sharing' run in the sharing mode of the calling class.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-008",
    "s": "fund",
    "q": "Which TWO approaches help enforce field-level security and object permissions in Apex queries?",
    "o": [
     "Running SOQL with WITH USER_MODE",
     "Using Security.stripInaccessible on the results",
     "Adding 'without sharing' to the class",
     "Using a static variable"
    ],
    "a": [
     0,
     1
    ],
    "e": "User-mode database operations enforce the user's CRUD and FLS, and Security.stripInaccessible removes fields the user can't access. Sharing keywords only affect record access.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-009",
    "s": "fund",
    "q": "A developer builds a dynamic SOQL string from user input. How should SOQL injection be prevented?",
    "o": [
     "Wrap the query in a try/catch block",
     "Use bind variables, or escape input with String.escapeSingleQuotes",
     "Convert the input to upper case",
     "Run the query without sharing"
    ],
    "a": [
     1
    ],
    "e": "Bind variables (or escaping single quotes) stop user input from changing the structure of the query.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-010",
    "s": "fund",
    "q": "Configuration values must be deployable with metadata and readable in Apex without counting against SOQL limits. What should be used?",
    "o": [
     "Static resources only",
     "Custom objects",
     "Custom metadata types",
     "Hard-coded constants"
    ],
    "a": [
     2
    ],
    "e": "Custom metadata types are deployable, packageable metadata. Reading them with getAll() or getInstance() doesn't count against SOQL limits.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-011",
    "s": "fund",
    "q": "Values must differ per user or profile, such as a discount limit, and be read quickly in Apex. Which feature fits?",
    "o": [
     "Hierarchy custom settings",
     "List custom settings",
     "Static resources",
     "A custom object"
    ],
    "a": [
     0
    ],
    "e": "Hierarchy custom settings can return values based on the user, their profile, or the org default.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-012",
    "s": "fund",
    "q": "Which collection type automatically prevents duplicate values?",
    "o": [
     "Array",
     "Map values",
     "Set",
     "List"
    ],
    "a": [
     2
    ],
    "e": "Sets hold unique elements. Lists allow duplicates and keep order.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-013",
    "s": "fund",
    "q": "A developer has a list of Contacts and needs to look up each one quickly by Id. Which collection is best?",
    "o": [
     "Set<String>",
     "List<Contact>",
     "Map<Id, Contact>",
     "String[]"
    ],
    "a": [
     2
    ],
    "e": "A Map keyed by Id gives fast lookups. You can build one directly from a list: new Map<Id, Contact>(contactList).",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-014",
    "s": "fund",
    "q": "A batch insert of 200 records should save the valid ones even if some fail validation. How should the DML be written?",
    "o": [
     "Database.insert(records, false) and check the SaveResult list",
     "Use upsert without an external Id",
     "Use a for loop with insert inside it",
     "insert records;"
    ],
    "a": [
     0
    ],
    "e": "Database methods with allOrNone = false allow partial success. The returned results show which records failed.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-015",
    "s": "fund",
    "q": "What happens when a DML statement such as 'update accounts;' fails for one record?",
    "o": [
     "Only the failed record is skipped",
     "A DmlException is thrown and no records in that statement are saved",
     "The failed record is retried later",
     "All other records are saved"
    ],
    "a": [
     1
    ],
    "e": "DML statements are all-or-nothing and throw an exception on failure. Database methods can allow partial success.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-016",
    "s": "fund",
    "q": "A developer needs the picklist values of the Account Industry field in Apex. What should be used?",
    "o": [
     "A SOQL query on PicklistValue",
     "A hard-coded list",
     "Schema describe, such as Account.Industry.getDescribe().getPicklistValues()",
     "SOSL"
    ],
    "a": [
     2
    ],
    "e": "Schema describe methods return metadata like picklist values, field types and labels.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-017",
    "s": "fund",
    "q": "Which statement about static variables in Apex is true?",
    "o": [
     "They persist across all users forever",
     "They're stored in the database",
     "They reset after each line of code",
     "Their values persist for the duration of a single transaction"
    ],
    "a": [
     3
    ],
    "e": "Static variables last for the transaction. That makes them useful for things like preventing trigger recursion.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-018",
    "s": "fund",
    "q": "Which is the correct way to declare a custom exception class?",
    "o": [
     "public exception OrderException {}",
     "public class OrderException implements Exception {}",
     "throw class OrderException;",
     "public class OrderException extends Exception {}"
    ],
    "a": [
     3
    ],
    "e": "Custom exceptions extend the built-in Exception class, and their names must end with 'Exception'.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-019",
    "s": "fund",
    "q": "A loop calls a SOQL query once per record for 200 records. What will happen?",
    "o": [
     "It will run normally",
     "It will exceed the SOQL query limit",
     "It will be automatically bulkified",
     "It will run asynchronously"
    ],
    "a": [
     1
    ],
    "e": "Queries inside loops quickly exceed the 100-query limit. Query once outside the loop, then use collections.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-020",
    "s": "fund",
    "q": "What is the maximum number of records a single SOQL query can return in a transaction (total rows retrieved)?",
    "o": [
     "10,000",
     "Unlimited",
     "50,000",
     "2,000"
    ],
    "a": [
     2
    ],
    "e": "The total number of records retrieved by SOQL queries in a transaction is 50,000. DML can process 10,000 rows.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-021",
    "s": "fund",
    "q": "Which TWO data types can hold a Salesforce record of any object type?",
    "o": [
     "String",
     "A specific type such as Account (only for Accounts)",
     "sObject",
     "Object (generic)"
    ],
    "a": [
     2,
     3
    ],
    "e": "The generic sObject type holds any record. Object is the base type for everything. Specific types like Account only hold that object.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-022",
    "s": "fund",
    "q": "Where should a developer write and run a quick one-off Apex snippet to test something?",
    "o": [
     "A trigger in production",
     "Execute Anonymous (Developer Console or Salesforce CLI)",
     "A validation rule",
     "A report"
    ],
    "a": [
     1
    ],
    "e": "Execute Anonymous runs Apex immediately without saving it as a class.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-023",
    "s": "fund",
    "q": "Which access modifier lets a method be used by any Apex code in the org, but not outside a managed package's namespace?",
    "o": [
     "private",
     "public",
     "global",
     "protected"
    ],
    "a": [
     1
    ],
    "e": "public is visible within the application/namespace. global is visible to all Apex everywhere, including other namespaces.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-024",
    "s": "fund",
    "q": "A class needs to be extended by other classes and allow a method to be overridden. Which keywords are required?",
    "o": [
     "with sharing",
     "virtual on the class and method (or abstract), and override in the subclass",
     "static and final",
     "global and webservice"
    ],
    "a": [
     1
    ],
    "e": "A class or method must be virtual or abstract to be extended or overridden. The subclass uses the override keyword.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-025",
    "s": "fund",
    "q": "A developer wants to deploy and reuse a list of country codes in code and formulas, managed by admins without code changes. Which option is best?",
    "o": [
     "Custom metadata type records",
     "A hard-coded Apex Map",
     "A text field on User",
     "A static resource image"
    ],
    "a": [
     0
    ],
    "e": "Custom metadata types let admins manage configuration that code can read, and they deploy with metadata.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-026",
    "s": "fund",
    "q": "Which SOQL clause filters records based on a related child condition, such as Accounts that have open Cases?",
    "o": [
     "LIMIT 1",
     "GROUP BY AccountId",
     "A semi-join: WHERE Id IN (SELECT AccountId FROM Case WHERE IsClosed = false)",
     "ORDER BY Cases"
    ],
    "a": [
     2
    ],
    "e": "Semi-joins filter parent records using a subquery on a related object in the WHERE clause.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-027",
    "s": "fund",
    "q": "When should a developer choose declarative tools over Apex?",
    "o": [
     "Only in sandboxes",
     "When Flow or configuration can meet the requirement in a maintainable way",
     "Never; code is always better",
     "Only for reports"
    ],
    "a": [
     1
    ],
    "e": "Salesforce recommends declarative tools first, and code when the requirement is too complex for them.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-028",
    "s": "logic",
    "q": "A trigger must set a field on the records being saved without an extra DML statement. Which trigger event fits?",
    "o": [
     "after insert",
     "before insert / before update",
     "after update",
     "after delete"
    ],
    "a": [
     1
    ],
    "e": "In before triggers you can change Trigger.new records directly, and the changes are saved without DML.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-029",
    "s": "logic",
    "q": "A trigger must create related Task records for newly inserted Opportunities, which need the Opportunity Ids. Which event fits?",
    "o": [
     "after insert",
     "before insert",
     "after undelete only",
     "before delete"
    ],
    "a": [
     0
    ],
    "e": "Record Ids are available in after insert triggers, which suit creating related records.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-030",
    "s": "logic",
    "q": "Which context variable gives the previous field values in an update trigger, keyed by record Id?",
    "o": [
     "Trigger.new",
     "Trigger.isExecuting",
     "Trigger.oldMap",
     "Trigger.size"
    ],
    "a": [
     2
    ],
    "e": "Trigger.oldMap is a Map of Id to the old version of each record. Trigger.new holds the new versions.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-031",
    "s": "logic",
    "q": "How should a trigger stop a record from saving and show a message to the user on a specific field?",
    "o": [
     "Call addError() on the field or record in a before trigger",
     "Delete the record in an after trigger",
     "Throw a NullPointerException",
     "Use System.debug"
    ],
    "a": [
     0
    ],
    "e": "record.addError() (or record.Field__c.addError()) blocks the save and shows the message.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-032",
    "s": "logic",
    "q": "What does 'bulkifying' a trigger mean?",
    "o": [
     "Putting all logic in a future method",
     "Using SOSL instead of SOQL",
     "Writing it to handle many records at once, using collections and no queries or DML inside loops",
     "Running it only for one record"
    ],
    "a": [
     2
    ],
    "e": "Triggers can receive up to 200 records per batch. Bulkified code processes all of them efficiently.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-033",
    "s": "logic",
    "q": "A trigger updates Account, which fires another trigger that updates the same Opportunities again, causing recursion. What is a common fix?",
    "o": [
     "Add a SOQL query inside the loop",
     "Increase the governor limit",
     "Use without sharing",
     "Use a static Boolean or Set of processed Ids to skip records already handled in the transaction"
    ],
    "a": [
     3
    ],
    "e": "Static variables persist for the transaction and can track what has already been processed.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-034",
    "s": "logic",
    "q": "What is the recommended structure for triggers on an object?",
    "o": [
     "One trigger per object that delegates logic to a handler class",
     "One trigger per field",
     "Many triggers per event with logic inside them",
     "Logic inside anonymous Apex"
    ],
    "a": [
     0
    ],
    "e": "One trigger per object, with a handler class, gives a predictable order and testable, reusable logic.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-035",
    "s": "logic",
    "q": "In the save order of execution, which runs first?",
    "o": [
     "Assignment rules, then before triggers",
     "Before-save record-triggered flows, then before triggers",
     "Custom validation rules, then before triggers",
     "After triggers, then before triggers"
    ],
    "a": [
     1
    ],
    "e": "Before-save flows run before Apex before triggers. Custom validation rules run after before triggers.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-036",
    "s": "logic",
    "q": "A before trigger sets a required field. Will a custom validation rule see the value set by the trigger?",
    "o": [
     "Only if the trigger is after insert",
     "No, validation rules run first",
     "Only in asynchronous mode",
     "Yes, because custom validation rules run after before triggers"
    ],
    "a": [
     3
    ],
    "e": "Before triggers run before custom validation rules, so the rules evaluate the updated values.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-037",
    "s": "logic",
    "q": "A method must make a callout to an external system after a record is saved by a trigger. Which approach is required?",
    "o": [
     "Use a validation rule",
     "Use SOSL",
     "Call it asynchronously, for example an @future(callout=true) method or a Queueable that allows callouts",
     "Make the callout directly in the trigger"
    ],
    "a": [
     2
    ],
    "e": "Callouts can't be made synchronously from triggers. Asynchronous Apex with callouts enabled is needed.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-038",
    "s": "logic",
    "q": "Which parameter types can a @future method accept?",
    "o": [
     "Any sObject",
     "Apex class instances",
     "Primitive types and collections of primitives (not sObjects)",
     "Only a single Account"
    ],
    "a": [
     2
    ],
    "e": "Future methods only accept primitives, arrays or collections of primitives. Pass record Ids and query inside the method.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-039",
    "s": "logic",
    "q": "A process needs to pass sObjects to asynchronous code, get a job Id to monitor, and start a second job when the first finishes. What fits best?",
    "o": [
     "Batch Apex is the only option",
     "A validation rule",
     "Queueable Apex with job chaining",
     "@future methods"
    ],
    "a": [
     2
    ],
    "e": "Queueable Apex supports non-primitive parameters, returns a job Id and can chain another job.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-040",
    "s": "logic",
    "q": "Millions of records must be processed in chunks with their own governor limits. Which approach fits?",
    "o": [
     "A @future method",
     "A single SOQL for loop in a trigger",
     "Batch Apex implementing Database.Batchable",
     "An Execute Anonymous script"
    ],
    "a": [
     2
    ],
    "e": "Batch Apex splits large data sets into batches (default 200 records), each with fresh limits.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-041",
    "s": "logic",
    "q": "Which TWO methods must a class implementing Database.Batchable define, along with finish?",
    "o": [
     "start",
     "run",
     "execute",
     "schedule"
    ],
    "a": [
     0,
     2
    ],
    "e": "Batch classes define start (get the scope), execute (process each batch) and finish (run once at the end).",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-042",
    "s": "logic",
    "q": "A batch job must run every night at 2 AM. What is needed?",
    "o": [
     "A class implementing Schedulable that starts the batch, scheduled with System.schedule or in Setup",
     "A trigger",
     "A validation rule",
     "A @future method"
    ],
    "a": [
     0
    ],
    "e": "Schedulable classes run on a schedule and can call Database.executeBatch.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-043",
    "s": "logic",
    "q": "An admin wants to call an Apex method from a Flow. What must the method have?",
    "o": [
     "The @future annotation",
     "webservice keyword",
     "The @AuraEnabled(cacheable=true) annotation only",
     "The @InvocableMethod annotation"
    ],
    "a": [
     3
    ],
    "e": "@InvocableMethod makes a static method available as an Apex action in Flow. It takes and returns lists.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-044",
    "s": "logic",
    "q": "A system must react in near real time when an Order status changes, with decoupled subscribers such as flows and external systems. Which feature fits?",
    "o": [
     "A custom setting",
     "Static resources",
     "Platform events",
     "A validation rule"
    ],
    "a": [
     2
    ],
    "e": "Platform events publish messages that triggers, flows and external systems can subscribe to.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-045",
    "s": "logic",
    "q": "How does Apex publish a platform event message?",
    "o": [
     "insert eventRecord into a custom object",
     "Messaging.sendEmail(eventRecord)",
     "EventBus.publish(eventRecord)",
     "System.enqueueJob(eventRecord)"
    ],
    "a": [
     2
    ],
    "e": "EventBus.publish publishes platform event messages.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-046",
    "s": "logic",
    "q": "A requirement can be met with a record-triggered flow, but it needs complex calculations over thousands of related records with strict performance needs. What is the best choice?",
    "o": [
     "A report",
     "A screen flow",
     "A validation rule",
     "Apex, since the logic is complex and performance-critical"
    ],
    "a": [
     3
    ],
    "e": "Declarative tools come first, but complex, high-volume logic is often better in Apex.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-047",
    "s": "logic",
    "q": "Which exception is thrown when code tries to use a method on a null object reference?",
    "o": [
     "LimitException",
     "DmlException",
     "QueryException",
     "NullPointerException"
    ],
    "a": [
     3
    ],
    "e": "Calling a method or accessing a field on a null reference throws a NullPointerException.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-048",
    "s": "logic",
    "q": "A query 'Account a = [SELECT Id FROM Account WHERE Name = :n];' returns no rows. What happens?",
    "o": [
     "A QueryException is thrown (List has no rows for assignment to SObject)",
     "a is set to null",
     "The code waits for a record",
     "An empty Account is created"
    ],
    "a": [
     0
    ],
    "e": "Assigning a query to a single sObject throws a QueryException if there are zero (or more than one) rows. Assign to a list to avoid this.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-049",
    "s": "logic",
    "q": "Can a LimitException be caught with try/catch?",
    "o": [
     "Only in triggers",
     "No, governor limit exceptions can't be caught",
     "Yes, always",
     "Only in tests"
    ],
    "a": [
     1
    ],
    "e": "Limit exceptions end the transaction and can't be handled. Write code that stays within limits; use the Limits class to check usage.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-050",
    "s": "logic",
    "q": "Which method checks how many SOQL queries have been used so far in the transaction?",
    "o": [
     "Limits.getQueries()",
     "Database.countQueries()",
     "Trigger.size",
     "System.getQueries()"
    ],
    "a": [
     0
    ],
    "e": "The Limits class reports usage, for example Limits.getQueries() and Limits.getLimitQueries().",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-051",
    "s": "logic",
    "q": "A trigger needs to run logic only when the Status field actually changes on update. How should it check?",
    "o": [
     "Query the record again",
     "Compare Trigger.newMap.get(id).Status__c with Trigger.oldMap.get(id).Status__c",
     "Use ISCHANGED in Apex",
     "Check Trigger.isInsert"
    ],
    "a": [
     1
    ],
    "e": "Compare old and new values from the trigger context. ISCHANGED is a formula function, not Apex.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-052",
    "s": "logic",
    "q": "Which TWO trigger context variables are available in an after delete trigger?",
    "o": [
     "Trigger.oldMap",
     "Trigger.old",
     "Trigger.new",
     "Trigger.newMap"
    ],
    "a": [
     0,
     1
    ],
    "e": "In delete triggers only the old versions exist. Trigger.new and newMap aren't available.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-053",
    "s": "logic",
    "q": "An Apex method used by a flow should process all flow interviews in one call. Why does @InvocableMethod take a List parameter?",
    "o": [
     "So the action is bulkified when many records trigger the flow at once",
     "To bypass sharing",
     "Because single values aren't allowed in Apex",
     "To make it asynchronous"
    ],
    "a": [
     0
    ],
    "e": "Flows batch interviews together. Taking a list lets the method handle them in one call.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-054",
    "s": "logic",
    "q": "A developer needs to roll back changes if a later step in the same transaction fails. What can be used?",
    "o": [
     "A future method",
     "System.debug",
     "Database.setSavepoint() and Database.rollback()",
     "Trigger.isBefore"
    ],
    "a": [
     2
    ],
    "e": "Savepoints let you roll back DML performed after the savepoint.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-055",
    "s": "logic",
    "q": "When should a developer prefer a Flow over an Apex trigger for a simple field update on the same record?",
    "o": [
     "Only in sandboxes",
     "When the update is simple; a before-save flow is efficient and easier to maintain",
     "Never",
     "Only when there are more than 10,000 records"
    ],
    "a": [
     1
    ],
    "e": "Before-save flows handle simple same-record updates efficiently without code.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-056",
    "s": "ui",
    "q": "In a Lightning Web Component, how is a public property that a parent can set declared?",
    "o": [
     "@wire recordId;",
     "public recordId;",
     "@track recordId;",
     "@api recordId;"
    ],
    "a": [
     3
    ],
    "e": "The @api decorator exposes a public property or method to the parent component.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-057",
    "s": "ui",
    "q": "Which statement about reactivity in Lightning Web Components is true?",
    "o": [
     "All fields are reactive; @track is only needed to watch changes inside objects or arrays",
     "Fields are never reactive without @track",
     "Reactivity requires Aura",
     "Only @api fields re-render the template"
    ],
    "a": [
     0
    ],
    "e": "Fields are reactive by default. @track makes the component react to changes to properties inside objects or array elements.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-058",
    "s": "ui",
    "q": "A component must read data from an Apex method using @wire. What must the Apex method have?",
    "o": [
     "webservice",
     "@future",
     "@InvocableMethod",
     "@AuraEnabled(cacheable=true)"
    ],
    "a": [
     3
    ],
    "e": "Methods used with @wire must be annotated @AuraEnabled(cacheable=true). Cacheable methods can't perform DML.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-059",
    "s": "ui",
    "q": "A component must save data when a button is clicked by calling an Apex method that performs DML. How should it call the method?",
    "o": [
     "Using @track",
     "With a cacheable=true method",
     "With @wire",
     "Imperatively, calling the imported function and handling the promise"
    ],
    "a": [
     3
    ],
    "e": "Methods that change data are called imperatively. Wired methods must be cacheable and can't perform DML.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-060",
    "s": "ui",
    "q": "A component needs to show and edit a few fields of the current record, with no Apex. Which base component is quickest?",
    "o": [
     "lightning-record-form (or lightning-record-edit-form)",
     "lightning-map",
     "lightning-datatable with Apex",
     "A Visualforce page"
    ],
    "a": [
     0
    ],
    "e": "Record form base components use Lightning Data Service to view and edit records without Apex, respecting the user's access.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-061",
    "s": "ui",
    "q": "Which benefit does Lightning Data Service give components?",
    "o": [
     "Shared caching of record data and automatic respect for sharing and FLS, without Apex",
     "Direct database access",
     "Unlimited SOQL queries",
     "Running code without sharing"
    ],
    "a": [
     0
    ],
    "e": "LDS caches records across components and enforces the user's access.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-062",
    "s": "ui",
    "q": "A child component must tell its parent that a value was selected. What should it do?",
    "o": [
     "Set a property directly on the parent",
     "Call Apex",
     "Dispatch a CustomEvent that the parent listens for",
     "Use @wire"
    ],
    "a": [
     2
    ],
    "e": "Child-to-parent communication uses events: this.dispatchEvent(new CustomEvent('select', { detail: value })).",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-063",
    "s": "ui",
    "q": "Two components in different parts of a Lightning page (not parent and child) need to communicate. What should be used?",
    "o": [
     "@api properties",
     "Lightning Message Service with a message channel",
     "CustomEvent bubbling between unrelated trees",
     "A static resource"
    ],
    "a": [
     1
    ],
    "e": "Lightning Message Service lets components communicate across the DOM, including with Aura and Visualforce.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-064",
    "s": "ui",
    "q": "Which lifecycle hook runs when a component is inserted into the DOM and is commonly used to load initial data?",
    "o": [
     "disconnectedCallback()",
     "renderedCallback()",
     "constructor() only",
     "connectedCallback()"
    ],
    "a": [
     3
    ],
    "e": "connectedCallback runs when the component is inserted into the DOM.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-065",
    "s": "ui",
    "q": "A component should be available in Lightning App Builder on record pages. Where is this configured?",
    "o": [
     "In the HTML template",
     "In the component's .js-meta.xml file with isExposed true and the lightning__RecordPage target",
     "In the CSS file",
     "In a permission set"
    ],
    "a": [
     1
    ],
    "e": "The configuration file sets isExposed and targets such as lightning__RecordPage, lightning__AppPage and lightning__HomePage.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-066",
    "s": "ui",
    "q": "A component must navigate the user to a record page after saving. What should be used?",
    "o": [
     "NavigationMixin with a standard__recordPage page reference",
     "window.location with a hard-coded URL",
     "@wire(getRecord)",
     "A Visualforce redirect"
    ],
    "a": [
     0
    ],
    "e": "NavigationMixin.Navigate with a page reference navigates within Lightning Experience and mobile.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-067",
    "s": "ui",
    "q": "Which TWO statements about @wire with getRecord are true?",
    "o": [
     "It can use a reactive parameter such as '$recordId'",
     "It requires an Apex class",
     "It can perform DML",
     "It uses Lightning Data Service"
    ],
    "a": [
     0,
     3
    ],
    "e": "getRecord from lightning/uiRecordApi uses LDS. Prefixing a property with $ makes the parameter reactive.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-068",
    "s": "ui",
    "q": "How should a Lightning Web Component show a success message after saving?",
    "o": [
     "Use console.log",
     "Write to a static resource",
     "Dispatch a ShowToastEvent from lightning/platformShowToastEvent",
     "Use alert()"
    ],
    "a": [
     2
    ],
    "e": "ShowToastEvent displays standard toast notifications in Lightning Experience.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-069",
    "s": "ui",
    "q": "How can a Lightning Web Component match Salesforce's look and feel with little custom CSS?",
    "o": [
     "Use base Lightning components and Salesforce Lightning Design System (SLDS) classes",
     "Copy Salesforce's internal CSS files",
     "Use inline styles only",
     "Use Visualforce tags"
    ],
    "a": [
     0
    ],
    "e": "Base components and SLDS give the standard Salesforce look.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-070",
    "s": "ui",
    "q": "A Visualforce page needs to display and save a single Account using standard behavior, plus one custom method. What should be used?",
    "o": [
     "A Lightning Message Channel",
     "A custom controller only",
     "No controller",
     "standardController=\"Account\" with an extension class"
    ],
    "a": [
     3
    ],
    "e": "A standard controller gives built-in actions like save. An extension adds custom logic.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-071",
    "s": "ui",
    "q": "A Visualforce page shows text entered by users. How is cross-site scripting (XSS) mainly prevented?",
    "o": [
     "Use without sharing",
     "Visualforce escapes output by default; avoid escape=\"false\" with user data",
     "Use @future",
     "Add more SOQL queries"
    ],
    "a": [
     1
    ],
    "e": "Merge fields are HTML-encoded by default. Turning escaping off with user-supplied data creates XSS risks.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-072",
    "s": "ui",
    "q": "Which TWO are valid ways to call Apex from a Lightning Web Component?",
    "o": [
     "Call an @AuraEnabled method imperatively",
     "Use an @InvocableMethod directly in HTML",
     "Wire an @AuraEnabled(cacheable=true) method",
     "Call a trigger directly"
    ],
    "a": [
     0,
     2
    ],
    "e": "LWCs call Apex via @wire for cacheable reads or imperatively for any @AuraEnabled method.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-073",
    "s": "ui",
    "q": "An Apex method returns data to a Lightning component. The data has changed and the wired result must be refreshed. What should be used?",
    "o": [
     "Call the method with @future",
     "Clear the browser cache",
     "refreshApex() on the wired result",
     "window.reload()"
    ],
    "a": [
     2
    ],
    "e": "refreshApex refreshes the cache for a wired Apex result.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-074",
    "s": "ui",
    "q": "Where can a developer find ready-made components such as tables, inputs and buttons for Lightning Web Components?",
    "o": [
     "The Data Loader",
     "Visualforce standard tags",
     "The base Lightning components (lightning-* namespace)",
     "AppExchange only"
    ],
    "a": [
     2
    ],
    "e": "Base Lightning components, such as lightning-datatable, lightning-input and lightning-button, are provided by Salesforce.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-075",
    "s": "ui",
    "q": "A component's CSS styles must not affect other components on the page. Why does this happen automatically in LWC?",
    "o": [
     "SLDS turns off all CSS",
     "Because of with sharing",
     "Styles are only applied in Visualforce",
     "Shadow DOM encapsulates the component's styles"
    ],
    "a": [
     3
    ],
    "e": "LWC uses shadow DOM, so a component's CSS is scoped to that component.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-076",
    "s": "ui",
    "q": "An Apex method used by a Lightning component throws an error that should be shown nicely to users. What should the Apex method throw?",
    "o": [
     "An AuraHandledException with a user-friendly message",
     "A NullPointerException on purpose",
     "Nothing; errors can't reach the UI",
     "A LimitException"
    ],
    "a": [
     0
    ],
    "e": "AuraHandledException sends a readable error message to the Lightning component.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-077",
    "s": "ui",
    "q": "A component needs a static image and a third-party JavaScript library. Where should these be stored?",
    "o": [
     "In a text field",
     "Static resources, loaded with lightning/platformResourceLoader for scripts",
     "In a custom object",
     "In a validation rule"
    ],
    "a": [
     1
    ],
    "e": "Static resources store files such as images and libraries. platformResourceLoader loads scripts and styles.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-078",
    "s": "ui",
    "q": "Which TWO targets in .js-meta.xml make a component usable in places other than a Lightning page?",
    "o": [
     "lightning__Report",
     "lightning__RecordAction (quick actions)",
     "lightning__Validation",
     "lightning__FlowScreen (screen flows)"
    ],
    "a": [
     1,
     3
    ],
    "e": "Components can be exposed to screen flows and as quick actions, among other targets.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-079",
    "s": "ui",
    "q": "When might a developer still choose Aura over LWC?",
    "o": [
     "For better performance",
     "Rarely; mostly when working with existing Aura components or features not yet supported in LWC",
     "Always, because Aura is newer",
     "Because LWC can't call Apex"
    ],
    "a": [
     1
    ],
    "e": "LWC is the recommended model. Aura is mainly for maintaining existing components or edge cases.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-080",
    "s": "ui",
    "q": "A component displays a list of records and must render each item. Which template directive is used?",
    "o": [
     "lwc:ref",
     "@api",
     "if:true",
     "for:each (or iterator) on a template tag with a key on each item"
    ],
    "a": [
     3
    ],
    "e": "for:each iterates over arrays in templates. Each item needs a unique key.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-081",
    "s": "test",
    "q": "What code coverage is required to deploy Apex to production?",
    "o": [
     "100% for every class",
     "At least 75% overall, and every trigger must have some coverage",
     "No requirement",
     "50% overall"
    ],
    "a": [
     1
    ],
    "e": "Production deployments need at least 75% overall code coverage, all tests passing, and some coverage for each trigger.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-082",
    "s": "test",
    "q": "What does Test.startTest() and Test.stopTest() do in a test method?",
    "o": [
     "Creates test data",
     "Skips the test",
     "Turns off assertions",
     "Gives a fresh set of governor limits for the code between them and runs asynchronous code synchronously at stopTest"
    ],
    "a": [
     3
    ],
    "e": "Code between startTest and stopTest gets its own limits, and queued async jobs run when stopTest is called.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-083",
    "s": "test",
    "q": "By default, can Apex test methods see existing org data, such as real Accounts?",
    "o": [
     "Only for Users",
     "No; tests run isolated from org data unless SeeAllData=true",
     "Yes, always",
     "Only in production"
    ],
    "a": [
     1
    ],
    "e": "Tests don't see org data by default. Create test data within the test (some setup objects like Users are visible).",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-084",
    "s": "test",
    "q": "A test class needs the same Accounts in several test methods. What is the efficient way to create them?",
    "o": [
     "Use SeeAllData=true",
     "Create them in each method by copy-paste",
     "Use a static resource only",
     "A @testSetup method"
    ],
    "a": [
     3
    ],
    "e": "@testSetup methods create data once, and each test method gets its own copy.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-085",
    "s": "test",
    "q": "How can a test verify that code behaves correctly for a specific user's permissions?",
    "o": [
     "Use without sharing",
     "Use Test.setMock",
     "Use System.runAs(user) around the code",
     "Change the org's sharing settings"
    ],
    "a": [
     2
    ],
    "e": "System.runAs runs code as a given user, which helps test sharing and user context.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-086",
    "s": "test",
    "q": "A class makes HTTP callouts. Tests fail because callouts aren't allowed. What should the test do?",
    "o": [
     "Use Test.setMock with a class implementing HttpCalloutMock",
     "Turn off the callout in production",
     "Skip testing the class",
     "Use SeeAllData=true"
    ],
    "a": [
     0
    ],
    "e": "Tests can't make real callouts. A mock returns a fake response.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-087",
    "s": "test",
    "q": "Which TWO make a good unit test?",
    "o": [
     "It tests bulk cases, such as 200 records",
     "It has no assertions so it always passes",
     "It relies on existing production data",
     "It asserts expected results with Assert or System.assert methods"
    ],
    "a": [
     0,
     3
    ],
    "e": "Good tests check results with assertions and cover bulk, positive, negative and user-context scenarios.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-088",
    "s": "test",
    "q": "Which annotation marks a class or method as test code that doesn't count against the org's code size limit?",
    "o": [
     "@InvocableMethod",
     "@isTest",
     "@AuraEnabled",
     "@future"
    ],
    "a": [
     1
    ],
    "e": "Classes and methods marked @isTest are test code and don't count against the Apex code size limit.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-089",
    "s": "test",
    "q": "A developer needs to see variable values and the order code ran in a failing transaction. What should they review?",
    "o": [
     "Setup Audit Trail",
     "The Recycle Bin",
     "Debug logs, with appropriate log levels set by a trace flag",
     "Login History"
    ],
    "a": [
     2
    ],
    "e": "Debug logs record code execution, System.debug output, SOQL and DML, controlled by trace flags and log levels.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-090",
    "s": "test",
    "q": "Where can a developer run tests, view debug logs and execute anonymous Apex in the browser?",
    "o": [
     "Schema Builder",
     "Developer Console",
     "Data Import Wizard",
     "Lightning App Builder"
    ],
    "a": [
     1
    ],
    "e": "The Developer Console offers logs, test runs, query editing and anonymous Apex.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-091",
    "s": "test",
    "q": "A debug log is cut off before the problem appears. What can help?",
    "o": [
     "Lower log levels for categories that aren't needed so the log is smaller",
     "Add more System.debug statements everywhere",
     "Run in production",
     "Increase the governor limit"
    ],
    "a": [
     0
    ],
    "e": "Logs have size limits. Reducing unneeded categories (or levels) keeps the important detail.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-092",
    "s": "test",
    "q": "Which tool is used to deploy metadata from source control to an org from the command line?",
    "o": [
     "Schema Builder",
     "Developer Console only",
     "Salesforce CLI (sf project deploy start)",
     "Data Loader"
    ],
    "a": [
     2
    ],
    "e": "Salesforce CLI deploys and retrieves metadata, runs tests and manages orgs from the command line.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-093",
    "s": "test",
    "q": "Developers want short-lived, configurable orgs created from source for feature development. What should they use?",
    "o": [
     "Trailhead playgrounds only",
     "Production",
     "Scratch orgs",
     "Full sandboxes"
    ],
    "a": [
     2
    ],
    "e": "Scratch orgs are temporary orgs created from a definition file, used in source-driven development.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-094",
    "s": "test",
    "q": "A deployment fails in production because some tests fail. What must be true before the deployment can succeed?",
    "o": [
     "Only half of the tests must pass",
     "All tests that run must pass and coverage requirements must be met",
     "Coverage doesn't matter",
     "Tests are skipped in production"
    ],
    "a": [
     1
    ],
    "e": "Production deployments that run tests require them to pass and the coverage threshold to be met.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-095",
    "s": "test",
    "q": "Which TWO test levels can be chosen when deploying to production?",
    "o": [
     "Run local tests",
     "Run no tests at all for Apex changes",
     "Run only failing tests",
     "Run specified tests"
    ],
    "a": [
     0,
     3
    ],
    "e": "Deployments can run specified tests, local tests or all tests. Deploying Apex to production requires running tests.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-096",
    "s": "test",
    "q": "A test checks that a trigger blocks invalid data with addError. How should the test confirm this?",
    "o": [
     "Assert that no exception is ever thrown",
     "Wrap the DML in try/catch, catch the DmlException, and assert on the message",
     "Skip the DML",
     "Use SeeAllData=true"
    ],
    "a": [
     1
    ],
    "e": "Negative tests expect the exception and assert that it happened with the expected message.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-097",
    "s": "test",
    "q": "A test calls a Queueable job. How can it make sure the job's results exist before asserting?",
    "o": [
     "Use Thread.sleep",
     "Enqueue it between Test.startTest() and Test.stopTest(), then assert after stopTest",
     "Assert before enqueuing",
     "Use a @future method instead"
    ],
    "a": [
     1
    ],
    "e": "Async jobs enqueued after startTest run when stopTest is called, so results can be asserted afterwards.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-098",
    "s": "test",
    "q": "How can a developer create many test records efficiently and keep tests consistent?",
    "o": [
     "Use SeeAllData=true",
     "Hard-code Ids from production",
     "Use a test data factory class",
     "Create records in anonymous Apex in production"
    ],
    "a": [
     2
    ],
    "e": "A test data factory (@isTest utility class) centralizes test data creation.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-099",
    "s": "test",
    "q": "The Apex Replay Debugger in VS Code helps developers do what?",
    "o": [
     "Deploy to production",
     "Step through a debug log like a live debugging session, with breakpoints and variables",
     "Create scratch orgs",
     "Run reports"
    ],
    "a": [
     1
    ],
    "e": "The Apex Replay Debugger replays a debug log in VS Code with breakpoints and variable inspection.",
    "src": "CertStack practice set"
   },
   {
    "id": "platform-developer-100",
    "s": "test",
    "q": "Which environment is recommended for developers to build and unit-test changes before integration testing?",
    "o": [
     "A Trailhead playground for the whole team",
     "Production",
     "A Full sandbox for every developer",
     "A Developer sandbox or scratch org"
    ],
    "a": [
     3
    ],
    "e": "Developer sandboxes and scratch orgs are lightweight environments for individual development.",
    "src": "CertStack practice set"
   }
  ]
 },
 {
  "id": "ai-associate",
  "vendor": "Salesforce",
  "name": "AI Associate",
  "full": "Salesforce Certified AI Associate",
  "examQuestions": 40,
  "examMinutes": 70,
  "passPct": 65,
  "outline": "current exam guide",
  "sections": [
   {
    "id": "fund",
    "name": "AI Fundamentals",
    "weight": 17
   },
   {
    "id": "crm",
    "name": "AI Capabilities in CRM",
    "weight": 8
   },
   {
    "id": "ethics",
    "name": "Ethical Considerations of AI",
    "weight": 39
   },
   {
    "id": "data",
    "name": "Data for AI",
    "weight": 36
   }
  ],
  "questions": [
   {
    "id": "ai-associate-001",
    "s": "fund",
    "q": "What is the main difference between predictive AI and generative AI?",
    "o": [
     "Predictive AI forecasts outcomes or classifies data; generative AI creates new content such as text or images",
     "Predictive AI only works on images",
     "They are the same thing",
     "Generative AI can't use data"
    ],
    "a": [
     0
    ],
    "e": "Predictive AI estimates outcomes (like the chance a lead converts). Generative AI produces new content (like an email draft).",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-002",
    "s": "fund",
    "q": "A model learns from historical records where each example is labeled with the correct outcome. What type of machine learning is this?",
    "o": [
     "Supervised learning",
     "Rule-based automation",
     "Unsupervised learning",
     "Reinforcement learning"
    ],
    "a": [
     0
    ],
    "e": "Supervised learning trains on labeled examples so it can predict labels for new data.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-003",
    "s": "fund",
    "q": "A company wants to group customers into segments without predefined labels. Which type of learning fits?",
    "o": [
     "A validation rule",
     "Supervised classification",
     "Unsupervised learning, such as clustering",
     "Regression"
    ],
    "a": [
     2
    ],
    "e": "Unsupervised learning finds patterns or groups in unlabeled data.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-004",
    "s": "fund",
    "q": "A model predicts whether an email is 'spam' or 'not spam'. What kind of prediction is this?",
    "o": [
     "Regression",
     "Clustering",
     "Translation",
     "Classification"
    ],
    "a": [
     3
    ],
    "e": "Classification predicts a category. Regression predicts a number.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-005",
    "s": "fund",
    "q": "A model predicts the dollar amount of next month's sales. What kind of prediction is this?",
    "o": [
     "Classification",
     "Image recognition",
     "Clustering",
     "Regression (numeric prediction)"
    ],
    "a": [
     3
    ],
    "e": "Predicting a continuous number, such as revenue, is regression.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-006",
    "s": "fund",
    "q": "What is natural language processing (NLP)?",
    "o": [
     "A way to store data in tables",
     "AI that understands and works with human language in text or speech",
     "A type of database index",
     "A reporting tool"
    ],
    "a": [
     1
    ],
    "e": "NLP lets computers interpret and generate human language, as in chatbots and sentiment analysis.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-007",
    "s": "fund",
    "q": "What is a large language model (LLM)?",
    "o": [
     "A type of report",
     "A model trained on very large amounts of text that predicts and generates language",
     "A spreadsheet of language rules",
     "A database of translations only"
    ],
    "a": [
     1
    ],
    "e": "LLMs learn patterns from huge text datasets and generate text by predicting likely next words (tokens).",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-008",
    "s": "fund",
    "q": "A generative AI tool gives a confident answer that is false. What is this called?",
    "o": [
     "Overfitting",
     "Data masking",
     "Grounding",
     "A hallucination"
    ],
    "a": [
     3
    ],
    "e": "Hallucinations are plausible-sounding but incorrect outputs. Grounding in trusted data helps reduce them.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-009",
    "s": "fund",
    "q": "How does grounding help generative AI in a business setting?",
    "o": [
     "It removes the need for prompts",
     "It hides all data from the model",
     "It adds relevant, trusted company data to the prompt so answers are accurate and specific",
     "It makes the model larger"
    ],
    "a": [
     2
    ],
    "e": "Grounding gives the model real context, such as CRM records or knowledge articles, which improves relevance and accuracy.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-010",
    "s": "fund",
    "q": "What is a prompt?",
    "o": [
     "A database field",
     "A type of dashboard",
     "The instructions and context given to a generative AI model to produce an output",
     "The model's training data"
    ],
    "a": [
     2
    ],
    "e": "A prompt tells the model what to do and gives the context it needs.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-011",
    "s": "fund",
    "q": "Which statement best describes deep learning?",
    "o": [
     "Machine learning that uses multi-layered neural networks to learn complex patterns",
     "Storing data in deep folders",
     "Simple if-then rules written by hand",
     "A type of data backup"
    ],
    "a": [
     0
    ],
    "e": "Deep learning uses layered neural networks and powers things like image recognition and LLMs.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-012",
    "s": "fund",
    "q": "How is AI different from traditional rule-based automation?",
    "o": [
     "Rule-based automation always learns on its own",
     "AI never uses data",
     "There is no difference",
     "AI learns patterns from data, while rule-based automation follows fixed rules written by people"
    ],
    "a": [
     3
    ],
    "e": "Rules do exactly what they're told. AI models learn from examples and can handle new situations.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-013",
    "s": "fund",
    "q": "Which task is an example of computer vision?",
    "o": [
     "Calculating a total in a report",
     "Identifying damaged products from photos",
     "Translating text",
     "Predicting churn from CRM fields"
    ],
    "a": [
     1
    ],
    "e": "Computer vision interprets images and video.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-014",
    "s": "fund",
    "q": "Why is a model tested on data it did not see during training?",
    "o": [
     "To check how well it performs on new, real-world data",
     "To make training faster",
     "Testing isn't needed",
     "To reduce storage costs"
    ],
    "a": [
     0
    ],
    "e": "Holding out test data shows whether the model generalizes rather than just memorizing training data.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-015",
    "s": "fund",
    "q": "A model performs very well on training data but poorly on new data. What is this called?",
    "o": [
     "Underfitting",
     "Grounding",
     "Data masking",
     "Overfitting"
    ],
    "a": [
     3
    ],
    "e": "Overfitting means the model learned the training data too closely, including noise, and doesn't generalize.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-016",
    "s": "fund",
    "q": "Which TWO are common business uses of generative AI?",
    "o": [
     "Drafting personalized sales emails",
     "Replacing all data governance",
     "Summarizing long case histories",
     "Encrypting a database"
    ],
    "a": [
     0,
     2
    ],
    "e": "Generative AI is often used to draft content and summarize information.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-017",
    "s": "fund",
    "q": "What is a 'token' in the context of LLMs?",
    "o": [
     "A Salesforce license",
     "A security password",
     "A type of report",
     "A small unit of text (such as a word or part of a word) the model processes"
    ],
    "a": [
     3
    ],
    "e": "LLMs break text into tokens. Prompts and responses are measured in tokens.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-018",
    "s": "crm",
    "q": "A sales team wants to know which leads are most likely to convert, based on past conversions. Which capability fits?",
    "o": [
     "A validation rule",
     "A dashboard filter",
     "Predictive lead scoring",
     "Web-to-Lead"
    ],
    "a": [
     2
    ],
    "e": "Lead scoring uses historical data to rank leads by their likelihood of converting.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-019",
    "s": "crm",
    "q": "Service agents want new cases to arrive with fields like Priority and Reason suggested automatically. Which AI capability fits?",
    "o": [
     "Data masking",
     "Opportunity scoring",
     "Case classification",
     "Forecasting"
    ],
    "a": [
     2
    ],
    "e": "Case classification predicts case field values from past cases.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-020",
    "s": "crm",
    "q": "A business wants customers to get answers and complete simple tasks 24/7 in chat, with handoff to humans when needed. Which capability fits?",
    "o": [
     "A sharing rule",
     "An AI agent (such as an Agentforce Service Agent)",
     "A report subscription",
     "A roll-up summary"
    ],
    "a": [
     1
    ],
    "e": "AI agents handle routine conversations and actions, escalating to people when needed.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-021",
    "s": "crm",
    "q": "Reps want AI to suggest the best next step for each customer, such as an offer or action, based on rules and predictions. Which capability fits?",
    "o": [
     "Lead assignment rules",
     "Data export",
     "Next best action recommendations",
     "Field history tracking"
    ],
    "a": [
     2
    ],
    "e": "Recommendation features suggest offers or actions tailored to each customer.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-022",
    "s": "crm",
    "q": "A sales manager wants a prediction of which opportunities are most likely to close. Which capability fits?",
    "o": [
     "Email-to-Case",
     "Opportunity scoring",
     "Case classification",
     "Duplicate rules"
    ],
    "a": [
     1
    ],
    "e": "Opportunity scoring ranks open deals by their predicted likelihood to close.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-023",
    "s": "crm",
    "q": "Which TWO are examples of generative AI features in a CRM?",
    "o": [
     "Calculating a roll-up summary",
     "Drafting a reply to a customer email",
     "Summarizing a call or case",
     "Enforcing a validation rule"
    ],
    "a": [
     1,
     2
    ],
    "e": "Generating replies and summaries are typical generative AI features. Roll-ups and validation rules are not AI.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-024",
    "s": "crm",
    "q": "Marketing wants AI to suggest the best time to send an email to each subscriber. What kind of AI is this?",
    "o": [
     "Predictive AI that learns from past engagement",
     "Data masking",
     "A report filter",
     "Rule-based routing"
    ],
    "a": [
     0
    ],
    "e": "Predicting the best send time uses patterns in each person's past engagement.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-025",
    "s": "crm",
    "q": "How do AI features in Salesforce typically benefit users?",
    "o": [
     "They only work outside Salesforce",
     "They remove the need for data",
     "They save time and help people make better decisions within their normal work",
     "They replace all users"
    ],
    "a": [
     2
    ],
    "e": "AI in CRM aims to boost productivity and decision-making in the flow of work.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-026",
    "s": "ethics",
    "q": "A hiring model trained on past hiring decisions favors one group because past decisions did. What is this an example of?",
    "o": [
     "Bias in training data that reflects historical inequities",
     "Good model accuracy",
     "Overfitting to test data",
     "Data masking"
    ],
    "a": [
     0
    ],
    "e": "Models learn from history. If past decisions were biased, the model can repeat that bias.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-027",
    "s": "ethics",
    "q": "A loan model doesn't use race, but uses ZIP code, which correlates strongly with race. What risk does this create?",
    "o": [
     "ZIP code can act as a proxy for a sensitive attribute and lead to unfair outcomes",
     "No risk, since race isn't used",
     "It improves fairness automatically",
     "The model will run slower"
    ],
    "a": [
     0
    ],
    "e": "Fields that correlate with sensitive attributes (proxies) can reintroduce bias even when the sensitive field is removed.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-028",
    "s": "ethics",
    "q": "Users accept every AI recommendation without checking, even when it's clearly wrong. What bias is this?",
    "o": [
     "Survivorship bias",
     "Measurement bias",
     "Automation bias",
     "Sampling bias"
    ],
    "a": [
     2
    ],
    "e": "Automation bias is over-trusting automated systems. Keeping a human reviewing important decisions helps.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-029",
    "s": "ethics",
    "q": "A survey used to train a model only included customers who answered online, missing many who didn't use the internet. What problem is this?",
    "o": [
     "Sampling (selection) bias",
     "Data masking",
     "Overfitting",
     "Hallucination"
    ],
    "a": [
     0
    ],
    "e": "Sampling bias happens when the training data doesn't represent the whole population.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-030",
    "s": "ethics",
    "q": "Which TWO practices help reduce bias in an AI model?",
    "o": [
     "Remove all human review",
     "Train only on the most recent week of data",
     "Regularly test outcomes for different groups",
     "Use training data that represents all relevant groups"
    ],
    "a": [
     2,
     3
    ],
    "e": "Representative data and testing results across groups help find and reduce bias.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-031",
    "s": "ethics",
    "q": "What does transparency mean for AI systems?",
    "o": [
     "Hiding how AI works to protect it",
     "Making all data public",
     "Being clear about when AI is used and explaining how it reaches outcomes where possible",
     "Only using open-source models"
    ],
    "a": [
     2
    ],
    "e": "Transparency means people know when AI is involved and can understand the basis for its outputs.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-032",
    "s": "ethics",
    "q": "A customer chats with an AI agent on a website. What is a responsible practice?",
    "o": [
     "Prevent handoff to a person",
     "Tell the customer they are talking with an AI",
     "Pretend the agent is a human",
     "Hide the chat history"
    ],
    "a": [
     1
    ],
    "e": "Disclosing AI involvement builds trust and is part of responsible AI use.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-033",
    "s": "ethics",
    "q": "What does 'human in the loop' mean?",
    "o": [
     "AI replaces all human decisions",
     "Humans are blocked from changing results",
     "A person reviews or approves AI outputs, especially for high-impact decisions",
     "Humans train every token by hand"
    ],
    "a": [
     2
    ],
    "e": "Keeping people involved helps catch errors and keeps accountability with humans.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-034",
    "s": "ethics",
    "q": "Which decision most needs human review before acting on an AI recommendation?",
    "o": [
     "Sorting a list of tasks",
     "Denying someone a loan",
     "Recommending a help article",
     "Suggesting a subject line for a newsletter"
    ],
    "a": [
     1
    ],
    "e": "High-impact decisions that affect people's lives need human oversight.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-035",
    "s": "ethics",
    "q": "What does accountability mean in responsible AI?",
    "o": [
     "The AI is responsible for its own mistakes",
     "Nobody is responsible",
     "Only the data provider is responsible",
     "People and organizations remain responsible for the outcomes of AI systems they build and use"
    ],
    "a": [
     3
    ],
    "e": "Accountability means humans own the results of AI and have processes to address problems.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-036",
    "s": "ethics",
    "q": "Which is one of Salesforce's guidelines for responsible generative AI?",
    "o": [
     "Collect as much personal data as possible",
     "Never disclose AI use",
     "Accuracy: deliver verifiable results and communicate uncertainty",
     "Speed above all else"
    ],
    "a": [
     2
    ],
    "e": "Salesforce's generative AI guidelines include accuracy, safety, honesty, empowerment and sustainability.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-037",
    "s": "ethics",
    "q": "Under the 'honesty' guideline for generative AI, what should a company do?",
    "o": [
     "Hide model limitations",
     "Use any data found online",
     "Present AI content as human-written",
     "Respect data provenance and consent, and be clear when content is AI-generated"
    ],
    "a": [
     3
    ],
    "e": "Honesty covers consent for data use and transparency about AI-generated content.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-038",
    "s": "ethics",
    "q": "What does the 'sustainability' guideline for generative AI encourage?",
    "o": [
     "Ignoring energy use",
     "Running models nonstop",
     "Always using the largest model",
     "Using appropriately sized models and efficient practices to reduce environmental impact"
    ],
    "a": [
     3
    ],
    "e": "Right-sizing models and reducing unnecessary compute lowers carbon footprint.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-039",
    "s": "ethics",
    "q": "Under the 'safety' guideline, which practice is expected?",
    "o": [
     "Releasing models without testing",
     "Removing all guardrails",
     "Testing for bias, toxicity and harmful outputs, and protecting privacy",
     "Sharing customer PII publicly"
    ],
    "a": [
     2
    ],
    "e": "Safety means working to prevent harmful, biased or toxic outputs and protecting personal data.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-040",
    "s": "ethics",
    "q": "What does the 'empowerment' guideline focus on?",
    "o": [
     "Removing user choice",
     "Fully replacing people wherever possible",
     "Hiding decisions from users",
     "Using AI to support and augment people, knowing when to keep humans involved"
    ],
    "a": [
     3
    ],
    "e": "Empowerment means AI should help people do their work better, with humans involved where it matters.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-041",
    "s": "ethics",
    "q": "Which Einstein Trust Layer feature helps stop toxic or harmful language in AI responses?",
    "o": [
     "Sharing rules",
     "Roll-up summaries",
     "Field history tracking",
     "Toxicity detection"
    ],
    "a": [
     3
    ],
    "e": "Toxicity detection scores prompts and responses for harmful content.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-042",
    "s": "ethics",
    "q": "Which Einstein Trust Layer feature replaces sensitive data with placeholders before a prompt goes to an external model?",
    "o": [
     "Grounding",
     "Feedback",
     "Audit trail",
     "Data masking"
    ],
    "a": [
     3
    ],
    "e": "Data masking protects PII by masking it before the prompt leaves Salesforce, then restoring it in the response.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-043",
    "s": "ethics",
    "q": "What does zero data retention with an LLM provider mean?",
    "o": [
     "The model forgets everything after each word",
     "Salesforce deletes all customer records",
     "The provider doesn't store prompts or responses or use them for training",
     "No logs are kept anywhere"
    ],
    "a": [
     2
    ],
    "e": "Zero data retention agreements mean prompt data isn't kept or used by the third-party model provider.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-044",
    "s": "ethics",
    "q": "Why is an audit trail of AI prompts and responses useful?",
    "o": [
     "It makes the model more creative",
     "It speeds up responses",
     "It replaces data masking",
     "It supports accountability, review and investigation of how AI was used"
    ],
    "a": [
     3
    ],
    "e": "Audit trails let organizations review AI activity, check for issues and show compliance.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-045",
    "s": "ethics",
    "q": "A company wants to use customer support transcripts to improve an AI model. What should it consider first?",
    "o": [
     "Whether transcripts are in color",
     "How fast the model will run",
     "Nothing; all data can be used",
     "Whether customers consented and whether personal data must be removed or protected"
    ],
    "a": [
     3
    ],
    "e": "Using personal data requires respecting consent, privacy rules and data protection.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-046",
    "s": "ethics",
    "q": "Which TWO are signs that an AI system may be treating groups unfairly?",
    "o": [
     "The model uses tokens",
     "Error rates differ significantly between demographic groups",
     "Responses are fast",
     "Approval rates differ for similar applicants from different groups"
    ],
    "a": [
     1,
     3
    ],
    "e": "Different error or approval rates for comparable people suggest disparate impact.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-047",
    "s": "ethics",
    "q": "What is the purpose of explainability in AI?",
    "o": [
     "Helping people understand which factors influenced a prediction",
     "Making the model larger",
     "Encrypting data",
     "Preventing all mistakes"
    ],
    "a": [
     0
    ],
    "e": "Explainability shows the main factors behind a result, which builds trust and helps find problems.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-048",
    "s": "ethics",
    "q": "A team notices their model performs worse for customers who speak a certain language. What should they do first?",
    "o": [
     "Investigate the training data and test results for that group, then improve representation",
     "Hide the issue from users",
     "Turn off monitoring",
     "Ignore it because overall accuracy is high"
    ],
    "a": [
     0
    ],
    "e": "Good overall accuracy can hide poor results for some groups. Investigate and fix the data or model.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-049",
    "s": "ethics",
    "q": "What does inclusive AI mean?",
    "o": [
     "AI that only uses English",
     "AI that excludes sensitive data from all records",
     "AI designed and tested with diverse people and perspectives so it works for everyone",
     "AI built by one person"
    ],
    "a": [
     2
    ],
    "e": "Inclusive AI considers diverse users throughout design, data and testing.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-050",
    "s": "ethics",
    "q": "Why should users be able to give feedback on AI outputs?",
    "o": [
     "To remove accountability",
     "To find errors and improve the system over time",
     "Feedback isn't useful",
     "To make the model slower"
    ],
    "a": [
     1
    ],
    "e": "Feedback loops help catch problems and improve responses.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-051",
    "s": "ethics",
    "q": "A generated customer email contains an incorrect discount. Who is responsible for checking it before sending?",
    "o": [
     "The person sending it; AI drafts should be reviewed",
     "Nobody; AI output is always correct",
     "The model provider only",
     "The customer"
    ],
    "a": [
     0
    ],
    "e": "AI-generated content should be reviewed, especially when it contains facts or commitments.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-052",
    "s": "ethics",
    "q": "Which practice protects privacy when building AI features?",
    "o": [
     "Keep data forever by default",
     "Collect every possible field",
     "Share data with all vendors",
     "Data minimization: use only the data needed for the purpose"
    ],
    "a": [
     3
    ],
    "e": "Using only necessary data reduces privacy risk.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-053",
    "s": "ethics",
    "q": "What is societal bias in AI?",
    "o": [
     "A bug in the user interface",
     "Slow model performance",
     "Bias that reflects stereotypes or inequities present in society and in the data",
     "Using too few tokens"
    ],
    "a": [
     2
    ],
    "e": "Societal biases in language and history can show up in model outputs.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-054",
    "s": "ethics",
    "q": "An image model labels photos of nurses as women and engineers as men. What kind of bias is this?",
    "o": [
     "Overfitting to test data",
     "Association (stereotype) bias",
     "Sampling of products",
     "Measurement error in timestamps"
    ],
    "a": [
     1
    ],
    "e": "Association bias links groups to stereotypes learned from data.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-055",
    "s": "ethics",
    "q": "Which TWO steps help prevent harmful AI outputs reaching customers?",
    "o": [
     "Turning off guardrails for speed",
     "Removing all logs",
     "Human review for sensitive responses",
     "Content filters such as toxicity detection"
    ],
    "a": [
     2,
     3
    ],
    "e": "Filters and human review reduce the chance of harmful outputs.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-056",
    "s": "ethics",
    "q": "Why should an organization document its AI models, including their purpose, data and limitations?",
    "o": [
     "It replaces testing",
     "It makes models faster",
     "It's only needed for marketing",
     "It supports transparency, accountability and safer use"
    ],
    "a": [
     3
    ],
    "e": "Clear documentation helps people understand where a model should and shouldn't be used.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-057",
    "s": "ethics",
    "q": "A model uses data collected for one purpose (billing) for a different purpose (marketing) without telling customers. What principle may this violate?",
    "o": [
     "Token limits",
     "Grounding",
     "Consent and purpose limitation for personal data",
     "Model accuracy"
    ],
    "a": [
     2
    ],
    "e": "Personal data should be used in ways people agreed to and expect.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-058",
    "s": "ethics",
    "q": "Which statement about fairness in AI is most accurate?",
    "o": [
     "Accurate models are always fair",
     "Removing gender and race always guarantees fairness",
     "Fairness only matters for images",
     "Fairness must be checked actively; removing sensitive fields alone isn't enough"
    ],
    "a": [
     3
    ],
    "e": "Proxies and historical bias can still cause unfair outcomes, so outcomes need testing.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-059",
    "s": "ethics",
    "q": "What should a company do if an AI system causes harm to a customer?",
    "o": [
     "Have a clear process to report, investigate and correct the issue",
     "Delete all records",
     "Ignore it",
     "Blame the AI and do nothing"
    ],
    "a": [
     0
    ],
    "e": "Accountability includes processes for handling and correcting harm.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-060",
    "s": "ethics",
    "q": "Why are diverse teams helpful when building AI?",
    "o": [
     "They remove the need for testing",
     "They make models run faster",
     "They bring different perspectives that help spot bias and blind spots",
     "They reduce data storage"
    ],
    "a": [
     2
    ],
    "e": "Diverse perspectives help identify issues others may miss.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-061",
    "s": "ethics",
    "q": "A model's accuracy drops over time as customer behavior changes. What responsible practice addresses this?",
    "o": [
     "Delete the model's logs",
     "Monitor the model regularly and retrain or adjust as needed",
     "Hide the accuracy from users",
     "Never update the model"
    ],
    "a": [
     1
    ],
    "e": "Ongoing monitoring catches drift so the model stays accurate and fair.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-062",
    "s": "ethics",
    "q": "Which approach best respects customer trust when using AI for personalization?",
    "o": [
     "Be transparent about personalization and let customers manage their preferences",
     "Personalize using sensitive health data without consent",
     "Use every data source available",
     "Collect data secretly"
    ],
    "a": [
     0
    ],
    "e": "Transparency and choice build trust.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-063",
    "s": "ethics",
    "q": "An AI agent should never give medical or legal advice in a retail context. How can this be enforced?",
    "o": [
     "Turn off the Trust Layer",
     "Let the model decide freely",
     "Set clear instructions and guardrails that limit topics and route such questions to humans",
     "Remove all instructions"
    ],
    "a": [
     2
    ],
    "e": "Defining scope and guardrails keeps agents within safe, appropriate boundaries.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-064",
    "s": "ethics",
    "q": "Which is a key reason to test AI with realistic and edge-case inputs before launch?",
    "o": [
     "To make it slower",
     "Testing is optional for AI",
     "To find harmful, biased or incorrect behavior before customers see it",
     "To use more tokens"
    ],
    "a": [
     2
    ],
    "e": "Testing a range of inputs finds problems early.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-065",
    "s": "data",
    "q": "Why is data quality important for AI?",
    "o": [
     "Data quality only matters for reports",
     "AI learns from data, so poor data leads to poor or biased results",
     "AI fixes all bad data automatically",
     "It isn't important"
    ],
    "a": [
     1
    ],
    "e": "Models are only as good as the data they learn from: 'garbage in, garbage out'.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-066",
    "s": "data",
    "q": "Many Contact records are missing email addresses. Which data quality dimension is affected?",
    "o": [
     "Uniqueness",
     "Completeness",
     "Timeliness",
     "Consistency"
    ],
    "a": [
     1
    ],
    "e": "Completeness measures whether required data is present.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-067",
    "s": "data",
    "q": "The same customer appears three times in the CRM. Which dimension is affected?",
    "o": [
     "Uniqueness (duplicates)",
     "Timeliness",
     "Completeness",
     "Validity"
    ],
    "a": [
     0
    ],
    "e": "Duplicates reduce uniqueness and can distort AI predictions.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-068",
    "s": "data",
    "q": "Country is stored as 'US', 'USA' and 'United States' in different records. Which dimension is affected?",
    "o": [
     "Completeness",
     "Consistency",
     "Uniqueness",
     "Timeliness"
    ],
    "a": [
     1
    ],
    "e": "Consistency means the same information is recorded the same way.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-069",
    "s": "data",
    "q": "Customer addresses were last updated five years ago and many customers have moved. Which dimension is affected?",
    "o": [
     "Uniqueness",
     "Validity",
     "Consistency",
     "Timeliness (freshness)"
    ],
    "a": [
     3
    ],
    "e": "Timely data reflects the current state of the world.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-070",
    "s": "data",
    "q": "A phone number field contains 'N/A' and 'call later'. Which dimension is affected?",
    "o": [
     "Relevance",
     "Uniqueness",
     "Validity (data matches the expected format)",
     "Timeliness"
    ],
    "a": [
     2
    ],
    "e": "Valid data follows the expected format and rules.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-071",
    "s": "data",
    "q": "A record says a customer's annual revenue is $5 billion, but it is really $5 million. Which dimension is affected?",
    "o": [
     "Uniqueness",
     "Completeness",
     "Accuracy",
     "Timeliness"
    ],
    "a": [
     2
    ],
    "e": "Accuracy means the data correctly reflects reality.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-072",
    "s": "data",
    "q": "Which TWO Salesforce features help keep data clean as it's entered?",
    "o": [
     "Duplicate and matching rules",
     "Dashboards",
     "Validation rules",
     "Report folders"
    ],
    "a": [
     0,
     2
    ],
    "e": "Validation rules enforce formats and required data; duplicate rules prevent duplicate records.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-073",
    "s": "data",
    "q": "What is data governance?",
    "o": [
     "A way to delete data",
     "Policies, roles and processes for managing data quality, security and use",
     "A type of AI model",
     "A report type"
    ],
    "a": [
     1
    ],
    "e": "Data governance defines who owns data and how it's kept accurate, secure and properly used.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-074",
    "s": "data",
    "q": "Who typically takes day-to-day responsibility for the quality of a set of data in an organization?",
    "o": [
     "The LLM provider",
     "The AI model",
     "Every customer",
     "A data steward"
    ],
    "a": [
     3
    ],
    "e": "Data stewards maintain data quality and enforce standards for their data.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-075",
    "s": "data",
    "q": "What is the difference between structured and unstructured data?",
    "o": [
     "Structured data is always wrong",
     "Unstructured data can't be used by AI",
     "Structured data fits defined fields (like CRM fields); unstructured data is free-form (like emails and documents)",
     "There is no difference"
    ],
    "a": [
     2
    ],
    "e": "Structured data lives in rows and fields. Unstructured data includes text, images and audio.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-076",
    "s": "data",
    "q": "Which is an example of unstructured data?",
    "o": [
     "A Date field on an Opportunity",
     "A number field",
     "The text of customer support emails",
     "A picklist value"
    ],
    "a": [
     2
    ],
    "e": "Free-form text such as email bodies is unstructured.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-077",
    "s": "data",
    "q": "A model must predict churn, but only 2% of training records are customers who churned. What challenge is this?",
    "o": [
     "Imbalanced data",
     "Data masking",
     "Overfitting",
     "Grounding"
    ],
    "a": [
     0
    ],
    "e": "When one outcome is rare, the model may ignore it. Balancing techniques or more examples help.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-078",
    "s": "data",
    "q": "Why do supervised models need labeled data?",
    "o": [
     "They don't need labels",
     "They learn by comparing inputs with known correct outcomes",
     "Labels make data smaller",
     "Labels encrypt data"
    ],
    "a": [
     1
    ],
    "e": "Labels (such as 'converted' or 'not converted') tell the model the right answer during training.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-079",
    "s": "data",
    "q": "What should a team do with records that have missing values before training a model?",
    "o": [
     "Ignore the issue",
     "Always delete the whole dataset",
     "Replace everything with zero",
     "Decide on a strategy, such as filling them in, excluding them, or flagging them, based on impact"
    ],
    "a": [
     3
    ],
    "e": "Handling missing data thoughtfully prevents misleading results.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-080",
    "s": "data",
    "q": "A few records show deals worth 1000 times more than all others due to typing errors. What are these?",
    "o": [
     "Outliers that should be checked and corrected or removed",
     "Tokens",
     "Prompts",
     "Labels"
    ],
    "a": [
     0
    ],
    "e": "Outliers from errors can distort models. Investigate and fix them.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-081",
    "s": "data",
    "q": "Why should training data be relevant to the prediction being made?",
    "o": [
     "It makes the model unbiased",
     "Irrelevant data always improves accuracy",
     "Irrelevant data adds noise and can lead to wrong conclusions",
     "Relevance doesn't matter for AI"
    ],
    "a": [
     2
    ],
    "e": "Relevant features help the model learn real patterns.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-082",
    "s": "data",
    "q": "How does Data Cloud (Data 360) help AI in Salesforce?",
    "o": [
     "It only stores images",
     "It deletes old data",
     "It replaces all CRM objects",
     "It brings data from many sources into unified customer profiles that AI can use"
    ],
    "a": [
     3
    ],
    "e": "Unified, harmonized data gives AI a fuller and more accurate view of each customer.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-083",
    "s": "data",
    "q": "Before launching an AI project, a team audits which fields are filled in and how often. What are they doing?",
    "o": [
     "Deploying an agent",
     "Assessing data readiness and quality",
     "Training the model",
     "Writing prompts"
    ],
    "a": [
     1
    ],
    "e": "Checking completeness and quality first shows whether the data can support the AI use case.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-084",
    "s": "data",
    "q": "Which TWO steps are part of preparing data for AI?",
    "o": [
     "Standardizing formats (such as country names)",
     "Removing duplicates",
     "Adding random values to empty fields",
     "Ignoring data sources"
    ],
    "a": [
     0,
     1
    ],
    "e": "Deduplicating and standardizing improve data quality.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-085",
    "s": "data",
    "q": "Why does the amount of data matter for training predictive models?",
    "o": [
     "Models usually need enough examples to learn reliable patterns",
     "More data always makes models worse",
     "Data amount never matters",
     "Only small datasets work"
    ],
    "a": [
     0
    ],
    "e": "Too little data can produce unreliable predictions.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-086",
    "s": "data",
    "q": "Which Salesforce tool can show which fields on an object are rarely filled in?",
    "o": [
     "Validation rules only",
     "Login History",
     "Reports on field completeness (or a data quality app/dashboard)",
     "Setup Audit Trail"
    ],
    "a": [
     2
    ],
    "e": "Reports and dashboards can measure how often fields are populated.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-087",
    "s": "data",
    "q": "A company merges data from marketing, sales and service systems, but each uses different customer IDs. What helps link these records?",
    "o": [
     "Toxicity detection",
     "A bucket field",
     "Identity resolution (matching and reconciliation rules)",
     "Data masking"
    ],
    "a": [
     2
    ],
    "e": "Identity resolution matches records about the same person across sources.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-088",
    "s": "data",
    "q": "Which privacy principle says personal data should be kept only as long as needed?",
    "o": [
     "Storage limitation (data retention policies)",
     "Unlimited retention",
     "Data maximization",
     "Open access"
    ],
    "a": [
     0
    ],
    "e": "Retention policies remove data that is no longer needed.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-089",
    "s": "data",
    "q": "Customers in a region must agree before their data is used for marketing AI. Where should this consent be tracked?",
    "o": [
     "In consent records linked to each customer, and honored by the AI process",
     "Nowhere",
     "Only in an email inbox",
     "In a random text field"
    ],
    "a": [
     0
    ],
    "e": "Consent must be recorded and respected when deciding how data is used.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-090",
    "s": "data",
    "q": "What is data lineage?",
    "o": [
     "The color of data in a chart",
     "Knowing where data came from and how it has been changed",
     "A security role",
     "A type of AI model"
    ],
    "a": [
     1
    ],
    "e": "Lineage tracks data's source and transformations, which supports trust and troubleshooting.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-091",
    "s": "data",
    "q": "Why should sensitive data such as health information be handled carefully in AI?",
    "o": [
     "It is always public",
     "It makes reports slower",
     "AI can't read it",
     "Misuse can harm people and break privacy laws"
    ],
    "a": [
     3
    ],
    "e": "Sensitive data needs strong protection, limited use and appropriate consent.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-092",
    "s": "data",
    "q": "Which TWO are signs data may not be ready for an AI project?",
    "o": [
     "Data is consistently formatted",
     "Key fields are mostly empty",
     "Many duplicate records exist",
     "Data is regularly updated"
    ],
    "a": [
     1,
     2
    ],
    "e": "Empty fields and duplicates signal poor readiness.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-093",
    "s": "data",
    "q": "What does data standardization mean?",
    "o": [
     "Making values follow the same format, such as one date or phone format",
     "Adding more fields",
     "Deleting all old records",
     "Encrypting fields"
    ],
    "a": [
     0
    ],
    "e": "Standardization makes data consistent so it can be compared and analyzed.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-094",
    "s": "data",
    "q": "A sales team enters 'Stage' differently in free text. What change best improves data for AI?",
    "o": [
     "Remove the field",
     "Use a picklist with defined values",
     "Add more free text fields",
     "Let AI guess the stage"
    ],
    "a": [
     1
    ],
    "e": "Picklists keep values consistent and usable.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-095",
    "s": "data",
    "q": "Why should training data reflect the people the model will serve?",
    "o": [
     "To make training cheaper",
     "It doesn't matter",
     "So the model ignores minorities",
     "So the model works well and fairly for all of them"
    ],
    "a": [
     3
    ],
    "e": "Representative data reduces bias and improves accuracy across groups.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-096",
    "s": "data",
    "q": "Which statement about data and generative AI grounding is true?",
    "o": [
     "Grounding never uses CRM data",
     "Out-of-date or wrong records in the grounding data can lead to wrong AI answers",
     "Data quality doesn't affect generative AI",
     "Grounding fixes bad data automatically"
    ],
    "a": [
     1
    ],
    "e": "Generative AI repeats the facts it's given, so grounding data must be accurate.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-097",
    "s": "data",
    "q": "An organization wants to measure data quality over time. What is a good approach?",
    "o": [
     "Check once and never again",
     "Ask the AI model to decide",
     "Define quality metrics (such as completeness and duplicate rate) and track them on a dashboard",
     "Rely on user complaints only"
    ],
    "a": [
     2
    ],
    "e": "Tracking metrics shows whether data quality is improving.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-098",
    "s": "data",
    "q": "What is the purpose of a training/test split?",
    "o": [
     "To make data larger",
     "To store data in two orgs",
     "To train on one part of the data and check performance on another",
     "To remove labels"
    ],
    "a": [
     2
    ],
    "e": "Testing on unseen data gives an honest measure of performance.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-099",
    "s": "data",
    "q": "A company only keeps records of customers who stayed, deleting those who left. What problem might a churn model have?",
    "o": [
     "Toxicity",
     "Survivorship bias, because it never sees examples of customers who churned",
     "Faster training",
     "Too many tokens"
    ],
    "a": [
     1
    ],
    "e": "Missing examples of the outcome you want to predict leads to biased models.",
    "src": "CertStack practice set"
   },
   {
    "id": "ai-associate-100",
    "s": "data",
    "q": "Which TWO actions improve the timeliness of CRM data used by AI?",
    "o": [
     "Turn off integrations",
     "Prompt users to update key fields on a schedule",
     "Set up regular data syncs from source systems",
     "Archive all data permanently"
    ],
    "a": [
     1,
     2
    ],
    "e": "Regular syncs and update processes keep data current.",
    "src": "CertStack practice set"
   }
  ]
 },
 {
  "id": "servicenow-csa",
  "vendor": "ServiceNow",
  "name": "Certified System Administrator (CSA)",
  "full": "ServiceNow Certified System Administrator",
  "examQuestions": 60,
  "examMinutes": 90,
  "passPct": 70,
  "outline": "current exam guide",
  "sections": [
   {
    "id": "nav",
    "name": "Platform Overview and Navigation",
    "weight": 7
   },
   {
    "id": "inst",
    "name": "Instance Configuration",
    "weight": 11
   },
   {
    "id": "collab",
    "name": "Configuring Applications for Collaboration",
    "weight": 20
   },
   {
    "id": "self",
    "name": "Self-Service and Process Automation",
    "weight": 20
   },
   {
    "id": "db",
    "name": "Database Management and Platform Security",
    "weight": 30
   },
   {
    "id": "data",
    "name": "Data Migration and Integration",
    "weight": 12
   }
  ],
  "questions": [
   {
    "id": "servicenow-csa-001",
    "s": "nav",
    "q": "A user wants to quickly find the Incident module without scrolling through the menu. What should they use?",
    "o": [
     "The filter navigator in the All menu (type 'incident')",
     "A UI policy",
     "An access control rule",
     "The form header"
    ],
    "a": [
     0
    ],
    "e": "Typing in the filter navigator narrows the application menu to matching applications and modules.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-002",
    "s": "nav",
    "q": "A user opens the same list of P1 incidents several times a day. How can they reach it in one click?",
    "o": [
     "Write a business rule",
     "Create an update set",
     "Add it to Favorites",
     "Create a new table"
    ],
    "a": [
     2
    ],
    "e": "Favorites save frequently used modules, lists and records for quick access.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-003",
    "s": "nav",
    "q": "What is the difference between a list and a form in ServiceNow?",
    "o": [
     "A list edits table structure; a form deletes records",
     "Forms only show reports",
     "They are the same",
     "A list shows many records from a table; a form shows one record's fields"
    ],
    "a": [
     3
    ],
    "e": "Lists display multiple records in rows. Forms display and edit a single record.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-004",
    "s": "nav",
    "q": "A user filters a list several times and wants to go back to an earlier filter step. What helps?",
    "o": [
     "The form context menu",
     "The breadcrumbs above the list",
     "The update set picker",
     "Impersonation"
    ],
    "a": [
     1
    ],
    "e": "List breadcrumbs show each filter condition, and clicking one returns to that point.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-005",
    "s": "nav",
    "q": "Which tool lets a user build list filters by choosing fields, operators and values without writing queries?",
    "o": [
     "Script includes",
     "The condition builder",
     "The schema map",
     "Transform maps"
    ],
    "a": [
     1
    ],
    "e": "The condition builder creates filters with AND/OR conditions.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-006",
    "s": "nav",
    "q": "A user wants to add the Assignment group column to their own incident list view only. What should they do?",
    "o": [
     "Configure the list layout for everyone",
     "Personalize the list columns (gear icon)",
     "Create a new table",
     "Modify the dictionary"
    ],
    "a": [
     1
    ],
    "e": "Personalizing a list changes it only for that user. Configuring the list layout changes it for everyone.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-007",
    "s": "nav",
    "q": "Which TWO are ways to see recently visited records in the platform?",
    "o": [
     "The History menu",
     "The Data Sources module",
     "Using the back navigation in the browser within the platform",
     "The Plugins page"
    ],
    "a": [
     0,
     2
    ],
    "e": "The History menu lists recently viewed records and lists, and browser navigation also returns to previous pages.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-008",
    "s": "inst",
    "q": "An admin needs to add a feature that's delivered separately from the base platform. How is it usually enabled?",
    "o": [
     "Write a business rule",
     "Activate the plugin (or install the app from the ServiceNow Store)",
     "Edit the instance URL",
     "Create a new table"
    ],
    "a": [
     1
    ],
    "e": "Plugins and Store apps add features to an instance.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-009",
    "s": "inst",
    "q": "The company wants its logo, colors and banner text on the instance. Where should the admin start?",
    "o": [
     "Update set previewer",
     "Transform maps",
     "Access control rules",
     "The instance branding / theme settings (for example System Properties > Basic Configuration or Theme Builder)"
    ],
    "a": [
     3
    ],
    "e": "Branding settings let admins set the logo, colors and page header.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-010",
    "s": "inst",
    "q": "An admin wants to test what a service desk agent sees without knowing their password. What feature helps?",
    "o": [
     "Flow Designer",
     "Import sets",
     "Elevate role",
     "Impersonate User"
    ],
    "a": [
     3
    ],
    "e": "Impersonation lets admins see the instance as another user, which helps test roles and access.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-011",
    "s": "inst",
    "q": "Where can an admin change platform-wide behavior settings, such as the default date format or session timeout?",
    "o": [
     "Catalog items",
     "Client scripts",
     "Knowledge bases",
     "System properties"
    ],
    "a": [
     3
    ],
    "e": "System properties control many instance-wide settings.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-012",
    "s": "inst",
    "q": "Which TWO factors affect a user's date and time display in ServiceNow?",
    "o": [
     "The user's time zone setting",
     "The system's default time zone and date format properties",
     "The incident priority",
     "The CMDB class"
    ],
    "a": [
     0,
     1
    ],
    "e": "User preferences and system localization properties determine how dates and times appear.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-013",
    "s": "inst",
    "q": "A team is building a new custom app and wants its configuration separated from other apps. What should they use?",
    "o": [
     "A scoped application",
     "A UI policy",
     "The global scope for everything",
     "An update set only"
    ],
    "a": [
     0
    ],
    "e": "Scoped applications isolate an app's tables, scripts and configuration with a namespace.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-014",
    "s": "inst",
    "q": "An admin wants to check the instance for configuration issues and best-practice violations. Which tool helps?",
    "o": [
     "Instance Scan",
     "Visual Task Board",
     "Import Set Table",
     "Service Catalog"
    ],
    "a": [
     0
    ],
    "e": "Instance Scan runs checks against the instance to find issues and deviations from best practice.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-015",
    "s": "inst",
    "q": "How can an admin see which version (family release) the instance is running?",
    "o": [
     "Look at an incident form",
     "Check the user's profile picture",
     "Open a catalog item",
     "Check the system stats or System Diagnostics pages"
    ],
    "a": [
     3
    ],
    "e": "Stats and diagnostics pages show the build and release information.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-016",
    "s": "inst",
    "q": "Users in Germany should see the interface in German. What must be in place?",
    "o": [
     "An ACL",
     "A transform map",
     "A new table",
     "The language plugin activated and the user's language preference set"
    ],
    "a": [
     3
    ],
    "e": "Activating a language plugin and setting the user's language enables translated labels.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-017",
    "s": "inst",
    "q": "What does the admin role give a user?",
    "o": [
     "No access",
     "Only read access to incidents",
     "Only catalog ordering",
     "Broad access to configure and administer the instance (with some security changes needing elevation)"
    ],
    "a": [
     3
    ],
    "e": "Admins can configure most of the platform. Some security tasks require elevating to security_admin.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-018",
    "s": "inst",
    "q": "An admin wants to change access control rules. What is usually needed first?",
    "o": [
     "Elevate to the security_admin role",
     "Impersonate an ITIL user",
     "Commit an update set",
     "Activate a plugin"
    ],
    "a": [
     0
    ],
    "e": "Changing ACLs requires the elevated security_admin role, which an admin activates for the session.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-019",
    "s": "collab",
    "q": "Agents should be emailed when an incident is assigned to their group. What should the admin configure?",
    "o": [
     "A catalog variable",
     "A notification with 'when to send', 'who will receive' and 'what it will contain'",
     "A transform map",
     "An ACL"
    ],
    "a": [
     1
    ],
    "e": "Email notifications are defined by when they send, who receives them, and their content.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-020",
    "s": "collab",
    "q": "Several notifications need the same branded header and footer. What should be used?",
    "o": [
     "Data policies",
     "Import sets",
     "Client scripts",
     "Email layouts (or a shared email template)"
    ],
    "a": [
     3
    ],
    "e": "Email layouts and templates keep formatting consistent across notifications.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-021",
    "s": "collab",
    "q": "A notification should only go out when the incident Priority is 1 - Critical. Where is this set?",
    "o": [
     "In the CMDB",
     "In a transform map",
     "In the notification's 'When to send' conditions",
     "In the user's profile"
    ],
    "a": [
     2
    ],
    "e": "Conditions in 'When to send' control which records trigger the notification.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-022",
    "s": "collab",
    "q": "An admin wants a field on the Incident form to become mandatory when State is Resolved, with no scripting. What should they use?",
    "o": [
     "A script include",
     "A business rule",
     "A transform map",
     "A UI policy"
    ],
    "a": [
     3
    ],
    "e": "UI policies make fields mandatory, visible or read-only on forms based on conditions, without code.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-023",
    "s": "collab",
    "q": "What is the main difference between a UI policy and a data policy?",
    "o": [
     "UI policies apply on forms in the browser; data policies are enforced on the server for all data sources, such as imports and web services",
     "UI policies run on imports",
     "Data policies only change colors",
     "They are identical"
    ],
    "a": [
     0
    ],
    "e": "Data policies enforce mandatory or read-only rules no matter how data comes in. UI policies only apply in forms.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-024",
    "s": "collab",
    "q": "The admin needs to rearrange fields and add a section to the Incident form for everyone. What should they use?",
    "o": [
     "Impersonation",
     "An update set preview",
     "Form Layout or Form Designer",
     "Personalize list columns"
    ],
    "a": [
     2
    ],
    "e": "Form Layout and Form Designer configure form fields and sections for all users of that view.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-025",
    "s": "collab",
    "q": "Different teams need different sets of fields on the Incident form. What should be used?",
    "o": [
     "Separate instances",
     "Form views",
     "Transform maps",
     "Separate tables"
    ],
    "a": [
     1
    ],
    "e": "Views let the same table show different form and list layouts for different purposes.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-026",
    "s": "collab",
    "q": "A knowledge base should only be readable by HR staff. How is this controlled?",
    "o": [
     "User criteria on the knowledge base (Can Read)",
     "A system property for colors",
     "An import set",
     "A UI policy"
    ],
    "a": [
     0
    ],
    "e": "User criteria define who can read or contribute to knowledge bases and articles.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-027",
    "s": "collab",
    "q": "Knowledge articles should be reviewed and approved before publishing. What controls this?",
    "o": [
     "The CMDB",
     "The knowledge base's publish workflow",
     "A transform map",
     "The Service Catalog"
    ],
    "a": [
     1
    ],
    "e": "Knowledge bases use publish (and retire) workflows, which can include approvals.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-028",
    "s": "collab",
    "q": "A manager wants a chart of open incidents by assignment group on their homepage. What should be created?",
    "o": [
     "A report added to a dashboard",
     "A business rule",
     "A new table",
     "An update set"
    ],
    "a": [
     0
    ],
    "e": "Reports visualize data and can be added to dashboards.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-029",
    "s": "collab",
    "q": "Who can see a report that the creator has shared with a specific group?",
    "o": [
     "Members of that group (subject to their data access)",
     "Nobody",
     "Everyone on the internet",
     "Only admins"
    ],
    "a": [
     0
    ],
    "e": "Reports can be shared with users, groups or roles. Viewers still only see data they're allowed to access.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-030",
    "s": "collab",
    "q": "A team wants a drag-and-drop board of tasks in columns (To Do, Doing, Done). Which feature fits?",
    "o": [
     "Data policies",
     "Schema map",
     "Transform maps",
     "Visual Task Boards"
    ],
    "a": [
     3
    ],
    "e": "Visual Task Boards show tasks as cards in lanes for collaboration.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-031",
    "s": "collab",
    "q": "Agents often fill in the same field values for common incidents. How can this be made faster?",
    "o": [
     "Create a new table",
     "Write ACLs",
     "Use import sets",
     "Create templates that fill fields automatically"
    ],
    "a": [
     3
    ],
    "e": "Templates populate fields on forms with predefined values.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-032",
    "s": "collab",
    "q": "Which TWO are ways to send a notification to a dynamic recipient, such as the caller of an incident?",
    "o": [
     "Event parameters (such as parm1) from an event-triggered notification",
     "A catalog variable set",
     "Users/Groups in fields (select the Caller field)",
     "A hard-coded list of all employees"
    ],
    "a": [
     0,
     2
    ],
    "e": "Notifications can send to users in record fields or to recipients passed in event parameters.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-033",
    "s": "collab",
    "q": "An admin wants users to be able to subscribe to notifications they care about. What supports this?",
    "o": [
     "Subscribable notifications that users manage in their notification preferences",
     "Transform maps",
     "ACL scripts",
     "Data sources"
    ],
    "a": [
     0
    ],
    "e": "Users can manage subscriptions to subscribable notifications in their preferences.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-034",
    "s": "collab",
    "q": "What is the purpose of the activity stream / work notes on a task form?",
    "o": [
     "Recording communication and updates on the record over time",
     "Granting roles",
     "Importing data",
     "Changing table schema"
    ],
    "a": [
     0
    ],
    "e": "Work notes (internal) and additional comments (customer-visible) track collaboration on the record.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-035",
    "s": "collab",
    "q": "An agent needs to share an internal note that the requester must NOT see. Which field should they use?",
    "o": [
     "Additional comments (customer visible)",
     "Short description",
     "Work notes",
     "Description"
    ],
    "a": [
     2
    ],
    "e": "Work notes are internal. Additional comments are visible to the requester.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-036",
    "s": "collab",
    "q": "A list should show values in a column grouped and counted, such as incidents per category. What is quickest?",
    "o": [
     "Create a new table",
     "Write a script include",
     "Use Group By on the list column",
     "Create an update set"
    ],
    "a": [
     2
    ],
    "e": "Lists can be grouped by a column, showing counts for each value.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-037",
    "s": "collab",
    "q": "Which TWO are capabilities of Performance Analytics compared with standard reports?",
    "o": [
     "Tracking indicators (KPIs) over time with scheduled data collection",
     "Importing CSV files into tables",
     "Showing trends and targets",
     "Granting roles to users"
    ],
    "a": [
     0,
     2
    ],
    "e": "Performance Analytics collects KPI scores over time so you can see trends, targets and breakdowns.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-038",
    "s": "collab",
    "q": "A form field should appear only when Category is Hardware, set without code. Which tool fits?",
    "o": [
     "A UI policy with a condition on Category",
     "A transform map",
     "An import set",
     "A data source"
    ],
    "a": [
     0
    ],
    "e": "UI policies can show or hide fields based on conditions.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-039",
    "s": "self",
    "q": "Employees should request a new laptop through a form in the portal. What should the admin create?",
    "o": [
     "A new table only",
     "A transform map",
     "A catalog item with variables",
     "An ACL"
    ],
    "a": [
     2
    ],
    "e": "Catalog items let users request goods and services through forms with variables.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-040",
    "s": "self",
    "q": "A portal form should create an Incident record (not a request) when submitted. What should be used?",
    "o": [
     "A record producer",
     "An order guide",
     "A catalog item that creates a requested item",
     "A data policy"
    ],
    "a": [
     0
    ],
    "e": "Record producers create records in a table, such as Incident, from a catalog form.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-041",
    "s": "self",
    "q": "Several catalog items share the same 'Delivery location' questions. How can they be reused?",
    "o": [
     "A transform map",
     "A variable set",
     "A business rule",
     "A new table"
    ],
    "a": [
     1
    ],
    "e": "Variable sets group variables so they can be reused across catalog items.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-042",
    "s": "self",
    "q": "New hires need a laptop, phone and accounts ordered together through one guided request. What should be used?",
    "o": [
     "A single variable",
     "An ACL",
     "An order guide",
     "A data source"
    ],
    "a": [
     2
    ],
    "e": "Order guides collect information once and order several related catalog items.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-043",
    "s": "self",
    "q": "When a catalog request is submitted, which records are typically created?",
    "o": [
     "A Request (REQ), Requested Item(s) (RITM), and Catalog Tasks (SCTASK)",
     "Only a Change",
     "Only an Incident",
     "A Problem record"
    ],
    "a": [
     0
    ],
    "e": "A request contains requested items, which are fulfilled through catalog tasks.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-044",
    "s": "self",
    "q": "A catalog variable should be hidden unless the user selects 'Other'. What should be configured?",
    "o": [
     "A catalog UI policy",
     "A business rule",
     "A knowledge base",
     "A transform map"
    ],
    "a": [
     0
    ],
    "e": "Catalog UI policies show, hide, or make variables mandatory based on conditions.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-045",
    "s": "self",
    "q": "Which no-code tool is used to build automated processes such as approvals and notifications in ServiceNow?",
    "o": [
     "Schema map",
     "Transform maps",
     "List personalization",
     "Flow Designer (Workflow Studio)"
    ],
    "a": [
     3
    ],
    "e": "Flow Designer (Workflow Studio) builds flows from triggers and actions without code.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-046",
    "s": "self",
    "q": "What are the two main parts of a flow in Flow Designer?",
    "o": [
     "A source and a coalesce field",
     "A role and a group",
     "A trigger and actions (steps)",
     "A table and a field"
    ],
    "a": [
     2
    ],
    "e": "Flows start with a trigger (such as record created) and then run actions.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-047",
    "s": "self",
    "q": "Several flows need the same approval steps. How can they be reused?",
    "o": [
     "Build a subflow and call it from each flow",
     "Use a UI policy",
     "Use an import set",
     "Copy the steps into each flow"
    ],
    "a": [
     0
    ],
    "e": "Subflows are reusable sequences of actions called from other flows.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-048",
    "s": "self",
    "q": "A request over $5,000 must be approved by the requester's manager before fulfillment. What should the flow include?",
    "o": [
     "An Ask for Approval action",
     "An ACL",
     "A data source",
     "A transform map"
    ],
    "a": [
     0
    ],
    "e": "The Ask for Approval action sends approvals and waits for the outcome.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-049",
    "s": "self",
    "q": "Priority 1 incidents must be resolved within 4 hours, with tracking and breach warnings. What should be configured?",
    "o": [
     "An SLA definition",
     "A UI policy",
     "A variable set",
     "A knowledge base"
    ],
    "a": [
     0
    ],
    "e": "SLA definitions set start, pause and stop conditions and a duration, and track breaches.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-050",
    "s": "self",
    "q": "Which TWO conditions are part of an SLA definition?",
    "o": [
     "Stop condition",
     "Start condition",
     "Import condition",
     "Coalesce condition"
    ],
    "a": [
     0,
     1
    ],
    "e": "SLAs have start, pause, stop (and reset) conditions.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-051",
    "s": "self",
    "q": "New incidents with Category 'Network' should be assigned to the Network group automatically. What is a simple, no-code option?",
    "o": [
     "A UI policy",
     "A transform map",
     "An assignment rule (or assignment data lookup)",
     "An ACL"
    ],
    "a": [
     2
    ],
    "e": "Assignment rules and data lookup rules set assignment fields based on conditions.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-052",
    "s": "self",
    "q": "Users want a chatbot in the portal that answers common questions and creates incidents. What fits?",
    "o": [
     "Transform maps",
     "Schema map",
     "Import sets",
     "Virtual Agent"
    ],
    "a": [
     3
    ],
    "e": "Virtual Agent provides conversational self-service and can create records.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-053",
    "s": "self",
    "q": "Where do employees typically browse catalog items, search knowledge and check their requests?",
    "o": [
     "The System Logs",
     "The Schema Map",
     "The Update Set list",
     "The Service Portal or Employee Center"
    ],
    "a": [
     3
    ],
    "e": "Portals give users a self-service experience.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-054",
    "s": "self",
    "q": "Who can see a particular catalog item in the portal is controlled by what?",
    "o": [
     "Email layouts",
     "User criteria (Available for / Not available for)",
     "Data sources",
     "Transform maps"
    ],
    "a": [
     1
    ],
    "e": "User criteria on catalog items and categories control availability.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-055",
    "s": "self",
    "q": "An admin wants to see each step a flow ran and where it failed. Where should they look?",
    "o": [
     "The user's profile",
     "The flow execution details (execution log)",
     "The theme settings",
     "The Schema Map"
    ],
    "a": [
     1
    ],
    "e": "Flow execution details show each action, its inputs and outputs, and errors.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-056",
    "s": "self",
    "q": "Which TWO are triggers available for flows?",
    "o": [
     "Record created or updated",
     "Scheduled (daily, weekly, etc.)",
     "Changing a theme color",
     "Clicking a list column header"
    ],
    "a": [
     0,
     1
    ],
    "e": "Flows can start from record changes, schedules, and other triggers such as service catalog requests.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-057",
    "s": "self",
    "q": "What is the benefit of using the Service Catalog over email requests?",
    "o": [
     "It removes all approvals",
     "Structured information, consistent fulfillment and trackable requests",
     "It changes table schemas",
     "It deletes old records"
    ],
    "a": [
     1
    ],
    "e": "Catalog forms capture the right data and drive repeatable fulfillment.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-058",
    "s": "self",
    "q": "A catalog item should show a different price depending on the selected options. What makes this possible?",
    "o": [
     "A data source",
     "An ACL",
     "Pricing set on variable choices (price and recurring price)",
     "A transform map"
    ],
    "a": [
     2
    ],
    "e": "Variables such as select boxes can have prices that adjust the item's total.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-059",
    "s": "db",
    "q": "The Incident, Problem and Change tables share fields like Number, State and Assigned to. Why?",
    "o": [
     "They are views of the CMDB",
     "They share one form",
     "They are copies of each other",
     "They extend the Task table and inherit its fields"
    ],
    "a": [
     3
    ],
    "e": "Child tables inherit fields from parent tables. Incident, Problem and Change extend Task.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-060",
    "s": "db",
    "q": "Where can an admin see a table's parent tables, child tables and reference relationships visually?",
    "o": [
     "The list view",
     "The portal",
     "The Schema Map",
     "Flow Designer"
    ],
    "a": [
     2
    ],
    "e": "The Schema Map shows table relationships, including extensions and references.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-061",
    "s": "db",
    "q": "What does a reference field do?",
    "o": [
     "Stores a calculated number",
     "Stores a long block of text",
     "Stores a link to a record in another table",
     "Stores an image only"
    ],
    "a": [
     2
    ],
    "e": "Reference fields point to a record in another table, such as Caller to sys_user.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-062",
    "s": "db",
    "q": "In a report on Incident, how can an admin show the Caller's Department?",
    "o": [
     "Use a transform map",
     "Create a new Department field on Incident",
     "Use an ACL",
     "Dot-walk through the Caller reference to Department"
    ],
    "a": [
     3
    ],
    "e": "Dot-walking follows reference fields to fields on related records.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-063",
    "s": "db",
    "q": "Which table stores user records?",
    "o": [
     "cmdb_ci",
     "sys_user",
     "incident",
     "sys_db_object"
    ],
    "a": [
     1
    ],
    "e": "User records live in the sys_user table.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-064",
    "s": "db",
    "q": "Where are the properties of a field, such as its type, max length and default value, defined?",
    "o": [
     "The user's preferences",
     "The email layout",
     "The form layout",
     "The dictionary entry for the field"
    ],
    "a": [
     3
    ],
    "e": "The system dictionary defines each table's fields and their properties.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-065",
    "s": "db",
    "q": "What is the Configuration Management Database (CMDB)?",
    "o": [
     "A backup of the instance",
     "A database of configuration items (CIs) and their relationships",
     "A table of email templates",
     "A list of users only"
    ],
    "a": [
     1
    ],
    "e": "The CMDB stores CIs such as servers and applications, and how they relate.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-066",
    "s": "db",
    "q": "Why are CI relationships in the CMDB valuable?",
    "o": [
     "They grant roles",
     "They import data",
     "They show dependencies, helping assess the impact of outages and changes",
     "They change form colors"
    ],
    "a": [
     2
    ],
    "e": "Relationships like 'Runs on' or 'Depends on' show how CIs depend on each other.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-067",
    "s": "db",
    "q": "A Linux server CI is stored in a class that extends the Server class, which extends Computer. What does it inherit?",
    "o": [
     "Nothing",
     "Fields from its parent classes",
     "Its parent's records",
     "Only the name field"
    ],
    "a": [
     1
    ],
    "e": "CMDB classes are tables that extend parent classes and inherit their fields.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-068",
    "s": "db",
    "q": "How should roles be assigned to users as a best practice?",
    "o": [
     "Assign roles to groups, and add users to groups",
     "Give everyone admin",
     "Assign every role directly to each user",
     "Use transform maps"
    ],
    "a": [
     0
    ],
    "e": "Assigning roles to groups simplifies administration as people join or leave teams.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-069",
    "s": "db",
    "q": "A user is added to a group that has the itil role. What happens?",
    "o": [
     "The user inherits the itil role through the group",
     "Nothing until the user logs out forever",
     "The user is removed from other groups",
     "The group is deleted"
    ],
    "a": [
     0
    ],
    "e": "Users inherit the roles assigned to their groups.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-070",
    "s": "db",
    "q": "What do Access Control List (ACL) rules control?",
    "o": [
     "Catalog prices",
     "Form colors",
     "Email layouts",
     "Who can read, write, create or delete records and fields"
    ],
    "a": [
     3
    ],
    "e": "ACLs secure data by defining which operations are allowed on tables and fields.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-071",
    "s": "db",
    "q": "For a user to read a field, which ACLs must they pass?",
    "o": [
     "Only the UI policy",
     "No ACLs are needed",
     "Only the field ACL",
     "Both the table-level ACL and the field-level ACL"
    ],
    "a": [
     3
    ],
    "e": "Users must pass the table ACL and then the field ACL for that operation.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-072",
    "s": "db",
    "q": "Which TWO can an ACL rule check to decide access?",
    "o": [
     "The browser's language",
     "A condition on the record",
     "Required roles",
     "The user's screen size"
    ],
    "a": [
     1,
     2
    ],
    "e": "ACLs can require roles, evaluate conditions, and run a script; all must pass.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-073",
    "s": "db",
    "q": "Which ACL is more specific: incident.* or incident.short_description?",
    "o": [
     "Neither applies to fields",
     "incident.short_description, which applies to that one field",
     "incident.*",
     "They're the same"
    ],
    "a": [
     1
    ],
    "e": "Field-specific ACLs are checked before wildcard field ACLs.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-074",
    "s": "db",
    "q": "A user can see an incident list but gets no records. What is a likely cause?",
    "o": [
     "The list is too long",
     "Their time zone is wrong",
     "The theme is wrong",
     "A read ACL (or query business rule) restricts which records they can see"
    ],
    "a": [
     3
    ],
    "e": "Security rules can let users open a table but return no records they're allowed to read.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-075",
    "s": "db",
    "q": "Which statement about the security_admin role is true?",
    "o": [
     "Every user has it by default",
     "It's an elevated role used to change security settings like ACLs, and must be activated per session",
     "It only allows ordering from the catalog",
     "It's needed to read incidents"
    ],
    "a": [
     1
    ],
    "e": "security_admin is elevated: admins must elevate to use it.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-076",
    "s": "db",
    "q": "A field must never be left empty, whether records are created through a form, import or API. What should be used?",
    "o": [
     "A client script only",
     "A UI policy only",
     "A template",
     "A data policy (or making the field mandatory in the dictionary)"
    ],
    "a": [
     3
    ],
    "e": "Data policies and dictionary settings enforce rules on the server for all data sources.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-077",
    "s": "db",
    "q": "Which statement about business rules is true?",
    "o": [
     "They define email layouts",
     "They are server-side scripts that run when records are queried, inserted, updated or deleted",
     "They are used only in imports",
     "They run only in the browser"
    ],
    "a": [
     1
    ],
    "e": "Business rules run on the server at points such as before or after a database operation.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-078",
    "s": "db",
    "q": "Which runs in the user's browser: a client script or a business rule?",
    "o": [
     "Both run only on the server",
     "Neither",
     "A business rule",
     "A client script"
    ],
    "a": [
     3
    ],
    "e": "Client scripts run in the browser on forms. Business rules run on the server.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-079",
    "s": "db",
    "q": "A new custom table should automatically get fields like Number, State and Assignment group. What should it extend?",
    "o": [
     "The Task table",
     "No table",
     "The CMDB CI table",
     "The sys_user table"
    ],
    "a": [
     0
    ],
    "e": "Extending Task gives task-related fields and features such as assignment and SLAs.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-080",
    "s": "db",
    "q": "Which TWO fields are created automatically on every new table?",
    "o": [
     "sys_created_on",
     "priority",
     "sys_id",
     "assignment_group"
    ],
    "a": [
     0,
     2
    ],
    "e": "System fields such as sys_id, sys_created_on, sys_created_by, sys_updated_on and sys_updated_by exist on all tables.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-081",
    "s": "db",
    "q": "What is a sys_id?",
    "o": [
     "A unique 32-character identifier for every record",
     "A table label",
     "A role name",
     "A user's login name"
    ],
    "a": [
     0
    ],
    "e": "Every record has a unique sys_id.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-082",
    "s": "db",
    "q": "An admin wants to restrict which groups can be chosen in a reference field, such as only active groups. What should be used?",
    "o": [
     "A reference qualifier",
     "A UI policy",
     "A transform map",
     "A data source"
    ],
    "a": [
     0
    ],
    "e": "Reference qualifiers filter the records available in a reference field.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-083",
    "s": "db",
    "q": "Users should only be able to choose from a fixed set of Category values. What field type fits?",
    "o": [
     "String",
     "Choice",
     "Journal",
     "Reference to sys_user"
    ],
    "a": [
     1
    ],
    "e": "Choice fields offer a defined list of values.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-084",
    "s": "db",
    "q": "An admin wants to see who changed a record's Priority and when. Where should they look?",
    "o": [
     "The theme settings",
     "The import log",
     "The schema map",
     "The record's history / audit (activity stream, History > List or Calendar)"
    ],
    "a": [
     3
    ],
    "e": "Audited tables keep a history of field changes.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-085",
    "s": "db",
    "q": "Which TWO are good practices for securing data in ServiceNow?",
    "o": [
     "Turn off ACLs during busy periods",
     "Grant the least privilege needed through roles and ACLs",
     "Give everyone admin to avoid tickets",
     "Review who has admin and elevated roles regularly"
    ],
    "a": [
     1,
     3
    ],
    "e": "Least privilege and regular access reviews reduce risk.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-086",
    "s": "db",
    "q": "Local login users should have stronger protection than a password alone. What should be enabled?",
    "o": [
     "Order guides",
     "Variable sets",
     "Visual Task Boards",
     "Multi-factor authentication"
    ],
    "a": [
     3
    ],
    "e": "MFA adds a second factor to local logins.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-087",
    "s": "db",
    "q": "A group needs to be part of a larger group so members inherit its roles. What feature supports this?",
    "o": [
     "Group hierarchy (parent groups) with role inheritance",
     "A transform map",
     "A knowledge base",
     "A catalog item"
    ],
    "a": [
     0
    ],
    "e": "Groups can have parent groups; roles granted to a group are inherited by members of that group.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-088",
    "s": "db",
    "q": "What is the purpose of a 'before' business rule compared with an 'after' business rule?",
    "o": [
     "Before rules run in the browser",
     "They are identical",
     "Before rules can change the record before it's saved; after rules run once it's saved, often to update related records",
     "After rules can't access the record"
    ],
    "a": [
     2
    ],
    "e": "Before rules adjust the current record before saving. After rules act on other records once the save is done.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-089",
    "s": "data",
    "q": "What is the general process for bringing spreadsheet data into a ServiceNow table?",
    "o": [
     "Paste it into the dictionary",
     "Load the data into an import set table, then transform it into the target table with a transform map",
     "Email it to the instance",
     "Use a UI policy"
    ],
    "a": [
     1
    ],
    "e": "Data is first loaded to a staging import set table, then a transform map moves it to the target table.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-090",
    "s": "data",
    "q": "During an import, records should update existing users when the email matches, rather than creating duplicates. What should be set?",
    "o": [
     "Coalesce on the email field mapping",
     "An ACL",
     "A UI policy",
     "A reference qualifier"
    ],
    "a": [
     0
    ],
    "e": "Coalesce fields act as unique keys: a match updates the existing record, otherwise a new one is inserted.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-091",
    "s": "data",
    "q": "What happens when no field in a transform map is set to coalesce?",
    "o": [
     "Rows are deleted",
     "Nothing is imported",
     "Every row updates the same record",
     "Every imported row creates a new record"
    ],
    "a": [
     3
    ],
    "e": "Without coalesce, the transform inserts all rows as new records.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-092",
    "s": "data",
    "q": "Where does the import process define where the data comes from, such as a file or a JDBC database?",
    "o": [
     "An email layout",
     "A data source",
     "A UI policy",
     "A knowledge base"
    ],
    "a": [
     1
    ],
    "e": "Data sources describe the source and format of data to import.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-093",
    "s": "data",
    "q": "An admin built new forms and business rules in a development instance and needs to move them to test. What is commonly used?",
    "o": [
     "Update sets",
     "Transform maps",
     "Data sources",
     "Import sets"
    ],
    "a": [
     0
    ],
    "e": "Update sets capture configuration changes so they can be moved between instances.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-094",
    "s": "data",
    "q": "Which statement about update sets is true?",
    "o": [
     "They capture all incident records",
     "They move users between instances automatically",
     "They capture configuration changes, not regular data records",
     "They replace ACLs"
    ],
    "a": [
     2
    ],
    "e": "Update sets track customizations. Data such as incidents is moved with other methods.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-095",
    "s": "data",
    "q": "What are the main steps to bring an update set into a target instance?",
    "o": [
     "Retrieve (or import XML), preview, resolve problems, then commit",
     "Delete, rename, export",
     "Coalesce, map, run",
     "Impersonate, elevate, transform"
    ],
    "a": [
     0
    ],
    "e": "Retrieved update sets are previewed for conflicts and then committed.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-096",
    "s": "data",
    "q": "When previewing an update set, a conflict is reported. What should the admin do?",
    "o": [
     "Ignore it and commit",
     "Review each problem and accept or skip the update as appropriate before committing",
     "Re-import all data",
     "Delete the instance"
    ],
    "a": [
     1
    ],
    "e": "Preview problems must be resolved, accepting or skipping changes, before committing.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-097",
    "s": "data",
    "q": "An import needs to change source values, such as converting 'Y' to true, before saving them. Where can this happen?",
    "o": [
     "In the transform map, using field map scripts or transform scripts",
     "In a knowledge base",
     "In a UI policy",
     "In the schema map"
    ],
    "a": [
     0
    ],
    "e": "Transform scripts and field map scripts adjust data during the transform.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-098",
    "s": "data",
    "q": "Which TWO are common ways to integrate ServiceNow with other systems?",
    "o": [
     "Email layouts",
     "Visual Task Boards",
     "IntegrationHub spokes in Flow Designer",
     "REST APIs (such as the Table API)"
    ],
    "a": [
     2,
     3
    ],
    "e": "REST APIs and IntegrationHub spokes connect ServiceNow to other applications.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-099",
    "s": "data",
    "q": "An import ran but some rows were skipped or errored. Where can the admin see why?",
    "o": [
     "The user's favorites",
     "The schema map",
     "The theme settings",
     "The import set run / transform history and import logs"
    ],
    "a": [
     3
    ],
    "e": "Import set runs and logs show inserted, updated, skipped and errored rows.",
    "src": "CertStack practice set"
   },
   {
    "id": "servicenow-csa-100",
    "s": "data",
    "q": "Why load data into an import set table before the target table?",
    "o": [
     "It provides a staging area to review and transform data before it affects real records",
     "It's faster to skip transformation",
     "It makes data public",
     "It replaces update sets"
    ],
    "a": [
     0
    ],
    "e": "Staging lets data be mapped, cleaned and validated before it reaches the target table.",
    "src": "CertStack practice set"
   }
  ]
 }
];

# Intelligent Buyer Requirement Collection Flow

## Goal
Transform the current rigid, step-by-step buyer questionnaire into a natural, intelligent conversation led by a "Senior Real Estate Agent" persona. The goal is to minimize friction, allow buyers to express needs in their own words, and efficiently gather all necessary requirements.

## User Experience Design

### 1. Initial Engagement (The "Open" Phase)
**Current**: AI asks "Where are you looking to buy?" (Rigid)
**New**: AI adopts a consultative approach.
*   **Agent**: "Hello! I'm your dedicated property specialist. To get started, could you tell me a bit about what you're looking for? (e.g., 'A 3-bedroom family home in Remuera under $2M')"
*   **User**: "I want a modern house in North Shore with a sea view."

### 2. Intelligent Gap Analysis (The "Discovery" Phase)
The AI analyzes the user's input to extract known data points and identify missing critical information.

**Example Scenario**:
*   **User Input**: "I want a modern house in North Shore with a sea view."
*   **Extracted**:
    *   Location: "North Shore"
    *   Features: "Modern", "Sea View"
*   **Missing Criticals**: Budget, Bedrooms, Bathrooms.

**AI Response Strategy**:
Instead of asking for everything at once, the AI prioritizes the most important missing piece, wrapping it in conversational context.
*   **Agent**: "The North Shore offers some spectacular sea views! To help me narrow down the best options for you, do you have a price range in mind?"

### 3. Iterative Refinement
The conversation continues dynamically.
*   **User**: "Around $1.5 million."
*   **Agent**: "Got it. And how many bedrooms and bathrooms would ideally suit your lifestyle?"

### 4. Optimization & Confirmation (The "Closing" Phase)
Once sufficient data is gathered, the AI presents a structured summary for verification.
*   **Agent**: "Thank you. I've put together a brief based on our chat. Please check if this looks right:"
    *   **Summary Card**:
        *   **Location**: North Shore
        *   **Budget**: ~$1.5M
        *   **Layout**: 3+ Bed, 2+ Bath (Inferred or asked)
        *   **Must-haves**: Sea View, Modern
    *   **Actions**: [Modify] [Confirm & Start Search]

## Technical Implementation

### 1. State Management Refactoring
Replace the linear `step` (1, 2, 3...) integer with a `conversationState` object:
```javascript
const [buyerState, setBuyerState] = useState({
  status: 'IDLE', // 'LISTENING', 'ANALYZING', 'CONFIRMING'
  collectedData: {
    location: null,
    budget: null,
    bedrooms: null,
    bathrooms: null,
    features: []
  },
  missingFields: ['location', 'budget', 'bedrooms']
});
```

### 2. Mock NLP Engine (`utils/requirementParser.js`)
Since we are running locally without a live LLM backend, we will implement a robust keyword/regex parser to simulate intelligence.
*   **Budget Parser**: Detects "$", "k", "m", numbers near "price", "budget".
*   **Bedroom/Bathroom Parser**: Detects "bed", "bdrm", "bath", "bth".
*   **Location Parser**: Matches against a list of major suburbs or assumes capitalized words in specific contexts are locations.

### 3. Dynamic Question Generator
A helper function that selects the next best question based on `missingFields`.
*   *If Location missing*: "First things first, which areas or suburbs are you interested in?"
*   *If Budget missing*: "To respect your time and search efficiently, what is your comfortable price range?"
*   *If Bed/Bath missing*: "How much space do you need? (e.g., number of bedrooms/bathrooms)"

### 4. Persona Injection
All static strings will be updated to reflect the "Senior Agent" persona—professional, encouraging, and concise.

## Verification Plan
1.  **Test Flow**: Start chat -> Enter partial info -> Verify AI asks for missing info -> Enter remaining info -> Verify Summary.
2.  **Edge Cases**: Enter all info at once ("3 bed 2 bath in Remuera for $2M"). AI should skip straight to Summary.
3.  **Correction**: Test the "Modify" button in the summary to ensure values can be corrected.

# RAG — Retrieval Augmented Generation

RAG is a technique where you give an LLM access to a private knowledge base (your documents, database, code) so it can answer questions about data it was never trained on.

## The RAG Architecture

```text
User Question
|
v
[1. Embed question into vector]
|
v
[2. Search vector DB for similar chunks]
|
v
[3. Retrieve top-K relevant chunks]
|
v
[4. Inject chunks into LLM prompt]
|
v
[5. LLM generates answer using context]
|
v
Answer (grounded in your documents)
```

## RAG Use Cases in Testing

- AI bot that answers "How do I test feature X?" using your test docs
- Auto-generate tests by querying your API specification documents
- Bug analysis bot that searches historical bug reports
- Test coverage assistant that knows your entire codebase

## Simple RAG Implementation

```ts
// Conceptual RAG pipeline in TypeScript
import OpenAI from "openai";

// Step 1: Store your documents as embeddings
async function embedDocument(text: string) {
const res = await openai.embeddings.create({
model: "text-embedding-3-small",
input: text,
});
return res.data[0].embedding; // 1536-dim vector
}

// Step 2: Find similar chunks (simplified)
function cosineSimilarity(a: number[], b: number[]) {
const dot = a.reduce((sum, ai, i) => sum + ai * b[i], 0);
const normA = Math.sqrt(a.reduce((s, v) => s + v*v, 0));
const normB = Math.sqrt(b.reduce((s, v) => s + v*v, 0));
return dot / (normA * normB);
}

// Step 3: Ask LLM with context
async function ragQuery(question: string, docs: string[]) {
const context = docs.join("\n\n");
const response = await openai.chat.completions.create({
model: "gpt-4o",
messages: [
{ role: "system", content: `Answer using only this context:\n${context}` },
{ role: "user", content: question }
]
});
return response.choices[0].message.content;
}
```

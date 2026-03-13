import OpenAI from "openai"
import { notionFormatterPrompt } from "../prompts/notionFormatterPrompt"

/**
 * Initialize OpenAI client
 */
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

/**
 * Sends raw notes to the AI model and
 * receives structured JSON describing Notion blocks.
 */
export async function formatNotesWithAI(rawNotes: string) {

  const response = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      {
        role: "system",
        content: notionFormatterPrompt
      },
      {
        role: "user",
        content: rawNotes
      }
    ]
  })

  const result = response.choices[0].message.content || ""

  /**
   * Remove markdown wrappers if the model returns:
   * ```json
   * ...
   * ```
   */
  const cleaned = result.replace(/```json|```/g, "")

  return JSON.parse(cleaned)
}
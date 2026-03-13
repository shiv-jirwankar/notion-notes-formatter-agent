/**
 * Load environment variables FIRST
 */
import dotenv from "dotenv"
dotenv.config()

import { formatNotesWithAI } from "./services/openaiService"
import { buildNotionBlocks } from "./utils/notionBlockBuilder"
import { sendBlocksToNotion } from "./services/notionService"
import { rawNote } from "./rawNotes/rawNote"

async function runAgent() {

  console.log("Formatting notes with AI...")

  /**
   * Step 1
   * AI analyzes raw notes
   */
  const aiBlocks = await formatNotesWithAI(rawNote)

  console.log("AI produced structured blocks")

  /**
   * Step 2
   * Convert AI structure → Notion blocks
   */
  const notionBlocks = buildNotionBlocks(aiBlocks)

  console.log("Converted to Notion blocks")

  /**
   * Step 3
   * Send blocks to Notion page
   */
  await sendBlocksToNotion(notionBlocks)

  console.log("Notes successfully added to Notion")
}

runAgent()
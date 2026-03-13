import { Client } from "@notionhq/client"

/**
 * Initialize Notion API client
 */
const notion = new Client({
  auth: process.env.NOTION_API_KEY
})

/**
 * Sends blocks to the Notion page
 */
export async function sendBlocksToNotion(blocks: any[]) {

  const pageId = process.env.NOTION_PAGE_ID

  if (!pageId) {
    throw new Error("NOTION_PAGE_ID not found in env")
  }

  await notion.blocks.children.append({
    block_id: pageId,
    children: blocks
  })
}
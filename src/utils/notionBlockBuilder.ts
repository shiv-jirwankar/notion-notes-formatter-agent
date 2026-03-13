/**
 * Converts simplified AI JSON
 * into official Notion API block format.
 */

export function buildNotionBlocks(aiBlocks: any[]) {

  return aiBlocks.map((block) => {

    if (block.type === "heading_1") {
      return {
        object: "block",
        type: "heading_1",
        heading_1: {
          rich_text: [{ type: "text", text: { content: block.text } }],
          color: block.color || "default"
        }
      }
    }

    if (block.type === "heading_2") {
      return {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [{ type: "text", text: { content: block.text } }],
          color: block.color || "default"
        }
      }
    }

    if (block.type === "paragraph") {
      return {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [{ type: "text", text: { content: block.text } }]
        }
      }
    }

    if (block.type === "bulleted_list_item") {
      return {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: block.text } }]
        }
      }
    }

    if (block.type === "callout") {
      return {
        object: "block",
        type: "callout",
        callout: {
          rich_text: [{ type: "text", text: { content: block.text } }],
          icon: { emoji: "💡" },
          color: block.color || "yellow"
        }
      }
    }

    return null
  }).filter(Boolean)
}
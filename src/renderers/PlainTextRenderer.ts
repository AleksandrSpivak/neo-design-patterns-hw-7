import { BaseRenderer } from "./BaseRenderer";

export class PlainTextRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    let decoration = '';
    if (level === 1) {
      decoration = '='.repeat(text.length);
    } else if (level === 2) {
      decoration = '-'.repeat(text.length);
    }
    return decoration ? `${text}\n${decoration}\n\n` : `${text}\n\n`;
  }

  renderParagraph(text: string): string {
    return `${text}\n\n`;
  }

  renderList(items: string[]): string {
    return items.map(item => `• ${item}`).join('\n') + '\n\n';
  }
}

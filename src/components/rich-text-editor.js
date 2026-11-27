import '@fzl/webcomponents-lit/rich-text-editor'
import { FzlLitRichTextEditor } from '@fzl/webcomponents-lit/rich-text-editor'
import { DescriptionSanitizer } from '../utils/html-sanitize.js'

/**
 * Editor de texto rico (WYSIWYG) baseado no componente do ecossistema FZL (<fzl-lit-rich-text-editor>),
 * com suporte nativo a formatação, tabelas responsivas e sanitização com DOMPurify.
 */
export class RichTextEditor extends FzlLitRichTextEditor {
  constructor() {
    super()
    this.sanitizer = (html) => DescriptionSanitizer.sanitize(html)
  }
}

if (!customElements.get('rich-text-editor')) {
  customElements.define('rich-text-editor', RichTextEditor)
}

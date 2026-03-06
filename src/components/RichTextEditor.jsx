'use client';

import { useRef, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import { Node, mergeAttributes } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import ListItem from '@tiptap/extension-list-item';
import { Table } from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableHeader from '@tiptap/extension-table-header';
import TableCell from '@tiptap/extension-table-cell';

const iconClass = 'w-[18px] h-[18px]';

const BoldIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 6h6a4 4 0 010 8H7zm0 8h8a4 4 0 010 8H7z" transform="scale(1 0.75) translate(0 -1.5)" />
  </svg>
);

const ItalicIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 4h4M10 20h4M15 4L9 20" />
  </svg>
);

const CodeIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l-4 3 4 3m8-6l4 3-4 3m-6 5l4-16" />
  </svg>
);

const H1Icon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6v12m8-12v12M4 12h8m5-6v12m0-6h3" />
  </svg>
);

const H2Icon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6v12m8-12v12M4 12h8m5-5a2 2 0 114 0c0 1.5-1.4 2.2-2.5 3.2-1.2 1-2.3 2-2.3 3.8h4.8" />
  </svg>
);

const BulletListIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="5" cy="7" r="1.2" fill="currentColor" />
    <circle cx="5" cy="12" r="1.2" fill="currentColor" />
    <circle cx="5" cy="17" r="1.2" fill="currentColor" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h10M9 12h10M9 17h10" />
  </svg>
);

const OrderedListIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 7h2V5M4 12h2m-2 5h2v2M9 7h10M9 12h10M9 17h10" />
  </svg>
);

const QuoteIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10H5a3 3 0 013-3m0 3v4H4v-4m12 0h-3a3 3 0 013-3m0 3v4h-4v-4" />
  </svg>
);

const UndoIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7H4v5m0-5l5 5m-5-5h9a7 7 0 010 14h-2" />
  </svg>
);

const RedoIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7h5v5m0-5l-5 5m5-5h-9a7 7 0 000 14h2" />
  </svg>
);

const ImageIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4-4a2 2 0 012.8 0L16 17m-2-2l1-1a2 2 0 012.8 0L20 16m-9-9h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const UploadIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0-12l-4 4m4-4l4 4" />
  </svg>
);

const TableIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="4" y="5" width="16" height="14" rx="1.5" strokeWidth={2} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 10h16M4 14h16M10 5v14M15 5v14" />
  </svg>
);

const AddColumnIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="4" y="6" width="12" height="12" rx="1.5" strokeWidth={2} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6v12M19 9v6M16 12h6" />
  </svg>
);

const AddRowIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="6" y="4" width="12" height="12" rx="1.5" strokeWidth={2} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 10h12M10 19h6M13 16v6" />
  </svg>
);

const DeleteColumnIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="4" y="6" width="12" height="12" rx="1.5" strokeWidth={2} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6v12M16.5 12h4.5" />
  </svg>
);

const DeleteRowIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="6" y="4" width="12" height="12" rx="1.5" strokeWidth={2} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 10h12M16.5 19h4.5" />
  </svg>
);

const DeleteTableIcon = () => (
  <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="4" y="5" width="12" height="10" rx="1.5" strokeWidth={2} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 10h12M10 5v10M17 17l4 4m0-4l-4 4" />
  </svg>
);

const ToolbarButton = ({ onClick, isActive, children, title, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    disabled={disabled}
    className={`p-2.5 rounded-xl border transition-all ${
      isActive
        ? 'bg-primary/15 text-primary border-primary/60 shadow-[0_0_16px_rgba(59,130,246,0.18)]'
        : 'text-muted-foreground border-border hover:text-foreground hover:border-accent/50 hover:bg-secondary'
    } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
  >
    {children}
  </button>
);

const ImageNode = Node.create({
  name: 'image',
  group: 'block',
  atom: true,
  draggable: true,
  selectable: true,

  addAttributes() {
    return {
      src: { default: null },
      alt: { default: '' },
      title: { default: null }
    };
  },

  parseHTML() {
    return [{ tag: 'img[src]' }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'img',
      mergeAttributes(
        {
          class: 'w-full h-auto rounded-lg my-4 border border-border/40'
        },
        HTMLAttributes
      )
    ];
  },

  addCommands() {
    return {
      setImage:
        (attributes) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: attributes
          });
        }
    };
  }
});

export default function RichTextEditor({ value, onChange, onUploadImage }) {
  const fileInputRef = useRef(null);
  const imageUrlInputRef = useRef(null);
  const [editorError, setEditorError] = useState('');
  const [editorSuccess, setEditorSuccess] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [showImageUrlInput, setShowImageUrlInput] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState('');

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        paragraph: {
          HTMLAttributes: {
            class: 'mb-4',
          },
        },
        bulletList: { keepMarks: true, keepAttributes: false },
        orderedList: { keepMarks: true, keepAttributes: false },
      }),
      BulletList.configure({ HTMLAttributes: { class: 'list-disc list-inside' } }),
      OrderedList.configure({ HTMLAttributes: { class: 'list-decimal list-inside' } }),
      ListItem,
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      ImageNode,
    ],
    content: value || '',
    onUpdate: ({ editor: tiptapEditor }) => {
      onChange(tiptapEditor.getHTML());
    },
    immediatelyRender: false,
  });

  const handleInsertImageByUrl = () => {
    if (!editor) return;
    const normalizedUrl = imageUrlInput.trim();
    if (!/^https?:\/\//i.test(normalizedUrl)) {
      setEditorSuccess('');
      setEditorError('Please enter a valid image URL starting with http:// or https://');
      return;
    }

    setEditorError('');
    setEditorSuccess('Image inserted successfully');
    editor.chain().focus().setImage({ src: normalizedUrl, alt: 'Article image' }).run();
    setImageUrlInput('');
    setShowImageUrlInput(false);
  };

  const handleUploadInlineImage = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !editor) return;

    if (!onUploadImage) {
      setEditorSuccess('');
      setEditorError('Image upload is not configured for this editor');
      return;
    }

    setEditorError('');
    setUploadingImage(true);
    try {
      const uploadedImageUrl = await onUploadImage(file);
      editor.chain().focus().setImage({ src: uploadedImageUrl, alt: file.name || 'Article image' }).run();
      setEditorSuccess('Image uploaded and inserted successfully');
    } catch (error) {
      setEditorSuccess('');
      setEditorError(error?.message || 'Failed to upload image');
    } finally {
      setUploadingImage(false);
    }
  };

  if (!editor) return null;

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card/90">
      <div className="bg-secondary/60 border-b border-border p-3 flex flex-wrap items-center gap-2">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          isActive={editor.isActive('bold')}
          title="Bold (Ctrl+B)"
        >
          <BoldIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          isActive={editor.isActive('italic')}
          title="Italic (Ctrl+I)"
        >
          <ItalicIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleCode().run()}
          isActive={editor.isActive('code')}
          title="Code"
        >
          <CodeIcon />
        </ToolbarButton>

        <div className="w-px h-7 bg-border" />

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          isActive={editor.isActive('heading', { level: 1 })}
          title="Heading 1"
        >
          <H1Icon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          isActive={editor.isActive('heading', { level: 2 })}
          title="Heading 2"
        >
          <H2Icon />
        </ToolbarButton>

        <div className="w-px h-7 bg-border" />

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          isActive={editor.isActive('bulletList')}
          title="Bullet List"
        >
          <BulletListIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          isActive={editor.isActive('orderedList')}
          title="Ordered List"
        >
          <OrderedListIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          isActive={editor.isActive('blockquote')}
          title="Quote"
        >
          <QuoteIcon />
        </ToolbarButton>

        <div className="w-px h-7 bg-border" />

        <ToolbarButton
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          title="Undo (Ctrl+Z)"
        >
          <UndoIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          title="Redo (Ctrl+Y)"
        >
          <RedoIcon />
        </ToolbarButton>

        <div className="w-px h-7 bg-border" />

        <ToolbarButton
          onClick={() =>
            editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
          }
          title="Insert Table"
        >
          <TableIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().addColumnBefore().run()}
          disabled={!editor.isActive('table')}
          title="Add Column Before"
        >
          <AddColumnIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().addRowAfter().run()}
          disabled={!editor.isActive('table')}
          title="Add Row After"
        >
          <AddRowIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().deleteColumn().run()}
          disabled={!editor.isActive('table')}
          title="Delete Column"
        >
          <DeleteColumnIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().deleteRow().run()}
          disabled={!editor.isActive('table')}
          title="Delete Row"
        >
          <DeleteRowIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().deleteTable().run()}
          disabled={!editor.isActive('table')}
          title="Delete Table"
        >
          <DeleteTableIcon />
        </ToolbarButton>

        <div className="w-px h-7 bg-border" />

        <ToolbarButton
          onClick={() => {
            setEditorError('');
            setEditorSuccess('');
            setShowImageUrlInput((prev) => !prev);
            setTimeout(() => imageUrlInputRef.current?.focus(), 0);
          }}
          title="Insert Image by URL"
        >
          <ImageIcon />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => fileInputRef.current?.click()}
          disabled={uploadingImage || !onUploadImage}
          title={onUploadImage ? 'Upload and Insert Image' : 'Image upload unavailable'}
        >
          <UploadIcon />
        </ToolbarButton>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleUploadInlineImage}
          className="hidden"
        />
      </div>

      {showImageUrlInput && (
        <div className="border-b border-border px-4 py-3 bg-background/80">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              ref={imageUrlInputRef}
              type="url"
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full px-3 py-2 rounded-lg border border-border bg-secondary focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleInsertImageByUrl}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Insert
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowImageUrlInput(false);
                  setImageUrlInput('');
                  setEditorError('');
                }}
                className="px-4 py-2 rounded-lg border border-border text-foreground hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {editorError && (
        <div className="px-4 py-2 text-xs text-destructive bg-destructive/10 border-b border-destructive/20">
          {editorError}
        </div>
      )}

      {editorSuccess && (
        <div className="px-4 py-2 text-xs text-green-700 bg-green-100 border-b border-green-200">
          {editorSuccess}
        </div>
      )}

      <div className="prose prose-invert max-w-none">
        <EditorContent
          editor={editor}
          className="min-h-96 p-6 bg-background/90 text-foreground focus:outline-none [&_.ProseMirror]:focus:outline-none [&_.ProseMirror]:min-h-96 [&_.ProseMirror_ul]:list-disc [&_.ProseMirror_ul]:list-inside [&_.ProseMirror_ol]:list-decimal [&_.ProseMirror_ol]:list-inside [&_.ProseMirror_h1]:text-3xl [&_.ProseMirror_h1]:font-bold [&_.ProseMirror_h1]:mt-4 [&_.ProseMirror_h1]:mb-2 [&_.ProseMirror_h2]:text-2xl [&_.ProseMirror_h2]:font-bold [&_.ProseMirror_h2]:mt-3 [&_.ProseMirror_h2]:mb-2 [&_.ProseMirror_blockquote]:border-l-4 [&_.ProseMirror_blockquote]:border-primary/60 [&_.ProseMirror_blockquote]:pl-4 [&_.ProseMirror_blockquote]:text-muted-foreground [&_.ProseMirror_blockquote]:italic [&_.ProseMirror_code]:bg-secondary/70 [&_.ProseMirror_code]:px-2 [&_.ProseMirror_code]:py-1 [&_.ProseMirror_code]:rounded [&_.ProseMirror_pre]:bg-secondary/70 [&_.ProseMirror_pre]:p-4 [&_.ProseMirror_pre]:rounded-lg [&_.ProseMirror_pre]:overflow-x-auto [&_.ProseMirror_img]:w-full [&_.ProseMirror_img]:h-auto [&_.ProseMirror_img]:rounded-lg [&_.ProseMirror_img]:my-4 [&_.ProseMirror_img]:border [&_.ProseMirror_img]:border-border/40 [&_.ProseMirror_table]:w-full [&_.ProseMirror_table]:border-collapse [&_.ProseMirror_table]:my-6 [&_.ProseMirror_table]:text-sm [&_.ProseMirror_td]:border [&_.ProseMirror_td]:border-border/40 [&_.ProseMirror_td]:px-3 [&_.ProseMirror_td]:py-2 [&_.ProseMirror_th]:border [&_.ProseMirror_th]:border-border/50 [&_.ProseMirror_th]:px-3 [&_.ProseMirror_th]:py-2 [&_.ProseMirror_th]:font-semibold [&_.ProseMirror_th]:bg-secondary/70"
        />
      </div>
    </div>
  );
}

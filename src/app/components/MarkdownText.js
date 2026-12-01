import ReactMarkdown from 'react-markdown'

export default function MarkdownText({ children, className = '', components }) {
    return (
        <div className={`markdown-text ${className}`}>
            <ReactMarkdown components={components}>{children}</ReactMarkdown>
        </div>
    )
}

import ReactMarkdown from 'react-markdown'

export default function MarkdownText({ children, className = '' }) {
    return (
        <div className={`markdown-text ${className}`}>
            <ReactMarkdown>{children}</ReactMarkdown>
        </div>
    )
}

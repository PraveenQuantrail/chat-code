import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { LuCopy } from "react-icons/lu";
import { motion } from "framer-motion";

export default function BotMDComponent({ message }) {

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
    };

    const content = typeof message === "string" ? message : JSON.stringify(message, null, 2);

    return (

        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
                code({ node, inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || "");
                    const codeContent = String(children).replace(/\n$/, "");

                    if (!inline && match) {
                        return (
                            <div style={{ position: "relative", marginBottom: "12px" }}>
                                <button
                                    title="copy"
                                    onClick={() => copyToClipboard(codeContent)}
                                    className="flex items-center absolute right-[8px] top-[8px] bg-gray-200 border-0 rounded-md py-2 px-2 text-xs"
                                >
                                    <LuCopy className="mr-1" /> copy
                                </button>
                                <SyntaxHighlighter
                                    style={oneLight}
                                    language={match[1]}
                                    PreTag="div"
                                    {...props}
                                >
                                    {codeContent}
                                </SyntaxHighlighter>
                            </div>
                        );
                    }

                    return (
                        <code
                            style={{
                                backgroundColor: "#eee",
                                borderRadius: "3px",
                                padding: "2px 4px",
                                fontSize: "0.9em",
                            }}
                            {...props}
                        >
                            {children}
                        </code>
                    );
                },
                table({ children }) {
                    return (
                        <motion.div
                            style={{ overflowX: "auto", margin: "10px 0" }}
                            className="border border-gray-300 rounded-lg overflow-hidden shadow-sm mb-3 overflow-x-auto bg-white">
                            <table

                                className="min-w-full divide-y divide-gray-200"
                            >
                                {children}
                            </table>
                        </motion.div>
                    );
                },
                tr({ children }) {
                    return (
                        <tr className="hover:bg-gray-100">{children}</tr>
                    )
                },
                thead({ children }) {
                    return (
                        <thead className="bg-gray-50">
                            {children}
                        </thead>
                    )
                },
                th({ children }) {
                    return (
                        <th
                            style={{ overflowWrap: 'anywhere' }}
                            className="px-3 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b border-gray-300 bg-gray-50/80 whitespace-normal break-words"
                        >
                            {children}
                        </th>
                    );
                },
                td({ children }) {
                    return (
                        <td
                            className="px-4 py-3 text-sm text-gray-700 whitespace-normal border-b border-gray-200 break-words"
                            style={{ overflowWrap: 'anywhere' }}
                        >
                            {children}
                        </td>
                    );
                },
            }}
        >
            {content}
        </ReactMarkdown>

    );
}
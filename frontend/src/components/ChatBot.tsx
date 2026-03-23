import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { MessageSquare, X } from "lucide-react";

interface ChatMessage {
  user: string;
  bot: string;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const sendMessage = async () => {
    if (!message) return;

    const res = await axios.get(
      `http://localhost:8000/chatbot?query=${message}`
    );

    setChat([...chat, { user: message, bot: res.data.response }]);
    setMessage("");
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all flex items-center justify-center z-50 animate-fade-in"
        >
          <MessageSquare className="h-6 w-6" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[350px] h-[500px] bg-card border border-border rounded-xl shadow-2xl flex flex-col z-50 animate-fade-in overflow-hidden">
          <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Crime Help Assistant
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
            {chat.length === 0 && (
              <div className="text-center text-muted-foreground text-xs mt-10">
                Ask me anything about reporting crimes or getting help.
              </div>
            )}
            {chat.map((c, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-end">
                  <div className="bg-primary text-primary-foreground px-3 py-2 rounded-lg max-w-[85%] text-xs shadow-sm">
                    {c.user}
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-muted text-foreground px-3 py-2 rounded-lg max-w-[85%] text-xs shadow-sm border border-border">
                    {c.bot}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t border-border bg-card flex gap-2">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about crime..."
              className="flex-1 px-3 py-2 rounded-md border border-input bg-background text-xs ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
            />
            <button
              onClick={sendMessage}
              className="inline-flex items-center justify-center rounded-md text-xs font-semibold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-3"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

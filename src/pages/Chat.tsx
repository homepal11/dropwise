import { useState, useEffect, useRef } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Send, Wifi } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { supabase } from "../lib/supabase";

const Chat = () => {
  const { user: currentUser } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [isConnected, setIsConnected] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      const { data, error } = await supabase
        .from("chat_messages")
        .select("*")
        .order("created_at", { ascending: true })
        .limit(100);
      
      if (!error && data) setMessages(data);
    };

    fetchMessages();

    const channel = supabase
      .channel("global-chat")
      .on("postgres_changes", 
        { event: "INSERT", schema: "public", table: "chat_messages" }, 
        (payload) => {
          setMessages((prev) => [...prev, payload.new]);
        }
      )
      .subscribe((status) => {
        setIsConnected(status === "SUBSCRIBED");
      });

    return () => { supabase.removeChannel(channel); };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !currentUser) return;

    const newMessage = {
      text: input.trim(),
      user_id: currentUser.id,
      user_name: currentUser.name,
    };

    const { error } = await supabase.from("chat_messages").insert([newMessage]);
    if (error) console.error("Error:", error.message);
    else setInput("");
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col h-[calc(100vh-140px)] max-w-4xl mx-auto w-full gap-4 p-2">
        <div className="flex justify-between items-center px-2">
          <div className="flex items-center gap-3">
            <Wifi size={20} className={isConnected ? "text-primary" : "text-red-500"} />
            <h1 className="text-xl font-bold">Общий чат Dropwise</h1>
          </div>
        </div>

        <div className="flex-1 bg-white/80 backdrop-blur-md rounded-[2rem] border shadow-xl flex flex-col overflow-hidden">
          <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.map((msg) => {
              const isMe = msg.user_id === currentUser?.id;
              return (
                <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl ${isMe ? "bg-primary text-white" : "bg-slate-100"}`}>
                    {!isMe && <p className="text-[10px] font-bold opacity-50 uppercase">{msg.user_name}</p>}
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <form onSubmit={sendMessage} className="p-4 bg-white border-t flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Сообщение..."
              className="flex-1 bg-slate-50 rounded-2xl px-5 py-3 outline-none"
            />
            <Button type="submit" disabled={!input.trim()}><Send size={18} /></Button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Chat;
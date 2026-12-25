import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Icon from "../components/ui/Icon";
import ConversationListItem from "../features/messaging/components/ConversationListItem";
import ChatBubble from "../features/messaging/components/ChatBubble";

// Placeholder — swap for a GET /api/messages/conversations call once the
// messaging API and websocket layer exist.
const conversations = [
  {
    id: "1",
    name: "Sarah Jenkins",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    lastMessage: "Is the room still available for next month?",
    time: "10:42 AM",
    online: true,
  },
  {
    id: "2",
    name: "Michael Chen",
    lastMessage: "I'd love to schedule a viewing!",
    time: "Yesterday",
    unreadCount: 2,
  },
  {
    id: "3",
    name: "Downtown Loft Mgmt",
    lastMessage: "Your application has been received.",
    time: "Mon",
  },
];

const messagesByConversation = {
  1: [
    { id: 1, text: "Hi there! I saw your listing for the room in Westside.", time: "10:30 AM", isOwn: false },
    { id: 2, text: "Is the room still available for next month?", time: "10:31 AM", isOwn: false },
    { id: 3, text: "Hello! Yes, it is still available. Would you like to schedule a time to come see it?", time: "10:35 AM", isOwn: true, seen: true },
  ],
};

export default function Messages() {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const [draft, setDraft] = useState("");

  const activeId = conversationId ?? conversations[0].id;
  const activeConversation = conversations.find((c) => c.id === activeId);
  const messages = messagesByConversation[activeId] ?? [];

  return (
    <div className="flex h-[calc(100dvh-64px-64px)] md:h-[calc(100dvh-64px)] max-w-container-max mx-auto md:border-x border-outline-variant">
      {/* Conversation list */}
      <aside className={`w-full md:w-80 lg:w-96 border-r border-outline-variant flex-col ${conversationId ? "hidden md:flex" : "flex"}`}>
        <div className="p-4 border-b border-outline-variant/20">
          <div className="relative">
            <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              className="w-full bg-surface-container-high border-none rounded-full py-2 pl-10 pr-4 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary focus:outline-none"
              placeholder="Search messages..."
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((c) => (
            <ConversationListItem
              key={c.id}
              name={c.name}
              avatar={c.avatar}
              lastMessage={c.lastMessage}
              time={c.time}
              unreadCount={c.unreadCount}
              active={c.id === activeId}
              onClick={() => navigate(`/messages/${c.id}`)}
            />
          ))}
        </div>
      </aside>

      {/* Active thread */}
      {activeConversation && (
        <section className={`flex-1 flex-col bg-surface ${conversationId ? "flex" : "hidden md:flex"}`}>
          <header className="flex items-center gap-4 p-4 border-b border-outline-variant bg-surface-charcoal/80 backdrop-blur-md">
            <button onClick={() => navigate("/messages")} className="md:hidden text-on-surface-variant">
              <Icon name="arrow_back" />
            </button>
            <div className="relative">
              {activeConversation.avatar ? (
                <img src={activeConversation.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant font-headline-sm">
                  {activeConversation.name[0]}
                </div>
              )}
              {activeConversation.online && (
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-verified-green rounded-full border-2 border-surface-charcoal" />
              )}
            </div>
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface leading-tight">{activeConversation.name}</h2>
              {activeConversation.online && <p className="font-label-sm text-label-sm text-primary">Online</p>}
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 flex flex-col">
            {messages.map((m) => (
              <ChatBubble key={m.id} {...m} avatar={activeConversation.avatar} />
            ))}
          </div>

          <footer className="p-4 bg-surface-charcoal border-t border-outline-variant/20">
            <div className="flex items-end gap-2 bg-surface-container-high border border-outline-variant rounded-xl p-2 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
              <button aria-label="Attach" className="p-2 text-on-surface-variant hover:text-primary transition-colors">
                <Icon name="add_circle" />
              </button>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={1}
                placeholder="Type a message..."
                className="w-full bg-transparent border-none text-on-surface placeholder-on-surface-variant font-body-md text-body-md focus:ring-0 resize-none py-2"
              />
              <button
                aria-label="Send"
                disabled={!draft.trim()}
                className="p-3 bg-secondary text-on-secondary rounded-lg hover:bg-sunset-orange transition-colors disabled:opacity-40 flex items-center justify-center"
              >
                <Icon name="send" filled />
              </button>
            </div>
          </footer>
        </section>
      )}
    </div>
  );
}

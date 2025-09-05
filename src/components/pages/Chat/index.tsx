import classNames from 'classnames';
import { useSelector } from 'react-redux';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Dropdown, Empty, Input, Splitter } from 'antd';
import { EllipsisOutlined, SendOutlined } from '@ant-design/icons';

import Button from '@/components/common/Button';
import ChatHistory from './component/ui/ChatHistory';
import LogoAgent from '@/assets/ai-agent/logo-agent.jpg';

import NewChat from '@/assets/ai-agent/new-chat.svg';
import EndChat from '@/assets/ai-agent/end-chat.svg';
import RecentChat from '@/assets/ai-agent/recent-chat.svg';

import type { MenuProps } from 'antd/lib';
import type { RootState } from '@/redux';
import { useMessageHistory, type MessageHistory } from './component/hooks/useMessageHistory';
import { ENDPOINT_SEND_MESSAGE_PROD } from '@/config/constants';
import { useDevice } from '@/hooks/useDevice';
import './Chat.scss';

const MENU_CHAT = {
  START_A_NEW_CHAT: 'START_A_NEW_CHAT',
  VIEW_RECENT_CHAT: 'VIEW_RECENT_CHAT',
  VIEW_RECENT_MESSAGE: 'VIEW_RECENT_MESSAGE',
  END_CHAT: 'END_CHAT',
} as const;

export type MENU_CHAT = (typeof MENU_CHAT)[keyof typeof MENU_CHAT];

const getDefaultMessages = (chatId: number | null): MessageHistory[] => [
  {
    id: Date.now(),
    chat_id: chatId,
    sender: 'bot',
    text: '👋 Hi! I am your AI Agent, ask me anything!',
    created_at: new Date().toISOString(),
  },
  {
    id: Date.now() + 1,
    chat_id: chatId,
    sender: 'bot',
    text: 'By the way, you can create an agent like me for your website! 😮',
    created_at: new Date().toISOString(),
  },
];

export default function Chat() {
  const { isMobile } = useDevice();

  const chatWindowRef = useRef<HTMLDivElement | null>(null);
  const { user } = useSelector((state: RootState) => state.auth);
  const [input, setInput] = useState<string>('');
  const [chatId, setChatId] = useState<number | null>(null);
  const [messages, setMessages] = useState<MessageHistory[]>([]);
  const [isBotTyping, setIsBotTyping] = useState<boolean>(false);
  const [menuChatCurrent, setMenuChatCurrent] = useState<MENU_CHAT>(MENU_CHAT.START_A_NEW_CHAT);

  const { data, loading } = useMessageHistory(chatId, !!user, menuChatCurrent);

  useEffect(() => {
    if (data) {
      const defaultMessages = getDefaultMessages(chatId);
      setMessages([...defaultMessages, ...data]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTo({
        top: chatWindowRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const createMessage = useCallback(
    (chatId: number | null, sender: 'user' | 'bot', text: string): MessageHistory => {
      return {
        id: Date.now(),
        chat_id: chatId,
        sender,
        text,
        created_at: new Date().toISOString(),
      };
    },
    [],
  );

  const sendMessage = useCallback(async () => {
    if (!input.trim()) return;

    const userMessage = createMessage(chatId, 'user', input);
    setMessages((prev) => [...prev, userMessage]);
    setIsBotTyping(true);
    setInput('');

    try {
      const res = await fetch(ENDPOINT_SEND_MESSAGE_PROD, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          chat_id: chatId,
          sender: 'user',
          user_id: user?.user_chat_id,
        }),
      });

      const data = await res.json();

      if (chatId === null) {
        setChatId(data.chat_id);
      }

      if (data.message === 'Error in workflow') {
        const errorMessage = createMessage(
          chatId,
          'bot',
          'Có lỗi trong workflow, vui lòng thử lại',
        );
        setMessages((prev) => [...prev, errorMessage]);
        return;
      }

      const botMessage = createMessage(chatId, 'bot', data.reply);
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      const errorMessage = createMessage(chatId, 'bot', 'Lỗi kết nối server');
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsBotTyping(false);
    }
  }, [input, chatId, user, createMessage]);

  const formatMessageContent = (text: string) => {
    return text?.split('\n').map((line) => (
      <span key={line}>
        {line}
        <br />
      </span>
    ));
  };

  const formatMessageAgent = useCallback((msg: MessageHistory, index: number) => {
    const isUser = msg.sender === 'user';

    return (
      <div key={index} className={`message-row ${isUser ? 'user' : 'bot'}`}>
        {!isUser && <div className="avatar">🤖</div>}
        <div className="bubble">{formatMessageContent(msg.text)}</div>
        {isUser && <div className="avatar">🧑</div>}
      </div>
    );
  }, []);

  const items: MenuProps['items'] = useMemo(
    () => [
      {
        label: 'Start a new chat',
        key: MENU_CHAT.START_A_NEW_CHAT,
        disabled: messages.length === 2 && menuChatCurrent === 'START_A_NEW_CHAT',
        icon: <NewChat width={20} height={20} />,
        onClick: () => {
          setChatId(null);
          setMessages(getDefaultMessages(null));
          setMenuChatCurrent(MENU_CHAT.START_A_NEW_CHAT);
        },
      },
      {
        label: 'End chat',
        key: MENU_CHAT.END_CHAT,
        disabled: messages.length === 0 || menuChatCurrent === 'VIEW_RECENT_CHAT',
        icon: <EndChat width={20} height={20} />,
        onClick: () => {
          setChatId(null);
          setMessages(getDefaultMessages(null));
          setMenuChatCurrent(MENU_CHAT.START_A_NEW_CHAT);
        },
      },
      {
        label: 'View recent chats',
        key: MENU_CHAT.VIEW_RECENT_CHAT,
        disabled: menuChatCurrent === 'VIEW_RECENT_CHAT',
        icon: <RecentChat width={20} height={20} />,
        onClick: () => {
          setChatId(null);
          setMessages(getDefaultMessages(null));
          setMenuChatCurrent(MENU_CHAT.VIEW_RECENT_CHAT);
        },
      },
    ],
    [messages, menuChatCurrent],
  );

  const renderTypingIndicator = () => (
    <div className="message-row bot">
      <div className="avatar">🤖</div>
      <div className="bubble typing">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );

  const content = (
    <div className="chatbot">
      <div className="header">
        <img className="header-logo" width={38} height={38} src={LogoAgent} alt="" />
        <div className="header-content">
          <span className="title">Chat AI Agent</span>
          <div className="beta">Beta</div>
        </div>
        <Dropdown menu={{ items }} trigger={['click']} placement="bottomLeft">
          <Button className="more-icon" color="default" shape="circle" variant="filled">
            <EllipsisOutlined />
          </Button>
        </Dropdown>
      </div>

      <div
        ref={chatWindowRef}
        className={classNames('chat-window', {
          'chat-view-recent': menuChatCurrent === 'VIEW_RECENT_CHAT',
        })}
      >
        {menuChatCurrent === MENU_CHAT.VIEW_RECENT_CHAT && (
          <ChatHistory
            onClick={(id) => {
              setChatId(id);
              setMenuChatCurrent(MENU_CHAT.VIEW_RECENT_MESSAGE);
            }}
          />
        )}

        {menuChatCurrent === MENU_CHAT.START_A_NEW_CHAT &&
          (messages.length === 0 && !loading ? (
            <Empty description="No messages yet" />
          ) : (
            <>
              {messages.map((m, i) => formatMessageAgent(m, i))}
              {isBotTyping && renderTypingIndicator()}
            </>
          ))}

        {menuChatCurrent === MENU_CHAT.VIEW_RECENT_MESSAGE &&
          (messages.length === 0 && !loading ? (
            <Empty description="No recent messages" />
          ) : (
            <>
              {messages.map((m, i) => formatMessageAgent(m, i))}
              {isBotTyping && renderTypingIndicator()}
            </>
          ))}
      </div>
      <div
        className={classNames('chat-input', {
          'chat-input__view-recent': menuChatCurrent === 'VIEW_RECENT_CHAT',
        })}
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Messages..."
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          suffix={<SendOutlined style={{ fontSize: 20 }} onClick={sendMessage} />}
        />
      </div>
    </div>
  );

  return isMobile ? (
    <div className="chat-wrap">{content}</div>
  ) : (
    <Splitter className="splitter-wrap">
      <Splitter.Panel defaultSize="20%" min="20%" max="30%"></Splitter.Panel>
      <Splitter.Panel>
        <div className="chat-wrap">{content}</div>
      </Splitter.Panel>
      <Splitter.Panel defaultSize="20%" min="20%" max="30%"></Splitter.Panel>
    </Splitter>
  );
}

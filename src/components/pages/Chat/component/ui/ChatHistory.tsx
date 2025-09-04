import dayjs from 'dayjs';
import { Avatar, List } from 'antd';
import { useSelector } from 'react-redux';
import type { RootState } from '@/redux';
import { useChatHistory, type ChatHistory } from '../hooks/useChatHistory';
import CustomName from '@/components/common/CustomName';
import LogoAgent from '@/assets/ai-agent/logo-agent.jpg';

import '../../Chat.scss';

interface Props {
  onClick: (id: number) => void;
}

export default function ChatHistory({ onClick }: Readonly<Props>) {
  const { user } = useSelector((state: RootState) => state.auth);
  const { data, loading } = useChatHistory(user?.user_chat_id ?? 0, true);

  const isEmptyObjectArray = (arr: ChatHistory[]): boolean => {
    if (!Array.isArray(arr) || arr.length === 0) return false;
    return arr.every(
      (item) => typeof item === 'object' && item !== null && Object.keys(item).length === 0,
    );
  };

  return (
    <List
      className="list-history-chat"
      itemLayout="horizontal"
      dataSource={!isEmptyObjectArray(data) ? data : []}
      loading={loading}
      renderItem={(item) => (
        <List.Item onClick={() => onClick(item.id)}>
          <List.Item.Meta
            title={<CustomName name={item.title} />}
            avatar={<Avatar src={LogoAgent} />}
            description={dayjs(item.created_at).format('HH:mm:ss DD/MM/YYYY')}
          />
        </List.Item>
      )}
    />
  );
}

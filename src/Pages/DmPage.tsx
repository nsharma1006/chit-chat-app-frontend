
import { Link } from 'react-router';
import { useUsers } from '../SocketProvider'


const DmPage = () => {
  const users = useUsers();

  return (
    <div className="flex h-full bg-transparent pt-20 pb-10 px-10">
      <div className="bg-primary1 h-full flex flex-1 flex-col overflow-auto scrollbar-none rounded-xl border-2 border-black">
        {users?.map((u) => (
          <Link
          to={`/app/dm/${u.username}`  }
          replace={true}
            key={u._id}
            className="px-5 py-4 border-b border-gray-700 cursor-pointer hover:bg-secondary1"
          >
            <div>{u.username}</div>
            <div className="text-sm text-gray-400">{u._id}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default DmPage;
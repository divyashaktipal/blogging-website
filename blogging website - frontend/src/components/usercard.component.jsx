const UserCard = ({ user, onFollow }) => {
  const [isFollowing, setIsFollowing] = React.useState(false);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    onFollow?.();
  };

  return (
    <div className="bg-white rounded-lg p-6 border border-grey text-center">
      <img
        src={user.image || 'https://via.placeholder.com/100x100?text=User'}
        alt={user.name}
        className="w-24 h-24 rounded-full mx-auto mb-4"
      />
      <h3 className="font-medium text-lg mb-2">{user.name}</h3>
      <p className="text-sm text-dark-grey mb-4">{user.bio}</p>
      <div className="flex gap-4 text-center mb-4 text-sm">
        <div>
          <p className="font-bold">{user.blogs}</p>
          <p className="text-dark-grey">Blogs</p>
        </div>
        <div>
          <p className="font-bold">{user.followers}</p>
          <p className="text-dark-grey">Followers</p>
        </div>
      </div>
      <button
        onClick={handleFollow}
        className={`w-full py-2 rounded-lg font-medium transition-colors ${
          isFollowing
            ? 'bg-grey text-black border border-grey'
            : 'bg-black text-white hover:bg-opacity-80'
        }`}
      >
        {isFollowing ? 'Following' : 'Follow'}
      </button>
    </div>
  );
};

export default UserCard;

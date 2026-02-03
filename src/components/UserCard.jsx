export default function UserCard({ user }) {
  return (
    <div
      className="w-56 bg-white rounded-2xl p-5 text-center shadow-lg 
                 hover:shadow-2xl hover:-translate-y-2 
                 transition duration-300 cursor-pointer"
    >
      <img
        src={user.image}
        alt={user.firstName}
        className="w-24 h-24 mx-auto rounded-full mb-3 border-4 border-purple-500"
      />

      <h3 className="text-lg font-bold text-gray-800">
        {user.firstName} {user.lastName}
      </h3>

      <p className="text-gray-600">Age: {user.age}</p>
      <p className="text-gray-600 capitalize">Gender: {user.gender}</p>
    </div>
  );
}

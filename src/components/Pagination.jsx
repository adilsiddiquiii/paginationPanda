import axios from "axios";
import { useEffect, useState } from "react";
import UserCard from "./UserCard";

export default function Pagination() {
  const [tableData, setTableData] = useState([]);
  const [currPage, setCurrPage] = useState(1);
  const rowsPerPage = 10;

  const indexOfLastItem = currPage * rowsPerPage;
  const indexOfFirstItem = indexOfLastItem - rowsPerPage;
  const currentItems = tableData.slice(indexOfFirstItem, indexOfLastItem);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await axios.get("https://dummyjson.com/users");
      setTableData(res.data.users);
    };
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-8">
      <h1 className="text-center text-4xl font-bold text-white mb-10">
        Pagination
      </h1>

      <div className="flex flex-wrap justify-center gap-6">
        {currentItems.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      <div className="flex justify-center items-center gap-6 mt-10">
        <button
          onClick={() => setCurrPage(currPage - 1)}
          disabled={currPage === 1}
          className="px-6 py-2 rounded-full bg-white/20 text-white font-semibold
                     hover:bg-white hover:text-purple-600 transition
                     disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ⬅ Prev
        </button>

        <span className="text-white font-semibold text-lg">
          Page {currPage}
        </span>

        <button
          onClick={() => setCurrPage(currPage + 1)}
          disabled={indexOfLastItem >= tableData.length}
          className="px-6 py-2 rounded-full bg-white/20 text-white font-semibold
                     hover:bg-white hover:text-purple-600 transition
                     disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

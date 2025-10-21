"use client";

import React, { useEffect, useMemo, useState } from "react";
import { deleteComment, updateComment, addComment } from "./actions";
import { Comment, Filter } from "../../types/dashboard";
import {
  Trash2,
  Pencil,
  ChevronLeft,
  ChevronRight,
  Plus,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
} from "lucide-react";
import { useRouter } from "next/navigation";
import useDebounce from "@/hooks/useDebounce";

export default function CommentItem({ comments }: { comments: Comment[] }) {
  const router = useRouter();
  const [filters, setFilter] = useState<Filter>(() => {
    const storedFilter = localStorage.getItem("filters");
    if (storedFilter) return JSON.parse(storedFilter);
    return {
      sortCol: null,
      sortDir: null,
      searchText: "",
      pageSize: 20,
      page: 1,
    };
  });
  const debouncedSearchText = useDebounce(filters.searchText, 2000);

  const filteredList = useMemo(() => {
    let temp: Comment[] = [...comments];
    if (filters.searchText !== "") {
      temp = temp.filter((comment) => {
        const text = filters.searchText.toLowerCase();
        return (
          comment.body.toLowerCase().includes(text) ||
          comment.user.fullName.toLowerCase().includes(text)
        );
      });
    }
    return temp.sort((a, b) => {
      let aVal: any;
      let bVal: any;
      if (filters.sortCol == "id") {
        aVal = a.id;
        bVal = b.id;
      }
      if (filters.sortCol === "body") {
        aVal = a.body.toLowerCase();
        bVal = b.body.toLowerCase();
      }
      if (filters.sortCol == "fullName") {
        aVal = a.user.fullName.toLowerCase();
        bVal = b.user.fullName.toLowerCase();
      }
      if (aVal < bVal) return filters.sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return filters.sortDir === "asc" ? 1 : -1;
      return 0;
    });
  }, [comments, filters.sortCol, filters.sortDir,debouncedSearchText]);

  const handleSort = (sortType: typeof filters.sortCol) => {
    if (sortType === filters.sortCol) {
      if (filters.sortDir === "asc")
        setFilter((prev) => ({ ...prev, sortDir: "dsc" }));
      else if (filters.sortDir === "dsc")
        setFilter((prev) => ({ ...prev, sortDir: null, sortCol: null }));
    } else
      setFilter((prev) => ({ ...prev, sortDir: "asc", sortCol: sortType }));
  };

  useEffect(() => {
    localStorage.setItem("filters", JSON.stringify(filters));
  }, [filters]);

  const handleDelete = async (comment: Comment) => {
    const response = await deleteComment(comment.id);
    if (response.success) console.log(response.obj);
  };

  const handleUpdate = async () => {
    const response = await updateComment(1, "updated comment");
    if (response.success) console.log(response.obj);
  };

  const handleAdd = async () => {
    const response = await addComment(1, "added comment", 1);
    if (response.success) console.log(response.obj);
  };

  const totalPages = Math.ceil(filteredList.length / filters.pageSize);
  const paginatedList: Comment[] = useMemo(() => {
    return filteredList.slice(
      (filters.page - 1) * filters.pageSize,
      filters.page * filters.pageSize
    );
  }, [filters.page, filteredList, filters.pageSize]);

  const showIcon = (button: string) => {
    if (button === filters.sortCol) {
      if (filters.sortDir === "asc") return <ChevronDown size={16} />;
      else if (filters.sortDir === "dsc") return <ChevronUp size={16} />;
    }
    return <ChevronsUpDown size={16} className="text-gray-400" />;
  };

  return (
    <div className="flex flex-col items-center w-full my-5">
      <button onClick={() => router.push("/demo")}>Click Me</button>
      <div className="flex flex-col items-center w-[60%] border border-blue-300 p-6 rounded-xl gap-6">
        {/* -----------------------------------Header------------------------------------------------ */}
        <div className="flex justify-between w-full items-center">
          <div className="flex flex-col">
            <span className="font-semibold text-3xl text-gray-700">
              Comments
            </span>
            <span className="text-gray-500">Manage all user comments</span>
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-blue-700 px-5 py-3 text-white rounded-xl text-md cursor-pointer font-semibold"
          >
            <Plus />
            <span>Add Comment</span>
          </button>
        </div>
        {/* -------------------------Filter-Options---------------------------------------------- */}
        <div className="flex justify-between w-full">
          <div className="flex gap-2">
            <button
              onClick={() => handleSort("id")}
              className="gap-1 flex items-center text-sm text-gray-700 border-gray-600 rounded-md p-1 px-2 bg-gray-200 hover:bg-gray-300 hover:cursor-pointer"
            >
              Sort by Id
              {showIcon("id")}
            </button>
            <button
              onClick={() => handleSort("body")}
              className="gap-1 flex items-center text-sm text-gray-700 border-gray-600 rounded-md p-1 px-2 bg-gray-200 hover:bg-gray-300 hover:cursor-pointer"
            >
              Sort by Comment
              {showIcon("body")}
            </button>
            <button
              onClick={() => handleSort("fullName")}
              className="gap-1 flex items-center text-sm text-gray-700 border-gray-600 rounded-md p-1 px-2 bg-gray-200 hover:bg-gray-300 hover:cursor-pointer"
            >
              Sort by Name
              {showIcon("fullName")}
            </button>
          </div>
          <input
            placeholder="Enter your text..."
            className="px-1 outline-none rounded-md border-gray-500 border focus:border-blue-300 focus:border-2"
            onChange={(e) =>
              setFilter((prev) => ({
                ...prev,
                searchText: e.target.value,
                page: 1,
              }))
            }
            value={filters.searchText}
          />
        </div>
        {/* --------------------------------------Table------------------------------------------------- */}
        <table className="w-full table-fixed mb-3 border-spacing-y-2 border-separate">
          <thead>
            <tr>
              <th className="text-gray-600 w-1/10">S. No.</th>
              <th className="text-gray-600 w-6/10 text-left">Comment</th>
              <th className="text-gray-600 w-3/10">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.map((comment) => (
              <tr key={comment.id}>
                <td className="w-1/10 text-center">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-blue-500 font-semibold">
                    {comment.id}
                  </span>
                </td>
                <td className="w-6/10 ">
                  <div className="text-gray-700">
                    {comment.body}
                    <br />
                    <span className="text-gray-400 text-xs">
                      by {comment.user.fullName}
                    </span>
                  </div>
                </td>
                <td className="w-3/10 text-center">
                  <div className="flex w-full justify-center gap-20">
                    <div
                      onClick={handleUpdate}
                      className="relative group bg-emerald-100 text-emerald-400 p-2 rounded-md cursor-pointer"
                    >
                      <Pencil size={18} />
                      <span className="text-sm absolute opacity-0 group-hover:opacity-100 bg-white text-gray-500 left-1/2 -translate-x-1/2 top-9">
                        Update
                      </span>
                    </div>
                    <div
                      onClick={() => handleDelete(comment)}
                      className="relative group bg-red-100 text-red-400 p-2 rounded-md cursor-pointer"
                    >
                      <Trash2 size={18} />
                      <span className="text-sm absolute opacity-0 group-hover:opacity-100 bg-white text-gray-500 left-1/2 -translate-x-1/2 top-9">
                        Delete
                      </span>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* -------------------------------------Pagination--------------------------------------- */}
        {/* <div className="flex items-center justify-between px-8 w-full">
          <div className="text-sm text-gray-600">
            Showing{" "}
            <span className="font-semibold">
              {(filters.page - 1) * filters.pageSize + 1}
            </span>{" "}
            to{" "}
            <span className="font-semibold">
              {Math.min(filters.page * filters.pageSize, filteredList.length)}
            </span>{" "}
            of <span className="font-semibold">{filteredList.length} </span>
            comments
          </div>
          <div className="flex items-center gap-6 mt-2">
            <button
              disabled={filters.page === 1}
              onClick={() =>
                setFilter((prev) => ({ ...prev, page: prev.page - 1 }))
              }
              className="cursor-pointer disabled:cursor-not-allowed border p-1.5 rounded-lg border-gray-400 hover:bg-gray-300 disabled:hover:bg-white"
            >
              <ChevronLeft size={22} className="text-gray-600" />
            </button>
            <span className="text-gray-700">
              {filters.page}/{totalPages}
            </span>
            <button
              disabled={filters.page === totalPages}
              onClick={() =>
                setFilter((prev) => ({ ...prev, page: prev.page + 1 }))
              }
              className="cursor-pointer disabled:cursor-not-allowed border p-1.5 rounded-lg border-gray-400 hover:bg-gray-300 disabled:hover:bg-white"
            >
              <ChevronRight size={22} className="text-gray-600" />
            </button>
          </div>
        </div> */}
      </div>
    </div>
  );
}

import { useDeferredValue, useState } from "react";
import { Video } from "./model";

type SortType = "newest" | "oldest";

interface HookReturns {
  searchQuery: string;
  handleSearchChange: (search: string) => void;
  filteredVideos: Video[];
  handleSortChange: (sort: SortType) => void;
  selectedSort: SortType;
  filteredAuthorId: string;
  handleAuthorChange: (authorId: string) => void;
}

export const useVideoFilters = (videos: Video[]): HookReturns => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredAuthorId, setFilteredAuthorId] = useState<string>("");
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [selectedSort, setSelectedSort] = useState<SortType>("newest");

  const filteredVideos = [...videos]
    .sort((a, b) => {
      if (selectedSort === "newest") {
        return (
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
      }
      return (
        new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
      );
    })
    .filter((video) =>
      video.name.toLowerCase().includes(deferredSearchQuery.toLowerCase()),
    )
    .filter((video) => {
      if (filteredAuthorId) {
        return video.user.id.toString() === filteredAuthorId;
      }
      return true;
    });

  const handleSearchChange = (search: string) => {
    setSearchQuery(search);
  };

  const handleAuthorChange = (authorId: string) => {
    setFilteredAuthorId(authorId);
  };

  const handleSortChange = (sort: SortType) => {
    setSelectedSort(sort);
  };

  return {
    searchQuery: deferredSearchQuery,
    handleSearchChange,
    filteredVideos,
    handleSortChange,
    selectedSort,
    filteredAuthorId,
    handleAuthorChange,
  };
};

import type { Route } from "./+types/home";
import issues from "~/issues";
import Card from "~/Components/Card/Card";
import { useState } from "react";
import type { StatusFilter } from "~/types/statusFilter";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

const statuses = ["All", ...new Set(issues.map((issue) => issue.status))];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  // console.log(statusFilter);

  const filterFunc = (cat: any) => {
    setActiveFilter(cat);
  };

  const filteredCards = issues.filter((card) => {
    //check if cards matches activeFilter
    const matchedFilter =
      card.status === activeFilter || activeFilter === "All";

    //check if card matches searchQuery
    const matchedSearches =
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.status.toLowerCase().includes(searchQuery.toLowerCase());

    //Return true if both conditions match
    return matchedFilter && matchedSearches;
  });

  const handleSearchChange = (e: any) => {
    setSearchQuery(e.target.value);
  };

  return (
    <>
      <section>
        <div className="container">
          <div className="col1">
            <div>
              {statuses
                ? statuses.map((status) => (
                    <button key={status} onClick={() => filterFunc(status)}>
                      {status}
                    </button>
                  ))
                : null}
            </div>
            <div>
              <input
                type="search"
                placeholder="Search status filters..."
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
          </div>
          <div>Total: {filteredCards.length}</div>
          <div className="col2">
            {filteredCards.length > 0 ? (
              filteredCards.map((card) => (
                <Card
                  key={card.id}
                  id={card.id}
                  title={card.title}
                  status={card.status}
                  tag={card.tag}
                  author={card.author}
                  dateIssued={card.dateIssued}
                />
              ))
            ) : (
              <div>No matching issues found.</div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

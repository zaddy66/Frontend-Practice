import "./card.css";
import type { IssuesTypes } from "~/types/issuesTypes";

export default function Card({
  id,
  title,
  status,
  tag,
  author,
  dateIssued,
}: IssuesTypes) {
  const initials = author
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name.charAt(0).toUpperCase())
    .join("");

  return (
    <article className="issue-card">
      <header className="issue-card__header">
        <span>{id}</span>
        <span className="issue-card__status">{status}</span>
      </header>

      <h2 className="issue-card__title">{title}</h2>
      <span className="issue-card__label">{tag}</span>

      <footer className="issue-card__footer">
        <span className="issue-card__assignee">
          <span className="issue-card__avatar" aria-hidden="true">
            {initials}
          </span>
          {author}
        </span>
        <time dateTime={dateIssued}>{dateIssued}</time>
      </footer>
    </article>
  );
}

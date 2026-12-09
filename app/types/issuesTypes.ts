export type IssuesTypes = {
    id: number;
    status: "Todo" | "In progress" | "Done";
    tag: string;
    title: string;
    author: string;
    dateIssued: string;
}
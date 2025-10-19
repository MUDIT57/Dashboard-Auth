export interface User {
  id: number;
  username: string;
  fullName: string;
}

export interface Comment {
  id: number;
  body: string;
  postId: number;
  likes?: number;
  user: User;
  isDeleted?: boolean;
  deletedOn?: string;
}

export interface Filter {
  sortCol: "id" | "body" | "fullName" | null;
  sortDir: "asc" | "dsc" | null;
  searchText:string,
  pageSize:number,
  page:number
}

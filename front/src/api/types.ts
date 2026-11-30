export interface User {
  id: number;
  nickname: string;
  mail: string;
  role: 'user' | 'admin';
  createdAt?: string;
}

export interface ReviewAuthor {
  id: number;
  nickname: string;
}

export interface Review {
  id: number;
  artist: string;
  album: string;
  title: string;
  createdAt: string;
  author: ReviewAuthor;
}

export interface ReviewInput {
  artist: string;
  album: string;
  title: string;
}

export interface AuthResponse {
  message: string;
  user: User;
}

export interface MeResponse {
  user: User;
}

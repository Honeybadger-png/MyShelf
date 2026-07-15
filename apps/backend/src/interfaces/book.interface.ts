

export interface CreateMyBookDto {
    title: string;
    author: string;
    language?: string;  // Optional matching your schema (String?)
    length?: number;    // Optional matching your schema (Int?)
    size?: string;
    coverType?: string;

    libraryId: string;

    currentPage?: number;
    status?: 'unread' | 'reading' | 'completed' | 'wishlist' | 'paused';
    
}
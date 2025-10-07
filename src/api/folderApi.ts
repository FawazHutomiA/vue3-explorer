// Gunakan interface atau type
export interface Folder {
    id: number;
    name: string;
    parent_id: number | null;
    children?: Folder[];
}

export const BASE_URL = "http://localhost:3000";

export async function getAllFolders(): Promise<Folder[]> {
    const res = await fetch(`${BASE_URL}/folders`);
    if (!res.ok) throw new Error("Failed to fetch folders");
    return res.json();
}

export async function getChildren(folderId: number): Promise<Folder[]> {
    const res = await fetch(`${BASE_URL}/folders/${folderId}/children`);
    if (!res.ok) throw new Error("Failed to fetch children");
    return res.json();
}

import { defineStore } from "pinia";
import { ref } from "vue";
import type { Folder } from "@/api/folderApi";
import { getAllFolders, getChildren } from "@/api/folderApi";

export const useFolderStore = defineStore("folder", () => {
    const folders = ref<Folder[]>([]);
    const selectedFolder = ref<Folder | null>(null);
    const children = ref<Folder[]>([]);

    async function loadAll() {
        folders.value = await getAllFolders();
    }

    async function selectFolder(folder: Folder) {
        selectedFolder.value = folder;
        children.value = await getChildren(folder.id);
    }

    return {
        folders,
        selectedFolder,
        children,
        loadAll,
        selectFolder,
    };
});

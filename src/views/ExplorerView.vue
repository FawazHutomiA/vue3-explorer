<script setup lang="ts">
import { onMounted } from "vue";
import { useFolderStore } from "@/stores/folderStore";
import FolderTree from "@/components/FolderTree.vue";
import FolderPanel from "@/components/FolderPanel.vue";

const folderStore = useFolderStore();

onMounted(() => {
  folderStore.loadAll();
});
</script>

<template>
  <div class="flex flex-col md:flex-row h-screen overflow-hidden">
    <!-- LEFT PANEL -->
    <div
      class="w-full md:w-1/3 bg-white border-r overflow-y-auto p-4"
    >
      <h2 class="text-lg font-semibold mb-4">Folder Structure</h2>
      <FolderTree
        v-if="folderStore.folders.length"
        :folders="folderStore.folders"
        :onSelect="folderStore.selectFolder"
      />
      <p v-else class="text-gray-500 text-sm italic">Loading folders...</p>
    </div>

    <!-- RIGHT PANEL -->
    <div class="flex-1 overflow-y-auto bg-gray-50 p-4">
      <FolderPanel
        :selected="folderStore.selectedFolder"
        :children="folderStore.children"
      />
    </div>
  </div>
</template>

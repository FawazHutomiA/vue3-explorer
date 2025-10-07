<script setup lang="ts">
import type { Folder } from "@/api/folderApi";
import { useFolderStore } from "@/stores/folderStore";

const props = defineProps<{
  selected: Folder | null;
  children: Folder[];
}>();

const folderStore = useFolderStore();

function handleClick(folder: Folder) {
  // Panggil store untuk update selectedFolder + children
  folderStore.selectFolder(folder);
}
</script>

<template>
  <div class="p-4">
    <h2 class="text-xl font-semibold mb-4">
      {{ props.selected ? props.selected.name : "No folder selected" }}
    </h2>

    <div v-if="props.selected">
      <div
        v-if="props.children.length"
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        <div
          v-for="child in props.children"
          :key="child.id"
          class="p-4 border rounded-lg bg-white hover:shadow-lg transition cursor-pointer flex flex-col items-center"
          @click="handleClick(child)"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-12 w-12 text-yellow-500 mb-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 7h4l2 2h10v10H3V7z"
            />
          </svg>
          <span class="text-sm text-center truncate w-full">{{ child.name }}</span>
        </div>
      </div>
      <p v-else class="text-gray-500 italic mt-2">No subfolders found.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { Folder } from "@/api/folderApi";
import { ChevronRight, ChevronDown, Folder as FolderIcon } from "lucide-vue-next";

const props = defineProps<{
  folders: Folder[];
  onSelect: (folder: Folder) => void;
}>();

const expanded = ref<Record<number, boolean>>({});

function toggle(folderId: number) {
  expanded.value[folderId] = !expanded.value[folderId];
}
</script>

<template>
  <ul class="ml-2 pl-2 border-l border-gray-300">
    <li v-for="folder in folders" :key="folder.id" class="my-1">
      <div
        class="flex items-center gap-2 cursor-pointer rounded-md px-2 py-1 hover:bg-gray-100 transition"
        @click="onSelect(folder)"
      >
        <button
          v-if="folder.children && folder.children.length"
          class="w-4 h-4 text-gray-500 flex items-center justify-center"
          @click.stop="toggle(folder.id)"
        >
          <ChevronDown v-if="expanded[folder.id]" :size="14" />
          <ChevronRight v-else :size="14" />
        </button>
        <FolderIcon class="text-yellow-500" :size="16" />
        <span class="truncate">{{ folder.name }}</span>
      </div>

      <FolderTree
        v-if="expanded[folder.id]"
        :folders="folder.children || []"
        :onSelect="onSelect"
      />
    </li>
  </ul>
</template>

<style scoped>
ul {
  list-style: none;
}
</style>

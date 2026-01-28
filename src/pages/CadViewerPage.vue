<template>
  <div>
    <input type="file" accept=".dwg,.dxf" @change="handleFileSelect" />
    <MlCadViewer
      v-if="selectedFile"
      :local-file="selectedFile as File"
      :background="backgroundColor"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { MlCadViewer } from '@mlightcad/cad-viewer';

const selectedFile = ref<File | undefined>();

const backgroundColor = ref(0x1a1a1a); // Preto (padrão CAD)

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  selectedFile.value = target.files?.[0];
};
</script>

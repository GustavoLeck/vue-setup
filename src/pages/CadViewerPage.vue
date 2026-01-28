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

// Cores disponíveis (hexadecimal)
const backgroundColor = ref(0x1a1a1a); // Preto (padrão CAD)
// Opções:
// 0x000000 - Preto
// 0xFFFFFF - Branco
// 0x808080 - Cinza
// 0x1A1A1A - Cinza escuro (tipo AutoCAD)
// 0x2B2B2B - Cinza muito escuro

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  selectedFile.value = target.files?.[0];
};
</script>

<script setup lang="ts">
export interface SortOption {
  value: string;
  label: string;
}

defineProps<{
  modelValue: string;
  options: SortOption[];
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

const onChange = (event: Event) => {
  emit("update:modelValue", (event.target as HTMLSelectElement).value);
};
</script>

<template>
  <select :value="modelValue"
    class="flex items-center border pl-3 gap-2 bg-white border-gray-500/30 h-[52px] rounded-md outline-none"
    @change="onChange">
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.label }}
    </option>
  </select>
</template>

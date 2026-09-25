<script setup lang="ts">
import { onUnmounted, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    placeholder?: string;
  }>(),
  {
    modelValue: "",
    placeholder: "Поиск...",
  },
);

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

const inputQuery = ref<string>(props.modelValue);

let debounceTimeout: ReturnType<typeof setTimeout> | undefined;

watch(inputQuery, (newVal) => {
  clearTimeout(debounceTimeout);

  if (!newVal.trim()) {
    emit("update:modelValue", "");
    return;
  }

  debounceTimeout = setTimeout(() => {
    emit("update:modelValue", newVal);
  }, 300);
});

watch(
  () => props.modelValue,
  (newVal) => {
    inputQuery.value = newVal;
  },
);

const clearSearch = () => {
  clearTimeout(debounceTimeout);
  inputQuery.value = "";
  emit("update:modelValue", "");
};

onUnmounted(() => clearTimeout(debounceTimeout));
</script>

<template>
  <div
    class="flex items-center border px-3 gap-2 bg-white border-gray-500/30 h-[52px] rounded-md"
  >
    <img src="/search-icon.svg" alt="Поиск" class="w-4 h-4" />
    <input
      v-model="inputQuery"
      type="text"
      :placeholder="placeholder"
      class="w-full h-full outline-none text-gray-500 placeholder-gray-500 text-sm"
    />
    <button v-if="inputQuery" class="cursor-pointer" @click="clearSearch">&times;</button>
  </div>
</template>

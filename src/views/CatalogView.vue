<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";
import axios from "axios";
import VProduct from "@/components/VProduct.vue";
import SearchInput from "@/components/SearchInput.vue";
import SortSelect, { type SortOption } from "@/components/SortSelect.vue";
import ProductSkeletonLoader from "@/components/ProductSkeletonLoader.vue";

interface Product {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
}

const items = ref<Product[]>([]);
const showSkeletonLoader = ref<boolean>(true);
const fetchItems = async () => {
  try {
    const { data } = await axios.get<Product[]>("https://017483ae9ea1ed4a.mokky.dev/items");
    items.value = data.map((obj) => ({
      ...obj,
      isFavorite: false,
      isAdded: false,
    }));
  } catch (e) {
    console.log(e);
  }
};

onMounted(async () => {
  await fetchItems();
  showSkeletonLoader.value = false;
});

const searchQuery = ref<string>("");
const sortOptions: SortOption[] = [
  { value: "default", label: "По умолчанию" },
  { value: "price-asc", label: "Сначала дешевые" },
  { value: "price-desc", label: "Сначала дорогие" },
  { value: "name-asc", label: "Название (А-Я)" },
  { value: "name-desc", label: "Название (Я-А)" },
];

const sortBy = ref<string>(localStorage.getItem("shop_sort_by") || "default");

watch(sortBy, (newValue: string) => {
  localStorage.setItem("shop_sort_by", newValue);
});

const filteredProducts = computed<Product[]>(() => {
  let result: Product[] = [...items.value];

  const query = searchQuery.value.trim().toLowerCase();
  if (query !== "") {
    result = result.filter((product) => product.title.toLowerCase().includes(query));
  }

  const byTitle = (a: Product, b: Product): number =>
    a.title.localeCompare(b.title, ["ru", "en"], { sensitivity: "base" });

  if (sortBy.value === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortBy.value === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortBy.value === "name-asc") {
    result.sort(byTitle);
  } else if (sortBy.value === "name-desc") {
    result.sort((a, b) => byTitle(b, a));
  }

  return result;
});
</script>

<template>
  <main class="pt-10">
    <div class="flex justify-between">
      <h1 class="text-[40px] font-bold mb-5">Каталог</h1>
      <div class="flex items-center gap-3 mb-4">
        <search-input v-model="searchQuery" placeholder="Поиск по названию..." />
        <sort-select v-model="sortBy" :options="sortOptions" />
      </div>
    </div>
    <div class="grid grid-cols-5 gap-5">
      <template v-if="showSkeletonLoader">
        <product-skeleton-loader
          v-for="value in 10"
          :key="value"
        />
      </template>
      <template v-else>
        <v-product
          v-for="item in filteredProducts"
          :key="item.id"
          :product="item"
        ></v-product>
        <p v-if="filteredProducts.length === 0">Товары не найдены</p>
      </template>
    </div>
  </main>
</template>

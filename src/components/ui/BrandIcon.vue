<template>
  <!-- eslint-disable-next-line vue/no-v-html -- SVG propio y estático -->
  <svg
    :viewBox="data.viewBox"
    fill="currentColor"
    :style="color ? { color: data.hex } : undefined"
    aria-hidden="true"
    v-html="data.body"
  />
</template>

<script setup>
import { computed } from 'vue'
import { brandIcons } from '../../constants/brandIcons'

const props = defineProps({
  name: { type: String, required: true },
  // true: usa el color oficial de la marca
  color: { type: Boolean, default: false },
})

const data = computed(() => brandIcons[props.name] ?? brandIcons.open)
</script>

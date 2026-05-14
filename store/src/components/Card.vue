<template>
  <div class="card">
    <div class="card-header" v-if="title">
      {{ title }}
    </div>
    <div class="card-body">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: ""
  }
})
</script>

<style scoped>
.card {
  border: 1px solid #ccc;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  background-color: white;
}

.card-header {
  padding: 10px;
  font-weight: bold;
  border-bottom: 1px solid #ccc;
}

.card-body {
  padding: 10px;
}
</style>
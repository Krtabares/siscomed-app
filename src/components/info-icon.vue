<!-- components/info-icon.vue -->
<template>
    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-500 cursor-pointer"
         fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"
         :title="title">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M13 16h-1v-4h-1m1-4h.01M12 12v.01M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z" />
    </svg>
  </template>
  
  <script>
  export default {
    props: {
      title: {
        type: String,
        default: ''
      }
    }
  };
  </script>
  
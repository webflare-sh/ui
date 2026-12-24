<template>
  <WfListRoot
    state="primary"
    :items="[
      { content: 'Project setup', size: 'lg' },
      { content: 'Files copied', state: 'success' },
      { content: 'Access denied', state: 'danger' },
      { content: 'Try again later', state: 'default', size: 'sm', icon: false },
    ]"
  />
</template>

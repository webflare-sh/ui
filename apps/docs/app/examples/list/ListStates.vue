<template>
  <WfListRoot
    state="primary"
    :items="[
      { content: 'Project setup', size: 'lg' },
      { content: 'Files copied', state: 'success' },
      { content: 'Access denied', state: 'danger' },
      { content: 'Sync in progress', state: 'info' },
      { content: 'Try again later', state: 'default', size: 'sm' },
    ]"
  />
</template>

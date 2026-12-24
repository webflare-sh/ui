<template>
  <WfTabRoot
    default-value="day"
    :items="[
      { value: 'day', label: 'Day' },
      { value: 'week', label: 'Week' },
      { value: 'year', label: 'Year', disabled: true },
    ]"
  />
</template>

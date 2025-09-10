<template>
    <div class="box-frame">
        <h3>{{ title }}</h3>
        <textarea :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" :readonly="readonly"
            rows="10" class="textarea"></textarea>
        <slot />
    </div>
</template>

<script setup>
defineProps({
    title: String,
    modelValue: String,
    readonly: Boolean,
})
defineEmits(["update:modelValue"])
</script>

<style scoped>
.box-frame {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 16px;
    border: 1px solid #ddd;
    border-radius: 12px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
    background: white;
}

h3 {
    margin-bottom: 10px;
    font-size: 16px;
    color: #333;
}

.textarea {
    flex: 1;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 8px;
    resize: none;
    font-family: Consolas, Monaco, 'Courier New', monospace;
    font-size: 14px;
    line-height: 1.5;
}

.textarea:focus {
    outline: none;
    border-color: #409eff;
}

.textarea[readonly] {
    background: #f9f9f9;
    cursor: not-allowed;
}
</style>

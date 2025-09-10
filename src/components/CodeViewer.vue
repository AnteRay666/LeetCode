<template>
    <div class="code-viewer-wrapper">
        <!-- 复制按钮 -->
        <!-- <button class="copy-btn" @click="copyCode">复制代码</button> -->

        <div class="code-viewer">
            <div v-for="(line, index) in highlightedLines" :key="index" class="line"
                :class="{ active: activeLine === index }" @click="activeLine = index">
                <!-- 行号 -->
                <div class="line-number">{{ index + 1 }}</div>
                <!-- 代码内容 -->
                <div class="line-code" v-html="line || '&nbsp;'"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch, nextTick } from "vue"
import hljs from "highlight.js/lib/core"
import javascript from "highlight.js/lib/languages/javascript"
import "highlight.js/styles/github-dark.css"

hljs.registerLanguage("javascript", javascript)

const props = defineProps({
    code: { type: String, required: true }
})

const lines = ref([])
const highlightedLines = ref([])
const activeLine = ref(null)

// 拆分行并高亮
watch(
    () => props.code,
    (val) => {
        lines.value = val.split("\n")
        nextTick(() => highlightLines())
    },
    { immediate: true }
)

function highlightLines() {
    highlightedLines.value = lines.value.map(line => {
        if (!line) return ""
        return hljs.highlight(line, { language: "javascript" }).value
    })
}

// 复制到剪贴板
function copyCode() {
    navigator.clipboard.writeText(props.code).then(() => {
        alert("代码已复制到剪贴板！")
    })
}
</script>

<style scoped>
.code-viewer-wrapper {
    position: relative;
    width: 700px;
    /* 固定宽度，可根据需要调整 */
    border-radius: 8px;
    font-family: Consolas, Monaco, 'Courier New', monospace;
}

/* 复制按钮 */
.copy-btn {
    position: absolute;
    right: 12px;
    top: 12px;
    padding: 4px 10px;
    background: #409eff;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 12px;
    z-index: 10;
    transition: background 0.3s;
}

.copy-btn:hover {
    background: #66b1ff;
}

.code-viewer {
    margin-top: 36px;
    /* 避开按钮 */
    border: 1px solid #2d2d2d;
    border-radius: 8px;
    background: #1e1e1e;
    font-size: 14px;
    line-height: 1.6;
    max-height: calc(1.6em * 20 + 4px);
    /* 最多显示20行 */
    overflow-y: auto;
    overflow-x: auto;
}

/* 每一行 */
.line {
    display: flex;
    cursor: pointer;
}

/* 点击行高亮 */
.line.active {
    background: rgba(56, 139, 253, 0.2);
}

/* 行号样式 */
.line-number {
    width: 40px;
    padding-right: 8px;
    background: #252526;
    color: #858585;
    text-align: right;
    user-select: none;
    border-right: 1px solid #333;
}

/* 代码内容 */
.line-code {
    flex: 1;
    padding-left: 12px;
    color: #d4d4d4;
    white-space: pre;
}
</style>

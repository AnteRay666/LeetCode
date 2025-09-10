<template>
    <div class="function-visualizer">
        <!-- 输入框 -->
        <BoxFrame title="输入参数（JSON 格式）" v-model="inputText" :readonly="false">
            <button class="btn" @click="runFunction">运行函数</button>
        </BoxFrame>

        <!-- 输出框 -->
        <BoxFrame title="输出结果" v-model="output" :readonly="true" />
        <!-- 代码展示框 -->
        <CodeViewer :code="twoSumCode" />
    </div>
</template>

<script setup>
import { ref } from "vue"
import { twoSum } from "@/code/JS/twoSum.js"
import BoxFrame from "./BoxFrame.vue" // 封装的框体组件
import twoSumCode from "@/code/JS/addTwoNumbers.js?raw"

import CodeViewer from "./CodeViewer.vue"
const inputText = ref("")
const output = ref("")

function runFunction() {
    try {
        const args = JSON.parse("[" + inputText.value + "]")
        const result = twoSum(...args)
        output.value = JSON.stringify(result)
    } catch (err) {
        output.value = "输入错误: " + err.message
    }
}
</script>

<style scoped>
.function-visualizer {
    display: flex;
    gap: 20px;
    padding: 20px;
}

/* 美化按钮 */
.btn {
    margin-top: 10px;
    padding: 8px 16px;
    background: #409eff;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
    transition: background 0.3s;
}

.btn:hover {
    background: #66b1ff;
}
</style>

<script setup>
import { ref, computed } from 'vue'
import { fmt, shuffleIdx } from '../data/learn/index.js'
import { sfx } from '../sound'

const props = defineProps({ block: { type: [String, Object], required: true }, picked: { type: Number, default: null } })
const emit = defineEmits(['answer'])

const kind = computed(() => (typeof props.block === 'string' ? 'p' : Object.keys(props.block)[0]))
const val = computed(() => (typeof props.block === 'string' ? props.block : props.block[kind.value]))

// worked example: reveal one step at a time
const shown = ref(0)
const exDone = computed(() => kind.value === 'ex' && shown.value > val.value.steps.length)

// quick check: letter-only choices (a, b, c…) keep their order; others are shuffled
const order = computed(() => {
  if (kind.value !== 'check') return []
  const c = val.value.c
  return c.every((x) => x.length <= 1) ? c.map((_, i) => i) : shuffleIdx(c.length)
})
function pick(i) {
  if (props.picked != null) return
  const ok = i === val.value.a
  ok ? sfx.correct() : sfx.wrong()
  emit('answer', i)
}
const LETTERS = 'ABCDE'
</script>

<template>
  <p v-if="kind === 'p'" class="para" v-html="fmt(val)" />

  <div v-else-if="kind === 'tip'" class="callout tip"><b class="c-head"><Icon name="Lightbulb" :size="15" /> Tip</b><div class="para" v-html="fmt(val)" /></div>

  <div v-else-if="kind === 'trap'" class="callout trap"><b class="c-head"><Icon name="TriangleAlert" :size="15" /> Common trap</b><div class="para" v-html="fmt(val)" /></div>

  <blockquote v-else-if="kind === 'passage'" class="passage"><b class="c-head"><Icon name="FileText" :size="15" /> Read the passage</b><div class="para" v-html="fmt(val)" /></blockquote>

  <div v-else-if="kind === 'table'" class="table-wrap">
    <table>
      <thead><tr><th v-for="(h, i) in val[0]" :key="i" v-html="fmt(h)" /></tr></thead>
      <tbody><tr v-for="(r, ri) in val.slice(1)" :key="ri"><td v-for="(c, ci) in r" :key="ci" v-html="fmt(c)" /></tr></tbody>
    </table>
  </div>

  <div v-else-if="kind === 'ex'" class="callout ex">
    <b class="c-head"><Icon name="Pencil" :size="15" /> Worked example</b>
    <p class="para q" v-html="fmt(val.q)" />
    <ol class="steps">
      <li v-for="(s, i) in val.steps.slice(0, shown)" :key="i" class="para step" v-html="fmt(s)" />
    </ol>
    <div v-if="exDone" class="ex-answer"><Icon name="CircleCheck" :size="18" /> <b v-html="fmt(val.a)" /></div>
    <div v-else class="row">
      <button class="btn small" @click="shown++">
        <Icon :name="shown < val.steps.length ? 'Play' : 'Target'" :size="14" />
        {{ shown === 0 ? 'Show first step' : shown < val.steps.length ? 'Next step' : 'Show answer' }}
      </button>
      <button v-if="shown < val.steps.length" class="btn ghost small" @click="shown = val.steps.length + 1">Show all</button>
      <span class="small muted">Try it yourself first!</span>
    </div>
  </div>

  <div v-else-if="kind === 'check'" class="callout check" :class="{ answered: picked != null }">
    <b class="c-head"><Icon name="CircleHelp" :size="15" /> Quick check</b>
    <p class="para q" v-html="fmt(val.q)" />
    <div class="choices">
      <button v-for="(ci, pos) in order" :key="ci" class="choice"
              :class="{ right: picked != null && ci === val.a, wrong: picked === ci && ci !== val.a }"
              :disabled="picked != null" @click="pick(ci)">
        <span class="letter">{{ LETTERS[pos] }}</span><span v-html="fmt(val.c[ci])" />
      </button>
    </div>
    <div v-if="picked != null" class="why" :class="picked === val.a ? 'ok' : 'no'">
      <b class="why-head"><Icon :name="picked === val.a ? 'PartyPopper' : 'Dumbbell'" :size="16" /> {{ picked === val.a ? 'Correct!' : 'Not quite.' }}</b> <span class="para" v-html="fmt(val.why)" />
    </div>
  </div>
</template>

<style scoped>
.para { white-space: pre-line; margin: 0; }
p.para { margin: 0 0 14px; }
.callout { border-radius: 16px; padding: 16px 18px; margin: 0 0 18px; border: 1px solid var(--line); }
.c-head { display: flex; align-items: center; gap: 6px; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px; }
.tip { background: var(--warn-bg); border-color: color-mix(in srgb, var(--gold) 50%, transparent); }
.tip .c-head { color: #a16207; }
.trap { background: var(--bad-bg); border-color: color-mix(in srgb, var(--bad) 35%, transparent); }
.trap .c-head { color: var(--bad); }
.ex { background: color-mix(in srgb, var(--brand) 7%, var(--card)); border-color: color-mix(in srgb, var(--brand) 30%, transparent); }
.ex .c-head { color: var(--brand); }
.check { background: var(--bg-2); }
.check .c-head { color: var(--brand); }
[data-theme='dark'] .tip .c-head { color: var(--gold); }
[data-theme='dark'] .check .c-head { color: #c4b5fd; }
.q { font-weight: 600; margin-bottom: 10px; }
.steps { margin: 0 0 10px; padding-left: 22px; }
.step { animation: pop 0.25s ease; margin-bottom: 4px; }
.ex-answer { display: flex; align-items: center; gap: 8px; background: var(--good-bg); color: var(--good); border-radius: 10px; padding: 8px 12px; animation: pop 0.3s ease; }
.table-wrap { overflow-x: auto; margin: 0 0 16px; border: 1px solid var(--line); border-radius: 12px; }
table { border-collapse: collapse; width: 100%; font-size: 0.92rem; }
th, td { padding: 8px 12px; text-align: left; border-bottom: 1px solid var(--line); vertical-align: top; }
th { background: var(--bg-2); font-size: 0.82rem; }
tr:last-child td { border-bottom: none; }
.passage { margin: 0 0 16px; padding: 14px 18px; border-left: 4px solid var(--accent, var(--brand)); background: var(--bg-2); border-radius: 0 14px 14px 0; font-size: 1.02rem; line-height: 1.7; }
.passage .c-head { color: var(--muted); }
.choices { display: grid; gap: 8px; }
.choice { box-shadow: var(--shadow-sm); display: flex; gap: 10px; align-items: center; text-align: left; border: 1.5px solid var(--line); background: var(--card); border-radius: 12px; padding: 10px 12px; transition: border-color 0.15s, transform 0.08s; }
.choice:not(:disabled):hover { border-color: var(--brand); }
.choice:not(:disabled):active { transform: scale(0.99); }
.choice:disabled { cursor: default; }
.choice.right { border-color: var(--good); background: var(--good-bg); }
.choice.wrong { border-color: var(--bad); background: var(--bad-bg); animation: shake 0.3s; }
.letter { width: 26px; height: 26px; flex: none; border-radius: 8px; display: grid; place-items: center; background: var(--bg-2); color: var(--muted); font-weight: 700; font-size: 0.78rem; }
.choice.right .letter { background: var(--good); color: #fff; }
.choice.wrong .letter { background: var(--bad); color: #fff; }
.why-head { display: inline-flex; align-items: center; gap: 6px; }
.why.ok .why-head { color: var(--good); }
.why.no .why-head { color: #b45309; }
.why { margin-top: 10px; padding: 10px 12px; border-radius: 10px; animation: pop 0.3s ease; }
.why.ok { background: var(--good-bg); }
.why.no { background: var(--warn-bg); }
:deep(mark) { font-style: normal; }
</style>

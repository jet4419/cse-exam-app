<script setup>
import { computed, ref, watch } from 'vue'
import { SECTION_BY_ID } from '../data/bank'
import { state, toggleBookmark } from '../store'

const props = defineProps({
  q: { type: Object, required: true },
  number: Number,
  total: Number,
  selected: { type: Number, default: null },
  revealed: Boolean, // lock choices and show right/wrong colors
  feedback: Boolean, // show explanation panel
  hidden: { type: Array, default: () => [] }, // choice indices removed by 50/50
})
const emit = defineEmits(['select'])
const L = 'abcde'
// Generated drill questions have no bank section; show their topic instead.
const section = computed(() => SECTION_BY_ID[props.q.section] ||
  { name: props.q.topicLabel || 'Practice', icon: props.q.topicIcon || 'FileText', group: 'Mathematics', directions: '' })
const passageOpen = ref(true)
watch(() => props.q.id, () => (passageOpen.value = true))

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const stemHtml = computed(() => {
  let s = esc(props.q.stem || '')
  const h = props.q.highlight
  if (h) {
    const i = s.indexOf(esc(h))
    if (i >= 0) s = s.slice(0, i) + `<mark>${esc(h)}</mark>` + s.slice(i + esc(h).length)
  }
  return s.replace(/_{3,}/g, '<span class="blank"></span>')
})

function choiceClass(i) {
  if (!props.revealed) return { picked: props.selected === i }
  return {
    right: i === props.q.answer,
    wrong: i === props.selected && i !== props.q.answer,
    dim: i !== props.q.answer && i !== props.selected,
  }
}
function pick(i) {
  if (!props.revealed && !props.hidden.includes(i)) emit('select', i)
}
const segLabelIndex = (label) => props.q.choices.length && 'abcde'.indexOf(label)
const imgSrc = (f) => `${import.meta.env.BASE_URL}img/${f}`
const bookmarked = computed(() => state.bookmarks.includes(props.q.id))
const correct = computed(() => props.selected === props.q.answer)
</script>

<template>
  <article class="qcard card">
    <div class="row qhead">
      <span class="chip"><Icon :name="section.icon" :size="13" /> {{ section.name }}</span>
      <span class="chip" v-if="number">#{{ number }}<template v-if="total"> / {{ total }}</template></span>
      <span class="spacer" />
      <span v-if="q.generated" class="chip brand"><Icon name="Sparkles" :size="13" /> Fresh numbers</span>
      <button v-else class="bm" :class="{ on: bookmarked }" :title="bookmarked ? 'Remove bookmark' : 'Bookmark for later'"
              @click="toggleBookmark(q.id)">
        <Icon :name="bookmarked ? 'BookmarkCheck' : 'Bookmark'" :size="15" /> {{ bookmarked ? 'Saved' : 'Save' }}
      </button>
    </div>

    <!-- Passage / chart -->
    <div v-if="q.passage" class="passage">
      <button class="passage-toggle" @click="passageOpen = !passageOpen">
        <Icon :name="passageOpen ? 'ChevronDown' : 'ChevronRight'" :size="16" />
        {{ q.passage.table ? 'Study the table' : section.group === 'Filipino' ? 'Basahin ang seleksiyon' : 'Read the selection' }}
      </button>
      <div v-show="passageOpen">
        <img v-if="q.passage.image" :src="imgSrc(q.passage.image)" class="chart" alt="Chart for this selection" />
        <div v-if="q.passage.table" class="data-table">
          <div class="dt-title">{{ q.passage.title }}</div>
          <div class="dt-scroll">
            <table>
              <thead><tr><th v-for="(h, i) in q.passage.table[0]" :key="i">{{ h }}</th></tr></thead>
              <tbody><tr v-for="(r, ri) in q.passage.table.slice(1)" :key="ri"><td v-for="(c, ci) in r" :key="ci">{{ c }}</td></tr></tbody>
            </table>
          </div>
        </div>
        <div v-if="q.passage.text" class="passage-text">{{ q.passage.text }}</div>
      </div>
    </div>

    <!-- Body by kind -->
    <div v-if="q.kind === 'segments'" class="sentence">
      <template v-for="(s, i) in q.segments" :key="i">
        <button v-if="s.label" class="seg"
                :class="choiceClass(segLabelIndex(s.label))"
                @click="pick(segLabelIndex(s.label))">
          <span class="seg-t">{{ s.t }}</span><span class="seg-l">{{ s.label }}</span>
        </button>
        <span v-else class="plain">{{ s.t }}</span>
        {{ ' ' }}
      </template>
      <p class="small muted hint">Tap the underlined part that contains the error.</p>
    </div>
    <div v-else-if="q.kind === 'image'">
      <p class="stem">{{ section.directions }}</p>
      <img :src="imgSrc(q.image)" class="figure" :alt="`Abstract reasoning figure ${q.n}`" />
    </div>
    <div v-else>
      <p class="stem" v-html="stemHtml" />
      <ol v-if="q.statements" class="statements">
        <li v-for="(st, i) in q.statements" :key="i"><b>({{ i + 1 }})</b> {{ st }}</li>
      </ol>
      <ol v-if="q.items" class="items">
        <li v-for="(it, i) in q.items" :key="i"><b>{{ 'ABCD'[i] }}.</b> {{ it }}</li>
      </ol>
    </div>

    <!-- Choices -->
    <div class="choices" :class="{ compact: q.kind === 'image' || q.section === 'alpha' }">
      <button v-for="(c, i) in q.choices" :key="i" class="choice" :class="[choiceClass(i), { gone: hidden.includes(i) }]"
              :disabled="hidden.includes(i)" @click="pick(i)">
        <span class="letter">{{ L[i] }}</span>
        <span class="ctext" v-if="q.kind !== 'image'">{{ c }}</span>
        <Icon v-if="revealed && i === q.answer" name="CircleCheck" :size="20" class="mark" />
        <Icon v-else-if="revealed && i === selected" name="CircleX" :size="20" class="mark" />
      </button>
    </div>

    <!-- Feedback -->
    <Transition name="fade">
      <div v-if="revealed && feedback" class="feedback" :class="correct ? 'ok' : 'no'">
        <div class="verdict">
          <span v-if="selected === null" class="v-head"><Icon name="AlarmClock" :size="20" /> Time's up!</span>
          <span v-else-if="correct" class="v-head"><Icon name="PartyPopper" :size="20" /> Correct!</span>
          <span v-else class="v-head"><Icon name="Dumbbell" :size="20" /> Not quite.</span>
          <span class="small">Answer: <b>{{ L[q.answer] }}. {{ q.kind === 'image' ? '' : q.choices[q.answer] }}</b></span>
        </div>
        <div v-if="q.explanation" class="why"><h4><Icon name="BookOpen" :size="15" /> Why?</h4><p>{{ q.explanation }}</p></div>
        <div v-if="q.tip" class="tip"><h4><Icon name="Lightbulb" :size="15" /> Technique</h4><p>{{ q.tip }}</p></div>
        <div v-if="q.fix" class="fix"><h4><Icon name="Wrench" :size="15" /> Answer key corrected</h4><p>{{ q.fix }}</p></div>
      </div>
    </Transition>
  </article>
</template>

<style scoped>
.qcard { padding: 26px; }
.qhead { margin-bottom: 14px; gap: 8px; }
.bm { display: inline-flex; align-items: center; gap: 5px; border: 1px solid var(--line); background: transparent; border-radius: 10px; padding: 5px 10px; font-size: 0.8rem; font-weight: 600; color: var(--muted); transition: color 0.15s, border-color 0.15s; }
.bm:hover { color: var(--text); }
.bm.on { background: var(--warn-bg); color: #b45309; border-color: color-mix(in srgb, var(--gold) 50%, transparent); }
[data-theme='dark'] .bm.on { color: var(--gold); }
.stem { font-size: 1.15rem; font-weight: 500; margin: 4px 0 16px; line-height: 1.55; }
.stem :deep(.blank) { display: inline-block; width: 90px; border-bottom: 2px solid var(--muted); margin: 0 4px; }
.passage { background: var(--bg-2); border-radius: 12px; padding: 10px 14px; margin-bottom: 16px; }
.passage-toggle { display: inline-flex; align-items: center; gap: 4px; border: none; background: none; font-weight: 700; color: var(--brand); padding: 2px 0; }
.passage-text { white-space: pre-line; max-height: 340px; overflow: auto; font-size: 0.97rem; padding: 6px 2px; }
.data-table { margin: 8px 0 4px; }
.dt-title { font-weight: 700; font-size: 0.92rem; margin-bottom: 8px; }
.dt-scroll { overflow-x: auto; border: 1px solid var(--line); border-radius: 12px; background: var(--card); }
.data-table table { border-collapse: collapse; width: 100%; font-size: 0.93rem; font-variant-numeric: tabular-nums; }
.data-table th, .data-table td { padding: 8px 14px; border-bottom: 1px solid var(--line); text-align: right; }
.data-table th:first-child, .data-table td:first-child { text-align: left; }
.data-table th { background: var(--bg-2); font-size: 0.8rem; }
.data-table tr:last-child td { border-bottom: none; }
.chart { max-width: 100%; border-radius: 8px; margin: 8px 0; background: #fff; }
.figure { max-width: 100%; display: block; margin: 0 auto 10px; background: #fff; border-radius: 10px; padding: 6px; }
.statements, .items { margin: 0 0 14px; padding-left: 4px; list-style: none; }
.statements li, .items li { background: var(--bg-2); border-radius: 10px; padding: 8px 12px; margin-bottom: 6px; }

.sentence { font-size: 1.15rem; line-height: 2.6; margin-bottom: 6px; }
.seg { border: none; background: none; padding: 0 2px; display: inline-flex; flex-direction: column; align-items: center; line-height: 1.3; vertical-align: top; border-radius: 6px; }
.seg-t { border-bottom: 2px solid var(--text); }
.seg-l { font-size: 0.75rem; font-weight: 800; color: var(--brand); }
.seg:hover .seg-t { background: var(--bg-2); }
.seg.picked .seg-t { background: color-mix(in srgb, var(--brand) 20%, transparent); }
.seg.right .seg-t { background: var(--good-bg); border-color: var(--good); }
.seg.wrong .seg-t { background: var(--bad-bg); border-color: var(--bad); }
.hint { line-height: 1.4; margin: 6px 0 0; }

.choices { display: grid; gap: 10px; margin-top: 6px; }
.choices.compact { grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); }
.choice {
  display: flex; align-items: center; gap: 12px; text-align: left;
  border: 1.5px solid var(--line); background: var(--card); border-radius: 14px; padding: 12px 14px;
  box-shadow: var(--shadow-sm);
  transition: border-color 0.15s, background 0.15s, transform 0.1s, box-shadow 0.15s;
}
.choice:hover:not(:disabled):not(.right):not(.wrong):not(.dim) { border-color: color-mix(in srgb, var(--brand) 55%, var(--line)); box-shadow: var(--shadow); transform: translateY(-1px); }
.choices.compact .choice { justify-content: center; }
.letter {
  flex: none; width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center;
  background: var(--bg-2); color: var(--muted); font-weight: 700; font-size: 0.85rem; text-transform: uppercase;
  transition: background 0.15s, color 0.15s;
}
.choice:hover:not(:disabled):not(.right):not(.wrong):not(.dim) .letter { background: var(--brand-soft); color: var(--brand); }
.ctext { flex: 1; }
.mark { flex: none; }
.choice.picked { border-color: var(--brand); background: color-mix(in srgb, var(--brand) 8%, var(--card)); }
.choice.picked .letter { background: var(--brand); color: #fff; }
.choice.right { border-color: var(--good); background: var(--good-bg); animation: pop 0.35s ease; }
.choice.right .letter { background: var(--good); color: #fff; }
.choice.right .mark { color: var(--good); }
.choice.wrong { border-color: var(--bad); background: var(--bad-bg); animation: shake 0.35s ease; }
.choice.wrong .letter { background: var(--bad); color: #fff; }
.choice.wrong .mark { color: var(--bad); }
.choice.dim { opacity: 0.55; }
.choice.gone { opacity: 0.15; text-decoration: line-through; }

.feedback { margin-top: 20px; border-radius: 16px; padding: 18px 20px; border: 1px solid; }
.feedback.ok { border-color: color-mix(in srgb, var(--good) 35%, transparent); background: var(--good-bg); }
.feedback.no { border-color: color-mix(in srgb, var(--bad) 30%, transparent); background: var(--bad-bg); }
.verdict { display: flex; flex-wrap: wrap; gap: 4px 14px; align-items: center; font-size: 1.12rem; font-weight: 800; margin-bottom: 8px; }
.v-head { display: inline-flex; align-items: center; gap: 8px; }
.feedback.ok .v-head { color: var(--good); }
.feedback.no .v-head { color: var(--bad); }
.verdict .small { font-weight: 500; }
.feedback h4 { display: flex; align-items: center; gap: 6px; margin: 12px 0 4px; font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); }
.feedback p { margin: 0; }
.why p, .tip p { white-space: pre-line; }
.tip, .fix { background: color-mix(in srgb, var(--card) 75%, transparent); border-radius: 12px; padding: 4px 14px 12px; margin-top: 12px; }
.fix { border: 1px dashed var(--gold); }
</style>

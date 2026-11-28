import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import './style.css'
import App from './App.vue'
import Home from './views/Home.vue'
import Section from './views/Section.vue'
import Quiz from './views/Quiz.vue'
import ExamSetup from './views/ExamSetup.vue'
import Progress from './views/Progress.vue'
import Learn from './views/Learn.vue'
import Lesson from './views/Lesson.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/section/:id', component: Section, props: true },
    { path: '/quiz', component: Quiz },
    { path: '/exam', component: ExamSetup },
    { path: '/progress', component: Progress },
    { path: '/learn', component: Learn },
    { path: '/learn/:id', component: Lesson, props: true },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

createApp(App).use(router).mount('#app')

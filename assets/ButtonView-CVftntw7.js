import{_ as p,C as h}from"./ComponentGuide-BsojhL4Z.js";import{c as _,o as r,a as d,b as x,u as B,r as g,n as z,F as y,d as b,e as n,w as a,f as l,t as m,g as k,h as v,i as $,j as S}from"./index-CeuzoBM6.js";const w={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]},I=_(w);const L={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]},C=_(L);const D={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]},G=_(D);const M={name:"settings",size:24,node:[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]},R=_(M),T=["type","disabled","aria-busy"],A={__name:"BaseButton",props:{variant:{type:String,default:"default"},size:{type:String,default:"medium"},disabled:Boolean,loading:Boolean,block:Boolean,type:{type:String,default:"button"}},emits:["click"],setup(s){return(e,t)=>(r(),d("button",{class:z(["base-button",[`base-button--${s.variant}`,`base-button--${s.size}`,{"base-button--block":s.block,"base-button--icon":!e.$slots.default}]]),type:s.type,disabled:s.disabled||s.loading,"aria-busy":s.loading||void 0,onClick:t[0]||(t[0]=u=>e.$emit("click",u))},[s.loading?(r(),x(B(C),{key:0,class:"base-button__spinner",size:16,"aria-hidden":"true"})):g(e.$slots,"prefix",{},void 0,!0,1),g(e.$slots,"default",{},void 0),g(e.$slots,"suffix",{},void 0)],10,T))}},i=p(A,[["__scopeId","data-v-40db6cdb"]]),P={class:"demo"},V={key:0,class:"demo__result","aria-live":"polite"},F={__name:"ButtonBasic",setup(s){const e=[["primary","Primary"],["secondary","Secondary"],["default","Default"],["outline","Outline"],["ghost","Ghost"],["text","Text"],["danger","Danger"]],t=v("");return(u,f)=>(r(),d("div",P,[(r(),d(y,null,b(e,([c,o])=>n(i,{key:c,variant:c,onClick:ie=>t.value=o},{default:a(()=>[l(m(o),1)]),_:2},1032,["variant","onClick"])),64)),t.value?(r(),d("output",V,m(t.value)+" 버튼을 클릭했습니다.",1)):k("",!0)]))}},N=p(F,[["__scopeId","data-v-cb4b2cb4"]]),U=`<script setup>
import BaseButton from '../../components/ui/BaseButton.vue'
import { ref } from 'vue'

const variants = [
  ['primary', 'Primary'], ['secondary', 'Secondary'], ['default', 'Default'],
  ['outline', 'Outline'], ['ghost', 'Ghost'], ['text', 'Text'], ['danger', 'Danger'],
]
const selected = ref('')
<\/script>

<template>
  <div class="demo">
    <BaseButton v-for="[variant, label] in variants" :key="variant" :variant="variant" @click="selected = label">
      {{ label }}
    </BaseButton>
    <output v-if="selected" class="demo__result" aria-live="polite">{{ selected }} 버튼을 클릭했습니다.</output>
  </div>
</template>

<style scoped lang="scss">
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}
.demo__result { flex-basis: 100%; color: var(--text-secondary); }
</style>
`,E={class:"demo"},H={__name:"ButtonSize",setup(s){return(e,t)=>(r(),d("div",E,[(r(),d(y,null,b(["small","medium","large"],u=>n(i,{key:u,size:u,variant:"primary"},{default:a(()=>[l(m(u),1)]),_:2},1032,["size"])),64))]))}},O=p(H,[["__scopeId","data-v-b1848827"]]),j=`<script setup>
import BaseButton from '../../components/ui/BaseButton.vue'
<\/script>

<template>
  <div class="demo">
    <BaseButton v-for="size in ['small', 'medium', 'large']" :key="size" :size="size" variant="primary">
      {{ size }}
    </BaseButton>
  </div>
</template>

<style scoped lang="scss">
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}
.demo { text-transform: capitalize; }
.demo :deep(button) { text-transform: inherit; }
</style>
`,q={class:"demo"},J={key:0,class:"demo__result",role:"status"},K={__name:"ButtonState",setup(s){const e=v(!1),t=v("");let u;function f(){e.value=!0,t.value="처리 중입니다.",u=setTimeout(()=>{e.value=!1,t.value="처리가 완료되었습니다."},1600)}return $(()=>clearTimeout(u)),(c,o)=>(r(),d("div",q,[n(i,{variant:"primary"},{default:a(()=>[...o[0]||(o[0]=[l("Default",-1)])]),_:1}),n(i,{variant:"primary","data-demo-state":"hover"},{default:a(()=>[...o[1]||(o[1]=[l("Hover",-1)])]),_:1}),n(i,{variant:"primary","data-demo-state":"active"},{default:a(()=>[...o[2]||(o[2]=[l("Active",-1)])]),_:1}),n(i,{variant:"primary","data-demo-state":"focus"},{default:a(()=>[...o[3]||(o[3]=[l("Focus",-1)])]),_:1}),n(i,{disabled:""},{default:a(()=>[...o[4]||(o[4]=[l("Disabled",-1)])]),_:1}),n(i,{variant:"outline",loading:e.value,onClick:f},{default:a(()=>[l(m(e.value?"Loading…":"Loading 실행"),1)]),_:1},8,["loading"]),t.value?(r(),d("p",J,m(t.value),1)):k("",!0)]))}},Q=p(K,[["__scopeId","data-v-be13f128"]]),W=`<script setup>
import BaseButton from '../../components/ui/BaseButton.vue'
import { onBeforeUnmount, ref } from 'vue'

const loading = ref(false)
const message = ref('')
let timer

function load() {
  loading.value = true
  message.value = '처리 중입니다.'
  timer = setTimeout(() => {
    loading.value = false
    message.value = '처리가 완료되었습니다.'
  }, 1600)
}

onBeforeUnmount(() => clearTimeout(timer))
<\/script>

<template>
  <div class="demo">
    <BaseButton variant="primary">Default</BaseButton>
    <BaseButton variant="primary" data-demo-state="hover">Hover</BaseButton>
    <BaseButton variant="primary" data-demo-state="active">Active</BaseButton>
    <BaseButton variant="primary" data-demo-state="focus">Focus</BaseButton>
    <BaseButton disabled>Disabled</BaseButton>
    <BaseButton variant="outline" :loading="loading" @click="load">{{ loading ? 'Loading…' : 'Loading 실행' }}</BaseButton>
    <p v-if="message" class="demo__result" role="status">{{ message }}</p>
  </div>
</template>

<style scoped lang="scss">
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}
.demo__result { flex-basis: 100%; color: var(--text-secondary); }
</style>
`,X={class:"demo"},Y={__name:"ButtonIcon",setup(s){return(e,t)=>(r(),d("div",X,[n(i,{variant:"primary"},{prefix:a(()=>[n(B(G),{size:16,"aria-hidden":"true"})]),default:a(()=>[t[0]||(t[0]=l("Left Icon",-1))]),_:1}),n(i,{variant:"outline"},{suffix:a(()=>[n(B(I),{size:16,"aria-hidden":"true"})]),default:a(()=>[t[1]||(t[1]=l("Right Icon",-1))]),_:1}),n(i,{"aria-label":"설정"},{prefix:a(()=>[n(B(R),{size:16,"aria-hidden":"true"})]),_:1})]))}},Z=p(Y,[["__scopeId","data-v-d0d6ce59"]]),ee=`<script setup>
import BaseButton from '../../components/ui/BaseButton.vue'
import { ArrowRight, Plus, Settings } from '@lucide/vue'
<\/script>

<template>
  <div class="demo">
    <BaseButton variant="primary"><template #prefix><Plus :size="16" aria-hidden="true" /></template>Left Icon</BaseButton>
    <BaseButton variant="outline">Right Icon<template #suffix><ArrowRight :size="16" aria-hidden="true" /></template></BaseButton>
    <BaseButton aria-label="설정"><template #prefix><Settings :size="16" aria-hidden="true" /></template></BaseButton>
  </div>
</template>

<style scoped lang="scss">
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}
</style>
`,te={class:"demo"},ne={class:"demo__group",role:"group","aria-label":"정렬"},ae={__name:"ButtonGroup",setup(s){const e=v("Left"),t=["Left","Center","Right"];return(u,f)=>(r(),d("div",te,[S("div",ne,[(r(),d(y,null,b(t,c=>n(i,{key:c,variant:e.value===c?"primary":"default","aria-pressed":e.value===c,onClick:o=>e.value=c},{default:a(()=>[l(m(c),1)]),_:2},1032,["variant","aria-pressed","onClick"])),64))]),n(i,{variant:"secondary",block:""},{default:a(()=>[...f[0]||(f[0]=[l("Block Button",-1)])]),_:1})]))}},se=p(ae,[["__scopeId","data-v-a73ac0b7"]]),oe=`<script setup>
import BaseButton from '../../components/ui/BaseButton.vue'
import { ref } from 'vue'

const alignment = ref('Left')
const alignments = ['Left', 'Center', 'Right']
<\/script>

<template>
  <div class="demo">
    <div class="demo__group" role="group" aria-label="정렬">
      <BaseButton v-for="item in alignments" :key="item"
        :variant="alignment === item ? 'primary' : 'default'" :aria-pressed="alignment === item"
        @click="alignment = item">{{ item }}</BaseButton>
    </div>
    <BaseButton variant="secondary" block>Block Button</BaseButton>
  </div>
</template>

<style scoped lang="scss">
.demo { display: grid; gap: var(--space-4); max-width: 420px; }
.demo__group { display: flex; flex-wrap: wrap; gap: var(--space-2); }
</style>
`,ue={__name:"ButtonView",setup(s){const e={title:"Button",description:"클릭, 저장, 제출처럼 사용자가 실행할 수 있는 동작을 제공하는 컴포넌트입니다.",examples:[{title:"Basic Button",description:"작업의 중요도와 목적에 따라 버튼의 스타일을 선택합니다.",component:N,source:U},{title:"Button Size",description:"화면의 밀도에 맞춰 Small, Medium, Large 크기를 사용합니다.",component:O,source:j},{title:"Button State",description:"상태별 스타일을 비교하고 Loading 버튼을 눌러 비동기 처리 상태를 확인합니다.",component:Q,source:W},{title:"Icon Button",description:"아이콘을 텍스트 앞뒤에 배치하거나 아이콘만으로 동작을 표시합니다.",component:Z,source:ee},{title:"Button Group",description:"간격을 둔 가로 버튼 그룹과 컨테이너 너비를 채우는 버튼을 구성합니다.",component:se,source:oe}],props:[["variant","버튼의 시각적 스타일","'primary' | 'secondary' | 'default' | 'outline' | 'ghost' | 'text' | 'danger'","'default'"],["size","버튼 크기","'small' | 'medium' | 'large'","'medium'"],["disabled","클릭과 키보드 입력 비활성화","boolean","false"],["loading","로딩 아이콘 표시 및 실행 중 입력 차단","boolean","false"],["block","컨테이너 너비를 채움","boolean","false"],["type","네이티브 버튼의 유형","'button' | 'submit' | 'reset'","'button'"]],events:[["click","활성화된 버튼을 눌렀을 때","MouseEvent"]],slots:[["default","버튼 라벨","—"],["prefix","라벨 앞에 표시할 내용. 로딩 시 스피너로 대체됩니다.","—"],["suffix","라벨 뒤에 표시할 내용","—"]],notes:["아이콘만 사용하는 버튼에는 aria-label로 동작의 이름을 지정하세요.","폼을 제출하는 동작에는 type=submit을 지정하세요. 비동기 작업 중에는 loading을 사용해 중복 실행을 방지하세요."]};return(t,u)=>(r(),x(h,{guide:e}))}};export{ue as default};

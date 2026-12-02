import{_ as v,b as w,C as I}from"./ComponentGuide-BsojhL4Z.js";import{c as U,l as A,o as i,a as c,j as r,m as z,u as b,b as f,g as x,r as y,f as k,t as B,n as D,q as C,e as p,h as m,F as _,d as g,s as F,w as S}from"./index-CeuzoBM6.js";const G={name:"minus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}]]},N=U(G),H=["data-demo-state"],j=["checked",".indeterminate","disabled","value","aria-labelledby","aria-describedby"],E={class:"base-checkbox__indicator","aria-hidden":"true"},L={key:0,class:"base-checkbox__text"},M=["id"],q=["id"],O=Object.assign({inheritAttrs:!1},{__name:"BaseCheckbox",props:{modelValue:{type:[Boolean,Array],default:!1},label:{type:String,default:""},value:{type:[String,Number],default:void 0},disabled:Boolean,indeterminate:Boolean,description:{type:String,default:""}},emits:["update:modelValue","change"],setup(n,{emit:o}){const t=n,l=o,s=A(),d=C(()=>Array.isArray(t.modelValue)?t.modelValue.includes(t.value):t.modelValue);function a(e){const h=e.target.checked,V=Array.isArray(t.modelValue)?h?[...t.modelValue,t.value]:t.modelValue.filter($=>$!==t.value):h;e.target.indeterminate=t.indeterminate,l("update:modelValue",V),l("change",V,e)}return(e,h)=>(i(),c("label",{class:D(["base-checkbox",{"base-checkbox--disabled":n.disabled}]),"data-demo-state":e.$attrs["data-demo-state"]},[r("input",z(e.$attrs,{class:"base-checkbox__control",type:"checkbox",checked:d.value,".indeterminate":n.indeterminate,disabled:n.disabled,value:n.value,"aria-labelledby":e.$attrs["aria-labelledby"]??(!e.$attrs["aria-label"]&&(n.label||e.$slots.default)?b(s)+"-label":void 0),"aria-describedby":[e.$attrs["aria-describedby"],(n.description||e.$slots.description)&&b(s)+"-description"].filter(Boolean).join(" ")||void 0,onChange:a}),null,48,j),r("span",E,[n.indeterminate?(i(),f(b(N),{key:0,size:13,"stroke-width":3})):d.value?(i(),f(b(w),{key:1,size:13,"stroke-width":3})):x("",!0)]),n.label||n.description||e.$slots.default||e.$slots.description?(i(),c("span",L,[r("span",{id:b(s)+"-label"},[y(e.$slots,"default",{},()=>[k(B(n.label),1)])],8,M),n.description||e.$slots.description?(i(),c("span",{key:0,id:b(s)+"-description",class:"base-checkbox__description"},[y(e.$slots,"description",{},()=>[k(B(n.description),1)])],8,q)):x("",!0)])):x("",!0)],10,H))}}),u=v(O,[["__scopeId","data-v-e40eb21a"]]),P={class:"demo"},T={__name:"CheckboxBasic",setup(n){const o=m(!1),t=m(!0),l=m(!0),s=m(!1);return(d,a)=>(i(),c("div",P,[p(u,{modelValue:o.value,"onUpdate:modelValue":a[0]||(a[0]=e=>o.value=e),label:"Unchecked"},null,8,["modelValue"]),p(u,{modelValue:t.value,"onUpdate:modelValue":a[1]||(a[1]=e=>t.value=e),label:"Checked"},null,8,["modelValue"]),p(u,{modelValue:s.value,"onUpdate:modelValue":a[2]||(a[2]=e=>s.value=e),indeterminate:l.value,label:"Indeterminate",onChange:a[3]||(a[3]=e=>l.value=!1)},null,8,["modelValue","indeterminate"])]))}},J=v(T,[["__scopeId","data-v-bdc54b6a"]]),K=`<script setup>
import BaseCheckbox from '../../components/ui/BaseCheckbox.vue'
import { ref } from 'vue'

const unchecked = ref(false)
const checked = ref(true)
const partial = ref(true)
const choice = ref(false)
<\/script>

<template>
  <div class="demo">
    <BaseCheckbox v-model="unchecked" label="Unchecked" />
    <BaseCheckbox v-model="checked" label="Checked" />
    <BaseCheckbox v-model="choice" :indeterminate="partial" label="Indeterminate" @change="partial = false" />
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
`,Q={class:"demo"},R={__name:"CheckboxState",setup(n){const o=F([{label:"Default",checked:!1},{label:"Hover",checked:!1,state:"hover"},{label:"Focus",checked:!1,state:"focus"},{label:"Disabled",checked:!1,disabled:!0},{label:"Disabled Checked",checked:!0,disabled:!0}]);return(t,l)=>(i(),c("div",Q,[(i(!0),c(_,null,g(o,s=>(i(),f(u,{key:s.label,modelValue:s.checked,"onUpdate:modelValue":d=>s.checked=d,label:s.label,disabled:s.disabled,"data-demo-state":s.state},null,8,["modelValue","onUpdate:modelValue","label","disabled","data-demo-state"]))),128))]))}},W=v(R,[["__scopeId","data-v-16c74163"]]),X=`<script setup>
import BaseCheckbox from '../../components/ui/BaseCheckbox.vue'
import { reactive } from 'vue'

const states = reactive([
  { label: 'Default', checked: false },
  { label: 'Hover', checked: false, state: 'hover' },
  { label: 'Focus', checked: false, state: 'focus' },
  { label: 'Disabled', checked: false, disabled: true },
  { label: 'Disabled Checked', checked: true, disabled: true },
])
<\/script>

<template>
  <div class="demo">
    <BaseCheckbox v-for="item in states" :key="item.label" v-model="item.checked"
      :label="item.label" :disabled="item.disabled" :data-demo-state="item.state" />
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
`,Y={class:"demo"},Z={class:"demo__fieldset"},ee={class:"demo__options"},te={class:"demo__fieldset"},ae={class:"demo__options demo__options--vertical"},le={__name:"CheckboxGroup",setup(n){const o=["Vue","SCSS","Vite"],t=m(["Vue"]),l=m(["SCSS"]);return(s,d)=>(i(),c("div",Y,[r("fieldset",Z,[d[2]||(d[2]=r("legend",null,"Horizontal",-1)),r("div",ee,[(i(),c(_,null,g(o,a=>p(u,{key:a,modelValue:t.value,"onUpdate:modelValue":d[0]||(d[0]=e=>t.value=e),label:a,value:a},null,8,["modelValue","label","value"])),64))])]),r("fieldset",te,[d[3]||(d[3]=r("legend",null,"Vertical",-1)),r("div",ae,[(i(),c(_,null,g(o,a=>p(u,{key:a,modelValue:l.value,"onUpdate:modelValue":d[1]||(d[1]=e=>l.value=e),label:a,value:a},null,8,["modelValue","label","value"])),64))])])]))}},ne=v(le,[["__scopeId","data-v-ab020ecc"]]),se=`<script setup>
import BaseCheckbox from '../../components/ui/BaseCheckbox.vue'
import { ref } from 'vue'

const choices = ['Vue', 'SCSS', 'Vite']
const horizontal = ref(['Vue'])
const vertical = ref(['SCSS'])
<\/script>

<template>
  <div class="demo">
    <fieldset class="demo__fieldset">
      <legend>Horizontal</legend>
      <div class="demo__options">
        <BaseCheckbox v-for="item in choices" :key="item" v-model="horizontal" :label="item" :value="item" />
      </div>
    </fieldset>
    <fieldset class="demo__fieldset">
      <legend>Vertical</legend>
      <div class="demo__options demo__options--vertical">
        <BaseCheckbox v-for="item in choices" :key="item" v-model="vertical" :label="item" :value="item" />
      </div>
    </fieldset>
  </div>
</template>

<style scoped lang="scss">
.demo { display: flex; flex-wrap: wrap; gap: var(--space-8); }
.demo__fieldset { min-width: 0; padding: 0; margin: 0; border: 0; }
.demo__fieldset legend { padding: 0; margin-bottom: var(--space-2); font-weight: 600; }
.demo__options { display: flex; flex-wrap: wrap; gap: var(--space-3); }
.demo__options--vertical { flex-direction: column; }
</style>
`,oe={class:"demo"},de={class:"demo__options"},ie={__name:"CheckboxAll",setup(n){const o=["Button","Input","Select"],t=m(["Button"]),l=C({get:()=>t.value.length===o.length,set:d=>{t.value=d?[...o]:[]}}),s=C(()=>t.value.length>0&&!l.value);return(d,a)=>(i(),c("fieldset",oe,[a[2]||(a[2]=r("legend",{class:"demo__legend"},"컴포넌트 선택",-1)),p(u,{modelValue:l.value,"onUpdate:modelValue":a[0]||(a[0]=e=>l.value=e),indeterminate:s.value,label:"전체 선택"},null,8,["modelValue","indeterminate"]),r("div",de,[(i(),c(_,null,g(o,e=>p(u,{key:e,modelValue:t.value,"onUpdate:modelValue":a[1]||(a[1]=h=>t.value=h),label:e,value:e},null,8,["modelValue","label","value"])),64))])]))}},ce=v(ie,[["__scopeId","data-v-b05f35f7"]]),re=`<script setup>
import BaseCheckbox from '../../components/ui/BaseCheckbox.vue'
import { computed, ref } from 'vue'

const options = ['Button', 'Input', 'Select']
const selected = ref(['Button'])
const allSelected = computed({
  get: () => selected.value.length === options.length,
  set: (checked) => { selected.value = checked ? [...options] : [] },
})
const partial = computed(() => selected.value.length > 0 && !allSelected.value)
<\/script>

<template>
  <fieldset class="demo">
    <legend class="demo__legend">컴포넌트 선택</legend>
    <BaseCheckbox v-model="allSelected" :indeterminate="partial" label="전체 선택" />
    <div class="demo__options">
      <BaseCheckbox v-for="item in options" :key="item" v-model="selected" :label="item" :value="item" />
    </div>
  </fieldset>
</template>

<style scoped lang="scss">
.demo { min-width: 0; padding: 0; margin: 0; border: 0; }
.demo__legend { padding: 0; margin-bottom: var(--space-2); font-weight: 600; }
.demo__options { display: flex; flex-wrap: wrap; gap: var(--space-4); margin-top: var(--space-3); }
</style>
`,ue={class:"demo"},me={__name:"CheckboxFeatures",setup(n){const o=m(!1);return(t,l)=>(i(),c("div",ue,[p(u,{modelValue:o.value,"onUpdate:modelValue":l[0]||(l[0]=s=>o.value=s)},{description:S(()=>[...l[1]||(l[1]=[k("컴포넌트 가이드의 변경 소식을 이메일로 받습니다.",-1)])]),default:S(()=>[l[2]||(l[2]=k(" 업데이트 받기 ",-1))]),_:1},8,["modelValue"])]))}},pe=v(me,[["__scopeId","data-v-3f634884"]]),be=`<script setup>
import BaseCheckbox from '../../components/ui/BaseCheckbox.vue'
import { ref } from 'vue'

const subscribed = ref(false)
<\/script>

<template>
  <div class="demo">
    <BaseCheckbox v-model="subscribed">
      업데이트 받기
      <template #description>컴포넌트 가이드의 변경 소식을 이메일로 받습니다.</template>
    </BaseCheckbox>
  </div>
</template>

<style scoped lang="scss">
.demo { display: flex; }
.demo :deep(.base-checkbox__indicator) { border-radius: 50%; }
</style>
`,fe={__name:"CheckboxView",setup(n){const o={title:"Checkbox",description:"독립적인 항목을 선택하거나, 여러 항목의 선택 상태를 한 번에 제어할 때 사용합니다.",examples:[{title:"Basic Checkbox",description:"선택, 미선택, 일부 선택 상태를 확인합니다.",component:J,source:K},{title:"Checkbox State",description:"호버, 포커스, 비활성 상태를 비교합니다.",component:W,source:X},{title:"Checkbox Group",description:"가로와 세로로 배치한 그룹에서 여러 값을 독립적으로 선택합니다.",component:ne,source:se},{title:"Select All",description:"전체 선택과 개별 항목의 일부 선택 상태가 서로 연동됩니다.",component:ce,source:re},{title:"Additional Features",description:"라벨과 보조 설명을 함께 표시하고 체크 표시의 모양을 변경합니다.",component:pe,source:be}],props:[["modelValue","선택 여부 또는 그룹에서 선택한 값 목록","boolean | (string | number)[]","false"],["label","체크박스에 표시할 라벨","string","''"],["value","그룹에서 이 항목을 식별하는 값","string | number","undefined"],["disabled","선택 및 포커스 비활성화","boolean","false"],["indeterminate","일부 선택 표시","boolean","false"],["description","라벨 아래에 표시할 보조 설명","string","''"]],events:[["update:modelValue","선택 상태 또는 그룹 값 목록 갱신","boolean | (string | number)[]"],["change","사용자가 선택 상태를 바꿨을 때","(value, event: Event)"]],slots:[["default","체크박스 라벨. label 값을 대체합니다.","—"],["description","보조 설명. description 값을 대체합니다.","—"]],notes:["그룹에는 각 체크박스의 value를 지정하고 같은 배열을 v-model에 연결하세요.","일부 선택 여부는 선택된 배열을 기준으로 계산하세요. 전체 선택을 눌렀을 때는 그룹 모델 값을 업데이트하세요."]};return(t,l)=>(i(),f(I,{guide:o}))}};export{fe as default};

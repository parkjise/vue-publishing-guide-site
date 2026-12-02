import{_ as j,a as Z,b as ee,C as le}from"./ComponentGuide-BsojhL4Z.js";import{k as ae,l as te,v as ne,x as se,i as oe,o as s,a as i,j as x,F as k,d as B,t as w,m as ie,u as h,e as V,X as ue,g as D,y as N,n as M,f as re,b as P,q as S,h as f,z as ce,s as de}from"./index-CeuzoBM6.js";const pe=["disabled","readonly","value","placeholder","aria-expanded","aria-controls","aria-activedescendant","aria-autocomplete","aria-invalid"],me=["disabled","aria-label"],be=["id","aria-label","aria-multiselectable"],ve=["role","aria-label"],fe={key:0,class:"base-select__group-label","aria-hidden":"true"},_e=["id","data-index","aria-selected","aria-disabled","onClick"],ge={key:0,class:"base-select__empty",role:"option","aria-disabled":"true","aria-selected":"false"},he=Object.assign({inheritAttrs:!1},{__name:"BaseSelect",props:{modelValue:{type:[String,Number,Array],default:null},options:{type:Array,default:()=>[]},placeholder:{type:String,default:"선택하세요"},size:{type:String,default:"medium"},disabled:Boolean,multiple:Boolean,searchable:Boolean,clearable:Boolean,status:{type:String,default:"default"}},emits:["update:modelValue","change","open-change","clear"],setup(u,{emit:c}){const n=u,m=c,b=ae(),t=te(),o=f(null),_=f(null),A=f(null),p=f(!1),z=f(""),g=f(-1),E=S(()=>{const e=[];for(const l of n.options)Array.isArray(l.options)?e.push({label:l.label,options:l.options}):e.at(-1)?.label==null&&e.length?e.at(-1).options.push(l):e.push({label:null,options:[l]});return e}),y=S(()=>n.multiple?Array.isArray(n.modelValue)?n.modelValue:[]:n.modelValue==null?[]:[n.modelValue]),q=S(()=>E.value.flatMap(e=>e.options)),I=S(()=>y.value.map(e=>q.value.find(l=>l.value===e)??{label:String(e),value:e})),L=S(()=>{const e=n.searchable?z.value.trim().toLocaleLowerCase():"";let l=0;return E.value.map(a=>({label:a.label,options:a.options.filter(r=>String(r.label).toLocaleLowerCase().includes(e)).map(r=>({...r,index:l++}))})).filter(a=>a.options.length)}),U=S(()=>L.value.flatMap(e=>e.options)),$=S(()=>U.value.filter(e=>!e.disabled)),K=S(()=>p.value&&n.searchable?z.value:n.multiple?"":I.value[0]?.label??""),X=S(()=>g.value<0?void 0:`${t}-option-${g.value}`);function O(e){g.value=e??-1,!(g.value<0)&&ce(()=>{const l=A.value?.querySelector(`[data-index="${g.value}"]`),a=A.value;if(!l||!a)return;const r=l.getBoundingClientRect(),d=a.getBoundingClientRect();r.top<d.top&&(a.scrollTop+=r.top-d.top),r.bottom>d.bottom&&(a.scrollTop+=r.bottom-d.bottom)})}function v(e,l=!1){if(!(p.value===e||e&&n.disabled)){if(p.value=e,z.value="",e){const a=l?$.value.at(-1):$.value.find(r=>y.value.includes(r.value))??$.value[0];O(a?.index)}else g.value=-1;m("open-change",e)}}function F(e){m("update:modelValue",e),m("change",e)}function T(e){if(!(!e||e.disabled)){if(n.multiple){const l=y.value.includes(e.value)?y.value.filter(a=>a!==e.value):[...y.value,e.value];F(l),z.value&&(z.value="",O($.value.find(a=>a.value===e.value)?.index))}else F(e.value),v(!1);_.value?.focus()}}function H(){F(n.multiple?[]:null),m("clear"),_.value?.focus()}function J(e){v(!0),z.value=e.target.value,O($.value[0]?.index)}function Q(e){if(e.isComposing)return;const l=e.key;if(l==="ArrowDown"||l==="ArrowUp"){e.preventDefault();const a=l==="ArrowDown"?1:-1;if(!p.value){v(!0,a===-1);return}const r=$.value,d=r.findIndex(Y=>Y.index===g.value),R=d===-1?a===1?0:r.length-1:(d+a+r.length)%r.length;O(r[R]?.index)}else l==="Enter"||l===" "&&!n.searchable?(e.preventDefault(),p.value?T(U.value[g.value]):v(!0)):l==="Escape"&&p.value&&(e.preventDefault(),e.stopPropagation(),v(!1))}function G(e){o.value?.contains(e.target)||v(!1)}function W(e){o.value?.contains(e.relatedTarget)||v(!1)}return ne(()=>n.disabled,e=>{e&&v(!1)}),se(()=>document.addEventListener("pointerdown",G)),oe(()=>document.removeEventListener("pointerdown",G)),(e,l)=>(s(),i("div",{ref_key:"root",ref:o,class:M(["base-select",`base-select--${u.size}`]),onFocusout:W},[x("div",{class:M(["base-select__field",{"base-select__field--open":p.value||h(b)["data-demo-state"]==="focus","base-select__field--disabled":u.disabled,"base-select__field--error":u.status==="error"}])},[(s(!0),i(k,null,B(u.multiple?I.value:[],a=>(s(),i("span",{key:a.value,class:"base-select__chip"},w(a.label),1))),128)),x("input",ie(h(b),{ref_key:"control",ref:_,class:"base-select__control",role:"combobox",disabled:u.disabled,readonly:!u.searchable,value:K.value,placeholder:I.value.length&&u.multiple?"":u.placeholder,"aria-expanded":p.value,"aria-controls":p.value?h(t):void 0,"aria-activedescendant":p.value?X.value:void 0,"aria-autocomplete":u.searchable?"list":"none","aria-invalid":u.status==="error"||void 0,onClick:l[0]||(l[0]=a=>v(u.searchable||!p.value)),onInput:J,onKeydown:Q}),null,16,pe),u.clearable&&y.value.length&&!u.disabled?(s(),i("button",{key:0,class:"base-select__action",type:"button","aria-label":"선택 지우기",onClick:H},[V(h(ue),{size:14,"aria-hidden":"true"})])):D("",!0),x("button",{class:"base-select__action",type:"button",tabindex:"-1",disabled:u.disabled,"aria-label":p.value?"옵션 닫기":"옵션 열기",onMousedown:l[1]||(l[1]=N(()=>{},["prevent"])),onClick:l[2]||(l[2]=a=>{_.value?.focus(),v(!p.value)})},[V(h(Z),{size:16,"aria-hidden":"true",class:"base-select__chevron"})],40,me)],2),p.value?(s(),i("div",{key:0,id:h(t),ref_key:"list",ref:A,class:"base-select__list",role:"listbox","aria-label":h(b)["aria-label"]??"선택 옵션","aria-multiselectable":u.multiple||void 0},[(s(!0),i(k,null,B(L.value,(a,r)=>(s(),i("div",{key:r,role:a.label?"group":"presentation","aria-label":a.label||void 0},[a.label?(s(),i("div",fe,w(a.label),1)):D("",!0),(s(!0),i(k,null,B(a.options,d=>(s(),i("div",{id:`${h(t)}-option-${d.index}`,key:d.value,"data-index":d.index,class:M(["base-select__option",{"base-select__option--active":d.index===g.value}]),role:"option","aria-selected":y.value.includes(d.value),"aria-disabled":d.disabled||void 0,onMousedown:l[3]||(l[3]=N(()=>{},["prevent"])),onClick:R=>T(d)},[re(w(d.label)+" ",1),y.value.includes(d.value)?(s(),P(h(ee),{key:0,size:16,"aria-hidden":"true"})):D("",!0)],42,_e))),128))],8,ve))),128)),U.value.length?D("",!0):(s(),i("div",ge," 선택할 항목이 없습니다. "))],8,be)):D("",!0)],34))}}),C=j(he,[["__scopeId","data-v-e98ea639"]]),Se={class:"demo"},ye=["id"],xe={__name:"SelectBasic",setup(u){const c=[{label:"서울",value:"seoul"},{label:"부산",value:"busan"},{label:"제주",value:"jeju"}],n=f([{label:"Default",value:null},{label:"Placeholder",value:null,placeholder:"도시를 선택하세요"},{label:"Selected Value",value:"seoul"}]);return(m,b)=>(s(),i("div",Se,[(s(!0),i(k,null,B(n.value,t=>(s(),i("div",{key:t.label,class:"demo__item"},[x("span",{class:"demo__label",id:"select-basic-"+t.label.replaceAll(" ","-")},w(t.label),9,ye),V(C,{modelValue:t.value,"onUpdate:modelValue":o=>t.value=o,options:c,placeholder:t.placeholder,"aria-labelledby":"select-basic-"+t.label.replaceAll(" ","-")},null,8,["modelValue","onUpdate:modelValue","placeholder","aria-labelledby"])]))),128))]))}},Ve=j(xe,[["__scopeId","data-v-d3e90b61"]]),ke=`<script setup>
import BaseSelect from '../../components/ui/BaseSelect.vue'
import { ref } from 'vue'

const options = [
  { label: '서울', value: 'seoul' },
  { label: '부산', value: 'busan' },
  { label: '제주', value: 'jeju' },
]
const examples = ref([
  { label: 'Default', value: null },
  { label: 'Placeholder', value: null, placeholder: '도시를 선택하세요' },
  { label: 'Selected Value', value: 'seoul' },
])
<\/script>

<template>
  <div class="demo">
    <div v-for="item in examples" :key="item.label" class="demo__item">
      <span class="demo__label" :id="'select-basic-' + item.label.replaceAll(' ', '-')">{{ item.label }}</span>
      <BaseSelect v-model="item.value" :options="options" :placeholder="item.placeholder"
        :aria-labelledby="'select-basic-' + item.label.replaceAll(' ', '-')" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: var(--space-4);
  align-items: end;
}
.demo__item {
  display: grid;
  gap: var(--space-1);
  min-width: 0;
}
.demo__label { color: var(--text-secondary); font-size: 0.8125rem; font-weight: 600; }
</style>
`,Be={class:"demo"},we=["for"],ze={__name:"SelectSize",setup(u){const c=[{label:"서울",value:"seoul"},{label:"부산",value:"busan"},{label:"제주",value:"jeju"}],n=de({small:null,medium:null,large:null});return(m,b)=>(s(),i("div",Be,[(s(),i(k,null,B({small:"Small",medium:"Medium",large:"Large"},(t,o)=>x("div",{key:o,class:"demo__item"},[x("label",{class:"demo__label",for:"select-size-"+o},w(t),9,we),V(C,{id:"select-size-"+o,modelValue:n[o],"onUpdate:modelValue":_=>n[o]=_,options:c,size:o},null,8,["id","modelValue","onUpdate:modelValue","size"])])),64))]))}},$e=j(ze,[["__scopeId","data-v-a300fab7"]]),Ce=`<script setup>
import BaseSelect from '../../components/ui/BaseSelect.vue'
import { reactive } from 'vue'

const options = [
  { label: '서울', value: 'seoul' },
  { label: '부산', value: 'busan' },
  { label: '제주', value: 'jeju' },
]
const values = reactive({ small: null, medium: null, large: null })
<\/script>

<template>
  <div class="demo">
    <div v-for="(label, size) in { small: 'Small', medium: 'Medium', large: 'Large' }" :key="size" class="demo__item">
      <label class="demo__label" :for="'select-size-' + size">{{ label }}</label>
      <BaseSelect :id="'select-size-' + size" v-model="values[size]"
        :options="options" :size="size" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: var(--space-4);
  align-items: end;
}
.demo__item {
  display: grid;
  gap: var(--space-1);
  min-width: 0;
}
.demo__label { color: var(--text-secondary); font-size: 0.8125rem; font-weight: 600; }
</style>
`,je={class:"demo"},Ae=["for"],De={__name:"SelectState",setup(u){const c=[{label:"서울",value:"seoul"},{label:"부산",value:"busan"},{label:"제주",value:"jeju"}],n=f([{label:"Default",value:null},{label:"Focus",value:null,state:"focus"},{label:"Disabled",value:"seoul",disabled:!0},{label:"Error",value:null,status:"error"}]);return(m,b)=>(s(),i("div",je,[(s(!0),i(k,null,B(n.value,t=>(s(),i("div",{key:t.label,class:"demo__item"},[x("label",{class:"demo__label",for:"select-state-"+t.label},w(t.label),9,Ae),V(C,{id:"select-state-"+t.label,modelValue:t.value,"onUpdate:modelValue":o=>t.value=o,options:c,disabled:t.disabled,status:t.status,"data-demo-state":t.state},null,8,["id","modelValue","onUpdate:modelValue","disabled","status","data-demo-state"])]))),128))]))}},Oe=j(De,[["__scopeId","data-v-7d0aeffd"]]),Ie=`<script setup>
import BaseSelect from '../../components/ui/BaseSelect.vue'
import { ref } from 'vue'

const options = [
  { label: '서울', value: 'seoul' },
  { label: '부산', value: 'busan' },
  { label: '제주', value: 'jeju' },
]
const examples = ref([
  { label: 'Default', value: null },
  { label: 'Focus', value: null, state: 'focus' },
  { label: 'Disabled', value: 'seoul', disabled: true },
  { label: 'Error', value: null, status: 'error' },
])
<\/script>

<template>
  <div class="demo">
    <div v-for="item in examples" :key="item.label" class="demo__item">
      <label class="demo__label" :for="'select-state-' + item.label">{{ item.label }}</label>
      <BaseSelect :id="'select-state-' + item.label" v-model="item.value" :options="options"
        :disabled="item.disabled" :status="item.status" :data-demo-state="item.state" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: var(--space-4);
  align-items: end;
}
.demo__item {
  display: grid;
  gap: var(--space-1);
  min-width: 0;
}
.demo__label { color: var(--text-secondary); font-size: 0.8125rem; font-weight: 600; }
</style>
`,Ue={class:"demo"},Fe=["for"],Me={__name:"SelectType",setup(u){const c=[{label:"서울",value:"seoul"},{label:"부산",value:"busan"},{label:"제주",value:"jeju"}],n=[{label:"수도권",options:[c[0],{label:"인천",value:"incheon"}]},{label:"그 외 지역",options:[c[1],c[2]]}],m=f([{label:"Single Select",value:null},{label:"Multiple Select",value:["seoul"],multiple:!0},{label:"Searchable Select",value:null,searchable:!0},{label:"Clearable Select",value:"busan",clearable:!0},{label:"Grouped Options",value:null,options:n}]);return(b,t)=>(s(),i("div",Ue,[(s(!0),i(k,null,B(m.value,(o,_)=>(s(),i("div",{key:o.label,class:"demo__item"},[x("label",{class:"demo__label",for:"select-type-"+_},w(o.label),9,Fe),V(C,{id:"select-type-"+_,modelValue:o.value,"onUpdate:modelValue":A=>o.value=A,options:o.options??c,multiple:o.multiple,searchable:o.searchable,clearable:o.clearable},null,8,["id","modelValue","onUpdate:modelValue","options","multiple","searchable","clearable"])]))),128))]))}},Ee=j(Me,[["__scopeId","data-v-61f6979b"]]),Le=`<script setup>
import BaseSelect from '../../components/ui/BaseSelect.vue'
import { ref } from 'vue'

const options = [
  { label: '서울', value: 'seoul' },
  { label: '부산', value: 'busan' },
  { label: '제주', value: 'jeju' },
]
const grouped = [
  { label: '수도권', options: [options[0], { label: '인천', value: 'incheon' }] },
  { label: '그 외 지역', options: [options[1], options[2]] },
]
const examples = ref([
  { label: 'Single Select', value: null },
  { label: 'Multiple Select', value: ['seoul'], multiple: true },
  { label: 'Searchable Select', value: null, searchable: true },
  { label: 'Clearable Select', value: 'busan', clearable: true },
  { label: 'Grouped Options', value: null, options: grouped },
])
<\/script>

<template>
  <div class="demo">
    <div v-for="(item, index) in examples" :key="item.label" class="demo__item">
      <label class="demo__label" :for="'select-type-' + index">{{ item.label }}</label>
      <BaseSelect :id="'select-type-' + index" v-model="item.value" :options="item.options ?? options"
        :multiple="item.multiple" :searchable="item.searchable" :clearable="item.clearable" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: var(--space-4);
  align-items: end;
}
.demo__item {
  display: grid;
  gap: var(--space-1);
  min-width: 0;
}
.demo__label { color: var(--text-secondary); font-size: 0.8125rem; font-weight: 600; }
</style>
`,Te={class:"demo"},Ge={__name:"SelectFeatures",setup(u){const c=f(null),n=[{label:"Vue",value:"vue"},{label:"React (선택 불가)",value:"react",disabled:!0},{label:"Svelte",value:"svelte"}];return(m,b)=>(s(),i("div",Te,[V(C,{modelValue:c.value,"onUpdate:modelValue":b[0]||(b[0]=t=>c.value=t),options:n,searchable:"",clearable:"","aria-label":"프레임워크",placeholder:"프레임워크 검색"},null,8,["modelValue"]),V(C,{options:[],"aria-label":"빈 옵션 목록",placeholder:"빈 옵션 목록"})]))}},Re=j(Ge,[["__scopeId","data-v-17c92d9f"]]),Ne=`<script setup>
import BaseSelect from '../../components/ui/BaseSelect.vue'
import { ref } from 'vue'

const value = ref(null)
const options = [
  { label: 'Vue', value: 'vue' },
  { label: 'React (선택 불가)', value: 'react', disabled: true },
  { label: 'Svelte', value: 'svelte' },
]
<\/script>

<template>
  <div class="demo">
    <BaseSelect v-model="value" :options="options" searchable clearable
      aria-label="프레임워크" placeholder="프레임워크 검색" />
    <BaseSelect :options="[]" aria-label="빈 옵션 목록" placeholder="빈 옵션 목록" />
  </div>
</template>

<style scoped lang="scss">
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: var(--space-4);
  align-items: end;
}
</style>
`,Ke={__name:"SelectView",setup(u){const c={title:"Select",description:"옵션 목록에서 하나 또는 여러 개의 값을 선택할 때 사용합니다.",examples:[{title:"Basic Select",description:"기본 옵션 목록, 플레이스홀더, 미리 선택된 값을 확인합니다.",component:Ve,source:ke},{title:"Select Size",description:"같은 옵션 목록을 세 가지 높이로 표시합니다.",component:$e,source:Ce},{title:"Select State",description:"포커스, 비활성화, 오류 표시 상태를 비교합니다.",component:Oe,source:Ie},{title:"Select Type",description:"단일·다중 선택, 검색, 초기화, 옵션 그룹을 사용할 수 있습니다.",component:Ee,source:Le},{title:"Additional Features",description:"키보드로 옵션을 선택하고 선택할 수 없는 옵션과 빈 목록을 확인합니다.",component:Re,source:Ne}],props:[["modelValue","선택한 값. 다중 선택은 배열을 사용합니다.","string | number | (string | number)[] | null","null"],["options","선택 목록. 객체 항목에는 label, value, 선택적 disabled를 사용하고 그룹에는 label과 options를 사용합니다.","(Option | OptionGroup)[]","[]"],["placeholder","선택한 값이 없을 때 표시할 문구","string","'선택하세요'"],["size","선택 필드 크기","'small' | 'medium' | 'large'","'medium'"],["disabled","드롭다운 조작 비활성화","boolean","false"],["multiple","여러 옵션 선택 허용","boolean","false"],["searchable","입력한 문구로 옵션 필터링","boolean","false"],["clearable","선택 초기화 버튼 활성화","boolean","false"],["status","선택 필드의 유효성 표시","'default' | 'error'","'default'"]],events:[["update:modelValue","선택하거나 지우면 바인딩 값 갱신","string | number | (string | number)[] | null"],["change","선택값을 변경했을 때","string | number | (string | number)[] | null"],["open-change","목록이 열리거나 닫혔을 때","boolean"],["clear","선택 지우기 버튼을 눌렀을 때","—"]],notes:["옵션 value는 그룹 전체에서 고유하게 지정하세요. 다중 선택의 초기값은 빈 배열로 설정할 수 있습니다.","방향키로 옵션을 이동하고 Enter 키로 선택합니다. Escape 키나 외부 클릭으로 목록을 닫을 수 있습니다.","label 요소의 for와 선택 필드의 id를 연결하거나 aria-label을 지정하세요."]};return(n,m)=>(s(),P(le,{guide:c}))}};export{Ke as default};

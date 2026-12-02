import{_ as y,C as D}from"./ComponentGuide-BsojhL4Z.js";import{c as B,k as U,l as E,o as l,a as t,u as r,f as S,t as V,g as p,j as $,r as M,m as F,e as v,X as q,b as h,p as N,n as w,F as x,q as z,h as b,d as k,s as j,w as T}from"./index-CeuzoBM6.js";const P={name:"at-sign",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",key:"7n84p3"}]]},A=B(P);const L={name:"eye-off",size:24,node:[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]},G=B(L);const H={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]},O=B(H);const R={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]},X=B(R),J=["for"],K={key:0,"aria-hidden":"true"},Q={key:0,class:"base-input__icon"},W=["id","type","value","placeholder","disabled","readonly","required","maxlength","aria-invalid","aria-describedby"],Y=["disabled","aria-label"],Z={key:3,class:"base-input__icon"},ee={key:1,class:"base-input__meta"},ae=["id"],le={key:1,class:"base-input__count"},te=Object.assign({inheritAttrs:!1},{__name:"BaseInput",props:{modelValue:{type:[String,Number],default:""},type:{type:String,default:"text"},size:{type:String,default:"medium"},placeholder:{type:String,default:""},disabled:Boolean,readonly:Boolean,clearable:Boolean,maxlength:{type:Number,default:void 0},status:{type:String,default:"default"},label:{type:String,default:""},required:Boolean,helperText:{type:String,default:""},errorMessage:{type:String,default:""},showCount:Boolean,passwordToggle:Boolean},emits:["update:modelValue","input","change","focus","blur","clear"],setup(e,{emit:s}){const d=e,o=s,a=U(),n=E(),g=b(null),u=b(!1),i=z(()=>String(d.modelValue??"")),_=z(()=>d.errorMessage||d.helperText);function C(){o("update:modelValue",""),o("clear"),g.value?.focus()}return(I,c)=>(l(),t("div",{class:w(["base-input",`base-input--${e.size}`])},[e.label?(l(),t("label",{key:0,class:"base-input__label",for:r(a).id??r(n)},[S(V(e.label)+" ",1),e.required?(l(),t("span",K,"*")):p("",!0)],8,J)):p("",!0),$("div",{class:w(["base-input__field",{"base-input__field--error":e.status==="error"||e.errorMessage,"base-input__field--success":e.status==="success","base-input__field--disabled":e.disabled,"base-input__field--readonly":e.readonly,"base-input__field--focused":r(a)["data-demo-state"]==="focus"}])},[I.$slots.prefix?(l(),t("span",Q,[M(I.$slots,"prefix",{},void 0)])):p("",!0),$("input",F(r(a),{id:r(a).id??r(n),ref_key:"control",ref:g,class:"base-input__control",type:e.type==="password"&&u.value?"text":e.type,value:i.value,placeholder:e.placeholder,disabled:e.disabled,readonly:e.readonly,required:e.required,maxlength:e.maxlength,"aria-invalid":e.status==="error"||!!e.errorMessage||void 0,"aria-describedby":[r(a)["aria-describedby"],_.value&&r(n)+"-message"].filter(Boolean).join(" ")||void 0,onInput:c[0]||(c[0]=m=>{o("update:modelValue",m.target.value),o("input",m)}),onChange:c[1]||(c[1]=m=>o("change",m)),onFocus:c[2]||(c[2]=m=>o("focus",m)),onBlur:c[3]||(c[3]=m=>o("blur",m))}),null,16,W),e.clearable&&i.value&&!e.disabled&&!e.readonly?(l(),t("button",{key:1,class:"base-input__action",type:"button","aria-label":"입력 지우기",onClick:C},[v(r(q),{size:15,"aria-hidden":"true"})])):p("",!0),e.type==="password"&&e.passwordToggle?(l(),t("button",{key:2,class:"base-input__action",type:"button",disabled:e.disabled,"aria-label":u.value?"비밀번호 숨기기":"비밀번호 보기",onClick:c[4]||(c[4]=m=>u.value=!u.value)},[(l(),h(N(u.value?r(G):r(O)),{size:16,"aria-hidden":"true"}))],8,Y)):p("",!0),I.$slots.suffix?(l(),t("span",Z,[M(I.$slots,"suffix",{},void 0)])):p("",!0)],2),_.value||e.showCount?(l(),t("div",ee,[_.value?(l(),t("p",{key:0,id:r(n)+"-message",class:w({"base-input__error":e.errorMessage})},V(_.value),11,ae)):p("",!0),e.showCount?(l(),t("span",le,[S(V(i.value.length),1),e.maxlength!=null?(l(),t(x,{key:0},[S(" / "+V(e.maxlength),1)],64)):p("",!0)])):p("",!0)])):p("",!0)],2))}}),f=y(te,[["__scopeId","data-v-06d6eeab"]]),ne={class:"demo"},se={__name:"InputBasic",setup(e){const s=b([{label:"Default",value:""},{label:"Placeholder",value:"",placeholder:"이름을 입력하세요"},{label:"Value",value:"Publishing Guide"}]);return(d,o)=>(l(),t("div",ne,[(l(!0),t(x,null,k(s.value,a=>(l(),h(f,{key:a.label,modelValue:a.value,"onUpdate:modelValue":n=>a.value=n,label:a.label,placeholder:a.placeholder},null,8,["modelValue","onUpdate:modelValue","label","placeholder"]))),128))]))}},oe=y(se,[["__scopeId","data-v-722a6f13"]]),ue=`<script setup>
import BaseInput from '../../components/ui/BaseInput.vue'
import { ref } from 'vue'

const examples = ref([
  { label: 'Default', value: '' },
  { label: 'Placeholder', value: '', placeholder: '이름을 입력하세요' },
  { label: 'Value', value: 'Publishing Guide' },
])
<\/script>

<template>
  <div class="demo">
    <BaseInput v-for="item in examples" :key="item.label" v-model="item.value"
      :label="item.label" :placeholder="item.placeholder" />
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
`,re={class:"demo"},de={__name:"InputSize",setup(e){const s=j({small:"",medium:"",large:""});return(d,o)=>(l(),t("div",re,[(l(),t(x,null,k({small:"Small",medium:"Medium",large:"Large"},(a,n)=>v(f,{key:n,modelValue:s[n],"onUpdate:modelValue":g=>s[n]=g,size:n,label:a,placeholder:a},null,8,["modelValue","onUpdate:modelValue","size","label","placeholder"])),64))]))}},ie=y(de,[["__scopeId","data-v-65aa4318"]]),ce=`<script setup>
import BaseInput from '../../components/ui/BaseInput.vue'
import { reactive } from 'vue'

const values = reactive({ small: '', medium: '', large: '' })
<\/script>

<template>
  <div class="demo">
    <BaseInput v-for="(label, size) in { small: 'Small', medium: 'Medium', large: 'Large' }" :key="size"
      v-model="values[size]" :size="size" :label="label" :placeholder="label" />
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
`,pe={class:"demo"},me={__name:"InputState",setup(e){const s=b([{label:"Default",value:""},{label:"Focus",value:"",state:"focus"},{label:"Disabled",value:"비활성화",disabled:!0},{label:"Readonly",value:"읽기 전용",readonly:!0},{label:"Error",value:"hello@",status:"error"},{label:"Success",value:"hello@example.com",status:"success"}]);return(d,o)=>(l(),t("div",pe,[(l(!0),t(x,null,k(s.value,a=>(l(),h(f,{key:a.label,modelValue:a.value,"onUpdate:modelValue":n=>a.value=n,label:a.label,disabled:a.disabled,readonly:a.readonly,status:a.status,"data-demo-state":a.state},null,8,["modelValue","onUpdate:modelValue","label","disabled","readonly","status","data-demo-state"]))),128))]))}},be=y(me,[["__scopeId","data-v-3696ec2b"]]),ve=`<script setup>
import BaseInput from '../../components/ui/BaseInput.vue'
import { ref } from 'vue'

const examples = ref([
  { label: 'Default', value: '' },
  { label: 'Focus', value: '', state: 'focus' },
  { label: 'Disabled', value: '비활성화', disabled: true },
  { label: 'Readonly', value: '읽기 전용', readonly: true },
  { label: 'Error', value: 'hello@', status: 'error' },
  { label: 'Success', value: 'hello@example.com', status: 'success' },
])
<\/script>

<template>
  <div class="demo">
    <BaseInput v-for="item in examples" :key="item.label" v-model="item.value" :label="item.label"
      :disabled="item.disabled" :readonly="item.readonly" :status="item.status" :data-demo-state="item.state" />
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
`,fe={class:"demo"},ye={__name:"InputType",setup(e){const s=b([{type:"text",label:"Text",value:""},{type:"password",label:"Password",value:""},{type:"number",label:"Number",value:""},{type:"email",label:"Email",value:""},{type:"search",label:"Search",value:""}]);return(d,o)=>(l(),t("div",fe,[(l(!0),t(x,null,k(s.value,a=>(l(),h(f,{key:a.type,modelValue:a.value,"onUpdate:modelValue":n=>a.value=n,type:a.type,label:a.label,placeholder:a.label},null,8,["modelValue","onUpdate:modelValue","type","label","placeholder"]))),128))]))}},ge=y(ye,[["__scopeId","data-v-6012f7b4"]]),he=`<script setup>
import BaseInput from '../../components/ui/BaseInput.vue'
import { ref } from 'vue'

const examples = ref([
  { type: 'text', label: 'Text', value: '' },
  { type: 'password', label: 'Password', value: '' },
  { type: 'number', label: 'Number', value: '' },
  { type: 'email', label: 'Email', value: '' },
  { type: 'search', label: 'Search', value: '' },
])
<\/script>

<template>
  <div class="demo">
    <BaseInput v-for="item in examples" :key="item.type" v-model="item.value"
      :type="item.type" :label="item.label" :placeholder="item.label" />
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
`,xe={class:"demo"},_e={__name:"InputFeatures",setup(e){const s=b("Vue"),d=b("vue-demo"),o=b(""),a=b("hello@"),n=z(()=>a.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.value)?"올바른 이메일 주소를 입력하세요.":"");return(g,u)=>(l(),t("div",xe,[v(f,{modelValue:s.value,"onUpdate:modelValue":u[0]||(u[0]=i=>s.value=i),label:"키워드",clearable:""},{prefix:T(()=>[v(r(X),{size:16,"aria-hidden":"true"})]),_:1},8,["modelValue"]),v(f,{modelValue:d.value,"onUpdate:modelValue":u[1]||(u[1]=i=>d.value=i),label:"비밀번호",type:"password","password-toggle":""},null,8,["modelValue"]),v(f,{modelValue:o.value,"onUpdate:modelValue":u[2]||(u[2]=i=>o.value=i),label:"사용자 이름",required:"",maxlength:20,"show-count":"","helper-text":"최대 20자까지 입력할 수 있습니다."},null,8,["modelValue"]),v(f,{modelValue:a.value,"onUpdate:modelValue":u[3]||(u[3]=i=>a.value=i),label:"이메일",type:"email","error-message":n.value},{suffix:T(()=>[v(r(A),{size:16,"aria-hidden":"true"})]),_:1},8,["modelValue","error-message"])]))}},Ie=y(_e,[["__scopeId","data-v-c5a1c545"]]),Ve=`<script setup>
import BaseInput from '../../components/ui/BaseInput.vue'
import { computed, ref } from 'vue'
import { AtSign, Search } from '@lucide/vue'

const keyword = ref('Vue')
const password = ref('vue-demo')
const username = ref('')
const email = ref('hello@')
const error = computed(() => email.value && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value)
  ? '올바른 이메일 주소를 입력하세요.' : '')
<\/script>

<template>
  <div class="demo">
    <BaseInput v-model="keyword" label="키워드" clearable>
      <template #prefix><Search :size="16" aria-hidden="true" /></template>
    </BaseInput>
    <BaseInput v-model="password" label="비밀번호" type="password" password-toggle />
    <BaseInput v-model="username" label="사용자 이름" required :maxlength="20" show-count
      helper-text="최대 20자까지 입력할 수 있습니다." />
    <BaseInput v-model="email" label="이메일" type="email" :error-message="error">
      <template #suffix><AtSign :size="16" aria-hidden="true" /></template>
    </BaseInput>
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
`,Se={__name:"InputView",setup(e){const s={title:"Input",description:"텍스트, 이메일, 숫자 등 한 줄 값을 입력하고 편집할 때 사용합니다.",examples:[{title:"Basic Input",description:"빈 입력란, 플레이스홀더, 초기값을 가진 입력란을 비교합니다.",component:oe,source:ue},{title:"Input Size",description:"폼의 밀도에 따라 입력란의 높이를 조정합니다.",component:ie,source:ce},{title:"Input State",description:"포커스, 비활성화, 읽기 전용과 유효성 표시 상태를 확인합니다.",component:be,source:ve},{title:"Input Type",description:"입력 목적에 맞는 HTML 입력 타입을 사용합니다.",component:ge,source:he},{title:"Additional Features",description:"입력 지우기, 비밀번호 표시, 글자 수, 안내 문구와 오류 메시지를 직접 확인합니다.",component:Ie,source:Ve}],props:[["modelValue","현재 입력값","string | number","''"],["type","네이티브 입력 유형","string","'text'"],["size","입력란 크기","'small' | 'medium' | 'large'","'medium'"],["placeholder","빈 상태에서 표시하는 힌트","string","''"],["disabled","입력 및 포커스 비활성화","boolean","false"],["readonly","값 변경 방지","boolean","false"],["clearable","입력 지우기 버튼 활성화","boolean","false"],["maxlength","문자 입력 길이 제한","number","undefined"],["status","유효성 표시 상태","'default' | 'error' | 'success'","'default'"],["label","입력란에 연결되는 라벨","string","''"],["required","네이티브 필수 입력 지정","boolean","false"],["helperText","입력 안내 문구","string","''"],["errorMessage","오류 문구. 안내 문구보다 우선 표시됩니다.","string","''"],["showCount","글자 수 표시","boolean","false"],["passwordToggle","비밀번호 표시 전환 버튼 활성화","boolean","false"]],events:[["update:modelValue","입력하거나 지우면 바인딩 값 갱신","string"],["input","입력값을 편집했을 때","InputEvent"],["change","네이티브 값 변경이 확정됐을 때","Event"],["focus","입력란에 포커스가 들어왔을 때","FocusEvent"],["blur","입력란에서 포커스가 벗어났을 때","FocusEvent"],["clear","지우기 버튼을 눌렀을 때","—"]],slots:[["prefix","입력란 앞에 표시할 내용","—"],["suffix","입력란 뒤에 표시할 내용","—"]],notes:["라벨은 입력 목적을 설명하고 플레이스홀더는 입력 형식이나 예시를 보여주는 데 사용하세요.","입력 이벤트의 값은 문자열로 전달됩니다. 숫자로 저장하는 폼에서는 빈 값과 숫자 변환을 별도로 처리하세요.","maxlength는 HTML에서 길이 제한을 지원하는 입력 유형에 적용됩니다."]};return(d,o)=>(l(),h(D,{guide:s}))}};export{Se as default};

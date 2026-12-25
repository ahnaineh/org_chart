(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.nJ(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.jN(b)
return new t(c,this)}:function(){if(t===null)t=A.jN(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.jN(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
jS(a,b,c,d){return{i:a,p:b,e:c,x:d}},
j5(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.jQ==null){A.nw()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.f(A.kv("Return interceptor for "+A.L(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.io
if(p==null)p=$.io=A.j4(o)
q=r[p]}if(q!=null)return q
q=A.nB(a)
if(q!=null)return q
if(typeof a=="function")return B.a9
t=Object.getPrototypeOf(a)
if(t==null)return B.T
if(t===Object.prototype)return B.T
if(typeof r=="function"){p=$.io
if(p==null)p=$.io=A.j4(o)
Object.defineProperty(r,p,{value:B.A,enumerable:false,writable:true,configurable:true})
return B.A}return B.A},
kc(a,b){if(a<0||a>4294967295)throw A.f(A.au(a,0,4294967295,"length",null))
return J.lT(new Array(a),b)},
jv(a,b){if(a<0)throw A.f(A.H("Length must be a non-negative integer: "+a,null))
return A.e(new Array(a),b.i("B<0>"))},
dP(a,b){if(a<0)throw A.f(A.H("Length must be a non-negative integer: "+a,null))
return A.e(new Array(a),b.i("B<0>"))},
lT(a,b){var t=A.e(a,b.i("B<0>"))
t.$flags=1
return t},
lU(a,b){var t=u.F
return J.cp(t.a(a),t.a(b))},
c3(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.ca.prototype
return J.cE.prototype}if(typeof a=="string")return J.bN.prototype
if(a==null)return J.cD.prototype
if(typeof a=="boolean")return J.dQ.prototype
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b8.prototype
if(typeof a=="symbol")return J.cc.prototype
if(typeof a=="bigint")return J.cb.prototype
return a}if(a instanceof A.n)return a
return J.j5(a)},
Y(a){if(typeof a=="string")return J.bN.prototype
if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b8.prototype
if(typeof a=="symbol")return J.cc.prototype
if(typeof a=="bigint")return J.cb.prototype
return a}if(a instanceof A.n)return a
return J.j5(a)},
N(a){if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b8.prototype
if(typeof a=="symbol")return J.cc.prototype
if(typeof a=="bigint")return J.cb.prototype
return a}if(a instanceof A.n)return a
return J.j5(a)},
nq(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.ca.prototype
return J.cE.prototype}if(a==null)return a
if(!(a instanceof A.n))return J.bx.prototype
return a},
nr(a){if(typeof a=="number")return J.bM.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bx.prototype
return a},
ns(a){if(typeof a=="number")return J.bM.prototype
if(typeof a=="string")return J.bN.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bx.prototype
return a},
nt(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.b8.prototype
if(typeof a=="symbol")return J.cc.prototype
if(typeof a=="bigint")return J.cb.prototype
return a}if(a instanceof A.n)return a
return J.j5(a)},
aa(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.c3(a).E(a,b)},
ls(a,b){if(typeof a=="number"&&typeof b=="number")return a-b
return J.nr(a).G(a,b)},
jY(a,b){if(typeof b==="number")if(Array.isArray(a)||A.nA(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.N(a).h(a,b)},
lt(a,b,c){return J.N(a).j(a,b,c)},
bC(a,b){return J.N(a).n(a,b)},
lu(a,b,c){return J.nt(a).c2(a,b,c)},
aX(a,b){return J.N(a).aK(a,b)},
cp(a,b){return J.ns(a).L(a,b)},
lv(a,b){return J.N(a).D(a,b)},
du(a,b){return J.N(a).I(a,b)},
lw(a,b,c,d){return J.N(a).a3(a,b,c,d)},
lx(a,b){return J.N(a).O(a,b)},
el(a){return J.N(a).gA(a)},
A(a){return J.c3(a).gC(a)},
c6(a){return J.Y(a).gt(a)},
js(a){return J.N(a).gJ(a)},
C(a){return J.N(a).gp(a)},
jZ(a){return J.N(a).gv(a)},
ac(a){return J.Y(a).gl(a)},
k_(a){return J.N(a).gcd(a)},
ly(a){return J.c3(a).gM(a)},
em(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.nq(a).gbm(a)},
lz(a,b,c){return J.N(a).aC(a,b,c)},
bD(a,b,c){return J.N(a).ab(a,b,c)},
lA(a,b){return J.Y(a).sl(a,b)},
lB(a,b,c,d,e){return J.N(a).a_(a,b,c,d,e)},
dv(a,b){return J.N(a).a0(a,b)},
lC(a,b){return J.N(a).N(a,b)},
aY(a){return J.c3(a).q(a)},
dN:function dN(){},
dQ:function dQ(){},
cD:function cD(){},
cF:function cF(){},
br:function br(){},
e0:function e0(){},
bx:function bx(){},
b8:function b8(){},
cb:function cb(){},
cc:function cc(){},
B:function B(a){this.$ti=a},
dO:function dO(){},
fG:function fG(a){this.$ti=a},
bE:function bE(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bM:function bM(){},
ca:function ca(){},
cE:function cE(){},
bN:function bN(){}},A={jw:function jw(){},
ct(a,b,c){if(u.O.b(a))return new A.d3(a,b.i("@<0>").F(c).i("d3<1,2>"))
return new A.bG(a,b.i("@<0>").F(c).i("bG<1,2>"))},
ke(a){return new A.bO("Field '"+a+"' has been assigned during initialization.")},
lW(a){return new A.bO("Field '"+a+"' has not been initialized.")},
lV(a){return new A.bO("Field '"+a+"' has already been initialized.")},
y(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
bw(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
nb(a,b,c){return a},
jR(a){var t,s
for(t=$.az.length,s=0;s<t;++s)if(a===$.az[s])return!0
return!1},
bh(a,b,c,d){A.al(b,"start")
if(c!=null){A.al(c,"end")
if(b>c)A.av(A.au(b,0,c,"start",null))}return new A.a4(a,b,c,d.i("a4<0>"))},
aT(a,b,c,d){if(u.O.b(a))return new A.b2(a,b,c.i("@<0>").F(d).i("b2<1,2>"))
return new A.ap(a,b,c.i("@<0>").F(d).i("ap<1,2>"))},
ks(a,b,c){var t="count"
if(u.O.b(a)){A.cr(b,t,u.S)
A.al(b,t)
return new A.c9(a,b,c.i("c9<0>"))}A.cr(b,t,u.S)
A.al(b,t)
return new A.bg(a,b,c.i("bg<0>"))},
fE(a,b,c){return new A.c8(a,b,c.i("c8<0>"))},
V(){return new A.ce("No element")},
kb(){return new A.ce("Too few elements")},
e4(a,b,c,d,e){if(c-b<=32)A.m9(a,b,c,d,e)
else A.m8(a,b,c,d,e)},
m9(a,b,c,d,e){var t,s,r,q,p,o
for(t=b+1,s=J.N(a);t<=c;++t){r=s.h(a,t)
q=t
for(;;){if(q>b){p=d.$2(s.h(a,q-1),r)
if(typeof p!=="number")return p.Z()
p=p>0}else p=!1
if(!p)break
o=q-1
s.j(a,q,s.h(a,o))
q=o}s.j(a,q,r)}},
m8(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k=B.c.U(a4-a3+1,6),j=a3+k,i=a4-k,h=B.c.U(a3+a4,2),g=h-k,f=h+k,e=J.N(a2),d=e.h(a2,j),c=e.h(a2,g),b=e.h(a2,h),a=e.h(a2,f),a0=e.h(a2,i),a1=a5.$2(d,c)
if(typeof a1!=="number")return a1.Z()
if(a1>0){t=c
c=d
d=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.Z()
if(a1>0){t=a0
a0=a
a=t}a1=a5.$2(d,b)
if(typeof a1!=="number")return a1.Z()
if(a1>0){t=b
b=d
d=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.Z()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(d,a)
if(typeof a1!=="number")return a1.Z()
if(a1>0){t=a
a=d
d=t}a1=a5.$2(b,a)
if(typeof a1!=="number")return a1.Z()
if(a1>0){t=a
a=b
b=t}a1=a5.$2(c,a0)
if(typeof a1!=="number")return a1.Z()
if(a1>0){t=a0
a0=c
c=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.Z()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.Z()
if(a1>0){t=a0
a0=a
a=t}e.j(a2,j,d)
e.j(a2,h,b)
e.j(a2,i,a0)
e.j(a2,g,e.h(a2,a3))
e.j(a2,f,e.h(a2,a4))
s=a3+1
r=a4-1
q=J.aa(a5.$2(c,a),0)
if(q)for(p=s;p<=r;++p){o=e.h(a2,p)
n=a5.$2(o,c)
if(n===0)continue
if(n<0){if(p!==s){e.j(a2,p,e.h(a2,s))
e.j(a2,s,o)}++s}else for(;;){n=a5.$2(e.h(a2,r),c)
if(n>0){--r
continue}else{m=r-1
if(n<0){e.j(a2,p,e.h(a2,s))
l=s+1
e.j(a2,s,e.h(a2,r))
e.j(a2,r,o)
r=m
s=l
break}else{e.j(a2,p,e.h(a2,r))
e.j(a2,r,o)
r=m
break}}}}else for(p=s;p<=r;++p){o=e.h(a2,p)
if(a5.$2(o,c)<0){if(p!==s){e.j(a2,p,e.h(a2,s))
e.j(a2,s,o)}++s}else if(a5.$2(o,a)>0)for(;;)if(a5.$2(e.h(a2,r),a)>0){--r
if(r<p)break
continue}else{m=r-1
if(a5.$2(e.h(a2,r),c)<0){e.j(a2,p,e.h(a2,s))
l=s+1
e.j(a2,s,e.h(a2,r))
e.j(a2,r,o)
s=l}else{e.j(a2,p,e.h(a2,r))
e.j(a2,r,o)}r=m
break}}a1=s-1
e.j(a2,a3,e.h(a2,a1))
e.j(a2,a1,c)
a1=r+1
e.j(a2,a4,e.h(a2,a1))
e.j(a2,a1,a)
A.e4(a2,a3,s-2,a5,a6)
A.e4(a2,r+2,a4,a5,a6)
if(q)return
if(s<j&&r>i){while(J.aa(a5.$2(e.h(a2,s),c),0))++s
while(J.aa(a5.$2(e.h(a2,r),a),0))--r
for(p=s;p<=r;++p){o=e.h(a2,p)
if(a5.$2(o,c)===0){if(p!==s){e.j(a2,p,e.h(a2,s))
e.j(a2,s,o)}++s}else if(a5.$2(o,a)===0)for(;;)if(a5.$2(e.h(a2,r),a)===0){--r
if(r<p)break
continue}else{m=r-1
if(a5.$2(e.h(a2,r),c)<0){e.j(a2,p,e.h(a2,s))
l=s+1
e.j(a2,s,e.h(a2,r))
e.j(a2,r,o)
s=l}else{e.j(a2,p,e.h(a2,r))
e.j(a2,r,o)}r=m
break}}A.e4(a2,s,r,a5,a6)}else A.e4(a2,s,r,a5,a6)},
by:function by(){},
cu:function cu(a,b){this.a=a
this.$ti=b},
bG:function bG(a,b){this.a=a
this.$ti=b},
d3:function d3(a,b){this.a=a
this.$ti=b},
d_:function d_(){},
ig:function ig(a,b){this.a=a
this.b=b},
aZ:function aZ(a,b){this.a=a
this.$ti=b},
bH:function bH(a,b){this.a=a
this.$ti=b},
eR:function eR(a,b){this.a=a
this.b=b},
eQ:function eQ(a){this.a=a},
bO:function bO(a){this.a=a},
i7:function i7(){},
q:function q(){},
w:function w(){},
a4:function a4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
J:function J(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ap:function ap(a,b,c){this.a=a
this.b=b
this.$ti=c},
b2:function b2(a,b,c){this.a=a
this.b=b
this.$ti=c},
cJ:function cJ(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a0:function a0(a,b,c){this.a=a
this.b=b
this.$ti=c},
R:function R(a,b,c){this.a=a
this.b=b
this.$ti=c},
a9:function a9(a,b,c){this.a=a
this.b=b
this.$ti=c},
bg:function bg(a,b,c){this.a=a
this.b=b
this.$ti=c},
c9:function c9(a,b,c){this.a=a
this.b=b
this.$ti=c},
cV:function cV(a,b,c){this.a=a
this.b=b
this.$ti=c},
bJ:function bJ(a){this.$ti=a},
cA:function cA(a){this.$ti=a},
bL:function bL(a,b,c){this.a=a
this.b=b
this.$ti=c},
c8:function c8(a,b,c){this.a=a
this.b=b
this.$ti=c},
ax:function ax(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
U:function U(){},
S:function S(a,b){this.a=a
this.$ti=b},
dl:function dl(){},
bo(a,b,c){var t,s,r,q,p,o,n,m=A.aJ(a.gH(),!0,b),l=m.length,k=0
for(;;){if(!(k<l)){t=!0
break}s=m[k]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++k}if(t){r={}
for(q=0,k=0;k<m.length;m.length===l||(0,A.o)(m),++k,q=p){s=m[k]
c.a(a.h(0,s))
p=q+1
r[s]=q}o=A.aJ(a.gS(),!0,c)
n=new A.aw(r,o,b.i("@<0>").F(c).i("aw<1,2>"))
n.$keys=m
return n}return new A.cw(A.m_(a,b,c),b.i("@<0>").F(c).i("cw<1,2>"))},
k5(){throw A.f(A.aE("Cannot modify unmodifiable Map"))},
lL(){throw A.f(A.aE("Cannot modify constant Set"))},
lf(a){var t=A.le(a)
if(t!=null)return t
return"minified:"+a},
nA(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
L(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.aY(a)
return t},
e1(a){var t,s=$.kl
if(s==null)s=$.kl=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
e2(a){var t,s,r,q
if(a instanceof A.n)return A.ar(A.a_(a),null)
t=J.c3(a)
if(t===B.a8||t===B.aa||u.ak.b(a)){s=B.C(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.ar(A.a_(a),null)},
km(a){var t,s,r
if(a==null||typeof a=="number"||A.jL(a))return J.aY(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.am)return a.q(0)
if(a instanceof A.bl)return a.bY(!0)
t=$.lr()
for(s=0;s<1;++s){r=t[s].dw(a)
if(r!=null)return r}return"Instance of '"+A.e2(a)+"'"},
ah(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.b5(t,10)|55296)>>>0,t&1023|56320)}throw A.f(A.au(a,0,1114111,null,null))},
aA(a){throw A.f(A.kY(a))},
a(a,b){if(a==null)J.ac(a)
throw A.f(A.j1(a,b))},
j1(a,b){var t,s="index",r=null
if(!A.kT(b))return new A.aO(!0,b,s,r)
t=A.Q(J.ac(a))
if(b<0||b>=t)return A.dK(b,t,a,r,s)
return new A.cR(r,r,!0,b,s,"Value not in range")},
ni(a,b,c){if(a<0||a>c)return A.au(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.au(b,a,c,"end",null)
return new A.aO(!0,b,"end",null)},
kY(a){return new A.aO(!0,a,null,null)},
cn(a){return a},
f(a){return A.a1(a,new Error())},
a1(a,b){var t
if(a==null)a=new A.cY()
b.dartException=a
t=A.nL
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
nL(){return J.aY(this.dartException)},
av(a,b){throw A.a1(a,b==null?new Error():b)},
I(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.av(A.mJ(a,b,c),t)},
mJ(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.cZ("'"+t+"': Cannot "+p+" "+m+l+o)},
o(a){throw A.f(A.T(a))},
bj(a){var t,s,r,q,p,o
a=A.nG(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.e([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.id(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
ie(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
ku(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
jx(a,b){var t=b==null,s=t?null:b.method
return new A.dR(a,s,t?null:b.receiver)},
jV(a){if(a==null)return new A.h8(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.c5(a,a.dartException)
return A.na(a)},
c5(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
na(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.b5(s,16)&8191)===10)switch(r){case 438:return A.c5(a,A.jx(A.L(t)+" (Error "+r+")",null))
case 445:case 5007:A.L(t)
return A.c5(a,new A.cP())}}if(a instanceof TypeError){q=$.lh()
p=$.li()
o=$.lj()
n=$.lk()
m=$.ln()
l=$.lo()
k=$.lm()
$.ll()
j=$.lq()
i=$.lp()
h=q.a8(t)
if(h!=null)return A.c5(a,A.jx(A.x(t),h))
else{h=p.a8(t)
if(h!=null){h.method="call"
return A.c5(a,A.jx(A.x(t),h))}else if(o.a8(t)!=null||n.a8(t)!=null||m.a8(t)!=null||l.a8(t)!=null||k.a8(t)!=null||n.a8(t)!=null||j.a8(t)!=null||i.a8(t)!=null){A.x(t)
return A.c5(a,new A.cP())}}return A.c5(a,new A.e8(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.cW()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.c5(a,new A.aO(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.cW()
return a},
lb(a){if(a==null)return J.A(a)
if(typeof a=="object")return A.e1(a)
return J.A(a)},
nn(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.j(0,a[t],a[s])}return b},
no(a,b){var t,s=a.length
for(t=0;t<s;++t)b.n(0,a[t])
return b},
mS(a,b,c,d,e,f){u._.a(a)
switch(A.Q(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.ik("Unsupported number of arguments for wrapped closure"))},
nd(a,b){var t=a.$identity
if(!!t)return t
t=A.ne(a,b)
a.$identity=t
return t},
ne(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.mS)},
lK(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.e5().constructor.prototype):Object.create(new A.c7(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.k4(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.lG(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.k4(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
lG(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.lD)}throw A.f("Error in functionType of tearoff")},
lH(a,b,c,d){var t=A.k3
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
k4(a,b,c,d){if(c)return A.lJ(a,b,d)
return A.lH(b.length,d,a,b)},
lI(a,b,c,d){var t=A.k3,s=A.lE
switch(b?-1:a){case 0:throw A.f(new A.e3("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
lJ(a,b,c){var t,s
if($.k1==null)$.k1=A.k0("interceptor")
if($.k2==null)$.k2=A.k0("receiver")
t=b.length
s=A.lI(t,c,a,b)
return s},
jN(a){return A.lK(a)},
lD(a,b){return A.di(v.typeUniverse,A.a_(a.a),b)},
k3(a){return a.a},
lE(a){return a.b},
k0(a){var t,s,r,q=new A.c7("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.f(A.H("Field name "+a+" not found.",null))},
j4(a){return v.getIsolateTag(a)},
o4(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
nB(a){var t,s,r,q,p,o=A.x($.l5.$1(a)),n=$.j2[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.j9[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.iB($.kX.$2(a,o))
if(r!=null){n=$.j2[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.j9[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.jb(t)
$.j2[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.j9[o]=t
return t}if(q==="-"){p=A.jb(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.lc(a,t)
if(q==="*")throw A.f(A.kv(o))
if(v.leafTags[o]===true){p=A.jb(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.lc(a,t)},
lc(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.jS(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
jb(a){return J.jS(a,!1,null,!!a.$iay)},
nD(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.jb(t)
else return J.jS(t,c,null,null)},
nw(){if(!0===$.jQ)return
$.jQ=!0
A.nx()},
nx(){var t,s,r,q,p,o,n,m
$.j2=Object.create(null)
$.j9=Object.create(null)
A.nv()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.ld.$1(p)
if(o!=null){n=A.nD(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
nv(){var t,s,r,q,p,o,n=B.a_()
n=A.cm(B.a0,A.cm(B.a1,A.cm(B.D,A.cm(B.D,A.cm(B.a2,A.cm(B.a3,A.cm(B.a4(B.C),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.l5=new A.j6(q)
$.kX=new A.j7(p)
$.ld=new A.j8(o)},
cm(a,b){return a(b)||b},
nh(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
nG(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
G:function G(a,b){this.a=a
this.b=b},
ci:function ci(a,b,c){this.a=a
this.b=b
this.c=c},
cw:function cw(a,b){this.a=a
this.$ti=b},
cv:function cv(){},
aw:function aw(a,b,c){this.a=a
this.b=b
this.$ti=c},
bY:function bY(a,b){this.a=a
this.$ti=b},
bZ:function bZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cx:function cx(){},
cy:function cy(a,b,c){this.a=a
this.b=b
this.$ti=c},
dL:function dL(){},
aQ:function aQ(a,b){this.a=a
this.$ti=b},
cT:function cT(){},
id:function id(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cP:function cP(){},
dR:function dR(a,b,c){this.a=a
this.b=b
this.c=c},
e8:function e8(a){this.a=a},
h8:function h8(a){this.a=a},
am:function am(){},
dz:function dz(){},
dA:function dA(){},
e6:function e6(){},
e5:function e5(){},
c7:function c7(a,b){this.a=a
this.b=b},
e3:function e3(a){this.a=a},
b9:function b9(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fH:function fH(a){this.a=a},
h3:function h3(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
O:function O(a,b){this.a=a
this.$ti=b},
aI:function aI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
E:function E(a,b){this.a=a
this.$ti=b},
ae:function ae(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
z:function z(a,b){this.a=a
this.$ti=b},
an:function an(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
j6:function j6(a){this.a=a},
j7:function j7(a){this.a=a},
j8:function j8(a){this.a=a},
bl:function bl(){},
cg:function cg(){},
ch:function ch(){},
nJ(a){throw A.a1(A.ke(a),new Error())},
ek(){throw A.a1(A.lW(""),new Error())},
jU(){throw A.a1(A.lV(""),new Error())},
nK(){throw A.a1(A.ke(""),new Error())},
mf(a){var t=new A.im(a)
return t.b=t},
im:function im(a){this.b=null
this.c=a},
dm(a){var t,s,r
if(u.aP.b(a))return a
t=J.Y(a)
s=A.ak(t.gl(a),null,!1,u.A)
for(r=0;r<t.gl(a);++r)B.a.j(s,r,t.h(a,r))
return s},
m3(a,b,c){return new Float64Array(a,b,c)},
bm(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.j1(b,a))},
bA(a,b,c){var t
if(!(a>>>0!==a))t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.f(A.ni(a,b,c))
return b},
bQ:function bQ(){},
cN:function cN(){},
iy:function iy(a){this.a=a},
dU:function dU(){},
ag:function ag(){},
bt:function bt(){},
cM:function cM(){},
dV:function dV(){},
cK:function cK(){},
dW:function dW(){},
cL:function cL(){},
dX:function dX(){},
dY:function dY(){},
dZ:function dZ(){},
cO:function cO(){},
e_:function e_(){},
da:function da(){},
db:function db(){},
dc:function dc(){},
dd:function dd(){},
jB(a,b){var t=b.c
return t==null?b.c=A.dg(a,"k9",[b.x]):t},
kp(a){var t=a.w
if(t===6||t===7)return A.kp(a.x)
return t===11||t===12},
m7(a){return a.as},
W(a){return A.ix(v.typeUniverse,a,!1)},
nz(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.bB(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
bB(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bB(a0,t,a2,a3)
if(s===t)return a1
return A.kH(a0,s,!0)
case 7:t=a1.x
s=A.bB(a0,t,a2,a3)
if(s===t)return a1
return A.kG(a0,s,!0)
case 8:r=a1.y
q=A.cl(a0,r,a2,a3)
if(q===r)return a1
return A.dg(a0,a1.x,q)
case 9:p=a1.x
o=A.bB(a0,p,a2,a3)
n=a1.y
m=A.cl(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.jH(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.cl(a0,k,a2,a3)
if(j===k)return a1
return A.kI(a0,l,j)
case 11:i=a1.x
h=A.bB(a0,i,a2,a3)
g=a1.y
f=A.n7(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.kF(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.cl(a0,e,a2,a3)
p=a1.x
o=A.bB(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.jI(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.f(A.dx("Attempted to substitute unexpected RTI kind "+a))}},
cl(a,b,c,d){var t,s,r,q,p=b.length,o=A.iz(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bB(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
n8(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.iz(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bB(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
n7(a,b,c,d){var t,s=b.a,r=A.cl(a,s,c,d),q=b.b,p=A.cl(a,q,c,d),o=b.c,n=A.n8(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.eb()
t.a=r
t.b=p
t.c=n
return t},
e(a,b){a[v.arrayRti]=b
return a},
iX(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.nu(t)
return a.$S()}return null},
ny(a,b){var t
if(A.kp(b))if(a instanceof A.am){t=A.iX(a)
if(t!=null)return t}return A.a_(a)},
a_(a){if(a instanceof A.n)return A.k(a)
if(Array.isArray(a))return A.u(a)
return A.jK(J.c3(a))},
u(a){var t=a[v.arrayRti],s=u.gn
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
k(a){var t=a.$ti
return t!=null?t:A.jK(a)},
jK(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.mQ(a,t)},
mQ(a,b){var t=a instanceof A.am?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.mz(v.typeUniverse,t.name)
b.$ccache=s
return s},
nu(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.ix(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
as(a){return A.aV(A.k(a))},
jP(a){var t=A.iX(a)
return A.aV(t==null?A.a_(a):t)},
jM(a){var t
if(a instanceof A.bl)return A.nl(a.$r,a.b0())
t=a instanceof A.am?A.iX(a):null
if(t!=null)return t
if(u.dm.b(a))return J.ly(a).a
if(Array.isArray(a))return A.u(a)
return A.a_(a)},
aV(a){var t=a.r
return t==null?a.r=new A.iw(a):t},
nl(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.a(r,0)
t=A.di(v.typeUniverse,A.jM(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.kK(v.typeUniverse,t,A.jM(r[s]))}return A.di(v.typeUniverse,t,a)},
aN(a){return A.aV(A.ix(v.typeUniverse,a,!1))},
mP(a){var t=this
t.b=A.n6(t)
return t.b(a)},
n6(a){var t,s,r,q,p
if(a===u.K)return A.mY
if(A.c4(a))return A.n1
t=a.w
if(t===6)return A.mN
if(t===1)return A.kV
if(t===7)return A.mT
s=A.n5(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.c4)){a.f="$i"+r
if(r==="j")return A.mW
if(a===u.m)return A.mV
return A.n0}}else if(t===10){q=A.nh(a.x,a.y)
p=q==null?A.kV:q
return p==null?A.kN(p):p}return A.mL},
n5(a){if(a.w===8){if(a===u.S)return A.kT
if(a===u.V||a===u.o)return A.mX
if(a===u.N)return A.n_
if(a===u.y)return A.jL}return null},
mO(a){var t=this,s=A.mK
if(A.c4(t))s=A.mG
else if(t===u.K)s=A.kN
else if(A.co(t)){s=A.mM
if(t===u.gs)s=A.mE
else if(t===u.dk)s=A.iB
else if(t===u.fQ)s=A.mC
else if(t===u.cg)s=A.jJ
else if(t===u.cD)s=A.mD
else if(t===u.an)s=A.mF}else if(t===u.S)s=A.Q
else if(t===u.N)s=A.x
else if(t===u.y)s=A.c2
else if(t===u.o)s=A.a6
else if(t===u.V)s=A.a5
else if(t===u.m)s=A.iA
t.a=s
return t.a(a)},
mL(a){var t=this
if(a==null)return A.co(t)
return A.l6(v.typeUniverse,A.ny(a,t),t)},
mN(a){if(a==null)return!0
return this.x.b(a)},
n0(a){var t,s=this
if(a==null)return A.co(s)
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.c3(a)[t]},
mW(a){var t,s=this
if(a==null)return A.co(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.c3(a)[t]},
mV(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
kU(a){if(typeof a=="object"){if(a instanceof A.n)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
mK(a){var t=this
if(a==null){if(A.co(t))return a}else if(t.b(a))return a
throw A.a1(A.kQ(a,t),new Error())},
mM(a){var t=this
if(a==null||t.b(a))return a
throw A.a1(A.kQ(a,t),new Error())},
kQ(a,b){return new A.cj("TypeError: "+A.kz(a,A.ar(b,null)))},
kZ(a,b,c,d){if(A.l6(v.typeUniverse,a,b))return a
throw A.a1(A.mr("The type argument '"+A.ar(a,null)+"' is not a subtype of the type variable bound '"+A.ar(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
kz(a,b){return A.dF(a)+": type '"+A.ar(A.jM(a),null)+"' is not a subtype of type '"+b+"'"},
mr(a){return new A.cj("TypeError: "+a)},
aG(a,b){return new A.cj("TypeError: "+A.kz(a,b))},
mT(a){var t=this
return t.x.b(a)||A.jB(v.typeUniverse,t).b(a)},
mY(a){return a!=null},
kN(a){if(a!=null)return a
throw A.a1(A.aG(a,"Object"),new Error())},
n1(a){return!0},
mG(a){return a},
kV(a){return!1},
jL(a){return!0===a||!1===a},
c2(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a1(A.aG(a,"bool"),new Error())},
mC(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a1(A.aG(a,"bool?"),new Error())},
a5(a){if(typeof a=="number")return a
throw A.a1(A.aG(a,"double"),new Error())},
mD(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aG(a,"double?"),new Error())},
kT(a){return typeof a=="number"&&Math.floor(a)===a},
Q(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a1(A.aG(a,"int"),new Error())},
mE(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a1(A.aG(a,"int?"),new Error())},
mX(a){return typeof a=="number"},
a6(a){if(typeof a=="number")return a
throw A.a1(A.aG(a,"num"),new Error())},
jJ(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aG(a,"num?"),new Error())},
n_(a){return typeof a=="string"},
x(a){if(typeof a=="string")return a
throw A.a1(A.aG(a,"String"),new Error())},
iB(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a1(A.aG(a,"String?"),new Error())},
iA(a){if(A.kU(a))return a
throw A.a1(A.aG(a,"JSObject"),new Error())},
mF(a){if(a==null)return a
if(A.kU(a))return a
throw A.a1(A.aG(a,"JSObject?"),new Error())},
kW(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.ar(a[r],b)
return t},
n4(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.kW(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.ar(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
kR(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.e([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.n(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.a(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.ar(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.ar(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.ar(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.ar(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.ar(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
ar(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.ar(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.ar(a.x,b)+">"
if(m===8){q=A.n9(a.x)
p=a.y
return p.length>0?q+("<"+A.kW(p,b)+">"):q}if(m===10)return A.n4(a,b)
if(m===11)return A.kR(a,b,null)
if(m===12)return A.kR(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
n9(a){var t=A.le(a)
if(t!=null)return t
return"minified:"+a},
mA(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
mz(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.ix(a,b,!1)
else if(typeof n=="number"){t=n
s=A.dh(a,5,"#")
r=A.iz(t)
for(q=0;q<t;++q)r[q]=s
p=A.dg(a,b,r)
o[b]=p
return p}else return n},
my(a,b){return A.kL(a.tR,b)},
mx(a,b){return A.kL(a.eT,b)},
ix(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.kJ(a,null,b,!1)
s.set(b,t)
return t},
di(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.kJ(a,b,c,!0)
r.set(c,s)
return s},
kK(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.jH(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
kJ(a,b,c,d){return A.mo(A.mi(a,b,c,d))},
bz(a,b){b.a=A.mO
b.b=A.mP
return b},
dh(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aK(null,null)
t.w=b
t.as=c
s=A.bz(a,t)
a.eC.set(c,s)
return s},
kH(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.mv(a,b,s,c)
a.eC.set(s,t)
return t},
mv(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.c4(b))if(!(b===u.P||b===u.v))if(t!==6)s=t===7&&A.co(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.aK(null,null)
r.w=6
r.x=b
r.as=c
return A.bz(a,r)},
kG(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.mt(a,b,s,c)
a.eC.set(s,t)
return t},
mt(a,b,c,d){var t,s
if(d){t=b.w
if(A.c4(b)||b===u.K)return b
else if(t===1)return A.dg(a,"k9",[b])
else if(b===u.P||b===u.v)return u.eH}s=new A.aK(null,null)
s.w=7
s.x=b
s.as=c
return A.bz(a,s)},
mw(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aK(null,null)
t.w=13
t.x=b
t.as=r
s=A.bz(a,t)
a.eC.set(r,s)
return s},
df(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
ms(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
dg(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.df(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aK(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bz(a,s)
a.eC.set(q,r)
return r},
jH(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.df(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aK(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bz(a,p)
a.eC.set(r,o)
return o},
kI(a,b,c){var t,s,r="+"+(b+"("+A.df(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aK(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bz(a,t)
a.eC.set(r,s)
return s},
kF(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.df(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.df(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.ms(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aK(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bz(a,q)
a.eC.set(s,p)
return p},
jI(a,b,c,d){var t,s=b.as+("<"+A.df(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.mu(a,b,c,s,d)
a.eC.set(s,t)
return t},
mu(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.iz(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bB(a,b,s,0)
n=A.cl(a,c,s,0)
return A.jI(a,o,n,c!==n)}}m=new A.aK(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bz(a,m)},
mi(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
mo(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.mk(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.kB(a,s,m,l,!1)
else if(r===46)s=A.kB(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.c_(a.u,a.e,l.pop()))
break
case 94:l.push(A.mw(a.u,l.pop()))
break
case 35:l.push(A.dh(a.u,5,"#"))
break
case 64:l.push(A.dh(a.u,2,"@"))
break
case 126:l.push(A.dh(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.mm(a,l)
break
case 38:A.ml(a,l)
break
case 63:q=a.u
l.push(A.kH(q,A.c_(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.kG(q,A.c_(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.mj(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.kC(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.mp(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.c_(a.u,a.e,n)},
mk(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
kB(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.mA(t,p.x)[q]
if(o==null)A.av('No "'+q+'" in "'+A.m7(p)+'"')
d.push(A.di(t,p,o))}else d.push(q)
return n},
mm(a,b){var t,s=a.u,r=A.kA(a,b),q=b.pop()
if(typeof q=="string")b.push(A.dg(s,q,r))
else{t=A.c_(s,a.e,q)
switch(t.w){case 11:b.push(A.jI(s,t,r,a.n))
break
default:b.push(A.jH(s,t,r))
break}}},
mj(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.kA(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.c_(q,a.e,p)
r=new A.eb()
r.a=t
r.b=o
r.c=n
b.push(A.kF(q,s,r))
return
case-4:b.push(A.kI(q,b.pop(),t))
return
default:throw A.f(A.dx("Unexpected state under `()`: "+A.L(p)))}},
ml(a,b){var t=b.pop()
if(0===t){b.push(A.dh(a.u,1,"0&"))
return}if(1===t){b.push(A.dh(a.u,4,"1&"))
return}throw A.f(A.dx("Unexpected extended operation "+A.L(t)))},
kA(a,b){var t=b.splice(a.p)
A.kC(a.u,a.e,t)
a.p=b.pop()
return t},
c_(a,b,c){if(typeof c=="string")return A.dg(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.mn(a,b,c)}else return c},
kC(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.c_(a,b,c[t])},
mp(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.c_(a,b,c[t])},
mn(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.f(A.dx("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.f(A.dx("Bad index "+c+" for "+b.q(0)))},
l6(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.a7(a,b,null,c,null)
s.set(c,t)}return t},
a7(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.c4(d))return!0
t=b.w
if(t===4)return!0
if(A.c4(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.a7(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.v){if(r===7)return A.a7(a,b,c,d.x,e)
return d===q||d===u.v||r===6}if(d===u.K){if(t===7)return A.a7(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.a7(a,b.x,c,d,e))return!1
return A.a7(a,A.jB(a,b),c,d,e)}if(t===6)return A.a7(a,q,c,d,e)&&A.a7(a,b.x,c,d,e)
if(r===7){if(A.a7(a,b,c,d.x,e))return!0
return A.a7(a,b,c,A.jB(a,d),e)}if(r===6)return A.a7(a,b,c,q,e)||A.a7(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u._)return!0
p=t===10
if(p&&d===u.gT)return!0
if(r===12){if(b===u.cj)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.a7(a,k,c,j,e)||!A.a7(a,j,e,k,c))return!1}return A.kS(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.kS(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.mU(a,b,c,d,e)}if(p&&r===10)return A.mZ(a,b,c,d,e)
return!1},
kS(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.a7(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.a7(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.a7(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.a7(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.a7(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
mU(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.di(a,b,s[p])
return A.kM(a,q,null,c,d.y,e)}return A.kM(a,b.y,null,c,d.y,e)},
kM(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.a7(a,b[t],d,e[t],f))return!1
return!0},
mZ(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.a7(a,s[t],c,r[t],e))return!1
return!0},
co(a){var t=a.w,s=!0
if(!(a===u.P||a===u.v))if(!A.c4(a))if(t!==6)s=t===7&&A.co(a.x)
return s},
c4(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
kL(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
iz(a){return a>0?new Array(a):v.typeUniverse.sEA},
aK:function aK(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
eb:function eb(){this.c=this.b=this.a=null},
iw:function iw(a){this.a=a},
ea:function ea(){},
cj:function cj(a){this.a=a},
kE(a,b,c){return 0},
aM:function aM(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aF:function aF(a,b){this.a=a
this.$ti=b},
lO(a,b){return new A.d5(a.i("@<0>").F(b).i("d5<1,2>"))},
jD(a,b){var t=a[b]
return t===a?null:t},
jF(a,b,c){if(c==null)a[b]=a
else a[b]=c},
jE(){var t=Object.create(null)
A.jF(t,"<non-identifier-key>",t)
delete t["<non-identifier-key>"]
return t},
kh(a,b){return new A.b9(a.i("@<0>").F(b).i("b9<1,2>"))},
ao(a,b,c){return b.i("@<0>").F(c).i("kg<1,2>").a(A.nn(a,new A.b9(b.i("@<0>").F(c).i("b9<1,2>"))))},
l(a,b){return new A.b9(a.i("@<0>").F(b).i("b9<1,2>"))},
jz(a){return new A.aU(a.i("aU<0>"))},
aC(a){return new A.aU(a.i("aU<0>"))},
aS(a,b){return b.i("ki<0>").a(A.no(a,new A.aU(b.i("aU<0>"))))},
jG(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
ef(a,b,c){var t=new A.ai(a,b,c.i("ai<0>"))
t.c=a.e
return t},
ju(a,b){var t=J.C(a)
if(t.k())return t.gm()
return null},
m_(a,b,c){var t=A.kh(b,c)
a.O(0,new A.h4(t,b,c))
return t},
h5(a,b,c){var t=A.kh(b,c)
t.u(0,a)
return t},
m0(a,b){var t,s,r=A.jz(b)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.o)(a),++s)r.n(0,b.a(a[s]))
return r},
cH(a,b){var t=A.jz(b)
t.u(0,a)
return t},
m1(a,b){var t=u.F
return J.cp(t.a(a),t.a(b))},
jA(a){var t,s
if(A.jR(a))return"{...}"
t=new A.cf("")
try{s={}
B.a.n($.az,a)
t.a+="{"
s.a=!0
a.O(0,new A.h7(s,t))
t.a+="}"}finally{if(0>=$.az.length)return A.a($.az,-1)
$.az.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
m2(a){return 8},
mB(){throw A.f(A.aE("Cannot change an unmodifiable set"))},
d5:function d5(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
il:function il(a){this.a=a},
bX:function bX(a,b){this.a=a
this.$ti=b},
d6:function d6(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aU:function aU(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ee:function ee(a){this.a=a
this.b=null},
ai:function ai(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
h4:function h4(a,b,c){this.a=a
this.b=b
this.c=c},
t:function t(){},
F:function F(){},
h6:function h6(a){this.a=a},
h7:function h7(a,b){this.a=a
this.b=b},
d8:function d8(a,b){this.a=a
this.$ti=b},
d9:function d9(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
dj:function dj(){},
cd:function cd(){},
bV:function bV(a,b){this.a=a
this.$ti=b},
cI:function cI(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
d7:function d7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
bf:function bf(){},
de:function de(){},
eg:function eg(){},
bW:function bW(a,b){this.a=a
this.$ti=b},
ck:function ck(){},
dk:function dk(){},
n3(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.jV(s)
r=A.dG(String(t))
throw A.f(r)}r=A.iW(q)
return r},
iW(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.ec(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.iW(a[t])
return a},
kd(a,b,c){return new A.cG(a,b)},
mI(a){return a.e6()},
mg(a,b){return new A.iq(a,[],A.nf())},
mh(a,b,c){var t,s=new A.cf(""),r=A.mg(s,b)
r.aS(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
ec:function ec(a,b){this.a=a
this.b=b
this.c=null},
ip:function ip(a){this.a=a},
ed:function ed(a){this.a=a},
dB:function dB(){},
dD:function dD(){},
cG:function cG(a,b){this.a=a
this.b=b},
dS:function dS(a,b){this.a=a
this.b=b},
fI:function fI(){},
fK:function fK(a){this.b=a},
fJ:function fJ(a){this.a=a},
ir:function ir(){},
is:function is(a,b){this.a=a
this.b=b},
iq:function iq(a,b,c){this.c=a
this.a=b
this.b=c},
ak(a,b,c,d){var t,s=c?J.jv(a,d):J.kc(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
aJ(a,b,c){var t,s=A.e([],c.i("B<0>"))
for(t=J.C(a);t.k();)B.a.n(s,c.a(t.gm()))
if(b)return s
s.$flags=1
return s},
v(a,b){var t,s
if(Array.isArray(a))return A.e(a.slice(0),b.i("B<0>"))
t=A.e([],b.i("B<0>"))
for(s=J.C(a);s.k();)B.a.n(t,s.gm())
return t},
af(a,b){var t=A.aJ(a,!1,b)
t.$flags=3
return t},
kt(a,b,c){var t=J.C(b)
if(!t.k())return a
if(c.length===0){do a+=A.L(t.gm())
while(t.k())}else{a+=A.L(t.gm())
while(t.k())a=a+c+A.L(t.gm())}return a},
k8(a){return a.gdI()},
bK(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.f(A.cq(b,"name","No enum value with that name"))},
dF(a){if(typeof a=="number"||A.jL(a)||a==null)return J.aY(a)
if(typeof a=="string")return JSON.stringify(a)
return A.km(a)},
dx(a){return new A.dw(a)},
H(a,b){return new A.aO(!1,null,b,a)},
cq(a,b,c){return new A.aO(!0,a,b,c)},
cr(a,b,c){return a},
au(a,b,c,d,e){return new A.cR(b,c,!0,a,d,"Invalid value")},
bu(a,b,c){if(0>a||a>c)throw A.f(A.au(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.au(b,a,c,"end",null))
return b}return c},
al(a,b){if(a<0)throw A.f(A.au(a,0,null,b,null))
return a},
dK(a,b,c,d,e){return new A.dJ(b,!0,a,e,"Index out of range")},
ka(a,b,c){if(0>a||a>=b)throw A.f(A.dK(a,b,c,null,"index"))
return a},
aE(a){return new A.cZ(a)},
kv(a){return new A.e7(a)},
aL(a){return new A.ce(a)},
T(a){return new A.dC(a)},
dG(a){return new A.cC(a)},
lR(a,b){if(a<=0)return new A.bJ(b.i("bJ<0>"))
if(!b.i("0(c)").b(A.l_()))throw A.f(A.H("Generator must be supplied or element type must allow integers","generator"))
return new A.d4(a,A.l_(),b.i("d4<0>"))},
lS(a,b,c){var t,s
if(A.jR(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.e([],u.s)
B.a.n($.az,a)
try{A.n2(a,t)}finally{if(0>=$.az.length)return A.a($.az,-1)
$.az.pop()}s=A.kt(b,u.hf.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
fF(a,b,c){var t,s
if(A.jR(a))return b+"..."+c
t=new A.cf(b)
B.a.n($.az,a)
try{s=t
s.a=A.kt(s.a,a,", ")}finally{if(0>=$.az.length)return A.a($.az,-1)
$.az.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
me(a){return A.Q(a)},
n2(a,b){var t,s,r,q,p,o,n,m=a.gp(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.L(m.gm())
B.a.n(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.k()){if(k<=4){B.a.n(b,A.L(q))
return}s=A.L(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.k();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.n(b,"...")
return}}r=A.L(q)
s=A.L(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.n(b,n)
B.a.n(b,r)
B.a.n(b,s)},
kj(a,b,c,d,e){return new A.bH(a,b.i("@<0>").F(c).F(d).F(e).i("bH<1,2,3,4>"))},
aD(a,b,c,d,e,f,g,h,i,j){var t
if(B.b===c){t=J.A(a)
b=J.A(b)
return A.bw(A.y(A.y($.bn(),t),b))}if(B.b===d){t=J.A(a)
b=J.A(b)
c=J.A(c)
return A.bw(A.y(A.y(A.y($.bn(),t),b),c))}if(B.b===e){t=J.A(a)
b=J.A(b)
c=J.A(c)
d=J.A(d)
return A.bw(A.y(A.y(A.y(A.y($.bn(),t),b),c),d))}if(B.b===f){t=J.A(a)
b=J.A(b)
c=J.A(c)
d=J.A(d)
e=e.gC(e)
return A.bw(A.y(A.y(A.y(A.y(A.y($.bn(),t),b),c),d),e))}if(B.b===g){t=J.A(a)
b=J.A(b)
c=J.A(c)
d=J.A(d)
e=e.gC(e)
f=J.A(f)
return A.bw(A.y(A.y(A.y(A.y(A.y(A.y($.bn(),t),b),c),d),e),f))}if(B.b===h){t=J.A(a)
b=J.A(b)
c=J.A(c)
d=J.A(d)
e=e.gC(e)
f=J.A(f)
g=J.A(g)
return A.bw(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bn(),t),b),c),d),e),f),g))}if(B.b===i){t=J.A(a)
b=J.A(b)
c=J.A(c)
d=J.A(d)
e=e.gC(e)
f=J.A(f)
g=J.A(g)
h=h.gC(h)
return A.bw(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bn(),t),b),c),d),e),f),g),h))}if(B.b===j){t=J.A(a)
b=J.A(b)
c=J.A(c)
d=J.A(d)
e=e.gC(e)
f=J.A(f)
g=J.A(g)
h=h.gC(h)
i=J.A(i)
return A.bw(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bn(),t),b),c),d),e),f),g),h),i))}t=J.A(a)
b=J.A(b)
c=J.A(c)
d=J.A(d)
e=e.gC(e)
f=J.A(f)
g=J.A(g)
h=h.gC(h)
i=J.A(i)
j=J.A(j)
j=A.bw(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bn(),t),b),c),d),e),f),g),h),i),j))
return j},
kr(a,b){return new A.bW(A.cH(a,b),b.i("bW<0>"))},
e9:function e9(){},
X:function X(){},
dw:function dw(a){this.a=a},
cY:function cY(){},
aO:function aO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cR:function cR(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dJ:function dJ(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cZ:function cZ(a){this.a=a},
e7:function e7(a){this.a=a},
ce:function ce(a){this.a=a},
dC:function dC(a){this.a=a},
cW:function cW(){},
ik:function ik(a){this.a=a},
cC:function cC(a){this.a=a},
i:function i(){},
d4:function d4(a,b,c){this.a=a
this.b=b
this.$ti=c},
D:function D(a,b,c){this.a=a
this.b=b
this.$ti=c},
bR:function bR(){},
n:function n(){},
cf:function cf(a){this.a=a},
bT(a,b){var t=a.a,s=b.a,r=a.b,q=b.b
return new A.m(Math.min(t,s),Math.min(r,q),Math.max(t,s),Math.max(r,q))},
hv(a,b,c){var t=a.a-c/2,s=a.b-b/2
return new A.m(t,s,t+c,s+b)},
b:function b(a,b){this.a=a
this.b=b},
aq:function aq(a,b){this.a=a
this.b=b},
m:function m(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
a2(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=J.N(a0)
if(a.P(a0,new A.jf()))return!1
for(t=1;t<a.gl(a0);++t){s=a.h(a0,t-1)
r=a.h(a0,t)
if(s.a===r.a&&s.b===r.b)continue
q=s.a
p=r.a
o=Math.min(q,p)
n=Math.max(q,p)
m=s.b
l=r.b
k=Math.min(m,l)
j=Math.max(m,l)
for(i=a1.length,p-=q,l-=m,h=0;h<a1.length;a1.length===i||(0,A.o)(a1),++h){g=a1[h]
f={}
e=g.c
d=!0
if(!(e<=o)){c=g.a
if(!(c>=n)){b=g.d
if(!(b<=k)){d=g.b
d=d>=j||e-c<=0||b-d<=0}}}if(d)continue
f.a=0
f.b=1
d=new A.jg(f)
if(d.$4(q,p,g.a,e)&&d.$4(m,l,g.b,g.d)&&f.a<f.b)return!1}}return!0},
ng(a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=u.g
if(B.a.P(A.e([a3,a4,a5],a2),new A.iY()))return!1
t=A.bT(a3,a4).aM(A.bT(a5,a5))
s=new A.j0()
for(r=a6.length,q=a4.a,p=a3.a,o=q-p,n=a4.b,m=a3.b,l=n-m,k=a5.a,j=k-q,i=a5.b,h=i-n,g=p-k,f=m-i,e=u.n,d=u.T,c=0;c<a6.length;a6.length===r||(0,A.o)(a6),++c){b=a6[c]
a=b.c
a0=b.a
if(a-a0<=0||b.d-b.b<=0||!t.an(b))continue
if(!A.a2(A.e([a3,a4,a5,a3],a2),A.e([b],d)))return!1
a=(a0+a)/2
a0=(b.b+b.d)/2
a1=A.e([s.$2(new A.b(o,l),new A.b(a-p,a0-m)),s.$2(new A.b(j,h),new A.b(a-q,a0-n)),s.$2(new A.b(g,f),new A.b(a-k,a0-i))],e)
if(B.a.W(a1,new A.iZ())||B.a.W(a1,new A.j_()))return!1}return!0},
jf:function jf(){},
jg:function jg(a){this.a=a},
iY:function iY(){},
j0:function j0(){},
iZ:function iZ(){},
j_:function j_(){},
nE(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=A.l(u.N,u.z)
for(t=b.a,s=t.c,r=s.length,q=0;q<r;++q){p=s[q].a
o=t.bi(p)
n=a.h(0,p)
if(o.gl(0)===0){if(n!=null)j.j(0,p,n)
continue}m=new A.jc(o,b)
l=m.$1(c)
k=m.$1(d)
j.j(0,p,n==null?l:new A.m(l.a+n.a-k.a,l.b+n.b-k.b,l.c+n.c-k.c,l.d+n.d-k.d))}return j},
jc:function jc(a,b){this.a=a
this.b=b},
jd:function jd(a,b){this.a=a
this.b=b},
je:function je(){},
kf(a,b,c,d,e,f){var t,s,r,q=u.A
q=A.l(q,q)
for(t=e.gK(),t=t.gp(t);t.k();){s=t.gm()
r=s.a
s=s.b
q.j(0,r,new A.aq(s.a,s.b))}q=new A.dT(a,A.bo(q,u.N,u.Y),d,b,f,c)
q.co(a,b,c,d,e,f)
return q},
aH(a,b,c,d,e){var t=u.N,s=u.z,r=A.bo(c,t,s),q=A.bo(d,t,u.H),p=A.kr(b,t)
t=A.af(a,t)
return new A.bP(q,c.gS().a3(0,A.lZ(d,e),new A.h2(),s),r,p,t)},
lZ(a,b){var t,s,r,q,p,o,n,m,l
if(a.gt(a))return B.W
for(t=a.gK(),t=t.gp(t),s=0,r=0,q=0,p=0;t.k();){o=t.gm()
n=o.b
o=b.h(0,o.a)
o.toString
m=n.a
if(!isFinite(m)||!isFinite(n.b))throw A.f(A.aL("Layout produced non-finite coordinates."))
s=Math.min(s,m)
l=n.b
r=Math.min(r,l)
q=Math.max(q,m+o.a)
p=Math.max(p,l+o.b)}return new A.m(s,r,q,p)},
aP:function aP(a,b){this.a=a
this.b=b},
bs:function bs(a,b,c){this.c=a
this.a=b
this.b=c},
dT:function dT(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bP:function bP(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
h2:function h2(){},
at:function at(){},
fg:function fg(a,b){this.a=a
this.b=b},
b_:function b_(){},
eS:function eS(){},
bI:function bI(a,b){this.a=a
this.b=b},
bF:function bF(a,b){this.a=a
this.b=b},
h0:function h0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
b1:function b1(a,b){this.a=a
this.b=b},
eT:function eT(){},
eZ:function eZ(a){this.a=a},
eU:function eU(a){this.a=a},
eX:function eX(a){this.a=a},
eY:function eY(a,b){this.a=a
this.b=b},
eV:function eV(a,b,c){this.a=a
this.b=b
this.c=c},
eW:function eW(a){this.a=a},
b4:function b4(a,b,c){this.a=a
this.b=b
this.c=c},
fh:function fh(){},
fl:function fl(a,b,c){this.a=a
this.b=b
this.c=c},
fj:function fj(){},
fk:function fk(){},
fi:function fi(a,b){this.a=a
this.b=b},
kw(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=J.N(a),f=A.bT(g.gA(a).b,g.gA(a).b)
for(t=g.gp(a),s=B.y;t.k();){r=t.gm().b
f=f.aM(A.bT(r,r))
s=new A.b(s.a+r.a,s.b+r.b)}q=s.aB(0,g.gl(a))
if(g.gl(a)<=8||b>=40||Math.max(f.c-f.a,f.d-f.b)<0.000001)return new A.d0(f,q,g.gl(a),a,null)
p=f.ga2()
o=J.dP(4,u.fN)
for(t=u.d2,n=0;n<4;++n)o[n]=A.e([],t)
for(t=g.gp(a),r=p.b,m=p.a;t.k();){l=t.gm()
k=l.b
j=k.a>=m?1:0
B.a.n(o[j+(k.b>=r?2:0)],l)}g=g.gl(a)
t=A.e([],u.E)
for(r=b+1,i=0;i<4;++i){h=o[i]
if(B.a.gJ(h))t.push(A.kw(h,r))}return new A.d0(f,q,g,null,t)},
fm:function fm(a){this.a=a
this.b=0},
d0:function d0(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hh:function hh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hi:function hi(a,b){this.a=a
this.b=b},
b6:function b6(a,b){this.a=a
this.b=b},
fq:function fq(a){this.a=a},
fn:function fn(){},
fo:function fo(a){this.a=a},
fp:function fp(a){this.a=a},
b7:function b7(a,b,c){this.a=a
this.b=b
this.c=c},
fy:function fy(a){this.a=a},
fx:function fx(a){this.a=a},
fz:function fz(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fA:function fA(a,b){this.a=a
this.b=b},
fB:function fB(a){this.a=a},
fC:function fC(a){this.a=a},
fD:function fD(a){this.a=a},
lX(a,b,c,d,e,f){var t,s,r,q,p=c.length,o=u.L,n=J.dP(p,o)
for(t=u.Z,s=0;s<p;++s)n[s]=A.e([],t)
r=J.dP(p,o)
for(q=0;q<p;++q)r[q]=A.e([],t)
o=new A.fM(e,c,a,f,n,r,B.aj,new Int32Array(p))
o.cn(a,b,c,d,e,f)
return o},
fM:function fM(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=0
_.y=!1
_.z=-1/0
_.Q=1/0
_.as=!1},
fO:function fO(a,b){this.a=a
this.b=b},
fN:function fN(a,b,c){this.a=a
this.b=b
this.c=c},
bq:function bq(a,b){this.a=a
this.b=b},
aR:function aR(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fQ:function fQ(a){this.a=a},
fR:function fR(){},
fS:function fS(){},
fT:function fT(a){this.a=a},
fW:function fW(a){this.a=a},
fX:function fX(a){this.a=a},
fU:function fU(a){this.a=a},
fV:function fV(a){this.a=a},
fP:function fP(a){this.a=a},
fY:function fY(a,b){this.a=a
this.b=b},
fZ:function fZ(){},
h_:function h_(a){this.a=a},
bc:function bc(a){this.a=a},
hm:function hm(a){this.a=a},
hn:function hn(a){this.a=a},
ho:function ho(a){this.a=a},
hp:function hp(){},
hl:function hl(a){this.a=a},
hq:function hq(){},
hr:function hr(a){this.a=a},
ht:function ht(){},
hu:function hu(){},
hs:function hs(a,b){this.a=a
this.b=b},
bd:function bd(a,b,c){this.a=a
this.b=b
this.c=c},
hw:function hw(a,b,c){this.a=a
this.b=b
this.c=c},
be:function be(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i2:function i2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bi:function bi(a){this.a=a},
i9:function i9(){},
ia:function ia(a){this.a=a},
ib:function ib(a){this.a=a},
ic:function ic(a){this.a=a},
i8:function i8(){},
dE(a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=u.N,a5=A.v(a9,a4),a6=A.m0(a5,A.u(a5).c)
if(a6.a!==a5.length||B.a.P(a5,new A.f5()))throw A.f(A.H("Node IDs must be nonempty and unique.",a3))
t=u.b
s=A.e([],t)
for(r=J.C(a7),q=u.gr,p=u.H;r.k();){o=r.gm()
n=o.r
if(!(n.length===0)){q.a(n)
m=o.a
l=o.b
k=o.c
j=o.d
i=o.e
o=o.f
h=A.aJ(n,!1,p)
h.$flags=3
o=new A.P(m,l,k,j,i,o,h)}s.push(o)}g=A.aC(a4)
r=u.c
q=A.l(a4,r)
for(p=a5.length,f=0;o=a5.length,f<o;a5.length===p||(0,A.o)(a5),++f)q.j(0,a5[f],A.e([],t))
p=A.l(a4,r)
for(f=0;f<a5.length;a5.length===o||(0,A.o)(a5),++f)p.j(0,a5[f],A.e([],t))
for(t=s.length,f=0;f<s.length;s.length===t||(0,A.o)(s),++f){e=s[f]
if(B.a.P(e.r,new A.f6()))throw A.f(A.H("Invalid edge waypoint",a3))
o=e.a
if(o.length===0||!g.n(0,o))throw A.f(A.H("Edge IDs must be nonempty and unique: "+o,a3))
n=e.b
if(!a6.D(0,n)||!a6.D(0,e.c))throw A.f(A.H("Edge "+o+" refers to an unknown endpoint.",a3))
o=p.h(0,n)
o.toString
J.bC(o,e)
o=q.h(0,e.c)
o.toString
J.bC(o,e)}t=u.R
d=A.v(a8,t)
c=A.aC(a4)
b=A.aC(a4)
for(o=d.length,f=0;n=d.length,f<n;d.length===o||(0,A.o)(d),++f){a=d[f]
n=a.a
if(n.length===0||!c.n(0,n)||a6.D(0,n))throw A.f(A.H("Groups require unique IDs distinct from node IDs.",a3))
for(n=a.e.a,m=A.k(n),l=new A.ai(n,n.r,m.i("ai<1>")),l.c=n.e,m=m.c;l.k();){n=l.d
if(n==null)n=m.a(n)
if(!a6.D(0,n)||!b.n(0,n))throw A.f(A.H("Group membership must reference existing nodes in only one group.",a3))}}o=A.l(a4,t)
for(f=0;m=d.length,f<m;d.length===n||(0,A.o)(d),++f){a0=d[f]
o.j(0,a0.a,a0)}for(f=0;f<d.length;d.length===m||(0,A.o)(d),++f){a=d[f]
a1=a.c
if(a1!=null&&!o.B(a1))throw A.f(A.H("Unknown parent group",a3))
a2=A.aS([a.a],a4)
while(a1!=null){if(!a2.n(0,a1))throw A.f(A.H("Cyclic group hierarchy",a3))
a1=o.h(0,a1).c}if(a.e.gl(0)===0&&!B.a.P(d,new A.f7(a)))throw A.f(A.H("Empty group",a3))}t=A.af(d,t)
o=u.A
return new A.f4(A.af(a5,a4),A.af(s,u.p),t,A.bo(q.aw(0,new A.f8(),o,o),a4,r),A.bo(p.aw(0,new A.f9(),o,o),a4,r))},
P:function P(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
aj:function aj(a,b,c){this.a=a
this.c=b
this.e=c},
f4:function f4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.r=$},
f5:function f5(){},
f6:function f6(){},
f7:function f7(a){this.a=a},
f8:function f8(){},
f9:function f9(){},
fe:function fe(a){this.a=a},
ff:function ff(a){this.a=a},
fb:function fb(a){this.a=a},
fa:function fa(a){this.a=a},
fc:function fc(a,b){this.a=a
this.b=b},
fd:function fd(){},
nH(c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4={}
c4.a=c4.b=null
t=c5.a
s=c5.b
c4.b=c5.c
r=c5.e
q=c5.r
c4.a=c5.w
p=c5.x
o=c5.Q
n=c5.f
m=c5.y
l=A.k(r)
k=l.i("O<1>")
j=A.v(new A.O(r,k),k.i("i.E"))
B.a.a4(j)
k=u.N
i=A.l(k,u.cC)
for(h=j.length,g=0;f=j.length,g<f;j.length===h||(0,A.o)(j),++g){e=j[g]
f=s.h(0,e)
f.toString
d=c4.b
c=q.h(0,e)
c.toString
i.j(0,e,c6.dr(n,c7.gaz(),o,t,d,f,c))}h=u.i
d=A.l(k,h)
for(c=u.H,g=0;g<j.length;j.length===f||(0,A.o)(j),++g){e=j[g]
b=A.v(i.h(0,e).a,c)
B.a.u(b,i.h(0,e).b)
d.j(0,e,b)}f=u.g
a=A.e([],f)
for(a0=0;a0<d.h(0,B.a.gA(j)).length;++a0){b=d.h(0,B.a.gA(j))
if(!(a0<b.length))return A.a(b,a0)
a1=b[a0]
if(!B.a.W(j,new A.jm(d,a0,a1)))break
B.a.n(a,a1)}a2=p===B.d||p===B.f
a3=c4.b
if(a.length!==0)a3=B.a.gv(a)
else{a4=new A.E(r,l.i("E<2>")).W(0,new A.jn(c4,a2))
l=c7.gaz()
a5=l*(a4?-1:1)
l=c4.b
a6=l.Y(0,a2?new A.b(0,a5):new A.b(a5,0))
for(l=a6.a,b=a6.b,a7=1;a7>=0.00390625;a7/=2){a8=c4.b
a9=a8.a
a8=a8.b
a1=new A.b(a9+(l-a9)*a7,a8+(b-a8)*a7)
if(B.a.W(j,new A.jo(c4,a1,i))){a3=a1
break}}}l=c4.b
b=A.hv(l,0,0)
a8=A.hv(a3,0,0)
a9=u.z
b0=A.v(c4.a,a9)
B.a.u(b0,i.h(0,B.a.gA(j)).c)
b1=a.length
b1=b1===0?B.i:A.bh(a,0,A.nb(b1-1,"count",u.S),c).aA(0)
b2=c4.b
b3=b2.E(0,a3)?A.e([b2,a3],f):c7.a7(new A.a8(b,a8,p,!1,!1,0,0,1,0,1,l,a3,b0,m,b1)).a
l=A.l(k,u.k)
for(b=j.length,a8=a3.a,b0=a3.b,b1=a8+0,b2=b0+0,g=0;g<j.length;j.length===b||(0,A.o)(j),++g){e=j[g]
b4=r.h(0,e)
b4.toString
b5=q.h(0,e)
b6=A.v(c4.a,a9)
B.a.u(b6,i.h(0,e).c)
b7=d.h(0,e)
b7.toString
b8=a.length
b9=A.u(b7)
c0=new A.a4(b7,b8,c3,b9.i("a4<1>"))
c0.aa(b7,b8,c3,b9.c)
c0=c0.aA(0)
b7=A.v(m,h)
b7.push(b3)
l.j(0,e,new A.a8(new A.m(a8,b0,b1,b2),b4,p,!1,!1,0,0,1,0,1,a3,b5,b6,b7,c0))}c1=c7.ah(l)
l=A.l(k,h)
for(d=j.length,g=0;g<j.length;j.length===d||(0,A.o)(j),++g){e=j[g]
b=A.v(b3,c)
a8=c1.h(0,e).a
a9=A.u(a8)
b0=new A.a4(a8,1,c3,a9.i("a4<1>"))
b0.aa(a8,1,c3,a9.c)
B.a.u(b,b0)
l.j(0,e,b)}c2=B.a.W(j,new A.jp(c4,c1,l,i))
i=A.e([a3,a3],f)
h=A.l(k,h)
for(k=j.length,g=0;g<j.length;j.length===k||(0,A.o)(j),++g){e=j[g]
h.j(0,e,c1.h(0,e).a)}return A.eo(c2,h,i,l,b3)},
jm:function jm(a,b,c){this.a=a
this.b=b
this.c=c},
jn:function jn(a,b){this.a=a
this.b=b},
jo:function jo(a,b,c){this.a=a
this.b=b
this.c=c},
jp:function jp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
en:function en(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l},
eo(a,b,c,d,e){var t,s,r,q,p,o,n=u.H,m=A.af(e,n),l=A.af(c,n),k=u.A,j=A.l(k,k)
for(t=new A.z(b,A.k(b).i("z<1,2>")).gp(0);t.k();){s=t.d
r=s.a
q=A.aJ(s.b,!1,n)
q.$flags=3
j.j(0,r,q)}t=u.N
r=u.i
j=A.bo(j,t,r)
k=A.l(k,k)
for(p=new A.z(d,A.k(d).i("z<1,2>")).gp(0);p.k();){s=p.d
o=s.a
q=A.aJ(s.b,!1,n)
q.$flags=3
k.j(0,o,q)}return new A.cs(m,l,j,A.bo(k,t,r),a)},
cs:function cs(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dy:function dy(a,b){this.a=a
this.b=b},
eF:function eF(a,b){this.a=a
this.b=b},
eK:function eK(a){this.a=a},
eP:function eP(a){this.a=a},
eG:function eG(a){this.a=a},
eI:function eI(a){this.a=a},
eL:function eL(a){this.a=a},
eO:function eO(a){this.a=a},
eM:function eM(a){this.a=a},
eJ:function eJ(a){this.a=a},
eE:function eE(a){this.a=a},
eN:function eN(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eH:function eH(a){this.a=a},
ex:function ex(a){this.a=a},
eB:function eB(a){this.a=a},
eD:function eD(a){this.a=a},
eC:function eC(a){this.a=a},
ey:function ey(a){this.a=a},
eA:function eA(a){this.a=a},
ez:function ez(a){this.a=a},
es:function es(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
ep:function ep(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
et:function et(a,b){this.a=a
this.b=b},
eu:function eu(a){this.a=a},
ev:function ev(a){this.a=a},
eq:function eq(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
er:function er(a){this.a=a},
ew:function ew(a){this.a=a},
k7(a,b){var t=a.a*b.a+a.b*b.b
return t>0?t/2:Math.min(Math.sqrt(a.ga9())/3,80)},
k6(a,b,c,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=B.a.gv(a),d=B.c.b7(B.e.d2((Math.sqrt(b.G(0,e).ga9())+Math.sqrt(c.G(0,b).ga9())+Math.sqrt(a0.G(0,c).ga9()))/8),4,48)
for(t=e.a,s=e.b,r=b.a,q=b.b,p=c.a,o=c.b,n=a0.a,m=a0.b,l=1;l<d;++l){k=l/d
j=1-k
i=j*j*j
h=3*j
g=h*j*k
h=h*k*k
f=k*k*k
B.a.n(a,new A.b(t*i+r*g+p*h+n*f,s*i+q*g+o*h+m*f))}B.a.n(a,a0)},
cz:function cz(a){this.a=a},
f3:function f3(a,b,c){this.a=a
this.b=b
this.c=c},
f0:function f0(a){this.a=a},
f2:function f2(a){this.a=a},
f_:function f_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
f1:function f1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jT(a){var t,s,r,q=a.a
if(q.a===0)return A.ba(B.l)
t=a.gA(0).at
for(q=new A.ae(q,q.r,q.e,a.$ti.i("ae<1>")),s=J.N(t);q.k();){r=q.d.at
if(r!==t)r=J.js(r)||s.gJ(t)
else r=!1
if(r)return null}return t instanceof A.aB?t:A.ba(t)},
bb:function bb(a,b){this.a=a
this.b=b},
a8:function a8(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o},
a3:function a3(a,b){this.a=a
this.b=b},
bp:function bp(){},
nF(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a7.a<2)return null
t=A.k(a7)
s=t.i("E<2>")
r=u.V
q=s.i("h(i.E)")
p=s.i("i.E")
o=A.aT(new A.E(a7,s),q.a(new A.jh()),p,r).R(0,B.p)
n=A.aT(new A.E(a7,s),q.a(new A.ji()),p,r).R(0,B.o)
if(n<=o)return null
m=Math.min(a6,(n-o)/2)
l=(o+n)/2
for(s=A.aS([m,m/2,0],r),s=A.ef(s,s.r,s.$ti.c),t=t.i("an<1,2>"),q=u.g,p=u.N,k=u.i,j=u.n,i=s.$ti.c;s.k();){h=s.d
if(h==null)h=i.a(h)
g=o+h
f=n-h
e=A.aS([l,g,f],r)
for(d=a8.length,c=0;c<a8.length;a8.length===d||(0,A.o)(a8),++c){b=a8[c]
e.u(0,A.e([b.a-h,b.c+h],j))}h=e.$ti
d=h.i("R<1>")
a=A.v(new A.R(e,h.i("r(1)").a(new A.jj(g,f)),d),d.i("i.E"))
B.a.N(a,new A.jk(l))
for(h=a.length,c=0;c<a.length;a.length===h||(0,A.o)(a),++c){a0=a[c]
d=A.l(p,k)
for(a1=new A.an(a7,a7.r,a7.e,t);a1.k();){a2=a1.d
a3=a2.a
a4=a2.b
a5=a4.a
a4=a4.b
d.j(0,a3,A.e([a5,new A.b(a0,a5.b),new A.b(a0,a4.b),a4],q))}if(new A.E(d,d.$ti.i("E<2>")).W(0,new A.jl(a8)))return d}}return null},
jh:function jh(){},
ji:function ji(){},
jj:function jj(a,b){this.a=a
this.b=b},
jk:function jk(a){this.a=a},
jl:function jl(a){this.a=a},
dI:function dI(a,b,c){this.a=a
this.b=b
this.c=c},
dH:function dH(a,b){this.a=a
this.b=b},
fr:function fr(a,b){this.a=a
this.b=b},
fs:function fs(a){this.a=a},
ft:function ft(a,b){this.a=a
this.b=b},
fu:function fu(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fw:function fw(){},
fv:function fv(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ba(a){var t=A.e([],u.t),s=A.e([],u.U)
t=new A.aB(null,0,0,0,t,s,new Float64Array(32))
J.lx(u.B.a(a),t.gb6(t))
return t},
jy(a){var t=A.e([],u.t),s=A.e([],u.U),r=new Float64Array(32)
return new A.aB(a,a.b+a.e.length,a.c+a.w,a.d+a.x,t,s,r)},
aB:function aB(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.x=_.w=0},
fL:function fL(a,b){this.a=a
this.b=b},
m4(a,b,c){var t,s,r,q,p=a.c,o=p===B.d||p===B.f,n=o?c.a-b.a:c.b-b.b
if(n===0)return new A.G(b,c)
p=new A.ha(o)
t=new A.hb(o)
s=new A.h9(a)
if(a.w===1){r=p.$1(a.a)
if(typeof r!=="number")return A.aA(r)
r=Math.abs(n)<=r}else r=!1
if(r){q=t.$2(b,c)
if(s.$2(q,c))return new A.G(q,c)}if(a.y===1){p=p.$1(a.b)
if(typeof p!=="number")return A.aA(p)
p=Math.abs(n)<=p}else p=!1
if(p){q=t.$2(c,b)
if(s.$2(b,q))return new A.G(b,q)}return new A.G(b,c)},
kk(a){var t
switch(a.a){case 0:t=B.R
break
case 1:t=B.Q
break
case 2:t=B.P
break
case 3:t=B.O
break
default:t=null}return t},
bS:function bS(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
hc:function hc(){},
hd:function hd(a){this.a=a},
he:function he(a){this.a=a},
ha:function ha(a){this.a=a},
hb:function hb(a){this.a=a},
h9:function h9(a){this.a=a},
hf:function hf(){},
hg:function hg(){},
cQ:function cQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hj:function hj(a){this.a=a},
hk:function hk(a){this.a=a},
eh(a){var t,s,r,q,p,o,n,m,l=A.e([],u.g)
for(t=J.C(a);t.k();){s=t.gm()
if(l.length!==0){r=B.a.gv(l)
r=r.a===s.a&&r.b===s.b}else r=!1
if(r)continue
for(r=s.a,q=s.b;l.length>1;){p=B.a.gv(l)
o=l.length
n=o-2
if(!(n>=0))return A.a(l,n)
n=l[n]
o=p.a-n.a
n=p.b-n.b
p=B.a.gv(l)
m=r-p.a
p=q-p.b
if(Math.abs(o*p-n*m)>1e-7||o*m+n*p<=0)break
if(0>=l.length)return A.a(l,-1)
l.pop()}B.a.n(l,s)}return l},
cU(a){var t=new A.bv(A.eh(a))
t.aq(a)
return t},
cS:function cS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i1:function i1(){},
hx:function hx(a,b,c){this.a=a
this.b=b
this.c=c},
bv:function bv(a){var _=this
_.a=a
_.c=_.b=1/0
_.e=_.d=-1/0
_.r=_.f=0},
m5(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.k(b),f=A.jT(new A.E(b,g.i("E<2>")))
if(f==null){t=u.i
s=A.aC(t)
for(r=new A.ae(b,b.r,b.e,g.i("ae<2>"));r.k();)for(q=J.C(r.d.at);q.k();)s.n(0,t.a(q.gm()))
f=A.ba(s)}g=g.i("O<1>")
p=A.v(new A.O(b,g),g.i("i.E"))
B.a.a4(p)
g=u.N
t=A.h5(b,g,u.k)
s=A.h5(c,g,u.M)
r=$.dt
q=Math.max(d,2e4)
o=A.l(g,u.S)
for(g=A.fE(p,0,g),n=J.C(g.a),m=g.b,g=new A.ax(n,m,A.k(g).i("ax<1>")),l=f.b,k=f.e;g.k();){j=g.c
j=j>=0?new A.G(m+j,n.gm()):A.av(A.V())
o.j(0,j.b,l+k.length+j.a)}g=A.e([],u.U)
for(i=0;i<l+k.length;++i)g.push(f.bj(i))
for(n=p.length,h=0;h<p.length;p.length===n||(0,A.o)(p),++h){m=c.h(0,p[h]).a
l=new A.bv(A.eh(m))
l.aq(m)
g.push(l)}return new A.hy(a,t,s,e,r+2*q,p,o,new A.hx(a.b,a.r,g))},
hF(a,b,c,d){var t,s,r,q=b.G(0,a),p=c.G(0,a)
if(q.a*p.a+q.b*p.b>0){t=Math.sqrt(p.ga9())
s=Math.sqrt(q.ga9())
r=d?8:12
r=t>=Math.min(s,r)
t=r}else t=!1
return t},
kn(a){var t,s,r,q,p,o,n,m,l=A.e([],u.g)
for(t=J.N(a),s=t.gp(a);s.k();){r=s.gm()
if(l.length!==0){q=B.a.gv(l)
q=q.a===r.a&&q.b===r.b}else q=!1
if(q)continue
for(q=r.a,p=r.b;o=l.length,o>1;){n=l[o-2]
m=B.a.gv(l)
o=m.a
if(!(n.a===o&&o===q)){o=m.b
o=n.b===o&&o===p}else o=!0
if(o){if(0>=l.length)return A.a(l,-1)
l.pop()}else break}if(l.length!==0&&B.a.gv(l).E(0,r))continue
B.a.n(l,r)}if(l.length<2)return null
s=new A.hz()
if(s.$2(l[1].G(0,l[0]),t.h(a,1).G(0,t.h(a,0)))){r=B.a.gv(l)
q=l.length
p=q-2
if(!(p>=0))return A.a(l,p)
t=s.$2(r.G(0,l[p]),J.ls(t.gv(a),t.h(a,t.gl(a)-2)))}else t=!1
return t?l:null},
hA(a){var t=A.e([],u.T),s=a.a
if(!s.gt(0))t.push(s)
s=a.b
if(!s.gt(0))t.push(s)
return t},
hy:function hy(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
hI:function hI(){},
hJ:function hJ(a){this.a=a},
hM:function hM(a,b){this.a=a
this.b=b},
hK:function hK(a){this.a=a},
hL:function hL(a,b){this.a=a
this.b=b},
hz:function hz(){},
hG:function hG(){},
hH:function hH(a,b){this.a=a
this.b=b},
hE:function hE(a,b){this.a=a
this.b=b},
hC:function hC(a,b,c){this.a=a
this.b=b
this.c=c},
hD:function hD(a,b,c){this.a=a
this.b=b
this.c=c},
hB:function hB(a,b,c){this.a=a
this.b=b
this.c=c},
jr(a){var t,s,r,q,p,o,n,m,l,k=A.e([],u.g)
for(t=J.C(a);t.k();){s=t.gm()
if(k.length!==0){r=B.a.gv(k)
r=r.a===s.a&&r.b===s.b}else r=!1
if(r)continue
for(r=s.a,q=s.b;p=k.length,p>1;){o=k[p-2]
n=B.a.gv(k)
p=o.a
m=n.a
if(!(p===m&&m===r)){l=n.b
l=o.b===l&&l===q}else l=!0
if(l){l=n.b
l=(m-p)*(r-m)+(l-o.b)*(q-l)>=0
p=l}else p=!1
if(p){if(0>=k.length)return A.a(k,-1)
k.pop()}else break}B.a.n(k,s)}return k},
hP(a,b){var t,s,r,q=a.length
for(t=q,s=0;s<t;){r=s+t>>>1
if(!(r<q))return A.a(a,r)
if(a[r]<b)s=r+1
else t=r}return s},
ko(a,b,c){var t,s,r=A.e([],u.n)
for(t=J.C(a);t.k();){s=t.gm()
if(c){if(b>s.b&&b<s.d){B.a.n(r,s.a)
B.a.n(r,s.c)}}else if(b>s.a&&b<s.c){B.a.n(r,s.b)
B.a.n(r,s.d)}}return new Float64Array(A.dm(r))},
kD(){var t,s,r,q=new Float64Array(192)
B.h.aN(q,0,192,1/0)
t=new Float64Array(192)
s=new Uint8Array(192)
r=new Float64Array(128)
B.h.aN(r,0,128,0/0)
return new A.c1(q,t,s,r)},
mq(){return A.kD()},
kx(a,b){var t=new A.d2(b)
t.cp(a,b)
return t},
ky(a,b,c){var t,s,r,q=a.length,p=q>>>2
for(t=0;t<p;){s=t+p>>>1
r=s*4+b
if(!(r<q))return A.a(a,r)
if(a[r]<c)t=s+1
else p=s}return t*4},
hN:function hN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=$},
i0:function i0(a,b){this.a=a
this.b=b},
hZ:function hZ(a){this.a=a},
hX:function hX(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
hY:function hY(a,b){this.a=a
this.b=b},
i_:function i_(a){this.a=a},
hW:function hW(a){this.a=a},
hS:function hS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hT:function hT(a,b,c){this.a=a
this.b=b
this.c=c},
hU:function hU(){},
hV:function hV(){},
hR:function hR(a,b,c){this.a=a
this.b=b
this.c=c},
hQ:function hQ(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
hO:function hO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iv:function iv(a,b){this.a=a
this.b=b},
c1:function c1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
it:function it(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
c0:function c0(a){this.a=a
this.b=!1},
d2:function d2(a){var _=this
_.a=a
_.d=_.c=_.b=$},
ii:function ii(a){this.a=a},
ij:function ij(a,b){this.a=a
this.b=b},
ih:function ih(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
cX:function cX(a){this.a=a},
nC(){var t,s=A.iA(v.G.self),r=new A.ja()
if(typeof r=="function")A.av(A.H("Attempting to rewrap a JS function.",null))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.mH,r)
t[$.jW()]=r
s.onmessage=t},
ja:function ja(){},
ej(a){var t
for(t=$.jX(),t=new A.z(t,A.k(t).i("z<1,2>")).gp(0);t.k();){A.aV(t.d.b.$ti.c)
a.gM(a)}throw A.f(A.aE(A.L(a.gM(a))+" is not a built-in layout"))},
dn(a){var t=$.jX().h(0,a.h(0,"type"))
if(t==null)throw A.f(A.dG("Unknown layout "+A.L(a.h(0,"type"))))
return t.b.$1(a)},
bk(a,b,c){return new A.d1(a,b,c.i("d1<0>"))},
kO(a){var t,s,r,q=u.e3,p=A.e([],q)
for(t=a.length,s=0;s<t;++s){r=a[s]
p.push(A.e([A.k8(r.gdL()),r.gdZ()],q))}return p},
kP(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.e([],u.fW)
for(t=u.j,s=J.aX(t.a(a),t),r=s.$ti,s=new A.J(s,s.gl(0),r.i("J<t.E>")),q=u.a1,p=u.N,r=r.i("t.E");s.k();){o=s.d
if(o==null)o=r.a(o)
n=J.Y(o)
m=n.gl(o)===2
l=null
if(m){k=n.h(o,0)
A.x(k)
j=n.h(o,1)
t.a(j)
l=j
i=k}else i=null
if(!m)throw A.f(A.aL("Pattern matching error"))
o=A.bK(B.K,i,q)
h=A.aJ(J.aX(l,p),!1,p)
h.$flags=3
g.push(new A.bF(o,h))}return g},
d1:function d1(a,b,c){this.a=a
this.b=b
this.$ti=c},
iC:function iC(){},
iD:function iD(){},
iE:function iE(){},
iO:function iO(){},
iP:function iP(){},
iQ:function iQ(){},
iR:function iR(){},
iS:function iS(){},
iT:function iT(){},
iU:function iU(){},
iV:function iV(){},
iF:function iF(){},
iG:function iG(){},
iH:function iH(){},
iI:function iI(){},
iJ:function iJ(){},
iK:function iK(){},
iL:function iL(){},
iM:function iM(){},
iN:function iN(){},
lY(a){var t,s,r,q,p,o,n,m,l,k,j,i=null,h=u.N,g=u.X,f=A.dn(u.f.a(a.h(0,"layout")).V(0,h,g)),e=u.j,d=J.aX(e.a(a.h(0,"nodes")),h),c=A.e([],u.b)
for(e=J.aX(e.a(a.h(0,"edges")),e),t=e.$ti,e=new A.J(e,e.gl(0),t.i("J<t.E>")),t=t.i("t.E");e.k();){s=e.d
if(s==null)s=t.a(s)
r=J.Y(s)
q=r.gl(s)===3
p=i
o=i
if(q){n=r.h(s,0)
A.x(n)
m=r.h(s,1)
A.x(m)
l=r.h(s,2)
A.x(l)
o=l
p=m
k=n}else k=i
if(!q)throw A.f(A.aL("Pattern matching error"))
c.push(new A.P(k,p,o,i,i,i,B.i))}e=A.dE(c,A.l0(a.h(0,"groups")),d)
d=A.dp(a.h(0,"sizes"),new A.h1(),u.Y)
c=A.bK(B.w,A.x(a.h(0,"orientation")),u.Q)
t=A.bK(B.ah,A.x(a.h(0,"levelAlignment")),u.ej)
s=A.a6(a.h(0,"spacing"))
j=f.am(A.kf(e,t,A.a6(a.h(0,"levelSpacing")),c,d,s))
s=A.dr(j.a,A.l4(),u.H)
d=A.dr(j.c,A.np(),u.z)
c=j.d
f=A.v(c,c.$ti.c)
return A.ao(["positions",s,"groupBounds",d,"feedbackEdges",f,"diagnostics",j.e],h,g)},
h1:function h1(){},
i6(a){var t,s,r,q,p,o,n,m,l,k,j,i="distributePorts",h=null,g="clearance"
switch(a.h(0,"type")){case"straight":return new A.cX(A.c2(a.h(0,i)))
case"polyline":return new A.cQ(A.a6(a.h(0,g)),A.Q(a.h(0,"maxVertices")),A.Q(a.h(0,"maxVisibilityTests")),u.h.a(A.i6(u.f.a(a.h(0,"fallback")))))
case"curved":return new A.cz(u.h.a(A.i6(u.f.a(a.h(0,"guide")))))
case"orthogonal":t=J.aX(u.j.a(a.h(0,"costs")),u.o)
s=t.a
r=J.Y(s)
q=r.gl(s)===4
p=h
o=h
n=h
if(q){m=t.$ti.y[1]
l=m.a(r.h(s,0))
p=m.a(r.h(s,1))
o=m.a(r.h(s,2))
n=m.a(r.h(s,3))
n=n}else l=h
if(!q)throw A.f(A.aL("Pattern matching error"))
k=A.iB(a.h(0,"feedbackSide"))
s=A.a6(a.h(0,g))
r=A.a6(a.h(0,"edgeSeparation"))
q=A.a6(a.h(0,"loopExtent"))
m=u.dg
j=A.bK(B.M,A.x(a.h(0,"selfLoopSide")),m)
m=k==null?h:A.bK(B.M,k,m)
return new A.bS(s,r,q,j,m,A.c2(a.h(0,i)),new A.cS(l,p,o,n),A.Q(a.h(0,"searchLimit")),A.c2(a.h(0,"refine")))
default:throw A.f(A.dG("Unknown router "+A.L(a.h(0,"type"))))}},
m6(a){var t,s,r,q,p,o,n=A.e([],u.fn)
for(t=u.j,s=J.C(t.a(a.h(0,"obstacleSets"))),r=u.T;s.k();){q=s.gm()
p=A.e([],r)
for(o=J.C(t.a(q));o.k();)p.push(A.dq(o.gm()))
n.push(p)}return A.ao(["routes",A.dr(A.i6(u.f.a(a.h(0,"router"))).ah(A.dp(a.h(0,"requests"),new A.i3(new A.i5(),n),u.k)),new A.i4(),u.M)],u.N,u.X)},
i5:function i5(){},
i3:function i3(a,b){this.a=a
this.b=b},
i4:function i4(){},
jt(a,b,c){var t=a.BYTES_PER_ELEMENT,s=(A.bu(b,c,B.c.ap(a.byteLength,t))-b)*t
if(B.c.T(s,8)!==0)throw A.f(A.H("The number of bytes to view must be a multiple of 8",null))
return J.lu(B.h.gd1(a),a.byteOffset+b*t,B.c.U(s,8))},
le(a){return v.mangledGlobalNames[a]},
mH(a,b,c){u._.a(a)
if(A.Q(c)>=1)return a.$1(b)
return a.$0()},
la(a,b,c){A.kZ(c,u.o,"T","min")
return Math.min(c.a(a),c.a(b))},
l9(a,b,c){A.kZ(c,u.o,"T","max")
return Math.max(c.a(a),c.a(b))},
kq(a,b){var t,s,r,q,p,o,n,m=J.Y(a)
if(m.gt(a))return B.W
t=m.gA(a).a
s=m.gA(a).b
for(m=a.length,r=s,q=t,p=1;p<m;++p){o=a[p]
n=o.a
t=Math.min(t,n)
q=Math.max(q,n)
n=o.b
s=Math.min(s,n)
r=Math.max(r,n)}return new A.m(t-b,s-b,q+b,r+b)},
jq(a,b){var t
switch(b.a){case 0:t=a.gc4()
break
case 1:t=a.gc5()
break
case 2:t=a.gci()
break
case 3:t=a.gd0()
break
default:t=null}return t},
ds(a,b,c,d){var t,s,r=c?a.r:a.x,q=c?a.w:a.y,p=d?(r+1)/(q+1):0.5,o=a.c,n=o===B.d||o===B.f
o=a.b
t=a.a
s=c!==(n?o.ga2().b<t.ga2().b:o.ga2().a<t.ga2().a)
if(n){o=b.a
t=s?b.d:b.b
t=new A.b(o+(b.c-o)*p,t)
o=t}else{o=s?b.c:b.a
t=b.b
t=new A.b(o,t+(b.d-t)*p)
o=t}return o},
aW(a,b,c,d){var t,s,r,q,p,o
if(b.gt(0)){t=d?1:-1
return c===B.d||c===B.f?new A.b(0,t):new A.b(t,0)}s=a.a
r=a.b
q=[Math.abs(s-b.a),Math.abs(s-b.c),Math.abs(r-b.b),Math.abs(r-b.d)]
for(p=0,o=1;o<4;++o){s=q[o]
if(!(p>=0&&p<4))return A.a(q,p)
if(s<q[p])p=o}s=[B.R,B.Q,B.P,B.O]
if(!(p>=0&&p<4))return A.a(s,p)
return s[p]},
lF(a3){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=A.x(a3.h(0,"source")),f=u.f,e=u.N,d=f.a(a3.h(0,"targetIds")).V(0,e,e),c=A.ei(a3.h(0,"origin")),b=A.dq(a3.h(0,"parentBounds")),a=u.z,a0=A.dp(a3.h(0,"targets"),A.l2(),a),a1=A.dp(a3.h(0,"targetPorts"),A.l1(),u.H),a2=A.e([],u.T)
for(t=u.j,s=J.C(t.a(a3.h(0,"obstacles")));s.k();)a2.push(A.dq(s.gm()))
s=A.e([],u.t)
for(r=J.C(t.a(a3.h(0,"occupiedRoutes")));r.k();)s.push(A.jO(r.gm()))
r=A.bK(B.w,A.x(a3.h(0,"orientation")),u.Q)
q=a3.h(0,"boundary")
A:{p=h
o=!1
n=h
m=!1
if(t.b(q)){t=J.Y(q)
if(t.gl(q)===2){l=t.h(q,0)
o=typeof l=="number"
if(o){A.a6(l)
p=t.h(q,1)
t=typeof p=="number"
n=l}else t=m}else t=m}else t=m
if(t){t=new A.dH(n,A.a6(o?p:J.jY(q,1)))
break A}t=h
break A}m=A.l0(a3.h(0,"groups"))
a=A.dp(a3.h(0,"groupBounds"),A.l2(),a)
f=A.i6(f.a(a3.h(0,"router")))
k=A.a6(a3.h(0,"clearance"))
j=A.jJ(a3.h(0,"branchFraction"))
if(j==null)j=h
i=t!=null&&m.length!==0?A.nH(new A.en(g,d,c,b,a0,a,a1,a2,r,s,t,m),t,f):new A.dy(k,j).cf(a2,s,r,c,b,f,a1,a0)
g=u.i
return A.ao(["stem",A.j3(i.a),"bus",A.j3(i.b),"branches",A.dr(i.c,A.l3(),g),"paths",A.dr(i.d,A.l3(),g),"avoidedObstacles",i.e],e,u.X)},
nj(a){u.H.a(a)
return A.e([a.a,a.b],u.n)},
ei(a){var t,s,r,q=J.aX(u.j.a(a),u.o),p=q.a,o=J.Y(p),n=o.gl(p)===2
if(n){t=q.$ti.y[1]
s=t.a(o.h(p,0))
r=t.a(o.h(p,1))
r=r}else{s=null
r=null}if(!n)throw A.f(A.aL("Pattern matching error"))
if(!(isFinite(s)&&isFinite(r)))throw A.f(B.a6)
return new A.b(s,r)},
j3(a){var t,s,r,q
u.i.a(a)
t=A.e([],u.gy)
for(s=J.C(a),r=u.n;s.k();){q=s.gm()
t.push(A.e([q.a,q.b],r))}return t},
jO(a){var t,s=A.e([],u.g)
for(t=J.C(u.j.a(a));t.k();)s.push(A.ei(t.gm()))
return s},
nk(a){u.z.a(a)
return A.e([a.a,a.b,a.c,a.d],u.n)},
dq(a){var t,s,r,q=null,p=J.aX(u.j.a(a),u.o),o=p.a,n=J.Y(o),m=n.gl(o)===4,l=q,k=q,j=q
if(m){t=p.$ti.y[1]
s=t.a(n.h(o,0))
l=t.a(n.h(o,1))
k=t.a(n.h(o,2))
j=t.a(n.h(o,3))
j=j}else s=q
if(!m)throw A.f(A.aL("Pattern matching error"))
r=new A.m(s,l,k,j)
if(!r.gdj(0)||k-s<0||j-l<0)throw A.f(B.a7)
return r},
dr(a,b,c){var t,s,r=A.l(u.N,u.X)
for(t=a.gK(),t=t.gp(t);t.k();){s=t.gm()
r.j(0,s.a,b.$1(s.b))}return r},
dp(a,b,c){var t,s,r,q,p=A.l(u.N,c)
for(t=u.f.a(a).gK(),t=t.gp(t);t.k();){s=t.gm()
r=s.a
q=s.b
p.j(0,A.x(r),b.$1(q))}return p},
l0(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.e([],u.aO)
for(t=u.j,s=J.aX(t.a(a),t),r=s.$ti,s=new A.J(s,s.gl(0),r.i("J<t.E>")),q=u.N,p=u.am,r=r.i("t.E");s.k();){o=s.d
if(o==null)o=r.a(o)
n=J.Y(o)
m=n.gl(o)===3
l=null
k=null
if(m){j=n.h(o,0)
A.x(j)
i=n.h(o,1)
A.iB(i)
h=n.h(o,2)
t.a(h)
k=h
l=i
g=j}else g=null
if(!m)throw A.f(A.aL("Pattern matching error"))
o=J.aX(k,q)
n=A.jz(q)
n.u(0,o)
f.push(new A.aj(g,l,new A.bW(n,p)))}return f},
nm(a){var t,s
if(!J.aa(a.h(0,"version"),2))throw A.f(A.dG("Unsupported version "+A.L(a.h(0,"version"))))
t=a.h(0,"operation")
A:{if("layout"===t){s=A.lY(a)
break A}if("routing"===t){s=A.m6(a)
break A}if("branch"===t){s=A.lF(a)
break A}s=A.av(A.dG("Unknown operation "+A.L(t)))}return s}},B={}
var w=[A,J,B]
var $={}
A.jw.prototype={}
J.dN.prototype={
E(a,b){return a===b},
gC(a){return A.e1(a)},
q(a){return"Instance of '"+A.e2(a)+"'"},
gM(a){return A.aV(A.jK(this))}}
J.dQ.prototype={
q(a){return String(a)},
gC(a){return a?519018:218159},
gM(a){return A.aV(u.y)},
$iM:1,
$ir:1}
J.cD.prototype={
E(a,b){return null==b},
q(a){return"null"},
gC(a){return 0},
$iM:1}
J.cF.prototype={$iZ:1}
J.br.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.e0.prototype={}
J.bx.prototype={}
J.b8.prototype={
q(a){var t=a[$.lg()]
if(t==null)t=a[$.jW()]
if(t==null)return this.cm(a)
return"JavaScript function for "+J.aY(t)},
$ib5:1}
J.cb.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.cc.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.B.prototype={
aK(a,b){return new A.aZ(a,A.u(a).i("@<1>").F(b).i("aZ<1,2>"))},
n(a,b){A.u(a).c.a(b)
a.$flags&1&&A.I(a,29)
a.push(b)},
u(a,b){var t
A.u(a).i("i<1>").a(b)
a.$flags&1&&A.I(a,"addAll",2)
if(Array.isArray(b)){this.cq(a,b)
return}for(t=J.C(b);t.k();)a.push(t.gm())},
cq(a,b){var t,s
u.gn.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.f(A.T(a))
for(s=0;s<t;++s)a.push(b[s])},
d3(a){a.$flags&1&&A.I(a,"clear","clear")
a.length=0},
O(a,b){var t,s
A.u(a).i("~(1)").a(b)
t=a.length
for(s=0;s<t;++s){b.$1(a[s])
if(a.length!==t)throw A.f(A.T(a))}},
ab(a,b,c){var t=A.u(a)
return new A.a0(a,t.F(c).i("1(2)").a(b),t.i("@<1>").F(c).i("a0<1,2>"))},
be(a,b){var t,s=A.ak(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.j(s,t,A.L(a[t]))
return s.join(b)},
a0(a,b){return A.bh(a,b,null,A.u(a).c)},
R(a,b){var t,s,r
A.u(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.f(A.V())
if(0>=t)return A.a(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.f(A.T(a))}return s},
a3(a,b,c,d){var t,s,r
d.a(b)
A.u(a).F(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.f(A.T(a))}return s},
I(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
a1(a,b,c){if(b<0||b>a.length)throw A.f(A.au(b,0,a.length,"start",null))
if(c<b||c>a.length)throw A.f(A.au(c,b,a.length,"end",null))
if(b===c)return A.e([],A.u(a))
return A.e(a.slice(b,c),A.u(a))},
aC(a,b,c){A.bu(b,c,a.length)
return A.bh(a,b,c,A.u(a).c)},
gA(a){if(a.length>0)return a[0]
throw A.f(A.V())},
gv(a){var t=a.length
if(t>0)return a[t-1]
throw A.f(A.V())},
a_(a,b,c,d,e){var t,s,r,q,p
A.u(a).i("i<1>").a(d)
a.$flags&2&&A.I(a,5)
A.bu(b,c,a.length)
t=c-b
if(t===0)return
A.al(e,"skipCount")
if(u.j.b(d)){s=d
r=e}else{s=J.dv(d,e).ao(0,!1)
r=0}q=J.Y(s)
if(r+t>q.gl(s))throw A.f(A.kb())
if(r<b)for(p=t-1;p>=0;--p)a[b+p]=q.h(s,r+p)
else for(p=0;p<t;++p)a[b+p]=q.h(s,r+p)},
aN(a,b,c,d){var t
A.u(a).i("1?").a(d)
a.$flags&2&&A.I(a,"fillRange")
A.bu(b,c,a.length)
for(t=b;t<c;++t)a[t]=d},
P(a,b){var t,s
A.u(a).i("r(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.f(A.T(a))}return!1},
W(a,b){var t,s
A.u(a).i("r(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.f(A.T(a))}return!0},
gcd(a){return new A.S(a,A.u(a).i("S<1>"))},
N(a,b){var t,s,r,q,p,o=A.u(a)
o.i("c(1,1)?").a(b)
a.$flags&2&&A.I(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.mR()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.Z()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.nd(b,2))
if(q>0)this.cN(a,q)},
a4(a){return this.N(a,null)},
cN(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
de(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.a(a,t)
if(J.aa(a[t],b))return t}return-1},
D(a,b){var t
for(t=0;t<a.length;++t)if(J.aa(a[t],b))return!0
return!1},
gt(a){return a.length===0},
gJ(a){return a.length!==0},
q(a){return A.fF(a,"[","]")},
gp(a){return new J.bE(a,a.length,A.u(a).i("bE<1>"))},
gC(a){return A.e1(a)},
gl(a){return a.length},
sl(a,b){a.$flags&1&&A.I(a,"set length","change the length of")
if(b<0)throw A.f(A.au(b,0,null,"newLength",null))
if(b>a.length)A.u(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.f(A.j1(a,b))
return a[b]},
j(a,b,c){A.u(a).c.a(c)
a.$flags&2&&A.I(a)
if(!(b>=0&&b<a.length))throw A.f(A.j1(a,b))
a[b]=c},
$iad:1,
$iq:1,
$ii:1,
$ij:1}
J.dO.prototype={
dw(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.e2(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.fG.prototype={}
J.bE.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.o(r)
throw A.f(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iK:1}
J.bM.prototype={
L(a,b){var t
A.a6(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gbd(b)
if(this.gbd(a)===t)return 0
if(this.gbd(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gbd(a){return a===0?1/a<0:a<0},
gbm(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
cg(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.f(A.aE(""+a+".toInt()"))},
d2(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.f(A.aE(""+a+".ceil()"))},
aO(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.f(A.aE(""+a+".floor()"))},
b7(a,b,c){if(this.L(b,c)>0)throw A.f(A.kY(b))
if(this.L(a,b)<0)return b
if(this.L(a,c)>0)return c
return a},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gC(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
T(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
ap(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bX(a,b)},
U(a,b){return(a|0)===a?a/b|0:this.bX(a,b)},
bX(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.f(A.aE("Result of truncating division is "+A.L(t)+": "+A.L(a)+" ~/ "+b))},
b5(a,b){var t
if(a>0)t=this.cV(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cV(a,b){return b>31?0:a>>>b},
gM(a){return A.aV(u.o)},
$ib0:1,
$ih:1,
$iab:1}
J.ca.prototype={
gbm(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
gM(a){return A.aV(u.S)},
$iM:1,
$ic:1}
J.cE.prototype={
gM(a){return A.aV(u.V)},
$iM:1}
J.bN.prototype={
aF(a,b,c){return a.substring(b,A.bu(b,c,a.length))},
L(a,b){var t
A.x(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
q(a){return a},
gC(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gM(a){return A.aV(u.N)},
gl(a){return a.length},
$iad:1,
$iM:1,
$ib0:1,
$id:1}
A.by.prototype={
gp(a){return new A.cu(J.C(this.ga5()),A.k(this).i("cu<1,2>"))},
gl(a){return J.ac(this.ga5())},
gt(a){return J.c6(this.ga5())},
gJ(a){return J.js(this.ga5())},
a0(a,b){var t=A.k(this)
return A.ct(J.dv(this.ga5(),b),t.c,t.y[1])},
I(a,b){return A.k(this).y[1].a(J.du(this.ga5(),b))},
gA(a){return A.k(this).y[1].a(J.el(this.ga5()))},
gv(a){return A.k(this).y[1].a(J.jZ(this.ga5()))},
D(a,b){return J.lv(this.ga5(),b)},
q(a){return J.aY(this.ga5())}}
A.cu.prototype={
k(){return this.a.k()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$iK:1}
A.bG.prototype={
ga5(){return this.a}}
A.d3.prototype={$iq:1}
A.d_.prototype={
h(a,b){return this.$ti.y[1].a(J.jY(this.a,b))},
j(a,b,c){var t=this.$ti
J.lt(this.a,b,t.c.a(t.y[1].a(c)))},
sl(a,b){J.lA(this.a,b)},
n(a,b){var t=this.$ti
J.bC(this.a,t.c.a(t.y[1].a(b)))},
N(a,b){var t
this.$ti.i("c(2,2)?").a(b)
t=b==null?null:new A.ig(this,b)
J.lC(this.a,t)},
aC(a,b,c){var t=this.$ti
return A.ct(J.lz(this.a,b,c),t.c,t.y[1])},
a_(a,b,c,d,e){var t=this.$ti
J.lB(this.a,b,c,A.ct(t.i("i<2>").a(d),t.y[1],t.c),e)},
aE(a,b,c,d){return this.a_(0,b,c,d,0)},
$iq:1,
$ij:1}
A.ig.prototype={
$2(a,b){var t=this.a.$ti,s=t.c
s.a(a)
s.a(b)
t=t.y[1]
return this.b.$2(t.a(a),t.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.aZ.prototype={
aK(a,b){return new A.aZ(this.a,this.$ti.i("@<1>").F(b).i("aZ<1,2>"))},
ga5(){return this.a}}
A.bH.prototype={
V(a,b,c){return new A.bH(this.a,this.$ti.i("@<1,2>").F(b).F(c).i("bH<1,2,3,4>"))},
B(a){return this.a.B(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
j(a,b,c){var t=this.$ti
t.y[2].a(b)
t.y[3].a(c)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
ag(a,b){return this.$ti.i("4?").a(this.a.ag(0,b))},
O(a,b){this.a.O(0,new A.eR(this,this.$ti.i("~(3,4)").a(b)))},
gH(){var t=this.$ti
return A.ct(this.a.gH(),t.c,t.y[2])},
gS(){var t=this.$ti
return A.ct(this.a.gS(),t.y[1],t.y[3])},
gl(a){var t=this.a
return t.gl(t)},
gt(a){var t=this.a
return t.gt(t)},
gJ(a){var t=this.a
return t.gJ(t)},
gK(){return this.a.gK().ab(0,new A.eQ(this),this.$ti.i("D<3,4>"))}}
A.eR.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.eQ.prototype={
$1(a){var t=this.a.$ti
t.i("D<1,2>").a(a)
return new A.D(t.y[2].a(a.a),t.y[3].a(a.b),t.i("D<3,4>"))},
$S(){return this.a.$ti.i("D<3,4>(D<1,2>)")}}
A.bO.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.i7.prototype={}
A.q.prototype={}
A.w.prototype={
gp(a){var t=this
return new A.J(t,t.gl(t),A.k(t).i("J<w.E>"))},
gt(a){return this.gl(this)===0},
gA(a){if(this.gl(this)===0)throw A.f(A.V())
return this.I(0,0)},
gv(a){var t=this
if(t.gl(t)===0)throw A.f(A.V())
return t.I(0,t.gl(t)-1)},
D(a,b){var t,s=this,r=s.gl(s)
for(t=0;t<r;++t){if(J.aa(s.I(0,t),b))return!0
if(r!==s.gl(s))throw A.f(A.T(s))}return!1},
ab(a,b,c){var t=A.k(this)
return new A.a0(this,t.F(c).i("1(w.E)").a(b),t.i("@<w.E>").F(c).i("a0<1,2>"))},
R(a,b){var t,s,r,q=this
A.k(q).i("w.E(w.E,w.E)").a(b)
t=q.gl(q)
if(t===0)throw A.f(A.V())
s=q.I(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.I(0,r))
if(t!==q.gl(q))throw A.f(A.T(q))}return s},
a0(a,b){return A.bh(this,b,null,A.k(this).i("w.E"))}}
A.a4.prototype={
aa(a,b,c,d){var t,s=this.b
A.al(s,"start")
t=this.c
if(t!=null){A.al(t,"end")
if(s>t)throw A.f(A.au(s,0,t,"start",null))}},
gcw(){var t=J.ac(this.a),s=this.c
if(s==null||s>t)return t
return s},
gcY(){var t=J.ac(this.a),s=this.b
if(s>t)return t
return s},
gl(a){var t,s=J.ac(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
I(a,b){var t=this,s=t.gcY()+b
if(b<0||s>=t.gcw())throw A.f(A.dK(b,t.gl(0),t,null,"index"))
return J.du(t.a,s)},
a0(a,b){var t,s,r=this
A.al(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.bJ(r.$ti.i("bJ<1>"))
return A.bh(r.a,t,s,r.$ti.c)},
dv(a,b){var t,s,r,q=this
A.al(b,"count")
t=q.c
s=q.b
r=s+b
if(t==null)return A.bh(q.a,s,r,q.$ti.c)
else{if(t<r)return q
return A.bh(q.a,s,r,q.$ti.c)}},
ao(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.Y(o),m=n.gl(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.jv(0,o):J.kc(0,o)}s=A.ak(t,n.I(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.j(s,r,n.I(o,p+r))
if(n.gl(o)<m)throw A.f(A.T(q))}return s},
aA(a){return this.ao(0,!0)}}
A.J.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.Y(r),p=q.gl(r)
if(s.b!==p)throw A.f(A.T(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.I(r,t);++s.c
return!0},
$iK:1}
A.ap.prototype={
gp(a){return new A.cJ(J.C(this.a),this.b,A.k(this).i("cJ<1,2>"))},
gl(a){return J.ac(this.a)},
gt(a){return J.c6(this.a)},
gA(a){return this.b.$1(J.el(this.a))},
gv(a){return this.b.$1(J.jZ(this.a))},
I(a,b){return this.b.$1(J.du(this.a,b))}}
A.b2.prototype={$iq:1}
A.cJ.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iK:1}
A.a0.prototype={
gl(a){return J.ac(this.a)},
I(a,b){return this.b.$1(J.du(this.a,b))}}
A.R.prototype={
gp(a){return new A.a9(J.C(this.a),this.b,this.$ti.i("a9<1>"))}}
A.a9.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iK:1}
A.bg.prototype={
a0(a,b){A.cr(b,"count",u.S)
A.al(b,"count")
return new A.bg(this.a,this.b+b,A.k(this).i("bg<1>"))},
gp(a){var t=this.a
return new A.cV(t.gp(t),this.b,A.k(this).i("cV<1>"))}}
A.c9.prototype={
gl(a){var t=this.a,s=t.gl(t)-this.b
if(s>=0)return s
return 0},
a0(a,b){A.cr(b,"count",u.S)
A.al(b,"count")
return new A.c9(this.a,this.b+b,this.$ti)},
$iq:1}
A.cV.prototype={
k(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.k()
this.b=0
return t.k()},
gm(){return this.a.gm()},
$iK:1}
A.bJ.prototype={
gp(a){return B.Z},
gt(a){return!0},
gl(a){return 0},
gA(a){throw A.f(A.V())},
gv(a){throw A.f(A.V())},
I(a,b){throw A.f(A.au(b,0,0,"index",null))},
D(a,b){return!1},
a0(a,b){A.al(b,"count")
return this}}
A.cA.prototype={
k(){return!1},
gm(){throw A.f(A.V())},
$iK:1}
A.bL.prototype={
gl(a){return J.ac(this.a)},
gt(a){return J.c6(this.a)},
gJ(a){return J.js(this.a)},
gA(a){return new A.G(this.b,J.el(this.a))},
I(a,b){return new A.G(b+this.b,J.du(this.a,b))},
D(a,b){return!1},
a0(a,b){A.cr(b,"count",u.S)
A.al(b,"count")
return new A.bL(J.dv(this.a,b),b+this.b,A.k(this).i("bL<1>"))},
gp(a){return new A.ax(J.C(this.a),this.b,A.k(this).i("ax<1>"))}}
A.c8.prototype={
gv(a){var t,s=this.a,r=J.Y(s),q=r.gl(s)
if(q<=0)throw A.f(A.V())
t=r.gv(s)
if(q!==r.gl(s))throw A.f(A.T(this))
return new A.G(q-1+this.b,t)},
D(a,b){return!1},
a0(a,b){A.cr(b,"count",u.S)
A.al(b,"count")
return new A.c8(J.dv(this.a,b),this.b+b,this.$ti)},
$iq:1}
A.ax.prototype={
k(){if(++this.c>=0&&this.a.k())return!0
this.c=-2
return!1},
gm(){var t=this.c
return t>=0?new A.G(this.b+t,this.a.gm()):A.av(A.V())},
$iK:1}
A.U.prototype={
sl(a,b){throw A.f(A.aE("Cannot change the length of a fixed-length list"))},
n(a,b){A.a_(a).i("U.E").a(b)
throw A.f(A.aE("Cannot add to a fixed-length list"))}}
A.S.prototype={
gl(a){return J.ac(this.a)},
I(a,b){var t=this.a,s=J.Y(t)
return s.I(t,s.gl(t)-1-b)}}
A.dl.prototype={}
A.G.prototype={$r:"+(1,2)",$s:1}
A.ci.prototype={$r:"+(1,2,3)",$s:2}
A.cw.prototype={}
A.cv.prototype={
V(a,b,c){var t=A.k(this)
return A.kj(this,t.c,t.y[1],b,c)},
gt(a){return this.gl(this)===0},
gJ(a){return this.gl(this)!==0},
q(a){return A.jA(this)},
j(a,b,c){var t=A.k(this)
t.c.a(b)
t.y[1].a(c)
A.k5()},
ag(a,b){A.k5()},
gK(){return new A.aF(this.dd(),A.k(this).i("aF<D<1,2>>"))},
dd(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gK(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gH(),p=p.gp(p),o=A.k(t),n=o.y[1],o=o.i("D<1,2>")
case 2:if(!p.k()){s=3
break}m=p.gm()
l=t.h(0,m)
s=4
return a.b=new A.D(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$ip:1}
A.aw.prototype={
gl(a){return this.b.length},
gbE(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
B(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.B(b))return null
return this.b[this.a[b]]},
O(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbE()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gH(){return new A.bY(this.gbE(),this.$ti.i("bY<1>"))},
gS(){return new A.bY(this.b,this.$ti.i("bY<2>"))}}
A.bY.prototype={
gl(a){return this.a.length},
gt(a){return 0===this.a.length},
gJ(a){return 0!==this.a.length},
gp(a){var t=this.a
return new A.bZ(t,t.length,this.$ti.i("bZ<1>"))}}
A.bZ.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iK:1}
A.cx.prototype={
n(a,b){A.k(this).c.a(b)
A.lL()}}
A.cy.prototype={
gl(a){return this.b},
gt(a){return this.b===0},
gJ(a){return this.b!==0},
gp(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bZ(t,t.length,s.$ti.i("bZ<1>"))},
D(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.dL.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.aQ&&this.a.E(0,b.a)&&A.jP(this)===A.jP(b)},
gC(a){return A.aD(this.a,A.jP(this),B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
q(a){var t=B.a.be([A.aV(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+t+">")}}
A.aQ.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.nz(A.iX(this.a),this.$ti)}}
A.cT.prototype={}
A.id.prototype={
a8(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.cP.prototype={
q(a){return"Null check operator used on a null value"}}
A.dR.prototype={
q(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.e8.prototype={
q(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.h8.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.am.prototype={
q(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.lf(s==null?"unknown":s)+"'"},
$ib5:1,
gdC(){return this},
$C:"$1",
$R:1,
$D:null}
A.dz.prototype={$C:"$0",$R:0}
A.dA.prototype={$C:"$2",$R:2}
A.e6.prototype={}
A.e5.prototype={
q(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.lf(t)+"'"}}
A.c7.prototype={
E(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.c7))return!1
return this.$_target===b.$_target&&this.a===b.a},
gC(a){return(A.lb(this.a)^A.e1(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.e2(this.a)+"'")}}
A.e3.prototype={
q(a){return"RuntimeError: "+this.a}}
A.b9.prototype={
gl(a){return this.a},
gt(a){return this.a===0},
gJ(a){return this.a!==0},
gH(){return new A.O(this,A.k(this).i("O<1>"))},
gS(){return new A.E(this,A.k(this).i("E<2>"))},
gK(){return new A.z(this,A.k(this).i("z<1,2>"))},
B(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.df(a)},
df(a){var t=this.d
if(t==null)return!1
return this.aP(this.bC(t,a),a)>=0},
u(a,b){A.k(this).i("p<1,2>").a(b).O(0,new A.fH(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.dg(b)},
dg(a){var t,s,r=this.d
if(r==null)return null
t=this.bC(r,a)
s=this.aP(t,a)
if(s<0)return null
return t[s].b},
j(a,b,c){var t,s,r=this,q=A.k(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.br(t==null?r.b=r.b2():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.br(s==null?r.c=r.b2():s,b,c)}else r.di(b,c)},
di(a,b){var t,s,r,q,p=this,o=A.k(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.b2()
s=p.bb(a)
r=t[s]
if(r==null)t[s]=[p.b3(a,b)]
else{q=p.aP(r,a)
if(q>=0)r[q].b=b
else r.push(p.b3(a,b))}},
af(a,b){var t,s,r=this,q=A.k(r)
q.c.a(a)
q.i("2()").a(b)
if(r.B(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
ag(a,b){var t=this
if(typeof b=="string")return t.bp(t.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return t.bp(t.c,b)
else return t.dh(b)},
dh(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.bb(a)
s=o[t]
r=p.aP(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.bZ(q)
if(s.length===0)delete o[t]
return q.b},
O(a,b){var t,s,r=this
A.k(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.f(A.T(r))
t=t.c}},
br(a,b,c){var t,s=A.k(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.b3(b,c)
else t.b=c},
bp(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.bZ(t)
delete a[b]
return t.b},
bI(){this.r=this.r+1&1073741823},
b3(a,b){var t=this,s=A.k(t),r=new A.h3(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.bI()
return r},
bZ(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.bI()},
bb(a){return J.A(a)&1073741823},
bC(a,b){return a[this.bb(b)]},
aP(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.aa(a[s].a,b))return s
return-1},
q(a){return A.jA(this)},
b2(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ikg:1}
A.fH.prototype={
$2(a,b){var t=this.a,s=A.k(t)
t.j(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.k(this.a).i("~(1,2)")}}
A.h3.prototype={}
A.O.prototype={
gl(a){return this.a.a},
gt(a){return this.a.a===0},
gp(a){var t=this.a
return new A.aI(t,t.r,t.e,this.$ti.i("aI<1>"))},
D(a,b){return this.a.B(b)}}
A.aI.prototype={
gm(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.f(A.T(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iK:1}
A.E.prototype={
gl(a){return this.a.a},
gt(a){return this.a.a===0},
gp(a){var t=this.a
return new A.ae(t,t.r,t.e,this.$ti.i("ae<1>"))}}
A.ae.prototype={
gm(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.f(A.T(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iK:1}
A.z.prototype={
gl(a){return this.a.a},
gt(a){return this.a.a===0},
gp(a){var t=this.a
return new A.an(t,t.r,t.e,this.$ti.i("an<1,2>"))}}
A.an.prototype={
gm(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.f(A.T(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.D(t.a,t.b,s.$ti.i("D<1,2>"))
s.c=t.c
return!0}},
$iK:1}
A.j6.prototype={
$1(a){return this.a(a)},
$S:28}
A.j7.prototype={
$2(a,b){return this.a(a,b)},
$S:67}
A.j8.prototype={
$1(a){return this.a(A.x(a))},
$S:31}
A.bl.prototype={
q(a){return this.bY(!1)},
bY(a){var t,s,r,q,p,o=this.cA(),n=this.b0(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.km(p):m+A.L(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
cA(){var t,s=this.$s
while($.iu.length<=s)B.a.n($.iu,null)
t=$.iu[s]
if(t==null){t=this.cs()
B.a.j($.iu,s,t)}return t},
cs(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.dP(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.j(k,r,s[t])}}return A.af(k,l)}}
A.cg.prototype={
b0(){return[this.a,this.b]},
E(a,b){if(b==null)return!1
return b instanceof A.cg&&this.$s===b.$s&&J.aa(this.a,b.a)&&J.aa(this.b,b.b)},
gC(a){return A.aD(this.$s,this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.ch.prototype={
b0(){return[this.a,this.b,this.c]},
E(a,b){var t=this
if(b==null)return!1
return b instanceof A.ch&&t.$s===b.$s&&J.aa(t.a,b.a)&&J.aa(t.b,b.b)&&J.aa(t.c,b.c)},
gC(a){var t=this
return A.aD(t.$s,t.a,t.b,t.c,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.im.prototype={
bP(){var t,s=this,r=s.b
if(r===s){t=s.c.$0()
if(s.b!==s)throw A.f(new A.bO("Local '' has been assigned during initialization."))
s.b=t
r=t}return r}}
A.bQ.prototype={
gM(a){return B.aq},
c2(a,b,c){return new Float64Array(a,b,c)},
$iM:1,
$ibQ:1}
A.cN.prototype={
gd1(a){if(((a.$flags|0)&2)!==0)return new A.iy(a.buffer)
else return a.buffer},
cD(a,b,c,d){var t=A.au(b,0,c,d,null)
throw A.f(t)},
bu(a,b,c,d){if(b>>>0!==b||b>c)this.cD(a,b,c,d)}}
A.iy.prototype={
c2(a,b,c){var t=A.m3(this.a,b,c)
t.$flags=3
return t}}
A.dU.prototype={
gM(a){return B.ar},
$iM:1}
A.ag.prototype={
gl(a){return a.length},
cU(a,b,c,d,e){var t,s,r=a.length
this.bu(a,b,r,"start")
this.bu(a,c,r,"end")
if(b>c)throw A.f(A.au(b,0,c,null,null))
t=c-b
s=d.length
if(s-e<t)throw A.f(A.aL("Not enough elements"))
if(e!==0||s!==t)d=d.subarray(e,e+t)
a.set(d,b)},
$iad:1,
$iay:1}
A.bt.prototype={
h(a,b){A.bm(b,a,a.length)
return a[b]},
j(a,b,c){A.a5(c)
a.$flags&2&&A.I(a)
A.bm(b,a,a.length)
a[b]=c},
a_(a,b,c,d,e){u.bM.a(d)
a.$flags&2&&A.I(a,5)
if(u.d4.b(d)){this.cU(a,b,c,d,e)
return}this.bo(a,b,c,d,e)},
aE(a,b,c,d){return this.a_(a,b,c,d,0)},
$iq:1,
$ii:1,
$ij:1}
A.cM.prototype={
j(a,b,c){A.Q(c)
a.$flags&2&&A.I(a)
A.bm(b,a,a.length)
a[b]=c},
a_(a,b,c,d,e){u.hb.a(d)
a.$flags&2&&A.I(a,5)
this.bo(a,b,c,d,e)},
aE(a,b,c,d){return this.a_(a,b,c,d,0)},
$iq:1,
$ii:1,
$ij:1}
A.dV.prototype={
gM(a){return B.as},
a1(a,b,c){return new Float32Array(a.subarray(b,A.bA(b,c,a.length)))},
$iM:1}
A.cK.prototype={
gM(a){return B.at},
a1(a,b,c){return new Float64Array(a.subarray(b,A.bA(b,c,a.length)))},
$iM:1,
$ib3:1}
A.dW.prototype={
gM(a){return B.au},
h(a,b){A.bm(b,a,a.length)
return a[b]},
a1(a,b,c){return new Int16Array(a.subarray(b,A.bA(b,c,a.length)))},
$iM:1}
A.cL.prototype={
gM(a){return B.av},
h(a,b){A.bm(b,a,a.length)
return a[b]},
a1(a,b,c){return new Int32Array(a.subarray(b,A.bA(b,c,a.length)))},
$iM:1,
$idM:1}
A.dX.prototype={
gM(a){return B.aw},
h(a,b){A.bm(b,a,a.length)
return a[b]},
a1(a,b,c){return new Int8Array(a.subarray(b,A.bA(b,c,a.length)))},
$iM:1}
A.dY.prototype={
gM(a){return B.ay},
h(a,b){A.bm(b,a,a.length)
return a[b]},
a1(a,b,c){return new Uint16Array(a.subarray(b,A.bA(b,c,a.length)))},
$iM:1}
A.dZ.prototype={
gM(a){return B.az},
h(a,b){A.bm(b,a,a.length)
return a[b]},
a1(a,b,c){return new Uint32Array(a.subarray(b,A.bA(b,c,a.length)))},
$iM:1}
A.cO.prototype={
gM(a){return B.aA},
gl(a){return a.length},
h(a,b){A.bm(b,a,a.length)
return a[b]},
a1(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.bA(b,c,a.length)))},
$iM:1}
A.e_.prototype={
gM(a){return B.aB},
gl(a){return a.length},
h(a,b){A.bm(b,a,a.length)
return a[b]},
a1(a,b,c){return new Uint8Array(a.subarray(b,A.bA(b,c,a.length)))},
$iM:1,
$ijC:1}
A.da.prototype={}
A.db.prototype={}
A.dc.prototype={}
A.dd.prototype={}
A.aK.prototype={
i(a){return A.di(v.typeUniverse,this,a)},
F(a){return A.kK(v.typeUniverse,this,a)}}
A.eb.prototype={}
A.iw.prototype={
q(a){return A.ar(this.a,null)}}
A.ea.prototype={
q(a){return this.a}}
A.cj.prototype={}
A.aM.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
cP(a,b){var t,s,r
a=A.Q(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
k(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.k()){p.b=t.gm()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.cP(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.kE
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.kE
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.f(A.aL("sync*"))}return!1},
dJ(a){var t,s,r=this
if(a instanceof A.aF){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.n(s,r.a)
r.a=t
return 2}else{r.d=J.C(a)
return 2}},
$iK:1}
A.aF.prototype={
gp(a){return new A.aM(this.a(),this.$ti.i("aM<1>"))}}
A.d5.prototype={
gl(a){return this.a},
gt(a){return this.a===0},
gJ(a){return this.a!==0},
gH(){return new A.bX(this,A.k(this).i("bX<1>"))},
gS(){var t=A.k(this)
return A.aT(new A.bX(this,t.i("bX<1>")),new A.il(this),t.c,t.y[1])},
B(a){var t,s
if(typeof a=="string"&&a!=="__proto__"){t=this.b
return t==null?!1:t[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){s=this.c
return s==null?!1:s[a]!=null}else return this.cv(a)},
cv(a){var t=this.d
if(t==null)return!1
return this.ad(this.bx(t,a),a)>=0},
h(a,b){var t,s,r
if(typeof b=="string"&&b!=="__proto__"){t=this.b
s=t==null?null:A.jD(t,b)
return s}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
s=r==null?null:A.jD(r,b)
return s}else return this.cC(b)},
cC(a){var t,s,r=this.d
if(r==null)return null
t=this.bx(r,a)
s=this.ad(t,a)
return s<0?null:t[s+1]},
j(a,b,c){var t,s,r=this,q=A.k(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
r.bw(t==null?r.b=A.jE():t,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
r.bw(s==null?r.c=A.jE():s,b,c)}else r.cT(b,c)},
cT(a,b){var t,s,r,q,p=this,o=A.k(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=A.jE()
s=p.ak(a)
r=t[s]
if(r==null){A.jF(t,s,[a,b]);++p.a
p.e=null}else{q=p.ad(r,a)
if(q>=0)r[q+1]=b
else{r.push(a,b);++p.a
p.e=null}}},
af(a,b){var t,s,r=this,q=A.k(r)
q.c.a(a)
q.i("2()").a(b)
if(r.B(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
ag(a,b){var t=this
if(typeof b=="string"&&b!=="__proto__")return t.bR(t.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return t.bR(t.c,b)
else return t.cL(b)},
cL(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.ak(a)
s=o[t]
r=p.ad(s,a)
if(r<0)return null;--p.a
p.e=null
q=s.splice(r,2)[1]
if(0===s.length)delete o[t]
return q},
O(a,b){var t,s,r,q,p,o,n=this,m=A.k(n)
m.i("~(1,2)").a(b)
t=n.by()
for(s=t.length,r=m.c,m=m.y[1],q=0;q<s;++q){p=t[q]
r.a(p)
o=n.h(0,p)
b.$2(p,o==null?m.a(o):o)
if(t!==n.e)throw A.f(A.T(n))}},
by(){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.e
if(i!=null)return i
i=A.ak(j.a,null,!1,u.A)
t=j.b
s=0
if(t!=null){r=Object.getOwnPropertyNames(t)
q=r.length
for(p=0;p<q;++p){i[s]=r[p];++s}}o=j.c
if(o!=null){r=Object.getOwnPropertyNames(o)
q=r.length
for(p=0;p<q;++p){i[s]=+r[p];++s}}n=j.d
if(n!=null){r=Object.getOwnPropertyNames(n)
q=r.length
for(p=0;p<q;++p){m=n[r[p]]
l=m.length
for(k=0;k<l;k+=2){i[s]=m[k];++s}}}return j.e=i},
bw(a,b,c){var t=A.k(this)
t.c.a(b)
t.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.jF(a,b,c)},
bR(a,b){var t
if(a!=null&&a[b]!=null){t=A.k(this).y[1].a(A.jD(a,b))
delete a[b];--this.a
this.e=null
return t}else return null},
ak(a){return J.A(a)&1073741823},
bx(a,b){return a[this.ak(b)]},
ad(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;s+=2)if(J.aa(a[s],b))return s
return-1},
$ilN:1}
A.il.prototype={
$1(a){var t=this.a,s=A.k(t)
t=t.h(0,s.c.a(a))
return t==null?s.y[1].a(t):t},
$S(){return A.k(this.a).i("2(1)")}}
A.bX.prototype={
gl(a){return this.a.a},
gt(a){return this.a.a===0},
gJ(a){return this.a.a!==0},
gp(a){var t=this.a
return new A.d6(t,t.by(),this.$ti.i("d6<1>"))},
D(a,b){return this.a.B(b)}}
A.d6.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.b,r=t.c,q=t.a
if(s!==q.e)throw A.f(A.T(q))
else if(r>=s.length){t.d=null
return!1}else{t.d=s[r]
t.c=r+1
return!0}},
$iK:1}
A.aU.prototype={
gp(a){var t=this,s=new A.ai(t,t.r,A.k(t).i("ai<1>"))
s.c=t.e
return s},
gl(a){return this.a},
gt(a){return this.a===0},
gJ(a){return this.a!==0},
D(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.e.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.e.a(s[b])!=null}else return this.cu(b)},
cu(a){var t=this.d
if(t==null)return!1
return this.ad(t[this.ak(a)],a)>=0},
O(a,b){var t,s,r=this,q=A.k(r)
q.i("~(1)").a(b)
t=r.e
s=r.r
for(q=q.c;t!=null;){b.$1(q.a(t.a))
if(s!==r.r)throw A.f(A.T(r))
t=t.b}},
gA(a){var t=this.e
if(t==null)throw A.f(A.aL("No elements"))
return A.k(this).c.a(t.a)},
gv(a){var t=this.f
if(t==null)throw A.f(A.aL("No elements"))
return A.k(this).c.a(t.a)},
n(a,b){var t,s,r=this
A.k(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.bv(t==null?r.b=A.jG():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.bv(s==null?r.c=A.jG():s,b)}else return r.aG(b)},
aG(a){var t,s,r,q=this
A.k(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.jG()
s=q.ak(a)
r=t[s]
if(r==null)t[s]=[q.aU(a)]
else{if(q.ad(r,a)>=0)return!1
r.push(q.aU(a))}return!0},
bv(a,b){A.k(this).c.a(b)
if(u.e.a(a[b])!=null)return!1
a[b]=this.aU(b)
return!0},
aU(a){var t=this,s=new A.ee(A.k(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
ak(a){return J.A(a)&1073741823},
ad(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.aa(a[s].a,b))return s
return-1},
$iki:1}
A.ee.prototype={}
A.ai.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.f(A.T(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iK:1}
A.h4.prototype={
$2(a,b){this.a.j(0,this.b.a(a),this.c.a(b))},
$S:45}
A.t.prototype={
gp(a){return new A.J(a,this.gl(a),A.a_(a).i("J<t.E>"))},
I(a,b){return this.h(a,b)},
O(a,b){var t,s
A.a_(a).i("~(t.E)").a(b)
t=this.gl(a)
for(s=0;s<t;++s){b.$1(this.h(a,s))
if(t!==this.gl(a))throw A.f(A.T(a))}},
gt(a){return this.gl(a)===0},
gJ(a){return!this.gt(a)},
gA(a){if(this.gl(a)===0)throw A.f(A.V())
return this.h(a,0)},
gv(a){if(this.gl(a)===0)throw A.f(A.V())
return this.h(a,this.gl(a)-1)},
D(a,b){var t,s=this.gl(a)
for(t=0;t<s;++t){if(J.aa(this.h(a,t),b))return!0
if(s!==this.gl(a))throw A.f(A.T(a))}return!1},
P(a,b){var t,s
A.a_(a).i("r(t.E)").a(b)
t=this.gl(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gl(a))throw A.f(A.T(a))}return!1},
ab(a,b,c){var t=A.a_(a)
return new A.a0(a,t.F(c).i("1(t.E)").a(b),t.i("@<t.E>").F(c).i("a0<1,2>"))},
a3(a,b,c,d){var t,s,r
d.a(b)
A.a_(a).F(d).i("1(1,t.E)").a(c)
t=this.gl(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gl(a))throw A.f(A.T(a))}return s},
a0(a,b){return A.bh(a,b,null,A.a_(a).i("t.E"))},
ao(a,b){var t,s,r,q,p=this
if(p.gt(a)){t=J.jv(0,A.a_(a).i("t.E"))
return t}s=p.h(a,0)
r=A.ak(p.gl(a),s,!0,A.a_(a).i("t.E"))
for(q=1;q<p.gl(a);++q)B.a.j(r,q,p.h(a,q))
return r},
aA(a){return this.ao(a,!0)},
n(a,b){var t
A.a_(a).i("t.E").a(b)
t=this.gl(a)
this.sl(a,t+1)
this.j(a,t,b)},
aK(a,b){return new A.aZ(a,A.a_(a).i("@<t.E>").F(b).i("aZ<1,2>"))},
N(a,b){var t,s=A.a_(a)
s.i("c(t.E,t.E)?").a(b)
t=b==null?A.nc():b
A.e4(a,0,this.gl(a)-1,t,s.i("t.E"))},
a4(a){return this.N(a,null)},
a1(a,b,c){var t,s=this.gl(a)
A.bu(b,c,s)
t=A.v(this.aC(a,b,c),A.a_(a).i("t.E"))
return t},
aC(a,b,c){A.bu(b,c,this.gl(a))
return A.bh(a,b,c,A.a_(a).i("t.E"))},
aN(a,b,c,d){var t
A.a_(a).i("t.E?").a(d)
A.bu(b,c,this.gl(a))
for(t=b;t<c;++t)this.j(a,t,d)},
a_(a,b,c,d,e){var t,s,r,q,p
A.a_(a).i("i<t.E>").a(d)
A.bu(b,c,this.gl(a))
t=c-b
if(t===0)return
A.al(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.dv(d,e).ao(0,!1)
s=0}if(s+t>r.length)throw A.f(A.kb())
if(s<b)for(q=t-1;q>=0;--q){p=s+q
if(!(p<r.length))return A.a(r,p)
this.j(a,b+q,r[p])}else for(q=0;q<t;++q){p=s+q
if(!(p<r.length))return A.a(r,p)
this.j(a,b+q,r[p])}},
aE(a,b,c,d){return this.a_(a,b,c,d,0)},
aj(a,b,c){A.a_(a).i("i<t.E>").a(c)
this.aE(a,b,b+c.length,c)},
gcd(a){return new A.S(a,A.a_(a).i("S<t.E>"))},
q(a){return A.fF(a,"[","]")},
$iq:1,
$ii:1,
$ij:1}
A.F.prototype={
V(a,b,c){var t=A.k(this)
return A.kj(this,t.i("F.K"),t.i("F.V"),b,c)},
O(a,b){var t,s,r,q=A.k(this)
q.i("~(F.K,F.V)").a(b)
for(t=this.gH(),t=t.gp(t),q=q.i("F.V");t.k();){s=t.gm()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gK(){return this.gH().ab(0,new A.h6(this),A.k(this).i("D<F.K,F.V>"))},
aw(a,b,c,d){var t,s,r,q,p,o=A.k(this)
o.F(c).F(d).i("D<1,2>(F.K,F.V)").a(b)
t=A.l(c,d)
for(s=this.gH(),s=s.gp(s),o=o.i("F.V");s.k();){r=s.gm()
q=this.h(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.j(0,p.a,p.b)}return t},
dt(a,b){var t,s,r,q,p,o=this,n=A.k(o)
n.i("r(F.K,F.V)").a(b)
t=A.e([],n.i("B<F.K>"))
for(s=o.gH(),s=s.gp(s),n=n.i("F.V");s.k();){r=s.gm()
q=o.h(0,r)
if(b.$2(r,q==null?n.a(q):q))B.a.n(t,r)}for(n=t.length,p=0;p<t.length;t.length===n||(0,A.o)(t),++p)o.ag(0,t[p])},
B(a){return this.gH().D(0,a)},
gl(a){var t=this.gH()
return t.gl(t)},
gt(a){var t=this.gH()
return t.gt(t)},
gJ(a){var t=this.gH()
return t.gJ(t)},
gS(){return new A.d8(this,A.k(this).i("d8<F.K,F.V>"))},
q(a){return A.jA(this)},
$ip:1}
A.h6.prototype={
$1(a){var t=this.a,s=A.k(t)
s.i("F.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("F.V").a(t)
return new A.D(a,t,s.i("D<F.K,F.V>"))},
$S(){return A.k(this.a).i("D<F.K,F.V>(F.K)")}}
A.h7.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.L(a)
s.a=(s.a+=t)+": "
t=A.L(b)
s.a+=t},
$S:27}
A.d8.prototype={
gl(a){var t=this.a
return t.gl(t)},
gt(a){var t=this.a
return t.gt(t)},
gJ(a){var t=this.a
return t.gJ(t)},
gA(a){var t=this.a,s=t.gH()
s=t.h(0,s.gA(s))
return s==null?this.$ti.y[1].a(s):s},
gv(a){var t=this.a,s=t.gH()
s=t.h(0,s.gv(s))
return s==null?this.$ti.y[1].a(s):s},
gp(a){var t=this.a,s=t.gH()
return new A.d9(s.gp(s),t,this.$ti.i("d9<1,2>"))}}
A.d9.prototype={
k(){var t=this,s=t.a
if(s.k()){t.c=t.b.h(0,s.gm())
return!0}t.c=null
return!1},
gm(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iK:1}
A.dj.prototype={
j(a,b,c){var t=A.k(this)
t.c.a(b)
t.y[1].a(c)
throw A.f(A.aE("Cannot modify unmodifiable map"))}}
A.cd.prototype={
V(a,b,c){return this.a.V(0,b,c)},
h(a,b){return this.a.h(0,b)},
j(a,b,c){var t=A.k(this)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
B(a){return this.a.B(a)},
O(a,b){this.a.O(0,A.k(this).i("~(1,2)").a(b))},
gt(a){var t=this.a
return t.gt(t)},
gl(a){var t=this.a
return t.gl(t)},
gH(){return this.a.gH()},
q(a){return this.a.q(0)},
gS(){return this.a.gS()},
gK(){return this.a.gK()},
$ip:1}
A.bV.prototype={
V(a,b,c){return new A.bV(this.a.V(0,b,c),b.i("@<0>").F(c).i("bV<1,2>"))}}
A.cI.prototype={
gp(a){var t=this
return new A.d7(t,t.c,t.d,t.b,t.$ti.i("d7<1>"))},
gt(a){return this.b===this.c},
gl(a){return(this.c-this.b&this.a.length-1)>>>0},
gA(a){var t,s=this,r=s.b
if(r===s.c)throw A.f(A.V())
t=s.a
if(!(r<t.length))return A.a(t,r)
r=t[r]
return r==null?s.$ti.c.a(r):r},
gv(a){var t,s=this,r=s.b,q=s.c
if(r===q)throw A.f(A.V())
r=s.a
t=r.length
q=(q-1&t-1)>>>0
if(!(q>=0&&q<t))return A.a(r,q)
q=r[q]
return q==null?s.$ti.c.a(q):q},
I(a,b){var t,s,r,q=this
A.ka(b,q.gl(0),q)
t=q.a
s=t.length
r=(q.b+b&s-1)>>>0
if(!(r>=0&&r<s))return A.a(t,r)
r=t[r]
return r==null?q.$ti.c.a(r):r},
u(a,b){var t,s
this.$ti.i("i<1>").a(b)
for(t=J.C(b.a),s=new A.a9(t,b.b,b.$ti.i("a9<1>"));s.k();)this.aG(t.gm())},
q(a){return A.fF(this,"{","}")},
aG(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.a.j(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.ak(s*2,null,!1,o.i("1?"))
o=p.a
t=p.b
q=o.length-t
B.a.a_(r,0,q,o,t)
B.a.a_(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.d7.prototype={
gm(){var t=this.e
return t==null?this.$ti.c.a(t):t},
k(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.av(A.T(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.a(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iK:1}
A.bf.prototype={
gt(a){return this.gl(this)===0},
gJ(a){return this.gl(this)!==0},
u(a,b){var t
for(t=J.C(A.k(this).i("i<1>").a(b));t.k();)this.n(0,t.gm())},
q(a){return A.fF(this,"{","}")},
a0(a,b){return A.ks(this,b,A.k(this).c)},
gA(a){var t=this.gp(this)
if(!t.k())throw A.f(A.V())
return t.gm()},
gv(a){var t,s=this.gp(this)
if(!s.k())throw A.f(A.V())
do t=s.gm()
while(s.k())
return t},
I(a,b){var t,s
A.al(b,"index")
t=this.gp(this)
for(s=b;t.k();){if(s===0)return t.gm();--s}throw A.f(A.dK(b,b-s,this,null,"index"))},
$iq:1,
$ii:1,
$ibU:1}
A.de.prototype={}
A.eg.prototype={
n(a,b){this.$ti.c.a(b)
return A.mB()}}
A.bW.prototype={
D(a,b){return this.a.D(0,b)},
gl(a){return this.a.a},
gp(a){var t=this.a
return A.ef(t,t.r,A.k(t).c)}}
A.ck.prototype={}
A.dk.prototype={}
A.ec.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.cJ(b):t}},
gl(a){return this.b==null?this.c.a:this.al().length},
gt(a){return this.gl(0)===0},
gJ(a){return this.gl(0)>0},
gH(){if(this.b==null){var t=this.c
return new A.O(t,A.k(t).i("O<1>"))}return new A.ed(this)},
gS(){var t,s=this
if(s.b==null){t=s.c
return new A.E(t,A.k(t).i("E<2>"))}return A.aT(s.al(),new A.ip(s),u.N,u.A)},
j(a,b,c){var t,s,r=this
A.x(b)
if(r.b==null)r.c.j(0,b,c)
else if(r.B(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.c_().j(0,b,c)},
B(a){if(this.b==null)return this.c.B(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
ag(a,b){if(this.b!=null&&!this.B(b))return null
return this.c_().ag(0,b)},
O(a,b){var t,s,r,q,p=this
u.fH.a(b)
if(p.b==null)return p.c.O(0,b)
t=p.al()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.iW(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.f(A.T(p))}},
al(){var t=u.bE.a(this.c)
if(t==null)t=this.c=A.e(Object.keys(this.a),u.s)
return t},
c_(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.l(u.N,u.A)
s=o.al()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.j(0,p,o.h(0,p))}if(q===0)B.a.n(s,"")
else B.a.d3(s)
o.a=o.b=null
return o.c=t},
cJ(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.iW(this.a[a])
return this.b[a]=t}}
A.ip.prototype={
$1(a){return this.a.h(0,A.x(a))},
$S:31}
A.ed.prototype={
gl(a){return this.a.gl(0)},
I(a,b){var t=this.a
if(t.b==null)t=t.gH().I(0,b)
else{t=t.al()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gp(a){var t=this.a
if(t.b==null){t=t.gH()
t=t.gp(t)}else{t=t.al()
t=new J.bE(t,t.length,A.u(t).i("bE<1>"))}return t},
D(a,b){return this.a.B(b)}}
A.dB.prototype={}
A.dD.prototype={}
A.cG.prototype={
q(a){var t=A.dF(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.dS.prototype={
q(a){return"Cyclic error in JSON stringify"}}
A.fI.prototype={
d8(a,b){var t=A.n3(a,this.gd9().a)
return t},
da(a,b){var t=A.mh(a,this.gdc().b,null)
return t},
gdc(){return B.ac},
gd9(){return B.ab}}
A.fK.prototype={}
A.fJ.prototype={}
A.ir.prototype={
ck(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.j.aF(a,s,r)
s=r+1
p=A.ah(92)
t.a+=p
p=A.ah(117)
t.a+=p
p=A.ah(100)
t.a+=p
p=q>>>8&15
p=A.ah(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.ah(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ah(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.j.aF(a,s,r)
s=r+1
p=A.ah(92)
t.a+=p
switch(q){case 8:p=A.ah(98)
t.a+=p
break
case 9:p=A.ah(116)
t.a+=p
break
case 10:p=A.ah(110)
t.a+=p
break
case 12:p=A.ah(102)
t.a+=p
break
case 13:p=A.ah(114)
t.a+=p
break
default:p=A.ah(117)
t.a+=p
p=A.ah(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.ah(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ah(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.j.aF(a,s,r)
s=r+1
p=A.ah(92)
t.a+=p
p=A.ah(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.j.aF(a,s,n)},
aT(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.f(new A.dS(a,null))}B.a.n(t,a)},
aS(a){var t,s,r,q,p=this
if(p.cj(a))return
p.aT(a)
try{t=p.b.$1(a)
if(!p.cj(t)){r=A.kd(a,null,p.gbN())
throw A.f(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.jV(q)
r=A.kd(a,s,p.gbN())
throw A.f(r)}},
cj(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.e.q(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.ck(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.aT(a)
r.dA(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aT(a)
s=r.dB(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
dA(a){var t,s,r=this.c
r.a+="["
t=J.N(a)
if(t.gJ(a)){this.aS(t.h(a,0))
for(s=1;s<t.gl(a);++s){r.a+=","
this.aS(t.h(a,s))}}r.a+="]"},
dB(a){var t,s,r,q,p,o,n=this,m={}
if(a.gt(a)){n.c.a+="{}"
return!0}t=a.gl(a)*2
s=A.ak(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.O(0,new A.is(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.ck(A.x(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.aS(s[o])}q.a+="}"
return!0}}
A.is.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.j(t,s.a++,a)
B.a.j(t,s.a++,b)},
$S:27}
A.iq.prototype={
gbN(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.e9.prototype={
q(a){return this.ar()},
$icB:1}
A.X.prototype={}
A.dw.prototype={
q(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.dF(t)
return"Assertion failed"}}
A.cY.prototype={}
A.aO.prototype={
gaY(){return"Invalid argument"+(!this.a?"(s)":"")},
gaX(){return""},
q(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.L(q),o=t.gaY()+r+p
if(!t.a)return o
return o+t.gaX()+": "+A.dF(t.gbc())},
gbc(){return this.b}}
A.cR.prototype={
gbc(){return A.jJ(this.b)},
gaY(){return"RangeError"},
gaX(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.L(r):""
else if(r==null)t=": Not greater than or equal to "+A.L(s)
else if(r>s)t=": Not in inclusive range "+A.L(s)+".."+A.L(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.L(s)
return t}}
A.dJ.prototype={
gbc(){return A.Q(this.b)},
gaY(){return"RangeError"},
gaX(){if(A.Q(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gl(a){return this.f}}
A.cZ.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.e7.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.ce.prototype={
q(a){return"Bad state: "+this.a}}
A.dC.prototype={
q(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.dF(t)+"."}}
A.cW.prototype={
q(a){return"Stack Overflow"},
$iX:1}
A.ik.prototype={
q(a){return"Exception: "+this.a}}
A.cC.prototype={
q(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.i.prototype={
aK(a,b){return A.ct(this,A.k(this).i("i.E"),b)},
ab(a,b,c){var t=A.k(this)
return A.aT(this,t.F(c).i("1(i.E)").a(b),t.i("i.E"),c)},
dz(a,b){var t=A.k(this)
return new A.R(this,t.i("r(i.E)").a(b),t.i("R<i.E>"))},
D(a,b){var t
for(t=this.gp(this);t.k();)if(J.aa(t.gm(),b))return!0
return!1},
R(a,b){var t,s
A.k(this).i("i.E(i.E,i.E)").a(b)
t=this.gp(this)
if(!t.k())throw A.f(A.V())
s=t.gm()
while(t.k())s=b.$2(s,t.gm())
return s},
a3(a,b,c,d){var t,s
d.a(b)
A.k(this).F(d).i("1(1,i.E)").a(c)
for(t=this.gp(this),s=b;t.k();)s=c.$2(s,t.gm())
return s},
W(a,b){var t
A.k(this).i("r(i.E)").a(b)
for(t=this.gp(this);t.k();)if(!b.$1(t.gm()))return!1
return!0},
be(a,b){var t,s,r=this.gp(this)
if(!r.k())return""
t=J.aY(r.gm())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.aY(r.gm())
while(r.k())}else{s=t
do s=s+b+J.aY(r.gm())
while(r.k())}return s.charCodeAt(0)==0?s:s},
P(a,b){var t
A.k(this).i("r(i.E)").a(b)
for(t=this.gp(this);t.k();)if(b.$1(t.gm()))return!0
return!1},
ao(a,b){var t=A.k(this).i("i.E")
if(b)t=A.v(this,t)
else{t=A.v(this,t)
t.$flags=1
t=t}return t},
gl(a){var t,s=this.gp(this)
for(t=0;s.k();)++t
return t},
gt(a){return!this.gp(this).k()},
gJ(a){return!this.gt(this)},
a0(a,b){return A.ks(this,b,A.k(this).i("i.E"))},
gA(a){var t=this.gp(this)
if(!t.k())throw A.f(A.V())
return t.gm()},
gv(a){var t,s=this.gp(this)
if(!s.k())throw A.f(A.V())
do t=s.gm()
while(s.k())
return t},
I(a,b){var t,s
A.al(b,"index")
t=this.gp(this)
for(s=b;t.k();){if(s===0)return t.gm();--s}throw A.f(A.dK(b,b-s,this,null,"index"))},
q(a){return A.lS(this,"(",")")}}
A.d4.prototype={
I(a,b){A.ka(b,this.a,this)
return this.b.$1(b)},
gl(a){return this.a}}
A.D.prototype={
q(a){return"MapEntry("+A.L(this.a)+": "+A.L(this.b)+")"}}
A.bR.prototype={
gC(a){return A.n.prototype.gC.call(this,0)},
q(a){return"null"}}
A.n.prototype={$in:1,
E(a,b){return this===b},
gC(a){return A.e1(this)},
q(a){return"Instance of '"+A.e2(this)+"'"},
gM(a){return A.as(this)},
toString(){return this.q(this)}}
A.cf.prototype={
gl(a){return this.a.length},
q(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ima:1}
A.b.prototype={
ga9(){var t=this.a,s=this.b
return t*t+s*s},
Y(a,b){return new A.b(this.a+b.a,this.b+b.b)},
G(a,b){return new A.b(this.a-b.a,this.b-b.b)},
ai(a,b){return new A.b(this.a*b,this.b*b)},
aB(a,b){return new A.b(this.a/b,this.b/b)},
E(a,b){if(b==null)return!1
return b instanceof A.b&&this.a===b.a&&this.b===b.b},
gC(a){return A.aD(this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.aq.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.aq&&this.a===b.a&&this.b===b.b},
gC(a){return A.aD(this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.m.prototype={
gci(){return new A.b((this.a+this.c)/2,this.b)},
gd0(){return new A.b((this.a+this.c)/2,this.d)},
gc4(){return new A.b(this.a,(this.b+this.d)/2)},
gc5(){return new A.b(this.c,(this.b+this.d)/2)},
ga2(){var t=this
return new A.b((t.a+t.c)/2,(t.b+t.d)/2)},
gt(a){var t=this
return t.c-t.a<=0||t.d-t.b<=0},
gdj(a){var t=this
return isFinite(t.a)&&isFinite(t.b)&&isFinite(t.c)&&isFinite(t.d)},
ae(a){var t=this
return new A.m(t.a-a,t.b-a,t.c+a,t.d+a)},
aM(a){var t=this
return new A.m(Math.min(t.a,a.a),Math.min(t.b,a.b),Math.max(t.c,a.c),Math.max(t.d,a.d))},
an(a){var t=this
u.z.a(a)
return t.a<a.c&&t.c>a.a&&t.b<a.d&&t.d>a.b},
E(a,b){var t=this
if(b==null)return!1
return b instanceof A.m&&t.a===b.a&&t.b===b.b&&t.c===b.c&&t.d===b.d},
gC(a){var t=this
return A.aD(t.a,t.b,t.c,t.d,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.jf.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.jg.prototype={
$4(a,b,c,d){var t,s,r,q,p
if(b===0)return a>c&&a<d
t=(c-a)/b
s=(d-a)/b
r=this.a
q=Math.max(r.a,Math.min(t,s))
r.a=q
p=Math.min(r.b,Math.max(t,s))
r.b=p
return q<p},
$S:52}
A.iY.prototype={
$1(a){u.H.a(a)
return!(isFinite(a.a)&&isFinite(a.b))},
$S:1}
A.j0.prototype={
$2(a,b){return a.a*b.b-a.b*b.a},
$S:7}
A.iZ.prototype={
$1(a){return A.a5(a)>0},
$S:5}
A.j_.prototype={
$1(a){return A.a5(a)<0},
$S:5}
A.jc.prototype={
$1(a){var t=this.a,s=t.$ti
return new A.b2(t,s.i("m(1)").a(new A.jd(u.W.a(a),this.b)),s.i("b2<1,m>")).R(0,new A.je())},
$S:47}
A.jd.prototype={
$1(a){var t,s,r
A.x(a)
t=this.a.h(0,a)
t.toString
s=this.b.b.h(0,a)
r=t.a
t=t.b
return new A.m(r,t,r+s.a,t+s.b)},
$S:49}
A.je.prototype={
$2(a,b){var t=u.z
return t.a(a).aM(t.a(b))},
$S:26}
A.aP.prototype={
ar(){return"GraphOrientation."+this.b}}
A.bs.prototype={
ar(){return"LevelAlignment."+this.b}}
A.dT.prototype={
co(a,b,c,d,e,f){var t,s,r,q,p,o=this.e,n=!0
if(isFinite(o))if(!(o<0)){o=this.f
o=!isFinite(o)||o<0}else o=n
else o=n
if(o)throw A.f(A.H("Layout spacing must be finite and nonnegative.",null))
for(o=this.a.a,n=o.length,t=0;t<n;++t){s=o[t]
r=e.h(0,s)
q=!0
if(r!=null){p=r.a
if(isFinite(p)){q=r.b
q=!isFinite(q)||p<0||q<0}}if(q)throw A.f(A.H("Missing or invalid size for "+s+".",null))}},
b9(a,b,c){var t,s,r,q=this
u.a7.a(c)
t=a==null?q.a:a
s=c==null?q.b:c
r=b==null?q.c:b
return A.kf(t,q.d,q.f,r,s,q.e)},
d6(a){return this.b9(null,a,null)},
d7(a){return this.b9(null,null,a)},
c6(a,b){return this.b9(a,null,b)},
c8(a){var t,s=this.c
s=s===B.d||s===B.f
t=this.b
return s?t.h(0,a).a:t.h(0,a).b},
ca(a){var t,s
A.x(a)
t=this.c
t=t===B.d||t===B.f
s=this.b
return t?s.h(0,a).b:s.h(0,a).a}}
A.bP.prototype={}
A.h2.prototype={
$2(a,b){var t=u.z
return t.a(a).aM(t.a(b))},
$S:26}
A.at.prototype={
gaL(){return!1},
am(a){var t,s,r,q,p,o,n,m,l=a.c,k=l===B.f
if(!(k||l===B.G)||this.gaL())return this.a6(a)
t=this.a6(a.d6(l===B.d||k?B.d:B.F))
s=new A.fg(a,t)
r=u.N
q=A.l(r,u.H)
for(l=t.a.gK(),l=l.gp(l),k=a.b;l.k();){p=l.gm()
o=p.a
p=p.b
n=k.h(0,o)
m=p.a
p=p.b
n=s.$1(new A.m(m,p,m+n.a,p+n.b))
q.j(0,o,new A.b(n.a,n.b))}l=A.l(r,u.z)
for(r=t.c.gK(),r=r.gp(r);r.k();){p=r.gm()
l.j(0,p.a,s.$1(p.b))}return A.aH(t.e,t.d,l,q,k)}}
A.fg.prototype={
$1(a){var t,s,r,q,p,o,n,m=this.a.c
m=m===B.d||m===B.f
t=a.a
s=a.d
r=a.c
q=a.b
p=this.b.b
o=r-t
n=s-q
if(m){m=p.b+p.d-s
n=new A.m(t,m,t+o,m+n)
m=n}else{m=p.a+p.c-r
n=new A.m(m,q,m+o,q+n)
m=n}return m},
$S:4}
A.b_.prototype={
a6(a){var t,s,r,q,p=a.a.a,o=a.b,n=o.gS().a3(0,0,new A.eS(),u.V),m=p.length,l=m<2?0:(n+a.e)/(2*Math.sin(3.141592653589793/m)),k=A.l(u.N,u.H)
for(t=l+n/2,s=0;s<m;++s){r=6.283185307179586*s/m-1.5707963267948966
q=o.h(0,p[s])
q.toString
k.j(0,p[s],new A.b(t+l*Math.cos(r)-q.a/2,t+l*Math.sin(r)-q.b/2))}return A.aH(B.m,B.n,B.k,k,o)}}
A.eS.prototype={
$2(a,b){var t,s
A.a5(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:29}
A.bI.prototype={
ar(){return"ConstraintAxis."+this.b}}
A.bF.prototype={}
A.h0.prototype={}
A.b1.prototype={
gaL(){return!0},
a6(c5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=null,b8="Cyclic ordering constraints",b9=this.a.am(c5),c0=b9.a,c1=u.N,c2=A.h5(c0,c1,u.H),c3=A.k(c2).i("O<1>"),c4=A.cH(new A.O(c2,c3),c3.i("i.E"))
c3=this.b
t=c3.a
s=A.v(t.gH(),c1)
r=c3.b
q=A.v(r,u.w)
p=c3.c
B.a.u(q,p)
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.o)(q),++n)B.a.u(s,q[n].b)
if(B.a.W(s,c4.gd5(c4))){s=c3.d
s=!isFinite(s)||s<0||t.gS().P(0,new A.eT())}else s=!0
if(s)throw A.f(A.H("Invalid layout constraints",b7))
for(s=A.k(c4),q=s.i("ai<1>"),s=s.c,o=u.V,m=A.u(p),l=m.i("r(1)"),m=m.i("a9<1>"),c3=c3.d,k=u.cb,j=A.u(r),i=j.i("r(1)"),j=j.i("a9<1>"),n=0;n<2;++n){h=B.K[n]
g=A.l(c1,c1)
for(f=new A.ai(c4,c4.r,q),f.c=c4.e;f.k();){e=f.d
if(e==null)e=s.a(e)
g.j(0,e,e)}d=new A.eZ(g)
for(f=i.a(new A.eU(h)),e=B.a.gp(r),f=new A.a9(e,f,j);f.k();){c=e.gm().b
if(c.length===0)continue
for(b=A.u(c),a=b.i("a4<1>"),a0=new A.a4(c,1,b7,a),a0.aa(c,1,b7,b.c),a0=new A.J(a0,a0.gl(0),a.i("J<w.E>")),a=a.i("w.E");a0.k();){b=a0.d
g.j(0,d.$1(b==null?a.a(b):b),d.$1(B.a.gA(c)))}}a1=new A.eX(h)
a2=new A.eY(h,c5)
a3=A.l(c1,o)
a4=A.l(c1,o)
for(g=new A.ai(c4,c4.r,q),g.c=c4.e;g.k();){f=g.d
if(f==null)f=s.a(f)
a5=d.$1(f)
a4.af(a5,new A.eV(a1,c2,f))
a6=t.h(0,f)
if(a6 instanceof A.b){a7=a1.$1(a6)
if(a3.B(a5)){f=a3.h(0,a5)
f.toString
f=Math.abs(f-a7)>1e-7}else f=!1
if(f)throw A.f(A.H("Conflicting pinned alignment",b7))
a3.j(0,a5,a7)
a4.j(0,a5,a7)}}a8=A.e([],k)
for(g=l.a(new A.eW(h)),f=B.a.gp(p),g=new A.a9(f,g,m);g.k();)for(e=f.gm().b,c=e.length,a9=1;a9<c;++a9){b=a9-1
a=d.$1(e[b])
a0=d.$1(e[a9])
b=a2.$1(e[b])
if(typeof b!=="number")return b.Y()
B.a.n(a8,new A.ci(a,a0,b+c3))}g=A.l(c1,o)
for(f=a4.$ti.i("aI<1>"),e=new A.aI(a4,a4.r,a4.e,f);e.k();){c=e.d
b=a3.h(0,c)
g.j(0,c,b==null?1/0:b)}for(b0=0;b0<=a4.a;++b0){for(e=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===e||(0,A.o)(a8),++b2){c=a8[b2]
b3=c.a
b=g.h(0,c.b)
b.toString
b4=b-c.c
c=g.h(0,b3)
c.toString
if(b4<c-1e-7){g.j(0,b3,b4)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.f(A.H(b8,b7))}for(f=new A.aI(a4,a4.r,a4.e,f);f.k();){e=f.d
c=g.h(0,e)
c.toString
if(!(c<0))if(a3.B(e)){c=a3.h(0,e)
c.toString
b=g.h(0,e)
b.toString
b=c>b+1e-7
c=b}else c=!1
else c=!0
if(c)throw A.f(A.H("Conflicting pinned ordering",b7))
c=a4.h(0,e)
c.toString
b=g.h(0,e)
b.toString
a4.j(0,e,B.e.b7(c,0,b))}for(b0=0;b0<=a4.a;++b0){for(f=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===f||(0,A.o)(a8),++b2){e=a8[b2]
b5=e.b
c=a4.h(0,e.a)
c.toString
b6=c+e.c
e=a4.h(0,b5)
e.toString
if(e<b6-1e-7){e=g.h(0,b5)
e.toString
if(b6>e+1e-7)throw A.f(A.H("Conflicting ordering constraints",b7))
a4.j(0,b5,b6)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.f(A.H(b8,b7))}for(g=new A.ai(c4,c4.r,q),g.c=c4.e,f=h===B.r;g.k();){e=g.d
if(e==null)e=s.a(e)
c=c2.h(0,e)
c.toString
b=a4.h(0,d.$1(e))
b.toString
c2.j(0,e,f?new A.b(b,c.b):new A.b(c.a,b))}}return A.aH(b9.e,b9.d,A.nE(b9.c,c5,c2,c0),c2,c5.b)}}
A.eT.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
if(isFinite(t)){s=a.b
t=!isFinite(s)||t<0||s<0}else t=!0
return t},
$S:1}
A.eZ.prototype={
$1(a){var t,s
for(t=this.a;t.h(0,a)!==a;a=s){s=t.h(0,a)
s.toString}return a},
$S:14}
A.eU.prototype={
$1(a){return u.w.a(a).a===this.a},
$S:33}
A.eX.prototype={
$1(a){return this.a===B.r?a.a:a.b},
$S:2}
A.eY.prototype={
$1(a){var t=this.b.b
return this.a===B.r?t.h(0,a).a:t.h(0,a).b},
$S:13}
A.eV.prototype={
$0(){var t=this.b.h(0,this.c)
t.toString
return this.a.$1(t)},
$S:57}
A.eW.prototype={
$1(a){return u.w.a(a).a===this.a},
$S:33}
A.b4.prototype={
a6(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c0.c,c2=!0
if(isFinite(c1))if(!(c1<0))if(!(c1>2)){t=c0.a
if(t>=0)if(t<=1e4){c2=c0.b
c2=!isFinite(c2)||c2<=0}}if(c2)throw A.f(A.H("Invalid force-layout settings",null))
c2=c3.a
t=c2.a
s=A.e(t.slice(0),A.u(t))
B.a.a4(s)
r=s.length
t=u.N
q=u.H
p=A.l(t,q)
for(o=c0.b,n=0;n<r;n=l){m=n*3.141592653589793*(3-Math.sqrt(5))
l=n+1
k=o*Math.sqrt(l)
if(!(n<s.length))return A.a(s,n)
p.j(0,s[n],new A.b(k*Math.cos(m),k*Math.sin(m)))}c2=c2.b
j=A.e(c2.slice(0),A.u(c2))
B.a.N(j,new A.fh())
for(c2=c0.a,i=o*0.15,h=o*o,g=p.$ti.i("z<1,2>"),f=g.i("i.E"),e=0;e<c2;++e){d=A.l(t,q)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.o)(s),++b){a=s[b]
a0=p.h(0,a)
d.j(0,a,new A.b(-a0.a*0.015,-a0.b*0.015))}if(p.a===0)c=null
else{c=A.v(new A.z(p,g),f)
c=A.kw(c,0)}a1=new A.fm(c)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.o)(s),++b){a=s[b]
a0=d.h(0,a)
a0.toString
a2=p.h(0,a)
a2.toString
a2=a1.du(a,a2,h,c1)
d.j(0,a,new A.b(a0.a+a2.a,a0.b+a2.b))}for(c=j.length,b=0;b<j.length;j.length===c||(0,A.o)(j),++b){a3=j[b]
a0=a3.b
a2=a3.c
if(a0===a2)continue
a4=p.h(0,a2)
a4.toString
a5=p.h(0,a0)
a6=a4.a-a5.a
a5=a4.b-a5.b
a4=Math.sqrt(a6*a6+a5*a5)/o
a6*=a4
a4=a5*a4
a5=d.h(0,a0)
d.j(0,a0,new A.b(a5.a+a6,a5.b+a4))
a5=d.h(0,a2)
d.j(0,a2,new A.b(a5.a-a6,a5.b-a4))}a7=i*(1-e/c2)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.o)(s),++b){a=s[b]
a8=d.h(0,a)
a0=a8.a
a2=a8.b
a4=a0*a0+a2*a2
if(Math.sqrt(a4)>0){a5=p.h(0,a)
a5.toString
a6=Math.sqrt(a4)
a4=Math.min(Math.sqrt(a4),a7)
p.j(0,a,new A.b(a5.a+a0/a6*a4,a5.b+a2/a6*a4))}}}a9=A.l(t,q)
c1=u.T
b0=new A.hh(o,A.l(u.dL,u.q),A.e([],c1),A.e([],c1))
for(c1=s.length,c2=c3.e,i=c2/2,h=c3.b,b1=0,b2=0,b=0;b<s.length;s.length===c1||(0,A.o)(s),++b){a=s[b]
g=h.h(0,a)
g.toString
f=p.h(0,a)
d=g.a
c=g.b
a0=f.a-d/2
f=f.b-c/2
b3=new A.b(a0,f)
b4=new A.fl(b0,g,c3)
if(!b4.$1(b3)){++b2
b5=b3
b6=!1
b7=1
for(;;){if(!(b7<=16&&!b6))break
for(g=b7*8,a2=b7*o/4,b8=0;b8<g;++b8){m=6.283185307179586*b8/g
b9=new A.b(a0+Math.cos(m)*a2,f+Math.sin(m)*a2)
if(b4.$1(b9)){b5=b9
b6=!0
break}}++b7}if(!b6)b5=new A.b(b1+c2,f)}else b5=b3
a9.j(0,a,b5)
g=b5.a
f=b5.b
d=g+d+i
b0.n(0,new A.m(g-i,f-i,d,f+c+i))
b1=Math.max(b1,d)}c1=a9.$ti.i("E<2>")
c2=u.V
q=a9.aw(0,new A.fi(new A.E(a9,c1).a3(0,0,new A.fj(),c2),new A.E(a9,c1).a3(0,0,new A.fk(),c2)),t,q)
return A.aH(b2===0?B.m:A.e([""+b2+" nodes adjusted to prevent rectangle overlap"],u.s),B.n,B.k,q,h)}}
A.fh.prototype={
$2(a,b){var t=u.p
return B.j.L(t.a(a).a,t.a(b).a)},
$S:71}
A.fl.prototype={
$1(a){var t=this.b,s=a.a,r=a.b
return!this.a.an(new A.m(s,r,s+t.a,r+t.b).ae(this.c.e/2))},
$S:1}
A.fj.prototype={
$2(a,b){return Math.min(A.a5(a),u.H.a(b).a)},
$S:35}
A.fk.prototype={
$2(a,b){return Math.min(A.a5(a),u.H.a(b).b)},
$S:35}
A.fi.prototype={
$2(a,b){return new A.D(A.x(a),u.H.a(b).G(0,new A.b(this.a,this.b)),u.d)},
$S:23}
A.fm.prototype={
du(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=A.e([],u.E),i=this.a
if(i!=null)j.push(i)
for(i=b.a,t=b.b,s=d*d,r=B.y;q=j.length,q!==0;){if(0>=q)return A.a(j,-1)
p=j.pop()
q=p.d
if(q!=null)for(q=J.C(q);q.k();){o=q.gm()
n=o.a
if(n===a)continue
o=o.b
m=i-o.a
o=t-o.b
l=new A.b(m,o)
if(m*m+o*o<0.000001){if(a===n)o=0
else o=a<n?-1:1
l=new A.b(o<0?-0.001:0.001,0)}o=l.a
n=l.b
m=c/(o*o+n*n)
r=new A.b(r.a+o*m,r.b+n*m);++this.b}else{q=p.b
o=i-q.a
q=t-q.b
k=o*o+q*q
n=p.a
m=n.a
if(!(i>=m&&i<=n.c&&t>=n.b&&t<=n.d)){n=Math.max(n.c-m,n.d-n.b)
n=n*n<s*k}else n=!1
if(n){n=c*p.c/k
r=new A.b(r.a+o*n,r.b+q*n);++this.b}else{q=p.e
q.toString
B.a.u(j,q)}}}return r}}
A.d0.prototype={}
A.hh.prototype={
b_(a){return new A.aF(this.cE(a),u.bn)},
cE(a){var t=this
return function(){var s=a
var r=0,q=1,p=[],o,n,m,l,k
return function $async$b_(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=t.a,n=B.e.aO(s.a/o),m=s.c/o,l=s.b/o,o=s.d/o
case 2:if(!(n<=B.e.aO(m))){r=4
break}k=B.e.aO(l)
case 5:if(!(k<=B.e.aO(o))){r=7
break}r=8
return b.b=new A.G(n,k),1
case 8:case 6:++k
r=5
break
case 7:case 3:++n
r=2
break
case 4:return 0
case 1:return b.c=p.at(-1),3}}}},
bK(a){var t=this.a
return((a.c-a.a)/t+2)*((a.d-a.b)/t+2)>64},
an(a){var t=this
if(t.bK(a))return B.a.P(t.d,a.gaR())
return B.a.P(t.c,a.gaR())||t.b_(a).P(0,new A.hi(t,a))},
n(a,b){var t,s,r,q,p,o,n=this
B.a.n(n.d,b)
if(n.bK(b)){B.a.n(n.c,b)
return}for(t=n.b_(b),s=t.$ti,t=new A.aM(t.a(),s.i("aM<1>")),r=n.b,s=s.c,q=u.T;t.k();){p=t.b
if(p==null)p=s.a(p)
o=r.h(0,p)
if(o==null){o=A.e([],q)
r.j(0,p,o)}B.a.n(o,b)}}}
A.hi.prototype={
$1(a){var t=this.a.b.h(0,u.dL.a(a))
if(t==null)t=B.u
return B.a.P(t,this.b.gaR())},
$S:54}
A.b6.prototype={
a6(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=this.b
if(!isFinite(b0)||b0<0)throw A.f(A.cq(b0,"spouseSpacing",a9))
t=u.N
s=A.l(t,t)
for(r=b1.a,q=r.a,p=q.length,o=0;o<p;++o){n=q[o]
s.j(0,n,n)}m=new A.fq(s)
for(l=this.a,k=l.length,o=0;o<l.length;l.length===k||(0,A.o)(l),++o){j=l[o]
i=j.a
h=j.b
if(s.B(i)&&s.B(h))s.j(0,m.$1(h),m.$1(i))}g=A.l(t,u.a)
for(o=0;o<p;++o){n=q[o]
J.bC(g.af(m.$1(n),new A.fn()),n)}f=A.l(t,u.Y)
for(s=g.$ti,q=s.i("z<1,2>"),p=new A.z(g,q).gp(0),l=b1.c,k=u.V,j=l===B.f;p.k();){e=p.d
d=e.b
c=J.N(d)
b=c.a3(d,0,new A.fo(b1),k)
a=c.gl(d)
if(typeof b!=="number")return b.Y()
a0=b+b0*(a-1)
a1=c.a3(d,0,new A.fp(b1),k)
d=e.a
f.j(0,d,l===B.d||j?new A.aq(a0,a1):new A.aq(a1,a0))}a2=A.e([],u.b)
a3=A.aC(u.fz)
for(r=r.b,p=r.length,o=0;o<p;++o){a4=r[o]
i=m.$1(a4.b)
h=m.$1(a4.c)
if(i!==h&&a3.n(0,new A.G(i,h)))B.a.n(a2,new A.P(a4.a,i,h,a9,a9,a9,B.i))}a5=B.ad.am(b1.c6(A.dE(a2,B.v,new A.O(g,s.i("O<1>"))),f))
a6=A.l(t,u.H)
for(t=new A.z(g,q).gp(0),s=b1.b,r=a5.a,q=b1.d;t.k();){e=t.d
for(p=J.C(e.b),k=e.a,a7=0;p.k();){d=p.gm()
c=f.h(0,k)
c.toString
b=l!==B.d
a8=!b||j?c.b:c.a
c=r.h(0,k)
c.toString
a=(a8-(!b||j?s.h(0,d).b:s.h(0,d).a))*q.c
a=!b||j?new A.b(a7,a):new A.b(a,a7)
a6.j(0,d,new A.b(c.a+a.a,c.b+a.b))
a7+=(!b||j?s.h(0,d).a:s.h(0,d).b)+b0}}return A.aH(a5.d.gl(0)===0?B.m:B.ak,B.n,B.k,a6,s)}}
A.fq.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.h(0,s)!==s;s=r){r=t.h(0,s)
r.toString}return s},
$S:14}
A.fn.prototype={
$0(){return A.e([],u.s)},
$S:15}
A.fo.prototype={
$2(a,b){return A.a5(a)+this.a.c8(A.x(b))},
$S:24}
A.fp.prototype={
$2(a,b){return Math.max(A.a5(a),this.a.ca(A.x(b)))},
$S:24}
A.b7.prototype={
a6(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c
if(!isFinite(g)||g<0)throw A.f(A.cq(g,"padding",null))
g=u.N
t=A.l(g,u.R)
for(s=a.a.c,r=s.length,q=0;q<r;++q){p=s[q]
t.j(0,p.a,p)}s=A.l(g,g)
for(r=t.$ti,o=new A.ae(t,t.r,t.e,r.i("ae<2>"));o.k();){n=o.d
for(m=n.e.a,l=A.k(m),k=new A.ai(m,m.r,l.i("ai<1>")),k.c=m.e,n=n.a,l=l.c;k.k();){m=k.d
s.j(0,m==null?l.a(m):m,n)}}r=r.i("E<2>")
j=A.v(new A.E(t,r),r.i("i.E"))
B.a.N(j,new A.fx(new A.fy(t)))
i=A.l(g,u.e2)
h=new A.fz(this,a,s,t,i)
for(g=j.length,q=0;q<j.length;j.length===g||(0,A.o)(j),++q){t=j[q].a
i.j(0,t,h.$1(t))}return h.$1(null)}}
A.fy.prototype={
$1(a){var t,s,r
for(t=this.a,s=0;r=a.c,r!=null;a=r){++s
r=t.h(0,r)
r.toString}return s},
$S:62}
A.fx.prototype={
$2(a,b){var t,s=u.R
s.a(a)
s.a(b)
s=this.a
t=J.cp(s.$1(b),s.$1(a))
return t===0?B.j.L(a.a,b.a):t},
$S:113}
A.fz.prototype={
$1(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=u.N,a8=A.l(a7,u.cq)
for(t=a6.b,s=t.a,r=s.a,q=A.u(r),p=q.i("r(1)").a(new A.fA(a6.c,a9)),r=B.a.gp(r),q=new A.a9(r,p,q.i("a9<1>"));q.k();){p=r.gm()
a8.j(0,p,A.aS([p],a7))}for(r=a6.d,q=A.k(r).i("E<2>"),p=q.i("r(i.E)").a(new A.fB(a9)),r=new A.E(r,q).gp(0),q=new A.a9(r,p,q.i("a9<i.E>"));q.k();){p=r.gm().a
a8.j(0,p,s.bi(p))}r=A.l(a7,a7)
for(q=a8.$ti,p=new A.z(a8,q.i("z<1,2>")).gp(0);p.k();){o=p.d
for(n=o.b,n=n.gp(n),m=o.a;n.k();)r.j(0,n.gm(),m)}p=A.l(a7,u.Y)
for(n=q.i("aI<1>"),m=new A.aI(a8,a8.r,a8.e,n),l=t.b,k=a6.e;m.k();){j=m.d
if(k.B(j)){i=k.h(0,j).b
i=new A.aq(i.c-i.a,i.d-i.b)}else{i=l.h(0,j)
i.toString}p.j(0,j,i)}s=s.b
m=A.u(s)
h=A.dE(new A.ap(new A.R(s,m.i("r(1)").a(new A.fC(r)),m.i("R<1>")),m.i("P(1)").a(new A.fD(r)),m.i("ap<1,P>")),B.v,new A.O(a8,q.i("O<1>")))
s=a9==null
r=a6.a
q=s?r.b:r.a
g=q.am(t.c6(h,p))
if(s)f=B.y
else{t=r.c
f=new A.b(t,t)}e=A.l(a7,u.H)
d=A.l(a7,u.z)
t=A.cH(g.d,a7)
a7=A.v(g.e,a7)
for(q=new A.aI(a8,a8.r,a8.e,n),p=g.a,n=g.b,m=n.a,j=n.b,i=f.a,c=f.b;q.k();){b=q.d
a=p.h(0,b)
a0=a.a-m+i
a=a.b-j+c
a1=k.h(0,b)
if(a1 instanceof A.bP){for(b=a1.a.gK(),b=b.gp(b),a2=a1.b,a3=a2.a,a2=a2.b;b.k();){a4=b.gm()
a5=a4.a
a4=a4.b
e.j(0,a5,new A.b(a0+a4.a-a3,a+a4.b-a2))}for(b=a1.c.gK(),b=b.gp(b),a3=a0-a3,a2=a-a2;b.k();){a=b.gm()
a0=a.a
a=a.b
d.j(0,a0,new A.m(a.a+a3,a.b+a2,a.c+a3,a.d+a2))}t.u(0,a1.d)
B.a.u(a7,a1.e)}else e.j(0,b,new A.b(a0,a))}if(!s){s=2*r.c
d.j(0,a9,new A.m(0,0,0+(n.c-m+s),0+(n.d-j+s)))}return A.aH(a7,t,d,e,l)},
$S:42}
A.fA.prototype={
$1(a){return this.a.h(0,A.x(a))==this.b},
$S:0}
A.fB.prototype={
$1(a){return u.R.a(a).c==this.a},
$S:8}
A.fC.prototype={
$1(a){var t,s,r
u.p.a(a)
t=this.a
s=a.b
if(t.B(s)){r=a.c
t=t.B(r)&&t.h(0,s)!=t.h(0,r)}else t=!1
return t},
$S:9}
A.fD.prototype={
$1(a){var t,s
u.p.a(a)
t=this.a
s=t.h(0,a.b)
s.toString
t=t.h(0,a.c)
t.toString
return new A.P(a.a,s,t,null,null,null,B.i)},
$S:50}
A.fM.prototype={
cn(a,b,c,d,e,f){var t,s,r,q,p,o,n,m=this
for(t=d.length,s=m.f,r=m.e,q=0;q<d.length;d.length===t||(0,A.o)(d),++q){p=d[q]
o=p.a
n=p.b
if(!(o>=0&&o<s.length))return A.a(s,o)
J.bC(s[o],n)
if(!(n>=0&&n<r.length))return A.a(r,n)
J.bC(r[n],o)}m.r=m.bD(b,A.lR(m.b.length,u.S))
m.aJ()},
bD(a,b){var t,s,r,q,p,o,n,m
u.hb.a(b)
t=J.dP(a,u.L)
for(s=u.Z,r=0;r<a;++r)t[r]=A.e([],s)
for(s=J.C(b),q=this.b,p=q.length;s.k();){o=s.gm()
if(o>>>0!==o||o>=p)return A.a(q,o)
n=q[o]
if(!(n>=0&&n<t.length))return A.a(t,n)
B.a.n(t[n],o)}s=A.e([],u.r)
for(q=t.length,m=0;m<q;++m)s.push(new Int32Array(A.dm(t[m])))
return s},
aJ(){var t,s,r,q,p,o,n,m,l
for(t=this.r,s=t.length,r=this.w,q=r.$flags|0,p=0;p<s;++p){o=t[p]
for(n=o.length,m=0;m<n;++m){l=o[m]
q&2&&A.I(r)
if(!(l>=0&&l<r.length))return A.a(r,l)
r[l]=m}}},
aI(){var t,s,r,q=A.e([],u.r)
for(t=this.r,s=t.length,r=0;r<t.length;t.length===s||(0,A.o)(t),++r)q.push(new Int32Array(A.dm(t[r])))
return q},
dq(a,b){var t,s,r,q,p=this
p.x=p.aW()
if(b===0){p.b4(a)
return}t=p.aI()
p.bW(b)
p.b4(a)
if(p.x===0)return
s=p.aI()
r=p.x
q=p.y
p.y=!1
p.r=p.cZ(t)
p.aJ()
p.x=p.aW()
p.bW(b)
p.b4(a)
if(p.x>=r){p.r=s
p.x=r
p.y=q
p.aJ()}},
cZ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
u.f0.a(a)
t=c.b.length
s=new Uint8Array(t)
r=u.Z
q=A.e([],r)
for(p=a.length,o=c.f,n=c.e,m=0;l=a.length,m<l;a.length===p||(0,A.o)(a),++m){k=a[m]
for(l=k.length,j=0;j<l;++j){i=k[j]
if(!(i>=0&&i<t))return A.a(s,i)
if(s[i]!==0)continue
h=A.e([i],r)
while(g=h.length,g!==0){if(0>=g)return A.a(h,-1)
f=h.pop()
if(!(f>=0&&f<t))return A.a(s,f)
if(s[f]!==0)continue
if(!(f<t))return A.a(s,f)
s[f]=1
B.a.n(q,f)
if(!(f<n.length))return A.a(n,f)
g=J.k_(n[f])
e=g.$ti
g=new A.J(g,g.gl(0),e.i("J<w.E>"))
e=e.i("w.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.n(h,d)}if(!(f<o.length))return A.a(o,f)
g=J.k_(o[f])
e=g.$ti
g=new A.J(g,g.gl(0),e.i("J<w.E>"))
e=e.i("w.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.n(h,d)}}}}return c.bD(l,q)},
bW(a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.aI(),d=f.x,c=f.b.length,b=new Float64Array(c),a=f.w,a0=a.$flags|0,a1=a.length,a2=f.f,a3=f.e,a4=0
for(;;){if(!(a4<a5&&d>0))break
t=(a4&1)===0
for(s=0;r=f.r,q=r.length,s<q;++s){p=t?s:q-1-s
if(!(p>=0))return A.a(r,p)
o=r[p]
for(r=o.length,n=0;n<r;++n){m=o[n]
if(t){if(!(m>=0&&m<a3.length))return A.a(a3,m)
l=a3[m]}else{if(!(m>=0&&m<a2.length))return A.a(a2,m)
l=a2[m]}q=J.Y(l)
if(q.gt(l)){if(!(m>=0&&m<a1))return A.a(a,m)
q=a[m]
if(!(m<c))return A.a(b,m)
b[m]=q
continue}for(p=q.gp(l),k=0;p.k();){j=p.gm()
if(j>>>0!==j||j>=a1)return A.a(a,j)
k+=a[j]}q=q.gl(l)
if(!(m>=0&&m<c))return A.a(b,m)
b[m]=k/q}i=B.x.aA(o)
B.a.N(i,new A.fO(f,b))
for(q=i.length,p=o.$flags|0,h=0;h<q;++h){j=i[h]
p&2&&A.I(o)
if(!(h<r))return A.a(o,h)
o[h]=j
a0&2&&A.I(a)
if(!(j>=0&&j<a1))return A.a(a,j)
a[j]=h}}g=f.aW()
if(g<d){e=f.aI()
d=g}++a4}f.r=e
f.x=d
f.aJ()},
aW(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(t=this.f,s=this.w,r=s.length,q=0,p=0;o=p+1,n=this.r,m=n.length,o<m;p=o){l=n[o].length+1
k=new Int32Array(l)
if(!(p<m))return A.a(n,p)
n=n[p]
m=n.length
j=0
i=0
for(;i<m;++i){h=n[i]
if(!(h>=0&&h<t.length))return A.a(t,h)
g=J.C(t[h])
while(g.k()){f=g.gm()
if(f>>>0!==f||f>=r)return A.a(s,f)
e=s[f]+1
d=0
for(;e>0;e-=(e&-e)>>>0){if(!(e<l))return A.a(k,e)
d+=k[e]}q+=j-d}if(!(h<t.length))return A.a(t,h)
g=J.C(t[h])
while(g.k()){f=g.gm()
if(f>>>0!==f||f>=r)return A.a(s,f)
e=s[f]+1
for(;e<l;e+=(e&-e)>>>0){if(!(e>=0))return A.a(k,e)
f=k[e]
if(!(e<l))return A.a(k,e)
k[e]=f+1}}if(!(h<t.length))return A.a(t,h)
j+=J.ac(t[h])}}return q},
b4(a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a0.w,a2=a1.$flags|0,a3=a0.e,a4=a0.f,a5=a1.length,a6=a8,a7=0
for(;;){if(!(a7<4&&a6>0&&a0.x>0))break
for(t=a0.r,s=t.length,r=!1,q=0;q<t.length;t.length===s||(0,A.o)(t),++q){p=t[q]
for(o=p.length,n=p.$flags|0,m=0;l=m+1,l<o;m=l){if(!(m<o))return A.a(p,m)
k=p[m]
j=p[l]
if(!(k>=0&&k<a3.length))return A.a(a3,k)
i=J.ac(a3[k])
if(!(j>=0&&j<a3.length))return A.a(a3,j)
h=J.ac(a3[j])
if(!(k<a4.length))return A.a(a4,k)
g=J.ac(a4[k])
if(!(j<a4.length))return A.a(a4,j)
f=i*h+g*J.ac(a4[j])
if(f>a6){a0.y=!0
return}a6-=f
for(i=[a3,a4],e=0,d=0;d<2;++d){c=i[d]
if(!(k<c.length))return A.a(c,k)
h=J.C(c[k])
while(h.k()){g=h.gm()
if(!(j<c.length))return A.a(c,j)
b=J.C(c[j])
while(b.k()){a=b.gm()
if(a>>>0!==a||a>=a5)return A.a(a1,a)
a=a1[a]
if(g>>>0!==g||g>=a5)return A.a(a1,g)
a-=a1[g]
if(a>0)a=1
else if(a<0)a=-1
e+=a}}}if(e>=0)continue
n&2&&A.I(p)
p[m]=j
p[l]=k
a2&2&&A.I(a1)
if(!(j<a5))return A.a(a1,j)
a1[j]=m
if(!(k<a5))return A.a(a1,k)
a1[k]=l
a0.x+=e
r=!0}}if(!r)break;++a7}},
d_(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
for(t=d.f,s=d.a,r=0,q=0;q<t.length;++q)for(p=J.C(t[q]),o=q<s;p.k();){n=p.gm()
r+=o&&n<s?2:1}for(t=r*a,p=d.c,o=p.length,m=null,l=1/0,k=0;k<4;++k){j=d.cr(B.al[k],24)
for(n=j.length,i=1/0,h=-1/0,q=0;q<s;++q){if(!(q<n))return A.a(j,q)
g=j[q]
if(!(q<o))return A.a(p,q)
f=p[q]/2
i=Math.min(i,g-f)
h=Math.max(h,g+f)}e=(d.aV(j)+t)*Math.max(1,h-i)
if(e<l*0.98){l=e
m=j}}return m==null?d.bL():m},
cr(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b={}
c.z=-1/0
c.Q=1/0
t=c.bL()
if(c.r.length<2)return t
b.a=new Float64Array(A.dm(t))
b.b=c.aV(t)
b.c=0
s=new A.fN(b,c,t)
for(r=c.r,q=r.length,p=c.c,o=t.length,n=0,m=-1,l=0;l<q;++l){k=r[l]
j=k.length
if(j===0)continue
i=j-1
if(!(i>=0))return A.a(k,i)
i=k[i]
if(!(i>=0&&i<o))return A.a(t,i)
h=t[i]
if(0>=j)return A.a(k,0)
j=k[0]
if(!(j>=0&&j<o))return A.a(t,j)
g=t[j]
f=p.length
if(!(j<f))return A.a(p,j)
j=p[j]
if(!(i<f))return A.a(p,i)
e=h-g+(j+p[i])/2
if(e>m){m=e
n=l}}if(isFinite(a)){c.z=-m/2*a
c.Q=m/2*a}for(l=n-1;l>=0;--l)c.av(l,t,!0,!1)
for(l=n+1;l<c.r.length;++l)c.av(l,t,!1,!0)
s.$0()
d=0
for(;;){if(!(d<a0&&b.c<6))break
if((d&1)===0)for(l=c.r.length-1,r=d>=4;l>=0;--l)c.av(l,t,!0,r)
else for(r=d>=4,l=0;l<c.r.length;++l)c.av(l,t,r,!0)
s.$0();++d}B.h.aj(t,0,b.a)
c.as=!0
b.c=0
d=0
for(;;){if(!(d<a0&&b.c<6))break
for(r=(d&1)===0,l=0;q=c.r.length,l<q;++l)c.av(r?l:q-1-l,t,!0,!0)
s.$0();++d}c.as=!1
return b.a},
bL(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b.length,c=new Float64Array(d)
for(t=e.r,s=t.length,r=e.c,q=r.length,p=e.d,o=0;o<s;++o){n=t[o]
m=n.length
if(m===0)continue
for(l=0,k=0;k<m;++k){if(k>0){j=n[k-1]
i=n[k]
if(!(j>=0&&j<q))return A.a(r,j)
j=r[j]
if(!(i>=0&&i<q))return A.a(r,i)
l+=(j+r[i])/2+p}j=n[k]
if(!(j>=0&&j<d))return A.a(c,j)
c[j]=l}h=l/2
for(g=0;g<m;++g){f=n[g]
if(!(f>=0&&f<d))return A.a(c,f)
j=c[f]
if(!(f<d))return A.a(c,f)
c[f]=j-h}}return c},
aV(a){var t,s,r,q,p,o,n,m,l,k
for(t=this.f,s=a.length,r=this.a,q=0,p=0;p<t.length;++p)for(o=J.C(t[p]),n=p<r;o.k();){m=o.gm()
l=n&&m<r?2:1
if(!(p<s))return A.a(a,p)
k=a[p]
if(m>>>0!==m||m>=s)return A.a(a,m)
q+=l*Math.abs(k-a[m])}return q},
av(b4,b5,b6,b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=b2.r
if(!(b4>=0&&b4<b3.length))return A.a(b3,b4)
t=b3[b4]
s=t.length
if(s===0)return
r=new Float64Array(s)
q=new Float64Array(s)
p=new Int32Array(s)
o=new Float64Array(s)
for(b3=b2.c,n=b3.length,m=b2.d,l=b2.e,k=b5.length,j=b2.a,i=b2.f,h=0,g=0;g<s;++g,h=a6){f=t[g]
if(g>0){e=g-1
d=o[e]
e=t[e]
if(!(e>=0&&e<n))return A.a(b3,e)
e=b3[e]
if(!(f>=0&&f<n))return A.a(b3,f)
c=b3[f]
if(!(g<s))return A.a(o,g)
o[g]=d+((e+c)/2+m)}b=0
a=0
if(b7){if(!(f>=0&&f<l.length))return A.a(l,f)
e=J.C(l[f])
d=f<j
while(e.k()){c=e.gm()
if(b2.as){a0=c<j&&d?2:1
if(c>>>0!==c||c>=k)return A.a(b5,c)
a1=b5[c]
if(!(f<k))return A.a(b5,f)
a2=a0/Math.max(0.5,Math.abs(a1-b5[f]))}else a2=c<j&&d?2:1
if(c>>>0!==c||c>=k)return A.a(b5,c)
b+=a2*b5[c]
a+=a2}}if(b6){if(!(f>=0&&f<i.length))return A.a(i,f)
e=J.C(i[f])
d=f<j
while(e.k()){c=e.gm()
if(b2.as){a0=d&&c<j?2:1
if(!(f<k))return A.a(b5,f)
a1=b5[f]
if(c>>>0!==c||c>=k)return A.a(b5,c)
a2=a0/Math.max(0.5,Math.abs(a1-b5[c]))}else a2=d&&c<j?2:1
if(c>>>0!==c||c>=k)return A.a(b5,c)
b+=a2*b5[c]
a+=a2}}if(a===0){if(!(f>=0&&f<k))return A.a(b5,f)
b=0.001*b5[f]
a=0.001}a3=b/a-o[g]
a4=g
for(;;){if(h>0){e=h-1
if(!(e<s))return A.a(r,e)
e=r[e]>=a3}else e=!1
if(!e)break;--h
if(!(h>=0&&h<s))return A.a(q,h)
e=q[h]
a5=e+a
a3=(r[h]*e+a3*a)/a5
a4=p[h]
a=a5}if(!(h>=0&&h<s))return A.a(r,h)
r[h]=a3
if(!(h<s))return A.a(q,h)
q[h]=a
a6=h+1
if(!(h<s))return A.a(p,h)
p[h]=a4}m=b2.z
l=B.x.gA(t)
if(!(l>=0&&l<n))return A.a(b3,l)
a7=m+b3[l]/2
l=b2.Q
m=B.x.gv(t)
if(!(m>=0&&m<n))return A.a(b3,m)
m=b3[m]
b3=s-1
if(!(b3>=0))return A.a(o,b3)
a8=Math.max(a7,l-m/2-o[b3])
for(a9=0;a9<h;a9=b0){if(!(a9<s))return A.a(r,a9)
a3=B.e.b7(r[a9],a7,a8)
b0=a9+1
if(b0<h){if(!(b0<s))return A.a(p,b0)
b1=p[b0]}else b1=s
for(g=p[a9],b3=b5.$flags|0;g<b1;++g){if(!(g>=0&&g<s))return A.a(t,g)
n=t[g]
m=o[g]
b3&2&&A.I(b5)
if(!(n>=0&&n<k))return A.a(b5,n)
b5[n]=a3+m}}}}
A.fO.prototype={
$2(a,b){var t,s,r,q
A.Q(a)
A.Q(b)
t=this.b
s=t.length
if(!(a>=0&&a<s))return A.a(t,a)
r=t[a]
if(!(b>=0&&b<s))return A.a(t,b)
q=B.e.L(r,t[b])
if(q!==0)t=q
else{t=this.a.w
s=t.length
if(!(a<s))return A.a(t,a)
r=t[a]
if(!(b<s))return A.a(t,b)
t=r-t[b]}return t},
$S:25}
A.fN.prototype={
$0(){var t=this.c,s=this.b.aV(t),r=this.a,q=r.b
if(s<q*0.9999-0.000001)r.c=0
else ++r.c
if(s<q){r.b=s
r.a=new Float64Array(A.dm(t))}},
$S:53}
A.bq.prototype={
ar(){return"LayerRanking."+this.b}}
A.aR.prototype={
cK(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=u.N,a9=u.S,b0=A.h5(b2.bf(),a8,a9),b1=this.d
if(b1===B.H||b0.a===0)return b0
t=b2.a
s=A.e(t.slice(0),A.u(t))
B.a.N(s,new A.fQ(b0))
r=A.l(a8,a9)
for(q=t.length,p=b2.e,o=b2.d,n=u.s,m=0;m<q;++m){l=t[m]
if(r.B(l))continue
k=A.aS([l],a8)
j=A.e([l],n)
i=b0.h(0,l)
i.toString
for(h=i,g=0;g<j.length;++g){f=j[g]
i=b0.h(0,f)
i.toString
h=Math.max(h,i)
i=o.h(0,f)
i.toString
i=A.v(J.bD(i,new A.fR(),a8),a8)
e=p.h(0,f)
e.toString
B.a.u(i,J.bD(e,new A.fS(),a8))
e=i.length
d=0
for(;d<i.length;i.length===e||(0,A.o)(i),++d){c=i[d]
if(k.n(0,c))B.a.n(j,c)}}for(i=k.$ti,e=new A.ai(k,k.r,i.i("ai<1>")),e.c=k.e,i=i.c;e.k();){b=e.d
r.j(0,b==null?i.a(b):b,h)}}a=A.l(a8,a9)
for(a8=A.u(s).i("S<1>"),t=new A.S(s,a8),t=new A.J(t,t.gl(0),a8.i("J<w.E>")),q=a8.i("w.E");t.k();){n=t.d
if(n==null)n=q.a(n)
i=p.h(0,n)
i.toString
if(J.c6(i)){i=r.h(0,n)
i.toString}else{i=p.h(0,n)
i.toString
i=J.bD(i,new A.fT(a),a9).R(0,B.B)}a.j(0,n,i)}if(b1===B.I)return a
a0=new A.fW(b2)
b1=a0.$1(a)
t=a0.$1(b0)
if(typeof b1!=="number")return b1.aD()
if(typeof t!=="number")return A.aA(t)
a1=b1<t?a:b0
for(a2=0;a2<8;++a2){b1=J.C((a2&1)===0?new A.S(s,a8):s)
a3=!1
while(b1.k()){t=b1.gm()
q=o.h(0,t)
q.toString
n=p.h(0,t)
n.toString
i=J.Y(q)
e=J.Y(n)
a4=i.gl(q)-e.gl(n)
if(a4===0)continue
a5=i.gt(q)?1:i.ab(q,new A.fU(a1),a9).R(0,B.X)
if(e.gt(n)){q=r.h(0,t)
q.toString
a6=q}else a6=e.ab(n,new A.fV(a1),a9).R(0,B.B)
a7=a4<0?a6:a5
q=a1.h(0,t)
q.toString
if(a4*(a7-q)<0){a1.j(0,t,a7)
a3=!0}}if(!a3)break}return a1},
ct(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="Fixed ranks conflict at ",a2=this.cK(a4),a3=this.e
if(a3.gt(a3))return a2
for(t=a3.gK(),t=t.gp(t);t.k();){s=t.gm()
r=s.a
if(!a2.B(r)||s.b<1)throw A.f(A.H("Invalid fixed rank for "+r,null))}q=a4.bf()
t=a4.a
p=A.e(t.slice(0),A.u(t))
B.a.N(p,new A.fP(q))
t=u.N
s=u.S
o=A.l(t,s)
for(r=p.length,n=a4.d,m=0;m<p.length;p.length===r||(0,A.o)(p),++m){l=p[m]
k=n.h(0,l)
k.toString
k=J.C(k)
j=1
while(k.k()){i=o.h(0,k.gm().b)
i.toString
j=Math.max(j,i+1)}h=a3.h(0,l)
k=h==null
if(!k&&h<j)throw A.f(A.H(a1+l,null))
o.j(0,l,k?j:h)}g=A.l(t,s)
for(r=A.u(p).i("S<1>"),k=new A.S(p,r),k=new A.J(k,k.gl(0),r.i("J<w.E>")),i=a4.e,r=r.i("w.E");k.k();){f=k.d
if(f==null)f=r.a(f)
e=a3.h(0,f)
d=i.h(0,f)
d.toString
d=J.C(d)
while(d.k()){c=g.h(0,d.gm().c)
if(c!=null){b=c-1
e=e==null?b:Math.min(e,b)}}if(e!=null){d=o.h(0,f)
d.toString
if(e<d)throw A.f(A.H(a1+f,null))
g.j(0,f,e)}}a=A.l(t,s)
for(t=p.length,m=0;m<p.length;p.length===t||(0,A.o)(p),++m){l=p[m]
s=o.h(0,l)
s.toString
r=n.h(0,l)
r.toString
r=J.C(r)
j=s
while(r.k()){s=a.h(0,r.gm().b)
s.toString
j=Math.max(j,s+1)}s=a2.h(0,l)
s.toString
a0=Math.max(j,s)
if(g.h(0,l)!=null){s=g.h(0,l)
s.toString
a0=Math.min(a0,s)}s=a3.h(0,l)
a.j(0,l,s==null?a0:s)}return a},
a6(d4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=this
for(t=d3.a,s=d3.b,r=d3.c,q=u.N,p=u.S,o=A.ao(["crossingSweeps",t,"maxDummyNodes",s,"crossingRefinementBudget",r],q,p),o=new A.z(o,A.k(o).i("z<1,2>")).gp(0);o.k();){n=o.d
m=n.b
if(m<0)throw A.f(A.cq(m,n.a,"Must be nonnegative"))}l=d4.a
k=A.aC(q)
o=u.s
j=A.e([],o)
for(m=l.a,i=m.length,h=l.e,g=u.aK,f=0;f<i;++f){e=m[f]
if(!k.n(0,e))continue
d=A.e([new A.G(e,0)],g)
while(d.length!==0){c=B.a.gv(d)
b=c.a
a=c.b
a0=h.h(0,b)
a0.toString
a1=J.Y(a0)
if(a===a1.gl(a0)){B.a.n(j,b)
if(0>=d.length)return A.a(d,-1)
d.pop()
continue}B.a.j(d,d.length-1,new A.G(b,a+1))
if(k.n(0,a1.h(a0,a).c))B.a.n(d,new A.G(a1.h(a0,a).c,0))}}a2=A.l(q,p)
for(h=u.bJ,g=new A.S(j,h),g=new A.J(g,g.gl(0),h.i("J<w.E>")),a0=l.d,h=h.i("w.E"),a3=0;g.k();){a1=g.d
if(a1==null)a1=h.a(a1)
if(a2.B(a1))continue
d=A.e([a1],o)
a2.j(0,a1,a3)
while(a1=d.length,a1!==0){if(0>=a1)return A.a(d,-1)
a1=a0.h(0,d.pop())
a1.toString
a1=J.C(a1)
while(a1.k()){a4=a1.gm().b
if(!a2.B(a4)){a2.j(0,a4,a3)
B.a.n(d,a4)}}}++a3}h=A.l(q,p)
for(a5=0;a5<i;++a5)h.j(0,m[a5],a5)
g=A.l(q,p)
for(a5=0;a0=j.length,a5<a0;++a5){a1=a0-1-a5
if(!(a1>=0))return A.a(j,a1)
g.j(0,j[a1],a5)}a6=A.ak(a3,0,!1,p)
a7=A.ak(a3,0,!1,p)
for(a0=l.b,a1=a0.length,f=0;f<a1;++f){a8=a0[f]
a4=a8.b
a9=a2.h(0,a4)
a9.toString
b0=a8.c
if(a9!==a2.h(0,b0))continue
b1=h.h(0,a4)
b1.toString
b2=h.h(0,b0)
b2.toString
if(b1>=b2){if(!(a9<a3))return A.a(a6,a9)
B.a.j(a6,a9,a6[a9]+1)}a4=g.h(0,a4)
a4.toString
b0=g.h(0,b0)
b0.toString
if(a4>=b0){if(!(a9<a3))return A.a(a7,a9)
B.a.j(a7,a9,a7[a9]+1)}}a1=A.l(q,p)
for(f=0;f<i;++f){b=m[f]
a4=a2.h(0,b)
a4.toString
if(!(a4<a3))return A.a(a7,a4)
a4=a7[a4]
a9=a2.h(0,b)
a9.toString
if(!(a9<a3))return A.a(a6,a9)
if(a4<a6[a9]){a4=g.h(0,b)
a4.toString}else{a4=h.h(0,b)
a4.toString}a1.j(0,b,a4)}h=A.u(a0)
g=h.i("r(1)")
a4=h.i("R<1>")
a9=h.i("ap<1,d>")
b3=A.cH(new A.ap(new A.R(a0,g.a(new A.fY(a2,a1)),a4),h.i("d(1)").a(new A.fZ()),a9),a9.i("i.E"))
b4=A.dE(new A.R(a0,g.a(new A.h_(b3)),a4),B.v,m)
b5=d3.ct(b4)
b6=A.e([],o)
p=A.l(q,p)
for(a5=0;a5<i;++a5)p.j(0,m[a5],a5)
o=A.k(b5).i("E<2>")
o=A.cH(new A.E(b5,o),o.i("i.E"))
b7=A.v(o,A.k(o).c)
B.a.a4(b7)
b8=b7.length===0?0:B.a.gv(b7)
o=A.e([],u.Z)
for(f=0;f<i;++f){h=b5.h(0,m[f])
h.toString
o.push(h-1)}b9=A.e([],u.ce)
for(h=b4.b,g=h.length,c0=0,f=0;f<g;++f){a8=h[f]
a0=a8.b
a1=b5.h(0,a0)
a1.toString
a4=a8.c
a9=b5.h(0,a4)
a9.toString
c1=a9-a1
if(c1>1&&c0+c1-1>s){B.a.n(b6,"Long-edge normalization budget reached: "+a8.a)
continue}a0=p.h(0,a0)
a0.toString
for(c2=a1+1,c3=a0;c2<a9;++c2,c3=c4){c4=o.length
B.a.n(o,c2-1);++c0
B.a.n(b9,new A.G(c3,c4))}a0=p.h(0,a4)
a0.toString
B.a.n(b9,new A.G(c3,a0))}s=o.length
c5=new Float64Array(s)
for(p=d4.b,h=d4.c,g=h===B.f,a5=0;a5<i;++a5){a0=m[a5]
a0=h===B.d||g?p.h(0,a0).a:p.h(0,a0).b
if(!(a5<s))return A.a(c5,a5)
c5[a5]=a0}a0=d4.e
c6=A.lX(c5,b8,new Int32Array(A.dm(o)),b9,i,a0)
c6.dq(r,t)
if(c6.y)B.a.n(b6,"Crossing refinement budget reached")
c7=new Float64Array(b8)
c8=new Float64Array(b8)
for(a5=0;a5<i;++a5){if(!(a5<o.length))return A.a(o,a5)
c9=o[a5]
if(!(c9>=0&&c9<b8))return A.a(c7,c9)
t=c7[c9]
r=m[a5]
r=h===B.d||g?p.h(0,r).b:p.h(0,r).a
r=Math.max(t,r)
if(!(c9<b8))return A.a(c7,c9)
c7[c9]=r}for(t=d4.f,d0=0,c9=0;c9<b8;++c9){if(!(c9<b8))return A.a(c8,c9)
c8[c9]=d0
if(!(c9<b8))return A.a(c7,c9)
d0+=c7[c9]+t}d1=c6.d_(a0+t)
for(t=d1.length,d2=1/0,a5=0;a5<i;++a5){if(!(a5<t))return A.a(d1,a5)
r=d1[a5]
if(!(a5<s))return A.a(c5,a5)
d2=Math.min(d2,r-c5[a5]/2)}r=A.l(q,u.H)
for(m=A.fE(m,0,q),i=J.C(m.a),a0=m.b,m=new A.ax(i,a0,A.k(m).i("ax<1>")),a1=d4.d;m.k();){a4=m.c
a4=a4>=0?new A.G(a0+a4,i.gm()):A.av(A.V())
a5=a4.a
b=a4.b
if(!(a5>=0&&a5<t))return A.a(d1,a5)
a4=d1[a5]
if(!(a5<s))return A.a(c5,a5)
a4=a4-c5[a5]/2-d2
if(!(a5<o.length))return A.a(o,a5)
a9=o[a5]
if(!(a9>=0&&a9<b8))return A.a(c8,a9)
b0=c8[a9]
if(!(a9<b8))return A.a(c7,a9)
a9=c7[a9]
b1=h!==B.d
a9=b0+(a9-(!b1||g?p.h(0,b).b:p.h(0,b).a))*a1.c
r.j(0,b,!b1||g?new A.b(a4,a9):new A.b(a9,a4))}t=A.v(b6,q)
t.push("Layer crossings: "+c6.x)
return A.aH(t,b3,B.k,r,p)}}
A.fQ.prototype={
$2(a,b){var t,s
A.x(a)
A.x(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.c.L(s,t)},
$S:10}
A.fR.prototype={
$1(a){return u.p.a(a).b},
$S:11}
A.fS.prototype={
$1(a){return u.p.a(a).c},
$S:11}
A.fT.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:16}
A.fW.prototype={
$1(a){return B.a.a3(this.a.b,0,new A.fX(u.g6.a(a)),u.S)},
$S:110}
A.fX.prototype={
$2(a,b){var t,s
A.Q(a)
u.p.a(b)
t=this.a
s=t.h(0,b.c)
s.toString
t=t.h(0,b.b)
t.toString
return a+s-t},
$S:21}
A.fU.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).b)
t.toString
return t+1},
$S:16}
A.fV.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:16}
A.fP.prototype={
$2(a,b){var t,s
A.x(a)
A.x(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.c.L(s,t)},
$S:10}
A.fY.prototype={
$1(a){var t,s,r
u.p.a(a)
t=this.a
s=a.b
r=a.c
if(t.h(0,s)==t.h(0,r)){t=this.b
s=t.h(0,s)
s.toString
r=t.h(0,r)
r.toString
r=s>=r
t=r}else t=!1
return t},
$S:9}
A.fZ.prototype={
$1(a){return u.p.a(a).a},
$S:11}
A.h_.prototype={
$1(a){return!this.a.D(0,u.p.a(a).a)},
$S:9}
A.bc.prototype={
a6(b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this.a
if(!isFinite(b4))throw A.f(A.cq(b4,"startAngle",null))
t=b5.a.gc9()
s=t.bh()
if(s.length===0)return A.aH(B.m,B.n,B.k,B.an,b5.b)
r=u.N
q=u.S
p=A.l(r,q)
for(o=A.u(s),n=o.i("S<1>"),m=new A.S(s,n),m=new A.J(m,m.gl(0),n.i("J<w.E>")),l=t.e,n=n.i("w.E");m.k();){k=m.d
if(k==null)k=n.a(k)
j=l.h(0,k)
j.toString
p.j(0,k,Math.max(1,A.cn(J.lw(j,0,new A.hm(p),q))))}n=o.i("R<1>")
i=A.v(new A.R(s,o.i("r(1)").a(new A.hn(t)),n),n.i("i.E"))
h=B.a.a3(i,0,new A.ho(p),q)
g=A.l(r,u.a6)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.o)(i),++f){e=i[f]
n=p.h(0,e)
n.toString
d=6.283185307179586*n/h
g.j(0,e,new A.G(b4,d))
b4+=d}c=t.bf()
b=A.l(q,u.a)
for(q=s.length,f=0;f<s.length;s.length===q||(0,A.o)(s),++f){e=s[f]
a=g.h(0,e)
a0=a.a
o=l.h(0,e)
o.toString
o=J.C(o)
n=a.b
while(o.k()){m=o.gm().c
k=p.h(0,m)
k.toString
j=p.h(0,e)
j.toString
d=n*k/j
g.j(0,m,new A.G(a0,d))
a0+=d}o=c.h(0,e)
o.toString
J.bC(b.af(o,new A.hp()),e)}a0=new A.hl(g)
q=b5.b
o=u.V
a1=q.gS().a3(0,0,new A.hq(),o)
n=u.H
a2=A.l(r,n)
m=b.$ti.i("O<1>")
l=A.v(new A.O(b,m),m.i("i.E"))
B.a.a4(l)
k=l.length
j=a1+b5.f
a3=a1+b5.e
a4=0
f=0
for(;f<l.length;l.length===k||(0,A.o)(l),++f){a5=l[f]
a6=b.h(0,a5)
a6.toString
a7=J.N(a6)
a7.N(a6,new A.hr(a0))
a8=new A.O(b,m).gp(0)
if(!a8.k())A.av(A.V())
if(a5!==a8.gm())a4+=j
if(a7.gl(a6)>1){for(a9=6.283185307179586,b0=0;b0<a7.gl(a6);b0=b1){b1=b0+1
if(b1<a7.gl(a6))b2=a0.$1(a7.h(a6,b1))
else{b3=a0.$1(a7.gA(a6))
if(typeof b3!=="number")return b3.Y()
b2=b3+6.283185307179586}b3=a0.$1(a7.h(a6,b0))
if(typeof b3!=="number")return A.aA(b3)
a9=Math.min(a9,b2-b3)}a4=Math.max(a4,a3/(2*Math.sin(a9/2)))}for(a6=a7.gp(a6);a6.k();){a7=a6.gm()
b3=q.h(0,a7)
b3.toString
a2.j(0,a7,new A.b(a4*Math.cos(a0.$1(a7))-b3.a/2,a4*Math.sin(a0.$1(a7))-b3.b/2))}}m=a2.$ti.i("E<2>")
l=m.i("h(i.E)")
k=m.i("i.E")
return A.aH(B.m,B.n,B.k,a2.aw(0,new A.hs(A.aT(new A.E(a2,m),l.a(new A.ht()),k,o).R(0,B.o),A.aT(new A.E(a2,m),l.a(new A.hu()),k,o).R(0,B.o)),r,n),q)}}
A.hm.prototype={
$2(a,b){var t
A.Q(a)
t=this.a.h(0,u.p.a(b).c)
t.toString
return a+t},
$S:21}
A.hn.prototype={
$1(a){var t=this.a.d.h(0,A.x(a))
t.toString
return J.c6(t)},
$S:0}
A.ho.prototype={
$2(a,b){var t
A.Q(a)
t=this.a.h(0,A.x(b))
t.toString
return a+t},
$S:41}
A.hp.prototype={
$0(){return A.e([],u.s)},
$S:15}
A.hl.prototype={
$1(a){var t=this.a
return t.h(0,a).a+t.h(0,a).b/2},
$S:13}
A.hq.prototype={
$2(a,b){var t,s
A.a5(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:29}
A.hr.prototype={
$2(a,b){var t
A.x(a)
A.x(b)
t=this.a
return J.cp(t.$1(a),t.$1(b))},
$S:10}
A.ht.prototype={
$1(a){return u.H.a(a).a},
$S:2}
A.hu.prototype={
$1(a){return u.H.a(a).b},
$S:2}
A.hs.prototype={
$2(a,b){return new A.D(A.x(a),u.H.a(b).G(0,new A.b(this.a,this.b)),u.d)},
$S:23}
A.bd.prototype={
gaL(){return!0},
a6(a){var t,s,r,q,p,o,n,m=this.a.am(a),l=a.c,k=new A.hw(this,l===B.d||l===B.f,m)
l=u.N
t=A.l(l,u.H)
for(s=m.a.gK(),s=s.gp(s),r=a.b;s.k();){q=s.gm()
p=q.a
q=q.b
o=r.h(0,p)
n=q.a
q=q.b
o=k.$1(new A.m(n,q,n+o.a,q+o.b))
t.j(0,p,new A.b(o.a,o.b))}l=A.l(l,u.z)
for(s=m.c.gK(),s=s.gp(s);s.k();){q=s.gm()
l.j(0,q.a,k.$1(q.b))}return A.aH(m.e,m.d,l,t,r)}}
A.hw.prototype={
$1(a){var t=this,s=t.b,r=t.a,q=s?r.c:r.b,p=s?r.b:r.c
if(q){s=t.c.b
s=s.a+s.c-a.c}else s=a.a
if(p){r=t.c.b
r=r.b+r.d-a.d}else r=a.b
return new A.m(s,r,s+(a.c-a.a),r+(a.d-a.b))},
$S:4}
A.be.prototype={
gaL(){return!0},
a6(a){var t,s,r,q,p,o,n,m,l,k=a.a,j=u.N,i=u.H,h=A.l(j,i)
for(t=k.a,s=t.length,r=0;r<s;++r){q=t[r]
h.j(0,q,new A.i2(this,k,q,a).$0())}t=A.l(j,u.Y)
for(s=new A.z(h,h.$ti.i("z<1,2>")).gp(0),p=a.b;s.k();){o=s.d
q=o.a
n=o.b
t.j(0,q,new A.aq(p.h(0,q).a+2*n.a,p.h(0,q).b+2*n.b))}m=this.a.am(a.d7(t))
j=A.l(j,i)
for(i=m.a.gK(),i=i.gp(i);i.k();){t=i.gm()
q=t.a
l=t.b
t=h.h(0,q)
j.j(0,q,new A.b(l.a+t.a,l.b+t.b))}return A.aH(m.e,m.d,m.c,j,p)}}
A.i2.prototype={
$0(){var t,s,r,q=this,p=q.b,o=q.c,n=p.d.h(0,o)
n.toString
n=J.ac(n)
p=p.e.h(0,o)
p.toString
t=q.a
s=q.d
r=t.d
o=r+Math.max(0,(Math.max(n,J.ac(p))-1)*t.c-s.c8(o))/2
t=r+t.b
p=s.c
return p===B.d||p===B.f?new A.b(o,t):new A.b(t,o)},
$S:17}
A.bi.prototype={
a6(b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this.a
if(b6<1)throw A.f(A.cq(b6,"leafColumns","Must be positive"))
t=b7.a.gc9()
s=t.bh()
b6=u.N
r=u.V
q=A.l(b6,r)
p=A.l(b6,r)
o=A.l(b6,u.a0)
for(n=A.u(s),m=n.i("S<1>"),l=new A.S(s,m),l=new A.J(l,l.gl(0),m.i("J<w.E>")),k=b7.b,j=b7.c,i=b7.e,h=t.e,m=m.i("w.E"),g=j===B.f;l.k();){f=l.d
if(f==null)f=m.a(f)
e=h.h(0,f)
e.toString
e=J.bD(e,new A.i9(),b6)
d=A.v(e,e.$ti.i("w.E"))
c=A.l(b6,r)
if(d.length!==0&&B.a.W(d,new A.ia(t)))b=this.cH(b7,d,c,q)
else{for(e=d.length,b=0,a=0;a0=d.length,a<a0;d.length===e||(0,A.o)(d),++a){a1=d[a]
c.j(0,a1,b)
a0=p.h(0,a1)
a0.toString
b+=a0+i}if(a0!==0)b-=i}e=j===B.d||g?k.h(0,f).a:k.h(0,f).b
a2=Math.max(e,b)
o.j(0,f,c.aw(0,new A.ib((a2-b)/2),b6,r))
p.j(0,f,a2)}a3=A.l(b6,r)
for(m=n.i("r(1)").a(new A.ic(t)),l=B.a.gp(s),n=new A.a9(l,m,n.i("a9<1>")),a4=0;n.k();){m=l.gm()
a3.j(0,m,a4)
m=p.h(0,m)
m.toString
a4+=m+i}n=u.S
a5=A.l(b6,n)
a6=A.l(n,r)
a7=A.l(b6,r)
for(m=s.length,l=t.d,i=u.p,a=0;a<s.length;s.length===m||(0,A.o)(s),++a){a8=s[a]
h=l.h(0,a8)
h.toString
h=A.ju(h,i)
a9=h==null?null:h.b
if(a9==null)b0=0
else{h=a5.h(0,a9)
h.toString
b0=h+1}a5.j(0,a8,b0)
if(!q.B(a8)){h=a6.h(0,b0)
if(h==null)h=0
f=j===B.d||g?k.h(0,a8).b:k.h(0,a8).a
a6.j(0,b0,Math.max(h,f))}}b1=A.l(n,r)
r=a6.$ti.i("O<1>")
r=A.v(new A.O(a6,r),r.i("i.E"))
B.a.a4(r)
n=r.length
m=b7.f
b2=0
a=0
for(;a<r.length;r.length===n||(0,A.o)(r),++a){b0=r[a]
b1.j(0,b0,b2)
h=a6.h(0,b0)
h.toString
b2+=h+m}b3=A.l(b6,u.H)
for(b6=s.length,r=b7.d,a=0;a<s.length;s.length===b6||(0,A.o)(s),++a){a8=s[a]
n=a3.h(0,a8)
n.toString
m=a5.h(0,a8)
m.toString
b4=q.h(0,a8)
h=l.h(0,a8)
h.toString
h=A.ju(h,i)
a9=h==null?null:h.b
if(b4==null){h=a6.h(0,m)
h.toString
f=j!==B.d
e=!f||g?k.h(0,a8).b:k.h(0,a8).a
m=b1.h(0,m)
m.toString
b2=m+(h-e)*r.c
if(a9!=null){m=a7.h(0,a9)
if(m==null)m=0
a7.j(0,a9,Math.max(m,b2+(!f||g?k.h(0,a8).b:k.h(0,a8).a)))}}else{m=a7.h(0,a9)
m.toString
b2=m+b4}m=p.h(0,a8)
m.toString
h=j!==B.d
m=n+(m-(!h||g?k.h(0,a8).a:k.h(0,a8).b))/2
b3.j(0,a8,!h||g?new A.b(m,b2):new A.b(b2,m))
for(m=o.h(0,a8),m=new A.an(m,m.r,m.e,A.k(m).i("an<1,2>"));m.k();){b5=m.d
a3.j(0,b5.a,n+b5.b)}}return A.aH(B.m,B.n,B.k,b3,k)},
cH(a9,b0,b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8
u.a.a(b0)
t=u.a0
t.a(b1)
t.a(b2)
t=b0.length
s=Math.min(this.a,t)
r=t>s
q=A.ak(s,0,!1,u.V)
for(t=u.N,p=A.fE(b0,0,t),o=J.C(p.a),n=p.b,p=new A.ax(o,n,A.k(p).i("ax<1>")),m=a9.b,l=a9.c,k=l===B.f,l=l!==B.d;p.k();){j=p.c
j=j>=0?new A.G(n+j,o.gm()):A.av(A.V())
i=j.b
h=B.c.T(j.a,s)
if(!(h>=0&&h<s))return A.a(q,h)
j=q[h]
g=!l||k?m.h(0,i).a:m.h(0,i).b
B.a.j(q,h,Math.max(j,g))}f=r&&s===2
if(f)B.a.aN(q,0,2,B.a.R(q,B.p))
e=a9.e
d=f?e*2:e
c=s>2?a9.f:e
b=r&&s===1?e:0
for(p=A.u(b0),o=p.c,p=p.i("a4<1>"),n=a9.gdm(),j=a9.d.c,a=c,a0=0;g=a0*s,g<b0.length;++a0){a1=new A.a4(b0,g,null,p)
a1.aa(b0,g,null,o)
a2=a1.dv(0,s).aA(0)
a1=A.u(a2)
a3=new A.a0(a2,a1.i("h(1)").a(n),a1.i("a0<1,h>")).R(0,B.p)
for(g=A.fE(a2,0,t),a1=J.C(g.a),a4=g.b,g=new A.ax(a1,a4,A.k(g).i("ax<1>")),a5=a0>0,a6=b;g.k();){a7=g.c
a7=a7>=0?new A.G(a4+a7,a1.gm()):A.av(A.V())
h=a7.a
i=a7.b
if(!(h>=0&&h<s))return A.a(q,h)
a7=q[h]
a8=!l||k?m.h(0,i).a:m.h(0,i).b
b1.j(0,i,f&&h===0?a6+(a7-a8):a6)
if(a5)b2.j(0,i,a+(a3-(!l||k?m.h(0,i).b:m.h(0,i).a))*j)
a6+=q[h]+d}if(a5)a+=a3+c}return b+B.a.a3(q,0,new A.i8(),u.o)+d*(s-1)}}
A.i9.prototype={
$1(a){return u.p.a(a).c},
$S:11}
A.ia.prototype={
$1(a){var t=this.a.e.h(0,A.x(a))
t.toString
return J.c6(t)},
$S:0}
A.ib.prototype={
$2(a,b){return new A.D(A.x(a),A.a5(b)+this.a,u.fm)},
$S:43}
A.ic.prototype={
$1(a){var t=this.a.d.h(0,A.x(a))
t.toString
return J.c6(t)},
$S:0}
A.i8.prototype={
$2(a,b){return A.a6(a)+A.a5(b)},
$S:44}
A.P.prototype={}
A.aj.prototype={}
A.f4.prototype={
bh(){var t,s,r,q,p,o,n,m,l,k,j=null,i=A.l(u.N,u.S)
for(t=this.a,s=t.length,r=this.d,q=0;q<s;++q){p=t[q]
o=r.h(0,p)
o.toString
i.j(0,p,J.ac(o))}r=A.u(t)
o=r.i("r(1)").a(new A.fe(i))
n=new A.cI(A.ak(A.m2(j),j,!1,u.dk),u.ha)
n.u(0,new A.R(t,o,r.i("R<1>")))
m=A.e([],u.s)
for(t=this.e;!n.gt(0);){r=n.b
if(r===n.c)A.av(A.V());++n.d
o=n.a
if(!(r<o.length))return A.a(o,r)
l=o[r]
if(l==null)l=A.x(l)
B.a.j(o,r,j)
n.b=(n.b+1&n.a.length-1)>>>0
B.a.n(m,l)
r=t.h(0,l)
r.toString
r=J.C(r)
while(r.k()){o=r.gm().c
k=i.h(0,o)
k.toString
i.j(0,o,k-1)
if(i.h(0,o)===0)n.aG(o)}}if(m.length!==s)throw A.f(A.H("Ancestry contains a cycle involving "+i.gH().dz(0,new A.ff(i)).be(0,", ")+".",j))
return m},
bf(){var t,s,r,q,p,o,n,m,l,k=u.N,j=u.S,i=A.l(k,j)
for(t=this.bh(),s=t.length,r=this.d,q=0;q<t.length;t.length===s||(0,A.o)(t),++q){p=t[q]
o=r.h(0,p)
o.toString
o=J.C(o)
n=1
while(o.k()){m=i.h(0,o.gm().b)
m.toString
l=m+1
if(l>n)n=l}i.j(0,p,n)}return A.bo(i,k,j)},
gc9(){var t,s=this,r=s.r
if(r===$){t=s.cB()
s.r!==$&&A.nK()
s.r=t
r=t}return r},
cB(){var t,s,r,q,p,o,n=this,m=u.N,l=A.l(m,u.p),k=A.l(m,m),j=new A.fb(k)
for(t=n.b,s=t.length,r=0;r<s;++r){q=t[r]
p=q.c
if(l.B(p))continue
o=j.$1(q.b)
if(o===p)continue
l.j(0,p,q)
k.j(0,p,o)}if(l.a===s)return n
m=A.aC(m)
for(s=new A.ae(l,l.r,l.e,l.$ti.i("ae<2>"));s.k();)m.n(0,s.d.a)
s=A.u(t)
return A.dE(new A.R(t,s.i("r(1)").a(new A.fa(m)),s.i("R<1>")),n.c,n.a)},
bi(a){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=A.l(j,u.R)
for(t=this.c,s=t.length,r=0;r<s;++r){q=t[r]
i.j(0,q.a,q)}if(!i.B(a))throw A.f(A.H("Unknown group "+a,null))
p=A.aC(j)
o=A.e([a],u.s)
for(s=A.u(t),n=s.i("r(1)"),m=s.i("R<1>"),l=s.i("d(1)"),s=s.i("ap<1,d>"),k=0;k<o.length;++k){p.u(0,i.h(0,o[k]).e)
B.a.u(o,new A.ap(new A.R(t,n.a(new A.fc(o,k)),m),l.a(new A.fd()),s))}return A.kr(p,j)}}
A.f5.prototype={
$1(a){return A.x(a).length===0},
$S:0}
A.f6.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.f7.prototype={
$1(a){return u.R.a(a).c===this.a.a},
$S:8}
A.f8.prototype={
$2(a,b){return new A.D(A.x(a),A.af(u.c.a(b),u.p),u.bz)},
$S:30}
A.f9.prototype={
$2(a,b){return new A.D(A.x(a),A.af(u.c.a(b),u.p),u.bz)},
$S:30}
A.fe.prototype={
$1(a){return this.a.h(0,A.x(a))===0},
$S:0}
A.ff.prototype={
$1(a){var t=this.a.h(0,A.x(a))
t.toString
return t>0},
$S:0}
A.fb.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.B(s);s=r){r=t.h(0,s)
r.toString}for(;a!==s;a=r){r=t.h(0,a)
r.toString
t.j(0,a,s)}return s},
$S:14}
A.fa.prototype={
$1(a){return this.a.D(0,u.p.a(a).a)},
$S:9}
A.fc.prototype={
$1(a){var t,s
u.R.a(a)
t=this.a
s=this.b
if(!(s<t.length))return A.a(t,s)
return a.c===t[s]},
$S:8}
A.fd.prototype={
$1(a){return u.R.a(a).a},
$S:46}
A.jm.prototype={
$1(a){var t,s
A.x(a)
t=this.a
s=this.b
if(t.h(0,a).length>s){t=t.h(0,a)
if(!(s<t.length))return A.a(t,s)
s=t[s].E(0,this.c)
t=s}else t=!1
return t},
$S:0}
A.jn.prototype={
$1(a){var t
u.z.a(a)
t=this.a.b
return this.b?a.ga2().b<t.b:a.ga2().a<t.a},
$S:6}
A.jo.prototype={
$1(a){var t,s
A.x(a)
t=this.a
s=A.e([t.b,this.b],u.g)
t=A.v(t.a,u.z)
B.a.u(t,this.c.h(0,a).c)
return A.a2(s,t)},
$S:0}
A.jp.prototype={
$1(a){var t,s,r=this
A.x(a)
if(r.b.h(0,a).b){t=r.c.h(0,a)
t.toString
s=A.v(r.a.a,u.z)
B.a.u(s,r.d.h(0,a).c)
t=A.a2(t,s)}else t=!1
return t},
$S:0}
A.en.prototype={}
A.cs.prototype={}
A.dy.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.dy&&A.as(b)===A.as(this)&&b.a===this.a&&b.b==this.b},
gC(a){return A.aD(A.as(this),this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
cf(d6,d7,d8,d9,e0,e1,e2,e3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=null
u.D.a(e3)
u.W.a(e2)
u.q.a(d6)
u.u.a(d7)
t=d4.a
s=!0
if(isFinite(t))if(!(t<0)){s=d4.b
if(s!=null)s=!isFinite(s)||s<0||s>1
else s=!1
s=s||e3.a===0}if(s)throw A.f(A.H("Invalid branch routing request",d5))
r=d8===B.d||d8===B.f
s=A.k(e3)
if(new A.E(e3,s.i("E<2>")).W(0,new A.eF(r,e0))){q=new A.eK(r)
p=new A.eP(q)
t=q.$1(d9)
o=p.$1(e0)
n=u.N
m=A.l(n,u.z)
for(s=new A.z(e3,s.i("z<1,2>")).gp(0);s.k();){l=s.d
m.j(0,l.a,p.$1(l.b))}s=u.H
k=A.l(n,s)
for(j=new A.z(e2,A.k(e2).i("z<1,2>")).gp(0);j.k();){l=j.d
k.j(0,l.a,q.$1(l.b))}j=A.u(d6)
i=j.i("a0<1,m>")
j=A.v(new A.a0(d6,j.i("m(1)").a(p),i),i.i("w.E"))
i=A.u(d7)
h=i.i("a0<1,j<b>>")
i=A.v(new A.a0(d7,i.i("j<b>(1)").a(new A.eG(q)),h),h.i("w.E"))
g=d4.cf(j,i,d8,t,o,e1,k,m)
t=g.a
o=A.u(t)
m=o.i("a0<1,b>")
t=A.v(new A.a0(t,o.i("b(1)").a(q),m),m.i("w.E"))
o=g.b
m=A.u(o)
k=m.i("a0<1,b>")
o=A.v(new A.a0(o,m.i("b(1)").a(q),k),k.i("w.E"))
m=u.i
k=A.l(n,m)
for(j=g.c.gK(),j=j.gp(j);j.k();){i=j.gm()
h=i.a
i=J.bD(i.b,q,s)
i=A.v(i,i.$ti.i("w.E"))
k.j(0,h,i)}n=A.l(n,m)
for(m=g.d.gK(),m=m.gp(m);m.k();){j=m.gm()
i=j.a
j=J.bD(j.b,q,s)
j=A.v(j,j.$ti.i("w.E"))
n.j(0,i,j)}return A.eo(g.e,k,o,n,t)}f=new A.eI(r)
e=new A.eL(r)
d=new A.eO(r)
c=new A.eM(r)
b=new A.eJ(r)
o=u.N
n=u.H
m=A.l(o,n)
for(s=s.i("z<1,2>"),k=new A.z(e3,s).gp(0);k.k();){l=k.d
j=l.a
i=e2.h(0,j)
if(i==null){i=l.b
h=i.a
a=i.b
i=r?new A.b((h+i.c)/2,a):new A.b(h,(a+i.d)/2)}m.j(0,j,i)}k=e.$1(d9)
j=b.$1(e0)
a0=Math.max(A.cn(k),A.cn(j))
j=m.$ti.i("E<2>")
k=u.V
i=j.i("h(i.E)")
h=j.i("i.E")
a1=A.aT(new A.E(m,j),i.a(e),h,k).R(0,B.o)
a2=Math.min(t,Math.max(0,a1-a0)/2)
a3=a0+a2
a4=a1-a2
a=a4>=a3
if(a&&d4.b!=null){a5=d4.b
a5.toString
a6=a3+(a4-a3)*a5}else a6=a3
a5=u.n
a7=A.e([f.$1(d9)],a5)
i.a(f)
B.a.u(a7,A.aT(new A.E(m,j),f,h,k))
a8=B.a.R(a7,B.o)
a7=A.e([f.$1(d9)],a5)
B.a.u(a7,A.aT(new A.E(m,j),f,h,k))
a9=B.a.R(a7,B.p)
b0=new A.eE(d6)
b1=new A.eN(b0,d9,d,f,a8,a9)
b2=A.aS([a6],k)
if(a&&!b1.$1(a6)){b2.u(0,A.e([a3,a4],a5))
for(k=d6.length,b3=0;b3<d6.length;d6.length===k||(0,A.o)(d6),++b3){p=d6[b3]
j=c.$1(p)
if(typeof j!=="number")return j.G()
i=b.$1(p)
if(typeof i!=="number")return i.Y()
i=[j-t,i+t]
b4=0
for(;b4<2;++b4){b5=i[b4]
if(b5>=a3&&b5<=a4)b2.n(0,b5)}}}b6=A.v(b2,b2.$ti.c)
B.a.N(b6,new A.eH(a6))
t=b6.length
b3=0
for(;;){if(!(b3<b6.length)){b7=a6
b8=!1
break}b9=b6[b3]
if(b1.$1(b9)){b7=b9
b8=!0
break}b6.length===t||(0,A.o)(b6);++b3}c0=d5
if(!b8){t=b6.length
k=d9.a
j=d9.b
i=k+0
h=j+0
a=u.g
b3=0
for(;;){if(!(b3<b6.length)){b8=!1
break}A:{b9=b6[b3]
c1=d.$2(f.$1(d9),b9)
if(!b0.$1(A.e([d.$2(a8,b9),d.$2(a9,b9)],a)))break A
a5=c1.a
a7=c1.b
c2=e1.a7(new A.a8(new A.m(k,j,i,h),new A.m(a5,a7,a5+0,a7+0),d8,!1,!1,0,0,1,0,1,d9,c1,d6,d7,B.i)).a
if(b0.$1(c2)){c0=c2
b7=b9
b8=!0
break}}b6.length===t||(0,A.o)(b6);++b3}}t=c0==null
if(t){c3=d4.cX(b0,m,b7,d9,e3,r)
if(c3!=null)return c3}c4=d.$2(f.$1(d9),b7)
c5=t?A.e([d9,c4],u.g):c0
c6=A.e([d.$2(a8,b7),d.$2(a9,b7)],u.g)
t=u.i
c7=A.l(o,t)
c8=A.l(o,t)
c9=A.l(o,u.k)
for(t=new A.z(e3,s).gp(0);t.k();){d0=t.d
o=d0.a
k=m.h(0,o)
k.toString
d1=d.$2(f.$1(k),b7)
k=d1.a
j=d1.b
c9.j(0,o,new A.a8(new A.m(k,j,k+0,j+0),d0.b,d8,!1,!1,0,0,1,0,1,d1,m.h(0,o),d6,d7,B.i))}d2=e1.ah(c9)
for(t=new A.z(e3,s).gp(0),s=c4.a,o=c4.b,d3=b8;t.k();){k=t.d.a
j=m.h(0,k)
j.toString
d1=d.$2(f.$1(j),b7)
j=d2.h(0,k).a
c7.j(0,k,j)
i=A.v(c5,n)
if(!(s===d1.a&&o===d1.b))i.push(d1)
h=A.u(j)
a=new A.a4(j,1,d5,h.i("a4<1>"))
a.aa(j,1,d5,h.c)
B.a.u(i,a)
c8.j(0,k,i)
d3=d3&&b0.$1(j)}return A.eo(d3,c7,c6,c8,c5)},
cX(b5,b6,b7,b8,b9,c0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
u.D.a(b9)
u.W.a(b6)
u.ai.a(b5)
t=new A.ex(c0)
s=new A.eB(c0)
r=new A.eD(c0)
q=new A.eC(s)
p=new A.ey(s)
o=new A.eA(t)
n=new A.ez(t)
m=A.k(b6)
if(!new A.z(b6,m.i("z<1,2>")).P(0,new A.es(this,t,s,b9,o,n,q,b7,p))||new A.z(b9,A.k(b9).i("z<1,2>")).P(0,new A.et(b6,c0)))return null
l=A.k(b9)
k=l.i("E<2>")
j=A.v(new A.E(b9,k),k.i("i.E"))
B.a.N(j,new A.eu(o))
k=o.$1(B.a.gA(j))
i=this.a
if(typeof k!=="number")return k.G()
h=A.e([k-i],u.n)
g=n.$1(B.a.gA(j))
for(k=j.length,f=0;f<j.length;j.length===k||(0,A.o)(j),++f){e=j[f]
d=o.$1(e)
if(typeof d!=="number")return d.Z()
if(d>g){d=o.$1(e)
if(typeof d!=="number")return A.aA(d)
B.a.n(h,(g+d)/2)}g=Math.max(g,A.cn(n.$1(e)))}B.a.n(h,g+i)
c=t.$1(b8)
B.a.N(h,new A.ev(c))
b=new A.eq(s,b8,r,c,b7,b5)
for(k=h.length,i=l.i("an<1,2>"),d=u.g,a=u.N,a0=u.i,f=0;f<h.length;h.length===k||(0,A.o)(h),++f){a1=h[f]
a2=A.l(a,a0)
for(a3=new A.an(b9,b9.r,b9.e,i);a3.k();){a4=a3.d
a5=a4.a
e=a4.b
a4=(e.a+e.c)/2
a6=(e.b+e.d)/2
a7=r.$2(a1,s.$1(new A.b(a4,a6)))
a8=o.$1(e)
if(typeof a8!=="number")return a8.Z()
a8=a8>a1?o.$1(e):n.$1(e)
a2.j(0,a5,A.e([a7,r.$2(a8,s.$1(new A.b(a4,a6)))],d))}a9=b.$2(a1,a2)
if(a9!=null)return a9}l=l.i("z<1,2>")
b0=A.v(new A.z(b9,l),l.i("i.E"))
B.a.N(b0,new A.ew(q))
b1=A.l(a,u.V)
for(l=b0.length,b2=b7,b3=1/0,f=0;f<b0.length;b0.length===l||(0,A.o)(b0),++f){k=b0[f]
e=k.b
i=q.$1(e)
if(typeof i!=="number")return i.Z()
if(i>b3){i=q.$1(e)
if(typeof i!=="number")return A.aA(i)
b2=(b3+i)/2
b3=p.$1(e)}b3=b3==1/0||b3==-1/0?p.$1(e):Math.max(b3,A.cn(p.$1(e)))
b1.j(0,k.a,b2)}for(l=h.length,m=m.i("an<1,2>"),f=0;f<h.length;h.length===l||(0,A.o)(h),++f){a1=h[f]
k=A.l(a,a0)
for(i=new A.an(b6,b6.r,b6.e,m);i.k();){a2=i.d
a5=a2.a
b4=a2.b
a2=b1.h(0,a5)
a2.toString
a2=A.e([r.$2(a1,a2)],d)
if(!J.aa(t.$1(b4),a1)){a3=t.$1(b4)
a4=b1.h(0,a5)
a4.toString
a2.push(r.$2(a3,a4))}a2.push(b4)
k.j(0,a5,a2)}a9=b.$2(a1,k)
if(a9!=null)return a9}return null}}
A.eF.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.ga2().b<t.ga2().b:a.ga2().a<t.ga2().a},
$S:6}
A.eK.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
s=a.b
return this.a?new A.b(t,-s):new A.b(-t,s)},
$S:18}
A.eP.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return A.bT(t.$1(new A.b(a.a,a.b)),t.$1(new A.b(a.c,a.d)))},
$S:4}
A.eG.prototype={
$1(a){var t=J.bD(u.i.a(a),this.a,u.H)
t=A.v(t,t.$ti.i("w.E"))
return t},
$S:48}
A.eI.prototype={
$1(a){u.H.a(a)
return this.a?a.a:a.b},
$S:2}
A.eL.prototype={
$1(a){u.H.a(a)
return this.a?a.b:a.a},
$S:2}
A.eO.prototype={
$2(a,b){return this.a?new A.b(a,b):new A.b(b,a)},
$S:32}
A.eM.prototype={
$1(a){return this.a?a.b:a.a},
$S:3}
A.eJ.prototype={
$1(a){return this.a?a.d:a.c},
$S:3}
A.eE.prototype={
$1(a){return A.a2(u.i.a(a),this.a)},
$S:34}
A.eN.prototype={
$1(a){var t=this,s=t.a,r=t.b,q=t.c,p=u.g
return s.$1(A.e([r,q.$2(t.d.$1(r),a)],p))&&s.$1(A.e([q.$2(t.e,a),q.$2(t.f,a)],p))},
$S:5}
A.eH.prototype={
$2(a,b){var t,s
A.a5(a)
A.a5(b)
t=this.a
s=B.e.L(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.e.L(a,b)},
$S:19}
A.ex.prototype={
$1(a){return this.a?a.a:a.b},
$S:2}
A.eB.prototype={
$1(a){return this.a?a.b:a.a},
$S:2}
A.eD.prototype={
$2(a,b){return this.a?new A.b(a,b):new A.b(b,a)},
$S:32}
A.eC.prototype={
$1(a){return this.a.$1(new A.b(a.a,a.b))},
$S:3}
A.ey.prototype={
$1(a){return this.a.$1(new A.b(a.c,a.d))},
$S:3}
A.eA.prototype={
$1(a){return this.a.$1(new A.b(a.a,a.b))},
$S:3}
A.ez.prototype={
$1(a){return this.a.$1(new A.b(a.c,a.d))},
$S:3}
A.es.prototype={
$1(a){var t,s,r=this
u.d.a(a)
t=a.b
s=r.d
return new A.z(s,A.k(s).i("z<1,2>")).P(0,new A.ep(r.a,a,r.e,r.b.$1(t),r.f,r.r,r.w,r.x,r.c.$1(t)))},
$S:40}
A.ep.prototype={
$1(a){var t,s,r,q,p,o=this
u.l.a(a)
t=!1
if(a.a!==o.b.a){s=a.b
r=o.c.$1(s)
q=o.a.a
if(typeof r!=="number")return r.G()
p=o.d
if(r-q<p){r=o.e.$1(s)
if(typeof r!=="number")return r.Y()
if(r+q>p){r=o.f.$1(s)
if(typeof r!=="number")return r.dE()
if(r>=o.r){t=o.w.$1(s)
if(typeof t!=="number")return t.dF()
t=t<=o.x}}}}return t},
$S:36}
A.et.prototype={
$1(a){var t,s
u.l.a(a)
t=this.a.h(0,a.a)
s=a.b
return!J.aa(t,this.b?s.gci():s.gc4())},
$S:36}
A.eu.prototype={
$2(a,b){var t=u.z
t.a(a)
t.a(b)
t=this.a
return J.cp(t.$1(a),t.$1(b))},
$S:55}
A.ev.prototype={
$2(a,b){var t,s
A.a5(a)
A.a5(b)
t=this.a
s=B.e.L(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.e.L(a,b)},
$S:19}
A.eq.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=this
u.by.a(b)
t=A.k(b)
s=t.i("E<2>")
r=A.aT(new A.E(b,s),s.i("h(i.E)").a(new A.er(h.a)),s.i("i.E"),u.V).R(0,B.p)
q=h.c
p=h.d
o=h.e
n=u.g
m=A.e([h.b,q.$2(p,o)],n)
if(a!==p)m.push(q.$2(a,o))
l=A.e([q.$2(a,o),q.$2(a,r)],n)
q=h.f
if(!q.$1(m)||!q.$1(l)||!new A.E(b,s).W(0,q))return null
s=A.l(u.N,u.i)
for(t=new A.z(b,t.i("z<1,2>")).gp(0),q=u.H;t.k();){p=t.d
k=p.a
j=p.b
p=A.v(m,q)
o=J.N(j)
n=o.gA(j)
i=B.a.gv(m)
if(!(n.a===i.a&&n.b===i.b))p.push(o.gA(j))
B.a.u(p,o.a0(j,1))
s.j(0,k,p)}return A.eo(!0,b,l,s,m)},
$S:56}
A.er.prototype={
$1(a){return this.a.$1(J.el(u.i.a(a)))},
$S:20}
A.ew.prototype={
$2(a,b){var t=u.l
t.a(a)
t.a(b)
t=this.a
return J.cp(t.$1(a.b),t.$1(b.b))},
$S:58}
A.cz.prototype={
gaz(){return this.a.a},
E(a,b){if(b==null)return!1
return b instanceof A.cz&&A.as(b)===A.as(this)&&b.a.E(0,this.a)},
gC(a){return A.aD(A.as(this),this.a,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
a7(a){var t=this.bB(a)
return t==null?this.bs(a,this.a.a7(a.ac(u.u.a(A.ba(B.l))))):t},
ah(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3
u.x.a(a4)
t=u.N
s=A.l(t,u.d1)
for(r=A.k(a4).i("z<1,2>"),q=new A.z(a4,r).gp(0);q.k();){p=q.d
s.j(0,p.a,this.bB(p.b))}q=A.aC(u.H)
for(p=new A.z(a4,r).gp(0),o=this.a;p.k();){n=p.d
m=n.a
l=n.b
if(s.h(0,m)==null)for(n=[o.X(l).a,o.X(l).b],k=0;k<2;++k)q.n(0,n[k])}p=A.e([],u.t)
for(n=new A.z(a4,r).gp(0),j=u.g;n.k();){i=n.d
m=i.a
l=i.b
h=s.h(0,m)
if(h instanceof A.a3){g=h.a
i=!q.D(0,B.a.gA(g))&&!q.D(0,B.a.gv(g))}else i=!1
if(i){f=o.X(l)
e=f.a
d=f.b
i=e.a
c=d.a
b=e.b
a=d.b
a0=(i+c)/2
a1=(b+a)/2
p.push(A.aW(e,l.a,l.c,!0).a===0?A.e([e,new A.b(i,a1),new A.b(c,a1),d],j):A.e([e,new A.b(a0,b),new A.b(a0,a),d],j))}}a2=A.ba(p)
q=A.l(t,u.k)
for(p=new A.z(a4,r).gp(0),n=u.u;p.k();){j=p.d
m=j.a
l=j.b
if(s.h(0,m)==null)q.j(0,m,l.ac(n.a(a2)))}a3=o.ah(q)
t=A.l(t,u.M)
for(r=new A.z(a4,r).gp(0);r.k();){q=r.d
m=q.a
l=q.b
q=s.h(0,m)
if(q==null){q=a3.h(0,m)
q.toString
q=this.bs(l,q)}t.j(0,m,q)}return t},
bB(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
if(a0.d||a0.e)return null
t=this.a
s=t.X(a0)
r=s.a
q=s.b
p=a0.a
o=a0.c
n=A.aW(r,p,o,!0)
m=a0.b
l=A.aW(q,m,o,!1)
k=Math.min(10,Math.sqrt(q.G(0,r).ga9())/6)
o=u.g
j=A.e([r.Y(0,n.ai(0,k))],o)
B.a.u(j,a0.ax)
j.push(q.Y(0,l.ai(0,k)))
i=new A.f3(n,j,l)
h=A.e([r,B.a.gA(j)],o)
for(o=u.H,g=1;g<j.length;++g){f=g-1
e=j[f]
f=o.a(i.$1(f))
if(!(g<j.length))return A.a(j,g)
d=j[g]
c=o.a(i.$1(g))
if(!(g<j.length))return A.a(j,g)
A.k6(h,new A.b(e.a+f.a,e.b+f.b),new A.b(d.a-c.a,d.b-c.b),j[g])}B.a.n(h,q)
j=u.T
f=A.e([],j)
for(e=a0.as,d=e.length,t=t.a/4,b=0;b<e.length;e.length===d||(0,A.o)(e),++b){a=e[b]
if(!a.E(0,p)&&!a.E(0,m))f.push(new A.m(a.a-t,a.b-t,a.c+t,a.d+t))}t=A.e([p,m],j)
B.a.u(t,f)
return A.a2(h,t)?new A.a3(A.af(h,o),!0):null},
bs(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a1.a,a=A.e([a0.a,a0.b],u.T)
B.a.u(a,a0.as)
t=A.e([B.a.gA(b)],u.g)
s=new A.f0(b)
for(r=b.length-1,q=u.H,p=1;p<r;p=k){o={}
n=b[p]
m=new A.f2(n)
l=o.a=Math.min(A.cn(s.$1(p)),56)
k=p+1
o.b=Math.min(A.cn(s.$1(k)),56)
j=new A.f_(o,m,b,p)
i=new A.f1(o,m,b,p)
for(;;){if(!(l>1&&!A.ng(j.$0(),n,i.$0(),a)))break
l=o.a/=2
o.b/=2}if(o.a<=1){B.a.n(t,n)
continue}B.a.n(t,j.$0())
l=j.$0()
h=q.a(j.$0())
g=n.a
f=n.b
e=l.a
l=l.b
d=i.$0()
c=q.a(i.$0())
A.k6(t,new A.b(e+(g-h.a)*0.6666666666666666,l+(f-h.b)*0.6666666666666666),new A.b(d.a+(g-c.a)*0.6666666666666666,d.b+(f-c.b)*0.6666666666666666),i.$0())}B.a.n(t,B.a.gv(b))
return new A.a3(A.af(t,q),a1.b)}}
A.f3.prototype={
$1(a){var t,s,r,q,p=this
A:{if(0===a){t=p.a
s=p.b
if(1>=s.length)return A.a(s,1)
t=t.ai(0,A.k7(s[1].G(0,s[0]),t))
break A}t=p.b
s=t.length
if(a===s-1){r=p.c
q=a-1
if(!(q>=0&&q<s))return A.a(t,q)
q=t[q]
if(!(a>=0&&a<s))return A.a(t,a)
r=new A.b(-r.a,-r.b).ai(0,A.k7(q.G(0,t[a]),r))
t=r
break A}r=a+1
if(!(r>=0&&r<s))return A.a(t,r)
r=t[r]
q=a-1
if(!(q>=0&&q<s))return A.a(t,q)
q=r.G(0,t[q]).aB(0,6)
t=q
break A}return t},
$S:59}
A.f0.prototype={
$1(a){var t,s,r,q=this.a,p=q.length
if(!(a<p))return A.a(q,a)
t=q[a]
s=a-1
if(!(s>=0&&s<p))return A.a(q,s)
r=Math.sqrt(t.G(0,q[s]).ga9())
q=a===1||a===p-1
p=r/2
return q?r-Math.min(10,p):p},
$S:60}
A.f2.prototype={
$2(a,b){var t=this.a
return t.Y(0,a.G(0,t).aB(0,Math.sqrt(a.G(0,t).ga9())).ai(0,b))},
$S:61}
A.f_.prototype={
$0(){var t=this,s=t.c,r=t.d-1
if(!(r>=0&&r<s.length))return A.a(s,r)
return t.b.$2(s[r],t.a.a)},
$S:17}
A.f1.prototype={
$0(){var t=this,s=t.c,r=t.d+1
if(!(r<s.length))return A.a(s,r)
return t.b.$2(s[r],t.a.b)},
$S:17}
A.bb.prototype={
ar(){return"PortSide."+this.b}}
A.a8.prototype={
bA(a,b,c){var t,s,r,q=this
u.fO.a(a)
t=b==null?q.r:b
s=c==null?q.x:c
r=a==null?q.at:a
return new A.a8(q.a,q.b,q.c,q.d,q.e,q.f,t,q.w,s,q.y,q.z,q.Q,q.as,r,q.ax)},
ac(a){return this.bA(a,null,null)},
bz(a,b){return this.bA(null,a,b)}}
A.a3.prototype={}
A.bp.prototype={
gaz(){return 12},
ah(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.x.a(a)
t=A.l(u.N,u.M)
s=A.k(a)
r=A.jT(new A.E(a,s.i("E<2>")))
q=r==null
p=q?A.ba(B.l):A.jy(r)
s=s.i("O<1>")
s=A.v(new A.O(a,s),s.i("i.E"))
B.a.a4(s)
o=s.length
n=u.u
m=u.i
l=0
for(;l<s.length;s.length===o||(0,A.o)(s),++l){k=s[l]
j=a.h(0,k)
j.toString
if(q){n.a(p)
i=A.v(j.at,m)
B.a.u(i,p)
j=j.ac(n.a(i))}else j=j.ac(n.a(p))
h=this.a7(j)
t.j(0,k,h)
p.n(0,h.a)}return t}}
A.jh.prototype={
$1(a){return u.C.a(a).a.a},
$S:37}
A.ji.prototype={
$1(a){return u.C.a(a).b.a},
$S:37}
A.jj.prototype={
$1(a){A.a5(a)
return a>=this.a&&a<=this.b},
$S:5}
A.jk.prototype={
$2(a,b){var t,s
A.a5(a)
A.a5(b)
t=this.a
s=B.e.L(Math.abs(a-t),Math.abs(b-t))
return s===0?B.e.L(a,b):s},
$S:19}
A.jl.prototype={
$1(a){return A.a2(u.i.a(a),this.a)},
$S:34}
A.dI.prototype={}
A.dH.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.dH&&b.a===this.a&&b.b===this.b},
gC(a){return A.aD(this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
dr(a1,a2,a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
u.ac.a(a3)
u.D.a(a1)
t=a0.a
s=!0
if(isFinite(t))if(!(t<=0)){s=a0.b
s=!isFinite(s)||s<=0||!isFinite(a2)||a2<0}if(s)throw A.f(A.H("Invalid group boundary routing settings",null))
s=u.N
r=A.l(s,u.R)
for(q=a3.length,p=0;p<a3.length;a3.length===q||(0,A.o)(a3),++p){o=a3[p]
r.j(0,o.a,o)}n=new A.fr(a3,r)
m=n.$1(a4)
l=n.$1(a6)
k=A.l(s,u.i)
j=new A.ft(a1,k)
s=u.g
r=A.e([],s)
for(q=m.length,i=J.N(l),p=0;p<m.length;m.length===q||(0,A.o)(m),++p){h=m[p]
if(!i.D(l,h))r.push(j.$2(h,a7))}s=A.e([],s)
for(q=A.u(l).i("S<1>"),i=new A.S(l,q),i=new A.J(i,i.gl(0),q.i("J<w.E>")),g=J.N(m),q=q.i("w.E");i.k();){f=i.d
if(f==null)f=q.a(f)
if(!g.D(m,f))s.push(j.$2(f,a5))}e=A.e([],u.T)
d=Math.max(a0.b/2,a2+t+1)
for(t=a3.length,p=0;p<a3.length;a3.length===t||(0,A.o)(a3),++p){c=a3[p]
b=a1.h(0,c.a)
if(b==null||b.c-b.a<=0||b.d-b.b<=0)continue
q=new A.fu(a0,k,c,d,e)
i=b.b
g=b.a
f=b.c
q.$4(!0,i,g,f)
a=b.d
q.$4(!0,a,g,f)
q.$4(!1,g,i,a)
q.$4(!1,f,i,a)}return new A.dI(r,s,e)}}
A.fr.prototype={
$1(a){var t,s,r=this.a,q=A.u(r),p=q.i("R<1>"),o=A.v(new A.R(r,q.i("r(1)").a(new A.fs(a)),p),p.i("i.E"))
if(o.length>1)throw A.f(A.H("Node belongs to multiple direct containers",null))
t=A.e([],u.s)
r=A.ju(o,u.R)
s=r==null?null:r.a
for(r=this.b;s!=null;){if(B.a.D(t,s)||!r.B(s))throw A.f(A.H("Invalid group hierarchy",null))
B.a.n(t,s)
s=r.h(0,s).c}return t},
$S:63}
A.fs.prototype={
$1(a){return u.R.a(a).e.a.D(0,this.a)},
$S:8}
A.ft.prototype={
$2(a,b){var t,s,r,q,p,o=this.a.h(0,a)
if(o==null||o.gt(0))throw A.f(A.H("Missing container bounds for "+a,null))
t=b.G(0,o.ga2())
s=Math.max(Math.abs(t.a)/((o.c-o.a)/2),Math.abs(t.b)/((o.d-o.b)/2))
r=s===0?o.gc5():o.ga2().Y(0,t.aB(0,s))
q=this.b
p=q.h(0,a)
if(p==null){p=A.e([],u.g)
q.j(0,a,p)
q=p}else q=p
B.a.n(q,r)
return r},
$S:64}
A.fu.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m=this,l={},k=A.e([],u.fD),j=m.b.h(0,m.c.a)
if(j==null)j=B.i
t=j.length
s=m.d
r=0
for(;r<j.length;j.length===t||(0,A.o)(j),++r){q=j[r]
if(Math.abs((a?q.b:q.a)-b)<0.000001){p=a?q.a:q.b
B.a.n(k,new A.G(Math.max(c,p-s),Math.min(d,p+s)))}}B.a.N(k,new A.fw())
l.a=c
o=new A.fv(l,m.a,m.e,a,b)
for(j=k.length,r=0;r<k.length;k.length===j||(0,A.o)(k),++r){n=k[r]
o.$1(n.a)
l.a=Math.max(l.a,n.b)}o.$1(d)},
$S:65}
A.fw.prototype={
$2(a,b){var t=u.a6
return B.e.L(t.a(a).a,t.a(b).a)},
$S:66}
A.fv.prototype={
$1(a){var t,s,r=this,q=r.a.a
if(a<=q)return
t=r.e
s=r.b.a
if(r.d){s/=2
s=new A.m(q,t-s,a,t+s)
q=s}else{s/=2
s=new A.m(t-s,q,t+s,a)
q=s}B.a.n(r.c,q)},
$S:38}
A.aB.prototype={
gl(a){return this.b+this.e.length},
sl(a,b){A.av(A.aE("Lanes are append-only"))},
h(a,b){var t,s=this.b
if(b<s)s=this.a.h(0,b)
else{t=this.e
s=b-s
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}return s},
j(a,b,c){u.i.a(c)
return A.av(A.aE("Lanes are append-only"))},
n(a,b){var t,s,r,q,p,o,n,m,l=this
u.i.a(b)
B.a.n(l.e,b)
t=J.Y(b)
l.x=l.x+Math.max(0,t.gl(b)-1)
for(s=1;s<t.gl(b);++s){r=t.h(b,s-1)
q=t.h(b,s)
if(r.a===q.a&&r.b===q.b)continue
p=l.w
o=l.r
n=o.length
if(p*4===n){p=new Float64Array(n*2)
B.h.aj(p,0,o)
l.r=p}else p=o
m=l.w++*4
p.$flags&2&&A.I(p)
o=p.length
if(!(m<o))return A.a(p,m)
p[m]=r.a
n=m+1
if(!(n<o))return A.a(p,n)
p[n]=r.b
n=m+2
if(!(n<o))return A.a(p,n)
p[n]=q.a
n=m+3
if(!(n<o))return A.a(p,n)
p[n]=q.b}},
bj(a){var t,s,r,q,p=this,o=p.b
if(a<o)return p.a.bj(a)
t=a-o
for(o=p.f,s=p.e;r=o.length,r<=t;){if(!(r<s.length))return A.a(s,r)
r=s[r]
q=new A.bv(A.eh(r))
q.aq(r)
B.a.n(o,q)}if(!(t>=0))return A.a(o,t)
return o[t]},
gbF(){return new A.aF(this.cG(),u.d9)},
cG(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m
return function $async$gbF(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:m=t.c+t.w
p=t
case 2:if(!(p!=null)){s=4
break}o=p.r
n=p.c
s=5
return a.b=new A.G(o,m-n),1
case 5:p=p.a
case 3:m=n
s=2
break
case 4:return 0
case 1:return a.c=q.at(-1),3}}}},
bk(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=new Float64Array(64),f=a==null,e=f?-1/0:a.a-a0,d=f?-1/0:a.b-a0,c=f?1/0:a.c+a0,b=f?1/0:a.d+a0
for(f=this.gbF(),t=f.$ti,f=new A.aM(f.a(),t.i("aM<1>")),t=t.c,s=0;f.k();){r=f.b
if(r==null)r=t.a(r)
q=r.a
for(p=r.b*4,r=q.length,o=0;o<p;o+=4){if(!(o<r))return A.a(q,o)
n=q[o]
m=o+1
if(!(m<r))return A.a(q,m)
l=q[m]
m=o+2
if(!(m<r))return A.a(q,m)
k=q[m]
m=o+3
if(!(m<r))return A.a(q,m)
j=q[m]
m=!0
if(!(n<=e&&k<=e))if(!(n>=c&&k>=c))if(!(l<=d&&j<=d))m=l>=b&&j>=b
if(m)continue
if(s===g.length){i=new Float64Array(s*2)
B.h.aj(i,0,g)
g=i}g.$flags&2&&A.I(g)
m=g.length
if(!(s>=0&&s<m))return A.a(g,s)
g[s]=n
h=s+1
if(!(h<m))return A.a(g,h)
g[h]=l
h=s+2
if(!(h<m))return A.a(g,h)
g[h]=k
h=s+3
if(!(h<m))return A.a(g,h)
g[h]=j
s+=4}}return A.jt(g,0,s)}}
A.fL.prototype={
cl(a,b,c,d,a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a?a0:a1,g=a?a1:a0,f=a?a2:a3,e=a?a3:a2
if(g===e){t=Math.abs(d-g)
s=i.b
if(t>s)return 0
r=Math.min(c,Math.max(h,f))-Math.max(b,Math.min(h,f))
if(r<=0)return 0
s=t<1e-7?1:(1-t/s)*0.25
return r*i.a.d*s}if(h===f){if(h<b||h>=c)return 0
q=Math.min(g,e)
p=Math.max(g,e)
if(d>q&&d<p)return i.a.b
if(d<q||d>p)return 0
o=a?h:d
n=a?d:h
if(!(o===a4.a&&n===a4.b))s=o===a5.a&&n===a5.b
else s=!0
return s?0:i.a.c}m=(d-g)/(e-g)
if(m<0||m>1)return 0
l=new A.b(a0,a1)
k=l.Y(0,new A.b(a2,a3).G(0,l).ai(0,m))
j=a?k.a:k.b
if(j<b||j>=c)return 0
if(m>0&&m<1)return i.a.b
return k.E(0,a4)||k.E(0,a5)?0:i.a.c}}
A.bS.prototype={
gaz(){return this.a},
E(a,b){var t=this
if(b==null)return!1
return b instanceof A.bS&&A.as(b)===A.as(t)&&b.a===t.a&&b.b===t.b&&b.c===t.c&&b.d===t.d&&b.e==t.e&&b.f===t.f&&b.r.E(0,t.r)&&b.w===t.w&&b.x===t.x},
gC(a){var t=this
return A.aD(A.as(t),t.a,t.b,t.c,t.d,t.e,t.f,t.r,t.w,t.x)},
c0(){var t=this,s=t.a,r=!0
if(isFinite(s))if(!(s<0)){s=t.b
if(isFinite(s))if(!(s<=0)){s=t.c
s=!isFinite(s)||s<=0||!t.r.gdk()||t.w<1}else s=r
else s=r}else s=r
else s=r
if(s)throw A.f(A.H("Invalid routing settings",null))},
gbS(){var t=this
return new A.hN(t.a,t.b,t.r,t.w)},
ah(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
u.x.a(a)
b.c0()
t=$.dt
s=b.f?B.am:b.cQ(a)
if(s.gt(s))r=b.bn(a)
else{q=A.e([],u.t)
for(p=s.gS(),p=p.gp(p);p.k();)q.push(p.gm().a)
p=A.k(a)
o=A.jT(new A.E(a,p.i("E<2>")))
if(o==null)n=null
else{n=A.jy(o)
B.a.O(u.B.a(q),n.gb6(n))}m=u.N
l=A.l(m,u.k)
for(k=new A.z(a,p.i("z<1,2>")).gp(0),j=u.u,i=n==null,h=u.i;k.k();){g=k.d
f=g.a
e=g.b
if(!s.B(f)){if(i){j.a(q)
g=A.v(e.at,h)
B.a.u(g,q)
g=e.ac(j.a(g))}else g=e.ac(j.a(n))
l.j(0,f,g)}}d=b.bn(l)
q=A.l(m,u.M)
p=p.i("O<1>")
p=A.v(new A.O(a,p),p.i("i.E"))
B.a.a4(p)
m=p.length
c=0
for(;c<p.length;p.length===m||(0,A.o)(p),++c){f=p[c]
l=s.h(0,f)
if(l==null){l=d.h(0,f)
l.toString}q.j(0,f,l)}r=q}if(!b.x)return r
q=s.gH()
q=A.cH(q,A.k(q).i("i.E"))
q=A.m5(b,a,r,$.dt-t,q)
q.cO()
q.bV()
if(q.cM())q.bV()
return q.c},
cQ(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=u.x
b0.a(b1)
t=A.l(u.d6,u.S)
for(s=A.k(b1),r=new A.ae(b1,b1.r,b1.e,s.i("ae<2>"));r.k();){q=r.d
p=new A.G(q.a,q.b)
q=t.h(0,p)
t.j(0,p,(q==null?0:q)+1)}r=u.N
o=A.l(r,u.M)
for(q=[!0,!1],n=this.a,m=u.T,l=u.z,k=u.C,j=u.H,s=s.i("O<1>"),i=s.i("i.E"),h=u.b7,g=0;g<2;++g){f=q[g]
e=A.l(h,b0)
d=A.v(new A.O(b1,s),i)
B.a.a4(d)
c=d.length
b=0
for(;b<d.length;d.length===c||(0,A.o)(d),++b){a=d[b]
a0=b1.h(0,a)
a0.toString
a1=!0
if(!o.B(a)){a2=a0.a
a3=a0.b
a4=t.h(0,new A.G(a2,a3))
a4.toString
if(a4<=1)if(a0.ax.length===0)if(!a0.d)if(!a0.e){a1=a0.c
a1=(a1===B.d||a1===B.f?(a3.b+a3.d)/2<(a2.b+a2.d)/2:(a3.a+a3.c)/2<(a2.a+a2.c)/2)||a0.z!=null||a0.Q!=null}}if(a1)continue
a1=f?a0.b:a0.a
e.af(new A.G(a1,a0.c),new A.hc()).j(0,a,a0)}for(d=new A.ae(e,e.r,e.e,e.$ti.i("ae<2>"));d.k();){c=d.d
if(c.gl(c)<2)continue
a0=c.gS()
a0=a0.gA(a0).c
a5=a0===B.d||a0===B.f
a6=new A.hd(a5)
a0=A.l(r,k)
for(a1=c.gK(),a1=a1.gp(a1);a1.k();){a2=a1.gm()
a3=a2.a
a2=a2.b
a4=a2.a
a4=a6.$1(a5?new A.b((a4.a+a4.c)/2,a4.d):new A.b(a4.c,(a4.b+a4.d)/2))
a2=a2.b
a0.j(0,a3,new A.G(a4,a6.$1(a5?new A.b((a2.a+a2.c)/2,a2.b):new A.b(a2.a,(a2.b+a2.d)/2))))}a1=A.aC(l)
for(c=c.gS(),c=c.gp(c);c.k();){a2=c.gm()
for(a3=A.e([a2.a,a2.b],m),B.a.u(a3,a2.as),a2=a3.length,b=0;b<a3.length;a3.length===a2||(0,A.o)(a3),++b)a1.n(0,a3[b])}c=a1.$ti
a2=c.i("b2<1,m>")
c=A.v(new A.b2(a1,c.i("m(1)").a(new A.he(a5)),a2),a2.i("i.E"))
a7=A.nF(n,a0,c)
if(a7!=null)for(c=new A.an(a7,a7.r,a7.e,A.k(a7).i("an<1,2>"));c.k();){a8=c.d
a0=a8.a
a1=J.bD(a8.b,a6,j)
a1=A.v(a1,a1.$ti.i("w.E"))
a9=A.aJ(A.jr(a1),!1,j)
a9.$flags=3
o.j(0,a0,new A.a3(a9,!0))}}}return o},
X(a){var t,s,r,q,p,o=this,n=a.ax
if(n.length!==0){t=B.a.gA(n)
s=B.a.gv(n)
n=a.c
return new A.G(o.X(new A.a8(a.a,A.hv(t,0,0),n,!1,!1,0,a.r,a.w,0,1,a.z,t,B.u,B.l,B.i)).a,o.X(new A.a8(A.hv(s,0,0),a.b,n,!1,!1,0,0,1,a.x,a.y,s,a.Q,B.u,B.l,B.i)).b)}if(a.d){n=a.z
if(n==null)n=A.jq(a.a,o.d)
r=a.Q
return new A.G(n,r==null?A.jq(a.a,o.gbH()):r)}q=o.e
if(q==null){n=a.c
q=n===B.d||n===B.f?B.t:B.z}n=o.f
if(n&&!a.e&&a.z==null&&a.Q==null)return A.m4(a,A.ds(a,a.a,!0,!0),A.ds(a,a.b,!1,!0))
r=a.z
if(r==null){r=a.a
r=a.e?A.jq(r,q):A.ds(a,r,!0,n)}p=a.Q
if(p==null){p=a.b
n=a.e?A.jq(p,q):A.ds(a,p,!1,n)}else n=p
return new A.G(r,n)},
gbH(){switch(this.d.a){case 1:var t=B.z
break
case 3:t=B.U
break
case 0:t=B.V
break
case 2:t=B.t
break
default:t=null}return t},
a7(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null
b2.c0()
t=b4.ax
if(t.length!==0){if(B.a.P(t,new A.hf()))throw A.f(A.H("Invalid waypoints",b3))
s=A.e([],u.g)
for(r=b4.c,q=b4.r,p=b4.w,o=b4.x,n=b4.y,m=b4.a,l=b4.b,k=u.T,j=b4.as,i=b4.at,h=b4.z,g=b4.Q,f=!0,e=0;d=t.length,e<=d;++e){if(e===0)c=b3
else{b=e-1
if(!(b>=0))return A.a(t,b)
c=t[b]}if(e===d)a=b3
else{if(!(e<d))return A.a(t,e)
a=t[e]}d=c==null
if(d)b=m
else{b=c.a
a0=c.b
a0=new A.m(b,a0,b+0,a0+0)
b=a0}a0=a==null
if(a0)a1=l
else{a1=a.a
a2=a.b
a2=new A.m(a1,a2,a1+0,a2+0)
a1=a2}d=d?h:c
a0=a0?g:a
a2=A.e([m,l],k)
B.a.u(a2,j)
a3=b2.a7(new A.a8(b,a1,r,!1,!1,0,q,p,o,n,d,a0,a2,i,B.i))
f=f&&a3.b
for(d=a3.a,b=d.length,a4=0;a4<b;++a4){a5=d[a4]
if(s.length!==0){a0=B.a.gv(s)
a0=!(a0.a===a5.a&&a0.b===a5.b)}else a0=!0
if(a0)B.a.n(s,a5)}}return new A.a3(A.af(s,u.H),f)}t=b4.f*b2.b
if(b4.d){a6=b2.c+t
a7=b4.a
a8=b2.X(b4)
c=a8.a
a=a8.b
t=b2.d
switch(t.a){case 1:r=a7.c+a6
q=a7.d+a6
q=A.e([new A.b(r,c.b),new A.b(r,q),new A.b(a.a,q)],u.g)
r=q
break
case 3:r=a7.d+a6
q=a7.a-a6
q=A.e([new A.b(c.a,r),new A.b(q,r),new A.b(q,a.b)],u.g)
r=q
break
case 0:r=a7.a-a6
q=a7.b-a6
q=A.e([new A.b(r,c.b),new A.b(r,q),new A.b(a.a,q)],u.g)
r=q
break
case 2:r=a7.b-a6
q=a7.c+a6
q=A.e([new A.b(c.a,r),new A.b(q,r),new A.b(q,a.b)],u.g)
r=q
break
default:r=b3}q=A.e([c],u.g)
B.a.u(q,r)
q.push(a)
a9=b4.z==null?A.kk(t):A.aW(c,a7,b4.c,!0)
b0=b4.Q==null?A.kk(b2.gbH()):A.aW(a,a7,b4.c,!1)
t=new A.hg()
p=!1
if(t.$2(B.a.gA(r).G(0,c),a9))if(t.$2(B.a.gv(r).G(0,a),b0)){t=A.e([a7],u.T)
B.a.u(t,b4.as)
t=A.a2(q,t)}else t=p
else t=p
if(t)return new A.a3(A.af(q,u.H),!0)
t=b2.gbS()
r=A.e([a7],u.T)
q=b4.at
q=q instanceof A.aB?q:A.ba(q)
return t.ce(c,a,a9,b0,a6,r,b4.as,q)}b1=b2.X(b4)
c=b1.a
a=b1.b
r=b4.a
q=b4.c
a9=A.aW(c,r,q,!0)
p=b4.b
b0=A.aW(a,p,q,!1)
q=b2.gbS()
o=A.e([],u.T)
if(!r.gt(0))o.push(r)
if(!p.gt(0))o.push(p)
r=b4.at
r=r instanceof A.aB?r:A.ba(r)
return q.ce(c,a,a9,b0,b2.a+t,o,b4.as,r)}}
A.hc.prototype={
$0(){return A.l(u.N,u.k)},
$S:69}
A.hd.prototype={
$1(a){u.H.a(a)
return this.a?new A.b(a.b,a.a):a},
$S:18}
A.he.prototype={
$1(a){u.z.a(a)
return this.a?new A.m(a.b,a.a,a.d,a.c):a},
$S:4}
A.ha.prototype={
$1(a){return(this.a?a.c-a.a:a.d-a.b)/4},
$S:3}
A.hb.prototype={
$2(a,b){return this.a?new A.b(b.a,a.b):new A.b(a.a,b.b)},
$S:70}
A.h9.prototype={
$2(a,b){return A.a2(A.e([a,b],u.g),this.a.as)},
$S:12}
A.hf.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.hg.prototype={
$2(a,b){var t=a.a,s=b.b,r=a.b,q=b.a
return t*s===r*q&&t*q+r*s>0},
$S:12}
A.cQ.prototype={
E(a,b){var t=this
if(b==null)return!1
return b instanceof A.cQ&&A.as(b)===A.as(t)&&b.a===t.a&&b.b===t.b&&b.c===t.c&&b.d.E(0,t.d)},
gC(a){var t=this
return A.aD(A.as(t),t.a,t.b,t.c,t.d,B.b,B.b,B.b,B.b,B.b)},
gaz(){return this.a},
a7(c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=this,c8=c7.a
if(!isFinite(c8)||c8<0||c7.b<2||c7.c<1)throw A.f(A.H("Invalid visibility routing limits",null))
t=c7.d.a7(c9)
if(c9.d||c9.e||t.a.length<2)return t
s=t.a
r=u.g
q=A.e([B.a.gA(s)],r)
B.a.u(q,c9.ax)
q.push(B.a.gv(s))
s=c9.a
p=c9.b
o=A.aS([s,p],u.z)
n=c9.as
o.u(0,n)
m=A.v(o,o.$ti.c)
l=c7.c
for(o=u.V,c8=A.aS([c8,c8/2,0],o),c8=A.ef(c8,c8.r,c8.$ti.c),k=u.gx,j=u.S,i=u.y,h=c7.b,g=u.H,f=u.T,e=A.u(n),d=e.i("r(1)"),c=e.i("R<1>"),b=e.i("m(1)"),e=e.i("ap<1,m>"),a=c8.$ti.c;c8.k();){a0=c8.d
if(a0==null)a0=a.a(a0)
a1=A.e([s,p],f)
B.a.u(a1,new A.ap(new A.R(n,d.a(new A.hj(c9)),c),b.a(new A.hk(a0)),e))
a2=A.e([],r)
a4=1
for(;;){a3=!1
if(!(a4<q.length)){a3=!0
break}a5=q[a4-1]
a6=q[a4]
a0=A.aS([a5,a6],g)
for(a7=a1.length,a8=0;a8<a1.length;a1.length===a7||(0,A.o)(a1),++a8){a9=a1[a8]
b0=a9.a
b1=a9.b
b2=a9.c
b3=a9.d
a0.u(0,A.e([new A.b(b0,b1),new A.b(b2,b1),new A.b(b0,b3),new A.b(b2,b3)],r))}b4=A.v(a0,a0.$ti.c)
a0=b4.length
if(a0>h||l<=0)break
b5=A.ak(a0,1/0,!1,o)
a7=b4.length
b6=A.ak(a7,-1,!1,j)
b0=b4.length
b7=A.ak(b0,!1,!1,i)
B.a.j(b5,0,0)
b8=B.a.de(b4,a6)
for(b9=0;b1=b4.length,b9<b1;++b9){for(c0=-1,c1=0;c1<b1;++c1){if(!(c1<b0))return A.a(b7,c1)
if(!b7[c1])if(c0>=0){if(!(c1<a0))return A.a(b5,c1)
b2=b5[c1]
if(!(c0>=0&&c0<a0))return A.a(b5,c0)
b2=b2<b5[c0]}else b2=!0
else b2=!1
if(b2)c0=c1}if(c0>=0){if(!(c0>=0&&c0<a0))return A.a(b5,c0)
b1=!isFinite(b5[c0])||c0===b8}else b1=!0
if(b1)break
B.a.j(b7,c0,!0)
for(c2=0;b1=b4.length,c2<b1;++c2){if(!(c2<b0))return A.a(b7,c2)
if(b7[c2])continue
if(!(c0>=0&&c0<a0))return A.a(b5,c0)
b2=b5[c0]
b3=b4[c2]
if(!(c0<b1))return A.a(b4,c0)
b1=b4[c0]
c3=b3.a-b1.a
b1=b3.b-b1.b
c4=b2+Math.sqrt(c3*c3+b1*b1)
if(!(c2<a0))return A.a(b5,c2)
if(c4>=b5[c2])continue;--l
if(l<0)break
b1=b4.length
if(!(c0<b1))return A.a(b4,c0)
b2=b4[c0]
if(!(c2<b1))return A.a(b4,c2)
if(A.a2(A.e([b2,b4[c2]],r),a1)){B.a.j(b5,c2,c4)
B.a.j(b6,c2,c0)}}if(l<0)break}if(!(b8>=0&&b8<a0))return A.a(b5,b8)
if(!isFinite(b5[b8])||l<0)break
c5=A.e([],r)
c1=b8
while(c1>=0){if(!(c1<b4.length))return A.a(b4,c1)
B.a.n(c5,b4[c1])
if(!(c1<a7))return A.a(b6,c1)
c1=b6[c1]}a0=new A.S(c5,k)
a7=a2.length===0?0:1
b0=new A.a4(a0,a7,null,k.i("a4<w.E>"))
b0.aa(a0,a7,null,k.i("w.E"))
B.a.u(a2,b0);++a4}if(a3&&A.a2(a2,m)){c6=A.aJ(a2,!1,g)
c6.$flags=3
return new A.a3(c6,!0)}if(l<=0)break}return t}}
A.hj.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return!a.E(0,t.a)&&!a.E(0,t.b)},
$S:6}
A.hk.prototype={
$1(a){return u.z.a(a).ae(this.a)},
$S:4}
A.cS.prototype={
gdk(){var t=this
return B.a.W(A.e([t.a,t.b,t.c,t.d],u.n),new A.i1())},
E(a,b){var t=this
if(b==null)return!1
return b instanceof A.cS&&b.a===t.a&&b.b===t.b&&b.c===t.c&&b.d===t.d},
gC(a){var t=this
return A.aD(t.a,t.b,t.c,t.d,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.i1.prototype={
$1(a){A.a5(a)
return isFinite(a)&&a>=0},
$S:5}
A.hx.prototype={
cb(a){var t,s,r,q=this.a,p=a.a-q,o=a.c+q,n=a.b-q,m=a.d+q
q=A.e([],u.Z)
for(t=this.c,s=0;s<t.length;++s){r=t[s]
if(r.b<=o&&r.d>=p&&r.c<=m&&r.e>=n)q.push(s)}return q},
bg(a,b,c,d,e){var t,s,r,q,p,o,n,m=this
u.i.a(b)
u.eg.a(c)
t=A.cU(b)
if(c==null)c=m.cb(new A.m(t.b,t.c,t.d,t.e))
s=t.f+t.r*m.b.a
for(r=c.length,q=m.c,p=0;p<c.length;c.length===r||(0,A.o)(c),++p){o=c[p]
if(s>=d)return s
if(o===a||o===e)continue
n=q.length
if(o<a){if(!(o>=0&&o<n))return A.a(q,o)
n=m.au(q[o],t)}else{if(!(o>=0&&o<n))return A.a(q,o)
n=m.au(t,q[o])}s+=n}return s},
cc(a,b,c){return this.bg(a,b,null,1/0,c)},
aQ(a,b){return this.bg(a,b,null,1/0,null)},
dn(a,b,c,d){return this.bg(a,b,c,d,null)},
au(c1,c2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
for(t=c1.a,s=c2.a,r=this.a,q=u.H,p=0,o=0,n=0,m=null,l=1;l<t.length;++l){k=t[l-1]
j=t[l]
i=j.a
h=k.a
g=i-h
f=j.b
e=k.b
d=f-e
if(g===0&&d===0)continue
c=Math.min(h,i)-r
b=Math.max(h,i)+r
a=Math.min(e,f)-r
a0=Math.max(e,f)+r
if(c2.b>b||c2.d<c||c2.c>a0||c2.e<a)continue
for(i=g*g+d*d,a1=1;a1<s.length;++a1){a2=s[a1-1]
a3=s[a1]
f=a2.a
a4=!0
if(!(f>b&&a3.a>b))if(!(f<c&&a3.a<c)){a5=a2.b
if(!(a5>a0&&a3.b>a0))a4=a5<a&&a3.b<a}if(a4)continue
a4=a3.a
a6=a4-f
a5=a3.b
a7=a2.b
a8=a5-a7
if(a6===0&&a8===0)continue
a9=f-h
b0=a7-e
b1=g*a8-d*a6
f=a9*d-b0*g
if(Math.abs(b1)>1e-7){b2=(a9*a8-b0*a6)/b1
b3=f/b1
if(b2>1e-7&&b2<0.9999999&&b3>1e-7&&b3<0.9999999)++n
else if(b2>=-1e-7&&b2<=1.0000001&&b3>=-1e-7&&b3<=1.0000001){f=h+g*b2
a4=e+d*b2
a5=B.a.gA(t)
if(!(f===a5.a&&a4===a5.b)){a5=B.a.gv(t)
b4=f===a5.a&&a4===a5.b}else b4=!0
a5=B.a.gA(s)
if(!(f===a5.a&&a4===a5.b)){a5=B.a.gv(s)
b5=f===a5.a&&a4===a5.b}else b5=!0
if(!(b4&&b5)){if(m==null){m=A.aC(q)
a5=m}else a5=m
a5.n(0,new A.b(f,a4))}}}else{b6=Math.sqrt(i)
b7=Math.abs(f)/b6
if(b7>=r)continue
b8=(a9*g+b0*d)/b6
b9=((a4-h)*g+(a5-e)*d)/b6
c0=Math.max(0,Math.min(b6,Math.max(b8,b9))-Math.max(0,Math.min(b8,b9)))
if(b7<1e-7)p+=c0
else o+=c0*(1-b7/r)}}}t=this.b
s=m==null?null:m.a
if(s==null)s=0
return n*t.b+s*t.c+(p+o*0.25)*t.d}}
A.bv.prototype={
aq(a){var t,s,r,q,p,o,n,m,l,k=this
for(t=k.a,s=null,r=0;q=t.length,r<q;++r){p=t[r]
o=p.a
k.b=Math.min(k.b,o)
k.d=Math.max(k.d,o)
n=p.b
k.c=Math.min(k.c,n)
k.e=Math.max(k.e,n)
if(r===0)continue
m=r-1
if(!(m>=0))return A.a(t,m)
m=t[m]
o-=m.a
m=n-m.b
l=new A.b(o,m)
q=o*o+m*m
if(q===0)continue
k.f=k.f+Math.sqrt(q)
if(s!=null&&Math.abs(s.a*m-s.b*o)>1e-7)++k.r
s=l}},
gl(a){return this.f}}
A.hy.prototype={
bq(a,b){var t
u.i.a(b)
this.c.j(0,a,new A.a3(A.af(b,u.H),!0))
t=this.r.h(0,a)
t.toString
B.a.j(this.w.c,t,A.cU(b))},
cF(a){var t,s,r,q,p,o
u.cq.a(a)
t=this.b.h(0,a.gA(0)).at
t=A.jy(t instanceof A.aB?t:A.ba(t))
s=A.e([],u.t)
for(r=this.c,r=new A.z(r,A.k(r).i("z<1,2>")).gp(0);r.k();){q=r.d
p=q.a
o=q.b
if(!a.D(0,p))s.push(o.a)}B.a.O(u.B.a(s),t.gb6(t))
return t},
cO(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this
for(t=a5.c,s=a5.a,r=a5.b,q=u.N,p=u.u,o=a5.e,n=u.i,m=a5.w,l=a5.r,k=u.H,j=m.c,i=a5.f,h=a5.d,g=u.V,f=0;f<2;++f){e=A.l(q,g)
for(d=i.length,c=0;c<i.length;i.length===d||(0,A.o)(i),++c){b=i[c]
if(!h.D(0,b)){if(t.h(0,b).b){a=n.a(t.h(0,b).a)
a0=l.h(0,b)
a0.toString
a=m.aQ(a0,a)
a0=r.h(0,b)
a0.toString
a0=a-a5.bG(a0)
a=a0}else a=1/0
e.j(0,b,a)}}e.dt(0,new A.hI())
d=e.$ti.i("O<1>")
a1=A.v(new A.O(e,d),d.i("i.E"))
B.a.N(a1,new A.hJ(e))
for(e=a1.length,a2=!1,c=0;c<a1.length;a1.length===e||(0,A.o)(a1),++c){b=a1[c]
if($.dt>=o)return
d=t.h(0,b)
d.toString
a=r.h(0,b)
a.toString
a3=s.a7(a.ac(p.a(a5.cF(A.aS([b],q)))))
if(a3.b)if(d.b){a=n.a(a3.a)
a0=l.h(0,b)
a0.toString
a=m.aQ(a0,a)
d=n.a(d.a)
a0=l.h(0,b)
a0.toString
d=a<m.aQ(a0,d)-1e-7}else d=!0
else d=!1
if(d){d=n.a(a3.a)
a4=A.aJ(d,!1,k)
a4.$flags=3
t.j(0,b,new A.a3(a4,!0))
a=l.h(0,b)
a.toString
a0=new A.bv(A.eh(d))
a0.aq(d)
B.a.j(j,a,a0)
a2=!0}}if(!a2)return}},
bG(a){var t,s,r,q,p,o,n,m
if(a.d||a.ax.length!==0)return-1/0
t=this.a
s=t.X(a)
r=s.a
q=s.b
p=q.G(0,r)
o=p.a
n=p.b
m=Math.abs(o)+Math.abs(n)
if(o===0||n===0)return m
o=a.c
o=A.aW(r,a.a,o,!0).a===0===(A.aW(q,a.b,o,!1).a===0)?2:1
return m+o*t.r.a},
bV(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this
for(t=b4.f,s=u.i,r=b4.c,q=u.H,p=b4.w,o=b4.r,n=p.c,m=b4.d,l=b4.b,k=0;k<3;++k){for(j=t.length,i=!1,h=0;h<t.length;t.length===j||(0,A.o)(t),++h){g=t[h]
f={}
e=l.h(0,g)
e.toString
d=r.h(0,g)
d.toString
if(m.D(0,g)||!d.b||e.ax.length!==0||d.a.length<4)continue
c=f.a=d.a
s.a(c)
d=o.h(0,g)
d.toString
b=p.aQ(d,c)
if(b<=b4.bG(e)+1e-7)continue
a=new A.hM(f,b4)
a0=a.$0()
for(d=e.as,a1=1;a2=f.a,a1<a2.length-2;++a1){for(a2=b4.bU(a2,a1),a3=a2.$ti,a2=new A.aM(a2.a(),a3.i("aM<1>")),a3=a3.c,a4=a1+2,a5=a1-1,a6=a1+3,a7=null;a2.k();){a8=a2.b
if(a8==null)a8=a3.a(a8)
a9=A.kn(a8)
if(a9==null)continue
b0=o.h(0,g)
b0.toString
b1=p.dn(b0,a9,a0,b)
b0=!1
if(b1<b-0.000001){b2=s.a(f.a)
s.a(a8)
if(A.a2(a8,A.hA(e))&&A.a2(a8,d)){b0=J.N(a8)
a8=b4.aH(B.a.a1(b2,a1,a4),b0.a1(a8,a1,a4),A.hA(e))&&b4.aH(b2,b0.a1(a8,a5,a6),d)}else a8=b0}else a8=b0
if(a8){a7=a9
b=b1}}if(a7==null)continue
f.a=a7
a0=a.$0()
a1=0}if(a2===c)continue
s.a(a2)
b3=A.aJ(a2,!1,q)
b3.$flags=3
r.j(0,g,new A.a3(b3,!0))
e=o.h(0,g)
e.toString
d=new A.bv(A.eh(a2))
d.aq(a2)
B.a.j(n,e,d)
i=!0}if(!i)return}},
bU(a,b){return new A.aF(this.cW(u.i.a(a),b),u.cA)},
cW(a,b){var t=this
return function(){var s=a,r=b
var q=0,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,a0,a1,a2,a3,a4,a5,a6,a7
return function $async$bU(a8,a9,b0){if(a9===1){o.push(b0)
q=p}for(;;)switch(q){case 0:a7=s.length
if(!(r<a7)){A.a(s,r)
q=1
break}n=s[r]
m=r+1
if(!(m<a7)){A.a(s,m)
q=1
break}l=s[m]
m=n.b
k=l.b
j=m===k
if(!j&&n.a!==l.a){q=1
break}i=r-1
if(!(i>=0&&i<a7)){A.a(s,i)
q=1
break}h=s[i]
g=r+2
if(!(g<a7)){A.a(s,g)
q=1
break}f=s[g]
if(j)a7=h.a!==n.a||f.a!==l.a
else a7=h.b!==m||f.b!==k
if(a7){q=1
break}e=new A.hK(j)
d=e.$1(n)
a7=A.aC(u.V)
if(r>=2){if(!(i<s.length)){A.a(s,i)
q=1
break}a7.n(0,e.$1(s[i]))}m=s.length
if(r+3<m){if(!(g<m)){A.a(s,g)
q=1
break}a7.n(0,e.$1(s[g]))}for(m=t.a.b,k=u.n,c=0;c<6;++c){i=B.L[c]*m
a7.u(0,A.e([d-i,d+i],k))}a7=A.ef(a7,a7.r,a7.$ti.c),m=A.u(s),k=m.c,m=m.i("a4<1>"),i=u.H,a0=a7.$ti.c,a1=r===1
case 3:if(!a7.k()){q=4
break}a2=a7.d
if(a2==null)a2=a0.a(a2)
a3=new A.hL(j,a2)
a4=a3.$1(n)
a5=a3.$1(l)
a6=!0
if(a2!==d)if(!(a1&&!A.hF(h,n,a4,!0)))a2=r===s.length-3&&!A.hF(f,l,a5,!1)
else a2=a6
else a2=a6
if(a2){q=3
break}a2=new A.a4(s,0,r,m)
a2.aa(s,0,r,k)
a2=A.v(a2,i)
a2.push(a4)
a2.push(a5)
a6=new A.a4(s,g,null,m)
a6.aa(s,g,null,k)
B.a.u(a2,a6)
q=5
return a8.b=a2,1
case 5:q=3
break
case 4:case 1:return 0
case 2:return a8.c=o.at(-1),3}}}},
aH(a,b,c){var t,s,r,q,p,o,n=u.i
n.a(a)
n.a(b)
u.fA.a(c)
t=Math.min(this.a.a/2,8)
s=A.kq(b,t)
for(n=c.length,r=u.T,q=0;q<c.length;c.length===n||(0,A.o)(c),++q){p=c[q]
if(!p.an(s))continue
o=A.e([new A.m(p.a-t,p.b-t,p.c+t,p.d+t)],r)
if(!A.a2(b,o)&&A.a2(a,o))return!1}return!0},
cM(){var t,s,r,q,p,o,n,m,l,k,j,i
if(!this.a.f)return!1
for(t=!1,s=0;s<2;++s){r=B.N[s]
for(q=this.cI(r),p=J.C(q.a),q=new A.a9(p,q.b,q.$ti.i("a9<1>"));q.k();){o=p.gm()
for(n=J.Y(o),m=0;m<2;++m){for(l=!1,k=0;k<n.gl(o);k=j)for(j=k+1,i=j;i<n.gl(o);++i)if(this.cz(n.h(o,k),n.h(o,i),r)){t=!0
l=!0}if(!l)break}}}return t},
cI(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=A.l(u.cu,u.a)
for(t=h.f,s=t.length,r=h.a,q=h.d,p=h.b,o=0;o<t.length;t.length===s||(0,A.o)(t),++o){n=t[o]
m=p.h(0,n)
m.toString
l=a?m.w:m.y
k=!0
if(!q.D(0,n))if(!m.d)if(!m.e)if(m.ax.length===0)k=(a?m.z:m.Q)!=null||l<2
if(k)continue
j=r.X(m)
k=m.c
i=a?A.aW(j.a,m.a,k,!0):A.aW(j.b,m.b,k,!1)
J.bC(g.af(new A.ci(a?m.a:m.b,i,l),new A.hG()),n)}t=g.$ti.i("E<2>")
return new A.R(new A.E(g,t),t.i("r(i.E)").a(new A.hH(h,a)),t.i("R<i.E>"))},
cz(a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a4.r,a6=a5.h(0,a7)
a6.toString
a5=a5.h(0,a8)
a5.toString
t=a4.w
s=t.c
r=s.length
if(!(a6>=0&&a6<r))return A.a(s,a6)
q=s[a6]
if(!(a5>=0&&a5<r))return A.a(s,a5)
if(!(t.au(q,s[a5])>0))return!1
p=new A.hE(a4,a9)
o=p.$2(a7,a8)
n=p.$2(a8,a7)
t=a4.c
m=t.h(0,a7).a
l=t.h(0,a8).a
k=new A.hC(a4,a6,a5)
j=new A.hD(a4,a5,a6)
i=new A.hB(a4,a6,a5)
a5=k.$1(m)
a6=j.$1(l)
if(typeof a5!=="number")return a5.Y()
if(typeof a6!=="number")return A.aA(a6)
t=i.$2(m,l)
if(typeof t!=="number")return A.aA(t)
h=a5+a6+t-0.000001
t=A.e([],u.g)
for(a5=[m,l],a6=a4.a.b,s=-a6,g=0;g<2;++g){f=a5[g]
r=f.length
if(r>2)for(q=[0,s,a6],r-=2,e=0;e<3;++e){d=q[e]
c=a9?f[1]:f[r]
t.push(new A.b(c.a+d,c.b+d))}}a5=A.e([],u.gR)
for(a6=t.length,g=0;s=t.length,g<s;t.length===a6||(0,A.o)(t),++g){b=a4.bQ(l,n,a9,t[g])
if(b!=null)a5.push(new A.G(b,j.$1(b)))}for(a=null,g=0;g<t.length;t.length===s||(0,A.o)(t),++g){a0=a4.bQ(m,o,a9,t[g])
if(a0==null)continue
a1=k.$1(a0)
for(a6=a5.length,e=0;e<a5.length;a5.length===a6||(0,A.o)(a5),++e){r=a5[e]
a2=r.a
r=a1+r.b
if(r>=h)continue
q=i.$2(a0,a2)
if(typeof q!=="number")return A.aA(q)
a3=r+q
if(a3<h){a=new A.G(a0,a2)
h=a3}}}if(a==null)return!1
a5=a4.b
a5.j(0,a7,o)
a5.j(0,a8,n)
a4.bq(a7,a.a)
a4.bq(a8,a.b)
return!0},
bQ(a,b,c,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=u.i
d.a(a)
if(a.length<3)return e
if(c)t=a
else{s=A.u(a).i("S<1>")
t=A.v(new A.S(a,s),s.i("w.E"))}r=this.a.X(b)
q=r.a
p=r.b
s=c?p:q
if(!s.E(0,B.a.gv(t)))return e
o=c?q:p
s=t.length
if(0>=s)return A.a(t,0)
n=t[0]
if(1>=s)return A.a(t,1)
m=t[1]
l=m.b
k=n.b===l
if(k){if(2>=s)return A.a(t,2)
l=t[2]
j=m.a!==l.a
i=j
j=l
l=i}else{if(2>=s)return A.a(t,2)
j=t[2]
l=l!==j.b}if(l)return e
if(k){l=a0.a
h=new A.b(l,o.b)
if(2>=s)return A.a(t,2)
g=new A.b(l,j.b)}else{l=a0.b
h=new A.b(o.a,l)
if(2>=s)return A.a(t,2)
g=new A.b(j.a,l)}if(s===3){if(2>=s)return A.a(t,2)
s=!g.E(0,j)}else s=!1
if(s)return e
if(A.hF(o,o.Y(0,m.G(0,n)),h,c)){s=t.length
if(s===4){if(3>=s)return A.a(t,3)
s=!A.hF(t[3],t[2],g,!c)}else s=!1}else s=!0
if(s)return e
s=u.g
n=A.e([o,h,g],s)
B.a.u(n,A.bh(t,3,e,A.u(t).c))
f=A.kn(n)
if(f==null)return e
if(!c){n=A.u(f).i("S<1>")
f=A.v(new A.S(f,n),n.i("w.E"))}d.a(f)
d=!1
if(A.a2(f,A.hA(b))&&A.a2(f,b.as))if(this.aH(a,f,b.as)){d=t.length
if(1>=d)return A.a(t,1)
n=t[1]
if(2>=d)return A.a(t,2)
s=this.aH(A.e([n,t[2]],s),A.e([h,g],s),A.hA(b))
d=s}return d?f:e}}
A.hI.prototype={
$2(a,b){A.x(a)
return A.a5(b)<=1e-7},
$S:72}
A.hJ.prototype={
$2(a,b){var t,s,r
A.x(a)
A.x(b)
t=this.a
s=t.h(0,b)
s.toString
t=t.h(0,a)
t.toString
r=B.e.L(s,t)
return r===0?B.j.L(a,b):r},
$S:10}
A.hM.prototype={
$0(){var t=this.b
return t.w.cb(A.kq(this.a.a,B.a.gv(B.L)*t.a.b))},
$S:73}
A.hK.prototype={
$1(a){return this.a?a.b:a.a},
$S:2}
A.hL.prototype={
$1(a){var t=this.b
return this.a?new A.b(a.a,t):new A.b(t,a.b)},
$S:18}
A.hz.prototype={
$2(a,b){return J.em(a.a)===J.em(b.a)&&J.em(a.b)===J.em(b.b)},
$S:12}
A.hG.prototype={
$0(){return A.e([],u.s)},
$S:15}
A.hH.prototype={
$1(a){var t,s,r,q,p,o
u.a.a(a)
t=A.aC(u.S)
for(s=J.N(a),r=s.gp(a),q=this.b,p=this.a.b;r.k();){o=r.gm()
t.n(0,q?p.h(0,o).r:p.h(0,o).x)}return t.a===s.gl(a)},
$S:74}
A.hE.prototype={
$2(a,b){var t=this.b,s=this.a.b,r=t?s.h(0,b).r:s.h(0,b).x
return t?s.h(0,a).bz(r,null):s.h(0,a).bz(null,r)},
$S:75}
A.hC.prototype={
$1(a){return this.a.w.cc(this.b,u.i.a(a),this.c)},
$S:20}
A.hD.prototype={
$1(a){return this.a.w.cc(this.b,u.i.a(a),this.c)},
$S:20}
A.hB.prototype={
$2(a,b){var t=u.i
t.a(a)
t.a(b)
t=this.a.w
return this.b<this.c?t.au(A.cU(a),A.cU(b)):t.au(A.cU(b),A.cU(a))},
$S:76}
A.hN.prototype={
ce(b2,b3,b4,b5,b6,b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=u.q
b1.a(b7)
b1.a(b8)
b1=b0.a
t=A.bT(b2,b3).ae(b0.gbT()*4+b1*2+2)
s=A.v(b7,u.z)
for(r=b8.length,q=0;q<b8.length;b8.length===r||(0,A.o)(b8),++q){p=b8[q]
if(!p.an(t))o=!(isFinite(p.a)&&isFinite(p.b)&&isFinite(p.c)&&isFinite(p.d))
else o=!0
if(o)s.push(p)}n=new A.i0(b7,b8)
for(b1=A.aS([b1,b1/2,b1/4,Math.min(2,b1),0],u.V),b1=A.ef(b1,b1.r,b1.$ti.c),r=u.g,o=b0.d,m=A.u(s),l=m.i("m(1)"),m=m.i("a0<1,m>"),k=m.i("w.E"),j=b3.a,i=b2.a,h=j-i,g=b3.b,f=b2.b,e=g-f,e=h*h+e*e,h=b4.a,d=b4.b,c=b5.a,b=b5.b,a=b1.$ti.c;b1.k();){a0=b1.d
if(a0==null)a0=a.a(a0)
a1=Math.min(Math.sqrt(e)/3,Math.min(b6,Math.max(1,a0+1)))
a2=new A.b(i+h*a1,f+d*a1)
a3=new A.b(j+c*a1,g+b*a1)
if(!A.a2(A.e([b2,a2],r),s)||!A.a2(A.e([a3,b3],r),s))continue
a4=A.v(new A.a0(s,l.a(new A.hZ(a0)),m),k)
a0=new A.hX(b0,a2,a3,a4,n,a0,b4,b5)
a5=new A.c0(o)
a6=a0.$3(b9,a5,!0)
if(a6==null&&!b9.gt(b9)&&a5.b){a6=a0.$3(b9,new A.c0(o),!1)
if(a6==null)a6=a0.$3(A.ba(B.l),new A.c0(o),!0)}if(a6==null)continue
a0=A.e([b2],r)
B.a.u(a0,a6)
a0.push(b3)
a7=A.jr(a0)
a8=B.a.W(a7,new A.i_(t))
if(A.a2(a7,s))a0=a8||A.a2(a7,b8)
else a0=!1
if(a0){b1=a7.length<2?A.e([b2,b3],r):a7
a9=A.aJ(b1,!1,u.H)
a9.$flags=3
return new A.a3(a9,!0)}}return new A.a3(A.af(A.e([b2,b3],r),u.H),!1)},
gbT(){return Math.max(32,Math.max(this.a*2,this.b*3))},
gbO(){var t=this,s=t.e
return s===$?t.e=new A.fL(t.c,t.b):s},
cR(c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=null
u.q.a(c2)
u.cm.a(c3)
for(t=c2.length,s=0;s<c2.length;c2.length===t||(0,A.o)(c2),++s){r=new A.hW(c2[s])
if(r.$1(c0)||r.$1(c1))return b9}q=new A.hT(A.mf(new A.hS(b8,c4,c0,c1)),c0,c1)
t=A.e([],u.t)
r=c0.a
p=c1.a
if(r===p||c0.b===c1.b)t.push(A.e([c0,c1],u.g))
o=c0.b
n=u.g
t.push(A.e([c0,new A.b(p,o),c1],n))
m=c1.b
t.push(A.e([c0,new A.b(r,m),c1],n))
for(l=t.length,k=b8.c.a,j=b9,i=1/0,s=0;s<t.length;t.length===l||(0,A.o)(t),++s){h=A.jr(t[s])
if(h.length<2||!A.a2(h,c2))continue
g=new A.hU()
if(1>=h.length)return A.a(h,1)
f=h[1]
e=h[0]
e=g.$2(new A.b(f.a-e.a,f.b-e.b),c8)
if(typeof e!=="number")return e.aD()
if(!(e<0)){f=B.a.gv(h)
e=h.length
d=e-2
if(!(d>=0))return A.a(h,d)
d=h[d]
d=g.$2(new A.b(f.a-d.a,f.b-d.b),c6)
if(typeof d!=="number")return d.aD()
d=d<0
f=d}else f=!0
if(f)continue
for(c=0,b=0,a=1;f=h.length,a<f;++a){f=h[a]
e=a-1
d=h[e]
a0=f.a-d.a
d=f.b-d.b
b+=Math.sqrt(a0*a0+d*d)
d=h.length
if(!(e<d))return A.a(h,e)
e=h[e]
if(!(a<d))return A.a(h,a)
e=q.$2(e,h[a])
if(typeof e!=="number")return A.aA(e)
c+=e}if(c===0)return h
a1=b+c+(f-2)*k
if(a1<i){i=a1
j=h}}g=new A.hV()
for(a2=Math.abs(r-p)+Math.abs(o-m)+2*k,t=b8.b,a3=p-r,a4=m-o,a5=i,a6=0;a6<=24;a6=a7)for(l=(a6&1)===1,a7=a6+1,k=(a7>>>1)*t,f=a6>0,s=0;s<2;++s){a8=B.N[s]
a9=a8?a4:a3
b0=k*(l?1:-1)
if(Math.abs(b0)>=Math.abs(a9)/2&&f)continue
e=a8?o:r
b1=e+a9/2+b0
h=A.jr(a8?A.e([c0,new A.b(r,b1),new A.b(p,b1),c1],n):A.e([c0,new A.b(b1,o),new A.b(b1,m),c1],n))
e=h.length
d=!0
if(e===4){if(1>=e)return A.a(h,1)
e=h[1]
e=g.$2(new A.b(e.a-r,e.b-o),c8)
if(typeof e!=="number")return e.aD()
if(!(e<0)){if(2>=h.length)return A.a(h,2)
e=h[2]
e=g.$2(new A.b(p-e.a,m-e.b),c6)
if(typeof e!=="number")return e.aD()
e=e<0||!A.a2(h,c2)}else e=d}else e=d
if(e)continue
c=0
a=1
for(;;){e=h.length
if(!(a<e&&a2+c<a5))break
d=a-1
if(!(d<e))return A.a(h,d)
d=h[d]
if(!(a<e))return A.a(h,a)
d=q.$2(d,h[a])
if(typeof d!=="number")return A.aA(d)
c+=d;++a}a1=a2+c
if(c===0&&a1<=i)return h
if(a1<a5){a5=a1
j=h}}b2=b8.gbT()
b3=A.bT(c0,c1)
for(r=[b3.ae(b2),b3.ae(b2*4),null],p=b8.d,o=A.u(c2),n=o.i("r(1)"),o=o.i("R<1>"),m=o.i("i.E"),s=0;s<3;++s){b4=r[s]
if(c5.a<=0){c5.b=!0
return b9}l=b4==null
if(l)b5=c3.$0()
else b5=A.v(new A.R(c2,n.a(b4.gaR()),o),m)
b6=c4.bk(b4,t)
b7=b8.cS(c0,c1,b5,b6,c5,c6,j,l?c5.a:Math.max(1,B.c.U(p,4)),c7,b4,c8,a5)
if(b7!=null)return b7}return b9},
cS(d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=null
u.q.a(d8)
u.f_.a(e2)
t=d6.a
s=d7.a
r=d4.bt(t,s,d8,e4?d9:d5,e5,!0)
q=d6.b
p=d7.b
o=d4.bt(q,p,d8,e4?d9:d5,e5,!1)
n=r.length
m=o.length
l=A.hP(o,q)*n+A.hP(r,t)
k=A.hP(o,p)*n+A.hP(r,s)
j=new A.hR(d4,s,p)
i=A.kx(d9,d4.gbO())
s=u.h6
h=A.ak(n,d5,!1,s)
g=new A.hQ(n,o,r,A.ak(m,d5,!1,s),d8,h,i,d6,d7)
s=n*m
p=s<=1048576
s=p?A.ak(B.c.U(s,64)+1,d5,!1,u.ca):d5
p=p?d5:A.lO(u.S,u.fZ)
f=new A.iv(s,p)
e=l*3
d=j.$3(t,q,0)
t=new Float64Array(128)
q=new Float64Array(128)
c=new A.it(t,q,new Float64Array(128))
c.c1(0,d,d,e)
f.bl(e,0,e)
t=s!=null
q=d4.c.a
b=0
for(;;){a=c.d>0
if(a){a0=b+1
a1=b<e3&&e0.a>0
b=a0}else a1=!1
if(!a1)break
A:{--e0.a
a2=c.ds(0)
if(!f.d4(a2))break A
a3=B.c.U(a2,3)
a4=B.c.T(a2,3)
if(a3===k){a5=A.e([d7],u.g)
for(a6=a2;a6!==e;){q=B.c.U(a6,192)
if(t){if(!(q>=0&&q<s.length))return A.a(s,q)
q=s[q]}else q=p.h(0,q)
a6=B.e.cg(q.b[B.c.T(a6,192)])
a7=B.c.U(a6,3)
q=r[B.c.T(a7,n)]
a=B.c.ap(a7,n)
if(!(a>=0&&a<m))return A.a(o,a)
B.a.n(a5,new A.b(q,o[a]))}t=u.gx
t=A.v(new A.S(a5,t),t.i("w.E"))
return t}a8=B.c.ap(a3,n)
a9=B.c.T(a3,n)
b0=f.c7(a2)
B:for(a=a4!==0,a1=a3===l,b1=a3+n,b2=a8+1>=m,b3=a3-n,b4=a8===0,b5=a3+1,b6=a9+1>=n,b7=a3-1,b8=a9===0,b9=0;b9<4;++b9){c0=b9<2
switch(b9){case 0:if(b8)continue B
c1=b7
c2=c1
break
case 1:if(b6)continue B
c1=a3
c2=b5
break
case 2:if(b4)continue B
c1=b3
c2=c1
break
default:if(b2)continue B
c1=a3
c2=b1}c3=c0?r[B.c.T(c2,n)]:r[a9]
if(c0){if(!(a8>=0&&a8<m))return A.a(o,a8)
c4=o[a8]}else{c5=B.c.ap(c2,n)
if(!(c5>=0&&c5<m))return A.a(o,c5)
c4=o[c5]}c5=!1
if(a1)if(e6!=null){c5=r[a9]
c6=e6.a
if(!(a8>=0&&a8<m))return A.a(o,a8)
c6=(c3-c5)*c6+(c4-o[a8])*e6.b<0
c5=c6}if(c5)continue B
c5=!1
if(c2===k)if(e1!=null){c5=r[a9]
c6=e1.a
if(!(a8>=0&&a8<m))return A.a(o,a8)
c6=(c3-c5)*c6+(c4-o[a8])*e1.b<0
c5=c6}if(c5)continue B
c7=c0?1:2
c8=c2*3+c7
c5=B.c.U(c8,192)
if(t){if(!(c5>=0&&c5<s.length))return A.a(s,c5)
c9=s[c5]}else c9=p.h(0,c5)
if(c9!=null&&c9.c[B.c.T(c8,192)]!==0)continue B
d0=f.dl(c1,c0)
if(isNaN(d0)){d0=g.$2(c1,c0)
c5=f.bM(B.c.U(c1,64)).d
c6=B.c.T(c1,64)
d1=c0?0:1
d1=c6*2+d1
c5.$flags&2&&A.I(c5)
if(!(d1>=0&&d1<128))return A.a(c5,d1)
c5[d1]=d0}if(d0===1/0)continue B
c5=a&&a4!==c7?q:0
d2=b0+d0+c5
if(d2<f.c7(c8)){d3=j.$3(c3,c4,c7)
c5=d2+d3
if(c5>=e7)continue B
f.bl(c8,d2,a2)
c.c1(0,c5,d3,c8)}}}}$.dt=$.dt+(b+n+m)
if(a)e0.b=!0
return e2},
bt(a,a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={}
u.q.a(a1)
t=a3==null
if(t)s=-1/0
else s=a4?a3.a:a3.b
if(t)r=1/0
else r=a4?a3.c:a3.d
q=J.Y(a1)
p=q.gl(a1)
o=a2==null
n=o?8:2
o=o?null:a2.length
if(o==null)o=0
m=new Float64Array(4+p*n+(o/2|0)*3)
b.a=0
l=new A.hO(b,s,r,m)
l.$1(a)
l.$1(a0)
if(!t){l.$1(s)
l.$1(r)}for(t=q.gp(a1),q=this.b;t.k();){p=t.gm()
l.$1(a4?p.a:p.b)
l.$1(a4?p.c:p.d)
if(a2!=null)continue
for(o=p.d,n=p.b,k=p.a,p=p.c,j=1;j<=3;++j){i=a4?k:n
h=j*q
l.$1(i-h)
l.$1((a4?p:o)+h)}}g=a4?0:1
for(;;){if(!(a2!=null&&g<a2.length))break
if(!(g<a2.length))return A.a(a2,g)
f=a2[g]
l.$1(f-q)
l.$1(f)
l.$1(f+q)
g+=2}e=A.jt(m,0,b.a)
B.h.a4(e)
for(t=b.a,q=e.length,p=e.$flags|0,d=0,g=0;g<t;++g){if(d!==0){if(!(g<q))return A.a(e,g)
o=e[g]
n=d-1
if(!(n>=0&&n<q))return A.a(e,n)
n=o!==e[n]
o=n}else o=!0
if(o){c=d+1
if(!(g<q))return A.a(e,g)
o=e[g]
p&2&&A.I(e)
if(!(d<q))return A.a(e,d)
e[d]=o
d=c}}return A.jt(m,0,d)}}
A.i0.prototype={
$1(a){var t,s,r,q,p=A.e([],u.T)
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.o)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}for(t=this.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.o)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}return p},
$S:77}
A.hZ.prototype={
$1(a){return u.z.a(a).ae(this.a)},
$S:4}
A.hX.prototype={
$3(a,b,c){var t=this,s=t.w
return t.a.cR(t.b,t.c,t.d,new A.hY(t.e,t.f),a,b,new A.b(-s.a,-s.b),c,t.r)},
$S:118}
A.hY.prototype={
$0(){return this.a.$1(this.b)},
$S:79}
A.i_.prototype={
$1(a){var t,s,r
u.H.a(a)
t=a.a
s=this.a
r=!1
if(t>=s.a)if(t<=s.c){t=a.b
t=t>=s.b&&t<=s.d}else t=r
else t=r
return t},
$S:1}
A.hW.prototype={
$1(a){var t=a.a,s=this.a,r=!1
if(t>s.a)if(t<s.c){t=a.b
t=t>s.b&&t<s.d}else t=r
else t=r
return t},
$S:1}
A.hS.prototype={
$0(){var t=this,s=t.a
return A.kx(t.b.bk(A.bT(t.c,t.d).ae(1),s.b),s.gbO())},
$S:80}
A.hT.prototype={
$2(a,b){var t=a.b,s=b.b,r=this.a,q=this.b,p=this.c,o=a.a
if(t===s){s=b.a
p=r.bP().ba(!0,Math.min(o,s),Math.max(o,s),t,q,p)
t=p}else t=r.bP().ba(!1,Math.min(t,s),Math.max(t,s),o,q,p)
return t},
$S:7}
A.hU.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:7}
A.hV.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:7}
A.hR.prototype={
$3(a,b,c){var t=Math.abs(a-this.b),s=Math.abs(b-this.c),r=t>0,q=!0
if(!(r&&s>0))if(!(r&&c===2)){r=s>0&&c===1
q=r}r=q?this.a.c.a:0
return t+s+r},
$S:81}
A.hQ.prototype={
$2(a,b){var t,s,r,q,p,o,n=this,m=n.a,l=B.c.T(a,m),k=B.c.ap(a,m)
if(b){m=n.b
if(!(k>=0&&k<m.length))return A.a(m,k)
t=m[k]}else{m=n.c
if(!(l<m.length))return A.a(m,l)
t=m[l]}if(b){m=n.c
if(!(l<m.length))return A.a(m,l)
s=m[l]}else{m=n.b
if(!(k>=0&&k<m.length))return A.a(m,k)
s=m[k]}if(b){m=n.c
r=l+1
if(!(r<m.length))return A.a(m,r)
q=m[r]}else{m=n.b
r=k+1
if(!(r>=0&&r<m.length))return A.a(m,r)
q=m[r]}if(b){m=n.d
if(!(k>=0&&k<m.length))return A.a(m,k)
r=m[k]
if(r==null){r=A.ko(n.e,t,!0)
B.a.j(m,k,r)
p=r}else p=r}else{m=n.f
if(!(l<m.length))return A.a(m,l)
r=m[l]
if(r==null){r=A.ko(n.e,t,!1)
B.a.j(m,l,r)
p=r}else p=r}for(m=p.length,o=0;o<m;o+=2){if(q>p[o]){r=o+1
if(!(r<m))return A.a(p,r)
r=s<p[r]}else r=!1
if(r)return 1/0}return q-s+n.r.ba(b,s,q,t,n.w,n.x)},
$S:82}
A.hO.prototype={
$1(a){var t,s,r=this
if(a>=r.b&&a<=r.c){t=r.d
s=r.a.a++
t.$flags&2&&A.I(t)
if(!(s<t.length))return A.a(t,s)
t[s]=a}},
$S:38}
A.iv.prototype={
aZ(a){var t=this.a
if(t!=null){if(!(a>=0&&a<t.length))return A.a(t,a)
t=t[a]}else t=this.b.h(0,a)
return t},
bM(a){var t,s=this.a
if(s!=null){if(!(a>=0&&a<s.length))return A.a(s,a)
t=s[a]
if(t==null){t=A.kD()
B.a.j(s,a,t)
s=t}else s=t}else s=this.b.af(a,A.nI())
return s},
c7(a){var t=this.aZ(B.c.U(a,192))
if(t==null)return 1/0
return t.a[B.c.T(a,192)]},
d4(a){var t,s=this.aZ(B.c.U(a,192))
s.toString
t=B.c.T(a,192)
s=s.c
if(s[t]!==0)return!1
s.$flags&2&&A.I(s)
s[t]=1
return!0},
bl(a,b,c){var t=this.bM(B.c.U(a,192)),s=B.c.T(a,192),r=t.a
r.$flags&2&&A.I(r)
r[s]=b
r=t.b
r.$flags&2&&A.I(r)
r[s]=c},
dl(a,b){var t,s,r,q=this.aZ(B.c.U(a,64))
if(q==null)return 0/0
t=q.d
s=B.c.T(a,64)
r=b?0:1
r=s*2+r
if(!(r>=0&&r<128))return A.a(t,r)
return t[r]}}
A.c1.prototype={}
A.it.prototype={
c1(a,b,c,d){var t,s,r,q=this,p=q.d,o=q.a
if(p===o.length){t=p*2
p=new Float64Array(t)
B.h.aj(p,0,o)
q.a=p
p=new Float64Array(t)
B.h.aj(p,0,q.b)
q.b=p
p=new Float64Array(t)
B.h.aj(p,0,q.c)
q.c=p}s=q.d++
for(;s>0;s=r){r=B.c.b5(s-1,1)
if(!q.b1(b,c,d,r))break
q.bJ(r,s)}p=q.a
p.$flags&2&&A.I(p)
if(!(s>=0&&s<p.length))return A.a(p,s)
p[s]=b
p=q.b
p.$flags&2&&A.I(p)
if(!(s<p.length))return A.a(p,s)
p[s]=c
p=q.c
p.$flags&2&&A.I(p)
if(!(s<p.length))return A.a(p,s)
p[s]=d},
b1(a,b,c,d){var t,s,r=this.a
if(!(d<r.length))return A.a(r,d)
t=r[d]
if(a!==t)return a<t
r=this.b
if(!(d<r.length))return A.a(r,d)
s=r[d]
if(b!==s)return b<s
r=this.c
if(!(d<r.length))return A.a(r,d)
return c<r[d]},
bJ(a,b){var t,s=this.a,r=s.length
if(!(a<r))return A.a(s,a)
t=s[a]
s.$flags&2&&A.I(s)
if(!(b>=0&&b<r))return A.a(s,b)
s[b]=t
t=this.b
s=t.length
if(!(a<s))return A.a(t,a)
r=t[a]
t.$flags&2&&A.I(t)
if(!(b<s))return A.a(t,b)
t[b]=r
r=this.c
t=r.length
if(!(a<t))return A.a(r,a)
s=r[a]
r.$flags&2&&A.I(r)
if(!(b<t))return A.a(r,b)
r[b]=s},
ds(a){var t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=j.length
if(0>=i)return A.a(j,0)
t=B.e.cg(j[0])
s=--k.d
if(s===0)return t
r=k.a
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
r=k.b
if(!(s<r.length))return A.a(r,s)
p=r[s]
if(!(s<i))return A.a(j,s)
o=j[s]
for(n=0;m=n*2+1,m<s;n=m){l=m+1
if(l<s){j=k.a
if(!(l<j.length))return A.a(j,l)
j=j[l]
i=k.b
if(!(l<i.length))return A.a(i,l)
i=i[l]
r=k.c
if(!(l<r.length))return A.a(r,l)
r=k.b1(j,i,r[l],m)
j=r}else j=!1
if(j)m=l
if(k.b1(q,p,o,m))break
k.bJ(m,n)}j=k.a
j.$flags&2&&A.I(j)
if(!(n>=0&&n<j.length))return A.a(j,n)
j[n]=q
j=k.b
j.$flags&2&&A.I(j)
if(!(n<j.length))return A.a(j,n)
j[n]=p
j=k.c
j.$flags&2&&A.I(j)
if(!(n<j.length))return A.a(j,n)
j[n]=o
return t}}
A.c0.prototype={}
A.d2.prototype={
cp(a,b){var t,s,r,q=this,p=u.Z,o=A.e([],p),n=A.e([],p),m=A.e([],p)
for(p=a.length,t=0;t<p;t+=4){s=t+1
if(!(s<p))return A.a(a,s)
s=a[s]
r=t+3
if(!(r<p))return A.a(a,r)
if(s===a[r])B.a.n(o,t)
else{s=a[t]
r=t+2
if(!(r<p))return A.a(a,r)
if(s===a[r])B.a.n(n,t)
else B.a.n(m,t)}}p=new A.ii(a)
s=u.gN
r=s.a(p.$2(o,1))
q.b!==$&&A.jU()
q.b=r
r=s.a(p.$2(n,0))
q.c!==$&&A.jU()
q.c=r
p=s.a(p.$2(m,-1))
q.d!==$&&A.jU()
q.d=p},
ba(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k=this,j=new A.ih(k,a,b,c,d,e,f)
if(a){t=k.b
t===$&&A.ek()
s=t}else{t=k.c
t===$&&A.ek()
s=t}r=a?1:0
t=k.a.b
q=d+t
p=A.ky(s,r,d-t)
t=s.length
o=0
for(;;){if(p<t){n=p+r
if(!(n<t))return A.a(s,n)
n=s[n]<=q}else n=!1
if(!n)break
n=j.$2(s,p)
if(typeof n!=="number")return A.aA(n)
o+=n
p+=4}if(a){t=k.c
t===$&&A.ek()
m=t}else{t=k.b
t===$&&A.ek()
m=t}l=a?0:1
p=A.ky(m,l,b)
t=m.length
for(;;){if(p<t){n=p+l
if(!(n<t))return A.a(m,n)
n=m[n]<c}else n=!1
if(!n)break
n=j.$2(m,p)
if(typeof n!=="number")return A.aA(n)
o+=n
p+=4}p=0
for(;;){t=k.d
t===$&&A.ek()
if(!(p<t.length))break
t=j.$2(t,p)
if(typeof t!=="number")return A.aA(t)
o+=t
p+=4}return o}}
A.ii.prototype={
$2(a,b){var t,s,r,q
u.L.a(a)
if(b>=0)B.a.N(a,new A.ij(this.a,b))
t=a.length
s=new Float64Array(t*4)
for(t=this.a,r=0;r<a.length;++r){q=r*4
B.h.a_(s,q,q+4,t,a[r])}return s},
$S:83}
A.ij.prototype={
$2(a,b){var t,s,r,q,p
A.Q(a)
A.Q(b)
t=this.a
s=this.b
r=a+s
q=t.length
if(!(r>=0&&r<q))return A.a(t,r)
r=t[r]
s=b+s
if(!(s>=0&&s<q))return A.a(t,s)
p=B.e.L(r,t[s])
return p===0?a-b:p},
$S:25}
A.ih.prototype={
$2(a,b){var t,s,r,q,p=this,o=a.length
if(!(b<o))return A.a(a,b)
t=a[b]
s=b+1
if(!(s<o))return A.a(a,s)
s=a[s]
r=b+2
if(!(r<o))return A.a(a,r)
r=a[r]
q=b+3
if(!(q<o))return A.a(a,q)
return p.a.a.cl(p.b,p.c,p.d,p.e,t,s,r,a[q],p.f,p.r)},
$S:84}
A.cX.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.cX&&A.as(b)===A.as(this)&&b.a===this.a},
gC(a){return A.aD(A.as(this),this.a,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
X(a){var t,s
if(a.d)return B.S.X(a)
t=a.z
if(t==null)t=A.ds(a,a.a,!0,this.a)
s=a.Q
return new A.G(t,s==null?A.ds(a,a.b,!1,this.a):s)},
a7(a){var t,s
if(a.d)return B.S.a7(a)
t=this.X(a)
s=A.e([t.a],u.g)
B.a.u(s,a.ax)
s.push(t.b)
return new A.a3(A.af(s,u.H),!1)}}
A.ja.prototype={
$1(a){var t,s,r,q
A.iA(a)
t=null
try{s=u.f.a(B.E.d8(A.x(a.data),null))
t=A.nm(s)}catch(q){r=A.jV(q)
t=A.ao(["error",J.aY(r)],u.N,u.X)}A.iA(v.G.self).postMessage(B.E.da(t,null))},
$S:117}
A.d1.prototype={}
A.iC.prototype={
$1(a){return A.ao(["leafColumns",a.gdU()],u.N,u.X)},
$S:86}
A.iD.prototype={
$1(a){return new A.bi(A.Q(u.G.a(a).h(0,"leafColumns")))},
$S:87}
A.iE.prototype={
$1(a){return A.ao(["sweeps",a.gdP(),"refinementBudget",a.gdO(),"maxDummyNodes",a.gdY(),"ranking",A.k8(a.ge4()),"fixedRanks",a.gdQ()],u.N,u.X)},
$S:88}
A.iO.prototype={
$1(a){var t,s
u.G.a(a)
t=A.Q(a.h(0,"sweeps"))
s=A.Q(a.h(0,"refinementBudget"))
return new A.aR(t,A.Q(a.h(0,"maxDummyNodes")),s,A.bK(B.ai,A.x(a.h(0,"ranking")),u.e4),u.f.a(a.h(0,"fixedRanks")).V(0,u.N,u.S))},
$S:89}
A.iP.prototype={
$1(a){return A.l(u.N,u.X)},
$S:90}
A.iQ.prototype={
$1(a){u.G.a(a)
return B.Y},
$S:91}
A.iR.prototype={
$1(a){return A.ao(["startAngle",a.gdH()],u.N,u.X)},
$S:92}
A.iS.prototype={
$1(a){return new A.bc(A.a6(u.G.a(a).h(0,"startAngle")))},
$S:93}
A.iT.prototype={
$1(a){return A.ao(["iterations",a.gdT(),"idealLength",a.gdR(),"theta",a.ge5()],u.N,u.X)},
$S:94}
A.iU.prototype={
$1(a){u.G.a(a)
return new A.b4(A.Q(a.h(0,"iterations")),A.a6(a.h(0,"idealLength")),A.a6(a.h(0,"theta")))},
$S:95}
A.iV.prototype={
$1(a){var t,s,r,q,p,o=A.e([],u.bj)
for(t=a.gdX(),s=t.length,r=u.s,q=0;q<s;++q){p=t[q]
o.push(A.e([p.a,p.b],r))}return A.ao(["marriages",o,"spouseSpacing",a.gdG()],u.N,u.X)},
$S:96}
A.iF.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k
u.G.a(a)
t=A.e([],u.eZ)
for(s=u.j,s=J.aX(s.a(a.h(0,"marriages")),s),r=s.$ti,s=new A.J(s,s.gl(0),r.i("J<t.E>")),r=r.i("t.E");s.k();){q=s.d
if(q==null)q=r.a(q)
p=J.Y(q)
o=p.gl(q)===2
n=null
if(o){m=p.h(q,0)
A.x(m)
l=p.h(q,1)
A.x(l)
n=l
k=m}else k=null
if(!o)throw A.f(A.aL("Pattern matching error"))
t.push(new A.G(k,n))}return new A.b6(t,A.a6(a.h(0,"spouseSpacing")))},
$S:97}
A.iG.prototype={
$1(a){return A.ao(["inner",A.ej(a.gdS()),"outer",A.ej(a.ge0()),"padding",a.ge1()],u.N,u.X)},
$S:98}
A.iH.prototype={
$1(a){var t,s,r
u.G.a(a)
t=u.f
s=u.N
r=u.X
return new A.b7(A.dn(t.a(a.h(0,"inner")).V(0,s,r)),A.dn(t.a(a.h(0,"outer")).V(0,s,r)),A.a6(a.h(0,"padding")))},
$S:99}
A.iI.prototype={
$1(a){return A.ao(["base",A.ej(a.gc3()),"mainAxis",a.gdV(),"crossAxis",a.gdN()],u.N,u.X)},
$S:100}
A.iJ.prototype={
$1(a){u.G.a(a)
return new A.bd(A.dn(u.f.a(a.h(0,"base")).V(0,u.N,u.X)),A.c2(a.h(0,"mainAxis")),A.c2(a.h(0,"crossAxis")))},
$S:101}
A.iK.prototype={
$1(a){return A.ao(["base",A.ej(a.gc3()),"pinned",A.dr(a.gb8().ge2(),A.l4(),u.H),"alignments",A.kO(a.gb8().gdK()),"ordering",A.kO(a.gb8().ge_()),"gap",a.gb8().gdD()],u.N,u.X)},
$S:102}
A.iL.prototype={
$1(a){var t,s,r,q,p,o,n,m
u.G.a(a)
t=u.N
s=A.dn(u.f.a(a.h(0,"base")).V(0,t,u.X))
r=u.H
q=A.dp(a.h(0,"pinned"),A.l1(),r)
p=A.kP(a.h(0,"alignments"))
o=A.kP(a.h(0,"ordering"))
n=A.a6(a.h(0,"gap"))
m=u.w
return new A.b1(s,new A.h0(A.bo(q,t,r),A.af(p,m),A.af(o,m),n))},
$S:103}
A.iM.prototype={
$1(a){return A.ao(["base",A.ej(a.gc3()),"clearance",a.gdM(),"portSpacing",a.ge3(),"margin",a.gdW()],u.N,u.X)},
$S:104}
A.iN.prototype={
$1(a){u.G.a(a)
return new A.be(A.dn(u.f.a(a.h(0,"base")).V(0,u.N,u.X)),A.a6(a.h(0,"clearance")),A.a6(a.h(0,"portSpacing")),A.a6(a.h(0,"margin")))},
$S:105}
A.h1.prototype={
$1(a){var t=A.ei(a)
return new A.aq(t.a,t.b)},
$S:106}
A.i5.prototype={
$1(a){return a==null?null:A.ei(a)},
$S:107}
A.i3.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
u.f.a(a)
t=A.dq(a.h(0,"source"))
s=A.dq(a.h(0,"target"))
r=A.bK(B.w,A.x(a.h(0,"orientation")),u.Q)
q=A.c2(a.h(0,"selfLoop"))
p=A.c2(a.h(0,"feedback"))
o=A.Q(a.h(0,"parallelIndex"))
n=A.Q(a.h(0,"sourceIndex"))
m=A.Q(a.h(0,"sourceCount"))
l=A.Q(a.h(0,"targetIndex"))
k=A.Q(a.h(0,"targetCount"))
j=this.a
i=j.$1(a.h(0,"sourcePort"))
j=j.$1(a.h(0,"targetPort"))
h=this.b
g=A.Q(a.h(0,"obstacles"))
if(!(g>=0&&g<h.length))return A.a(h,g)
g=h[g]
h=A.e([],u.t)
for(f=J.C(u.j.a(a.h(0,"occupiedRoutes")));f.k();)h.push(A.jO(f.gm()))
return new A.a8(t,s,r,q,p,o,n,m,l,k,i,j,g,h,A.jO(a.h(0,"waypoints")))},
$S:108}
A.i4.prototype={
$1(a){u.M.a(a)
return A.ao(["points",A.j3(a.a),"avoidedObstacles",a.b],u.N,u.K)},
$S:109};(function aliases(){var t=J.br.prototype
t.cm=t.q
t=A.t.prototype
t.bo=t.a_
t=A.bp.prototype
t.bn=t.ah})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._static_1,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers.installStaticTearOff
t(J,"mR","lU",39)
t(A,"nc","m1",39)
s(A.aU.prototype,"gd5","D",51)
r(A,"nf","mI",28)
r(A,"l_","me",111)
q(A.m.prototype,"gaR","an",6)
q(A.dT.prototype,"gdm","ca",13)
s(A.aB.prototype,"gb6","n",68)
p(A,"nI","mq",112)
o(A,"l8",2,null,["$1$2","$2"],["la",function(a,b){return A.la(a,b,u.o)}],22,0)
o(A,"l7",2,null,["$1$2","$2"],["l9",function(a,b){return A.l9(a,b,u.o)}],22,0)
r(A,"l4","nj",114)
r(A,"l1","ei",115)
r(A,"l3","j3",116)
r(A,"np","nk",85)
r(A,"l2","dq",78)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.n,null)
r(A.n,[A.jw,J.dN,A.cT,J.bE,A.i,A.cu,A.am,A.F,A.X,A.i7,A.J,A.cJ,A.a9,A.cV,A.cA,A.ax,A.U,A.bl,A.cd,A.cv,A.bZ,A.bf,A.id,A.h8,A.h3,A.aI,A.ae,A.an,A.im,A.iy,A.aK,A.eb,A.iw,A.aM,A.d6,A.ee,A.ai,A.t,A.d9,A.dj,A.d7,A.eg,A.dB,A.dD,A.ir,A.e9,A.cW,A.ik,A.cC,A.D,A.bR,A.cf,A.b,A.aq,A.m,A.dT,A.bP,A.at,A.bF,A.h0,A.fm,A.d0,A.hh,A.fM,A.P,A.aj,A.f4,A.en,A.cs,A.dy,A.bp,A.a8,A.a3,A.dI,A.dH,A.fL,A.cS,A.hx,A.bv,A.hy,A.hN,A.iv,A.c1,A.it,A.c0,A.d2,A.d1])
r(J.dN,[J.dQ,J.cD,J.cF,J.cb,J.cc,J.bM,J.bN])
r(J.cF,[J.br,J.B,A.bQ,A.cN])
r(J.br,[J.e0,J.bx,J.b8])
s(J.dO,A.cT)
s(J.fG,J.B)
r(J.bM,[J.ca,J.cE])
r(A.i,[A.by,A.q,A.ap,A.R,A.bg,A.bL,A.bY,A.aF])
r(A.by,[A.bG,A.dl])
s(A.d3,A.bG)
s(A.d_,A.dl)
r(A.am,[A.dA,A.eQ,A.dL,A.dz,A.e6,A.j6,A.j8,A.il,A.h6,A.ip,A.jf,A.jg,A.iY,A.iZ,A.j_,A.jc,A.jd,A.fg,A.eT,A.eZ,A.eU,A.eX,A.eY,A.eW,A.fl,A.hi,A.fq,A.fy,A.fz,A.fA,A.fB,A.fC,A.fD,A.fR,A.fS,A.fT,A.fW,A.fU,A.fV,A.fY,A.fZ,A.h_,A.hn,A.hl,A.ht,A.hu,A.hw,A.i9,A.ia,A.ic,A.f5,A.f6,A.f7,A.fe,A.ff,A.fb,A.fa,A.fc,A.fd,A.jm,A.jn,A.jo,A.jp,A.eF,A.eK,A.eP,A.eG,A.eI,A.eL,A.eM,A.eJ,A.eE,A.eN,A.ex,A.eB,A.eC,A.ey,A.eA,A.ez,A.es,A.ep,A.et,A.er,A.f3,A.f0,A.jh,A.ji,A.jj,A.jl,A.fr,A.fs,A.fu,A.fv,A.hd,A.he,A.ha,A.hf,A.hj,A.hk,A.i1,A.hK,A.hL,A.hH,A.hC,A.hD,A.i0,A.hZ,A.hX,A.i_,A.hW,A.hR,A.hO,A.ja,A.iC,A.iD,A.iE,A.iO,A.iP,A.iQ,A.iR,A.iS,A.iT,A.iU,A.iV,A.iF,A.iG,A.iH,A.iI,A.iJ,A.iK,A.iL,A.iM,A.iN,A.h1,A.i5,A.i3,A.i4])
r(A.dA,[A.ig,A.eR,A.fH,A.j7,A.h4,A.h7,A.is,A.j0,A.je,A.h2,A.eS,A.fh,A.fj,A.fk,A.fi,A.fo,A.fp,A.fx,A.fO,A.fQ,A.fX,A.fP,A.hm,A.ho,A.hq,A.hr,A.hs,A.ib,A.i8,A.f8,A.f9,A.eO,A.eH,A.eD,A.eu,A.ev,A.eq,A.ew,A.f2,A.jk,A.ft,A.fw,A.hb,A.h9,A.hg,A.hI,A.hJ,A.hz,A.hE,A.hB,A.hT,A.hU,A.hV,A.hQ,A.ii,A.ij,A.ih])
s(A.aZ,A.d_)
r(A.F,[A.bH,A.b9,A.d5,A.ec])
r(A.X,[A.bO,A.cY,A.dR,A.e8,A.e3,A.ea,A.cG,A.dw,A.aO,A.cZ,A.e7,A.ce,A.dC])
r(A.q,[A.w,A.bJ,A.O,A.E,A.z,A.bX,A.d8])
r(A.w,[A.a4,A.a0,A.S,A.cI,A.ed,A.d4])
s(A.b2,A.ap)
s(A.c9,A.bg)
s(A.c8,A.bL)
r(A.bl,[A.cg,A.ch])
s(A.G,A.cg)
s(A.ci,A.ch)
s(A.ck,A.cd)
s(A.bV,A.ck)
s(A.cw,A.bV)
s(A.aw,A.cv)
r(A.bf,[A.cx,A.de,A.dk])
s(A.cy,A.cx)
s(A.aQ,A.dL)
s(A.cP,A.cY)
r(A.e6,[A.e5,A.c7])
r(A.cN,[A.dU,A.ag])
r(A.ag,[A.da,A.dc])
s(A.db,A.da)
s(A.bt,A.db)
s(A.dd,A.dc)
s(A.cM,A.dd)
r(A.bt,[A.dV,A.cK])
r(A.cM,[A.dW,A.cL,A.dX,A.dY,A.dZ,A.cO,A.e_])
s(A.cj,A.ea)
s(A.aU,A.de)
s(A.bW,A.dk)
s(A.dS,A.cG)
s(A.fI,A.dB)
r(A.dD,[A.fK,A.fJ])
s(A.iq,A.ir)
r(A.aO,[A.cR,A.dJ])
r(A.e9,[A.aP,A.bs,A.bI,A.bq,A.bb])
r(A.at,[A.b_,A.b1,A.b4,A.b6,A.b7,A.aR,A.bc,A.bd,A.be,A.bi])
r(A.dz,[A.eV,A.fn,A.fN,A.hp,A.i2,A.f_,A.f1,A.hc,A.hM,A.hG,A.hY,A.hS])
r(A.bp,[A.cz,A.bS,A.cQ,A.cX])
s(A.aB,A.t)
t(A.dl,A.t)
t(A.da,A.t)
t(A.db,A.U)
t(A.dc,A.t)
t(A.dd,A.U)
t(A.ck,A.dj)
t(A.dk,A.eg)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",h:"double",ab:"num",d:"String",r:"bool",bR:"Null",j:"List",n:"Object",p:"Map",Z:"JSObject"},mangledNames:{},types:["r(d)","r(b)","h(b)","h(m)","m(m)","r(h)","r(m)","h(b,b)","r(aj)","r(P)","c(d,d)","d(P)","r(b,b)","h(d)","d(d)","j<d>()","c(P)","b()","b(b)","c(h,h)","h(j<b>)","c(c,P)","0^(0^,0^)<ab>","D<d,b>(d,b)","h(h,d)","c(c,c)","m(m,m)","~(n?,n?)","@(@)","h(h,aq)","D<@,@>(d,j<P>)","@(d)","b(h,h)","r(bF)","r(j<b>)","h(h,b)","r(D<d,m>)","h(+(b,b))","~(h)","c(@,@)","r(D<d,b>)","c(c,d)","bP(d?)","D<d,h>(d,h)","h(ab,h)","~(@,@)","d(aj)","m(p<d,b>)","j<b>(j<b>)","m(d)","P(P)","r(n?)","r(h,h,h,h)","~()","r(+(c,c))","c(m,m)","cs?(h,p<d,j<b>>)","h()","c(D<d,m>,D<d,m>)","b(c)","h(c)","b(b,h)","c(aj)","j<d>(d)","b(d,b)","~(r,h,h,h)","c(+(h,h),+(h,h))","@(@,d)","~(n?)","p<d,a8>()","b(b,b)","c(P,P)","r(d,h)","j<c>()","r(j<d>)","a8(d,d)","h(j<b>,j<b>)","j<m>(h)","m(n?)","j<m>()","d2()","h(h,h,c)","h(c,r)","b3(j<c>,c)","h(b3,c)","j<h>(m)","p<d,n?>(bi)","bi(p<d,n?>)","p<d,n?>(aR)","aR(p<d,n?>)","p<d,n?>(b_)","b_(p<d,n?>)","p<d,n?>(bc)","bc(p<d,n?>)","p<d,n?>(b4)","b4(p<d,n?>)","p<d,n?>(b6)","b6(p<d,n?>)","p<d,n?>(b7)","b7(p<d,n?>)","p<d,n?>(bd)","bd(p<d,n?>)","p<d,n?>(b1)","b1(p<d,n?>)","p<d,n?>(be)","be(p<d,n?>)","aq(n?)","b?(n?)","a8(n?)","p<d,n>(a3)","c(p<d,c>)","c(c)","c1()","c(aj,aj)","j<h>(b)","b(n?)","j<j<h>>(j<b>)","bR(Z)","j<b>?(aB,c0,r)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.G&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.ci&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.my(v.typeUniverse,JSON.parse('{"b8":"br","e0":"br","bx":"br","nQ":"bQ","dQ":{"r":[],"M":[]},"cD":{"M":[]},"cF":{"Z":[]},"br":{"Z":[]},"B":{"j":["1"],"q":["1"],"Z":[],"i":["1"],"ad":["1"]},"dO":{"cT":[]},"fG":{"B":["1"],"j":["1"],"q":["1"],"Z":[],"i":["1"],"ad":["1"]},"bE":{"K":["1"]},"bM":{"h":[],"ab":[],"b0":["ab"]},"ca":{"h":[],"c":[],"ab":[],"b0":["ab"],"M":[]},"cE":{"h":[],"ab":[],"b0":["ab"],"M":[]},"bN":{"d":[],"b0":["d"],"ad":["@"],"M":[]},"by":{"i":["2"]},"cu":{"K":["2"]},"bG":{"by":["1","2"],"i":["2"],"i.E":"2"},"d3":{"bG":["1","2"],"by":["1","2"],"q":["2"],"i":["2"],"i.E":"2"},"d_":{"t":["2"],"j":["2"],"by":["1","2"],"q":["2"],"i":["2"]},"aZ":{"d_":["1","2"],"t":["2"],"j":["2"],"by":["1","2"],"q":["2"],"i":["2"],"t.E":"2","i.E":"2"},"bH":{"F":["3","4"],"p":["3","4"],"F.K":"3","F.V":"4"},"bO":{"X":[]},"q":{"i":["1"]},"w":{"q":["1"],"i":["1"]},"a4":{"w":["1"],"q":["1"],"i":["1"],"w.E":"1","i.E":"1"},"J":{"K":["1"]},"ap":{"i":["2"],"i.E":"2"},"b2":{"ap":["1","2"],"q":["2"],"i":["2"],"i.E":"2"},"cJ":{"K":["2"]},"a0":{"w":["2"],"q":["2"],"i":["2"],"w.E":"2","i.E":"2"},"R":{"i":["1"],"i.E":"1"},"a9":{"K":["1"]},"bg":{"i":["1"],"i.E":"1"},"c9":{"bg":["1"],"q":["1"],"i":["1"],"i.E":"1"},"cV":{"K":["1"]},"bJ":{"q":["1"],"i":["1"],"i.E":"1"},"cA":{"K":["1"]},"bL":{"i":["+(c,1)"],"i.E":"+(c,1)"},"c8":{"bL":["1"],"q":["+(c,1)"],"i":["+(c,1)"],"i.E":"+(c,1)"},"ax":{"K":["+(c,1)"]},"S":{"w":["1"],"q":["1"],"i":["1"],"w.E":"1","i.E":"1"},"G":{"cg":[],"bl":[]},"ci":{"ch":[],"bl":[]},"cw":{"bV":["1","2"],"ck":["1","2"],"cd":["1","2"],"dj":["1","2"],"p":["1","2"]},"cv":{"p":["1","2"]},"aw":{"cv":["1","2"],"p":["1","2"]},"bY":{"i":["1"],"i.E":"1"},"bZ":{"K":["1"]},"cx":{"bf":["1"],"bU":["1"],"q":["1"],"i":["1"]},"cy":{"cx":["1"],"bf":["1"],"bU":["1"],"q":["1"],"i":["1"]},"dL":{"am":[],"b5":[]},"aQ":{"am":[],"b5":[]},"cP":{"X":[]},"dR":{"X":[]},"e8":{"X":[]},"am":{"b5":[]},"dz":{"am":[],"b5":[]},"dA":{"am":[],"b5":[]},"e6":{"am":[],"b5":[]},"e5":{"am":[],"b5":[]},"c7":{"am":[],"b5":[]},"e3":{"X":[]},"b9":{"F":["1","2"],"kg":["1","2"],"p":["1","2"],"F.K":"1","F.V":"2"},"O":{"q":["1"],"i":["1"],"i.E":"1"},"aI":{"K":["1"]},"E":{"q":["1"],"i":["1"],"i.E":"1"},"ae":{"K":["1"]},"z":{"q":["D<1,2>"],"i":["D<1,2>"],"i.E":"D<1,2>"},"an":{"K":["D<1,2>"]},"cg":{"bl":[]},"ch":{"bl":[]},"bQ":{"Z":[],"M":[]},"cN":{"Z":[]},"dU":{"Z":[],"M":[]},"ag":{"ay":["1"],"Z":[],"ad":["1"]},"bt":{"t":["h"],"ag":["h"],"j":["h"],"ay":["h"],"q":["h"],"Z":[],"ad":["h"],"i":["h"],"U":["h"]},"cM":{"t":["c"],"ag":["c"],"j":["c"],"ay":["c"],"q":["c"],"Z":[],"ad":["c"],"i":["c"],"U":["c"]},"dV":{"bt":[],"t":["h"],"ag":["h"],"j":["h"],"ay":["h"],"q":["h"],"Z":[],"ad":["h"],"i":["h"],"U":["h"],"M":[],"t.E":"h","U.E":"h"},"cK":{"bt":[],"b3":[],"t":["h"],"ag":["h"],"j":["h"],"ay":["h"],"q":["h"],"Z":[],"ad":["h"],"i":["h"],"U":["h"],"M":[],"t.E":"h","U.E":"h"},"dW":{"t":["c"],"ag":["c"],"j":["c"],"ay":["c"],"q":["c"],"Z":[],"ad":["c"],"i":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"cL":{"dM":[],"t":["c"],"ag":["c"],"j":["c"],"ay":["c"],"q":["c"],"Z":[],"ad":["c"],"i":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"dX":{"t":["c"],"ag":["c"],"j":["c"],"ay":["c"],"q":["c"],"Z":[],"ad":["c"],"i":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"dY":{"t":["c"],"ag":["c"],"j":["c"],"ay":["c"],"q":["c"],"Z":[],"ad":["c"],"i":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"dZ":{"t":["c"],"ag":["c"],"j":["c"],"ay":["c"],"q":["c"],"Z":[],"ad":["c"],"i":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"cO":{"t":["c"],"ag":["c"],"j":["c"],"ay":["c"],"q":["c"],"Z":[],"ad":["c"],"i":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"e_":{"jC":[],"t":["c"],"ag":["c"],"j":["c"],"ay":["c"],"q":["c"],"Z":[],"ad":["c"],"i":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"ea":{"X":[]},"cj":{"X":[]},"aM":{"K":["1"]},"aF":{"i":["1"],"i.E":"1"},"d5":{"F":["1","2"],"lN":["1","2"],"p":["1","2"],"F.K":"1","F.V":"2"},"bX":{"q":["1"],"i":["1"],"i.E":"1"},"d6":{"K":["1"]},"aU":{"bf":["1"],"ki":["1"],"bU":["1"],"q":["1"],"i":["1"]},"ai":{"K":["1"]},"t":{"j":["1"],"q":["1"],"i":["1"]},"F":{"p":["1","2"]},"d8":{"q":["2"],"i":["2"],"i.E":"2"},"d9":{"K":["2"]},"cd":{"p":["1","2"]},"bV":{"ck":["1","2"],"cd":["1","2"],"dj":["1","2"],"p":["1","2"]},"cI":{"w":["1"],"q":["1"],"i":["1"],"w.E":"1","i.E":"1"},"d7":{"K":["1"]},"bf":{"bU":["1"],"q":["1"],"i":["1"]},"de":{"bf":["1"],"bU":["1"],"q":["1"],"i":["1"]},"bW":{"bf":["1"],"eg":["1"],"bU":["1"],"q":["1"],"i":["1"]},"ec":{"F":["d","@"],"p":["d","@"],"F.K":"d","F.V":"@"},"ed":{"w":["d"],"q":["d"],"i":["d"],"w.E":"d","i.E":"d"},"cG":{"X":[]},"dS":{"X":[]},"h":{"ab":[],"b0":["ab"]},"c":{"ab":[],"b0":["ab"]},"j":{"q":["1"],"i":["1"]},"ab":{"b0":["ab"]},"bU":{"q":["1"],"i":["1"]},"d":{"b0":["d"]},"e9":{"cB":[]},"dw":{"X":[]},"cY":{"X":[]},"aO":{"X":[]},"cR":{"X":[]},"dJ":{"X":[]},"cZ":{"X":[]},"e7":{"X":[]},"ce":{"X":[]},"dC":{"X":[]},"cW":{"X":[]},"d4":{"w":["1"],"q":["1"],"i":["1"],"w.E":"1","i.E":"1"},"cf":{"ma":[]},"aP":{"cB":[]},"bs":{"cB":[]},"b_":{"at":[]},"bI":{"cB":[]},"b1":{"at":[]},"b4":{"at":[]},"b6":{"at":[]},"b7":{"at":[]},"bq":{"cB":[]},"aR":{"at":[]},"bc":{"at":[]},"bd":{"at":[]},"be":{"at":[]},"bi":{"at":[]},"cz":{"bp":[]},"bb":{"cB":[]},"aB":{"t":["j<b>"],"j":["j<b>"],"q":["j<b>"],"i":["j<b>"],"t.E":"j<b>"},"bS":{"bp":[]},"cQ":{"bp":[]},"cX":{"bp":[]},"lQ":{"j":["c"],"q":["c"],"i":["c"]},"jC":{"j":["c"],"q":["c"],"i":["c"]},"md":{"j":["c"],"q":["c"],"i":["c"]},"lP":{"j":["c"],"q":["c"],"i":["c"]},"mb":{"j":["c"],"q":["c"],"i":["c"]},"dM":{"j":["c"],"q":["c"],"i":["c"]},"mc":{"j":["c"],"q":["c"],"i":["c"]},"lM":{"j":["h"],"q":["h"],"i":["h"]},"b3":{"j":["h"],"q":["h"],"i":["h"]}}'))
A.mx(v.typeUniverse,JSON.parse('{"dl":2,"ag":1,"de":1,"dk":1,"dB":2,"dD":2}'))
var u=(function rtii(){var t=A.W
return{w:t("bF"),F:t("b0<@>"),a1:t("bI"),p:t("P"),R:t("aj"),M:t("a3"),k:t("a8"),O:t("q<@>"),bU:t("X"),gN:t("b3"),_:t("b5"),Q:t("aP"),cC:t("dI"),I:t("aQ<h>"),J:t("aQ<c>"),B:t("i<j<b>>"),gr:t("i<b>"),fA:t("i<m>"),bM:t("i<h>"),hf:t("i<@>"),hb:t("i<c>"),fW:t("B<bF>"),b:t("B<P>"),aO:t("B<aj>"),r:t("B<dM>"),t:t("B<j<b>>"),fn:t("B<j<m>>"),bj:t("B<j<d>>"),gy:t("B<j<h>>"),d2:t("B<D<d,b>>"),e3:t("B<n>"),g:t("B<b>"),gR:t("B<+(j<b>,h)>"),eZ:t("B<+(d,d)>"),aK:t("B<+(d,c)>"),fD:t("B<+(h,h)>"),ce:t("B<+(c,c)>"),cb:t("B<+(d,d,h)>"),T:t("B<m>"),U:t("B<bv>"),s:t("B<d>"),E:t("B<d0>"),n:t("B<h>"),gn:t("B<@>"),Z:t("B<c>"),aP:t("ad<@>"),v:t("cD"),m:t("Z"),cj:t("b8"),aU:t("ay<@>"),e4:t("bq"),e2:t("bP"),ej:t("bs"),ha:t("cI<d>"),c:t("j<P>"),ac:t("j<aj>"),f0:t("j<dM>"),u:t("j<j<b>>"),fN:t("j<D<d,b>>"),i:t("j<b>"),q:t("j<m>"),cm:t("j<m>()"),a:t("j<d>"),j:t("j<@>"),L:t("j<c>"),d:t("D<d,b>"),l:t("D<d,m>"),fm:t("D<d,h>"),bz:t("D<@,@>"),x:t("p<d,a8>"),W:t("p<d,b>"),D:t("p<d,m>"),a0:t("p<d,h>"),g6:t("p<d,c>"),f:t("p<@,@>"),by:t("p<d,j<b>>"),G:t("p<d,n?>"),d4:t("bt"),P:t("bR"),K:t("n"),H:t("b"),h:t("bS"),dg:t("bb"),gT:t("nR"),bQ:t("+()"),C:t("+(b,b)"),b7:t("+(m,aP)"),d6:t("+(m,m)"),fz:t("+(d,d)"),a6:t("+(h,h)"),dL:t("+(c,c)"),cu:t("+(m,b,c)"),z:t("m"),gx:t("S<b>"),bJ:t("S<d>"),cq:t("bU<d>"),Y:t("aq"),N:t("d"),dm:t("M"),ak:t("bx"),am:t("bW<d>"),fZ:t("c1"),cA:t("aF<j<b>>"),d9:t("aF<+(b3,c)>"),bn:t("aF<+(c,c)>"),y:t("r"),ai:t("r(j<b>)"),V:t("h"),A:t("@"),S:t("c"),d1:t("a3?"),h6:t("b3?"),eH:t("k9<bR>?"),an:t("Z?"),fO:t("j<j<b>>?"),f_:t("j<b>?"),bE:t("j<@>?"),eg:t("j<c>?"),a7:t("p<d,aq>?"),X:t("n?"),dk:t("d?"),e:t("ee?"),ca:t("c1?"),fQ:t("r?"),cD:t("h?"),gs:t("c?"),cg:t("ab?"),o:t("ab"),fH:t("~(d,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a8=J.dN.prototype
B.a=J.B.prototype
B.c=J.ca.prototype
B.e=J.bM.prototype
B.j=J.bN.prototype
B.a9=J.b8.prototype
B.aa=J.cF.prototype
B.h=A.cK.prototype
B.x=A.cL.prototype
B.T=J.e0.prototype
B.A=J.bx.prototype
B.p=new A.aQ(A.l7(),u.I)
B.X=new A.aQ(A.l7(),u.J)
B.o=new A.aQ(A.l8(),u.I)
B.B=new A.aQ(A.l8(),u.J)
B.Y=new A.b_()
B.Z=new A.cA(A.W("cA<0&>"))
B.C=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.a_=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.a4=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.a0=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.a3=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.a2=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.a1=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.D=function(hooks) { return hooks; }

B.E=new A.fI()
B.b=new A.i7()
B.r=new A.bI(0,"horizontal")
B.a6=new A.cC("Point is not finite")
B.a7=new A.cC("Invalid rectangle")
B.d=new A.aP(0,"topToBottom")
B.F=new A.aP(1,"leftToRight")
B.f=new A.aP(2,"bottomToTop")
B.G=new A.aP(3,"rightToLeft")
B.ab=new A.fJ(null)
B.ac=new A.fK(null)
B.H=new A.bq(0,"sources")
B.I=new A.bq(1,"sinks")
B.J=new A.bq(2,"compact")
B.q={}
B.ao=new A.aw(B.q,[],A.W("aw<d,c>"))
B.ad=new A.aR(4,1e4,2e4,B.J,B.ao)
B.ag=new A.bs(0.5,1,"center")
B.ae=new A.bs(0,0,"start")
B.af=new A.bs(1,2,"end")
B.ah=t([B.ae,B.ag,B.af],A.W("B<bs>"))
B.a5=new A.bI(1,"vertical")
B.K=t([B.r,B.a5],A.W("B<bI>"))
B.L=t([0.5,1,1.5,2,3,4],u.n)
B.U=new A.bb(0,"left")
B.t=new A.bb(1,"right")
B.V=new A.bb(2,"top")
B.z=new A.bb(3,"bottom")
B.M=t([B.U,B.t,B.V,B.z],A.W("B<bb>"))
B.ai=t([B.H,B.I,B.J],A.W("B<bq>"))
B.aC=t([],u.b)
B.v=t([],u.aO)
B.aj=t([],u.r)
B.l=t([],u.t)
B.i=t([],u.g)
B.u=t([],u.T)
B.m=t([],u.s)
B.ak=t(["Spouse groups introduce feedback ancestry between groups."],u.s)
B.N=t([!0,!1],A.W("B<r>"))
B.w=t([B.d,B.F,B.f,B.G],A.W("B<aP>"))
B.al=t([1,1.15,1.35,1/0],u.n)
B.am=new A.aw(B.q,[],A.W("aw<d,a3>"))
B.an=new A.aw(B.q,[],A.W("aw<d,b>"))
B.k=new A.aw(B.q,[],A.W("aw<d,m>"))
B.y=new A.b(0,0)
B.O=new A.b(0,1)
B.P=new A.b(0,-1)
B.Q=new A.b(1,0)
B.R=new A.b(-1,0)
B.ap=new A.cS(24,80,120,8)
B.S=new A.bS(16,12,32,B.t,null,!0,B.ap,12e3,!0)
B.W=new A.m(0,0,0,0)
B.n=new A.cy(B.q,0,A.W("cy<d>"))
B.aq=A.aN("nM")
B.ar=A.aN("nN")
B.as=A.aN("lM")
B.at=A.aN("b3")
B.au=A.aN("lP")
B.av=A.aN("dM")
B.aw=A.aN("lQ")
B.ax=A.aN("n")
B.ay=A.aN("mb")
B.az=A.aN("mc")
B.aA=A.aN("md")
B.aB=A.aN("jC")})();(function staticFields(){$.io=null
$.az=A.e([],u.e3)
$.kl=null
$.k2=null
$.k1=null
$.l5=null
$.kX=null
$.ld=null
$.j2=null
$.j9=null
$.jQ=null
$.iu=A.e([],A.W("B<j<n>?>"))
$.dt=0})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"nP","lg",()=>A.j4("_$dart_dartClosure"))
t($,"nO","jW",()=>A.j4("_$dart_dartClosure_dartJSInterop"))
t($,"o3","lr",()=>A.e([new J.dO()],A.W("B<cT>")))
t($,"nS","lh",()=>A.bj(A.ie({
toString:function(){return"$receiver$"}})))
t($,"nT","li",()=>A.bj(A.ie({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"nU","lj",()=>A.bj(A.ie(null)))
t($,"nV","lk",()=>A.bj(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"nY","ln",()=>A.bj(A.ie(void 0)))
t($,"nZ","lo",()=>A.bj(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"nX","lm",()=>A.bj(A.ku(null)))
t($,"nW","ll",()=>A.bj(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"o0","lq",()=>A.bj(A.ku(void 0)))
t($,"o_","lp",()=>A.bj(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"o2","bn",()=>A.lb(B.ax))
t($,"o1","jX",()=>A.ao(["tree",A.bk(new A.iC(),new A.iD(),A.W("bi")),"layered",A.bk(new A.iE(),new A.iO(),A.W("aR")),"circular",A.bk(new A.iP(),new A.iQ(),A.W("b_")),"radial",A.bk(new A.iR(),new A.iS(),A.W("bc")),"force",A.bk(new A.iT(),new A.iU(),A.W("b4")),"genogram",A.bk(new A.iV(),new A.iF(),A.W("b6")),"grouped",A.bk(new A.iG(),new A.iH(),A.W("b7")),"reflected",A.bk(new A.iI(),new A.iJ(),A.W("bd")),"constrained",A.bk(new A.iK(),new A.iL(),A.W("b1")),"routing",A.bk(new A.iM(),new A.iN(),A.W("be"))],u.N,A.W("d1<at>")))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bQ,SharedArrayBuffer:A.bQ,ArrayBufferView:A.cN,DataView:A.dU,Float32Array:A.dV,Float64Array:A.cK,Int16Array:A.dW,Int32Array:A.cL,Int8Array:A.dX,Uint16Array:A.dY,Uint32Array:A.dZ,Uint8ClampedArray:A.cO,CanvasPixelArray:A.cO,Uint8Array:A.e_})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ag.$nativeSuperclassTag="ArrayBufferView"
A.da.$nativeSuperclassTag="ArrayBufferView"
A.db.$nativeSuperclassTag="ArrayBufferView"
A.bt.$nativeSuperclassTag="ArrayBufferView"
A.dc.$nativeSuperclassTag="ArrayBufferView"
A.dd.$nativeSuperclassTag="ArrayBufferView"
A.cM.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$2$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$2=function(a,b){return this(a,b)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.nC
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=diagram_worker.js.map

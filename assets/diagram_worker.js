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
if(a[b]!==t){A.mw(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.jh(b)
return new t(c,this)}:function(){if(t===null)t=A.jh(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.jh(a).prototype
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
jm(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ji(a){var t,s,r,q,p,o=a[v.dispatchPropertyName]
if(o==null)if($.jk==null){A.mk()
o=a[v.dispatchPropertyName]}if(o!=null){t=o.p
if(!1===t)return o.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return o.i
if(o.e===s)throw A.h(A.jO("Return interceptor for "+A.I(t(a,o))))}r=a.constructor
if(r==null)q=null
else{p=$.ib
if(p==null)p=$.ib=v.getIsolateTag("_$dart_js")
q=r[p]}if(q!=null)return q
q=A.mo(a)
if(q!=null)return q
if(typeof a=="function")return B.a7
t=Object.getPrototypeOf(a)
if(t==null)return B.Q
if(t===Object.prototype)return B.Q
if(typeof r=="function"){p=$.ib
if(p==null)p=$.ib=v.getIsolateTag("_$dart_js")
Object.defineProperty(r,p,{value:B.C,enumerable:false,writable:true,configurable:true})
return B.C}return B.C},
jB(a,b){if(a<0||a>4294967295)throw A.h(A.bc(a,0,4294967295,"length",null))
return J.kX(new Array(a),b)},
jC(a,b){if(a<0)throw A.h(A.z("Length must be a non-negative integer: "+a))
return A.f(new Array(a),b.i("y<0>"))},
jA(a,b){if(a<0)throw A.h(A.z("Length must be a non-negative integer: "+a))
return A.f(new Array(a),b.i("y<0>"))},
kX(a,b){var t=A.f(a,b.i("y<0>"))
t.$flags=1
return t},
kY(a,b){var t=u.e8
return J.iQ(t.a(a),t.a(b))},
bA(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.c6.prototype
return J.d4.prototype}if(typeof a=="string")return J.bk.prototype
if(a==null)return J.c7.prototype
if(typeof a=="boolean")return J.d3.prototype
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b8.prototype
if(typeof a=="symbol")return J.ca.prototype
if(typeof a=="bigint")return J.c8.prototype
return a}if(a instanceof A.o)return a
return J.ji(a)},
R(a){if(typeof a=="string")return J.bk.prototype
if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b8.prototype
if(typeof a=="symbol")return J.ca.prototype
if(typeof a=="bigint")return J.c8.prototype
return a}if(a instanceof A.o)return a
return J.ji(a)},
ac(a){if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b8.prototype
if(typeof a=="symbol")return J.ca.prototype
if(typeof a=="bigint")return J.c8.prototype
return a}if(a instanceof A.o)return a
return J.ji(a)},
mf(a){if(typeof a=="number")return J.bI.prototype
if(typeof a=="string")return J.bk.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.bO.prototype
return a},
Z(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bA(a).J(a,b)},
c_(a,b){return J.ac(a).n(a,b)},
iP(a,b){return J.ac(a).H(a,b)},
iQ(a,b){return J.mf(a).E(a,b)},
iR(a,b){return J.ac(a).I(a,b)},
dF(a,b,c,d){return J.ac(a).N(a,b,c,d)},
iS(a){return J.ac(a).gF(a)},
an(a){return J.bA(a).gK(a)},
cO(a){return J.R(a).gv(a)},
kA(a){return J.ac(a).gaY(a)},
S(a){return J.ac(a).gm(a)},
jp(a){return J.ac(a).gT(a)},
bD(a){return J.R(a).gp(a)},
kB(a){return J.bA(a).gL(a)},
at(a,b,c){return J.ac(a).a6(a,b,c)},
jq(a,b){return J.ac(a).M(a,b)},
b7(a){return J.bA(a).t(a)},
d1:function d1(){},
d3:function d3(){},
c7:function c7(){},
c9:function c9(){},
b9:function b9(){},
di:function di(){},
bO:function bO(){},
b8:function b8(){},
c8:function c8(){},
ca:function ca(){},
y:function y(a){this.$ti=a},
d2:function d2(){},
eJ:function eJ(a){this.$ti=a},
bg:function bg(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bI:function bI(){},
c6:function c6(){},
d4:function d4(){},
bk:function bk(){}},A={iV:function iV(){},
jv(a,b,c){if(u.O.b(a))return new A.cw(a,b.i("@<0>").C(c).i("cw<1,2>"))
return new A.bh(a,b.i("@<0>").C(c).i("bh<1,2>"))},
bd(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
j2(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
jf(a,b,c){return a},
jl(a){var t,s
for(t=$.ar.length,s=0;s<t;++s)if(a===$.ar[s])return!0
return!1},
j1(a,b,c,d){A.co(b,"start")
if(c!=null){A.co(c,"end")
if(b>c)A.ak(A.bc(b,0,c,"start",null))}return new A.a_(a,b,c,d.i("a_<0>"))},
aB(a,b,c,d){if(u.O.b(a))return new A.aY(a,b,c.i("@<0>").C(d).i("aY<1,2>"))
return new A.ai(a,b,c.i("@<0>").C(d).i("ai<1,2>"))},
ao(){return new A.br("No element")},
kV(){return new A.br("Too many elements")},
kU(){return new A.br("Too few elements")},
dp(a,b,c,d,e){if(c-b<=32)A.l9(a,b,c,d,e)
else A.l8(a,b,c,d,e)},
l9(a,b,c,d,e){var t,s,r,q,p,o
for(t=b+1;t<=c;++t){s=a.length
if(!(t>=0&&t<s))return A.c(a,t)
r=a[t]
q=t
for(;;){if(q>b){p=q-1
if(!(p>=0&&p<s))return A.c(a,p)
p=d.$2(a[p],r)
if(typeof p!=="number")return p.a0()
p=p>0
s=p}else s=!1
if(!s)break
o=q-1
s=a.length
if(!(o>=0&&o<s))return A.c(a,o)
p=a[o]
if(!(q>=0&&q<s))return A.c(a,q)
a[q]=p
q=o}if(!(q>=0&&q<a.length))return A.c(a,q)
a[q]=r}},
l8(a4,a5,a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=B.b.V(a6-a5+1,6),b=a5+c,a=a6-c,a0=B.b.V(a5+a6,2),a1=a0-c,a2=a0+c,a3=a4.length
if(!(b>=0&&b<a3))return A.c(a4,b)
t=a4[b]
if(!(a1>=0&&a1<a3))return A.c(a4,a1)
s=a4[a1]
if(!(a0>=0&&a0<a3))return A.c(a4,a0)
r=a4[a0]
if(!(a2>=0&&a2<a3))return A.c(a4,a2)
q=a4[a2]
if(!(a>=0&&a<a3))return A.c(a4,a)
p=a4[a]
a3=a7.$2(t,s)
if(typeof a3!=="number")return a3.a0()
if(a3>0){o=s
s=t
t=o}a3=a7.$2(q,p)
if(typeof a3!=="number")return a3.a0()
if(a3>0){o=p
p=q
q=o}a3=a7.$2(t,r)
if(typeof a3!=="number")return a3.a0()
if(a3>0){o=r
r=t
t=o}a3=a7.$2(s,r)
if(typeof a3!=="number")return a3.a0()
if(a3>0){o=r
r=s
s=o}a3=a7.$2(t,q)
if(typeof a3!=="number")return a3.a0()
if(a3>0){o=q
q=t
t=o}a3=a7.$2(r,q)
if(typeof a3!=="number")return a3.a0()
if(a3>0){o=q
q=r
r=o}a3=a7.$2(s,p)
if(typeof a3!=="number")return a3.a0()
if(a3>0){o=p
p=s
s=o}a3=a7.$2(s,r)
if(typeof a3!=="number")return a3.a0()
if(a3>0){o=r
r=s
s=o}a3=a7.$2(q,p)
if(typeof a3!=="number")return a3.a0()
if(a3>0){o=p
p=q
q=o}a3=J.ac(a4)
a3.j(a4,b,t)
a3.j(a4,a0,r)
a3.j(a4,a,p)
n=a4.length
if(!(a5>=0&&a5<n))return A.c(a4,a5)
m=a4[a5]
if(!(a1<n))return A.c(a4,a1)
a4[a1]=m
if(!(a6>=0&&a6<n))return A.c(a4,a6)
m=a4[a6]
if(!(a2<n))return A.c(a4,a2)
a4[a2]=m
l=a5+1
k=a6-1
j=J.Z(a7.$2(s,q),0)
if(j)for(i=l;i<=k;++i){if(!(i<a4.length))return A.c(a4,i)
h=a4[i]
g=a7.$2(h,s)
if(g===0)continue
if(g<0){if(i!==l){n=a4.length
if(!(l<n))return A.c(a4,l)
m=a4[l]
if(!(i<n))return A.c(a4,i)
a4[i]=m
a4[l]=h}++l}else for(;;){if(!(k>=0&&k<a4.length))return A.c(a4,k)
g=a7.$2(a4[k],s)
if(g>0){--k
continue}else{n=a4.length
f=k-1
if(g<0){if(!(l<n))return A.c(a4,l)
m=a4[l]
if(!(i<n))return A.c(a4,i)
a4[i]=m
e=l+1
if(!(k<n))return A.c(a4,k)
a4[l]=a4[k]
a4[k]=h
k=f
l=e
break}else{if(!(k<n))return A.c(a4,k)
m=a4[k]
if(!(i<n))return A.c(a4,i)
a4[i]=m
a4[k]=h
k=f
break}}}}else for(i=l;i<=k;++i){if(!(i<a4.length))return A.c(a4,i)
h=a4[i]
if(a7.$2(h,s)<0){if(i!==l){n=a4.length
if(!(l<n))return A.c(a4,l)
m=a4[l]
if(!(i<n))return A.c(a4,i)
a4[i]=m
a4[l]=h}++l}else if(a7.$2(h,q)>0)for(;;){if(!(k>=0&&k<a4.length))return A.c(a4,k)
if(a7.$2(a4[k],q)>0){--k
if(k<i)break
continue}else{if(!(k<a4.length))return A.c(a4,k)
g=a7.$2(a4[k],s)
n=a4.length
f=k-1
if(g<0){if(!(l<n))return A.c(a4,l)
m=a4[l]
if(!(i<n))return A.c(a4,i)
a4[i]=m
e=l+1
if(!(k<n))return A.c(a4,k)
a4[l]=a4[k]
a4[k]=h
l=e}else{if(!(k<n))return A.c(a4,k)
m=a4[k]
if(!(i<n))return A.c(a4,i)
a4[i]=m
a4[k]=h}k=f
break}}}n=l-1
m=a4.length
if(!(n<m))return A.c(a4,n)
d=a4[n]
if(!(a5<m))return A.c(a4,a5)
a4[a5]=d
a3.j(a4,n,s)
n=k+1
d=a4.length
if(!(n>=0&&n<d))return A.c(a4,n)
m=a4[n]
if(!(a6<d))return A.c(a4,a6)
a4[a6]=m
a3.j(a4,n,q)
A.dp(a4,a5,l-2,a7,a8)
A.dp(a4,k+2,a6,a7,a8)
if(j)return
if(l<b&&k>a){for(;;){if(!(l<a4.length))return A.c(a4,l)
if(!J.Z(a7.$2(a4[l],s),0))break;++l}for(;;){if(!(k>=0&&k<a4.length))return A.c(a4,k)
if(!J.Z(a7.$2(a4[k],q),0))break;--k}for(i=l;i<=k;++i){if(!(i<a4.length))return A.c(a4,i)
h=a4[i]
if(a7.$2(h,s)===0){if(i!==l){a3=a4.length
if(!(l<a3))return A.c(a4,l)
n=a4[l]
if(!(i<a3))return A.c(a4,i)
a4[i]=n
a4[l]=h}++l}else if(a7.$2(h,q)===0)for(;;){if(!(k>=0&&k<a4.length))return A.c(a4,k)
if(a7.$2(a4[k],q)===0){--k
if(k<i)break
continue}else{if(!(k<a4.length))return A.c(a4,k)
g=a7.$2(a4[k],s)
a3=a4.length
f=k-1
if(g<0){if(!(l<a3))return A.c(a4,l)
n=a4[l]
if(!(i<a3))return A.c(a4,i)
a4[i]=n
e=l+1
if(!(k<a3))return A.c(a4,k)
a4[l]=a4[k]
a4[k]=h
l=e}else{if(!(k<a3))return A.c(a4,k)
n=a4[k]
if(!(i<a3))return A.c(a4,i)
a4[i]=n
a4[k]=h}k=f
break}}}A.dp(a4,l,k,a7,a8)}else A.dp(a4,l,k,a7,a8)},
bP:function bP(){},
c0:function c0(a,b){this.a=a
this.$ti=b},
bh:function bh(a,b){this.a=a
this.$ti=b},
cw:function cw(a,b){this.a=a
this.$ti=b},
bi:function bi(a,b){this.a=a
this.$ti=b},
dX:function dX(a,b){this.a=a
this.b=b},
dW:function dW(a){this.a=a},
d7:function d7(a){this.a=a},
hW:function hW(){},
w:function w(){},
v:function v(){},
a_:function a_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
N:function N(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ai:function ai(a,b,c){this.a=a
this.b=b
this.$ti=c},
aY:function aY(a,b,c){this.a=a
this.b=b
this.$ti=c},
cg:function cg(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
G:function G(a,b,c){this.a=a
this.b=b
this.$ti=c},
C:function C(a,b,c){this.a=a
this.b=b
this.$ti=c},
a8:function a8(a,b,c){this.a=a
this.b=b
this.$ti=c},
T:function T(){},
W:function W(a,b){this.a=a
this.$ti=b},
a9(a,b,c){var t,s,r,q,p,o,n,m=A.ah(a.gD(),!0,b),l=m.length,k=0
for(;;){if(!(k<l)){t=!0
break}s=m[k]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++k}if(t){r={}
for(q=0,k=0;k<m.length;m.length===l||(0,A.n)(m),++k,q=p){s=m[k]
c.a(a.h(0,s))
p=q+1
r[s]=q}o=A.ah(a.gG(),!0,c)
n=new A.aa(r,o,b.i("@<0>").C(c).i("aa<1,2>"))
n.$keys=m
return n}return new A.c2(A.iX(a,b,c),b.i("@<0>").C(c).i("c2<1,2>"))},
kN(){throw A.h(A.aT("Cannot modify unmodifiable Map"))},
kO(){throw A.h(A.aT("Cannot modify constant Set"))},
kn(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
mQ(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
I(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.b7(a)
return t},
dk(a){var t,s=$.jI
if(s==null)s=$.jI=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
dl(a){var t,s,r,q
if(a instanceof A.o)return A.aj(A.ay(a),null)
t=J.bA(a)
if(t===B.a6||t===B.a8||u.ak.b(a)){s=B.E(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.aj(A.ay(a),null)},
jJ(a){var t,s,r
if(a==null||typeof a=="number"||A.jd(a))return J.b7(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ae)return a.t(0)
if(a instanceof A.b4)return a.bo(!0)
t=$.kz()
for(s=0;s<1;++s){r=t[s].cB(a)
if(r!=null)return r}return"Instance of '"+A.dl(a)+"'"},
a7(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.bm(t,10)|55296)>>>0,t&1023|56320)}throw A.h(A.bc(a,0,1114111,null,null))},
bY(a){throw A.h(A.kd(a))},
c(a,b){if(a==null)J.bD(a)
throw A.h(A.dE(a,b))},
dE(a,b){var t,s="index"
if(!A.k8(b))return new A.aW(!0,b,s,null)
t=A.B(J.bD(a))
if(b<0||b>=t)return A.eH(b,t,a,null,s)
return A.l2(b,s)},
kd(a){return new A.aW(!0,a,null,null)},
bX(a){return a},
h(a){return A.a6(a,new Error())},
a6(a,b){var t
if(a==null)a=new A.ct()
b.dartException=a
t=A.mx
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
mx(){return J.b7(this.dartException)},
ak(a,b){throw A.a6(a,b==null?new Error():b)},
as(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.ak(A.lE(a,b,c),t)},
lE(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u._.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.cu("'"+t+"': Cannot "+p+" "+m+l+o)},
n(a){throw A.h(A.O(a))},
b3(a){var t,s,r,q,p,o
a=A.ms(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.f([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.i2(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
i3(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
jN(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
iW(a,b){var t=b==null,s=t?null:b.method
return new A.d5(a,s,t?null:b.receiver)},
jn(a){if(a==null)return new A.fL(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bC(a,a.dartException)
return A.m5(a)},
bC(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
m5(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.bm(s,16)&8191)===10)switch(r){case 438:return A.bC(a,A.iW(A.I(t)+" (Error "+r+")",null))
case 445:case 5007:A.I(t)
return A.bC(a,new A.cl())}}if(a instanceof TypeError){q=$.kp()
p=$.kq()
o=$.kr()
n=$.ks()
m=$.kv()
l=$.kw()
k=$.ku()
$.kt()
j=$.ky()
i=$.kx()
h=q.a2(t)
if(h!=null)return A.bC(a,A.iW(A.u(t),h))
else{h=p.a2(t)
if(h!=null){h.method="call"
return A.bC(a,A.iW(A.u(t),h))}else if(o.a2(t)!=null||n.a2(t)!=null||m.a2(t)!=null||l.a2(t)!=null||k.a2(t)!=null||n.a2(t)!=null||j.a2(t)!=null||i.a2(t)!=null){A.u(t)
return A.bC(a,new A.cl())}}return A.bC(a,new A.du(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.cr()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.bC(a,new A.aW(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.cr()
return a},
kk(a){if(a==null)return J.an(a)
if(typeof a=="object")return A.dk(a)
return J.an(a)},
md(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.j(0,a[t],a[s])}return b},
me(a,b){var t,s=a.length
for(t=0;t<s;++t)b.n(0,a[t])
return b},
lN(a,b,c,d,e,f){u.Z.a(a)
switch(A.B(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.h(new A.i9("Unsupported number of arguments for wrapped closure"))},
m6(a,b){var t=a.$identity
if(!!t)return t
t=A.m7(a,b)
a.$identity=t
return t},
m7(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.lN)},
kM(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.dq().constructor.prototype):Object.create(new A.bF(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.jw(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.kI(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.jw(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
kI(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.h("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.kC)}throw A.h("Error in functionType of tearoff")},
kJ(a,b,c,d){var t=A.ju
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
jw(a,b,c,d){if(c)return A.kL(a,b,d)
return A.kJ(b.length,d,a,b)},
kK(a,b,c,d){var t=A.ju,s=A.kD
switch(b?-1:a){case 0:throw A.h(new A.dm("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
kL(a,b,c){var t,s
if($.js==null)$.js=A.jr("interceptor")
if($.jt==null)$.jt=A.jr("receiver")
t=b.length
s=A.kK(t,c,a,b)
return s},
jh(a){return A.kM(a)},
kC(a,b){return A.cK(v.typeUniverse,A.ay(a.a),b)},
ju(a){return a.a},
kD(a){return a.b},
jr(a){var t,s,r,q=new A.bF("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.h(A.z("Field name "+a+" not found."))},
mg(a){return v.getIsolateTag(a)},
mo(a){var t,s,r,q,p,o=A.u($.ke.$1(a)),n=$.iw[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.iA[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.cN($.kc.$2(a,o))
if(r!=null){n=$.iw[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.iA[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.iB(t)
$.iw[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.iA[o]=t
return t}if(q==="-"){p=A.iB(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.kl(a,t)
if(q==="*")throw A.h(A.jO(o))
if(v.leafTags[o]===true){p=A.iB(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.kl(a,t)},
kl(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.jm(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
iB(a){return J.jm(a,!1,null,!!a.$iap)},
mq(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.iB(t)
else return J.jm(t,c,null,null)},
mk(){if(!0===$.jk)return
$.jk=!0
A.ml()},
ml(){var t,s,r,q,p,o,n,m
$.iw=Object.create(null)
$.iA=Object.create(null)
A.mj()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.km.$1(p)
if(o!=null){n=A.mq(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
mj(){var t,s,r,q,p,o,n=B.W()
n=A.bW(B.X,A.bW(B.Y,A.bW(B.F,A.bW(B.F,A.bW(B.Z,A.bW(B.a_,A.bW(B.a0(B.E),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.ke=new A.ix(q)
$.kc=new A.iy(p)
$.km=new A.iz(o)},
bW(a,b){return a(b)||b},
m9(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
ms(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
X:function X(a,b){this.a=a
this.b=b},
aD:function aD(a,b,c){this.a=a
this.b=b
this.c=c},
c2:function c2(a,b){this.a=a
this.$ti=b},
c1:function c1(){},
aa:function aa(a,b,c){this.a=a
this.b=b
this.$ti=c},
bv:function bv(a,b){this.a=a
this.$ti=b},
bw:function bw(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c3:function c3(){},
c4:function c4(a,b,c){this.a=a
this.b=b
this.$ti=c},
d0:function d0(){},
aM:function aM(a,b){this.a=a
this.$ti=b},
cq:function cq(){},
i2:function i2(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cl:function cl(){},
d5:function d5(a,b,c){this.a=a
this.b=b
this.c=c},
du:function du(a){this.a=a},
fL:function fL(a){this.a=a},
ae:function ae(){},
cR:function cR(){},
cS:function cS(){},
ds:function ds(){},
dq:function dq(){},
bF:function bF(a,b){this.a=a
this.b=b},
dm:function dm(a){this.a=a},
b0:function b0(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eK:function eK(a){this.a=a},
fG:function fG(a,b){this.a=a
this.b=b
this.c=null},
L:function L(a,b){this.a=a
this.$ti=b},
aA:function aA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
D:function D(a,b){this.a=a
this.$ti=b},
a4:function a4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
K:function K(a,b){this.a=a
this.$ti=b},
ag:function ag(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ix:function ix(a){this.a=a},
iy:function iy(a){this.a=a},
iz:function iz(a){this.a=a},
b4:function b4(){},
bQ:function bQ(){},
bR:function bR(){},
b5(a,b,c){if(a>>>0!==a||a>=c)throw A.h(A.dE(b,a))},
bJ:function bJ(){},
cj:function cj(){},
d9:function d9(){},
bK:function bK(){},
ch:function ch(){},
ci:function ci(){},
da:function da(){},
db:function db(){},
dc:function dc(){},
dd:function dd(){},
de:function de(){},
df:function df(){},
dg:function dg(){},
ck:function ck(){},
dh:function dh(){},
cC:function cC(){},
cD:function cD(){},
cE:function cE(){},
cF:function cF(){},
j0(a,b){var t=b.c
return t==null?b.c=A.cI(a,"jx",[b.x]):t},
jL(a){var t=a.w
if(t===6||t===7)return A.jL(a.x)
return t===11||t===12},
l7(a){return a.as},
am(a){return A.im(v.typeUniverse,a,!1)},
mn(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.bf(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
bf(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bf(a0,t,a2,a3)
if(s===t)return a1
return A.k_(a0,s,!0)
case 7:t=a1.x
s=A.bf(a0,t,a2,a3)
if(s===t)return a1
return A.jZ(a0,s,!0)
case 8:r=a1.y
q=A.bV(a0,r,a2,a3)
if(q===r)return a1
return A.cI(a0,a1.x,q)
case 9:p=a1.x
o=A.bf(a0,p,a2,a3)
n=a1.y
m=A.bV(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.j9(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.bV(a0,k,a2,a3)
if(j===k)return a1
return A.k0(a0,l,j)
case 11:i=a1.x
h=A.bf(a0,i,a2,a3)
g=a1.y
f=A.m2(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.jY(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.bV(a0,e,a2,a3)
p=a1.x
o=A.bf(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.ja(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.h(A.cQ("Attempted to substitute unexpected RTI kind "+a))}},
bV(a,b,c,d){var t,s,r,q,p=b.length,o=A.io(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bf(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
m3(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.io(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bf(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
m2(a,b,c,d){var t,s=b.a,r=A.bV(a,s,c,d),q=b.b,p=A.bV(a,q,c,d),o=b.c,n=A.m3(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.dx()
t.a=r
t.b=p
t.c=n
return t},
f(a,b){a[v.arrayRti]=b
return a},
iv(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.mi(t)
return a.$S()}return null},
mm(a,b){var t
if(A.jL(b))if(a instanceof A.ae){t=A.iv(a)
if(t!=null)return t}return A.ay(a)},
ay(a){if(a instanceof A.o)return A.l(a)
if(Array.isArray(a))return A.t(a)
return A.jc(J.bA(a))},
t(a){var t=a[v.arrayRti],s=u.d
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
l(a){var t=a.$ti
return t!=null?t:A.jc(a)},
jc(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.lL(a,t)},
lL(a,b){var t=a instanceof A.ae?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.lv(v.typeUniverse,t.name)
b.$ccache=s
return s},
mi(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.im(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
mh(a){return A.b6(A.l(a))},
jj(a){var t=A.iv(a)
return A.b6(t==null?A.ay(a):t)},
je(a){var t
if(a instanceof A.b4)return A.mb(a.$r,a.aL())
t=a instanceof A.ae?A.iv(a):null
if(t!=null)return t
if(u.dm.b(a))return J.kB(a).a
if(Array.isArray(a))return A.t(a)
return A.ay(a)},
b6(a){var t=a.r
return t==null?a.r=new A.il(a):t},
mb(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.c(r,0)
t=A.cK(v.typeUniverse,A.je(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.c(r,s)
t=A.k1(v.typeUniverse,t,A.je(r[s]))}return A.cK(v.typeUniverse,t,a)},
aF(a){return A.b6(A.im(v.typeUniverse,a,!1))},
lK(a){var t=this
t.b=A.m1(t)
return t.b(a)},
m1(a){var t,s,r,q,p
if(a===u.K)return A.lT
if(A.bB(a))return A.lX
t=a.w
if(t===6)return A.lI
if(t===1)return A.ka
if(t===7)return A.lO
s=A.m0(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.bB)){a.f="$i"+r
if(r==="k")return A.lR
if(a===u.m)return A.lQ
return A.lW}}else if(t===10){q=A.m9(a.x,a.y)
p=q==null?A.ka:q
return p==null?A.k4(p):p}return A.lG},
m0(a){if(a.w===8){if(a===u.S)return A.k8
if(a===u.V||a===u.o)return A.lS
if(a===u.N)return A.lV
if(a===u.y)return A.jd}return null},
lJ(a){var t=this,s=A.lF
if(A.bB(t))s=A.lB
else if(t===u.K)s=A.k4
else if(A.bZ(t)){s=A.lH
if(t===u.gs)s=A.jb
else if(t===u.dk)s=A.cN
else if(t===u.fQ)s=A.ly
else if(t===u.cg)s=A.ip
else if(t===u.cD)s=A.lz
else if(t===u.an)s=A.lA}else if(t===u.S)s=A.B
else if(t===u.N)s=A.u
else if(t===u.y)s=A.bz
else if(t===u.o)s=A.x
else if(t===u.V)s=A.Q
else if(t===u.m)s=A.dD
t.a=s
return t.a(a)},
lG(a){var t=this
if(a==null)return A.bZ(t)
return A.kf(v.typeUniverse,A.mm(a,t),t)},
lI(a){if(a==null)return!0
return this.x.b(a)},
lW(a){var t,s=this
if(a==null)return A.bZ(s)
t=s.f
if(a instanceof A.o)return!!a[t]
return!!J.bA(a)[t]},
lR(a){var t,s=this
if(a==null)return A.bZ(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.o)return!!a[t]
return!!J.bA(a)[t]},
lQ(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
k9(a){if(typeof a=="object"){if(a instanceof A.o)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
lF(a){var t=this
if(a==null){if(A.bZ(t))return a}else if(t.b(a))return a
throw A.a6(A.k5(a,t),new Error())},
lH(a){var t=this
if(a==null||t.b(a))return a
throw A.a6(A.k5(a,t),new Error())},
k5(a,b){return new A.bT("TypeError: "+A.jQ(a,A.aj(b,null)))},
jg(a,b,c,d){if(A.kf(v.typeUniverse,a,b))return a
throw A.a6(A.ln("The type argument '"+A.aj(a,null)+"' is not a subtype of the type variable bound '"+A.aj(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
jQ(a,b){return A.cX(a)+": type '"+A.aj(A.je(a),null)+"' is not a subtype of type '"+b+"'"},
ln(a){return new A.bT("TypeError: "+a)},
ax(a,b){return new A.bT("TypeError: "+A.jQ(a,b))},
lO(a){var t=this
return t.x.b(a)||A.j0(v.typeUniverse,t).b(a)},
lT(a){return a!=null},
k4(a){if(a!=null)return a
throw A.a6(A.ax(a,"Object"),new Error())},
lX(a){return!0},
lB(a){return a},
ka(a){return!1},
jd(a){return!0===a||!1===a},
bz(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a6(A.ax(a,"bool"),new Error())},
ly(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a6(A.ax(a,"bool?"),new Error())},
Q(a){if(typeof a=="number")return a
throw A.a6(A.ax(a,"double"),new Error())},
lz(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a6(A.ax(a,"double?"),new Error())},
k8(a){return typeof a=="number"&&Math.floor(a)===a},
B(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a6(A.ax(a,"int"),new Error())},
jb(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a6(A.ax(a,"int?"),new Error())},
lS(a){return typeof a=="number"},
x(a){if(typeof a=="number")return a
throw A.a6(A.ax(a,"num"),new Error())},
ip(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a6(A.ax(a,"num?"),new Error())},
lV(a){return typeof a=="string"},
u(a){if(typeof a=="string")return a
throw A.a6(A.ax(a,"String"),new Error())},
cN(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a6(A.ax(a,"String?"),new Error())},
dD(a){if(A.k9(a))return a
throw A.a6(A.ax(a,"JSObject"),new Error())},
lA(a){if(a==null)return a
if(A.k9(a))return a
throw A.a6(A.ax(a,"JSObject?"),new Error())},
kb(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.aj(a[r],b)
return t},
m_(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.kb(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.aj(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
k6(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.f([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.n(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.c(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.aj(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.aj(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.aj(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.aj(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.aj(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
aj(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.aj(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.aj(a.x,b)+">"
if(m===8){q=A.m4(a.x)
p=a.y
return p.length>0?q+("<"+A.kb(p,b)+">"):q}if(m===10)return A.m_(a,b)
if(m===11)return A.k6(a,b,null)
if(m===12)return A.k6(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.c(b,o)
return b[o]}return"?"},
m4(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
lw(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
lv(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.im(a,b,!1)
else if(typeof n=="number"){t=n
s=A.cJ(a,5,"#")
r=A.io(t)
for(q=0;q<t;++q)r[q]=s
p=A.cI(a,b,r)
o[b]=p
return p}else return n},
lu(a,b){return A.k2(a.tR,b)},
lt(a,b){return A.k2(a.eT,b)},
im(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.jV(A.jT(a,null,b,!1))
s.set(b,t)
return t},
cK(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.jV(A.jT(a,b,c,!0))
r.set(c,s)
return s},
k1(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.j9(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
be(a,b){b.a=A.lJ
b.b=A.lK
return b},
cJ(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aC(null,null)
t.w=b
t.as=c
s=A.be(a,t)
a.eC.set(c,s)
return s},
k_(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.lr(a,b,s,c)
a.eC.set(s,t)
return t},
lr(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.bB(b))if(!(b===u.P||b===u.u))if(t!==6)s=t===7&&A.bZ(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.aC(null,null)
r.w=6
r.x=b
r.as=c
return A.be(a,r)},
jZ(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.lp(a,b,s,c)
a.eC.set(s,t)
return t},
lp(a,b,c,d){var t,s
if(d){t=b.w
if(A.bB(b)||b===u.K)return b
else if(t===1)return A.cI(a,"jx",[b])
else if(b===u.P||b===u.u)return u.eH}s=new A.aC(null,null)
s.w=7
s.x=b
s.as=c
return A.be(a,s)},
ls(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aC(null,null)
t.w=13
t.x=b
t.as=r
s=A.be(a,t)
a.eC.set(r,s)
return s},
cH(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
lo(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
cI(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.cH(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aC(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.be(a,s)
a.eC.set(q,r)
return r},
j9(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.cH(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aC(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.be(a,p)
a.eC.set(r,o)
return o},
k0(a,b,c){var t,s,r="+"+(b+"("+A.cH(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aC(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.be(a,t)
a.eC.set(r,s)
return s},
jY(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.cH(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.cH(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.lo(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aC(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.be(a,q)
a.eC.set(s,p)
return p},
ja(a,b,c,d){var t,s=b.as+("<"+A.cH(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.lq(a,b,c,s,d)
a.eC.set(s,t)
return t},
lq(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.io(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bf(a,b,s,0)
n=A.bV(a,c,s,0)
return A.ja(a,o,n,c!==n)}}m=new A.aC(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.be(a,m)},
jT(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
jV(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.lh(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.jU(a,s,m,l,!1)
else if(r===46)s=A.jU(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bx(a.u,a.e,l.pop()))
break
case 94:l.push(A.ls(a.u,l.pop()))
break
case 35:l.push(A.cJ(a.u,5,"#"))
break
case 64:l.push(A.cJ(a.u,2,"@"))
break
case 126:l.push(A.cJ(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.lj(a,l)
break
case 38:A.li(a,l)
break
case 63:q=a.u
l.push(A.k_(q,A.bx(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.jZ(q,A.bx(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.lg(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.jW(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.ll(a.u,a.e,p)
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
return A.bx(a.u,a.e,n)},
lh(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
jU(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.lw(t,p.x)[q]
if(o==null)A.ak('No "'+q+'" in "'+A.l7(p)+'"')
d.push(A.cK(t,p,o))}else d.push(q)
return n},
lj(a,b){var t,s=a.u,r=A.jS(a,b),q=b.pop()
if(typeof q=="string")b.push(A.cI(s,q,r))
else{t=A.bx(s,a.e,q)
switch(t.w){case 11:b.push(A.ja(s,t,r,a.n))
break
default:b.push(A.j9(s,t,r))
break}}},
lg(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.jS(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bx(q,a.e,p)
r=new A.dx()
r.a=t
r.b=o
r.c=n
b.push(A.jY(q,s,r))
return
case-4:b.push(A.k0(q,b.pop(),t))
return
default:throw A.h(A.cQ("Unexpected state under `()`: "+A.I(p)))}},
li(a,b){var t=b.pop()
if(0===t){b.push(A.cJ(a.u,1,"0&"))
return}if(1===t){b.push(A.cJ(a.u,4,"1&"))
return}throw A.h(A.cQ("Unexpected extended operation "+A.I(t)))},
jS(a,b){var t=b.splice(a.p)
A.jW(a.u,a.e,t)
a.p=b.pop()
return t},
bx(a,b,c){if(typeof c=="string")return A.cI(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.lk(a,b,c)}else return c},
jW(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bx(a,b,c[t])},
ll(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bx(a,b,c[t])},
lk(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.h(A.cQ("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.h(A.cQ("Bad index "+c+" for "+b.t(0)))},
kf(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.Y(a,b,null,c,null)
s.set(c,t)}return t},
Y(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.bB(d))return!0
t=b.w
if(t===4)return!0
if(A.bB(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.Y(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.u){if(r===7)return A.Y(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.K){if(t===7)return A.Y(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.Y(a,b.x,c,d,e))return!1
return A.Y(a,A.j0(a,b),c,d,e)}if(t===6)return A.Y(a,q,c,d,e)&&A.Y(a,b.x,c,d,e)
if(r===7){if(A.Y(a,b,c,d.x,e))return!0
return A.Y(a,b,c,A.j0(a,d),e)}if(r===6)return A.Y(a,b,c,q,e)||A.Y(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.gT)return!0
if(r===12){if(b===u.e)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.Y(a,k,c,j,e)||!A.Y(a,j,e,k,c))return!1}return A.k7(a,b.x,c,d.x,e)}if(r===11){if(b===u.e)return!0
if(q)return!1
return A.k7(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.lP(a,b,c,d,e)}if(p&&r===10)return A.lU(a,b,c,d,e)
return!1},
k7(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.Y(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.Y(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.Y(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.Y(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.Y(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
lP(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.cK(a,b,s[p])
return A.k3(a,q,null,c,d.y,e)}return A.k3(a,b.y,null,c,d.y,e)},
k3(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.Y(a,b[t],d,e[t],f))return!1
return!0},
lU(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.Y(a,s[t],c,r[t],e))return!1
return!0},
bZ(a){var t=a.w,s=!0
if(!(a===u.P||a===u.u))if(!A.bB(a))if(t!==6)s=t===7&&A.bZ(a.x)
return s},
bB(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
k2(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
io(a){return a>0?new Array(a):v.typeUniverse.sEA},
aC:function aC(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dx:function dx(){this.c=this.b=this.a=null},
il:function il(a){this.a=a},
dw:function dw(){},
bT:function bT(a){this.a=a},
jX(a,b,c){return 0},
by:function by(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aV:function aV(a,b){this.a=a
this.$ti=b},
jy(a,b){return new A.cx(a.i("@<0>").C(b).i("cx<1,2>"))},
jR(a,b){var t=a[b]
return t===a?null:t},
j7(a,b,c){if(c==null)a[b]=a
else a[b]=c},
j6(){var t=Object.create(null)
A.j7(t,"<non-identifier-key>",t)
delete t["<non-identifier-key>"]
return t},
jF(a,b){return new A.b0(a.i("@<0>").C(b).i("b0<1,2>"))},
al(a,b,c){return b.i("@<0>").C(c).i("jE<1,2>").a(A.md(a,new A.b0(b.i("@<0>").C(c).i("b0<1,2>"))))},
j(a,b){return new A.b0(a.i("@<0>").C(b).i("b0<1,2>"))},
cd(a){return new A.aU(a.i("aU<0>"))},
bb(a){return new A.aU(a.i("aU<0>"))},
aq(a,b){return b.i("jG<0>").a(A.me(a,new A.aU(b.i("aU<0>"))))},
j8(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
dB(a,b,c){var t=new A.a0(a,b,c.i("a0<0>"))
t.c=a.e
return t},
jz(a,b){var t=J.S(a)
if(t.k())return t.gl()
return null},
iX(a,b,c){var t=A.jF(b,c)
a.S(0,new A.fH(t,b,c))
return t},
d8(a,b,c){var t=A.jF(b,c)
t.q(0,a)
return t},
fI(a,b){var t,s,r=A.cd(b)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.n)(a),++s)r.n(0,b.a(a[s]))
return r},
ce(a,b){var t=A.cd(b)
t.q(0,a)
return t},
iY(a){var t,s
if(A.jl(a))return"{...}"
t=new A.bN("")
try{s={}
B.a.n($.ar,a)
t.a+="{"
s.a=!0
a.S(0,new A.fK(s,t))
t.a+="}"}finally{if(0>=$.ar.length)return A.c($.ar,-1)
$.ar.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
l1(a){return 8},
lx(){throw A.h(A.aT("Cannot change an unmodifiable set"))},
cx:function cx(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
ia:function ia(a){this.a=a},
bu:function bu(a,b){this.a=a
this.$ti=b},
cy:function cy(a,b,c){var _=this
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
dA:function dA(a){this.a=a
this.c=this.b=null},
a0:function a0(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
fH:function fH(a,b,c){this.a=a
this.b=b
this.c=c},
H:function H(){},
F:function F(){},
fJ:function fJ(a){this.a=a},
fK:function fK(a,b){this.a=a
this.b=b},
cA:function cA(a,b){this.a=a
this.$ti=b},
cB:function cB(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cL:function cL(){},
bn:function bn(){},
bs:function bs(a,b){this.a=a
this.$ti=b},
cf:function cf(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
cz:function cz(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
b2:function b2(){},
cG:function cG(){},
dC:function dC(){},
aS:function aS(a,b){this.a=a
this.$ti=b},
bU:function bU(){},
cM:function cM(){},
lZ(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.jn(s)
r=A.cY(String(t))
throw A.h(r)}r=A.iq(q)
return r},
iq(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dy(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.iq(a[t])
return a},
jD(a,b,c){return new A.cb(a,b)},
lD(a){return a.df()},
le(a,b){return new A.id(a,[],A.m8())},
lf(a,b,c){var t,s=new A.bN(""),r=A.le(s,b)
r.aD(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dy:function dy(a,b){this.a=a
this.b=b
this.c=null},
ic:function ic(a){this.a=a},
dz:function dz(a){this.a=a},
cT:function cT(){},
cV:function cV(){},
cb:function cb(a,b){this.a=a
this.b=b},
d6:function d6(a,b){this.a=a
this.b=b},
eL:function eL(){},
eN:function eN(a){this.b=a},
eM:function eM(a){this.a=a},
ie:function ie(){},
ig:function ig(a,b){this.a=a
this.b=b},
id:function id(a,b,c){this.c=a
this.a=b
this.b=c},
aw(a,b,c,d){var t,s=c?J.jC(a,d):J.jB(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
ah(a,b,c){var t,s=A.f([],c.i("y<0>"))
for(t=J.S(a);t.k();)B.a.n(s,c.a(t.gl()))
if(b)return s
s.$flags=1
return s},
r(a,b){var t,s
if(Array.isArray(a))return A.f(a.slice(0),b.i("y<0>"))
t=A.f([],b.i("y<0>"))
for(s=J.S(a);s.k();)B.a.n(t,s.gl())
return t},
a5(a,b){var t=A.ah(a,!1,b)
t.$flags=3
return t},
jM(a,b,c){var t=J.S(b)
if(!t.k())return a
if(c.length===0){do a+=A.I(t.gl())
while(t.k())}else{a+=A.I(t.gl())
while(t.k())a=a+c+A.I(t.gl())}return a},
cW(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.h(A.bE(b,"name","No enum value with that name"))},
cX(a){if(typeof a=="number"||A.jd(a)||a==null)return J.b7(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jJ(a)},
cQ(a){return new A.cP(a)},
z(a){return new A.aW(!1,null,null,a)},
bE(a,b,c){return new A.aW(!0,a,b,c)},
l2(a,b){return new A.cn(null,null,!0,a,b,"Value not in range")},
bc(a,b,c,d,e){return new A.cn(b,c,!0,a,d,"Invalid value")},
jK(a,b,c){if(0>a||a>c)throw A.h(A.bc(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.h(A.bc(b,a,c,"end",null))
return b}return c},
co(a,b){if(a<0)throw A.h(A.bc(a,0,null,b,null))
return a},
eH(a,b,c,d,e){return new A.d_(b,!0,a,e,"Index out of range")},
aT(a){return new A.cu(a)},
jO(a){return new A.dt(a)},
cs(a){return new A.br(a)},
O(a){return new A.cU(a)},
cY(a){return new A.aZ(a)},
kW(a,b,c){var t,s
if(A.jl(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.f([],u.s)
B.a.n($.ar,a)
try{A.lY(a,t)}finally{if(0>=$.ar.length)return A.c($.ar,-1)
$.ar.pop()}s=A.jM(b,u.U.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
eI(a,b,c){var t,s
if(A.jl(a))return b+"..."+c
t=new A.bN(b)
B.a.n($.ar,a)
try{s=t
s.a=A.jM(s.a,a,", ")}finally{if(0>=$.ar.length)return A.c($.ar,-1)
$.ar.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
lY(a,b){var t,s,r,q,p,o,n,m=a.gm(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.I(m.gl())
B.a.n(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.c(b,-1)
s=b.pop()
if(0>=b.length)return A.c(b,-1)
r=b.pop()}else{q=m.gl();++k
if(!m.k()){if(k<=4){B.a.n(b,A.I(q))
return}s=A.I(q)
if(0>=b.length)return A.c(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gl();++k
for(;m.k();q=p,p=o){o=m.gl();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.c(b,-1)
l-=b.pop().length+2;--k}B.a.n(b,"...")
return}}r=A.I(q)
s=A.I(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.c(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.n(b,n)
B.a.n(b,r)
B.a.n(b,s)},
jH(a,b,c,d,e){return new A.bi(a,b.i("@<0>").C(c).C(d).C(e).i("bi<1,2,3,4>"))},
cm(a,b,c,d){var t
if(B.h===c){t=J.an(a)
b=J.an(b)
return A.j2(A.bd(A.bd($.iO(),t),b))}if(B.h===d){t=J.an(a)
b=J.an(b)
c=J.an(c)
return A.j2(A.bd(A.bd(A.bd($.iO(),t),b),c))}t=J.an(a)
b=J.an(b)
c=J.an(c)
d=J.an(d)
d=A.j2(A.bd(A.bd(A.bd(A.bd($.iO(),t),b),c),d))
return d},
hX(a,b){return new A.aS(A.ce(a,b),b.i("aS<0>"))},
dv:function dv(){},
U:function U(){},
cP:function cP(a){this.a=a},
ct:function ct(){},
aW:function aW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cn:function cn(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d_:function d_(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cu:function cu(a){this.a=a},
dt:function dt(a){this.a=a},
br:function br(a){this.a=a},
cU:function cU(a){this.a=a},
cr:function cr(){},
i9:function i9(a){this.a=a},
aZ:function aZ(a){this.a=a},
i:function i(){},
A:function A(a,b,c){this.a=a
this.b=b
this.$ti=c},
bo:function bo(){},
o:function o(){},
bN:function bN(a){this.a=a},
cp(a,b){var t=a.a,s=b.a,r=a.b,q=b.b
return new A.m(Math.min(t,s),Math.min(r,q),Math.max(t,s),Math.max(r,q))},
hu(a,b,c){var t=a.a-c/2,s=a.b-b/2
return new A.m(t,s,t+c,s+b)},
a:function a(a,b){this.a=a
this.b=b},
ab:function ab(a,b){this.a=a
this.b=b},
m:function m(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
c5(a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=u.N,a3=A.r(a7,a2),a4=A.fI(a3,A.t(a3).c)
if(a4.a!==a3.length||B.a.H(a3,new A.e6()))throw A.h(A.z("Node IDs must be nonempty and unique."))
t=u.b
s=A.f([],t)
for(r=J.S(a5),q=u.H;r.k();){p=r.gl()
o=p.a
n=p.b
m=p.c
l=p.d
k=p.e
j=p.f
i=A.ah(p.r,!1,q)
i.$flags=3
s.push(new A.E(o,n,m,l,k,j,i))}h=A.bb(a2)
r=u.j
q=A.j(a2,r)
for(p=a3.length,g=0;o=a3.length,g<o;a3.length===p||(0,A.n)(a3),++g)q.j(0,a3[g],A.f([],t))
p=A.j(a2,r)
for(g=0;g<a3.length;a3.length===o||(0,A.n)(a3),++g)p.j(0,a3[g],A.f([],t))
for(t=s.length,g=0;g<s.length;s.length===t||(0,A.n)(s),++g){f=s[g]
if(B.a.H(f.r,new A.e7()))throw A.h(A.z("Invalid edge waypoint"))
o=f.a
if(o.length===0||!h.n(0,o))throw A.h(A.z("Edge IDs must be nonempty and unique: "+o))
n=f.b
if(!a4.B(0,n)||!a4.B(0,f.c))throw A.h(A.z("Edge "+o+" refers to an unknown endpoint."))
o=p.h(0,n)
o.toString
J.c_(o,f)
o=q.h(0,f.c)
o.toString
J.c_(o,f)}t=u.R
e=A.r(a6,t)
d=A.bb(a2)
c=A.bb(a2)
for(o=e.length,g=0;n=e.length,g<n;e.length===o||(0,A.n)(e),++g){b=e[g]
n=b.a
if(n.length===0||!d.n(0,n)||a4.B(0,n))throw A.h(A.z("Groups require unique IDs distinct from node IDs."))
for(n=b.e.a,m=A.l(n),l=new A.a0(n,n.r,m.i("a0<1>")),l.c=n.e,m=m.c;l.k();){n=l.d
if(n==null)n=m.a(n)
if(!a4.B(0,n)||!c.n(0,n))throw A.h(A.z("Group membership must reference existing nodes in only one group."))}}o=A.j(a2,t)
for(g=0;m=e.length,g<m;e.length===n||(0,A.n)(e),++g){a=e[g]
o.j(0,a.a,a)}for(g=0;g<e.length;e.length===m||(0,A.n)(e),++g){b=e[g]
a0=b.c
if(a0!=null&&!o.A(a0))throw A.h(A.z("Unknown parent group"))
a1=A.aq([b.a],a2)
while(a0!=null){if(!a1.n(0,a0))throw A.h(A.z("Cyclic group hierarchy"))
a0=o.h(0,a0).c}if(b.e.gp(0)===0&&!B.a.H(e,new A.e8(b)))throw A.h(A.z("Empty group"))}t=A.a5(e,t)
o=u.A
return new A.e5(A.a5(a3,a2),A.a5(s,u.p),t,A.a9(q.ao(0,new A.e9(),o,o),a2,r),A.a9(p.ao(0,new A.ea(),o,o),a2,r))},
E:function E(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
a1:function a1(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
e5:function e5(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
e6:function e6(){},
e7:function e7(){},
e8:function e8(a){this.a=a},
e9:function e9(){},
ea:function ea(){},
eg:function eg(a){this.a=a},
eh:function eh(a){this.a=a},
eb:function eb(a,b){this.a=a
this.b=b},
ec:function ec(){},
ed:function ed(a,b){this.a=a
this.b=b},
ee:function ee(){},
ef:function ef(a,b){this.a=a
this.b=b},
cc(a,b,c,d,e,f){var t,s,r,q=u.A
q=A.j(q,q)
for(t=e.gu(),t=t.gm(t);t.k();){s=t.gl()
r=s.a
s=s.b
q.j(0,r,new A.ab(s.a,s.b))}q=new A.fE(a,A.a9(q,u.N,u.Y),c,b,f,d)
q.bI(a,b,c,d,e,f)
return q},
av(a,b,c,d,e,f){var t,s=u.N,r=u.z,q=A.a9(d,s,r),p=A.a9(e,s,u.H),o=A.hX(b,s)
s=A.a5(a,s)
t=A.r(d.gG(),r)
return new A.bm(c,p,B.a.N(t,A.l0(e,f),new A.fF(),r),q,o,s)},
l0(a,b){var t,s,r,q,p,o,n,m,l
if(a.gv(a))return B.an
for(t=a.gu(),t=t.gm(t),s=0,r=0,q=0,p=0;t.k();){o=t.gl()
n=o.b
o=b.h(0,o.a)
o.toString
m=n.a
if(!isFinite(m)||!isFinite(n.b))throw A.h(A.cs("Layout produced non-finite coordinates."))
s=Math.min(s,m)
l=n.b
r=Math.min(r,l)
q=Math.max(q,m+o.a)
p=Math.max(p,l+o.b)}return new A.m(s,r,q,p)},
aK:function aK(a,b){this.a=a
this.b=b},
ba:function ba(a,b,c){this.c=a
this.a=b
this.b=c},
fE:function fE(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bm:function bm(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fF:function fF(){},
a2:function a2(){},
ei:function ei(a,b){this.a=a
this.b=b},
aG:function aG(){},
dY:function dY(){},
bG:function bG(a,b){this.a=a
this.b=b},
au:function au(a,b){this.a=a
this.b=b},
fd:function fd(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aH:function aH(a,b){this.a=a
this.b=b},
dZ:function dZ(){},
e4:function e4(a){this.a=a},
e_:function e_(a){this.a=a},
e2:function e2(a){this.a=a},
e3:function e3(a,b){this.a=a
this.b=b},
e0:function e0(a,b,c){this.a=a
this.b=b
this.c=c},
e1:function e1(a){this.a=a},
aI:function aI(a,b,c){this.a=a
this.b=b
this.c=c},
ej:function ej(){},
en:function en(a,b,c){this.a=a
this.b=b
this.c=c},
el:function el(){},
em:function em(){},
ek:function ek(a,b){this.a=a
this.b=b},
jP(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=J.ac(a),g=A.cp(h.gF(a).b,h.gF(a).b)
for(h=a.length,t=B.A,s=0;s<h;++s){r=a[s].b
g=g.aj(A.cp(r,r))
t=new A.a(t.a+r.a,t.b+r.b)}q=t.b2(0,h)
if(h<=8||b>=40||Math.max(g.c-g.a,g.d-g.b)<0.000001)return new A.cv(g,q,h,a,null)
p=g.gO()
o=J.jA(4,u.e3)
for(h=u.d2,n=0;n<4;++n)o[n]=A.f([],h)
for(h=a.length,r=p.b,m=p.a,s=0;l=a.length,s<l;a.length===h||(0,A.n)(a),++s){k=a[s]
l=k.b
j=l.a>=m?1:0
B.a.n(o[j+(l.b>=r?2:0)],k)}h=A.f([],u.E)
for(r=b+1,s=0;s<4;++s){i=o[s]
if(B.a.gaY(i))h.push(A.jP(i,r))}return new A.cv(g,q,l,null,h)},
eo:function eo(a){this.a=a
this.b=0},
cv:function cv(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hf:function hf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hg:function hg(a,b){this.a=a
this.b=b},
aJ:function aJ(a,b){this.a=a
this.b=b},
es:function es(a){this.a=a},
ep:function ep(){},
eq:function eq(a){this.a=a},
er:function er(a){this.a=a},
aL:function aL(a,b,c){this.a=a
this.b=b
this.c=c},
eB:function eB(a){this.a=a},
eA:function eA(a){this.a=a},
eC:function eC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eD:function eD(a,b){this.a=a
this.b=b},
eE:function eE(a){this.a=a},
eF:function eF(a){this.a=a},
eG:function eG(a){this.a=a},
bl:function bl(a,b){this.a=a
this.b=b},
az:function az(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eP:function eP(a){this.a=a},
eQ:function eQ(){},
eR:function eR(){},
eS:function eS(a){this.a=a},
eV:function eV(a){this.a=a},
eW:function eW(a){this.a=a},
eT:function eT(a){this.a=a},
eU:function eU(a){this.a=a},
eO:function eO(a){this.a=a},
eX:function eX(a,b){this.a=a
this.b=b},
eY:function eY(){},
eZ:function eZ(a){this.a=a},
f4:function f4(a){this.a=a},
f9:function f9(a){this.a=a},
f_:function f_(){},
f0:function f0(){},
f5:function f5(a,b){this.a=a
this.b=b},
f6:function f6(a){this.a=a},
f8:function f8(a){this.a=a},
f7:function f7(a){this.a=a},
fa:function fa(a,b,c){this.a=a
this.b=b
this.c=c},
fb:function fb(a){this.a=a},
fc:function fc(a){this.a=a},
f1:function f1(a,b){this.a=a
this.b=b},
f2:function f2(a){this.a=a},
f3:function f3(a){this.a=a},
aN:function aN(a){this.a=a},
hk:function hk(){},
hl:function hl(a){this.a=a},
hm:function hm(a){this.a=a},
hn:function hn(a){this.a=a},
ho:function ho(){},
hj:function hj(a){this.a=a},
hp:function hp(){},
hq:function hq(a){this.a=a},
hs:function hs(){},
ht:function ht(){},
hr:function hr(a,b){this.a=a
this.b=b},
aO:function aO(a,b,c){this.a=a
this.b=b
this.c=c},
hv:function hv(a,b,c){this.a=a
this.b=b
this.c=c},
aP:function aP(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hA:function hA(){},
hx:function hx(a,b){this.a=a
this.b=b},
hy:function hy(a,b){this.a=a
this.b=b},
hz:function hz(){},
hH:function hH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hI:function hI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hB:function hB(a){this.a=a},
hC:function hC(a){this.a=a},
hD:function hD(){},
hE:function hE(a){this.a=a},
hF:function hF(){},
hG:function hG(a,b){this.a=a
this.b=b},
hw:function hw(a,b){this.a=a
this.b=b},
l4(a,b,c,d,e,f){var t,s,r,q,p,o=u.N,n=A.a9(f,o,u.W),m=u.A
m=A.j(m,m)
for(t=new A.K(d,A.l(d).i("K<1,2>")).gm(0),s=u.Y;t.k();){r=t.d
q=r.a
p=A.ah(r.b,!1,s)
p.$flags=3
m.j(0,q,p)}return new A.aQ(a,b,e,n,A.a9(m,o,u.dx),c)},
bp:function bp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hV:function hV(){},
bM:function bM(a,b){this.a=a
this.b=b},
aQ:function aQ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hN:function hN(){},
hS:function hS(a,b){this.a=a
this.b=b},
hT:function hT(a,b){this.a=a
this.b=b},
hO:function hO(){},
hP:function hP(){},
hQ:function hQ(a){this.a=a},
hR:function hR(a,b,c){this.a=a
this.b=b
this.c=c},
aR:function aR(a){this.a=a},
hY:function hY(){},
hZ:function hZ(){},
i_:function i_(a){this.a=a},
i0:function i0(a){this.a=a},
i1:function i1(a){this.a=a},
mt(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c8.gD(),b5=A.r(b4,A.l(b4).i("i.E"))
B.a.U(b5)
b4=u.N
t=A.j(b4,u.cC)
for(s=b5.length,r=0;q=b5.length,r<q;b5.length===s||(0,A.n)(b5),++r){p=b5[r]
q=c6.h(0,p)
q.toString
o=c7.h(0,p)
o.toString
t.j(0,p,b6.co(b7,c4.gaB(),b8,c5,c2,q,o))}s=u.i
o=A.j(b4,s)
for(n=u.H,r=0;r<b5.length;b5.length===q||(0,A.n)(b5),++r){p=b5[r]
m=A.r(t.h(0,p).a,n)
B.a.q(m,t.h(0,p).b)
o.j(0,p,m)}q=u.g
l=A.f([],q)
for(k=0;k<o.h(0,B.a.gF(b5)).length;++k){m=o.h(0,B.a.gF(b5))
if(!(k<m.length))return A.c(m,k)
j=m[k]
if(!B.a.P(b5,new A.iJ(o,k,j)))break
B.a.n(l,j)}i=c1===B.c||c1===B.e
if(l.length!==0)h=B.a.gT(l)
else{g=c8.gG().P(0,new A.iK(i,c2))
m=c4.gaB()
f=m*(g?-1:1)
e=c2.ad(0,i?new A.a(0,f):new A.a(f,0))
m=c2.a
d=e.a-m
c=c2.b
b=e.b-c
a=1
for(;;){if(!(a>=0.00390625)){h=c2
break}j=new A.a(m+d*a,c+b*a)
if(B.a.P(b5,new A.iL(c2,j,b9,t))){h=j
break}a/=2}}m=A.hu(c2,0,0)
d=A.hu(h,0,0)
c=u.z
b=A.r(b9,c)
B.a.q(b,t.h(0,B.a.gF(b5)).c)
a0=l.length
a0=a0===0?B.f:A.j1(l,0,A.jf(a0-1,"count",u.S),n).aC(0)
a1=c2.J(0,h)?A.f([c2,h],q):c4.a4(new A.af(m,d,c1,!1,!1,0,0,1,0,1,c2,h,b,c0,a0)).a
m=A.j(b4,u.k)
for(d=b5.length,b=h.a,a0=h.b,a2=b+0,a3=a0+0,r=0;r<b5.length;b5.length===d||(0,A.n)(b5),++r){p=b5[r]
a4=c8.h(0,p)
a4.toString
a5=c7.h(0,p)
a6=A.r(b9,c)
B.a.q(a6,t.h(0,p).c)
a7=o.h(0,p)
a7.toString
a8=l.length
a9=A.t(a7)
b0=new A.a_(a7,a8,b3,a9.i("a_<1>"))
b0.a7(a7,a8,b3,a9.c)
b0=b0.aC(0)
a7=A.r(c0,s)
a7.push(a1)
m.j(0,p,new A.af(new A.m(b,a0,a2,a3),a4,c1,!1,!1,0,0,1,0,1,h,a5,a6,a7,b0))}b1=c4.aq(m)
o=A.j(b4,s)
for(m=b5.length,r=0;r<b5.length;b5.length===m||(0,A.n)(b5),++r){p=b5[r]
d=A.r(a1,n)
c=b1.h(0,p).a
b=A.t(c)
a0=new A.a_(c,1,b3,b.i("a_<1>"))
a0.a7(c,1,b3,b.c)
B.a.q(d,a0)
o.j(0,p,d)}b2=B.a.P(b5,new A.iM(b1,o,b9,t))
t=A.f([h,h],q)
s=A.j(b4,s)
for(b4=b5.length,r=0;r<b5.length;b5.length===b4||(0,A.n)(b5),++r){p=b5[r]
s.j(0,p,b1.h(0,p).a)}return A.iT(b2,s,t,o,a1)},
iJ:function iJ(a,b,c){this.a=a
this.b=b
this.c=c},
iK:function iK(a,b){this.a=a
this.b=b},
iL:function iL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iM:function iM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kH(a,b,c,d,e,f,g,h,i,j,k,l){var t,s=u.N,r=A.a9(j,s,s),q=u.z,p=A.a9(l,s,q),o=A.a9(k,s,u.H),n=A.a5(d,q),m=A.t(e)
m=A.a5(new A.G(e,m.i("@(1)").a(new A.dI()),m.i("G<1,@>")),u.i)
t=A.a5(c,u.R)
return new A.dH(i,r,g,h,p,A.a9(b,s,q),o,n,f,m,a,t)},
dH:function dH(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
dI:function dI(){},
iT(a,b,c,d,e){var t,s,r,q,p,o,n=u.H,m=A.a5(e,n),l=A.a5(c,n),k=u.A,j=A.j(k,k)
for(t=new A.K(b,A.l(b).i("K<1,2>")).gm(0);t.k();){s=t.d
r=s.a
q=A.ah(s.b,!1,n)
q.$flags=3
j.j(0,r,q)}t=u.N
r=u.i
j=A.a9(j,t,r)
k=A.j(k,k)
for(p=new A.K(d,A.l(d).i("K<1,2>")).gm(0);p.k();){s=p.d
o=s.a
q=A.ah(s.b,!1,n)
q.$flags=3
k.j(0,o,q)}return new A.dJ(m,l,j,A.a9(k,t,r),a)},
dJ:function dJ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dK:function dK(a,b){this.a=a
this.b=b},
dM:function dM(a,b){this.a=a
this.b=b},
dR:function dR(a){this.a=a},
dV:function dV(a){this.a=a},
dN:function dN(a){this.a=a},
dP:function dP(a){this.a=a},
dS:function dS(a){this.a=a},
dU:function dU(a){this.a=a},
dT:function dT(a){this.a=a},
dQ:function dQ(a){this.a=a},
dO:function dO(a){this.a=a},
dL:function dL(a){this.a=a},
lm(){var t=new Float64Array(256),s=new Float64Array(256)
return new A.bS(t,s,new Uint8Array(256))},
j5(a){var t=u.c9
t=new A.i7(A.f([],t),A.f([],t),A.f([],u.h2))
t.bJ(a)
return t},
it(a,b){var t
switch(b.a){case 0:t=a.gc7()
break
case 1:t=a.gbr()
break
case 2:t=a.gcA()
break
case 3:t=a.gc5()
break
default:t=null}return t},
ir(a,b,c,d){var t,s,r=c?a.r:a.x,q=c?a.w:a.y,p=d?(r+1)/(q+1):0.5,o=a.c,n=o===B.c||o===B.e
o=a.b
t=a.a
s=c!==(n?o.gO().b<t.gO().b:o.gO().a<t.gO().a)
if(n){o=b.a
t=s?b.d:b.b
t=new A.a(o+(b.c-o)*p,t)
o=t}else{o=s?b.c:b.a
t=b.b
t=new A.a(o,t+(b.d-t)*p)
o=t}return o},
is(a,b,c,d){var t,s,r,q,p,o
if(b.gv(0)){t=d?1:-1
return c===B.c||c===B.e?new A.a(0,t):new A.a(t,0)}s=a.a
r=a.b
q=[Math.abs(s-b.a),Math.abs(s-b.c),Math.abs(r-b.b),Math.abs(r-b.d)]
for(p=0,o=1;o<4;++o){s=q[o]
if(!(p>=0&&p<4))return A.c(q,p)
if(s<q[p])p=o}s=[B.am,B.al,B.ak,B.aj]
if(!(p>=0&&p<4))return A.c(s,p)
return s[p]},
b1:function b1(a,b){this.a=a
this.b=b},
af:function af(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bj:function bj(){},
dr:function dr(a){this.a=a},
bL:function bL(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.ax=o
_.ay=p
_.ch=q},
h9:function h9(){},
hb:function hb(a){this.a=a},
hc:function hc(a){this.a=a},
ha:function ha(){},
fM:function fM(){},
fP:function fP(){},
fQ:function fQ(){},
fN:function fN(a,b,c){this.a=a
this.b=b
this.c=c},
fO:function fO(){},
hd:function hd(){},
he:function he(){},
fR:function fR(a){this.a=a},
h8:function h8(a){this.a=a},
h6:function h6(){},
h7:function h7(){},
h0:function h0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fZ:function fZ(a){this.a=a},
h_:function h_(a){this.a=a},
h5:function h5(a,b,c){this.a=a
this.b=b
this.c=c},
h2:function h2(a,b){this.a=a
this.b=b},
fS:function fS(a,b,c){this.a=a
this.b=b
this.c=c},
fV:function fV(a,b){this.a=a
this.b=b},
fU:function fU(a){this.a=a},
fW:function fW(a,b){this.a=a
this.b=b},
fX:function fX(a,b){this.a=a
this.b=b},
fT:function fT(a){this.a=a},
fY:function fY(a,b){this.a=a
this.b=b},
h3:function h3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h4:function h4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
h1:function h1(){},
ik:function ik(a){this.a=a},
bS:function bS(a,b,c){this.a=a
this.b=b
this.c=c},
ih:function ih(a){this.a=a},
ij:function ij(a){this.a=a},
i7:function i7(a,b,c){this.a=a
this.b=b
this.c=c},
i8:function i8(){},
mr(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a7.a<2)return null
t=A.l(a7)
s=t.i("D<2>")
r=u.V
q=s.i("e(i.E)")
p=s.i("i.E")
o=A.aB(new A.D(a7,s),q.a(new A.iE()),p,r).R(0,B.u)
n=A.aB(new A.D(a7,s),q.a(new A.iF()),p,r).R(0,B.n)
if(n<=o)return null
m=Math.min(a6,(n-o)/2)
l=(o+n)/2
for(s=A.aq([m,m/2,0],r),s=A.dB(s,s.r,s.$ti.c),t=t.i("ag<1,2>"),q=u.g,p=u.N,k=u.i,j=u.n,i=s.$ti.c;s.k();){h=s.d
if(h==null)h=i.a(h)
g=o+h
f=n-h
e=A.aq([l,g,f],r)
for(d=a8.length,c=0;c<a8.length;a8.length===d||(0,A.n)(a8),++c){b=a8[c]
e.q(0,A.f([b.a-h,b.c+h],j))}h=e.$ti
d=h.i("C<1>")
a=A.r(new A.C(e,h.i("q(1)").a(new A.iG(g,f)),d),d.i("i.E"))
B.a.M(a,new A.iH(l))
for(h=a.length,c=0;c<a.length;a.length===h||(0,A.n)(a),++c){a0=a[c]
d=A.j(p,k)
for(a1=new A.ag(a7,a7.r,a7.e,t);a1.k();){a2=a1.d
a3=a2.a
a4=a2.b
a5=a4.a
a4=a4.b
d.j(0,a3,A.f([a5,new A.a(a0,a5.b),new A.a(a0,a4.b),a4],q))}if(new A.D(d,d.$ti.i("D<2>")).P(0,new A.iI(a8)))return d}}return null},
iE:function iE(){},
iF:function iF(){},
iG:function iG(a,b){this.a=a
this.b=b},
iH:function iH(a){this.a=a},
iI:function iI(a){this.a=a},
cZ:function cZ(a,b,c){this.a=a
this.b=b
this.c=c},
et:function et(a,b){this.a=a
this.b=b},
eu:function eu(a,b){this.a=a
this.b=b},
ev:function ev(a){this.a=a},
ew:function ew(a,b){this.a=a
this.b=b},
ex:function ex(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ez:function ez(){},
ey:function ey(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dj:function dj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hh:function hh(a){this.a=a},
hi:function hi(a){this.a=a},
aE(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
if(J.iP(a,new A.iC()))return!1
for(t=1;t<a.length;++t){s=a[t-1]
r=a[t]
if(s.a===r.a&&s.b===r.b)continue
for(q=b.length,p=s.a,o=r.a-p,n=s.b,m=r.b-n,l=0;l<b.length;b.length===q||(0,A.n)(b),++l){k=b[l]
j={}
i=k.c
h=k.a
if(i-h<=0||k.d-k.b<=0)continue
j.a=0
j.b=1
g=new A.iD(j)
if(g.$4(p,o,h,i)&&g.$4(n,m,k.b,k.d)&&j.a<j.b)return!1}}return!0},
iC:function iC(){},
iD:function iD(a){this.a=a},
l3(c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5
if(!isFinite(c7)||c7<=0)throw A.h(A.bE(c7,"separation",null))
t=A.t(c6)
s=t.i("G<1,k<a>>")
r=A.r(new A.G(c6,t.i("k<a>(1)").a(new A.hK()),s),s.i("v.E"))
q=A.bb(u.ch)
p=A.f([],u.gf)
for(o=0,n=0,m=0;m<r.length;++m){l=null
k=1
for(;;){if(!(m<r.length))return A.c(r,m)
t=r[m]
if(!(k<t.length))break
A:{j=t[k-1]
i=t[k]
t=i.a-j.a
s=i.b-j.b
h=new A.a(t,s)
g=t*t+s*s
if(g===0)break A
o+=Math.sqrt(g)
if(l!=null&&Math.abs(l.a*s-l.b*t)>1e-7)++n
B.a.n(p,new A.aD(m,j,i))
l=h}++k}}t=A.f([],u.T)
for(s=p.length,f=0;f<p.length;p.length===s||(0,A.n)(p),++f){g=p[f]
j=g.b
i=g.c
g=A.cp(j,i)
e=i.a-j.a
d=i.b-j.b
d=Math.max(c7,Math.sqrt(e*e+d*d)*1e-7)
t.push(new A.m(g.a-d,g.b-d,g.c+d,g.d+d))}s=u.S
g=A.j(s,u.z)
for(k=0;k<t.length;++k)g.j(0,k,t[k])
e=g.$ti.i("K<1,2>")
g=A.r(new A.K(g,e),e.i("i.E"))
c=new A.dn(A.j4(g,0,s),u.ct)
for(b=0,a=0,a0=0,k=0;k<p.length;++k){a1={}
a1.a=null
a2=p[k]
a3=a2.a
j=a1.a=a2.b
i=a2.c
s=i.a-j.a
g=i.b-j.b
h=new A.a(s,g)
if(!(k<t.length))return A.c(t,k)
e=c.bA(t[k])
d=e.$ti
a4=d.i("C<i.E>")
a5=A.r(new A.C(e,d.i("q(i.E)").a(new A.hL(k)),a4),a4.i("i.E"))
B.a.U(a5)
for(e=a5.length,d=s*s+g*g,f=0;f<a5.length;a5.length===e||(0,A.n)(a5),++f){a6=a5[f]
if(!(a6>=0&&a6<p.length))return A.c(p,a6)
a7=p[a6]
a8=a7.a
a9=a7.b
b0=a7.c
if(a3===a8)continue
a4=a9.a
b1=b0.a-a4
b2=a9.b
b3=b0.b-b2
b4=a1.a
b5=b4.a
a4-=b5
b4=b4.b
b2-=b4
b6=s*b3-g*b1
b7=a4*g-b2*s
if(Math.abs(b6)>1e-7){b8=(a4*b3-b2*b1)/b6
b9=b7/b6
if(b8>1e-7&&b8<0.9999999&&b9>1e-7&&b9<0.9999999)++a
else if(b8>=-1e-7&&b8<=1.0000001&&b9>=-1e-7&&b9<=1.0000001){a4=b5+s*b8
b4+=g*b8
if(!(a3<r.length))return A.c(r,a3)
b1=J.iS(r[a3])
if(!(a4===b1.a&&b4===b1.b)){if(!(a3<r.length))return A.c(r,a3)
b1=J.jp(r[a3])
c0=a4===b1.a&&b4===b1.b}else c0=!0
if(!(a8<r.length))return A.c(r,a8)
b1=J.iS(r[a8])
if(!(a4===b1.a&&b4===b1.b)){if(!(a8<r.length))return A.c(r,a8)
b1=J.jp(r[a8])
c1=a4===b1.a&&b4===b1.b}else c1=!0
if(!(c0&&c1))q.n(0,new A.aD(a3,a8,new A.a(a4,b4)))}}else{c2=Math.sqrt(d)
a4=new A.hM(a1,h,c2)
b1=a4.$1(a9)
b2=a4.$1(b0)
c3=Math.min(A.bX(b1),A.bX(b2))
b2=a4.$1(a9)
a4=a4.$1(b0)
c4=Math.max(0,Math.min(c2,Math.max(A.bX(b2),A.bX(a4)))-Math.max(0,c3))
c5=Math.abs(b7)/c2
if(c5<1e-7)b+=c4
else if(c5<c7)a0+=c4*(1-c5/c7)}}}return new A.hJ(o,b,a0,n,a,q.a)},
hJ:function hJ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hK:function hK(){},
hL:function hL(a){this.a=a},
hM:function hM(a,b,c){this.a=a
this.b=b
this.c=c},
j4(a,b,c){var t,s,r,q=null
if(a.length===0)return q
t=A.t(a)
s=new A.G(a,t.i("m(1)").a(new A.i4(c)),t.i("G<1,m>")).R(0,new A.i5())
if(a.length<=8)return new A.bt(s,a,q,q,c.i("bt<0>"))
B.a.M(a,new A.i6(s.d-s.b>s.c-s.a,c))
r=a.length/2|0
t=b+1
return new A.bt(s,q,A.j4(B.a.b5(a,0,r),t,c),A.j4(B.a.bG(a,r),t,c),c.i("bt<0>"))},
dn:function dn(a,b){this.a=a
this.$ti=b},
bt:function bt(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.$ti=e},
i4:function i4(a){this.a=a},
i5:function i5(){},
i6:function i6(a,b){this.a=a
this.b=b},
mp(){return A.mv()},
mv(){var t,s=A.dD(v.G.self),r=new A.iN()
if(typeof r=="function")A.ak(A.z("Attempting to rewrap a JS function."))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.lC,r)
t[$.jo()]=r
s.onmessage=t},
iN:function iN(){},
l_(){var t=new A.fe(A.j(u.N,u.h1))
t.a_(new A.M("reflected",new A.fg(t),new A.fh(t),u.gF),u.aA)
t.a_(new A.M("tree",new A.fi(),new A.ft(),u.gD),u.g2)
t.a_(new A.M("layered",new A.fv(),new A.fw(),u.g9),u.dU)
t.a_(new A.M("circular",new A.fx(),new A.fy(),u.aP),u.bA)
t.a_(new A.M("radial",new A.fz(),new A.fA(),u.h8),u.c5)
t.a_(new A.M("force",new A.fB(),new A.fj(),u.bd),u.cz)
t.a_(new A.M("family",new A.fk(),new A.fl(),u.cy),u.gV)
t.a_(new A.M("grouped",new A.fm(t),new A.fn(t),u.ar),u.aH)
t.a_(new A.M("constrained",new A.fo(t,new A.ff()),new A.fp(t,new A.fC()),u.fb),u.fS)
t.a_(new A.M("routing",new A.fq(t),new A.fr(t),u.bq),u.bk)
t.a_(new A.M("regional",new A.fs(t),new A.fu(t),u.fT),u.bf)
return t},
M:function M(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
fe:function fe(a){this.a=a},
fD:function fD(a){this.a=a},
fg:function fg(a){this.a=a},
fh:function fh(a){this.a=a},
fi:function fi(){},
ft:function ft(){},
fv:function fv(){},
fw:function fw(){},
fx:function fx(){},
fy:function fy(){},
fz:function fz(){},
fA:function fA(){},
fB:function fB(){},
fj:function fj(){},
fk:function fk(){},
fl:function fl(){},
fm:function fm(a){this.a=a},
fn:function fn(a){this.a=a},
ff:function ff(){},
fC:function fC(){},
fo:function fo(a,b){this.a=a
this.b=b},
fp:function fp(a,b){this.a=a
this.b=b},
fq:function fq(a){this.a=a},
fr:function fr(a){this.a=a},
fs:function fs(a){this.a=a},
fu:function fu(a){this.a=a},
l5(a){u.H.a(a)
return A.f([a.a,a.b],u.n)},
iZ(a){var t,s=J.R(a),r=A.x(s.h(a,0)),q=A.x(s.h(a,1)),p=A.x(s.h(a,2))
s=A.x(s.h(a,3))
t=new A.m(r,q,p,s)
if(!t.gbx(0)||p-r<0||s-q<0)throw A.h(B.a5)
return t},
j_(a){var t,s,r,q,p,o,n,m,l,k="distributePorts",j="clearance",i="feedbackSide",h=new A.hU(a)
switch(a.h(0,"type")){case"straight":return new A.dr(A.bz(a.h(0,k)))
case"polyline":return new A.dj(h.$1(j),A.B(a.h(0,"maxVertices")),A.B(a.h(0,"maxVisibilityTests")),u.fu.a(A.j_(u.f.a(a.h(0,"fallback")))))
case"orthogonal":t=h.$1(j)
s=A.B(a.h(0,"searchLimit"))
r=h.$1("bendPenalty")
q=h.$1("crossingPenalty")
p=h.$1("contactPenalty")
o=h.$1("overlapPenalty")
n=h.$1("edgeSeparation")
m=h.$1("parallelSpacing")
h=h.$1("loopExtent")
l=a.h(0,i)==null?null:A.cW(B.L,A.u(a.h(0,i)),u.f0)
return new A.bL(t,s,r,q,o,n,p,m,h,l,A.cW(B.L,A.u(a.h(0,"selfLoopSide")),u.f0),A.bz(a.h(0,k)),A.bz(a.h(0,"coordinateSharedPorts")),A.B(a.h(0,"optimizationPasses")),A.B(a.h(0,"optimizationBudget")),A.B(a.h(0,"optimizationEdgeLimit")),A.B(a.h(0,"optimizationSegmentLimit")))
default:throw A.h(A.cY("Unknown worker router "+A.I(a.h(0,"type"))))}},
l6(b8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6="sourcePort",b7="targetPort"
if(!J.Z(b8.h(0,"version"),1)||!J.Z(b8.h(0,"operation"),"routing"))throw A.h(B.a3)
t=A.f([],u.fn)
for(s=u.U,r=J.S(s.a(b8.h(0,"obstacleSets"))),q=u.T;r.k();){p=r.gl()
o=A.f([],q)
for(n=J.S(s.a(p));n.k();)o.push(A.iZ(n.gl()))
t.push(o)}r=u.N
m=A.j(r,u.k)
for(q=u.f,o=q.a(b8.h(0,"requests")).gu(),o=o.gm(o),n=u.g,l=u.t,k=u.Q;o.k();){j=o.gl()
i=q.a(j.b)
j=A.u(j.a)
h=A.iZ(i.h(0,"source"))
g=A.iZ(i.h(0,"target"))
f=A.cW(B.r,A.u(i.h(0,"orientation")),k)
e=A.bz(i.h(0,"selfLoop"))
d=A.bz(i.h(0,"feedback"))
c=A.B(i.h(0,"parallelIndex"))
b=A.B(i.h(0,"sourceIndex"))
a=A.B(i.h(0,"sourceCount"))
a0=A.B(i.h(0,"targetIndex"))
a1=A.B(i.h(0,"targetCount"))
if(i.h(0,b6)==null)a2=null
else{a2=i.h(0,b6)
a3=J.R(a2)
a4=A.x(a3.h(a2,0))
a2=A.x(a3.h(a2,1))
a5=new A.a(a4,a2)
if(!(isFinite(a4)&&isFinite(a2)))A.ak(B.p)
a2=a5}if(i.h(0,b7)==null)a3=null
else{a3=i.h(0,b7)
a4=J.R(a3)
a6=A.x(a4.h(a3,0))
a3=A.x(a4.h(a3,1))
a5=new A.a(a6,a3)
if(!(isFinite(a6)&&isFinite(a3)))A.ak(B.p)
a3=a5}a4=A.B(i.h(0,"obstacles"))
if(!(a4>=0&&a4<t.length))return A.c(t,a4)
a4=t[a4]
a6=A.f([],l)
for(a7=J.S(s.a(i.h(0,"occupiedRoutes")));a7.k();){a8=a7.gl()
a9=A.f([],n)
for(b0=J.S(s.a(a8));b0.k();){b1=b0.gl()
b2=J.R(b1)
b3=A.x(b2.h(b1,0))
b2=A.x(b2.h(b1,1))
if(!(isFinite(b3)&&isFinite(b2)))A.ak(B.p)
a9.push(new A.a(b3,b2))}a6.push(a9)}a7=A.f([],n)
for(a9=J.S(s.a(i.h(0,"waypoints")));a9.k();){b1=a9.gl()
b0=J.R(b1)
b2=A.x(b0.h(b1,0))
b0=A.x(b0.h(b1,1))
if(!(isFinite(b2)&&isFinite(b0)))A.ak(B.p)
a7.push(new A.a(b2,b0))}m.j(0,j,new A.af(h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a6,a7))}b4=A.j_(q.a(b8.h(0,"router"))).aq(m)
t=A.j(r,u.h6)
for(s=new A.K(b4,A.l(b4).i("K<1,2>")).gm(0),q=u.K;s.k();){b5=s.d
o=b5.a
n=b5.b
l=n.a
k=A.t(l)
j=k.i("G<1,k<e>>")
l=A.r(new A.G(l,k.i("k<e>(1)").a(A.mu()),j),j.i("v.E"))
t.j(0,o,A.al(["points",l,"avoidedObstacles",n.b],r,q))}return A.al(["version",1,"operation","routing","routes",t],r,u.X)},
hU:function hU(a){this.a=a},
mw(a){throw A.a6(new A.d7("Field '"+a+"' has been assigned during initialization."),new Error())},
lC(a,b,c){u.Z.a(a)
if(A.B(c)>=1)return a.$1(b)
return a.$0()},
kj(a,b,c){A.jg(c,u.o,"T","min")
return Math.min(c.a(a),c.a(b))},
ki(a,b,c){A.jg(c,u.o,"T","max")
return Math.max(c.a(a),c.a(b))},
kF(a){u.H.a(a)
return A.f([a.a,a.b],u.n)},
kG(a){var t=J.R(a),s=A.x(t.h(a,0))
t=A.x(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.h(B.w)
return new A.a(s,t)},
dG(a){var t,s=J.R(a),r=A.x(s.h(a,0)),q=A.x(s.h(a,1)),p=A.x(s.h(a,2))
s=A.x(s.h(a,3))
t=new A.m(r,q,p,s)
if(!t.gbx(0)||p-r<0||s-q<0)throw A.h(B.a2)
return t},
kE(a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6
if(!J.Z(a7.h(0,"version"),1)||!J.Z(a7.h(0,"operation"),"branch"))throw A.h(B.a4)
t=a7.h(0,"boundary")
s=A.u(a7.h(0,"source"))
r=u.f
q=u.N
p=A.iX(r.a(a7.h(0,"targetIds")),q,q)
o=A.kG(a7.h(0,"origin"))
n=A.dG(a7.h(0,"parent"))
m=u.z
l=A.j(q,m)
for(k=r.a(a7.h(0,"targets")).gu(),k=k.gm(k);k.k();){j=k.gl()
l.j(0,A.u(j.a),A.dG(j.b))}k=A.j(q,u.H)
for(j=r.a(a7.h(0,"ports")).gu(),j=j.gm(j);j.k();){i=j.gl()
h=A.u(i.a)
i=i.b
g=J.R(i)
f=A.x(g.h(i,0))
i=A.x(g.h(i,1))
if(!(isFinite(f)&&isFinite(i)))A.ak(B.w)
k.j(0,h,new A.a(f,i))}j=A.f([],u.T)
for(i=u.U,h=J.S(i.a(a7.h(0,"obstacles")));h.k();)j.push(A.dG(h.gl()))
h=A.f([],u.t)
for(g=J.S(i.a(a7.h(0,"occupied"))),f=u.g;g.k();){e=g.gl()
d=A.f([],f)
for(c=J.S(i.a(e));c.k();){b=c.gl()
a=J.R(b)
a0=A.x(a.h(b,0))
a=A.x(a.h(b,1))
if(!(isFinite(a0)&&isFinite(a)))A.ak(B.w)
d.push(new A.a(a0,a))}h.push(d)}g=A.cW(B.r,A.u(a7.h(0,"orientation")),u.Q)
if(t==null)f=null
else{f=J.R(t)
f=new A.et(A.x(f.h(t,0)),A.x(f.h(t,1)))}d=A.f([],u.l)
for(c=J.S(i.a(a7.h(0,"groups"))),a=u.h;c.k();){a1=c.gl()
a0=J.R(a1)
a2=A.u(a0.h(a1,"id"))
a3=A.cN(a0.h(a1,"parent"))
a0=A.ah(i.a(a0.h(a1,"members")),!0,q)
a4=A.cd(q)
a4.q(0,a0)
d.push(new A.a1(a2,"",a3,!1,new A.aS(a4,a)))}m=A.j(q,m)
for(i=r.a(a7.h(0,"bounds")).gu(),i=i.gm(i);i.k();){c=i.gl()
m.j(0,A.u(c.a),A.dG(c.b))}a5=A.kH(f,m,d,j,h,g,o,n,s,p,k,l)
s=A.j_(r.a(a7.h(0,"router")))
r=A.x(a7.h(0,"clearance"))
p=A.ip(a7.h(0,"fraction"))
if(p==null)p=null
o=a5.z
n=o!=null&&a5.Q.length!==0
m=a5.c
l=a5.d
k=a5.e
j=a5.r
i=a5.w
h=a5.x
g=a5.y
a6=n?A.mt(o,a5.f,a5.Q,i,g,h,m,l,s,a5.a,a5.b,j,k):new A.dK(r,p).bB(i,g,h,m,l,s,j,k)
s=a6.a
r=A.t(s)
p=r.i("G<1,k<e>>")
s=A.r(new A.G(s,r.i("k<e>(1)").a(A.iu()),p),p.i("v.E"))
r=a6.b
p=A.t(r)
o=p.i("G<1,k<e>>")
r=A.r(new A.G(r,p.i("k<e>(1)").a(A.iu()),o),o.i("v.E"))
p=u.I
o=A.j(q,p)
for(n=a6.c.gu(),n=n.gm(n),m=u.r;n.k();){l=n.gl()
k=l.a
l=J.at(l.b,A.iu(),m)
l=A.r(l,l.$ti.i("v.E"))
o.j(0,k,l)}p=A.j(q,p)
for(n=a6.d.gu(),n=n.gm(n);n.k();){l=n.gl()
k=l.a
l=J.at(l.b,A.iu(),m)
l=A.r(l,l.$ti.i("v.E"))
p.j(0,k,l)}return A.al(["version",1,"stem",s,"bus",r,"branches",o,"paths",p,"avoided",a6.e],q,u.X)},
mc(a){var t,s=a.h(0,"operation")
A:{if(s==null||"layout"===s){t=A.kZ(a)
break A}if("routing"===s){t=A.l6(a)
break A}if("branch"===s){t=A.kE(a)
break A}t=A.ak(A.cY("Unknown geometry operation "+A.I(s)))}return t},
kZ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!J.Z(a.h(0,"version"),1))throw A.h(A.cY("Unsupported layout protocol"))
t=u.U
s=u.N
r=A.ah(t.a(a.h(0,"nodes")),!0,s)
q=A.f([],u.b)
for(p=J.S(t.a(a.h(0,"edges")));p.k();){o=p.gl()
n=J.R(o)
q.push(new A.E(A.u(n.h(o,0)),A.u(n.h(o,1)),A.u(n.h(o,2)),null,null,null,B.f))}p=A.f([],u.l)
for(n=J.S(t.a(a.h(0,"groups"))),m=u.h;n.k();){l=n.gl()
k=J.R(l)
j=A.u(k.h(l,"id"))
i=A.cN(k.h(l,"parent"))
k=A.ah(t.a(k.h(l,"members")),!0,s)
h=A.cd(s)
h.q(0,k)
p.push(new A.a1(j,"",i,!1,new A.aS(h,m)))}g=A.c5(q,p,r)
t=A.j(s,u.Y)
for(r=u.f,q=r.a(a.h(0,"sizes")).gu(),q=q.gm(q);q.k();){p=q.gl()
n=A.u(p.a)
p=p.b
m=J.R(p)
t.j(0,n,new A.ab(A.x(m.h(p,0)),A.x(m.h(p,1))))}r=r.a(a.h(0,"algorithm"))
r=$.ko().a9(r)
q=A.B(a.h(0,"orientation"))
if(!(q>=0&&q<4))return A.c(B.r,q)
q=B.r[q]
p=A.x(a.h(0,"spacing"))
n=A.x(a.h(0,"runSpacing"))
m=A.cN(a.h(0,"levelAlignment"))
if(m==null)m="center"
f=r.aa(A.cc(g,A.cW(B.af,m,u.ej),q,n,t,p))
p=A.j(s,u.X)
p.j(0,"version",1)
t=u.r
n=A.j(s,t)
for(r=f.b.gu(),r=r.gm(r),q=u.n;r.k();){m=r.gl()
k=m.a
m=m.b
n.j(0,k,A.f([m.a,m.b],q))}p.j(0,"positions",n)
t=A.j(s,t)
for(s=f.d.gu(),s=s.gm(s);s.k();){r=s.gl()
n=r.a
r=r.b
t.j(0,n,A.f([r.a,r.b,r.c,r.d],q))}p.j(0,"bounds",t)
t=f.e
t=A.r(t,t.$ti.c)
p.j(0,"feedback",t)
p.j(0,"diagnostics",f.f)
return p}},B={}
var w=[A,J,B]
var $={}
A.iV.prototype={}
J.d1.prototype={
J(a,b){return a===b},
gK(a){return A.dk(a)},
t(a){return"Instance of '"+A.dl(a)+"'"},
gL(a){return A.b6(A.jc(this))}}
J.d3.prototype={
t(a){return String(a)},
gK(a){return a?519018:218159},
gL(a){return A.b6(u.y)},
$iJ:1,
$iq:1}
J.c7.prototype={
J(a,b){return null==b},
t(a){return"null"},
gK(a){return 0},
$iJ:1}
J.c9.prototype={$iV:1}
J.b9.prototype={
gK(a){return 0},
t(a){return String(a)}}
J.di.prototype={}
J.bO.prototype={}
J.b8.prototype={
t(a){var t=a[$.jo()]
if(t==null)return this.bH(a)
return"JavaScript function for "+J.b7(t)},
$ib_:1}
J.c8.prototype={
gK(a){return 0},
t(a){return String(a)}}
J.ca.prototype={
gK(a){return 0},
t(a){return String(a)}}
J.y.prototype={
n(a,b){A.t(a).c.a(b)
a.$flags&1&&A.as(a,29)
a.push(b)},
bX(a,b,c){var t,s,r,q,p
A.t(a).i("q(1)").a(b)
t=[]
s=a.length
for(r=0;r<s;++r){q=a[r]
if(!b.$1(q))t.push(q)
if(a.length!==s)throw A.h(A.O(a))}p=t.length
if(p===s)return
this.sp(a,p)
for(r=0;r<t.length;++r)a[r]=t[r]},
q(a,b){var t
A.t(a).i("i<1>").a(b)
a.$flags&1&&A.as(a,"addAll",2)
if(Array.isArray(b)){this.bK(a,b)
return}for(t=J.S(b);t.k();)a.push(t.gl())},
bK(a,b){var t,s
u.d.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.h(A.O(a))
for(s=0;s<t;++s)a.push(b[s])},
aQ(a){a.$flags&1&&A.as(a,"clear","clear")
a.length=0},
a6(a,b,c){var t=A.t(a)
return new A.G(a,t.C(c).i("1(2)").a(b),t.i("@<1>").C(c).i("G<1,2>"))},
an(a,b){var t,s=A.aw(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.j(s,t,A.I(a[t]))
return s.join(b)},
cu(a,b){return A.j1(a,0,A.jf(b,"count",u.S),A.t(a).c)},
R(a,b){var t,s,r
A.t(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.h(A.ao())
if(0>=t)return A.c(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.h(A.O(a))}return s},
N(a,b,c,d){var t,s,r
d.a(b)
A.t(a).C(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.h(A.O(a))}return s},
ci(a,b,c){var t,s,r,q=A.t(a)
q.i("q(1)").a(b)
q.i("1()?").a(c)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.h(A.O(a))}q=c.$0()
return q},
I(a,b){if(!(b>=0&&b<a.length))return A.c(a,b)
return a[b]},
b5(a,b,c){var t=a.length
if(b>t)throw A.h(A.bc(b,0,t,"start",null))
if(c==null)c=t
else if(c<b||c>t)throw A.h(A.bc(c,b,t,"end",null))
if(b===c)return A.f([],A.t(a))
return A.f(a.slice(b,c),A.t(a))},
bG(a,b){return this.b5(a,b,null)},
gF(a){if(a.length>0)return a[0]
throw A.h(A.ao())},
gT(a){var t=a.length
if(t>0)return a[t-1]
throw A.h(A.ao())},
gbF(a){var t=a.length
if(t===1){if(0>=t)return A.c(a,0)
return a[0]}if(t===0)throw A.h(A.ao())
throw A.h(A.kV())},
b4(a,b,c,d,e){var t,s,r,q
A.t(a).i("i<1>").a(d)
a.$flags&2&&A.as(a,5)
A.jK(b,c,a.length)
t=c-b
if(t===0)return
A.co(e,"skipCount")
s=d
if(e+t>s.length)throw A.h(A.kU())
if(e<b)for(r=t-1;r>=0;--r){q=e+r
if(!(q>=0&&q<s.length))return A.c(s,q)
a[b+r]=s[q]}else for(r=0;r<t;++r){q=e+r
if(!(q>=0&&q<s.length))return A.c(s,q)
a[b+r]=s[q]}},
H(a,b){var t,s
A.t(a).i("q(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.h(A.O(a))}return!1},
P(a,b){var t,s
A.t(a).i("q(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.h(A.O(a))}return!0},
M(a,b){var t,s,r,q,p,o=A.t(a)
o.i("b(1,1)?").a(b)
a.$flags&2&&A.as(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.lM()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.a0()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.m6(b,2))
if(q>0)this.bY(a,q)},
U(a){return this.M(a,null)},
bY(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
al(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.c(a,t)
if(J.Z(a[t],b))return t}return-1},
B(a,b){var t
for(t=0;t<a.length;++t)if(J.Z(a[t],b))return!0
return!1},
gv(a){return a.length===0},
gaY(a){return a.length!==0},
t(a){return A.eI(a,"[","]")},
gm(a){return new J.bg(a,a.length,A.t(a).i("bg<1>"))},
gK(a){return A.dk(a)},
gp(a){return a.length},
sp(a,b){a.$flags&1&&A.as(a,"set length","change the length of")
if(b>a.length)A.t(a).c.a(null)
a.length=b},
h(a,b){A.B(b)
if(!(b>=0&&b<a.length))throw A.h(A.dE(a,b))
return a[b]},
j(a,b,c){A.t(a).c.a(c)
a.$flags&2&&A.as(a)
if(!(b>=0&&b<a.length))throw A.h(A.dE(a,b))
a[b]=c},
$iw:1,
$ii:1,
$ik:1}
J.d2.prototype={
cB(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.dl(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.eJ.prototype={}
J.bg.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.n(r)
throw A.h(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iP:1}
J.bI.prototype={
E(a,b){var t
A.x(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gaX(b)
if(this.gaX(a)===t)return 0
if(this.gaX(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaX(a){return a===0?1/a<0:a<0},
cv(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.h(A.aT(""+a+".toInt()"))},
c6(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.h(A.aT(""+a+".ceil()"))},
az(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.h(A.aT(""+a+".floor()"))},
c8(a,b,c){if(B.b.E(b,c)>0)throw A.h(A.kd(b))
if(this.E(a,b)<0)return b
if(this.E(a,c)>0)return c
return a},
t(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gK(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
a3(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
aF(a,b){if((a|0)===a)if(b>=1)return a/b|0
return this.bn(a,b)},
V(a,b){return(a|0)===a?a/b|0:this.bn(a,b)},
bn(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.h(A.aT("Result of truncating division is "+A.I(t)+": "+A.I(a)+" ~/ "+b))},
bm(a,b){var t
if(a>0)t=this.c1(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
c1(a,b){return b>31?0:a>>>b},
gL(a){return A.b6(u.o)},
$iaX:1,
$ie:1,
$iad:1}
J.c6.prototype={
gL(a){return A.b6(u.S)},
$iJ:1,
$ib:1}
J.d4.prototype={
gL(a){return A.b6(u.V)},
$iJ:1}
J.bk.prototype={
au(a,b,c){return a.substring(b,A.jK(b,c,a.length))},
E(a,b){var t
A.u(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
t(a){return a},
gK(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gL(a){return A.b6(u.N)},
gp(a){return a.length},
h(a,b){A.B(b)
if(b>=a.length)throw A.h(A.dE(a,b))
return a[b]},
$iJ:1,
$iaX:1,
$id:1}
A.bP.prototype={
gm(a){var t=this.a
return new A.c0(t.gm(t),A.l(this).i("c0<1,2>"))},
gp(a){var t=this.a
return t.gp(t)},
gv(a){var t=this.a
return t.gv(t)},
gF(a){var t=this.a
return A.l(this).y[1].a(t.gF(t))},
B(a,b){return this.a.B(0,b)},
t(a){return this.a.t(0)}}
A.c0.prototype={
k(){return this.a.k()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iP:1}
A.bh.prototype={}
A.cw.prototype={$iw:1}
A.bi.prototype={
a5(a,b,c){return new A.bi(this.a,this.$ti.i("@<1,2>").C(b).C(c).i("bi<1,2,3,4>"))},
A(a){return this.a.A(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
j(a,b,c){var t=this.$ti
t.y[2].a(b)
t.y[3].a(c)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
S(a,b){this.a.S(0,new A.dX(this,this.$ti.i("~(3,4)").a(b)))},
gD(){var t=this.$ti
return A.jv(this.a.gD(),t.c,t.y[2])},
gG(){var t=this.$ti
return A.jv(this.a.gG(),t.y[1],t.y[3])},
gp(a){var t=this.a
return t.gp(t)},
gv(a){var t=this.a
return t.gv(t)},
gu(){return this.a.gu().a6(0,new A.dW(this),this.$ti.i("A<3,4>"))}}
A.dX.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.dW.prototype={
$1(a){var t=this.a.$ti
t.i("A<1,2>").a(a)
return new A.A(t.y[2].a(a.a),t.y[3].a(a.b),t.i("A<3,4>"))},
$S(){return this.a.$ti.i("A<3,4>(A<1,2>)")}}
A.d7.prototype={
t(a){return"LateInitializationError: "+this.a}}
A.hW.prototype={}
A.w.prototype={}
A.v.prototype={
gm(a){var t=this
return new A.N(t,t.gp(t),A.l(t).i("N<v.E>"))},
gv(a){return this.gp(this)===0},
gF(a){if(this.gp(this)===0)throw A.h(A.ao())
return this.I(0,0)},
B(a,b){var t,s=this,r=s.gp(s)
for(t=0;t<r;++t){if(J.Z(s.I(0,t),b))return!0
if(r!==s.gp(s))throw A.h(A.O(s))}return!1},
an(a,b){var t,s,r,q=this,p=q.gp(q)
if(b.length!==0){if(p===0)return""
t=A.I(q.I(0,0))
if(p!==q.gp(q))throw A.h(A.O(q))
for(s=t,r=1;r<p;++r){s=s+b+A.I(q.I(0,r))
if(p!==q.gp(q))throw A.h(A.O(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.I(q.I(0,r))
if(p!==q.gp(q))throw A.h(A.O(q))}return s.charCodeAt(0)==0?s:s}},
a6(a,b,c){var t=A.l(this)
return new A.G(this,t.C(c).i("1(v.E)").a(b),t.i("@<v.E>").C(c).i("G<1,2>"))},
R(a,b){var t,s,r,q=this
A.l(q).i("v.E(v.E,v.E)").a(b)
t=q.gp(q)
if(t===0)throw A.h(A.ao())
s=q.I(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.I(0,r))
if(t!==q.gp(q))throw A.h(A.O(q))}return s},
b_(a){var t,s=this,r=A.cd(A.l(s).i("v.E"))
for(t=0;t<s.gp(s);++t)r.n(0,s.I(0,t))
return r}}
A.a_.prototype={
a7(a,b,c,d){var t,s=this.b
A.co(s,"start")
t=this.c
if(t!=null){A.co(t,"end")
if(s>t)throw A.h(A.bc(s,0,t,"start",null))}},
gbP(){var t=J.bD(this.a),s=this.c
if(s==null||s>t)return t
return s},
gc2(){var t=J.bD(this.a),s=this.b
if(s>t)return t
return s},
gp(a){var t,s=J.bD(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
I(a,b){var t=this,s=t.gc2()+b
if(b<0||s>=t.gbP())throw A.h(A.eH(b,t.gp(0),t,null,"index"))
return J.iR(t.a,s)},
cw(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.R(o),m=n.gp(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.jC(0,o):J.jB(0,o)}s=A.aw(t,n.I(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.j(s,r,n.I(o,p+r))
if(n.gp(o)<m)throw A.h(A.O(q))}return s},
aC(a){return this.cw(0,!0)}}
A.N.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.R(r),p=q.gp(r)
if(s.b!==p)throw A.h(A.O(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.I(r,t);++s.c
return!0},
$iP:1}
A.ai.prototype={
gm(a){return new A.cg(J.S(this.a),this.b,A.l(this).i("cg<1,2>"))},
gp(a){return J.bD(this.a)},
gv(a){return J.cO(this.a)},
gF(a){return this.b.$1(J.iS(this.a))}}
A.aY.prototype={$iw:1}
A.cg.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gl())
return!0}t.a=null
return!1},
gl(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iP:1}
A.G.prototype={
gp(a){return J.bD(this.a)},
I(a,b){return this.b.$1(J.iR(this.a,b))}}
A.C.prototype={
gm(a){return new A.a8(J.S(this.a),this.b,this.$ti.i("a8<1>"))}}
A.a8.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iP:1}
A.T.prototype={
sp(a,b){throw A.h(A.aT("Cannot change the length of a fixed-length list"))},
n(a,b){A.ay(a).i("T.E").a(b)
throw A.h(A.aT("Cannot add to a fixed-length list"))}}
A.W.prototype={
gp(a){return this.a.length},
I(a,b){var t=this.a
return J.iR(t,t.length-1-b)}}
A.X.prototype={$r:"+(1,2)",$s:1}
A.aD.prototype={$r:"+(1,2,3)",$s:2}
A.c2.prototype={}
A.c1.prototype={
a5(a,b,c){var t=A.l(this)
return A.jH(this,t.c,t.y[1],b,c)},
gv(a){return this.gp(this)===0},
t(a){return A.iY(this)},
j(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
A.kN()},
gu(){return new A.aV(this.cg(),A.l(this).i("aV<A<1,2>>"))},
cg(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gu(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gD(),p=p.gm(p),o=A.l(t),n=o.y[1],o=o.i("A<1,2>")
case 2:if(!p.k()){s=3
break}m=p.gl()
l=t.h(0,m)
s=4
return a.b=new A.A(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$ip:1}
A.aa.prototype={
gp(a){return this.b.length},
gbf(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
S(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbf()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gD(){return new A.bv(this.gbf(),this.$ti.i("bv<1>"))},
gG(){return new A.bv(this.b,this.$ti.i("bv<2>"))}}
A.bv.prototype={
gp(a){return this.a.length},
gv(a){return 0===this.a.length},
gm(a){var t=this.a
return new A.bw(t,t.length,this.$ti.i("bw<1>"))}}
A.bw.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iP:1}
A.c3.prototype={
n(a,b){A.l(this).c.a(b)
A.kO()}}
A.c4.prototype={
gp(a){return this.b},
gv(a){return this.b===0},
gm(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bw(t,t.length,s.$ti.i("bw<1>"))},
B(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.d0.prototype={
J(a,b){if(b==null)return!1
return b instanceof A.aM&&this.a.J(0,b.a)&&A.jj(this)===A.jj(b)},
gK(a){return A.cm(this.a,A.jj(this),B.h,B.h)},
t(a){var t=B.a.an([A.b6(this.$ti.c)],", ")
return this.a.t(0)+" with "+("<"+t+">")}}
A.aM.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.mn(A.iv(this.a),this.$ti)}}
A.cq.prototype={}
A.i2.prototype={
a2(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.cl.prototype={
t(a){return"Null check operator used on a null value"}}
A.d5.prototype={
t(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.du.prototype={
t(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.fL.prototype={
t(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ae.prototype={
t(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.kn(s==null?"unknown":s)+"'"},
$ib_:1,
gcG(){return this},
$C:"$1",
$R:1,
$D:null}
A.cR.prototype={$C:"$0",$R:0}
A.cS.prototype={$C:"$2",$R:2}
A.ds.prototype={}
A.dq.prototype={
t(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.kn(t)+"'"}}
A.bF.prototype={
J(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bF))return!1
return this.$_target===b.$_target&&this.a===b.a},
gK(a){return(A.kk(this.a)^A.dk(this.$_target))>>>0},
t(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dl(this.a)+"'")}}
A.dm.prototype={
t(a){return"RuntimeError: "+this.a}}
A.b0.prototype={
gp(a){return this.a},
gv(a){return this.a===0},
gD(){return new A.L(this,A.l(this).i("L<1>"))},
gG(){return new A.D(this,A.l(this).i("D<2>"))},
gu(){return new A.K(this,A.l(this).i("K<1,2>"))},
A(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.ck(a)},
ck(a){var t=this.d
if(t==null)return!1
return this.aV(t[this.aU(a)],a)>=0},
q(a,b){A.l(this).i("p<1,2>").a(b).S(0,new A.eK(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.cl(b)},
cl(a){var t,s,r=this.d
if(r==null)return null
t=r[this.aU(a)]
s=this.aV(t,a)
if(s<0)return null
return t[s].b},
j(a,b,c){var t,s,r=this,q=A.l(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.b7(t==null?r.b=r.aN():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.b7(s==null?r.c=r.aN():s,b,c)}else r.cm(b,c)},
cm(a,b){var t,s,r,q,p=this,o=A.l(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aN()
s=p.aU(a)
r=t[s]
if(r==null)t[s]=[p.aO(a,b)]
else{q=p.aV(r,a)
if(q>=0)r[q].b=b
else r.push(p.aO(a,b))}},
Z(a,b){var t,s,r=this,q=A.l(r)
q.c.a(a)
q.i("2()").a(b)
if(r.A(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
aQ(a){var t=this
if(t.a>0){t.b=t.c=t.d=t.e=t.f=null
t.a=0
t.bg()}},
S(a,b){var t,s,r=this
A.l(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.h(A.O(r))
t=t.c}},
b7(a,b,c){var t,s=A.l(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aO(b,c)
else t.b=c},
bg(){this.r=this.r+1&1073741823},
aO(a,b){var t=this,s=A.l(t),r=new A.fG(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.bg()
return r},
aU(a){return J.an(a)&1073741823},
aV(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.Z(a[s].a,b))return s
return-1},
t(a){return A.iY(this)},
aN(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ijE:1}
A.eK.prototype={
$2(a,b){var t=this.a,s=A.l(t)
t.j(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.l(this.a).i("~(1,2)")}}
A.fG.prototype={}
A.L.prototype={
gp(a){return this.a.a},
gv(a){return this.a.a===0},
gm(a){var t=this.a
return new A.aA(t,t.r,t.e,this.$ti.i("aA<1>"))},
B(a,b){return this.a.A(b)}}
A.aA.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.O(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iP:1}
A.D.prototype={
gp(a){return this.a.a},
gv(a){return this.a.a===0},
gm(a){var t=this.a
return new A.a4(t,t.r,t.e,this.$ti.i("a4<1>"))}}
A.a4.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.O(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iP:1}
A.K.prototype={
gp(a){return this.a.a},
gv(a){return this.a.a===0},
gm(a){var t=this.a
return new A.ag(t,t.r,t.e,this.$ti.i("ag<1,2>"))}}
A.ag.prototype={
gl(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.O(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.A(t.a,t.b,s.$ti.i("A<1,2>"))
s.c=t.c
return!0}},
$iP:1}
A.ix.prototype={
$1(a){return this.a(a)},
$S:25}
A.iy.prototype={
$2(a,b){return this.a(a,b)},
$S:50}
A.iz.prototype={
$1(a){return this.a(A.u(a))},
$S:26}
A.b4.prototype={
t(a){return this.bo(!1)},
bo(a){var t,s,r,q,p,o=this.bQ(),n=this.aL(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.c(n,r)
p=n[r]
m=a?m+A.jJ(p):m+A.I(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
bQ(){var t,s=this.$s
while($.ii.length<=s)B.a.n($.ii,null)
t=$.ii[s]
if(t==null){t=this.bL()
B.a.j($.ii,s,t)}return t},
bL(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.jA(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.j(k,r,s[t])}}return A.a5(k,l)}}
A.bQ.prototype={
aL(){return[this.a,this.b]},
J(a,b){if(b==null)return!1
return b instanceof A.bQ&&this.$s===b.$s&&J.Z(this.a,b.a)&&J.Z(this.b,b.b)},
gK(a){return A.cm(this.$s,this.a,this.b,B.h)}}
A.bR.prototype={
aL(){return[this.a,this.b,this.c]},
J(a,b){var t=this
if(b==null)return!1
return b instanceof A.bR&&t.$s===b.$s&&J.Z(t.a,b.a)&&J.Z(t.b,b.b)&&J.Z(t.c,b.c)},
gK(a){var t=this
return A.cm(t.$s,t.a,t.b,t.c)}}
A.bJ.prototype={
gL(a){return B.aq},
$iJ:1}
A.cj.prototype={}
A.d9.prototype={
gL(a){return B.ar},
$iJ:1}
A.bK.prototype={
gp(a){return a.length},
$iap:1}
A.ch.prototype={
h(a,b){A.B(b)
A.b5(b,a,a.length)
return a[b]},
j(a,b,c){A.Q(c)
a.$flags&2&&A.as(a)
A.b5(b,a,a.length)
a[b]=c},
$iw:1,
$ii:1,
$ik:1}
A.ci.prototype={
j(a,b,c){A.B(c)
a.$flags&2&&A.as(a)
A.b5(b,a,a.length)
a[b]=c},
$iw:1,
$ii:1,
$ik:1}
A.da.prototype={
gL(a){return B.as},
$iJ:1}
A.db.prototype={
gL(a){return B.at},
$iJ:1,
$iiU:1}
A.dc.prototype={
gL(a){return B.au},
h(a,b){A.B(b)
A.b5(b,a,a.length)
return a[b]},
$iJ:1}
A.dd.prototype={
gL(a){return B.av},
h(a,b){A.B(b)
A.b5(b,a,a.length)
return a[b]},
$iJ:1}
A.de.prototype={
gL(a){return B.aw},
h(a,b){A.B(b)
A.b5(b,a,a.length)
return a[b]},
$iJ:1}
A.df.prototype={
gL(a){return B.ay},
h(a,b){A.B(b)
A.b5(b,a,a.length)
return a[b]},
$iJ:1}
A.dg.prototype={
gL(a){return B.az},
h(a,b){A.B(b)
A.b5(b,a,a.length)
return a[b]},
$iJ:1}
A.ck.prototype={
gL(a){return B.aA},
gp(a){return a.length},
h(a,b){A.B(b)
A.b5(b,a,a.length)
return a[b]},
$iJ:1}
A.dh.prototype={
gL(a){return B.aB},
gp(a){return a.length},
h(a,b){A.B(b)
A.b5(b,a,a.length)
return a[b]},
$iJ:1,
$ij3:1}
A.cC.prototype={}
A.cD.prototype={}
A.cE.prototype={}
A.cF.prototype={}
A.aC.prototype={
i(a){return A.cK(v.typeUniverse,this,a)},
C(a){return A.k1(v.typeUniverse,this,a)}}
A.dx.prototype={}
A.il.prototype={
t(a){return A.aj(this.a,null)}}
A.dw.prototype={
t(a){return this.a}}
A.bT.prototype={}
A.by.prototype={
gl(){var t=this.b
return t==null?this.$ti.c.a(t):t},
bZ(a,b){var t,s,r
a=A.B(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
k(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.k()){p.b=t.gl()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.bZ(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.jX
return!1}if(0>=q.length)return A.c(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.jX
throw o
return!1}if(0>=q.length)return A.c(q,-1)
p.a=q.pop()
n=1
continue}throw A.h(A.cs("sync*"))}return!1},
cL(a){var t,s,r=this
if(a instanceof A.aV){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.n(s,r.a)
r.a=t
return 2}else{r.d=J.S(a)
return 2}},
$iP:1}
A.aV.prototype={
gm(a){return new A.by(this.a(),this.$ti.i("by<1>"))}}
A.cx.prototype={
gp(a){return this.a},
gv(a){return this.a===0},
gD(){return new A.bu(this,A.l(this).i("bu<1>"))},
gG(){var t=A.l(this)
return A.aB(new A.bu(this,t.i("bu<1>")),new A.ia(this),t.c,t.y[1])},
A(a){var t,s
if(typeof a=="string"&&a!=="__proto__"){t=this.b
return t==null?!1:t[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){s=this.c
return s==null?!1:s[a]!=null}else return this.bO(a)},
bO(a){var t=this.d
if(t==null)return!1
return this.a8(this.bd(t,a),a)>=0},
h(a,b){var t,s,r
if(typeof b=="string"&&b!=="__proto__"){t=this.b
s=t==null?null:A.jR(t,b)
return s}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
s=r==null?null:A.jR(r,b)
return s}else return this.bR(b)},
bR(a){var t,s,r=this.d
if(r==null)return null
t=this.bd(r,a)
s=this.a8(t,a)
return s<0?null:t[s+1]},
j(a,b,c){var t,s,r=this,q=A.l(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
r.b9(t==null?r.b=A.j6():t,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
r.b9(s==null?r.c=A.j6():s,b,c)}else r.c0(b,c)},
c0(a,b){var t,s,r,q,p=this,o=A.l(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=A.j6()
s=p.af(a)
r=t[s]
if(r==null){A.j7(t,s,[a,b]);++p.a
p.e=null}else{q=p.a8(r,a)
if(q>=0)r[q+1]=b
else{r.push(a,b);++p.a
p.e=null}}},
Z(a,b){var t,s,r=this,q=A.l(r)
q.c.a(a)
q.i("2()").a(b)
if(r.A(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
S(a,b){var t,s,r,q,p,o,n=this,m=A.l(n)
m.i("~(1,2)").a(b)
t=n.bb()
for(s=t.length,r=m.c,m=m.y[1],q=0;q<s;++q){p=t[q]
r.a(p)
o=n.h(0,p)
b.$2(p,o==null?m.a(o):o)
if(t!==n.e)throw A.h(A.O(n))}},
bb(){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.e
if(i!=null)return i
i=A.aw(j.a,null,!1,u.A)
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
b9(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.j7(a,b,c)},
af(a){return J.an(a)&1073741823},
bd(a,b){return a[this.af(b)]},
a8(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;s+=2)if(J.Z(a[s],b))return s
return-1},
$ikQ:1}
A.ia.prototype={
$1(a){var t=this.a,s=A.l(t)
t=t.h(0,s.c.a(a))
return t==null?s.y[1].a(t):t},
$S(){return A.l(this.a).i("2(1)")}}
A.bu.prototype={
gp(a){return this.a.a},
gv(a){return this.a.a===0},
gm(a){var t=this.a
return new A.cy(t,t.bb(),this.$ti.i("cy<1>"))},
B(a,b){return this.a.A(b)}}
A.cy.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.b,r=t.c,q=t.a
if(s!==q.e)throw A.h(A.O(q))
else if(r>=s.length){t.d=null
return!1}else{t.d=s[r]
t.c=r+1
return!0}},
$iP:1}
A.aU.prototype={
gm(a){var t=this,s=new A.a0(t,t.r,A.l(t).i("a0<1>"))
s.c=t.e
return s},
gp(a){return this.a},
gv(a){return this.a===0},
B(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.L.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.L.a(s[b])!=null}else return this.bN(b)},
bN(a){var t=this.d
if(t==null)return!1
return this.a8(t[this.af(a)],a)>=0},
gF(a){var t=this.e
if(t==null)throw A.h(A.cs("No elements"))
return A.l(this).c.a(t.a)},
n(a,b){var t,s,r=this
A.l(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.b8(t==null?r.b=A.j8():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.b8(s==null?r.c=A.j8():s,b)}else return r.av(b)},
av(a){var t,s,r,q=this
A.l(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.j8()
s=q.af(a)
r=t[s]
if(r==null)t[s]=[q.aH(a)]
else{if(q.a8(r,a)>=0)return!1
r.push(q.aH(a))}return!0},
cr(a,b){var t=this
if(typeof b=="string"&&b!=="__proto__")return t.bj(t.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return t.bj(t.c,b)
else return t.bW(b)},
bW(a){var t,s,r,q,p=this,o=p.d
if(o==null)return!1
t=p.af(a)
s=o[t]
r=p.a8(s,a)
if(r<0)return!1
q=s.splice(r,1)[0]
if(0===s.length)delete o[t]
p.bp(q)
return!0},
bc(a,b){var t,s,r,q,p,o=this,n=A.l(o)
n.i("q(1)").a(a)
t=o.e
for(n=n.c;t!=null;t=r){s=n.a(t.a)
r=t.b
q=o.r
p=a.$1(s)
if(q!==o.r)throw A.h(A.O(o))
if(!0===p)o.cr(0,s)}},
b8(a,b){A.l(this).c.a(b)
if(u.L.a(a[b])!=null)return!1
a[b]=this.aH(b)
return!0},
bj(a,b){var t
if(a==null)return!1
t=u.L.a(a[b])
if(t==null)return!1
this.bp(t)
delete a[b]
return!0},
ba(){this.r=this.r+1&1073741823},
aH(a){var t,s=this,r=new A.dA(A.l(s).c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.ba()
return r},
bp(a){var t=this,s=a.c,r=a.b
if(s==null)t.e=r
else s.b=r
if(r==null)t.f=s
else r.c=s;--t.a
t.ba()},
af(a){return J.an(a)&1073741823},
a8(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.Z(a[s].a,b))return s
return-1},
$ijG:1}
A.dA.prototype={}
A.a0.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.h(A.O(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iP:1}
A.fH.prototype={
$2(a,b){this.a.j(0,this.b.a(a),this.c.a(b))},
$S:44}
A.H.prototype={
gm(a){return new A.N(a,a.length,A.ay(a).i("N<H.E>"))},
I(a,b){if(!(b>=0&&b<a.length))return A.c(a,b)
return a[b]},
gv(a){return a.length===0},
gaY(a){return a.length!==0},
gF(a){var t=a.length
if(t===0)throw A.h(A.ao())
if(0>=t)return A.c(a,0)
return a[0]},
gT(a){var t,s=a.length
if(s===0)throw A.h(A.ao())
t=s-1
if(!(t>=0))return A.c(a,t)
return a[t]},
H(a,b){var t,s,r
A.ay(a).i("q(H.E)").a(b)
t=a.length
for(s=t,r=0;r<t;++r){if(!(r<s))return A.c(a,r)
if(b.$1(a[r]))return!0
s=a.length
if(t!==s)throw A.h(A.O(a))}return!1},
a6(a,b,c){var t=A.ay(a)
return new A.G(a,t.C(c).i("1(H.E)").a(b),t.i("@<H.E>").C(c).i("G<1,2>"))},
N(a,b,c,d){var t,s,r,q
d.a(b)
A.ay(a).C(d).i("1(1,H.E)").a(c)
t=a.length
for(s=t,r=b,q=0;q<t;++q){if(!(q<s))return A.c(a,q)
r=c.$2(r,a[q])
s=a.length
if(t!==s)throw A.h(A.O(a))}return r},
n(a,b){var t
A.ay(a).i("H.E").a(b)
t=a.length
this.sp(a,t+1)
if(!(t<a.length))return A.c(a,t)
a[t]=b},
M(a,b){var t=A.ay(a)
t.i("b(H.E,H.E)?").a(b)
A.dp(a,0,a.length-1,b,t.i("H.E"))},
t(a){return A.eI(a,"[","]")}}
A.F.prototype={
a5(a,b,c){var t=A.l(this)
return A.jH(this,t.i("F.K"),t.i("F.V"),b,c)},
S(a,b){var t,s,r,q=A.l(this)
q.i("~(F.K,F.V)").a(b)
for(t=this.gD(),t=t.gm(t),q=q.i("F.V");t.k();){s=t.gl()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gu(){return this.gD().a6(0,new A.fJ(this),A.l(this).i("A<F.K,F.V>"))},
ao(a,b,c,d){var t,s,r,q,p,o=A.l(this)
o.C(c).C(d).i("A<1,2>(F.K,F.V)").a(b)
t=A.j(c,d)
for(s=this.gD(),s=s.gm(s),o=o.i("F.V");s.k();){r=s.gl()
q=this.h(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.j(0,p.a,p.b)}return t},
A(a){return this.gD().B(0,a)},
gp(a){var t=this.gD()
return t.gp(t)},
gv(a){var t=this.gD()
return t.gv(t)},
gG(){return new A.cA(this,A.l(this).i("cA<F.K,F.V>"))},
t(a){return A.iY(this)},
$ip:1}
A.fJ.prototype={
$1(a){var t=this.a,s=A.l(t)
s.i("F.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("F.V").a(t)
return new A.A(a,t,s.i("A<F.K,F.V>"))},
$S(){return A.l(this.a).i("A<F.K,F.V>(F.K)")}}
A.fK.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.I(a)
s.a=(s.a+=t)+": "
t=A.I(b)
s.a+=t},
$S:24}
A.cA.prototype={
gp(a){var t=this.a
return t.gp(t)},
gv(a){var t=this.a
return t.gv(t)},
gF(a){var t=this.a,s=t.gD()
s=t.h(0,s.gF(s))
return s==null?this.$ti.y[1].a(s):s},
gm(a){var t=this.a,s=t.gD()
return new A.cB(s.gm(s),t,this.$ti.i("cB<1,2>"))}}
A.cB.prototype={
k(){var t=this,s=t.a
if(s.k()){t.c=t.b.h(0,s.gl())
return!0}t.c=null
return!1},
gl(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iP:1}
A.cL.prototype={
j(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
throw A.h(A.aT("Cannot modify unmodifiable map"))}}
A.bn.prototype={
a5(a,b,c){return this.a.a5(0,b,c)},
h(a,b){return this.a.h(0,b)},
j(a,b,c){var t=A.l(this)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
A(a){return this.a.A(a)},
S(a,b){this.a.S(0,A.l(this).i("~(1,2)").a(b))},
gv(a){var t=this.a
return t.gv(t)},
gp(a){var t=this.a
return t.gp(t)},
gD(){return this.a.gD()},
t(a){return this.a.t(0)},
gG(){return this.a.gG()},
gu(){return this.a.gu()},
$ip:1}
A.bs.prototype={
a5(a,b,c){return new A.bs(this.a.a5(0,b,c),b.i("@<0>").C(c).i("bs<1,2>"))}}
A.cf.prototype={
gm(a){var t=this
return new A.cz(t,t.c,t.d,t.b,t.$ti.i("cz<1>"))},
gv(a){return this.b===this.c},
gp(a){return(this.c-this.b&this.a.length-1)>>>0},
gF(a){var t,s=this,r=s.b
if(r===s.c)throw A.h(A.ao())
t=s.a
if(!(r<t.length))return A.c(t,r)
r=t[r]
return r==null?s.$ti.c.a(r):r},
I(a,b){var t,s,r=this,q=r.gp(0)
if(0>b||b>=q)A.ak(A.eH(b,q,r,null,"index"))
q=r.a
t=q.length
s=(r.b+b&t-1)>>>0
if(!(s>=0&&s<t))return A.c(q,s)
s=q[s]
return s==null?r.$ti.c.a(s):s},
q(a,b){var t,s
this.$ti.i("i<1>").a(b)
for(t=J.S(b.a),s=new A.a8(t,b.b,b.$ti.i("a8<1>"));s.k();)this.av(t.gl())},
t(a){return A.eI(this,"{","}")},
av(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.a.j(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.aw(s*2,null,!1,o.i("1?"))
o=p.a
t=p.b
q=o.length-t
B.a.b4(r,0,q,o,t)
B.a.b4(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.cz.prototype={
gl(){var t=this.e
return t==null?this.$ti.c.a(t):t},
k(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.ak(A.O(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.c(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iP:1}
A.b2.prototype={
gv(a){return this.gp(this)===0},
q(a,b){var t
for(t=J.S(A.l(this).i("i<1>").a(b));t.k();)this.n(0,t.gl())},
ca(a){var t,s,r
for(t=a.a,t=A.dB(t,t.r,A.l(t).c),s=t.$ti.c;t.k();){r=t.d
if(!this.B(0,r==null?s.a(r):r))return!1}return!0},
t(a){return A.eI(this,"{","}")},
N(a,b,c,d){var t,s
d.a(b)
A.l(this).C(d).i("1(1,2)").a(c)
for(t=this.gm(this),s=b;t.k();)s=c.$2(s,t.gl())
return s},
P(a,b){var t
A.l(this).i("q(1)").a(b)
for(t=this.gm(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
H(a,b){var t
A.l(this).i("q(1)").a(b)
for(t=this.gm(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gF(a){var t=this.gm(this)
if(!t.k())throw A.h(A.ao())
return t.gl()},
$iw:1,
$ii:1,
$ibq:1}
A.cG.prototype={}
A.dC.prototype={
n(a,b){this.$ti.c.a(b)
return A.lx()}}
A.aS.prototype={
B(a,b){return this.a.B(0,b)},
gp(a){return this.a.a},
gm(a){var t=this.a
return A.dB(t,t.r,A.l(t).c)}}
A.bU.prototype={}
A.cM.prototype={}
A.dy.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.bU(b):t}},
gp(a){return this.b==null?this.c.a:this.ag().length},
gv(a){return this.gp(0)===0},
gD(){if(this.b==null){var t=this.c
return new A.L(t,A.l(t).i("L<1>"))}return new A.dz(this)},
gG(){var t,s=this
if(s.b==null){t=s.c
return new A.D(t,A.l(t).i("D<2>"))}return A.aB(s.ag(),new A.ic(s),u.N,u.A)},
j(a,b,c){var t,s,r=this
A.u(b)
if(r.b==null)r.c.j(0,b,c)
else if(r.A(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.c3().j(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
S(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.S(0,b)
t=p.ag()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.iq(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.h(A.O(p))}},
ag(){var t=u.bM.a(this.c)
if(t==null)t=this.c=A.f(Object.keys(this.a),u.s)
return t},
c3(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.j(u.N,u.A)
s=o.ag()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.j(0,p,o.h(0,p))}if(q===0)B.a.n(s,"")
else B.a.aQ(s)
o.a=o.b=null
return o.c=t},
bU(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.iq(this.a[a])
return this.b[a]=t}}
A.ic.prototype={
$1(a){return this.a.h(0,A.u(a))},
$S:26}
A.dz.prototype={
gp(a){return this.a.gp(0)},
I(a,b){var t=this.a
if(t.b==null)t=t.gD().I(0,b)
else{t=t.ag()
if(!(b>=0&&b<t.length))return A.c(t,b)
t=t[b]}return t},
gm(a){var t=this.a
if(t.b==null){t=t.gD()
t=t.gm(t)}else{t=t.ag()
t=new J.bg(t,t.length,A.t(t).i("bg<1>"))}return t},
B(a,b){return this.a.A(b)}}
A.cT.prototype={}
A.cV.prototype={}
A.cb.prototype={
t(a){var t=A.cX(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.d6.prototype={
t(a){return"Cyclic error in JSON stringify"}}
A.eL.prototype={
cb(a,b){var t=A.lZ(a,this.gcc().a)
return t},
bv(a,b){var t=A.lf(a,this.gcf().b,null)
return t},
gcf(){return B.aa},
gcc(){return B.a9}}
A.eN.prototype={}
A.eM.prototype={}
A.ie.prototype={
bD(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.k.au(a,s,r)
s=r+1
p=A.a7(92)
t.a+=p
p=A.a7(117)
t.a+=p
p=A.a7(100)
t.a+=p
p=q>>>8&15
p=A.a7(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.a7(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.a7(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.k.au(a,s,r)
s=r+1
p=A.a7(92)
t.a+=p
switch(q){case 8:p=A.a7(98)
t.a+=p
break
case 9:p=A.a7(116)
t.a+=p
break
case 10:p=A.a7(110)
t.a+=p
break
case 12:p=A.a7(102)
t.a+=p
break
case 13:p=A.a7(114)
t.a+=p
break
default:p=A.a7(117)
t.a+=p
p=A.a7(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.a7(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.a7(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.k.au(a,s,r)
s=r+1
p=A.a7(92)
t.a+=p
p=A.a7(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.k.au(a,s,n)},
aG(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.h(new A.d6(a,null))}B.a.n(t,a)},
aD(a){var t,s,r,q,p=this
if(p.bC(a))return
p.aG(a)
try{t=p.b.$1(a)
if(!p.bC(t)){r=A.jD(a,null,p.gbi())
throw A.h(r)}r=p.a
if(0>=r.length)return A.c(r,-1)
r.pop()}catch(q){s=A.jn(q)
r=A.jD(a,s,p.gbi())
throw A.h(r)}},
bC(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.d.t(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.bD(a)
t.a+='"'
return!0}else if(u._.b(a)){r.aG(a)
r.cE(a)
t=r.a
if(0>=t.length)return A.c(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aG(a)
s=r.cF(a)
t=r.a
if(0>=t.length)return A.c(t,-1)
t.pop()
return s}else return!1},
cE(a){var t,s=this.c
s.a+="["
if(J.kA(a)){if(0>=a.length)return A.c(a,0)
this.aD(a[0])
for(t=1;t<a.length;++t){s.a+=","
this.aD(a[t])}}s.a+="]"},
cF(a){var t,s,r,q,p,o,n=this,m={}
if(a.gv(a)){n.c.a+="{}"
return!0}t=a.gp(a)*2
s=A.aw(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.S(0,new A.ig(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bD(A.u(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.c(s,o)
n.aD(s[o])}q.a+="}"
return!0}}
A.ig.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.j(t,s.a++,a)
B.a.j(t,s.a++,b)},
$S:24}
A.id.prototype={
gbi(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.dv.prototype={
t(a){return this.ah()},
$ibH:1}
A.U.prototype={}
A.cP.prototype={
t(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.cX(t)
return"Assertion failed"}}
A.ct.prototype={}
A.aW.prototype={
gaJ(){return"Invalid argument"+(!this.a?"(s)":"")},
gaI(){return""},
t(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.I(q),o=t.gaJ()+r+p
if(!t.a)return o
return o+t.gaI()+": "+A.cX(t.gaW())},
gaW(){return this.b}}
A.cn.prototype={
gaW(){return A.ip(this.b)},
gaJ(){return"RangeError"},
gaI(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.I(r):""
else if(r==null)t=": Not greater than or equal to "+A.I(s)
else if(r>s)t=": Not in inclusive range "+A.I(s)+".."+A.I(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.I(s)
return t}}
A.d_.prototype={
gaW(){return A.B(this.b)},
gaJ(){return"RangeError"},
gaI(){if(A.B(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gp(a){return this.f}}
A.cu.prototype={
t(a){return"Unsupported operation: "+this.a}}
A.dt.prototype={
t(a){return"UnimplementedError: "+this.a}}
A.br.prototype={
t(a){return"Bad state: "+this.a}}
A.cU.prototype={
t(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cX(t)+"."}}
A.cr.prototype={
t(a){return"Stack Overflow"},
$iU:1}
A.i9.prototype={
t(a){return"Exception: "+this.a}}
A.aZ.prototype={
t(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.i.prototype={
a6(a,b,c){var t=A.l(this)
return A.aB(this,t.C(c).i("1(i.E)").a(b),t.i("i.E"),c)},
cD(a,b){var t=A.l(this)
return new A.C(this,t.i("q(i.E)").a(b),t.i("C<i.E>"))},
B(a,b){var t
for(t=this.gm(this);t.k();)if(J.Z(t.gl(),b))return!0
return!1},
R(a,b){var t,s
A.l(this).i("i.E(i.E,i.E)").a(b)
t=this.gm(this)
if(!t.k())throw A.h(A.ao())
s=t.gl()
while(t.k())s=b.$2(s,t.gl())
return s},
N(a,b,c,d){var t,s
d.a(b)
A.l(this).C(d).i("1(1,i.E)").a(c)
for(t=this.gm(this),s=b;t.k();)s=c.$2(s,t.gl())
return s},
P(a,b){var t
A.l(this).i("q(i.E)").a(b)
for(t=this.gm(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
an(a,b){var t,s,r=this.gm(this)
if(!r.k())return""
t=J.b7(r.gl())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.b7(r.gl())
while(r.k())}else{s=t
do s=s+b+J.b7(r.gl())
while(r.k())}return s.charCodeAt(0)==0?s:s},
H(a,b){var t
A.l(this).i("q(i.E)").a(b)
for(t=this.gm(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gp(a){var t,s=this.gm(this)
for(t=0;s.k();)++t
return t},
gv(a){return!this.gm(this).k()},
gF(a){var t=this.gm(this)
if(!t.k())throw A.h(A.ao())
return t.gl()},
I(a,b){var t,s
A.co(b,"index")
t=this.gm(this)
for(s=b;t.k();){if(s===0)return t.gl();--s}throw A.h(A.eH(b,b-s,this,null,"index"))},
t(a){return A.kW(this,"(",")")}}
A.A.prototype={
t(a){return"MapEntry("+A.I(this.a)+": "+A.I(this.b)+")"}}
A.bo.prototype={
gK(a){return A.o.prototype.gK.call(this,0)},
t(a){return"null"}}
A.o.prototype={$io:1,
J(a,b){return this===b},
gK(a){return A.dk(this)},
t(a){return"Instance of '"+A.dl(this)+"'"},
gL(a){return A.mh(this)},
toString(){return this.t(this)}}
A.bN.prototype={
gp(a){return this.a.length},
t(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ila:1}
A.a.prototype={
gaT(){var t=this.a,s=this.b
return t*t+s*s},
ad(a,b){return new A.a(this.a+b.a,this.b+b.b)},
Y(a,b){return new A.a(this.a-b.a,this.b-b.b)},
b2(a,b){return new A.a(this.a/b,this.b/b)},
J(a,b){if(b==null)return!1
return b instanceof A.a&&this.a===b.a&&this.b===b.b},
gK(a){return A.cm(this.a,this.b,B.h,B.h)}}
A.ab.prototype={
J(a,b){if(b==null)return!1
return b instanceof A.ab&&this.a===b.a&&this.b===b.b},
gK(a){return A.cm(this.a,this.b,B.h,B.h)}}
A.m.prototype={
gcA(){return new A.a((this.a+this.c)/2,this.b)},
gc5(){return new A.a((this.a+this.c)/2,this.d)},
gc7(){return new A.a(this.a,(this.b+this.d)/2)},
gbr(){return new A.a(this.c,(this.b+this.d)/2)},
gO(){var t=this
return new A.a((t.a+t.c)/2,(t.b+t.d)/2)},
gv(a){var t=this
return t.c-t.a<=0||t.d-t.b<=0},
gbx(a){var t=this
return isFinite(t.a)&&isFinite(t.b)&&isFinite(t.c)&&isFinite(t.d)},
aE(a){var t=this,s=a.a,r=a.b
return new A.m(t.a+s,t.b+r,t.c+s,t.d+r)},
am(a){var t=this
return new A.m(t.a-a,t.b-a,t.c+a,t.d+a)},
aj(a){var t=this
return new A.m(Math.min(t.a,a.a),Math.min(t.b,a.b),Math.max(t.c,a.c),Math.max(t.d,a.d))},
ab(a){var t=this
u.z.a(a)
return t.a<a.c&&t.c>a.a&&t.b<a.d&&t.d>a.b},
J(a,b){var t=this
if(b==null)return!1
return b instanceof A.m&&t.a===b.a&&t.b===b.b&&t.c===b.c&&t.d===b.d},
gK(a){var t=this
return A.cm(t.a,t.b,t.c,t.d)}}
A.E.prototype={}
A.a1.prototype={}
A.e5.prototype={
b0(){var t,s,r,q,p,o,n,m,l,k,j,i=A.j(u.N,u.S)
for(t=this.a,s=t.length,r=this.d,q=0;q<s;++q){p=t[q]
i.j(0,p,r.h(0,p).length)}r=A.t(t)
o=r.i("q(1)").a(new A.eg(i))
n=new A.cf(A.aw(A.l1(null),null,!1,u.dk),u.ha)
n.q(0,new A.C(t,o,r.i("C<1>")))
m=A.f([],u.s)
for(t=this.e;!n.gv(0);){r=n.b
if(r===n.c)A.ak(A.ao());++n.d
o=n.a
if(!(r<o.length))return A.c(o,r)
l=o[r]
if(l==null)l=A.u(l)
B.a.j(o,r,null)
n.b=(n.b+1&n.a.length-1)>>>0
B.a.n(m,l)
for(r=t.h(0,l),o=r.length,q=0;q<r.length;r.length===o||(0,A.n)(r),++q){k=r[q].c
j=i.h(0,k)
j.toString
i.j(0,k,j-1)
if(i.h(0,k)===0)n.av(k)}}if(m.length!==s)throw A.h(A.z("Ancestry contains a cycle involving "+i.gD().cD(0,new A.eh(i)).an(0,", ")+"."))
return m},
aZ(){var t,s,r,q,p,o,n,m,l,k,j,i=u.N,h=u.S,g=A.j(i,h)
for(t=this.b0(),s=t.length,r=this.d,q=0;q<t.length;t.length===s||(0,A.n)(t),++q){p=t[q]
for(o=r.h(0,p),n=o.length,m=1,l=0;l<o.length;o.length===n||(0,A.n)(o),++l){k=g.h(0,o[l].b)
k.toString
j=k+1
if(j>m)m=j}g.j(0,p,m)}return A.a9(g,i,h)},
ar(a){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=A.j(j,u.R)
for(t=this.c,s=t.length,r=0;r<s;++r){q=t[r]
i.j(0,q.a,q)}if(!i.A(a))throw A.h(A.z("Unknown group "+a))
p=A.bb(j)
o=A.f([a],u.s)
for(s=A.t(t),n=s.i("q(1)"),m=s.i("C<1>"),l=s.i("d(1)"),s=s.i("ai<1,d>"),k=0;k<o.length;++k){p.q(0,i.h(0,o[k]).e)
B.a.q(o,new A.ai(new A.C(t,n.a(new A.eb(o,k)),m),l.a(new A.ec()),s))}return A.hX(p,j)},
bE(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.C.a(a)
t=this.c
s=A.t(t)
r=s.i("C<1>")
q=A.r(new A.C(t,s.i("q(1)").a(new A.ed(this,a)),r),r.i("i.E"))
t=A.t(q)
p=new A.G(q,t.i("d(1)").a(new A.ee()),t.i("G<1,d>")).b_(0)
t=A.f([],u.l)
for(s=q.length,r=a.ga1(a),o=u.N,n=u.h,m=0;m<q.length;q.length===s||(0,A.n)(q),++m){l=q[m]
k=l.c
k=p.B(0,k)?k:null
j=l.e
i=j.$ti
i.i("q(1)").a(r)
h=A.cd(o)
h.q(0,new A.C(j,r,i.i("C<1>")))
t.push(new A.a1(l.a,l.b,k,!1,new A.aS(h,n)))}return t},
cj(a){var t,s,r,q,p,o
u.C.a(a)
t=this.a
s=A.t(t)
r=s.i("q(1)").a(a.ga1(a))
q=this.bE(a)
p=this.b
o=A.t(p)
return A.c5(new A.C(p,o.i("q(1)").a(new A.ef(a,B.i)),o.i("C<1>")),q,new A.C(t,r,s.i("C<1>")))}}
A.e6.prototype={
$1(a){return A.u(a).length===0},
$S:0}
A.e7.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:2}
A.e8.prototype={
$1(a){return u.R.a(a).c===this.a.a},
$S:7}
A.e9.prototype={
$2(a,b){return new A.A(A.u(a),A.a5(u.j.a(b),u.p),u.bz)},
$S:30}
A.ea.prototype={
$2(a,b){return new A.A(A.u(a),A.a5(u.j.a(b),u.p),u.bz)},
$S:30}
A.eg.prototype={
$1(a){return this.a.h(0,A.u(a))===0},
$S:0}
A.eh.prototype={
$1(a){var t=this.a.h(0,A.u(a))
t.toString
return t>0},
$S:0}
A.eb.prototype={
$1(a){var t,s
u.R.a(a)
t=this.a
s=this.b
if(!(s<t.length))return A.c(t,s)
return a.c===t[s]},
$S:7}
A.ec.prototype={
$1(a){return u.R.a(a).a},
$S:32}
A.ed.prototype={
$1(a){var t=this.b
return this.a.ar(u.R.a(a).a).H(0,t.ga1(t))},
$S:7}
A.ee.prototype={
$1(a){return u.R.a(a).a},
$S:32}
A.ef.prototype={
$1(a){var t,s
u.p.a(a)
t=a.b
s=this.a.a
return s.B(0,t)&&s.B(0,a.c)&&!this.b.B(0,t)},
$S:8}
A.aK.prototype={
ah(){return"GraphOrientation."+this.b}}
A.ba.prototype={
ah(){return"LevelAlignment."+this.b}}
A.fE.prototype={
bI(a,b,c,d,e,f){var t,s,r,q,p,o=this.e,n=!0
if(isFinite(o))if(!(o<0)){o=this.f
o=!isFinite(o)||o<0}else o=n
else o=n
if(o)throw A.h(A.z("Layout spacing must be finite and nonnegative."))
for(o=this.a.a,n=o.length,t=0;t<n;++t){s=o[t]
r=e.h(0,s)
q=!0
if(r!=null){p=r.a
if(isFinite(p)){q=r.b
q=!isFinite(q)||p<0||q<0}}if(q)throw A.h(A.z("Missing or invalid size for "+s+"."))}},
bu(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).a:t.h(0,a).b},
bz(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).b:t.h(0,a).a}}
A.bm.prototype={}
A.fF.prototype={
$2(a,b){var t=u.z
return t.a(a).aj(t.a(b))},
$S:15}
A.a2.prototype={
gak(){return!1},
aa(a){var t,s,r,q,p,o,n,m,l=a.c,k=l===B.e
if(!(k||l===B.H)||this.gak())return this.W(a)
t=a.b
l=l===B.c||k?B.c:B.G
s=this.W(A.cc(a.a,a.d,l,a.f,t,a.e))
r=new A.ei(a,s)
l=u.N
k=A.j(l,u.H)
for(q=s.b.gu(),q=q.gm(q);q.k();){p=q.gl()
o=p.a
p=p.b
n=t.h(0,o)
m=p.a
p=p.b
n=r.$1(new A.m(m,p,m+n.a,p+n.b))
k.j(0,o,new A.a(n.a,n.b))}l=A.j(l,u.z)
for(q=s.d.gu(),q=q.gm(q);q.k();){p=q.gl()
l.j(0,p.a,r.$1(p.b))}return A.av(s.f,s.e,null,l,k,t)}}
A.ei.prototype={
$1(a){var t,s,r,q,p,o,n,m=this.a.c
m=m===B.c||m===B.e
t=a.a
s=a.d
r=a.c
q=a.b
p=this.b.c
o=r-t
n=s-q
if(m){m=p.b+p.d-s
n=new A.m(t,m,t+o,m+n)
m=n}else{m=p.a+p.c-r
n=new A.m(m,q,m+o,q+n)
m=n}return m},
$S:4}
A.aG.prototype={
W(a){var t,s,r,q,p=a.a.a,o=a.b,n=o.gG().N(0,0,new A.dY(),u.V),m=p.length,l=m<2?0:(n+a.e)/(2*Math.sin(3.141592653589793/m)),k=A.j(u.N,u.H)
for(t=l+n/2,s=0;s<m;++s){r=6.283185307179586*s/m-1.5707963267948966
q=o.h(0,p[s])
q.toString
k.j(0,p[s],new A.a(t+l*Math.cos(r)-q.a/2,t+l*Math.sin(r)-q.b/2))}return A.av(B.l,B.i,null,B.j,k,o)}}
A.dY.prototype={
$2(a,b){var t,s
A.Q(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:16}
A.bG.prototype={
ah(){return"ConstraintAxis."+this.b}}
A.au.prototype={}
A.fd.prototype={}
A.aH.prototype={
gak(){return!0},
W(d0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=null,c3="Cyclic ordering constraints",c4=this.a.aa(d0),c5=c4.b,c6=u.N,c7=A.d8(c5,c6,u.H),c8=A.l(c7).i("L<1>"),c9=A.ce(new A.L(c7,c8),c8.i("i.E"))
c8=this.b
t=c8.a
s=A.r(t.gD(),c6)
r=c8.b
q=A.r(r,u.w)
p=c8.c
B.a.q(q,p)
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.n)(q),++n)B.a.q(s,q[n].b)
if(B.a.P(s,c9.ga1(c9))){s=c8.d
s=!isFinite(s)||s<0||t.gG().H(0,new A.dZ())}else s=!0
if(s)throw A.h(A.z("Invalid layout constraints"))
for(s=A.l(c9),q=s.i("a0<1>"),s=s.c,o=u.V,m=A.t(p),l=m.i("q(1)"),m=m.i("a8<1>"),c8=c8.d,k=u.cb,j=A.t(r),i=j.i("q(1)"),j=j.i("a8<1>"),n=0;n<2;++n){h=B.x[n]
g=A.j(c6,c6)
for(f=new A.a0(c9,c9.r,q),f.c=c9.e;f.k();){e=f.d
if(e==null)e=s.a(e)
g.j(0,e,e)}d=new A.e4(g)
for(f=i.a(new A.e_(h)),e=B.a.gm(r),f=new A.a8(e,f,j);f.k();){c=e.gl().b
if(c.length===0)continue
for(b=A.t(c),a=b.i("a_<1>"),a0=new A.a_(c,1,c2,a),a0.a7(c,1,c2,b.c),a0=new A.N(a0,a0.gp(0),a.i("N<v.E>")),a=a.i("v.E");a0.k();){b=a0.d
g.j(0,d.$1(b==null?a.a(b):b),d.$1(B.a.gF(c)))}}a1=new A.e2(h)
a2=new A.e3(h,d0)
a3=A.j(c6,o)
a4=A.j(c6,o)
for(g=new A.a0(c9,c9.r,q),g.c=c9.e;g.k();){f=g.d
if(f==null)f=s.a(f)
a5=d.$1(f)
a4.Z(a5,new A.e0(a1,c7,f))
a6=t.h(0,f)
if(a6 instanceof A.a){a7=a1.$1(a6)
if(a3.A(a5)){f=a3.h(0,a5)
f.toString
f=Math.abs(f-a7)>1e-7}else f=!1
if(f)throw A.h(A.z("Conflicting pinned alignment"))
a3.j(0,a5,a7)
a4.j(0,a5,a7)}}a8=A.f([],k)
for(g=l.a(new A.e1(h)),f=B.a.gm(p),g=new A.a8(f,g,m);g.k();)for(e=f.gl().b,c=e.length,a9=1;a9<c;++a9){b=a9-1
a=d.$1(e[b])
a0=d.$1(e[a9])
b=a2.$1(e[b])
if(typeof b!=="number")return b.ad()
B.a.n(a8,new A.aD(a,a0,b+c8))}g=A.j(c6,o)
for(f=a4.$ti.i("aA<1>"),e=new A.aA(a4,a4.r,a4.e,f);e.k();){c=e.d
b=a3.h(0,c)
g.j(0,c,b==null?1/0:b)}for(b0=0;b0<=a4.a;++b0){for(e=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===e||(0,A.n)(a8),++b2){c=a8[b2]
b3=c.a
b=g.h(0,c.b)
b.toString
b4=b-c.c
c=g.h(0,b3)
c.toString
if(b4<c-1e-7){g.j(0,b3,b4)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.h(A.z(c3))}for(f=new A.aA(a4,a4.r,a4.e,f);f.k();){e=f.d
c=g.h(0,e)
c.toString
if(!(c<0))if(a3.A(e)){c=a3.h(0,e)
c.toString
b=g.h(0,e)
b.toString
b=c>b+1e-7
c=b}else c=!1
else c=!0
if(c)throw A.h(A.z("Conflicting pinned ordering"))
c=a4.h(0,e)
c.toString
b=g.h(0,e)
b.toString
a4.j(0,e,B.d.c8(c,0,b))}for(b0=0;b0<=a4.a;++b0){for(f=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===f||(0,A.n)(a8),++b2){e=a8[b2]
b5=e.b
c=a4.h(0,e.a)
c.toString
b6=c+e.c
e=a4.h(0,b5)
e.toString
if(e<b6-1e-7){e=g.h(0,b5)
e.toString
if(b6>e+1e-7)throw A.h(A.z("Conflicting ordering constraints"))
a4.j(0,b5,b6)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.h(A.z(c3))}for(g=new A.a0(c9,c9.r,q),g.c=c9.e,f=h===B.o;g.k();){e=g.d
if(e==null)e=s.a(e)
c=c7.h(0,e)
c.toString
b=a4.h(0,d.$1(e))
b.toString
c7.j(0,e,f?new A.a(b,c.b):new A.a(c.a,b))}}b7=A.j(c6,u.z)
for(c6=c4.d.gu(),c6=c6.gm(c6),c8=d0.a,t=d0.b;c6.k();){s=c6.gl()
for(r=s.a,q=c8.ar(r).a,p=A.l(q),o=new A.a0(q,q.r,p.i("a0<1>")),o.c=q.e,p=p.c,b8=c2,b9=b8;o.k();){q=o.d
if(q==null)q=p.a(q)
m=c5.h(0,q)
m.toString
l=t.h(0,q)
k=m.a
m=m.b
c0=new A.m(k,m,k+l.a,m+l.b)
l=c7.h(0,q)
l.toString
q=t.h(0,q)
m=l.a
l=l.b
c1=new A.m(m,l,m+q.a,l+q.b)
b9=b9==null?c2:b9.aj(c0)
if(b9==null)b9=c0
b8=b8==null?c2:b8.aj(c1)
if(b8==null)b8=c1}if(b9!=null&&b8!=null){q=b8.a
p=b9.a
s=s.b
b7.j(0,r,new A.m(q-(p-s.a),b8.b-(b9.b-s.b),b8.c+(s.c-b9.c),b8.d+(s.d-b9.d)))}}return A.av(c4.f,c4.e,c2,b7,c7,t)}}
A.dZ.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
if(isFinite(t)){s=a.b
t=!isFinite(s)||t<0||s<0}else t=!0
return t},
$S:2}
A.e4.prototype={
$1(a){var t,s
for(t=this.a;t.h(0,a)!==a;a=s){s=t.h(0,a)
s.toString}return a},
$S:27}
A.e_.prototype={
$1(a){return u.w.a(a).a===this.a},
$S:28}
A.e2.prototype={
$1(a){return this.a===B.o?a.a:a.b},
$S:5}
A.e3.prototype={
$1(a){var t=this.b.b
return this.a===B.o?t.h(0,a).a:t.h(0,a).b},
$S:6}
A.e0.prototype={
$0(){var t=this.b.h(0,this.c)
t.toString
return this.a.$1(t)},
$S:17}
A.e1.prototype={
$1(a){return u.w.a(a).a===this.a},
$S:28}
A.aI.prototype={
W(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c0.c,c2=!0
if(isFinite(c1))if(!(c1<0))if(!(c1>2)){t=c0.a
if(t>=0)if(t<=1e4){c2=c0.b
c2=!isFinite(c2)||c2<=0}}if(c2)throw A.h(A.z("Invalid force-layout settings"))
c2=c3.a
t=c2.a
s=A.f(t.slice(0),A.t(t))
B.a.U(s)
r=s.length
t=u.N
q=u.H
p=A.j(t,q)
for(o=c0.b,n=0;n<r;n=l){m=n*3.141592653589793*(3-Math.sqrt(5))
l=n+1
k=o*Math.sqrt(l)
if(!(n<s.length))return A.c(s,n)
p.j(0,s[n],new A.a(k*Math.cos(m),k*Math.sin(m)))}c2=c2.b
j=A.f(c2.slice(0),A.t(c2))
B.a.M(j,new A.ej())
for(c2=c0.a,i=o*0.15,h=o*o,g=p.$ti.i("K<1,2>"),f=g.i("i.E"),e=0;e<c2;++e){d=A.j(t,q)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.n)(s),++b){a=s[b]
a0=p.h(0,a)
d.j(0,a,new A.a(-a0.a*0.015,-a0.b*0.015))}if(p.a===0)c=null
else{c=A.r(new A.K(p,g),f)
c=A.jP(c,0)}a1=new A.eo(c)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.n)(s),++b){a=s[b]
a0=d.h(0,a)
a0.toString
a2=p.h(0,a)
a2.toString
a2=a1.cs(a,a2,h,c1)
d.j(0,a,new A.a(a0.a+a2.a,a0.b+a2.b))}for(c=j.length,b=0;b<j.length;j.length===c||(0,A.n)(j),++b){a3=j[b]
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
d.j(0,a0,new A.a(a5.a+a6,a5.b+a4))
a5=d.h(0,a2)
d.j(0,a2,new A.a(a5.a-a6,a5.b-a4))}a7=i*(1-e/c2)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.n)(s),++b){a=s[b]
a8=d.h(0,a)
a0=a8.a
a2=a8.b
a4=a0*a0+a2*a2
if(Math.sqrt(a4)>0){a5=p.h(0,a)
a5.toString
a6=Math.sqrt(a4)
a4=Math.min(Math.sqrt(a4),a7)
p.j(0,a,new A.a(a5.a+a0/a6*a4,a5.b+a2/a6*a4))}}}a9=A.j(t,q)
c1=u.T
b0=new A.hf(o,A.j(u.dL,u.q),A.f([],c1),A.f([],c1))
for(c1=s.length,c2=c3.e,i=c2/2,h=c3.b,b1=0,b2=0,b=0;b<s.length;s.length===c1||(0,A.n)(s),++b){a=s[b]
g=h.h(0,a)
g.toString
f=p.h(0,a)
d=g.a
c=g.b
a0=f.a-d/2
f=f.b-c/2
b3=new A.a(a0,f)
b4=new A.en(b0,g,c3)
if(!b4.$1(b3)){++b2
b5=b3
b6=!1
b7=1
for(;;){if(!(b7<=16&&!b6))break
for(g=b7*8,a2=b7*o/4,b8=0;b8<g;++b8){m=6.283185307179586*b8/g
b9=new A.a(a0+Math.cos(m)*a2,f+Math.sin(m)*a2)
if(b4.$1(b9)){b5=b9
b6=!0
break}}++b7}if(!b6)b5=new A.a(b1+c2,f)}else b5=b3
a9.j(0,a,b5)
g=b5.a
f=b5.b
d=g+d+i
b0.n(0,new A.m(g-i,f-i,d,f+c+i))
b1=Math.max(b1,d)}c1=a9.$ti.i("D<2>")
c2=u.V
q=a9.ao(0,new A.ek(new A.D(a9,c1).N(0,0,new A.el(),c2),new A.D(a9,c1).N(0,0,new A.em(),c2)),t,q)
return A.av(b2===0?B.l:A.f([""+b2+" nodes adjusted to prevent rectangle overlap"],u.s),B.i,null,B.j,q,h)}}
A.ej.prototype={
$2(a,b){var t=u.p
return B.k.E(t.a(a).a,t.a(b).a)},
$S:38}
A.en.prototype={
$1(a){var t=this.b,s=a.a,r=a.b
return!this.a.ab(new A.m(s,r,s+t.a,r+t.b).am(this.c.e/2))},
$S:2}
A.el.prototype={
$2(a,b){return Math.min(A.Q(a),u.H.a(b).a)},
$S:31}
A.em.prototype={
$2(a,b){return Math.min(A.Q(a),u.H.a(b).b)},
$S:31}
A.ek.prototype={
$2(a,b){return new A.A(A.u(a),u.H.a(b).Y(0,new A.a(this.a,this.b)),u.au)},
$S:23}
A.eo.prototype={
cs(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.f([],u.E),f=this.a
if(f!=null)g.push(f)
for(f=b.a,t=b.b,s=d*d,r=B.A;q=g.length,q!==0;){if(0>=q)return A.c(g,-1)
p=g.pop()
q=p.d
if(q!=null)for(o=q.length,n=0;n<o;++n){m=q[n]
l=m.a
if(l===a)continue
k=m.b
j=f-k.a
k=t-k.b
i=new A.a(j,k)
if(j*j+k*k<0.000001){if(a===l)l=0
else l=a<l?-1:1
i=new A.a(l<0?-0.001:0.001,0)}l=i.a
k=i.b
j=c/(l*l+k*k)
r=new A.a(r.a+l*j,r.b+k*j);++this.b}else{q=p.b
o=f-q.a
q=t-q.b
h=o*o+q*q
l=p.a
k=l.a
if(!(f>=k&&f<=l.c&&t>=l.b&&t<=l.d)){l=Math.max(l.c-k,l.d-l.b)
l=l*l<s*h}else l=!1
if(l){l=c*p.c/h
r=new A.a(r.a+o*l,r.b+q*l);++this.b}else{q=p.e
q.toString
B.a.q(g,q)}}}return r}}
A.cv.prototype={}
A.hf.prototype={
aK(a){return new A.aV(this.bT(a),u.bn)},
bT(a){var t=this
return function(){var s=a
var r=0,q=1,p=[],o,n,m,l,k
return function $async$aK(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=t.a,n=B.d.az(s.a/o),m=s.c/o,l=s.b/o,o=s.d/o
case 2:if(!(n<=B.d.az(m))){r=4
break}k=B.d.az(l)
case 5:if(!(k<=B.d.az(o))){r=7
break}r=8
return b.b=new A.X(n,k),1
case 8:case 6:++k
r=5
break
case 7:case 3:++n
r=2
break
case 4:return 0
case 1:return b.c=p.at(-1),3}}}},
bh(a){var t=this.a
return((a.c-a.a)/t+2)*((a.d-a.b)/t+2)>64},
ab(a){var t=this
if(t.bh(a))return B.a.H(t.d,a.gap())
return B.a.H(t.c,a.gap())||t.aK(a).H(0,new A.hg(t,a))},
n(a,b){var t,s,r,q,p,o,n=this
B.a.n(n.d,b)
if(n.bh(b)){B.a.n(n.c,b)
return}for(t=n.aK(b),s=t.$ti,t=new A.by(t.a(),s.i("by<1>")),r=n.b,s=s.c,q=u.T;t.k();){p=t.b
if(p==null)p=s.a(p)
o=r.h(0,p)
if(o==null){o=A.f([],q)
r.j(0,p,o)}B.a.n(o,b)}}}
A.hg.prototype={
$1(a){var t=this.a.b.h(0,u.dL.a(a))
if(t==null)t=B.z
return B.a.H(t,this.b.gap())},
$S:51}
A.aJ.prototype={
W(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=this.b
if(!isFinite(b0)||b0<0)throw A.h(A.bE(b0,"spouseSpacing",a9))
t=u.N
s=A.j(t,t)
for(r=b1.a,q=r.a,p=q.length,o=0;o<p;++o){n=q[o]
s.j(0,n,n)}m=new A.es(s)
for(l=this.a,k=l.length,o=0;o<l.length;l.length===k||(0,A.n)(l),++o){j=l[o]
i=j.a
h=j.b
if(s.A(i)&&s.A(h))s.j(0,m.$1(h),m.$1(i))}g=A.j(t,u.a)
for(o=0;o<p;++o){n=q[o]
J.c_(g.Z(m.$1(n),new A.ep()),n)}f=A.j(t,u.Y)
for(s=g.$ti,q=s.i("K<1,2>"),p=new A.K(g,q).gm(0),l=b1.c,k=u.V,j=l===B.e;p.k();){e=p.d
d=e.b
c=J.ac(d)
b=c.N(d,0,new A.eq(b1),k)+b0*(d.length-1)
a=c.N(d,0,new A.er(b1),k)
d=e.a
f.j(0,d,l===B.c||j?new A.ab(b,a):new A.ab(a,b))}a0=A.f([],u.b)
a1=A.bb(u.fz)
for(r=r.b,p=r.length,o=0;o<p;++o){a2=r[o]
i=m.$1(a2.b)
h=m.$1(a2.c)
if(i!==h&&a1.n(0,new A.X(i,h)))B.a.n(a0,new A.E(a2.a,i,h,a9,a9,a9,B.f))}r=b1.d
a3=B.ab.aa(A.cc(A.c5(a0,B.q,new A.L(g,s.i("L<1>"))),r,l,b1.f,f,b1.e))
a4=A.j(t,u.H)
for(t=new A.K(g,q).gm(0),s=b1.b,q=a3.b;t.k();){e=t.d
for(p=e.b,k=p.length,d=e.a,a5=0,o=0;o<p.length;p.length===k||(0,A.n)(p),++o){n=p[o]
c=f.h(0,d)
c.toString
a6=l!==B.c
a7=!a6||j?c.b:c.a
c=q.h(0,d)
c.toString
a8=(a7-(!a6||j?s.h(0,n).b:s.h(0,n).a))*r.c
a8=!a6||j?new A.a(a5,a8):new A.a(a8,a5)
a4.j(0,n,new A.a(c.a+a8.a,c.b+a8.b))
a5+=(!a6||j?s.h(0,n).a:s.h(0,n).b)+b0}}return A.av(a3.e.gp(0)===0?B.l:B.ah,B.i,a9,B.j,a4,s)}}
A.es.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.h(0,s)!==s;s=r){r=t.h(0,s)
r.toString}return s},
$S:27}
A.ep.prototype={
$0(){return A.f([],u.s)},
$S:18}
A.eq.prototype={
$2(a,b){return A.Q(a)+this.a.bu(A.u(b))},
$S:9}
A.er.prototype={
$2(a,b){return Math.max(A.Q(a),this.a.bz(A.u(b)))},
$S:9}
A.aL.prototype={
W(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c
if(!isFinite(g)||g<0)throw A.h(A.bE(g,"padding",null))
g=u.N
t=A.j(g,u.R)
for(s=a.a.c,r=s.length,q=0;q<r;++q){p=s[q]
t.j(0,p.a,p)}s=A.j(g,g)
for(r=t.$ti,o=new A.a4(t,t.r,t.e,r.i("a4<2>"));o.k();){n=o.d
for(m=n.e.a,l=A.l(m),k=new A.a0(m,m.r,l.i("a0<1>")),k.c=m.e,n=n.a,l=l.c;k.k();){m=k.d
s.j(0,m==null?l.a(m):m,n)}}r=r.i("D<2>")
j=A.r(new A.D(t,r),r.i("i.E"))
B.a.M(j,new A.eA(new A.eB(t)))
i=A.j(g,u.e2)
h=new A.eC(this,a,s,t,i)
for(g=j.length,q=0;q<j.length;j.length===g||(0,A.n)(j),++q){t=j[q].a
i.j(0,t,h.$1(t))}return h.$1(null)}}
A.eB.prototype={
$1(a){var t,s,r
for(t=this.a,s=0;r=a.c,r!=null;a=r){++s
r=t.h(0,r)
r.toString}return s},
$S:52}
A.eA.prototype={
$2(a,b){var t,s=u.R
s.a(a)
s.a(b)
s=this.a
t=J.iQ(s.$1(b),s.$1(a))
return t===0?B.k.E(a.a,b.a):t},
$S:55}
A.eC.prototype={
$1(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=u.N,a8=A.j(a7,u.C)
for(t=a6.b,s=t.a,r=s.a,q=A.t(r),p=q.i("q(1)").a(new A.eD(a6.c,a9)),r=B.a.gm(r),q=new A.a8(r,p,q.i("a8<1>"));q.k();){p=r.gl()
a8.j(0,p,A.aq([p],a7))}for(r=a6.d,q=A.l(r).i("D<2>"),p=q.i("q(i.E)").a(new A.eE(a9)),r=new A.D(r,q).gm(0),q=new A.a8(r,p,q.i("a8<i.E>"));q.k();){p=r.gl().a
a8.j(0,p,s.ar(p))}r=A.j(a7,a7)
for(q=a8.$ti,p=new A.K(a8,q.i("K<1,2>")).gm(0);p.k();){o=p.d
for(n=o.b,n=n.gm(n),m=o.a;n.k();)r.j(0,n.gl(),m)}p=A.j(a7,u.Y)
for(n=q.i("aA<1>"),m=new A.aA(a8,a8.r,a8.e,n),l=t.b,k=a6.e;m.k();){j=m.d
if(k.A(j)){i=k.h(0,j).c
i=new A.ab(i.c-i.a,i.d-i.b)}else{i=l.h(0,j)
i.toString}p.j(0,j,i)}s=s.b
m=A.t(s)
h=A.c5(new A.ai(new A.C(s,m.i("q(1)").a(new A.eF(r)),m.i("C<1>")),m.i("E(1)").a(new A.eG(r)),m.i("ai<1,E>")),B.q,new A.L(a8,q.i("L<1>")))
s=a9==null
r=a6.a
q=s?r.b:r.a
g=q.aa(A.cc(h,t.d,t.c,t.f,p,t.e))
if(s)f=B.A
else{t=r.c
f=new A.a(t,t)}e=A.j(a7,u.H)
d=A.j(a7,u.z)
t=A.ce(g.e,a7)
a7=A.r(g.f,a7)
for(q=new A.aA(a8,a8.r,a8.e,n),p=g.b,n=g.c,m=n.a,j=n.b,i=f.a,c=f.b;q.k();){b=q.d
a=p.h(0,b)
a0=a.a-m+i
a=a.b-j+c
a1=k.h(0,b)
if(a1 instanceof A.bm){for(b=a1.b.gu(),b=b.gm(b),a2=a1.c,a3=a2.a,a2=a2.b;b.k();){a4=b.gl()
a5=a4.a
a4=a4.b
e.j(0,a5,new A.a(a0+a4.a-a3,a+a4.b-a2))}for(b=a1.d.gu(),b=b.gm(b),a3=a0-a3,a2=a-a2;b.k();){a=b.gl()
d.j(0,a.a,a.b.aE(new A.a(a3,a2)))}t.q(0,a1.e)
B.a.q(a7,a1.f)}else e.j(0,b,new A.a(a0,a))}if(!s){s=2*r.c
d.j(0,a9,new A.m(0,0,0+(n.c-m+s),0+(n.d-j+s)))}return A.av(a7,t,null,d,e,l)},
$S:68}
A.eD.prototype={
$1(a){return this.a.h(0,A.u(a))==this.b},
$S:0}
A.eE.prototype={
$1(a){return u.R.a(a).c==this.a},
$S:7}
A.eF.prototype={
$1(a){var t,s,r
u.p.a(a)
t=this.a
s=a.b
if(t.A(s)){r=a.c
t=t.A(r)&&t.h(0,s)!=t.h(0,r)}else t=!1
return t},
$S:8}
A.eG.prototype={
$1(a){var t,s
u.p.a(a)
t=this.a
s=t.h(0,a.b)
s.toString
t=t.h(0,a.c)
t.toString
return new A.E(a.a,s,t,null,null,null,B.f)},
$S:48}
A.bl.prototype={
ah(){return"LayerRanking."+this.b}}
A.az.prototype={
bV(b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=u.N,b0=u.S,b1=A.d8(b3.aZ(),a9,b0),b2=this.d
if(b2===B.I||b1.a===0)return b1
t=b3.a
s=A.f(t.slice(0),A.t(t))
B.a.M(s,new A.eP(b1))
r=A.j(a9,b0)
for(q=t.length,p=b3.e,o=b3.d,n=u.s,m=0;m<q;++m){l=t[m]
if(r.A(l))continue
k=A.aq([l],a9)
j=A.f([l],n)
i=b1.h(0,l)
i.toString
for(h=i,g=0;g<j.length;++g){f=j[g]
i=b1.h(0,f)
i.toString
h=Math.max(h,i)
i=o.h(0,f)
i.toString
i=A.r(J.at(i,new A.eQ(),a9),a9)
e=p.h(0,f)
e.toString
B.a.q(i,J.at(e,new A.eR(),a9))
e=i.length
d=0
for(;d<i.length;i.length===e||(0,A.n)(i),++d){c=i[d]
if(k.n(0,c))B.a.n(j,c)}}for(i=k.$ti,e=new A.a0(k,k.r,i.i("a0<1>")),e.c=k.e,i=i.c;e.k();){b=e.d
r.j(0,b==null?i.a(b):b,h)}}a=A.j(a9,b0)
for(a9=A.t(s).i("W<1>"),t=new A.W(s,a9),t=new A.N(t,t.gp(0),a9.i("N<v.E>")),q=a9.i("v.E");t.k();){n=t.d
if(n==null)n=q.a(n)
i=p.h(0,n)
i.toString
if(J.cO(i)){i=r.h(0,n)
i.toString}else{i=p.h(0,n)
i.toString
i=J.at(i,new A.eS(a),b0).R(0,B.D)}a.j(0,n,i)}if(b2===B.J)return a
a0=new A.eV(b3)
b2=a0.$1(a)
t=a0.$1(b1)
if(typeof b2!=="number")return b2.ae()
if(typeof t!=="number")return A.bY(t)
a1=b2<t?a:b1
for(a2=0;a2<8;++a2){b2=J.S((a2&1)===0?new A.W(s,a9):s)
a3=!1
while(b2.k()){t=b2.gl()
q=o.h(0,t)
q.toString
a4=p.h(0,t)
a5=q.length-a4.length
if(a5===0)continue
n=J.R(q)
a6=n.gv(q)?1:n.a6(q,new A.eT(a1),b0).R(0,B.U)
q=J.R(a4)
if(q.gv(a4)){q=r.h(0,t)
q.toString
a7=q}else a7=q.a6(a4,new A.eU(a1),b0).R(0,B.D)
a8=a5<0?a7:a6
q=a1.h(0,t)
q.toString
if(a5*(a8-q)<0){a1.j(0,t,a8)
a3=!0}}if(!a3)break}return a1},
bM(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3="Fixed ranks conflict at ",a4=this.bV(a6),a5=this.e
if(a5.gv(a5))return a4
for(t=a5.gu(),t=t.gm(t);t.k();){s=t.gl()
r=s.a
if(!a4.A(r)||s.b<1)throw A.h(A.z("Invalid fixed rank for "+r))}q=a6.aZ()
t=a6.a
p=A.f(t.slice(0),A.t(t))
B.a.M(p,new A.eO(q))
t=u.N
s=u.S
o=A.j(t,s)
for(r=p.length,n=a6.d,m=0;m<p.length;p.length===r||(0,A.n)(p),++m){l=p[m]
for(k=n.h(0,l),j=k.length,i=1,h=0;h<k.length;k.length===j||(0,A.n)(k),++h){g=o.h(0,k[h].b)
g.toString
i=Math.max(i,g+1)}f=a5.h(0,l)
k=f==null
if(!k&&f<i)throw A.h(A.z(a3+l))
o.j(0,l,k?i:f)}e=A.j(t,s)
for(r=A.t(p).i("W<1>"),k=new A.W(p,r),k=new A.N(k,k.gp(0),r.i("N<v.E>")),j=a6.e,r=r.i("v.E");k.k();){g=k.d
if(g==null)g=r.a(g)
d=a5.h(0,g)
for(c=j.h(0,g),b=c.length,m=0;m<c.length;c.length===b||(0,A.n)(c),++m){a=e.h(0,c[m].c)
if(a!=null){a0=a-1
d=d==null?a0:Math.min(d,a0)}}if(d!=null){c=o.h(0,g)
c.toString
if(d<c)throw A.h(A.z(a3+g))
e.j(0,g,d)}}a1=A.j(t,s)
for(t=p.length,m=0;m<p.length;p.length===t||(0,A.n)(p),++m){l=p[m]
s=o.h(0,l)
s.toString
for(r=n.h(0,l),k=r.length,i=s,h=0;h<r.length;r.length===k||(0,A.n)(r),++h){s=a1.h(0,r[h].b)
s.toString
i=Math.max(i,s+1)}s=a4.h(0,l)
s.toString
a2=Math.max(i,s)
if(e.h(0,l)!=null){s=e.h(0,l)
s.toString
a2=Math.min(a2,s)}s=a5.h(0,l)
a1.j(0,l,s==null?a2:s)}return a1},
W(g6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4=this,g5=null
for(t=g4.a,s=g4.b,r=g4.c,q=u.N,p=u.S,o=A.al(["crossingSweeps",t,"maxDummyNodes",s,"crossingRefinementBudget",r],q,p),o=new A.K(o,A.l(o).i("K<1,2>")).gm(0);o.k();){n=o.d
m=n.b
if(m<0)throw A.h(A.bE(m,n.a,"Must be nonnegative"))}l=g6.a
k=A.bb(q)
o=u.s
j=A.f([],o)
for(m=l.a,i=m.length,h=l.e,g=u.aK,f=0;f<i;++f){e=m[f]
if(!k.n(0,e))continue
d=A.f([new A.X(e,0)],g)
while(d.length!==0){c=B.a.gT(d)
b=c.a
a=c.b
a0=h.h(0,b)
if(a===a0.length){B.a.n(j,b)
if(0>=d.length)return A.c(d,-1)
d.pop()
continue}B.a.j(d,d.length-1,new A.X(b,a+1))
if(!(a<a0.length))return A.c(a0,a)
if(k.n(0,a0[a].c)){if(!(a<a0.length))return A.c(a0,a)
B.a.n(d,new A.X(a0[a].c,0))}}}a1=A.j(q,p)
for(g=u.bJ,a2=new A.W(j,g),a2=new A.N(a2,a2.gp(0),g.i("N<v.E>")),a3=l.d,g=g.i("v.E"),a4=0;a2.k();){a5=a2.d
if(a5==null)a5=g.a(a5)
if(a1.A(a5))continue
d=A.f([a5],o)
a1.j(0,a5,a4)
while(a5=d.length,a5!==0){if(0>=a5)return A.c(d,-1)
for(a5=a3.h(0,d.pop()),a6=a5.length,f=0;f<a5.length;a5.length===a6||(0,A.n)(a5),++f){a7=a5[f].b
if(!a1.A(a7)){a1.j(0,a7,a4)
B.a.n(d,a7)}}}++a4}g=A.j(q,p)
for(a8=0;a8<i;++a8)g.j(0,m[a8],a8)
a2=A.j(q,p)
for(a8=0;a3=j.length,a8<a3;++a8){a5=a3-1-a8
if(!(a5>=0))return A.c(j,a5)
a2.j(0,j[a5],a8)}a9=A.aw(a4,0,!1,p)
b0=A.aw(a4,0,!1,p)
for(a3=l.b,a5=a3.length,f=0;f<a5;++f){b1=a3[f]
a6=b1.b
a7=a1.h(0,a6)
a7.toString
b2=b1.c
if(a7!==a1.h(0,b2))continue
b3=g.h(0,a6)
b3.toString
b4=g.h(0,b2)
b4.toString
if(b3>=b4){if(!(a7<a4))return A.c(a9,a7)
B.a.j(a9,a7,a9[a7]+1)}a6=a2.h(0,a6)
a6.toString
b2=a2.h(0,b2)
b2.toString
if(a6>=b2){if(!(a7<a4))return A.c(b0,a7)
B.a.j(b0,a7,b0[a7]+1)}}a5=A.j(q,p)
for(f=0;f<i;++f){b=m[f]
a6=a1.h(0,b)
a6.toString
if(!(a6<a4))return A.c(b0,a6)
a6=b0[a6]
a7=a1.h(0,b)
a7.toString
if(!(a7<a4))return A.c(a9,a7)
if(a6<a9[a7]){a6=a2.h(0,b)
a6.toString}else{a6=g.h(0,b)
a6.toString}a5.j(0,b,a6)}i=A.t(a3)
g=i.i("q(1)")
a2=i.i("C<1>")
a6=i.i("ai<1,d>")
b5=A.ce(new A.ai(new A.C(a3,g.a(new A.eX(a1,a5)),a2),i.i("d(1)").a(new A.eY()),a6),a6.i("i.E"))
b6=A.c5(new A.C(a3,g.a(new A.eZ(b5)),a2),B.q,m)
b7=g4.bM(b6)
i=A.r(m,q)
g=u.b
b8=A.f([],g)
b9=A.fI(m,A.t(m).c)
c0=A.f([],o)
for(o=b6.b,m=o.length,c1=0,f=0;f<m;++f){b1=o[f]
a2=b1.c
a3=b7.h(0,a2)
a3.toString
c2=b1.b
a5=b7.h(0,c2)
a5.toString
c3=a3-a5
if(c3<=1||c1+c3-1>s){B.a.n(b8,b1)
if(c3>1)B.a.n(c0,"Long-edge normalization budget reached: "+b1.a)
continue}a3=b7.h(0,c2)
a3.toString
c4=a3+1
for(;;){a3=b7.h(0,a2)
a3.toString
if(!(c4<a3))break
c5=c1+1
b="__rank:"+c1
while(b9.B(0,b))b="_"+b
b9.n(0,b)
B.a.n(i,b)
b7.j(0,b,c4)
B.a.n(b8,new A.E("normalized:"+b8.length,c2,b,g5,g5,g5,B.f));++c4
c2=b
c1=c5}B.a.n(b8,new A.E("normalized:"+b8.length,c2,a2,g5,g5,g5,B.f))}s=A.f([],g)
for(a8=0;a8<b8.length;++a8){o=b8[a8]
s.push(new A.E(""+a8,o.b,o.c,g5,g5,g5,B.f))}c6=A.c5(s,B.q,i)
c7=new A.f4(g6)
c8=new A.f9(g6)
s=u.a
c9=A.j(p,s)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.n)(i),++f){b=i[f]
m=b7.h(0,b)
m.toString
J.c_(c9.Z(m,new A.f_()),b)}o=c9.$ti
m=o.i("L<1>")
d0=A.r(new A.L(c9,m),m.i("i.E"))
B.a.U(d0)
d1=A.j(p,u.j)
for(m=c6.b,i=m.length,f=0;f<i;++f){b1=m[f]
g=b7.h(0,b1.b)
g.toString
if(b7.h(0,b1.c)===g+1)J.c_(d1.Z(g,new A.f0()),b1)}d2=new A.f5(c9,d1)
d3=d2.$0()
m=A.j(p,s)
for(i=new A.K(c9,o.i("K<1,2>")).gm(0);i.k();){d4=i.d
g=d4.a
a2=A.r(d4.b,q)
m.j(0,g,a2)}for(i=u.V,g=A.t(d0).i("W<1>"),a2=o.i("a4<2>"),o=o.i("ag<1,2>"),d5=m,d6=0;d6<t;++d6){d7=(d6&1)===0
m=A.j(q,p)
for(a3=new A.a4(c9,c9.r,c9.e,a2);a3.k();){a5=a3.d
for(a8=0;a8<a5.length;++a8)m.j(0,a5[a8],a8)}a3=J.S(d7?d0:new A.W(d0,g))
while(a3.k()){d8=c9.h(0,a3.gl())
d9=new A.fa(d7,c6,m)
a5=A.j(q,i)
for(a6=d8.length,f=0;f<d8.length;d8.length===a6||(0,A.n)(d8),++f){b=d8[f]
a5.j(0,b,d9.$1(b))}J.jq(d8,new A.f1(a5,m))
for(a8=0;a8<d8.length;++a8)m.j(0,d8[a8],a8)}e0=d2.$0()
if(e0<d3){m=A.j(p,s)
for(a3=new A.ag(c9,c9.r,c9.e,o);a3.k();){d4=a3.d
a5=d4.a
a6=A.r(d4.b,q)
m.j(0,a5,a6)}d5=m
d3=e0}}c9.aQ(0)
c9.q(0,d5)
t=A.j(q,p)
for(s=new A.a4(c9,c9.r,c9.e,a2);s.k();){o=s.d
for(a8=0;a8<o.length;++a8)t.j(0,o[a8],a8)}s=c6.e
o=c6.d
e1=r
d6=0
for(;;){if(!(d6<2&&e1>0))break
for(m=d0.length,e2=!1,f=0;f<d0.length;d0.length===m||(0,A.n)(d0),++f){c4=d0[f]
d8=c9.h(0,c4)
for(g=J.ac(d8),a8=0;e3=a8+1,a2=d8.length,e3<a2;a8=e3){if(!(a8<a2))return A.c(d8,a8)
e4=d8[a8]
e5=d8[e3]
for(a2=[!0,!1],e6=0,e7=!0,e8=0;e8<2;++e8){e9=a2[e8]
if(e9){a3=o.h(0,e4)
a3.toString
f0=a3}else{a3=s.h(0,e4)
a3.toString
f0=a3}if(e9){a3=o.h(0,e5)
a3.toString
f1=a3}else{a3=s.h(0,e5)
a3.toString
f1=a3}for(a3=f0.length,f2=0;f2<f0.length;f0.length===a3||(0,A.n)(f0),++f2){f3=f0[f2]
f4=e9?f3.b:f3.c
a5=b7.h(0,f4)
a5.toString
if(Math.abs(a5-c4)!==1)continue
for(a5=f1.length,f5=0;f5<f1.length;f1.length===a5||(0,A.n)(f1),++f5){f6=f1[f5]
f7=e9?f6.b:f6.c
a6=b7.h(0,f7)
a6.toString
if(Math.abs(a6-c4)!==1)continue
if(e1===0){e7=!1
break}--e1
a6=t.h(0,f7)
a6.toString
a7=t.h(0,f4)
a7.toString
e6+=B.b.E(a6,a7)}if(!e7)break}if(!e7)break}if(!e7)break
if(e6<0){g.j(d8,a8,e5)
g.j(d8,e3,e4)
t.j(0,e5,a8)
t.j(0,e4,e3)
d3+=e6
e2=!0}}if(e1===0)break}if(!e2)break;++d6}if(e1===0&&r>0)B.a.n(c0,"Crossing refinement budget reached")
t=A.j(p,i)
for(s=d0.length,p=g6.e,f=0;f<d0.length;d0.length===s||(0,A.n)(d0),++f){c4=d0[f]
o=c9.h(0,c4)
o.toString
t.j(0,c4,J.dF(o,0,new A.f2(c7),i)+Math.max(0,c9.h(0,c4).length-1)*p)}f8=new A.D(t,t.$ti.i("D<2>")).N(0,0,B.u,i)
f9=A.j(q,u.H)
for(s=d0.length,o=g6.f,m=g6.c,g=g6.d.c,a2=m===B.e,g0=0,g1=0,f=0;f<d0.length;d0.length===s||(0,A.n)(d0),++f,g1=c4){c4=d0[f]
g0+=Math.max(0,c4-g1-1)*o
a3=t.h(0,c4)
a3.toString
g2=(f8-a3)/2
a3=c9.h(0,c4)
a3.toString
g3=J.dF(a3,0,new A.f3(c8),i)
for(a3=c9.h(0,c4),a5=a3.length,e8=0;e8<a3.length;a3.length===a5||(0,A.n)(a3),++e8){b=a3[e8]
if(h.A(b)){a6=g0+(g3-A.Q(c8.$1(b)))*g
f9.j(0,b,m===B.c||a2?new A.a(g2,a6):new A.a(a6,g2))}a6=c7.$1(b)
if(typeof a6!=="number")return a6.ad()
g2+=a6+p}g0+=g3+o}t=A.r(c0,q)
t.push("Layer crossings: "+d3)
return A.av(t,b5,g5,B.j,f9,g6.b)}}
A.eP.prototype={
$2(a,b){var t,s
A.u(a)
A.u(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.E(s,t)},
$S:10}
A.eQ.prototype={
$1(a){return u.p.a(a).b},
$S:3}
A.eR.prototype={
$1(a){return u.p.a(a).c},
$S:3}
A.eS.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:19}
A.eV.prototype={
$1(a){return B.a.N(this.a.b,0,new A.eW(u.g6.a(a)),u.S)},
$S:54}
A.eW.prototype={
$2(a,b){var t,s
A.B(a)
u.p.a(b)
t=this.a
s=t.h(0,b.c)
s.toString
t=t.h(0,b.b)
t.toString
return a+s-t},
$S:21}
A.eT.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).b)
t.toString
return t+1},
$S:19}
A.eU.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:19}
A.eO.prototype={
$2(a,b){var t,s
A.u(a)
A.u(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.E(s,t)},
$S:10}
A.eX.prototype={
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
$S:8}
A.eY.prototype={
$1(a){return u.p.a(a).a},
$S:3}
A.eZ.prototype={
$1(a){return!this.a.B(0,u.p.a(a).a)},
$S:8}
A.f4.prototype={
$1(a){var t=this.a
return t.a.e.A(a)?t.bu(a):0},
$S:6}
A.f9.prototype={
$1(a){var t=this.a
return t.a.e.A(a)?t.bz(a):0},
$S:6}
A.f_.prototype={
$0(){return A.f([],u.s)},
$S:18}
A.f0.prototype={
$0(){return A.f([],u.b)},
$S:57}
A.f5.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=u.S,d=A.j(u.N,e)
for(t=this.a,s=new A.a4(t,t.r,t.e,A.l(t).i("a4<2>"));s.k();){r=s.d
for(q=0;q<r.length;++q)d.j(0,r[q],q)}for(s=this.b,s=new A.K(s,A.l(s).i("K<1,2>")).gm(0),p=0;s.k();){o=s.d
n=o.a
m=o.b
J.jq(m,new A.f6(d))
r=t.h(0,n+1)
r=r==null?null:r.length
l=A.aw((r==null?0:r)+1,0,!1,e)
k=new A.f8(l)
j=new A.f7(l)
for(i=0,h=0;r=m.length,h<r;h=g){g=h+1
for(;;){if(g<r){if(!(g>=0))return A.c(m,g)
f=m[g]
if(!(h>=0))return A.c(m,h)
f=f.b===m[h].b}else f=!1
if(!f)break;++g}for(q=h;q<g;++q){if(!(q>=0&&q<m.length))return A.c(m,q)
r=d.h(0,m[q].c)
r.toString
r=k.$1(r)
if(typeof r!=="number")return A.bY(r)
p+=i-r}for(q=h;q<g;++q){if(!(q>=0&&q<m.length))return A.c(m,q)
r=d.h(0,m[q].c)
r.toString
j.$1(r)}i+=g-h}}return p},
$S:61}
A.f6.prototype={
$2(a,b){var t,s=u.p
s.a(a)
s.a(b)
s=this.a
t=s.h(0,a.b)
t.toString
s=s.h(0,b.b)
s.toString
return B.b.E(t,s)},
$S:38}
A.f8.prototype={
$1(a){var t,s,r,q
for(t=a+1,s=this.a,r=s.length,q=0;t>0;t-=(t&-t)>>>0){if(!(t<r))return A.c(s,t)
q+=s[t]}return q},
$S:62}
A.f7.prototype={
$1(a){var t,s,r
for(t=a+1,s=this.a,r=s.length;t<r;t+=(t&-t)>>>0){if(!(t>=0))return A.c(s,t)
B.a.j(s,t,s[t]+1)}},
$S:65}
A.fa.prototype={
$1(a){var t,s=this,r=s.a,q=s.b
if(r){q=q.d.h(0,a)
q.toString}else{q=q.e.h(0,a)
q.toString}t=J.at(q,new A.fb(r),u.N).b_(0)
if(t.a===0){r=s.c.h(0,a)
r.toString
return r}return t.N(0,0,new A.fc(s.c),u.V)/t.a},
$S:6}
A.fb.prototype={
$1(a){u.p.a(a)
return this.a?a.b:a.c},
$S:3}
A.fc.prototype={
$2(a,b){var t
A.Q(a)
t=this.a.h(0,A.u(b))
t.toString
return a+t},
$S:9}
A.f1.prototype={
$2(a,b){var t,s,r
A.u(a)
A.u(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
r=B.d.E(s,t)
if(r!==0)t=r
else{t=this.b
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
t=B.b.E(s,t)}return t},
$S:10}
A.f2.prototype={
$2(a,b){var t
A.Q(a)
t=this.a.$1(A.u(b))
if(typeof t!=="number")return A.bY(t)
return a+t},
$S:9}
A.f3.prototype={
$2(a,b){return Math.max(A.Q(a),A.bX(this.a.$1(A.u(b))))},
$S:9}
A.aN.prototype={
W(b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this.a
if(!isFinite(b4))throw A.h(A.bE(b4,"startAngle",null))
t=b5.a
if(t.d.gG().H(0,new A.hk()))throw A.h(A.z("RadialTreeLayout requires a forest."))
s=t.b0()
if(s.length===0)return A.av(B.l,B.i,null,B.j,B.ai,b5.b)
r=u.N
q=u.S
p=A.j(r,q)
for(o=A.t(s),n=o.i("W<1>"),m=new A.W(s,n),m=new A.N(m,m.gp(0),n.i("N<v.E>")),l=t.e,n=n.i("v.E");m.k();){k=m.d
if(k==null)k=n.a(k)
j=l.h(0,k)
j.toString
p.j(0,k,Math.max(1,J.dF(j,0,new A.hl(p),q)))}n=o.i("C<1>")
i=A.r(new A.C(s,o.i("q(1)").a(new A.hm(b5)),n),n.i("i.E"))
h=B.a.N(i,0,new A.hn(p),q)
g=A.j(r,u.a6)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.n)(i),++f){e=i[f]
n=p.h(0,e)
n.toString
d=6.283185307179586*n/h
g.j(0,e,new A.X(b4,d))
b4+=d}c=t.aZ()
b=A.j(q,u.a)
for(t=s.length,f=0;f<s.length;s.length===t||(0,A.n)(s),++f){e=s[f]
a=g.h(0,e)
a0=a.a
for(q=l.h(0,e),o=q.length,n=a.b,a1=0;a1<q.length;q.length===o||(0,A.n)(q),++a1){m=q[a1].c
k=p.h(0,m)
k.toString
j=p.h(0,e)
j.toString
d=n*k/j
g.j(0,m,new A.X(a0,d))
a0+=d}q=c.h(0,e)
q.toString
J.c_(b.Z(q,new A.ho()),e)}a0=new A.hj(g)
t=b5.b
q=u.V
a2=t.gG().N(0,0,new A.hp(),q)
o=u.H
a3=A.j(r,o)
n=b.$ti.i("L<1>")
m=A.r(new A.L(b,n),n.i("i.E"))
B.a.U(m)
l=m.length
k=a2+b5.f
j=a2+b5.e
a4=0
f=0
for(;f<m.length;m.length===l||(0,A.n)(m),++f){a5=m[f]
a6=b.h(0,a5)
a6.toString
a7=J.ac(a6)
a7.M(a6,new A.hq(a0))
a8=new A.L(b,n).gm(0)
if(!a8.k())A.ak(A.ao())
if(a5!==a8.gl())a4+=k
if(a6.length>1){for(a9=6.283185307179586,b0=0;b1=a6.length,b0<b1;b0=b2){b2=b0+1
if(b2<b1)b3=a0.$1(a6[b2])
else{b1=a0.$1(a7.gF(a6))
if(typeof b1!=="number")return b1.ad()
b3=b1+6.283185307179586}if(!(b0<a6.length))return A.c(a6,b0)
b1=a0.$1(a6[b0])
if(typeof b1!=="number")return A.bY(b1)
a9=Math.min(a9,b3-b1)}a4=Math.max(a4,j/(2*Math.sin(a9/2)))}for(a7=a6.length,a1=0;a1<a6.length;a6.length===a7||(0,A.n)(a6),++a1){e=a6[a1]
b1=t.h(0,e)
b1.toString
a3.j(0,e,new A.a(a4*Math.cos(a0.$1(e))-b1.a/2,a4*Math.sin(a0.$1(e))-b1.b/2))}}n=a3.$ti.i("D<2>")
m=n.i("e(i.E)")
l=n.i("i.E")
return A.av(B.l,B.i,null,B.j,a3.ao(0,new A.hr(A.aB(new A.D(a3,n),m.a(new A.hs()),l,q).R(0,B.n),A.aB(new A.D(a3,n),m.a(new A.ht()),l,q).R(0,B.n)),r,o),t)}}
A.hk.prototype={
$1(a){return u.j.a(a).length>1},
$S:29}
A.hl.prototype={
$2(a,b){var t
A.B(a)
t=this.a.h(0,u.p.a(b).c)
t.toString
return a+t},
$S:21}
A.hm.prototype={
$1(a){var t=this.a.a.d.h(0,A.u(a))
t.toString
return J.cO(t)},
$S:0}
A.hn.prototype={
$2(a,b){var t
A.B(a)
t=this.a.h(0,A.u(b))
t.toString
return a+t},
$S:69}
A.ho.prototype={
$0(){return A.f([],u.s)},
$S:18}
A.hj.prototype={
$1(a){var t=this.a
return t.h(0,a).a+t.h(0,a).b/2},
$S:6}
A.hp.prototype={
$2(a,b){var t,s
A.Q(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:16}
A.hq.prototype={
$2(a,b){var t
A.u(a)
A.u(b)
t=this.a
return J.iQ(t.$1(a),t.$1(b))},
$S:10}
A.hs.prototype={
$1(a){return u.H.a(a).a},
$S:5}
A.ht.prototype={
$1(a){return u.H.a(a).b},
$S:5}
A.hr.prototype={
$2(a,b){return new A.A(A.u(a),u.H.a(b).Y(0,new A.a(this.a,this.b)),u.au)},
$S:23}
A.aO.prototype={
gak(){return!0},
W(a){var t,s,r,q,p,o,n,m=this.a.aa(a),l=a.c,k=new A.hv(this,l===B.c||l===B.e,m)
l=u.N
t=A.j(l,u.H)
for(s=m.b.gu(),s=s.gm(s),r=a.b;s.k();){q=s.gl()
p=q.a
q=q.b
o=r.h(0,p)
n=q.a
q=q.b
o=k.$1(new A.m(n,q,n+o.a,q+o.b))
t.j(0,p,new A.a(o.a,o.b))}l=A.j(l,u.z)
for(s=m.d.gu(),s=s.gm(s);s.k();){q=s.gl()
l.j(0,q.a,k.$1(q.b))}return A.av(m.f,m.e,null,l,t,r)}}
A.hv.prototype={
$1(a){var t=this,s=t.b,r=t.a,q=s?r.c:r.b,p=s?r.b:r.c
if(q){s=t.c.c
s=s.a+s.c-a.c}else s=a.a
if(p){r=t.c.c
r=r.b+r.d-a.d}else r=a.b
return new A.m(s,r,s+(a.c-a.a),r+(a.d-a.b))},
$S:4}
A.aP.prototype={
gak(){return!0},
W(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6={},a7=a5.b,a8=!0
if(a7.gp(0)!==0){t=a9.a.a
if(a7.P(0,B.a.ga1(t)))if(B.a.P(t,a5.c.gbs())){a8=a5.d
a8=a8!=null&&!a7.a.B(0,a8)}}if(a8)throw A.h(A.z("Invalid regional layout selection or positions"))
a8=a5.c
if(a8.gG().H(0,new A.hA()))throw A.h(A.z("Invalid fixed positions"))
for(t=a9.a,s=t.c,r=s.length,q=a7.ga1(a7),p=0;p<r;++p){o=s[p].a
n=t.ar(o)
if(n.H(0,q)&&!a7.ca(n))throw A.h(A.z("Region splits container "+o))}s=a9.b
r=a9.e
m=a5.a.aa(A.cc(t.cj(a7),a9.d,a9.c,a9.f,s,r))
l=new A.hx(a5,a9)
k=l.$1(a8)
q=m.b
j=l.$1(q)
o=a5.d
i=o==null
if(i)h=new A.a(k.a,k.b).Y(0,new A.a(j.a,j.b))
else{g=a8.h(0,o)
g.toString
o=q.h(0,o)
o.toString
h=g.Y(0,o)}a6.a=h
o=A.f([],u.T)
for(t=t.a,g=t.length,a7=a7.a,p=0;p<g;++p){f=t[p]
if(!a7.B(0,f)){e=a8.h(0,f)
e.toString
d=s.h(0,f)
c=e.a
e=e.b
o.push(new A.m(c-r,e-r,c+d.a+r,e+d.b+r))}}b=new A.hH(a5,m,a9,o)
if(!b.$1(a6.a)){if(!i)throw A.h(A.cs("Anchored region conflicts with fixed nodes"))
a7=u.V
a=A.aq([a6.a.a],a7)
a0=A.aq([a6.a.b],a7)
for(t=o.length,i=j.c,g=j.a,e=u.n,d=j.d,c=j.b,p=0;p<o.length;o.length===t||(0,A.n)(o),++p){a1=o[p]
a.q(0,A.f([a1.a-i,a1.c-g],e))
a0.q(0,A.f([a1.b-d,a1.d-c],e))}a2=A.r(a,a.$ti.c)
B.a.M(a2,new A.hB(a6))
a3=A.r(a0,a0.$ti.c)
B.a.M(a3,new A.hC(a6))
a7=A.f([new A.a(B.a.N(o,k.c,new A.hD(),a7)-g+r,k.b-c)],u.g)
for(t=A.j1(a2,0,A.jf(32,"count",u.S),A.t(a2).c),r=t.$ti,t=new A.N(t,t.gp(0),r.i("N<v.E>")),o=A.t(a3),i=o.c,o=o.i("a_<1>"),g=o.i("N<v.E>"),e=o.i("v.E"),r=r.i("v.E");t.k();){d=t.d
if(d==null)d=r.a(d)
c=new A.a_(a3,0,32,o)
c.a7(a3,0,32,i)
c=new A.N(c,c.gp(0),g)
while(c.k()){a4=c.d
a7.push(new A.a(d,a4==null?e.a(a4):a4))}}B.a.M(a7,new A.hE(a6))
a6.a=B.a.ci(a7,b,new A.hF())}a7=u.N
a8=A.d8(a8,a7,u.H)
for(t=q.gu(),t=t.gm(t);t.k();){r=t.gl()
q=r.a
r=r.b
o=a6.a
a8.j(0,q,new A.a(r.a+o.a,r.b+o.b))}t=A.ce(m.e,a7)
r=a5.f
q=r.$ti
t.q(0,new A.C(r,q.i("q(1)").a(new A.hG(a5,a9)),q.i("C<1>")))
a7=A.d8(a5.e,a7,u.z)
for(r=m.d.gu(),r=r.gm(r);r.k();){q=r.gl()
a7.j(0,q.a,q.b.aE(a6.a))}return A.av(m.f,t,null,a7,a8,s)}}
A.hA.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:2}
A.hx.prototype={
$1(a){var t=this.a.b,s=t.$ti
return new A.aY(t,s.i("m(1)").a(new A.hy(u.fK.a(a),this.b)),s.i("aY<1,m>")).R(0,new A.hz())},
$S:76}
A.hy.prototype={
$1(a){var t,s,r
A.u(a)
t=this.a.h(0,a)
t.toString
s=this.b.b.h(0,a)
r=t.a
t=t.b
return new A.m(r,t,r+s.a,t+s.b)},
$S:43}
A.hz.prototype={
$2(a,b){var t=u.z
return t.a(a).aj(t.a(b))},
$S:15}
A.hH.prototype={
$1(a){var t=this
return t.a.b.P(0,new A.hI(t.b,t.c,u.H.a(a),t.d))},
$S:2}
A.hI.prototype={
$1(a){var t,s,r,q=this
A.u(a)
t=q.a.b.h(0,a)
t.toString
s=q.b.b.h(0,a)
r=t.a
t=t.b
return!B.a.H(q.d,new A.m(r,t,r+s.a,t+s.b).aE(q.c).gap())},
$S:0}
A.hB.prototype={
$2(a,b){var t
A.Q(a)
A.Q(b)
t=this.a.a.a
return B.d.E(Math.abs(a-t),Math.abs(b-t))},
$S:13}
A.hC.prototype={
$2(a,b){var t
A.Q(a)
A.Q(b)
t=this.a.a.b
return B.d.E(Math.abs(a-t),Math.abs(b-t))},
$S:13}
A.hD.prototype={
$2(a,b){return Math.max(A.Q(a),u.z.a(b).c)},
$S:45}
A.hE.prototype={
$2(a,b){var t=u.H
t.a(a)
t.a(b)
t=this.a.a
return B.d.E(a.Y(0,t).gaT(),b.Y(0,t).gaT())},
$S:46}
A.hF.prototype={
$0(){return A.ak(A.cs("No free regional placement"))},
$S:47}
A.hG.prototype={
$1(a){return B.a.H(this.b.a.b,new A.hw(this.a,A.u(a)))},
$S:0}
A.hw.prototype={
$1(a){var t
u.p.a(a)
if(a.a===this.b){t=this.a.b.a
t=!t.B(0,a.b)||!t.B(0,a.c)}else t=!1
return t},
$S:8}
A.bp.prototype={
cC(){var t=this
if(B.a.H(A.f([t.a,t.b,t.c,t.d],u.n),new A.hV()))throw A.h(A.z("Reservations must be finite and nonnegative"))}}
A.hV.prototype={
$1(a){A.Q(a)
return!isFinite(a)||a<0},
$S:14}
A.bM.prototype={
ah(){return"RoutingSpaceConflict."+this.b}}
A.aQ.prototype={
gak(){return!0},
W(b6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=b3.b,b5=!0
if(isFinite(b4))if(!(b4<0)){b4=b3.c
b4=!isFinite(b4)||b4<0}else b4=b5
else b4=b5
if(b4)throw A.h(A.z("Invalid routing space settings"))
b4=b6.a
b5=b4.a
t=A.fI(b5,A.t(b5).c)
s=b4.b
r=A.t(s)
q=new A.G(s,r.i("d(1)").a(new A.hN()),r.i("G<1,d>")).b_(0)
s=b3.d
if(!s.gD().P(0,t.ga1(t))||!b3.e.gD().P(0,q.ga1(q)))throw A.h(A.z("Unknown routing reservation owner"))
for(r=s.gG(),r=r.gm(r);r.k();)r.gl().cC()
for(r=b3.e.gG(),r=r.gm(r);r.k();){p=r.gl()
for(o=p.length,n=0;n<o;++n){m=p[n]
l=m.a
if(isFinite(l)){k=m.b
l=!isFinite(k)||l<0||k<0}else l=!0
if(l)throw A.h(A.z("Invalid reserved label size"))}}r=b6.c
p=r!==B.c
j=!p||r===B.e
o=u.N
i=A.j(o,u.W)
h=A.j(o,u.Y)
for(l=b5.length,k=b6.b,g=b4.d,f=b4.e,e=b3.c,d=r===B.e,n=0;n<l;++n){c=b5[n]
b=s.h(0,c)
if(b==null)b=B.ao
a=new A.hS(b3,j)
a0=g.h(0,c)
a0.toString
a1=f.h(0,c)
a1.toString
a2=a.$1(J.at(a0,new A.hO(),o))
a3=a.$1(J.at(a1,new A.hP(),o))
a1=Math.max(a0.length,a1.length)
a=!p||d?k.h(0,c).a:k.h(0,c).b
a4=Math.max(0,(a1-1)*e-a)/2
a=j?a4:a2
a=b.a+a
a0=j?a4:a3
a0=b.c+a0
a1=j?a2:a4
a1=b.b+a1
a5=j?a3:a4
a5=b.d+a5
i.j(0,c,new A.bp(a,a1,a0,a5))
m=k.h(0,c)
h.j(0,c,new A.ab(m.a+a+a0,m.b+a1+a5))}a6=b3.a.aa(A.cc(b4,b6.d,r,b6.f,h,b6.e))
b4=A.j(o,u.H)
for(b5=a6.b,s=b5.gu(),s=s.gm(s);s.k();){r=s.gl()
p=r.a
r=r.b
b4.j(0,p,new A.a(r.a+i.h(0,p).a,r.b+i.h(0,p).b))}s=u.s
a7=A.f([],s)
r=b5.gD()
a8=A.r(r,A.l(r).i("i.E"))
B.a.M(a8,new A.hQ(a6))
a9=A.f([],s)
for(s=a8.length,r=u.bB,n=0;n<a8.length;a8.length===s||(0,A.n)(a8),++n){c=a8[n]
p=b5.h(0,c)
p.toString
l=h.h(0,c)
g=p.a
p=p.b
b0=new A.m(g,p,g+l.a,p+l.b)
l=r.a(new A.hR(a6,h,b0))
a9.$flags&1&&A.as(a9,16)
B.a.bX(a9,l,!0)
for(p=a9.length,b1=0;b1<a9.length;a9.length===p||(0,A.n)(a9),++b1){b2=a9[b1]
l=b5.h(0,b2)
l.toString
g=h.h(0,b2)
f=l.a
l=l.b
if(b0.ab(new A.m(f,l,f+g.a,l+g.b)))B.a.n(a7,b2+"/"+c)}B.a.n(a9,c)}if(a7.length!==0&&b3.f===B.T)throw A.h(A.cs("Placement violates reserved routing space: "+B.a.cu(a7,8).an(0,", ")))
b5=A.r(a6.f,o)
s=a7.length
if(s!==0)b5.push(""+s+" routing envelopes overlap")
return A.av(b5,a6.e,null,a6.d,b4,k)}}
A.hN.prototype={
$1(a){return u.p.a(a).a},
$S:3}
A.hS.prototype={
$1(a){var t,s,r,q,p,o,n,m,l
u.cs.a(a)
for(t=a.$ti,s=new A.N(a,a.gp(0),t.i("N<v.E>")),r=this.a,q=this.b,p=u.V,o=r.e,t=t.i("v.E"),n=0;s.k();){m=s.d
l=o.h(0,m==null?t.a(m):m)
if(l==null)l=B.ag
n=Math.max(n,J.dF(l,0,new A.hT(r,q),p))}return r.b+n/2},
$S:49}
A.hT.prototype={
$2(a,b){A.Q(a)
u.Y.a(b)
return a+(this.b?b.b:b.a)+this.a.c},
$S:16}
A.hO.prototype={
$1(a){return u.p.a(a).a},
$S:3}
A.hP.prototype={
$1(a){return u.p.a(a).a},
$S:3}
A.hQ.prototype={
$2(a,b){var t
A.u(a)
A.u(b)
t=this.a.b
return B.d.E(t.h(0,a).a,t.h(0,b).a)},
$S:10}
A.hR.prototype={
$1(a){var t
A.u(a)
t=this.a.b.h(0,a)
t.toString
return t.a+this.b.h(0,a).a<=this.c.a},
$S:0}
A.aR.prototype={
W(c6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this.a
if(c5<1)throw A.h(A.bE(c5,"leafColumns","Must be positive"))
t=c6.a
s=t.d
if(s.gG().H(0,new A.hY()))throw A.h(A.z("TreeLayout requires at most one parent per node."))
r=t.b0()
q=u.N
p=u.S
o=A.j(q,p)
n=u.V
m=A.j(q,n)
l=A.j(q,u.a0)
for(k=A.t(r),j=k.i("W<1>"),i=new A.W(r,j),i=new A.N(i,i.gp(0),j.i("N<v.E>")),h=c6.b,g=c6.c,f=c6.e,e=t.e,j=j.i("v.E"),d=g===B.e;i.k();){c=i.d
if(c==null)c=j.a(c)
b=e.h(0,c)
b.toString
b=J.at(b,new A.hZ(),q)
a=A.r(b,b.$ti.i("v.E"))
a0=A.j(q,n)
if(a.length!==0&&B.a.P(a,new A.i_(t))){b=a.length
a1=Math.min(c5,b)
a2=B.d.c6(b/a1)
a3=A.aw(a1,0,!1,n)
for(a4=0;a4<a.length;++a4){b=B.b.a3(a4,a1)
if(!(b>=0&&b<a1))return A.c(a3,b)
a5=a3[b]
a6=a[a4]
a6=g===B.c||d?h.h(0,a6).a:h.h(0,a6).b
B.a.j(a3,b,Math.max(a5,a6))}for(a7=0,a8=0;a8<a2;){for(b=a8*a1,++a8,a9=0,b0=0;b0<a1;++b0){a4=b+b0
a5=a.length
if(a4<a5){if(!(a4>=0))return A.c(a,a4)
a0.j(0,a[a4],a9)
if(!(a4<a.length))return A.c(a,a4)
o.j(0,a[a4],a8)}a9+=a3[b0]+f}a7=a9-f}}else{for(b=a.length,a7=0,b1=0;a5=a.length,b1<a5;a.length===b||(0,A.n)(a),++b1){b2=a[b1]
a0.j(0,b2,a7)
o.j(0,b2,1)
a5=m.h(0,b2)
a5.toString
a7+=a5+f}if(a5!==0)a7-=f}b=g===B.c||d?h.h(0,c).a:h.h(0,c).b
b3=Math.max(b,a7)
l.j(0,c,a0.ao(0,new A.i0((b3-a7)/2),q,n))
m.j(0,c,b3)}b4=A.j(q,n)
for(c5=k.i("q(1)").a(new A.i1(t)),j=B.a.gm(r),k=new A.a8(j,c5,k.i("a8<1>")),b5=0;k.k();){c5=j.gl()
b4.j(0,c5,b5)
c5=m.h(0,c5)
c5.toString
b5+=c5+f}b6=A.j(q,p)
b7=A.j(p,n)
for(c5=r.length,k=u.p,b1=0;b1<r.length;r.length===c5||(0,A.n)(r),++b1){b8=r[b1]
j=s.h(0,b8)
j.toString
j=A.jz(j,k)
b9=j==null?null:j.b
if(b9==null)c0=0
else{j=b6.h(0,b9)
j.toString
i=o.h(0,b8)
i.toString
c0=j+i}b6.j(0,b8,c0)
j=b7.h(0,c0)
if(j==null)j=0
i=g===B.c||d?h.h(0,b8).b:h.h(0,b8).a
b7.j(0,c0,Math.max(j,i))}c1=A.j(p,n)
c5=b7.$ti.i("L<1>")
c5=A.r(new A.L(b7,c5),c5.i("i.E"))
B.a.U(c5)
s=c5.length
p=c6.f
c2=0
b1=0
for(;b1<c5.length;c5.length===s||(0,A.n)(c5),++b1){c0=c5[b1]
c1.j(0,c0,c2)
n=b7.h(0,c0)
n.toString
c2+=n+p}c3=A.j(q,u.H)
for(c5=r.length,s=c6.d,b1=0;b1<r.length;r.length===c5||(0,A.n)(r),++b1){b8=r[b1]
q=b4.h(0,b8)
q.toString
p=m.h(0,b8)
p.toString
n=g!==B.c
p=q+(p-(!n||d?h.h(0,b8).a:h.h(0,b8).b))/2
k=c1.h(0,b6.h(0,b8))
k.toString
j=b7.h(0,b6.h(0,b8))
j.toString
k+=(j-(!n||d?h.h(0,b8).b:h.h(0,b8).a))*s.c
c3.j(0,b8,!n||d?new A.a(p,k):new A.a(k,p))
for(p=l.h(0,b8),p=new A.ag(p,p.r,p.e,A.l(p).i("ag<1,2>"));p.k();){c4=p.d
b4.j(0,c4.a,q+c4.b)}}return A.av(B.l,B.i,null,B.j,c3,h)}}
A.hY.prototype={
$1(a){return u.j.a(a).length>1},
$S:29}
A.hZ.prototype={
$1(a){return u.p.a(a).c},
$S:3}
A.i_.prototype={
$1(a){var t=this.a.e.h(0,A.u(a))
t.toString
return J.cO(t)},
$S:0}
A.i0.prototype={
$2(a,b){return new A.A(A.u(a),A.Q(b)+this.a,u.fm)},
$S:42}
A.i1.prototype={
$1(a){var t=this.a.d.h(0,A.u(a))
t.toString
return J.cO(t)},
$S:0}
A.iJ.prototype={
$1(a){var t,s
A.u(a)
t=this.a
s=this.b
if(t.h(0,a).length>s){t=t.h(0,a)
if(!(s<t.length))return A.c(t,s)
s=t[s].J(0,this.c)
t=s}else t=!1
return t},
$S:0}
A.iK.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gO().b<t.b:a.gO().a<t.a},
$S:1}
A.iL.prototype={
$1(a){var t,s,r=this
A.u(a)
t=A.f([r.a,r.b],u.g)
s=A.r(r.c,u.z)
B.a.q(s,r.d.h(0,a).c)
return A.aE(t,s)},
$S:0}
A.iM.prototype={
$1(a){var t,s,r=this
A.u(a)
if(r.a.h(0,a).b){t=r.b.h(0,a)
t.toString
s=A.r(r.c,u.z)
B.a.q(s,r.d.h(0,a).c)
t=A.aE(t,s)}else t=!1
return t},
$S:0}
A.dH.prototype={}
A.dI.prototype={
$1(a){return A.a5(u.i.a(a),u.H)},
$S:20}
A.dJ.prototype={}
A.dK.prototype={
bB(d0,d1,d2,d3,d4,d5,d6,d7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this
u.fv.a(d7)
u.fK.a(d6)
u.q.a(d0)
u.v.a(d1)
t=c9.a
s=!0
if(isFinite(t))if(!(t<0)){s=c9.b
if(s!=null)s=!isFinite(s)||s<0||s>1
else s=!1
s=s||d7.gv(d7)}if(s)throw A.h(A.z("Invalid branch routing request"))
r=d2===B.c||d2===B.e
if(d7.gG().P(0,new A.dM(r,d4))){q=new A.dR(r)
p=new A.dV(q)
t=q.$1(d3)
s=p.$1(d4)
o=u.N
n=A.j(o,u.z)
for(m=d7.gu(),m=m.gm(m);m.k();){l=m.gl()
n.j(0,l.a,p.$1(l.b))}m=u.H
l=A.j(o,m)
for(k=d6.gu(),k=k.gm(k);k.k();){j=k.gl()
l.j(0,j.a,q.$1(j.b))}k=A.t(d0)
j=k.i("G<1,m>")
k=A.r(new A.G(d0,k.i("m(1)").a(p),j),j.i("v.E"))
j=A.t(d1)
i=j.i("G<1,k<a>>")
j=A.r(new A.G(d1,j.i("k<a>(1)").a(new A.dN(q)),i),i.i("v.E"))
h=c9.bB(k,j,d2,t,s,d5,l,n)
t=h.a
s=A.t(t)
n=s.i("G<1,a>")
t=A.r(new A.G(t,s.i("a(1)").a(q),n),n.i("v.E"))
s=h.b
n=A.t(s)
l=n.i("G<1,a>")
s=A.r(new A.G(s,n.i("a(1)").a(q),l),l.i("v.E"))
n=u.i
l=A.j(o,n)
for(k=h.c.gu(),k=k.gm(k);k.k();){j=k.gl()
i=j.a
j=J.at(j.b,q,m)
j=A.r(j,j.$ti.i("v.E"))
l.j(0,i,j)}o=A.j(o,n)
for(n=h.d.gu(),n=n.gm(n);n.k();){k=n.gl()
j=k.a
k=J.at(k.b,q,m)
k=A.r(k,k.$ti.i("v.E"))
o.j(0,j,k)}return A.iT(h.e,l,s,o,t)}g=new A.dP(r)
f=new A.dS(r)
e=new A.dU(r)
d=new A.dT(r)
c=new A.dQ(r)
s=u.N
o=u.H
n=A.j(s,o)
for(m=d7.gu(),m=m.gm(m);m.k();){l=m.gl()
k=l.a
j=d6.h(0,k)
if(j==null){l=l.b
j=l.a
i=l.b
l=r?new A.a((j+l.c)/2,i):new A.a(j,(i+l.d)/2)}else l=j
n.j(0,k,l)}m=f.$1(d3)
l=c.$1(d4)
b=Math.max(A.bX(m),A.bX(l))
l=n.$ti.i("D<2>")
m=u.V
k=l.i("e(i.E)")
j=l.i("i.E")
a=A.aB(new A.D(n,l),k.a(f),j,m).R(0,B.n)
a0=Math.min(t,Math.max(0,a-b)/2)
a1=b+a0
a2=a-a0
i=a2>=a1
if(i&&c9.b!=null){a3=c9.b
a3.toString
a4=a1+(a2-a1)*a3}else a4=a1
a3=u.n
a5=A.f([g.$1(d3)],a3)
k.a(g)
B.a.q(a5,A.aB(new A.D(n,l),g,j,m))
a6=B.a.R(a5,B.n)
a5=A.f([g.$1(d3)],a3)
B.a.q(a5,A.aB(new A.D(n,l),g,j,m))
a7=B.a.R(a5,B.u)
a8=A.aq([a4],m)
if(i){a8.q(0,A.f([a1,a2],a3))
for(m=d0.length,a9=0;a9<d0.length;d0.length===m||(0,A.n)(d0),++a9){p=d0[a9]
l=d.$1(p)
if(typeof l!=="number")return l.Y()
k=c.$1(p)
if(typeof k!=="number")return k.ad()
k=[l-t,k+t]
b0=0
for(;b0<2;++b0){b1=k[b0]
if(b1>=a1&&b1<=a2)a8.n(0,b1)}}}b2=A.r(a8,a8.$ti.c)
B.a.M(b2,new A.dO(a4))
b3=new A.dL(d0)
t=b2.length
m=u.g
a9=0
for(;;){if(!(a9<b2.length)){b4=a4
b5=!1
break}b6=b2[a9]
b7=A.f([d3,e.$2(g.$1(d3),b6)],m)
b8=A.f([e.$2(a6,b6),e.$2(a7,b6)],m)
if(b3.$1(b7)&&b3.$1(b8)){b4=b6
b5=!0
break}b2.length===t||(0,A.n)(b2);++a9}b9=null
if(!b5){t=b2.length
l=d3.a
k=d3.b
j=l+0
i=k+0
a9=0
for(;;){if(!(a9<b2.length)){b5=!1
break}A:{b6=b2[a9]
c0=e.$2(g.$1(d3),b6)
if(!b3.$1(A.f([e.$2(a6,b6),e.$2(a7,b6)],m)))break A
a3=c0.a
a5=c0.b
c1=d5.a4(new A.af(new A.m(l,k,j,i),new A.m(a3,a5,a3+0,a5+0),d2,!1,!1,0,0,1,0,1,d3,c0,d0,d1,B.f)).a
if(b3.$1(c1)){b9=c1
b4=b6
b5=!0
break}}b2.length===t||(0,A.n)(b2);++a9}}c2=e.$2(g.$1(d3),b4)
b7=b9==null?A.f([d3,c2],m):b9
b8=A.f([e.$2(a6,b4),e.$2(a7,b4)],m)
t=u.i
c3=A.j(s,t)
c4=A.j(s,t)
c5=A.j(s,u.k)
for(t=d7.gu(),t=t.gm(t);t.k();){s=t.gl()
m=s.a
l=n.h(0,m)
l.toString
c6=e.$2(g.$1(l),b4)
l=c6.a
k=c6.b
c5.j(0,m,new A.af(new A.m(l,k,l+0,k+0),s.b,d2,!1,!1,0,0,1,0,1,c6,n.h(0,m),d0,d1,B.f))}c7=d5.aq(c5)
for(t=d7.gu(),t=t.gm(t),s=c2.a,m=c2.b,c8=b5;t.k();){l=t.gl().a
k=n.h(0,l)
k.toString
c6=e.$2(g.$1(k),b4)
k=c7.h(0,l).a
c3.j(0,l,k)
j=A.r(b7,o)
if(!(s===c6.a&&m===c6.b))j.push(c6)
i=A.t(k)
a3=new A.a_(k,1,null,i.i("a_<1>"))
a3.a7(k,1,null,i.c)
B.a.q(j,a3)
c4.j(0,l,j)
c8=c8&&b3.$1(k)}return A.iT(c8,c3,b8,c4,b7)}}
A.dM.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gO().b<t.gO().b:a.gO().a<t.gO().a},
$S:1}
A.dR.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
s=a.b
return this.a?new A.a(t,-s):new A.a(-t,s)},
$S:33}
A.dV.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return A.cp(t.$1(new A.a(a.a,a.b)),t.$1(new A.a(a.c,a.d)))},
$S:4}
A.dN.prototype={
$1(a){var t=J.at(u.i.a(a),this.a,u.H)
t=A.r(t,t.$ti.i("v.E"))
return t},
$S:20}
A.dP.prototype={
$1(a){u.H.a(a)
return this.a?a.a:a.b},
$S:5}
A.dS.prototype={
$1(a){u.H.a(a)
return this.a?a.b:a.a},
$S:5}
A.dU.prototype={
$2(a,b){return this.a?new A.a(a,b):new A.a(b,a)},
$S:53}
A.dT.prototype={
$1(a){return this.a?a.b:a.a},
$S:34}
A.dQ.prototype={
$1(a){return this.a?a.d:a.c},
$S:34}
A.dO.prototype={
$2(a,b){var t,s
A.Q(a)
A.Q(b)
t=this.a
s=B.d.E(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.d.E(a,b)},
$S:13}
A.dL.prototype={
$1(a){return A.aE(u.i.a(a),this.a)},
$S:35}
A.b1.prototype={
ah(){return"PortSide."+this.b}}
A.af.prototype={
b1(a){var t,s=this
u.v.a(a)
t=A.r(s.at,u.i)
B.a.q(t,a)
return new A.af(s.a,s.b,s.c,s.d,s.e,s.f,s.r,s.w,s.x,s.y,s.z,s.Q,s.as,t,s.ax)}}
A.a3.prototype={}
A.bj.prototype={
gaB(){return 12},
aq(a){var t,s,r,q,p,o,n
u.x.a(a)
t=A.j(u.N,u.M)
s=A.f([],u.t)
r=A.l(a).i("L<1>")
r=A.r(new A.L(a,r),r.i("i.E"))
B.a.U(r)
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.n)(r),++p){o=r[p]
n=this.a4(a.h(0,o).b1(s))
t.j(0,o,n)
B.a.n(s,n.a)}return t}}
A.dr.prototype={
ac(a){var t,s
if(a.d)return B.P.ac(a)
t=a.z
if(t==null)t=A.ir(a,a.a,!0,this.a)
s=a.Q
return new A.X(t,s==null?A.ir(a,a.b,!1,this.a):s)},
a4(a){var t,s
if(a.d)return B.P.a4(a)
t=this.ac(a)
s=A.f([t.a],u.g)
B.a.q(s,a.ax)
s.push(t.b)
return new A.a3(A.a5(s,u.H),!1)}}
A.bL.prototype={
gaB(){return this.a},
bq(){var t,s=this,r=!0
if(s.at>=0)if(s.ax>=0)if(s.ay>=0)if(s.ch>=0){t=s.a
if(isFinite(t))if(!(t<0))if(s.b>=1){t=s.c
if(isFinite(t))if(!(t<0)){t=s.r
if(isFinite(t))if(!(t<0)){t=s.d
if(isFinite(t))if(!(t<0)){t=s.e
if(isFinite(t))if(!(t<0)){t=s.f
if(isFinite(t))if(!(t<=0)){t=s.w
if(isFinite(t))if(!(t<0)){r=s.x
r=!isFinite(r)||r<=0}}}}}}}}if(r)throw A.h(A.z("Invalid routing settings"))},
aq(b6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=u.x
b5.a(b6)
b4.bq()
if(b4.Q||!b4.as)return b4.bS(b6,b4.b6(b6))
t=A.j(u.d6,u.S)
for(s=A.l(b6),r=new A.a4(b6,b6.r,b6.e,s.i("a4<2>"));r.k();){q=r.d
p=new A.X(q.a,q.b)
q=t.h(0,p)
t.j(0,p,(q==null?0:q)+1)}r=u.N
q=u.M
o=A.j(r,q)
for(n=[!0,!1],m=b4.a,l=u.T,k=u.z,j=u.D,i=u.H,h=s.i("L<1>"),g=h.i("i.E"),f=u.b7,e=0;e<2;++e){d=n[e]
c=A.j(f,b5)
b=A.r(new A.L(b6,h),g)
B.a.U(b)
a=b.length
a0=0
for(;a0<b.length;b.length===a||(0,A.n)(b),++a0){a1=b[a0]
a2=b6.h(0,a1)
a2.toString
a3=!0
if(!o.A(a1)){a4=a2.a
a5=a2.b
a6=t.h(0,new A.X(a4,a5))
a6.toString
if(a6<=1)if(a2.ax.length===0)if(!a2.d)if(!a2.e){a3=a2.c
a3=(a3===B.c||a3===B.e?(a5.b+a5.d)/2<(a4.b+a4.d)/2:(a5.a+a5.c)/2<(a4.a+a4.c)/2)||a2.z!=null||a2.Q!=null}}if(a3)continue
a3=d?a2.b:a2.a
c.Z(new A.X(a3,a2.c),new A.h9()).j(0,a1,a2)}for(b=new A.a4(c,c.r,c.e,c.$ti.i("a4<2>"));b.k();){a=b.d
if(a.gp(a)<2)continue
a2=a.gG()
a2=a2.gF(a2).c
a7=a2===B.c||a2===B.e
a8=new A.hb(a7)
a2=A.j(r,j)
for(a3=a.gu(),a3=a3.gm(a3);a3.k();){a4=a3.gl()
a5=a4.a
a4=a4.b
a6=a4.a
a6=a8.$1(a7?new A.a((a6.a+a6.c)/2,a6.d):new A.a(a6.c,(a6.b+a6.d)/2))
a4=a4.b
a2.j(0,a5,new A.X(a6,a8.$1(a7?new A.a((a4.a+a4.c)/2,a4.b):new A.a(a4.a,(a4.b+a4.d)/2))))}a3=A.bb(k)
for(a=a.gG(),a=a.gm(a);a.k();){a4=a.gl()
for(a5=A.f([a4.a,a4.b],l),B.a.q(a5,a4.as),a4=a5.length,a0=0;a0<a5.length;a5.length===a4||(0,A.n)(a5),++a0)a3.n(0,a5[a0])}a=a3.$ti
a4=a.i("aY<1,m>")
a=A.r(new A.aY(a3,a.i("m(1)").a(new A.hc(a7)),a4),a4.i("i.E"))
a9=A.mr(m,a2,a)
if(a9!=null)for(a=new A.ag(a9,a9.r,a9.e,A.l(a9).i("ag<1,2>"));a.k();){b0=a.d
a2=b0.a
a3=J.at(b0.b,a8,i)
a3=A.r(a3,a3.$ti.i("v.E"))
b1=A.ah(b4.aw(a3),!1,i)
b1.$flags=3
o.j(0,a2,new A.a3(b1,!0))}}}b5=A.j(r,u.k)
for(s=new A.K(b6,s.i("K<1,2>")).gm(0),n=o.$ti,m=n.i("D<2>"),l=u.i,k=m.i("k<a>(i.E)"),j=m.i("i.E");s.k();){b0=s.d
i=b0.a
if(!o.A(i)){f=b0.b
b=A.aB(new A.D(o,m),k.a(new A.ha()),j,l)
b=A.r(b,A.l(b).i("i.E"))
b5.j(0,i,f.b1(b))}}s=n.i("L<1>")
b2=A.ce(new A.L(o,s),s.i("i.E"))
o.q(0,b4.b6(b5))
b3=b4.be(b6,o,b2)
q=A.j(r,q)
b5=A.r(new A.L(b6,h),g)
B.a.U(b5)
s=b5.length
e=0
for(;e<b5.length;b5.length===s||(0,A.n)(b5),++e){a1=b5[e]
r=b3.h(0,a1)
r.toString
q.j(0,a1,r)}return q},
be(a8,a9,b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=this
u.x.a(a8)
u.aB.a(a9)
u.C.a(b0)
t=u.i
s=A.bb(t)
for(r=A.l(a8),q=new A.a4(a8,a8.r,a8.e,r.i("a4<2>"));q.k();)for(p=q.d.at,o=p.length,n=0;n<p.length;p.length===o||(0,A.n)(p),++n)s.n(0,t.a(p[n]))
m=s.N(0,0,new A.fM(),u.S)
l=new A.fP()
t=l.$1(new A.D(a9,A.l(a9).i("D<2>")))
if(typeof t!=="number")return A.bY(t)
q=a7.ch
if(m+t>q||a8.a>a7.ay||a7.at===0||a7.ax===0)return a9
k=A.d8(a9,u.N,u.M)
j=new A.fN(a7,s,k)
i=j.$0()
t=r.i("L<1>")
h=A.r(new A.L(a8,t),t.i("i.E"))
B.a.U(h)
for(t=a7.at,s=A.l(k),r=s.i("D<2>"),s=s.i("ag<1,2>"),p=u.t,o=a7.ax,g=A.t(h).i("W<1>"),f=0,e=0;e<t;++e){d=J.S((e&1)===0?new A.W(h,g):h)
c=!1
while(d.k()){b=d.gl()
if(b0.B(0,b))continue
a=f+1
if(f>=o)return k
a0=k.h(0,b)
a0.toString
a1=a8.h(0,b)
a1.toString
a2=A.f([],p)
for(a3=new A.ag(k,k.r,k.e,s);a3.k();){a4=a3.d
if(a4.a!==b)a2.push(a4.b.a)}a5=a7.a4(a1.b1(a2))
if(!a5.b){f=a
continue}k.j(0,b,a5)
a1=l.$1(new A.D(k,r))
if(typeof a1!=="number")return A.bY(a1)
if(m+a1>q){k.j(0,b,a0)
f=a
continue}a6=j.$0()
if(!a0.b||a6<i-1e-7){i=a6
c=!0}else k.j(0,b,a0)
f=a}if(!c)break}return k},
bS(a,b){return this.be(a,b,B.i)},
ac(a){var t,s,r,q,p=this,o=a.ax
if(o.length!==0){t=B.a.gF(o)
s=B.a.gT(o)
o=a.c
return new A.X(p.ac(new A.af(a.a,A.hu(t,0,0),o,!1,!1,0,a.r,a.w,0,1,a.z,t,B.z,B.y,B.f)).a,p.ac(new A.af(A.hu(s,0,0),a.b,o,!1,!1,0,0,1,a.x,a.y,s,a.Q,B.z,B.y,B.f)).b)}if(a.d){o=a.z
if(o==null)o=A.it(a.a,p.z)
r=a.Q
if(r==null){switch(p.z.a){case 1:r=B.B
break
case 3:r=B.R
break
case 0:r=B.S
break
case 2:r=B.t
break
default:r=null}r=A.it(a.a,r)}return new A.X(o,r)}q=p.y
if(q==null){o=a.c
q=o===B.c||o===B.e?B.t:B.B}o=a.z
if(o==null){o=a.a
o=a.e?A.it(o,q):A.ir(a,o,!0,p.Q)}r=a.Q
if(r==null){r=a.b
r=a.e?A.it(r,q):A.ir(a,r,!1,p.Q)}return new A.X(o,r)},
a4(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null
b0.bq()
t=b2.ax
if(t.length!==0){if(B.a.H(t,new A.hd()))throw A.h(A.z("Invalid waypoints"))
s=A.f([],u.g)
for(r=b2.c,q=b2.r,p=b2.w,o=b2.x,n=b2.y,m=b2.a,l=b2.b,k=u.T,j=b2.as,i=b2.at,h=b2.z,g=b2.Q,f=!0,e=0;d=t.length,e<=d;++e){if(e===0)c=b1
else{b=e-1
if(!(b>=0))return A.c(t,b)
c=t[b]}if(e===d)a=b1
else{if(!(e<d))return A.c(t,e)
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
a2=A.f([m,l],k)
B.a.q(a2,j)
a3=b0.a4(new A.af(b,a1,r,!1,!1,0,q,p,o,n,d,a0,a2,i,B.f))
f=f&&a3.b
d=a3.a
if(!(s.length===0)){b=A.t(d)
a0=new A.a_(d,1,b1,b.i("a_<1>"))
a0.a7(d,1,b1,b.c)
d=a0}B.a.q(s,d)}return new A.a3(A.a5(s,u.H),f)}t=b2.f*b0.w
if(b2.d){a4=b0.x+t
a5=b2.a
a6=b0.ac(b2)
c=a6.a
a=a6.b
switch(b0.z.a){case 1:t=a5.c+a4
r=a5.d+a4
r=A.f([new A.a(t,c.b),new A.a(t,r),new A.a(a.a,r)],u.g)
t=r
break
case 3:t=a5.d+a4
r=a5.a-a4
r=A.f([new A.a(c.a,t),new A.a(r,t),new A.a(r,a.b)],u.g)
t=r
break
case 0:t=a5.a-a4
r=a5.b-a4
r=A.f([new A.a(t,c.b),new A.a(t,r),new A.a(a.a,r)],u.g)
t=r
break
case 2:t=a5.b-a4
r=a5.c+a4
r=A.f([new A.a(c.a,t),new A.a(r,t),new A.a(r,a.b)],u.g)
t=r
break
default:t=b1}r=A.f([c],u.g)
B.a.q(r,t)
r.push(a)
q=b2.c
a7=A.is(c,a5,q,!0)
a8=A.is(a,a5,q,!1)
q=new A.he()
p=!1
if(q.$2(B.a.gF(t).Y(0,c),a7))if(q.$2(B.a.gT(t).Y(0,a),a8)){t=A.f([a5],u.T)
B.a.q(t,b2.as)
t=A.aE(r,t)}else t=p
else t=p
if(t)return new A.a3(A.a5(r,u.H),!0)
t=A.f([a5],u.T)
B.a.q(t,b2.as)
return b0.bk(c,a,a7,a8,a4,t,b2.at)}a9=b0.ac(b2)
c=a9.a
a=a9.b
r=b2.a
q=b2.c
a7=A.is(c,r,q,!0)
p=b2.b
a8=A.is(a,p,q,!1)
q=A.f([],u.T)
if(!r.gv(0))q.push(r)
if(!p.gv(0))q.push(p)
B.a.q(q,b2.as)
return b0.bk(c,a,a7,a8,b0.a+t,q,b2.at)},
bk(a6,a7,a8,a9,b0,b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this
u.q.a(b1)
u.v.a(b2)
for(t=a5.a,t=A.aq([t,t/2,t/4,Math.min(2,t),0],u.V),t=A.dB(t,t.r,t.$ti.c),s=u.g,r=a9.a,q=-r,p=a9.b,o=-p,n=A.t(b1),m=n.i("m(1)"),n=n.i("G<1,m>"),l=n.i("v.E"),k=a7.a,j=a6.a,i=k-j,h=a7.b,g=a6.b,f=h-g,f=i*i+f*f,i=a8.a,e=a8.b,d=t.$ti.c;t.k();){c=t.d
if(c==null)c=d.a(c)
b=Math.min(Math.sqrt(f)/3,Math.min(b0,Math.max(1,c+1)))
a=new A.a(j+i*b,g+e*b)
a0=new A.a(k+r*b,h+p*b)
if(!A.aE(A.f([a6,a],s),b1)||!A.aE(A.f([a0,a7],s),b1))continue
a1=A.r(new A.G(b1,m.a(new A.fR(c)),n),l)
a2=a5.bl(a,a0,a1,b2,new A.a(q,o),a8)
if(a2==null)a2=b2.length===0?null:a5.bl(a,a0,a1,B.y,new A.a(q,o),a8)
if(a2==null)continue
c=A.f([a6],s)
B.a.q(c,a2)
c.push(a7)
a3=a5.aw(c)
if(A.aE(a3,b1)){a4=A.ah(a3,!1,u.H)
a4.$flags=3
return new A.a3(a4,!0)}}return new A.a3(A.a5(A.f([a6,a7],s),u.H),!1)},
aw(a){var t,s,r,q,p,o,n,m,l,k,j
u.i.a(a)
t=A.f([],u.g)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.n)(a),++r){q=a[r]
if(t.length!==0){p=B.a.gT(t)
p=p.a===q.a&&p.b===q.b}else p=!1
if(p)continue
for(p=q.a,o=q.b;n=t.length,n>1;){m=t[n-2]
l=B.a.gT(t)
n=m.a
k=l.a
if(!(n===k&&k===p)){j=l.b
j=m.b===j&&j===o}else j=!0
if(j){j=l.b
j=(k-n)*(p-k)+(j-m.b)*(o-j)>=0
n=j}else n=!1
if(n){if(0>=t.length)return A.c(t,-1)
t.pop()}else break}B.a.n(t,q)}return t},
bl(c0,c1,c2,c3,c4,c5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=null
u.q.a(c2)
u.v.a(c3)
for(t=c2.length,s=0;s<c2.length;c2.length===t||(0,A.n)(c2),++s){r=new A.h8(c2[s])
if(r.$1(c0)||r.$1(c1))return b9}t=u.t
r=A.f([],t)
q=c0.a
p=c1.a
if(q===p||c0.b===c1.b)r.push(A.f([c0,c1],u.g))
o=c0.b
n=u.g
r.push(A.f([c0,new A.a(p,o),c1],n))
m=c1.b
r.push(A.f([c0,new A.a(q,m),c1],n))
for(l=r.length,k=b8.c,j=b8.f,i=b8.e,h=b8.d,g=b8.r,f=b9,e=f,d=1/0,s=0;s<r.length;r.length===l||(0,A.n)(r),++s){c=b8.aw(r[s])
if(c.length<2||!A.aE(c,c2))continue
b=new A.h6()
if(1>=c.length)return A.c(c,1)
a=c[1]
a0=c[0]
a0=b.$2(new A.a(a.a-a0.a,a.b-a0.b),c5)
if(typeof a0!=="number")return a0.ae()
if(!(a0<0)){a=B.a.gT(c)
a0=c.length
a1=a0-2
if(!(a1>=0))return A.c(c,a1)
a1=c[a1]
a1=b.$2(new A.a(a.a-a1.a,a.b-a1.b),c4)
if(typeof a1!=="number")return a1.ae()
a1=a1<0
a=a1}else a=!0
if(a)continue
if(e==null)e=A.j5(c3)
for(a2=0,a3=0,a4=1;a=c.length,a4<a;++a4){a=c[a4]
a0=a4-1
a1=c[a0]
a5=a.a-a1.a
a1=a.b-a1.b
a3+=Math.sqrt(a5*a5+a1*a1)
a1=c.length
if(!(a0<a1))return A.c(c,a0)
a0=c[a0]
if(!(a4<a1))return A.c(c,a4)
a2+=e.aS(a0,c[a4],c0,c1,g,h,i,j)}if(a2===0)return c
a6=a3+a2+(a-2)*k
if(a6<d){d=a6
f=c}}a7=q/2+p/2
a8=o/2+m/2
for(r=[A.f([c0,new A.a(q,a8),new A.a(p,a8),c1],n),A.f([c0,new A.a(a7,o),new A.a(a7,m),c1],n)],k=Math.abs(q-p)+Math.abs(o-m)+2*k,a9=d,s=0;s<2;++s){c=b8.aw(r[s])
if(c.length!==4||!A.aE(c,c2))continue
b=new A.h7()
if(1>=c.length)return A.c(c,1)
l=c[1]
l=b.$2(new A.a(l.a-q,l.b-o),c5)
if(typeof l!=="number")return l.ae()
if(!(l<0)){if(2>=c.length)return A.c(c,2)
l=c[2]
l=b.$2(new A.a(p-l.a,m-l.b),c4)
if(typeof l!=="number")return l.ae()
l=l<0}else l=!0
if(l)continue
if(e==null)e=A.j5(c3)
for(a2=0,a4=1;a4<c.length;++a4)a2+=e.aS(c[a4-1],c[a4],c0,c1,g,h,i,j)
a6=k+a2
if(a2===0&&a6<=d)return c
if(a6<a9){a9=a6
f=c}}b0=Math.max(32,Math.max(b8.a*2,j*3))
b1=A.cp(c0,c1)
r=b8.b
b2=new A.ij(r)
for(q=[b1.am(b0),b1.am(b0*4),null],p=A.t(c2),o=p.i("q(1)"),p=p.i("C<1>"),m=p.i("i.E"),s=0;s<3;++s){b3=q[s]
if(b2.a<=0)return b9
l=b3==null
if(l)b4=c2
else b4=A.r(new A.C(c2,o.a(b3.gap()),p),m)
if(l)b5=c3
else{k=A.f([],t)
for(i=c3.length,b6=0;b6<c3.length;c3.length===i||(0,A.n)(c3),++b6){c=c3[b6]
for(a4=1;a4<c.length;++a4){h=c[a4-1]
g=c[a4]
a=A.cp(h,g)
if(new A.m(a.a-j,a.b-j,a.c+j,a.d+j).ab(b3))k.push(A.f([h,g],n))}}b5=k}b7=b8.c_(c0,c1,b4,b5,b2,c4,f,l?b2.a:Math.max(1,B.b.V(r,4)),b3,c5,a9)
if(b7!=null)return b7}return b9},
c_(d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=u.q
d0.a(d3)
u.v.a(d4)
u.f_.a(d7)
t=d1.a
s=d2.a
r=u.V
q=A.aq([t,s],r)
p=d1.b
o=d2.b
n=A.aq([p,o],r)
for(m=d3.length,l=u.n,k=0;k<d3.length;d3.length===m||(0,A.n)(d3),++k){j=d3[k]
q.q(0,A.f([j.a,j.c],l))
n.q(0,A.f([j.b,j.d],l))}for(m=d4.length,i=c9.f,k=0;k<d4.length;d4.length===m||(0,A.n)(d4),++k){h=d4[k]
for(g=h.length,f=0;f<h.length;h.length===g||(0,A.n)(h),++f){e=h[f]
d=e.a
q.q(0,A.f([d-i,d,d+i],l))
d=e.b
n.q(0,A.f([d-i,d,d+i],l))}}c=A.j5(d4)
if(d9!=null){q.bc(q.$ti.i("q(1)").a(new A.fZ(d9)),!0)
n.bc(n.$ti.i("q(1)").a(new A.h_(d9)),!0)
q.q(0,A.f([d9.a,d9.c],l))
n.q(0,A.f([d9.b,d9.d],l))}b=A.r(q,q.$ti.c)
B.a.U(b)
a=A.r(n,n.$ti.c)
B.a.U(a)
a0=b.length
a1=B.a.al(a,p)*a0+B.a.al(b,t)
a2=B.a.al(a,o)*a0+B.a.al(b,s)
a3=new A.h5(b,a0,a)
a4=new A.h2(c9,d2)
t=u.S
a5=new A.h3(A.jy(t,r),a3,new A.fS(A.j(r,d0),d3,A.j(r,d0)),new A.h0(c9,c,d1,d2))
a6=a1*3
a7=a4.$2(a3.$1(a1),0)
d0=A.f([],u.eX)
a8=new A.ih(d0)
a8.n(0,new A.aD(a7,a7,a6))
t=A.jy(t,u.fZ)
a9=new A.ik(t)
a9.b3(a6,0,a6)
s=c9.c
r=u.dC
b0=0
for(;;){if(d0.length!==0){b1=b0+1
p=b0<d8&&d5.a>0
b0=b1}else p=!1
if(!p)break
A:{--d5.a
b2=a8.cq(0).c
if(!a9.c9(b2))break A
b3=B.b.V(b2,3)
b4=B.b.a3(b2,3)
if(b3===a2){h=A.f([d2],u.g)
for(b5=b2;b5!==a6;){b5=B.d.cv(t.h(0,B.b.V(b5,256)).b[B.b.a3(b5,256)])
B.a.n(h,a3.$1(B.b.V(b5,3)))}d0=u.gx
d0=A.r(new A.W(h,d0),d0.i("v.E"))
return d0}b6=B.b.aF(b3,a0)
b7=B.b.a3(b3,a0)
b8=a3.$1(b3)
b9=a9.bt(b2)
p=A.f([],r)
if(b7>0)p.push(b3-1)
if(b7+1<a0)p.push(b3+1)
if(b6>0)p.push(b3-a0)
if(b6+1<a.length)p.push(b3+a0)
o=p.length
m=b4!==0
l=b3===a1
i=b8.a
g=b8.b
k=0
for(;k<p.length;p.length===o||(0,A.n)(p),++k){c0=p[k]
c1=a3.$1(c0)
c2=new A.a(c1.a-i,c1.b-g)
c3=new A.h1()
d=!1
if(l)if(e0!=null){d=c3.$2(c2,e0)
if(typeof d!=="number")return d.ae()
d=d<0}if(d)continue
d=!1
if(c0===a2)if(d6!=null){d=c3.$2(c2,d6)
if(typeof d!=="number")return d.ae()
d=d<0}if(d)continue
c4=B.b.aF(c0,a0)===b6?1:2
c5=c0*3+c4
d=t.h(0,B.b.V(c5,256))
d=d==null?null:d.c[B.b.a3(c5,256)]
if((d==null?0:d)===2)continue
c6=a5.$2(b3,c0)
if(!isFinite(c6))continue
d=m&&b4!==c4?s:0
c7=b9+c6+d
if(c7<a9.bt(c5)){c8=a4.$2(c1,c4)
d=c7+c8
if(d>=e1)continue
a9.b3(c5,c7,b2)
a8.n(0,new A.aD(d,c8,c5))}}}}return d7}}
A.h9.prototype={
$0(){return A.j(u.N,u.k)},
$S:56}
A.hb.prototype={
$1(a){u.H.a(a)
return this.a?new A.a(a.b,a.a):a},
$S:33}
A.hc.prototype={
$1(a){u.z.a(a)
return this.a?new A.m(a.b,a.a,a.d,a.c):a},
$S:4}
A.ha.prototype={
$1(a){return u.M.a(a).a},
$S:36}
A.fM.prototype={
$2(a,b){return A.B(a)+Math.max(0,u.i.a(b).length-1)},
$S:58}
A.fP.prototype={
$1(a){return u.cS.a(a).N(0,0,new A.fQ(),u.S)},
$S:59}
A.fQ.prototype={
$2(a,b){return A.B(a)+Math.max(0,u.M.a(b).a.length-1)},
$S:60}
A.fN.prototype={
$0(){var t=u.i,s=A.r(this.b,t),r=this.c,q=A.l(r).i("D<2>")
B.a.q(s,A.aB(new A.D(r,q),q.i("k<a>(i.E)").a(new A.fO()),q.i("i.E"),t))
t=this.a
s=A.l3(s,t.f)
q=t.e
return s.a+s.d*t.c+s.e*t.d+s.b*q+s.f*t.r+s.c*q*0.25},
$S:17}
A.fO.prototype={
$1(a){return u.M.a(a).a},
$S:36}
A.hd.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:2}
A.he.prototype={
$2(a,b){var t=a.a,s=b.b,r=a.b,q=b.a
return t*s===r*q&&t*q+r*s>0},
$S:37}
A.fR.prototype={
$1(a){return u.z.a(a).am(this.a)},
$S:4}
A.h8.prototype={
$1(a){var t=a.a,s=this.a,r=!1
if(t>s.a)if(t<s.c){t=a.b
t=t>s.b&&t<s.d}else t=r
else t=r
return t},
$S:2}
A.h6.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:12}
A.h7.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:12}
A.h0.prototype={
$2(a,b){var t=this,s=t.a
return t.b.aS(a,b,t.c,t.d,s.r,s.d,s.e,s.f)},
$S:12}
A.fZ.prototype={
$1(a){var t
A.Q(a)
t=this.a
return a<t.a||a>t.c},
$S:14}
A.h_.prototype={
$1(a){var t
A.Q(a)
t=this.a
return a<t.b||a>t.d},
$S:14}
A.h5.prototype={
$1(a){var t=this.a,s=this.b,r=B.b.a3(a,s)
if(!(r<t.length))return A.c(t,r)
r=t[r]
t=this.c
s=B.b.aF(a,s)
if(!(s>=0&&s<t.length))return A.c(t,s)
return new A.a(r,t[s])},
$S:63}
A.h2.prototype={
$2(a,b){var t,s=this.b,r=Math.abs(a.a-s.a),q=Math.abs(a.b-s.b)
s=r>0
t=!0
if(!(s&&q>0))if(!(s&&b===2)){s=q>0&&b===1
t=s}s=t?this.a.c:0
return r+q+s},
$S:64}
A.fS.prototype={
$2(a,b){var t=this,s=a.a
if(s===b.a)return!J.iP(t.a.Z(s,new A.fV(t.b,a)),new A.fW(a,b))
return!J.iP(t.c.Z(a.b,new A.fX(t.b,a)),new A.fY(a,b))},
$S:37}
A.fV.prototype={
$0(){var t=this.a,s=A.t(t),r=s.i("C<1>")
t=A.r(new A.C(t,s.i("q(1)").a(new A.fU(this.b)),r),r.i("i.E"))
return t},
$S:39}
A.fU.prototype={
$1(a){var t
u.z.a(a)
t=this.a.a
return t>a.a&&t<a.c},
$S:1}
A.fW.prototype={
$1(a){var t,s
u.z.a(a)
t=this.a.b
s=this.b.b
return Math.max(t,s)>a.b&&Math.min(t,s)<a.d},
$S:1}
A.fX.prototype={
$0(){var t=this.a,s=A.t(t),r=s.i("C<1>")
t=A.r(new A.C(t,s.i("q(1)").a(new A.fT(this.b)),r),r.i("i.E"))
return t},
$S:39}
A.fT.prototype={
$1(a){var t
u.z.a(a)
t=this.a.b
return t>a.b&&t<a.d},
$S:1}
A.fY.prototype={
$1(a){var t,s
u.z.a(a)
t=this.a.a
s=this.b.a
return Math.max(t,s)>a.a&&Math.min(t,s)<a.c},
$S:1}
A.h3.prototype={
$2(a,b){var t=this,s=Math.min(a,b),r=Math.abs(a-b)===1?0:1
return t.a.Z(s*2+r,new A.h4(t.b,a,b,t.c,t.d))},
$S:66}
A.h4.prototype={
$0(){var t,s=this,r=s.a,q=r.$1(s.b),p=r.$1(s.c)
if(s.d.$2(q,p)){r=Math.sqrt(q.Y(0,p).gaT())
t=s.e.$2(q,p)
if(typeof t!=="number")return A.bY(t)
t=r+t
r=t}else r=1/0
return r},
$S:17}
A.h1.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:12}
A.ik.prototype={
bt(a){var t=this.a.h(0,B.b.V(a,256)),s=B.b.a3(a,256)
return t==null||t.c[s]===0?1/0:t.a[s]},
c9(a){var t,s=this.a.h(0,B.b.V(a,256))
s.toString
t=B.b.a3(a,256)
s=s.c
if(s[t]===2)return!1
s.$flags&2&&A.as(s)
s[t]=2
return!0},
b3(a,b,c){var t=this.a.Z(B.b.V(a,256),A.ma()),s=B.b.a3(a,256),r=t.c
r.$flags&2&&A.as(r)
r[s]=1
r=t.a
r.$flags&2&&A.as(r)
r[s]=b
r=t.b
r.$flags&2&&A.as(r)
r[s]=c}}
A.bS.prototype={}
A.ih.prototype={
aM(a,b){var t=a.a,s=b.a,r=!0
if(!(t<s))if(t===s){t=a.b
s=b.b
if(!(t<s))t=t===s&&a.c<b.c
else t=r}else t=!1
else t=r
return t},
n(a,b){var t,s,r,q=this.a
B.a.n(q,b)
t=q.length-1
for(;t>0;t=s){s=B.b.V(t-1,2)
if(!(s>=0&&s<q.length))return A.c(q,s)
r=q[s]
if(!this.aM(b,r))break
if(!(t>=0&&t<q.length))return A.c(q,t)
q[t]=r}B.a.j(q,t,b)},
cq(a){var t,s,r,q,p,o=this.a,n=B.a.gF(o)
if(0>=o.length)return A.c(o,-1)
t=o.pop()
if(o.length===0)return n
for(s=0;r=s*2+1,q=o.length,r<q;s=r){p=r+1
if(p<q&&this.aM(o[p],o[r]))r=p
if(!(r<q))return A.c(o,r)
q=o[r]
if(!this.aM(q,t))break
if(!(s>=0&&s<o.length))return A.c(o,s)
o[s]=q}B.a.j(o,s,t)
return n}}
A.ij.prototype={}
A.i7.prototype={
bJ(a){var t,s,r,q,p,o,n,m,l,k,j,i
for(t=a.length,s=this.c,r=this.b,q=this.a,p=0;p<a.length;a.length===t||(0,A.n)(a),++p){o=a[p]
for(n=1;n<o.length;++n){m=o[n-1]
l=o[n]
if(m.a===l.a&&m.b===l.b)continue
k=m.b
j=l.b
if(k===j){j=m.a
i=l.a
B.a.n(q,new A.aD(k,Math.min(j,i),Math.max(j,i)))}else{i=m.a
if(i===l.a)B.a.n(r,new A.aD(i,Math.min(k,j),Math.max(k,j)))
else B.a.n(s,new A.X(m,l))}}}t=new A.i8()
B.a.M(q,t)
B.a.M(r,t)},
by(a,b){var t,s,r,q
u.cv.a(a)
t=a.length
for(s=t,r=0;r<s;){q=B.b.V(r+s,2)
if(!(q<t))return A.c(a,q)
if(a[q].a<b)r=q+1
else s=q}return r},
aS(a2,a3,a4,a5,a6,a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=a2.b,b=a3.b,a=c===b,a0=a?Math.min(a2.a,a3.a):Math.min(c,b),a1=a?Math.max(a2.a,a3.a):Math.max(c,b)
c=a?c:a2.a
t=a?d.a:d.b
s=d.by(t,c-a9)
b=t.length
r=c+a9
q=0
for(;;){if(!(s<b&&t[s].a<=r))break
if(!(s<b))return A.c(t,s)
p=t[s]
o=Math.abs(c-p.a)
n=Math.max(0,Math.min(a1,p.c)-Math.max(a0,p.b))
m=o<1e-7?1:(1-o/a9)*0.25
q+=n*a8*m;++s}l=a?d.b:d.a
s=d.by(l,a0)
b=l.length
for(;;){if(!(s<b&&l[s].a<=a1))break
A:{if(!(s<b))return A.c(l,s)
p=l[s]
r=p.a
if(r>=a1)break A
n=p.b
if(c>n&&c<p.c)q+=a7
else if(c>=n&&c<=p.c){k=a?new A.a(r,c):new A.a(c,r)
if(!k.J(0,a4)&&!k.J(0,a5))q+=a6}}++s}for(b=d.c,r=b.length,j=0;j<r;++j){n=b[j]
i=n.a
h=n.b
if(a){n=i.b
g=(c-n)/(h.b-n)}else{n=i.a
g=(c-n)/(h.a-n)}if(g<0||g>1)continue
n=i.a
m=i.b
f=n+(h.a-n)*g
e=m+(h.b-m)*g
k=new A.a(f,e)
f=a?f:e
if(f<a0||f>=a1)continue
if(g>0&&g<1)q+=a7
else if(!k.J(0,a4)&&!k.J(0,a5))q+=a6}return q}}
A.i8.prototype={
$2(a,b){var t=u.ga
return B.d.E(t.a(a).a,t.a(b).a)},
$S:67}
A.iE.prototype={
$1(a){return u.D.a(a).a.a},
$S:40}
A.iF.prototype={
$1(a){return u.D.a(a).b.a},
$S:40}
A.iG.prototype={
$1(a){A.Q(a)
return a>=this.a&&a<=this.b},
$S:14}
A.iH.prototype={
$2(a,b){var t,s
A.Q(a)
A.Q(b)
t=this.a
s=B.d.E(Math.abs(a-t),Math.abs(b-t))
return s===0?B.d.E(a,b):s},
$S:13}
A.iI.prototype={
$1(a){return A.aE(u.i.a(a),this.a)},
$S:35}
A.cZ.prototype={}
A.et.prototype={
co(a1,a2,a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
u.a1.a(a3)
u.fv.a(a1)
t=a0.a
s=!0
if(isFinite(t))if(!(t<=0)){s=a0.b
s=!isFinite(s)||s<=0||!isFinite(a2)||a2<0}if(s)throw A.h(A.z("Invalid group boundary routing settings"))
s=u.N
r=A.j(s,u.R)
for(q=a3.length,p=0;p<q;++p){o=a3[p]
r.j(0,o.a,o)}n=new A.eu(a3,r)
m=n.$1(a4)
l=n.$1(a6)
k=A.j(s,u.i)
j=new A.ew(a1,k)
s=u.g
r=A.f([],s)
for(i=m.length,h=J.ac(l),p=0;p<m.length;m.length===i||(0,A.n)(m),++p){g=m[p]
if(!h.B(l,g))r.push(j.$2(g,a7))}s=A.f([],s)
for(i=A.t(l).i("W<1>"),h=new A.W(l,i),h=new A.N(h,h.gp(0),i.i("N<v.E>")),f=J.ac(m),i=i.i("v.E");h.k();){e=h.d
if(e==null)e=i.a(e)
if(!f.B(m,e))s.push(j.$2(e,a5))}d=A.f([],u.T)
c=Math.max(a0.b/2,a2+t+1)
for(p=0;p<q;++p){b=a3[p]
a=a1.h(0,b.a)
if(a==null||a.c-a.a<=0||a.d-a.b<=0)continue
t=new A.ex(a0,k,b,c,d)
i=a.b
h=a.a
f=a.c
t.$4(!0,i,h,f)
e=a.d
t.$4(!0,e,h,f)
t.$4(!1,h,i,e)
t.$4(!1,f,i,e)}return new A.cZ(r,s,d)}}
A.eu.prototype={
$1(a){var t,s,r=this.a,q=A.t(r),p=q.i("C<1>"),o=A.r(new A.C(r,q.i("q(1)").a(new A.ev(a)),p),p.i("i.E"))
if(o.length>1)throw A.h(A.z("Node belongs to multiple direct containers"))
t=A.f([],u.s)
r=A.jz(o,u.R)
s=r==null?null:r.a
for(r=this.b;s!=null;){if(B.a.B(t,s)||!r.A(s))throw A.h(A.z("Invalid group hierarchy"))
B.a.n(t,s)
s=r.h(0,s).c}return t},
$S:105}
A.ev.prototype={
$1(a){return u.R.a(a).e.a.B(0,this.a)},
$S:7}
A.ew.prototype={
$2(a,b){var t,s,r,q,p,o=this.a.h(0,a)
if(o==null||o.gv(0))throw A.h(A.z("Missing container bounds for "+a))
t=b.Y(0,o.gO())
s=Math.max(Math.abs(t.a)/((o.c-o.a)/2),Math.abs(t.b)/((o.d-o.b)/2))
r=s===0?o.gbr():o.gO().ad(0,t.b2(0,s))
q=this.b
p=q.h(0,a)
if(p==null){p=A.f([],u.g)
q.j(0,a,p)
q=p}else q=p
B.a.n(q,r)
return r},
$S:70}
A.ex.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m=this,l={},k=A.f([],u.fD),j=m.b.h(0,m.c.a)
if(j==null)j=B.f
t=j.length
s=m.d
r=0
for(;r<j.length;j.length===t||(0,A.n)(j),++r){q=j[r]
if(Math.abs((a?q.b:q.a)-b)<0.000001){p=a?q.a:q.b
B.a.n(k,new A.X(Math.max(c,p-s),Math.min(d,p+s)))}}B.a.M(k,new A.ez())
l.a=c
o=new A.ey(l,m.a,m.e,a,b)
for(j=k.length,r=0;r<k.length;k.length===j||(0,A.n)(k),++r){n=k[r]
o.$1(n.a)
l.a=Math.max(l.a,n.b)}o.$1(d)},
$S:71}
A.ez.prototype={
$2(a,b){var t=u.a6
return B.d.E(t.a(a).a,t.a(b).a)},
$S:72}
A.ey.prototype={
$1(a){var t,s,r=this,q=r.a.a
if(a<=q)return
t=r.e
s=r.b.a
if(r.d){s/=2
s=new A.m(q,t-s,a,t+s)
q=s}else{s/=2
s=new A.m(t-s,q,t+s,a)
q=s}B.a.n(r.c,q)},
$S:73}
A.dj.prototype={
gaB(){return this.a},
a4(c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=this,c8=c7.a
if(!isFinite(c8)||c8<0||c7.b<2||c7.c<1)throw A.h(A.z("Invalid visibility routing limits"))
t=c7.d.a4(c9)
if(c9.d||c9.e||t.a.length<2)return t
s=t.a
r=u.g
q=A.f([B.a.gF(s)],r)
B.a.q(q,c9.ax)
q.push(B.a.gT(s))
s=c9.a
p=c9.b
o=A.aq([s,p],u.z)
n=c9.as
o.q(0,n)
m=A.r(o,o.$ti.c)
l=c7.c
for(o=u.V,c8=A.aq([c8,c8/2,0],o),c8=A.dB(c8,c8.r,c8.$ti.c),k=u.gx,j=u.S,i=u.y,h=c7.b,g=u.H,f=u.T,e=A.t(n),d=e.i("q(1)"),c=e.i("C<1>"),b=e.i("m(1)"),e=e.i("ai<1,m>"),a=c8.$ti.c;c8.k();){a0=c8.d
if(a0==null)a0=a.a(a0)
a1=A.f([s,p],f)
B.a.q(a1,new A.ai(new A.C(n,d.a(new A.hh(c9)),c),b.a(new A.hi(a0)),e))
a2=A.f([],r)
a4=1
for(;;){a3=!1
if(!(a4<q.length)){a3=!0
break}a5=q[a4-1]
a6=q[a4]
a0=A.aq([a5,a6],g)
for(a7=a1.length,a8=0;a8<a1.length;a1.length===a7||(0,A.n)(a1),++a8){a9=a1[a8]
b0=a9.a
b1=a9.b
b2=a9.c
b3=a9.d
a0.q(0,A.f([new A.a(b0,b1),new A.a(b2,b1),new A.a(b0,b3),new A.a(b2,b3)],r))}b4=A.r(a0,a0.$ti.c)
a0=b4.length
if(a0>h||l<=0)break
b5=A.aw(a0,1/0,!1,o)
a7=b4.length
b6=A.aw(a7,-1,!1,j)
b0=b4.length
b7=A.aw(b0,!1,!1,i)
B.a.j(b5,0,0)
b8=B.a.al(b4,a6)
for(b9=0;b1=b4.length,b9<b1;++b9){for(c0=-1,c1=0;c1<b1;++c1){if(!(c1<b0))return A.c(b7,c1)
if(!b7[c1])if(c0>=0){if(!(c1<a0))return A.c(b5,c1)
b2=b5[c1]
if(!(c0>=0&&c0<a0))return A.c(b5,c0)
b2=b2<b5[c0]}else b2=!0
else b2=!1
if(b2)c0=c1}if(c0>=0){if(!(c0>=0&&c0<a0))return A.c(b5,c0)
b1=!isFinite(b5[c0])||c0===b8}else b1=!0
if(b1)break
B.a.j(b7,c0,!0)
for(c2=0;b1=b4.length,c2<b1;++c2){if(!(c2<b0))return A.c(b7,c2)
if(b7[c2])continue
if(!(c0>=0&&c0<a0))return A.c(b5,c0)
b2=b5[c0]
b3=b4[c2]
if(!(c0<b1))return A.c(b4,c0)
b1=b4[c0]
c3=b3.a-b1.a
b1=b3.b-b1.b
c4=b2+Math.sqrt(c3*c3+b1*b1)
if(!(c2<a0))return A.c(b5,c2)
if(c4>=b5[c2])continue;--l
if(l<0)break
b1=b4.length
if(!(c0<b1))return A.c(b4,c0)
b2=b4[c0]
if(!(c2<b1))return A.c(b4,c2)
if(A.aE(A.f([b2,b4[c2]],r),a1)){B.a.j(b5,c2,c4)
B.a.j(b6,c2,c0)}}if(l<0)break}if(!(b8>=0&&b8<a0))return A.c(b5,b8)
if(!isFinite(b5[b8])||l<0)break
c5=A.f([],r)
c1=b8
while(c1>=0){if(!(c1<b4.length))return A.c(b4,c1)
B.a.n(c5,b4[c1])
if(!(c1<a7))return A.c(b6,c1)
c1=b6[c1]}a0=new A.W(c5,k)
a7=a2.length===0?0:1
b0=new A.a_(a0,a7,null,k.i("a_<v.E>"))
b0.a7(a0,a7,null,k.i("v.E"))
B.a.q(a2,b0);++a4}if(a3&&A.aE(a2,m)){c6=A.ah(a2,!1,g)
c6.$flags=3
return new A.a3(c6,!0)}if(l<=0)break}return t}}
A.hh.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return!a.J(0,t.a)&&!a.J(0,t.b)},
$S:1}
A.hi.prototype={
$1(a){return u.z.a(a).am(this.a)},
$S:4}
A.iC.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:2}
A.iD.prototype={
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
$S:74}
A.hJ.prototype={
gp(a){return this.a}}
A.hK.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k
u.i.a(a)
t=A.f([],u.g)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.n)(a),++r){q=a[r]
if(t.length!==0){p=B.a.gT(t)
p=p.a===q.a&&p.b===q.b}else p=!1
if(p)continue
for(p=q.a,o=q.b;t.length>1;){n=B.a.gT(t)
m=t.length
l=m-2
if(!(l>=0))return A.c(t,l)
l=t[l]
m=n.a-l.a
l=n.b-l.b
n=B.a.gT(t)
k=p-n.a
n=o-n.b
if(Math.abs(m*n-l*k)>1e-7||m*k+l*n<=0)break
if(0>=t.length)return A.c(t,-1)
t.pop()}B.a.n(t,q)}return t},
$S:20}
A.hL.prototype={
$1(a){return A.B(a)>this.a},
$S:75}
A.hM.prototype={
$1(a){var t=this.a.a,s=this.b
return((a.a-t.a)*s.a+(a.b-t.b)*s.b)/this.c},
$S:5}
A.dn.prototype={
bA(a){return new A.aV(this.cp(a),this.$ti.i("aV<1>"))},
cp(a){var t=this
return function(){var s=a
var r=0,q=2,p=[],o,n,m,l,k,j
return function $async$bA(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:k=A.f([],t.$ti.i("y<bt<1>>"))
j=t.a
if(j!=null)k.push(j)
case 3:if(!(j=k.length,j!==0)){r=4
break}if(0>=j){A.c(k,-1)
r=1
break}o=k.pop()
if(!o.a.ab(s)){r=3
break}j=o.b
r=j!=null?5:7
break
case 5:n=j.length,m=0
case 8:if(!(m<j.length)){r=10
break}l=j[m]
r=l.b.ab(s)?11:12
break
case 11:r=13
return b.b=l.a,1
case 13:case 12:case 9:j.length===n||(0,A.n)(j),++m
r=8
break
case 10:r=6
break
case 7:j=o.d
j.toString
B.a.n(k,j)
j=o.c
j.toString
B.a.n(k,j)
case 6:r=3
break
case 4:case 1:return 0
case 2:return b.c=p.at(-1),3}}}}}
A.bt.prototype={}
A.i4.prototype={
$1(a){return this.a.i("A<0,m>").a(a).b},
$S(){return this.a.i("m(A<0,m>)")}}
A.i5.prototype={
$2(a,b){var t=u.z
return t.a(a).aj(t.a(b))},
$S:15}
A.i6.prototype={
$2(a,b){var t,s,r=this.b.i("A<0,m>")
r.a(a)
r.a(b)
r=this.a
t=a.b
t=r?t.gO().b:t.gO().a
s=b.b
return B.d.E(t,r?s.gO().b:s.gO().a)},
$S(){return this.b.i("b(A<0,m>,A<0,m>)")}}
A.iN.prototype={
$1(a){var t,s,r
A.dD(a)
try{A.dD(v.G.self).postMessage(B.v.bv(A.mc(u.f.a(B.v.cb(A.u(a.data),null))),null))}catch(s){t=A.jn(s)
r=u.N
A.dD(v.G.self).postMessage(B.v.bv(A.al(["error",J.b7(t)],r,r),null))}},
$S:104}
A.M.prototype={}
A.fe.prototype={
a_(a,b){var t
A.jg(b,u.bj,"T","register")
b.i("M<0>").a(a)
t=a.a
if(t.length===0||this.a.A(t))throw A.h(A.z("Duplicate or empty layout codec ID: "+t))
this.a.j(0,t,a)},
ai(a){var t,s=this.a,r=A.l(s).i("D<2>"),q=r.i("C<i.E>"),p=A.r(new A.C(new A.D(s,r),r.i("q(i.E)").a(new A.fD(a)),q),q.i("i.E"))
if(p.length!==1)throw A.h(A.aT("Expected exactly one layout codec for "+A.I(a.gL(a))+"; found "+p.length))
t=B.a.gbF(p)
s=t.b.$1(t.$ti.c.a(a))
if(s.A("type"))throw A.h(A.z("Layout configuration reserves type"))
r=A.j(u.N,u.X)
r.j(0,"type",t.a)
r.q(0,s)
return r},
a9(a){var t,s=this.a.h(0,a.h(0,"type"))
if(s==null)throw A.h(A.cY("Unknown layout algorithm: "+A.I(a.h(0,"type"))))
t=A.iX(a,u.N,u.X)
return s.c.$1(t)}}
A.fD.prototype={
$1(a){u.h1.a(a)
return!1},
$S:77}
A.fg.prototype={
$1(a){return A.al(["base",this.a.ai(a.gaP()),"main",a.gd1(),"cross",a.gcR()],u.N,u.X)},
$S:78}
A.fh.prototype={
$1(a){u.G.a(a)
return new A.aO(this.a.a9(u.f.a(a.h(0,"base")).a5(0,u.N,u.X)),A.bz(a.h(0,"main")),A.bz(a.h(0,"cross")))},
$S:79}
A.fi.prototype={
$1(a){return A.al(["columns",a.gd0()],u.N,u.X)},
$S:80}
A.ft.prototype={
$1(a){return new A.aR(A.B(u.G.a(a).h(0,"columns")))},
$S:81}
A.fv.prototype={
$1(a){return A.al(["sweeps",a.gcT(),"refinementBudget",a.gcS(),"dummies",a.gd2(),"ranking",a.gda().gbw(),"fixedRanks",a.gcV()],u.N,u.X)},
$S:82}
A.fw.prototype={
$1(a){var t,s,r,q,p
u.G.a(a)
t=A.B(a.h(0,"sweeps"))
s=A.jb(a.h(0,"refinementBudget"))
if(s==null)s=2e4
r=A.B(a.h(0,"dummies"))
q=A.jb(a.h(0,"ranking"))
if(q==null)q=0
if(!(q>=0&&q<3))return A.c(B.M,q)
q=B.M[q]
p=u.fF.a(a.h(0,"fixedRanks"))
p=p==null?null:p.a5(0,u.N,u.S)
return new A.az(t,r,s,q,p==null?B.O:p)},
$S:83}
A.fx.prototype={
$1(a){return A.j(u.N,u.X)},
$S:84}
A.fy.prototype={
$1(a){u.G.a(a)
return B.V},
$S:85}
A.fz.prototype={
$1(a){return A.al(["angle",a.gcK()],u.N,u.X)},
$S:86}
A.fA.prototype={
$1(a){return new A.aN(A.x(u.G.a(a).h(0,"angle")))},
$S:87}
A.fB.prototype={
$1(a){return A.al(["iterations",a.gcZ(),"length",a.gcX(),"theta",a.gde()],u.N,u.X)},
$S:88}
A.fj.prototype={
$1(a){var t,s,r
u.G.a(a)
t=A.B(a.h(0,"iterations"))
s=A.x(a.h(0,"length"))
r=A.ip(a.h(0,"theta"))
if(r==null)r=null
return new A.aI(t,s,r==null?0.7:r)},
$S:89}
A.fk.prototype={
$1(a){var t,s,r,q,p,o=A.f([],u.gE)
for(t=a.gdg(),s=t.length,r=u.s,q=0;q<s;++q){p=t[q]
o.push(A.f([p.a,p.b],r))}return A.al(["unions",o,"spacing",a.gcJ()],u.N,u.X)},
$S:90}
A.fl.prototype={
$1(a){var t,s,r,q,p,o
u.G.a(a)
t=A.f([],u.eZ)
for(s=u._.a(a.h(0,"unions")),r=s.length,q=0;q<s.length;s.length===r||(0,A.n)(s),++q){p=s[q]
o=J.R(p)
t.push(new A.X(A.u(o.h(p,0)),A.u(o.h(p,1))))}return new A.aJ(t,A.x(a.h(0,"spacing")))},
$S:91}
A.fm.prototype={
$1(a){var t=this.a
return A.al(["inner",t.ai(a.gcY()),"outer",t.ai(a.gd5()),"padding",a.gd6()],u.N,u.X)},
$S:92}
A.fn.prototype={
$1(a){var t,s
u.G.a(a)
t=this.a
s=u.f
return new A.aL(t.a9(s.a(a.h(0,"inner"))),t.a9(s.a(a.h(0,"outer"))),A.x(a.h(0,"padding")))},
$S:93}
A.ff.prototype={
$1(a){var t,s,r,q,p
u.et.a(a)
t=u.J
s=A.f([],t)
for(r=a.length,q=0;q<r;++q){p=a[q]
s.push(A.f([p.gcO().gbw(),p.gd3()],t))}return s},
$S:94}
A.fC.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=A.f([],u.fW)
for(u._.a(a),t=a.length,s=u.U,r=u.N,q=0;q<a.length;a.length===t||(0,A.n)(a),++q){p=a[q]
o=J.R(p)
n=A.B(o.h(p,0))
if(!(n>=0&&n<2))return A.c(B.x,n)
n=B.x[n]
m=A.ah(A.ah(s.a(o.h(p,1)),!0,r),!1,r)
m.$flags=3
l.push(new A.au(n,m))}return l},
$S:95}
A.fo.prototype={
$1(a){var t,s,r,q,p,o=this.a.ai(a.gaP()),n=u.N,m=A.j(n,u.r)
for(t=a.gaR().gd7().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
m.j(0,p.gaA(),A.f([p.gX().gcd(),p.gX().gce()],r))}t=this.b
return A.al(["base",o,"pins",m,"align",t.$1(a.gaR().gcM()),"order",t.$1(a.gaR().gd4()),"gap",a.gaR().gcH()],n,u.X)},
$S:96}
A.fp.prototype={
$1(a){var t,s,r,q,p,o,n,m
u.G.a(a)
t=u.f
s=this.a.a9(t.a(a.h(0,"base")))
r=u.N
q=u.H
p=A.j(r,q)
for(t=t.a(a.h(0,"pins")).gu(),t=t.gm(t);t.k();){o=t.gl()
n=A.u(o.a)
o=o.b
m=J.R(o)
p.j(0,n,new A.a(A.x(m.h(o,0)),A.x(m.h(o,1))))}t=this.b
o=t.$1(a.h(0,"align"))
t=t.$1(a.h(0,"order"))
n=A.x(a.h(0,"gap"))
m=u.w
return new A.aH(s,new A.fd(A.a9(p,r,q),A.a5(o,m),A.a5(t,m),n))},
$S:97}
A.fq.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.a.ai(a.gaP()),f=a.gcP(),e=a.gd8(),d=a.gcQ().gbw(),c=u.N,b=A.j(c,u.r)
for(t=a.gdd().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
b.j(0,p.gaA(),A.f([p.gX().gcn(),p.gX().gcz(),p.gX().gct(),p.gX().gc4()],r))}t=A.j(c,u.I)
for(s=a.gd_().gu(),o=s.length,n=u.gy,q=0;q<o;++q){p=s[q]
m=p.gaA()
l=A.f([],n)
for(k=p.gX(),j=k.length,i=0;i<j;++i){h=k[i]
l.push(A.f([h.gdh(),h.gcW()],r))}t.j(0,m,l)}return A.al(["base",g,"clearance",f,"ports",e,"conflict",d,"reservations",b,"labels",t],c,u.X)},
$S:98}
A.fr.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
u.G.a(a)
t=u.f
s=this.a.a9(t.a(a.h(0,"base")))
r=A.x(a.h(0,"clearance"))
q=A.x(a.h(0,"ports"))
p=A.B(a.h(0,"conflict"))
if(!(p>=0&&p<2))return A.c(B.N,p)
p=B.N[p]
o=u.N
n=A.j(o,u.W)
for(m=t.a(a.h(0,"reservations")).gu(),m=m.gm(m);m.k();){l=m.gl()
k=A.u(l.a)
l=l.b
j=J.R(l)
n.j(0,k,new A.bp(A.x(j.h(l,0)),A.x(j.h(l,1)),A.x(j.h(l,2)),A.x(j.h(l,3))))}o=A.j(o,u.dx)
for(t=t.a(a.h(0,"labels")).gu(),t=t.gm(t),m=u.U,l=u.c;t.k();){k=t.gl()
j=A.u(k.a)
i=A.f([],l)
for(k=J.S(m.a(k.b));k.k();){h=k.gl()
g=J.R(h)
i.push(new A.ab(A.x(g.h(h,0)),A.x(g.h(h,1))))}o.j(0,j,i)}return A.l4(s,r,p,o,q,n)},
$S:99}
A.fs.prototype={
$1(a){var t,s,r,q,p,o=this.a.ai(a.gaP()),n=a.gdc().aC(0),m=a.gcN(),l=u.N,k=u.r,j=A.j(l,k)
for(t=a.gd9().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
j.j(0,p.gaA(),A.f([p.gX().gcd(),p.gX().gce()],r))}k=A.j(l,k)
for(t=a.gcI().gu(),s=t.length,q=0;q<s;++q){p=t[q]
k.j(0,p.gaA(),A.f([p.gX().gcn(),p.gX().gcz(),p.gX().gct(),p.gX().gc4()],r))}return A.al(["base",o,"region",n,"anchor",m,"positions",j,"bounds",k,"feedback",a.gcU().aC(0)],l,u.X)},
$S:100}
A.fu.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.G.a(a)
t=u.f
s=this.a.a9(t.a(a.h(0,"base")))
r=u._
q=u.N
p=A.ah(r.a(a.h(0,"region")),!0,q)
o=A.cN(a.h(0,"anchor"))
n=u.H
m=A.j(q,n)
for(l=t.a(a.h(0,"positions")).gu(),l=l.gm(l);l.k();){k=l.gl()
j=A.u(k.a)
k=k.b
i=J.R(k)
m.j(0,j,new A.a(A.x(i.h(k,0)),A.x(i.h(k,1))))}l=u.z
k=A.j(q,l)
for(t=t.a(a.h(0,"bounds")).gu(),t=t.gm(t);t.k();){j=t.gl()
i=A.u(j.a)
j=j.b
h=J.R(j)
k.j(0,i,new A.m(A.x(h.h(j,0)),A.x(h.h(j,1)),A.x(h.h(j,2)),A.x(h.h(j,3))))}t=A.fI(r.a(a.h(0,"feedback")),q)
l=A.a9(k,q,l)
t=A.hX(t,q)
return new A.aP(s,A.hX(p,q),A.a9(m,q,n),o,l,t)},
$S:101}
A.hU.prototype={
$1(a){return A.x(this.a.h(0,a))},
$S:6};(function aliases(){var t=J.b9.prototype
t.bH=t.t
t=A.bj.prototype
t.b6=t.aq})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1,p=hunkHelpers._static_0,o=hunkHelpers.installStaticTearOff
t(J,"lM","kY",102)
s(J.y.prototype,"ga1","B",11)
r(A.aa.prototype,"gbs","A",11)
s(A.aU.prototype,"ga1","B",11)
r(A.bn.prototype,"gbs","A",11)
s(A.aS.prototype,"ga1","B",11)
q(A,"m8","lD",25)
r(A.m.prototype,"gap","ab",1)
p(A,"ma","lm",103)
q(A,"mu","l5",22)
o(A,"kh",2,null,["$1$2","$2"],["kj",function(a,b){return A.kj(a,b,u.o)}],41,0)
o(A,"kg",2,null,["$1$2","$2"],["ki",function(a,b){return A.ki(a,b,u.o)}],41,0)
q(A,"iu","kF",22)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.o,null)
r(A.o,[A.iV,J.d1,A.cq,J.bg,A.i,A.c0,A.F,A.ae,A.U,A.hW,A.N,A.cg,A.a8,A.T,A.b4,A.bn,A.c1,A.bw,A.b2,A.i2,A.fL,A.fG,A.aA,A.a4,A.ag,A.aC,A.dx,A.il,A.by,A.cy,A.dA,A.a0,A.H,A.cB,A.cL,A.cz,A.dC,A.cT,A.cV,A.ie,A.dv,A.cr,A.i9,A.aZ,A.A,A.bo,A.bN,A.a,A.ab,A.m,A.E,A.a1,A.e5,A.fE,A.bm,A.a2,A.au,A.fd,A.eo,A.cv,A.hf,A.bp,A.dH,A.dJ,A.dK,A.af,A.a3,A.bj,A.ik,A.bS,A.ih,A.ij,A.i7,A.cZ,A.et,A.hJ,A.dn,A.bt,A.M,A.fe])
r(J.d1,[J.d3,J.c7,J.c9,J.c8,J.ca,J.bI,J.bk])
r(J.c9,[J.b9,J.y,A.bJ,A.cj])
r(J.b9,[J.di,J.bO,J.b8])
s(J.d2,A.cq)
s(J.eJ,J.y)
r(J.bI,[J.c6,J.d4])
r(A.i,[A.bP,A.w,A.ai,A.C,A.bv,A.aV])
s(A.bh,A.bP)
s(A.cw,A.bh)
r(A.F,[A.bi,A.b0,A.cx,A.dy])
r(A.ae,[A.cS,A.dW,A.d0,A.cR,A.ds,A.ix,A.iz,A.ia,A.fJ,A.ic,A.e6,A.e7,A.e8,A.eg,A.eh,A.eb,A.ec,A.ed,A.ee,A.ef,A.ei,A.dZ,A.e4,A.e_,A.e2,A.e3,A.e1,A.en,A.hg,A.es,A.eB,A.eC,A.eD,A.eE,A.eF,A.eG,A.eQ,A.eR,A.eS,A.eV,A.eT,A.eU,A.eX,A.eY,A.eZ,A.f4,A.f9,A.f8,A.f7,A.fa,A.fb,A.hk,A.hm,A.hj,A.hs,A.ht,A.hv,A.hA,A.hx,A.hy,A.hH,A.hI,A.hG,A.hw,A.hV,A.hN,A.hS,A.hO,A.hP,A.hR,A.hY,A.hZ,A.i_,A.i1,A.iJ,A.iK,A.iL,A.iM,A.dI,A.dM,A.dR,A.dV,A.dN,A.dP,A.dS,A.dT,A.dQ,A.dL,A.hb,A.hc,A.ha,A.fP,A.fO,A.hd,A.fR,A.h8,A.fZ,A.h_,A.h5,A.fU,A.fW,A.fT,A.fY,A.iE,A.iF,A.iG,A.iI,A.eu,A.ev,A.ex,A.ey,A.hh,A.hi,A.iC,A.iD,A.hK,A.hL,A.hM,A.i4,A.iN,A.fD,A.fg,A.fh,A.fi,A.ft,A.fv,A.fw,A.fx,A.fy,A.fz,A.fA,A.fB,A.fj,A.fk,A.fl,A.fm,A.fn,A.ff,A.fC,A.fo,A.fp,A.fq,A.fr,A.fs,A.fu,A.hU])
r(A.cS,[A.dX,A.eK,A.iy,A.fH,A.fK,A.ig,A.e9,A.ea,A.fF,A.dY,A.ej,A.el,A.em,A.ek,A.eq,A.er,A.eA,A.eP,A.eW,A.eO,A.f6,A.fc,A.f1,A.f2,A.f3,A.hl,A.hn,A.hp,A.hq,A.hr,A.hz,A.hB,A.hC,A.hD,A.hE,A.hT,A.hQ,A.i0,A.dU,A.dO,A.fM,A.fQ,A.he,A.h6,A.h7,A.h0,A.h2,A.fS,A.h3,A.h1,A.i8,A.iH,A.ew,A.ez,A.i5,A.i6])
r(A.U,[A.d7,A.ct,A.d5,A.du,A.dm,A.dw,A.cb,A.cP,A.aW,A.cu,A.dt,A.br,A.cU])
r(A.w,[A.v,A.L,A.D,A.K,A.bu,A.cA])
r(A.v,[A.a_,A.G,A.W,A.cf,A.dz])
s(A.aY,A.ai)
r(A.b4,[A.bQ,A.bR])
s(A.X,A.bQ)
s(A.aD,A.bR)
s(A.bU,A.bn)
s(A.bs,A.bU)
s(A.c2,A.bs)
s(A.aa,A.c1)
r(A.b2,[A.c3,A.cG,A.cM])
s(A.c4,A.c3)
s(A.aM,A.d0)
s(A.cl,A.ct)
r(A.ds,[A.dq,A.bF])
r(A.cj,[A.d9,A.bK])
r(A.bK,[A.cC,A.cE])
s(A.cD,A.cC)
s(A.ch,A.cD)
s(A.cF,A.cE)
s(A.ci,A.cF)
r(A.ch,[A.da,A.db])
r(A.ci,[A.dc,A.dd,A.de,A.df,A.dg,A.ck,A.dh])
s(A.bT,A.dw)
s(A.aU,A.cG)
s(A.aS,A.cM)
s(A.d6,A.cb)
s(A.eL,A.cT)
r(A.cV,[A.eN,A.eM])
s(A.id,A.ie)
r(A.aW,[A.cn,A.d_])
r(A.dv,[A.aK,A.ba,A.bG,A.bl,A.bM,A.b1])
r(A.a2,[A.aG,A.aH,A.aI,A.aJ,A.aL,A.az,A.aN,A.aO,A.aP,A.aQ,A.aR])
r(A.cR,[A.e0,A.ep,A.f_,A.f0,A.f5,A.ho,A.hF,A.h9,A.fN,A.fV,A.fX,A.h4])
r(A.bj,[A.dr,A.bL,A.dj])
t(A.cC,A.H)
t(A.cD,A.T)
t(A.cE,A.H)
t(A.cF,A.T)
t(A.bU,A.cL)
t(A.cM,A.dC)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",e:"double",ad:"num",d:"String",q:"bool",bo:"Null",k:"List",o:"Object",p:"Map",V:"JSObject"},mangledNames:{},types:["q(d)","q(m)","q(a)","d(E)","m(m)","e(a)","e(d)","q(a1)","q(E)","e(e,d)","b(d,d)","q(o?)","e(a,a)","b(e,e)","q(e)","m(m,m)","e(e,ab)","e()","k<d>()","b(E)","k<a>(k<a>)","b(b,E)","k<e>(a)","A<d,a>(d,a)","~(o?,o?)","@(@)","@(d)","d(d)","q(au)","q(k<E>)","A<@,@>(d,k<E>)","e(e,a)","d(a1)","a(a)","e(m)","q(k<a>)","k<a>(a3)","q(a,a)","b(E,E)","k<m>()","e(+(a,a))","0^(0^,0^)<ad>","A<d,e>(d,e)","m(d)","~(@,@)","e(e,m)","b(a,a)","0&()","E(E)","e(i<d>)","@(@,d)","q(+(b,b))","b(a1)","a(e,e)","b(p<d,b>)","b(a1,a1)","p<d,af>()","k<E>()","b(b,k<a>)","b(i<a3>)","b(b,a3)","b()","b(b)","a(b)","e(a,b)","~(b)","e(b,b)","b(+(e,e,e),+(e,e,e))","bm(d?)","b(b,d)","a(d,a)","~(q,e,e,e)","b(+(e,e),+(e,e))","~(e)","q(e,e,e,e)","q(b)","m(p<d,a>)","q(M<a2>)","p<d,o?>(aO)","aO(p<d,o?>)","p<d,o?>(aR)","aR(p<d,o?>)","p<d,o?>(az)","az(p<d,o?>)","p<d,o?>(aG)","aG(p<d,o?>)","p<d,o?>(aN)","aN(p<d,o?>)","p<d,o?>(aI)","aI(p<d,o?>)","p<d,o?>(aJ)","aJ(p<d,o?>)","p<d,o?>(aL)","aL(p<d,o?>)","k<o>(k<au>)","k<au>(o?)","p<d,o?>(aH)","aH(p<d,o?>)","p<d,o?>(aQ)","aQ(p<d,o?>)","p<d,o?>(aP)","aP(p<d,o?>)","b(@,@)","bS()","bo(V)","k<d>(d)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.X&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.aD&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.lu(v.typeUniverse,JSON.parse('{"b8":"b9","di":"b9","bO":"b9","mC":"bJ","d3":{"q":[],"J":[]},"c7":{"J":[]},"c9":{"V":[]},"b9":{"V":[]},"y":{"k":["1"],"w":["1"],"V":[],"i":["1"]},"d2":{"cq":[]},"eJ":{"y":["1"],"k":["1"],"w":["1"],"V":[],"i":["1"]},"bg":{"P":["1"]},"bI":{"e":[],"ad":[],"aX":["ad"]},"c6":{"e":[],"b":[],"ad":[],"aX":["ad"],"J":[]},"d4":{"e":[],"ad":[],"aX":["ad"],"J":[]},"bk":{"d":[],"aX":["d"],"J":[]},"bP":{"i":["2"]},"c0":{"P":["2"]},"bh":{"bP":["1","2"],"i":["2"],"i.E":"2"},"cw":{"bh":["1","2"],"bP":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"bi":{"F":["3","4"],"p":["3","4"],"F.K":"3","F.V":"4"},"d7":{"U":[]},"w":{"i":["1"]},"v":{"w":["1"],"i":["1"]},"a_":{"v":["1"],"w":["1"],"i":["1"],"v.E":"1","i.E":"1"},"N":{"P":["1"]},"ai":{"i":["2"],"i.E":"2"},"aY":{"ai":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"cg":{"P":["2"]},"G":{"v":["2"],"w":["2"],"i":["2"],"v.E":"2","i.E":"2"},"C":{"i":["1"],"i.E":"1"},"a8":{"P":["1"]},"W":{"v":["1"],"w":["1"],"i":["1"],"v.E":"1","i.E":"1"},"X":{"bQ":[],"b4":[]},"aD":{"bR":[],"b4":[]},"c2":{"bs":["1","2"],"bU":["1","2"],"bn":["1","2"],"cL":["1","2"],"p":["1","2"]},"c1":{"p":["1","2"]},"aa":{"c1":["1","2"],"p":["1","2"]},"bv":{"i":["1"],"i.E":"1"},"bw":{"P":["1"]},"c3":{"b2":["1"],"bq":["1"],"w":["1"],"i":["1"]},"c4":{"c3":["1"],"b2":["1"],"bq":["1"],"w":["1"],"i":["1"]},"d0":{"ae":[],"b_":[]},"aM":{"ae":[],"b_":[]},"cl":{"U":[]},"d5":{"U":[]},"du":{"U":[]},"ae":{"b_":[]},"cR":{"ae":[],"b_":[]},"cS":{"ae":[],"b_":[]},"ds":{"ae":[],"b_":[]},"dq":{"ae":[],"b_":[]},"bF":{"ae":[],"b_":[]},"dm":{"U":[]},"b0":{"F":["1","2"],"jE":["1","2"],"p":["1","2"],"F.K":"1","F.V":"2"},"L":{"w":["1"],"i":["1"],"i.E":"1"},"aA":{"P":["1"]},"D":{"w":["1"],"i":["1"],"i.E":"1"},"a4":{"P":["1"]},"K":{"w":["A<1,2>"],"i":["A<1,2>"],"i.E":"A<1,2>"},"ag":{"P":["A<1,2>"]},"bQ":{"b4":[]},"bR":{"b4":[]},"bJ":{"V":[],"J":[]},"cj":{"V":[]},"d9":{"V":[],"J":[]},"bK":{"ap":["1"],"V":[]},"ch":{"H":["e"],"k":["e"],"ap":["e"],"w":["e"],"V":[],"i":["e"],"T":["e"]},"ci":{"H":["b"],"k":["b"],"ap":["b"],"w":["b"],"V":[],"i":["b"],"T":["b"]},"da":{"H":["e"],"k":["e"],"ap":["e"],"w":["e"],"V":[],"i":["e"],"T":["e"],"J":[],"H.E":"e","T.E":"e"},"db":{"iU":[],"H":["e"],"k":["e"],"ap":["e"],"w":["e"],"V":[],"i":["e"],"T":["e"],"J":[],"H.E":"e","T.E":"e"},"dc":{"H":["b"],"k":["b"],"ap":["b"],"w":["b"],"V":[],"i":["b"],"T":["b"],"J":[],"H.E":"b","T.E":"b"},"dd":{"H":["b"],"k":["b"],"ap":["b"],"w":["b"],"V":[],"i":["b"],"T":["b"],"J":[],"H.E":"b","T.E":"b"},"de":{"H":["b"],"k":["b"],"ap":["b"],"w":["b"],"V":[],"i":["b"],"T":["b"],"J":[],"H.E":"b","T.E":"b"},"df":{"H":["b"],"k":["b"],"ap":["b"],"w":["b"],"V":[],"i":["b"],"T":["b"],"J":[],"H.E":"b","T.E":"b"},"dg":{"H":["b"],"k":["b"],"ap":["b"],"w":["b"],"V":[],"i":["b"],"T":["b"],"J":[],"H.E":"b","T.E":"b"},"ck":{"H":["b"],"k":["b"],"ap":["b"],"w":["b"],"V":[],"i":["b"],"T":["b"],"J":[],"H.E":"b","T.E":"b"},"dh":{"j3":[],"H":["b"],"k":["b"],"ap":["b"],"w":["b"],"V":[],"i":["b"],"T":["b"],"J":[],"H.E":"b","T.E":"b"},"dw":{"U":[]},"bT":{"U":[]},"by":{"P":["1"]},"aV":{"i":["1"],"i.E":"1"},"cx":{"F":["1","2"],"kQ":["1","2"],"p":["1","2"],"F.K":"1","F.V":"2"},"bu":{"w":["1"],"i":["1"],"i.E":"1"},"cy":{"P":["1"]},"aU":{"b2":["1"],"jG":["1"],"bq":["1"],"w":["1"],"i":["1"]},"a0":{"P":["1"]},"F":{"p":["1","2"]},"cA":{"w":["2"],"i":["2"],"i.E":"2"},"cB":{"P":["2"]},"bn":{"p":["1","2"]},"bs":{"bU":["1","2"],"bn":["1","2"],"cL":["1","2"],"p":["1","2"]},"cf":{"v":["1"],"w":["1"],"i":["1"],"v.E":"1","i.E":"1"},"cz":{"P":["1"]},"b2":{"bq":["1"],"w":["1"],"i":["1"]},"cG":{"b2":["1"],"bq":["1"],"w":["1"],"i":["1"]},"aS":{"b2":["1"],"dC":["1"],"bq":["1"],"w":["1"],"i":["1"]},"dy":{"F":["d","@"],"p":["d","@"],"F.K":"d","F.V":"@"},"dz":{"v":["d"],"w":["d"],"i":["d"],"v.E":"d","i.E":"d"},"cb":{"U":[]},"d6":{"U":[]},"e":{"ad":[],"aX":["ad"]},"b":{"ad":[],"aX":["ad"]},"k":{"w":["1"],"i":["1"]},"ad":{"aX":["ad"]},"bq":{"w":["1"],"i":["1"]},"d":{"aX":["d"]},"dv":{"bH":[]},"cP":{"U":[]},"ct":{"U":[]},"aW":{"U":[]},"cn":{"U":[]},"d_":{"U":[]},"cu":{"U":[]},"dt":{"U":[]},"br":{"U":[]},"cU":{"U":[]},"cr":{"U":[]},"bN":{"la":[]},"aK":{"bH":[]},"ba":{"bH":[]},"aG":{"a2":[]},"bG":{"bH":[]},"aH":{"a2":[]},"aI":{"a2":[]},"aJ":{"a2":[]},"aL":{"a2":[]},"bl":{"bH":[]},"az":{"a2":[]},"aN":{"a2":[]},"aO":{"a2":[]},"aP":{"a2":[]},"bM":{"bH":[]},"aQ":{"a2":[]},"aR":{"a2":[]},"b1":{"bH":[]},"dr":{"bj":[]},"bL":{"bj":[]},"dj":{"bj":[]},"kT":{"k":["b"],"w":["b"],"i":["b"]},"j3":{"k":["b"],"w":["b"],"i":["b"]},"ld":{"k":["b"],"w":["b"],"i":["b"]},"kR":{"k":["b"],"w":["b"],"i":["b"]},"lb":{"k":["b"],"w":["b"],"i":["b"]},"kS":{"k":["b"],"w":["b"],"i":["b"]},"lc":{"k":["b"],"w":["b"],"i":["b"]},"kP":{"k":["e"],"w":["e"],"i":["e"]},"iU":{"k":["e"],"w":["e"],"i":["e"]}}'))
A.lt(v.typeUniverse,JSON.parse('{"bK":1,"cG":1,"cM":1,"cT":2,"cV":2}'))
var u=(function rtii(){var t=A.am
return{w:t("au"),bA:t("aG"),e8:t("aX<@>"),fS:t("aH"),p:t("E"),R:t("a1"),bj:t("a2"),M:t("a3"),k:t("af"),O:t("w<@>"),bU:t("U"),cz:t("aI"),Z:t("b_"),gV:t("aJ"),Q:t("aK"),cC:t("cZ"),aH:t("aL"),B:t("aM<e>"),F:t("aM<b>"),cS:t("i<a3>"),cs:t("i<d>"),U:t("i<@>"),fW:t("y<au>"),b:t("y<E>"),l:t("y<a1>"),t:t("y<k<a>>"),fn:t("y<k<m>>"),gE:t("y<k<d>>"),gy:t("y<k<e>>"),d2:t("y<A<d,a>>"),J:t("y<o>"),g:t("y<a>"),h2:t("y<+(a,a)>"),eZ:t("y<+(d,d)>"),aK:t("y<+(d,b)>"),fD:t("y<+(e,e)>"),cb:t("y<+(d,d,e)>"),c9:t("y<+(e,e,e)>"),eX:t("y<+(e,e,b)>"),gf:t("y<+(b,a,a)>"),T:t("y<m>"),c:t("y<ab>"),s:t("y<d>"),E:t("y<cv>"),n:t("y<e>"),d:t("y<@>"),dC:t("y<b>"),u:t("c7"),m:t("V"),e:t("b8"),aU:t("ap<@>"),dU:t("az"),aP:t("M<aG>"),fb:t("M<aH>"),h1:t("M<a2>"),bd:t("M<aI>"),cy:t("M<aJ>"),ar:t("M<aL>"),g9:t("M<az>"),h8:t("M<aN>"),gF:t("M<aO>"),fT:t("M<aP>"),bq:t("M<aQ>"),gD:t("M<aR>"),e2:t("bm"),ej:t("ba"),ha:t("cf<d>"),et:t("k<au>"),j:t("k<E>"),a1:t("k<a1>"),v:t("k<k<a>>"),I:t("k<k<e>>"),e3:t("k<A<d,a>>"),i:t("k<a>"),cv:t("k<+(e,e,e)>"),q:t("k<m>"),dx:t("k<ab>"),a:t("k<d>"),r:t("k<e>"),_:t("k<@>"),au:t("A<d,a>"),fm:t("A<d,e>"),bz:t("A<@,@>"),aB:t("p<d,a3>"),x:t("p<d,af>"),h6:t("p<d,o>"),fK:t("p<d,a>"),fv:t("p<d,m>"),a0:t("p<d,e>"),g6:t("p<d,b>"),f:t("p<@,@>"),G:t("p<d,o?>"),P:t("bo"),K:t("o"),H:t("a"),fu:t("bL"),f0:t("b1"),c5:t("aN"),gT:t("mD"),bQ:t("+()"),D:t("+(a,a)"),b7:t("+(m,aK)"),d6:t("+(m,m)"),fz:t("+(d,d)"),a6:t("+(e,e)"),dL:t("+(b,b)"),ga:t("+(e,e,e)"),ch:t("+(b,b,a)"),z:t("m"),aA:t("aO"),bf:t("aP"),gx:t("W<a>"),bJ:t("W<d>"),bk:t("aQ"),W:t("bp"),ct:t("dn<b>"),C:t("bq<d>"),Y:t("ab"),N:t("d"),g2:t("aR"),dm:t("J"),ak:t("bO"),h:t("aS<d>"),fZ:t("bS"),bn:t("aV<+(b,b)>"),y:t("q"),bB:t("q(d)"),V:t("e"),A:t("@"),S:t("b"),eH:t("jx<bo>?"),an:t("V?"),f_:t("k<a>?"),bM:t("k<@>?"),fF:t("p<@,@>?"),X:t("o?"),dk:t("d?"),L:t("dA?"),fQ:t("q?"),cD:t("e?"),gs:t("b?"),cg:t("ad?"),o:t("ad"),cA:t("~(d,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a6=J.d1.prototype
B.a=J.y.prototype
B.b=J.c6.prototype
B.d=J.bI.prototype
B.k=J.bk.prototype
B.a7=J.b8.prototype
B.a8=J.c9.prototype
B.Q=J.di.prototype
B.C=J.bO.prototype
B.u=new A.aM(A.kg(),u.B)
B.U=new A.aM(A.kg(),u.F)
B.n=new A.aM(A.kh(),u.B)
B.D=new A.aM(A.kh(),u.F)
B.V=new A.aG()
B.E=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.W=function() {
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
B.a0=function(getTagFallback) {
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
B.X=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.a_=function(hooks) {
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
B.Z=function(hooks) {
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
B.Y=function(hooks) {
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
B.F=function(hooks) { return hooks; }

B.v=new A.eL()
B.h=new A.hW()
B.o=new A.bG(0,"horizontal")
B.w=new A.aZ("Non-finite branch point")
B.a2=new A.aZ("Invalid branch rectangle")
B.a3=new A.aZ("Unsupported routing protocol")
B.a4=new A.aZ("Unsupported branch protocol")
B.a5=new A.aZ("Invalid route rectangle")
B.p=new A.aZ("Non-finite route point")
B.c=new A.aK(0,"topToBottom")
B.G=new A.aK(1,"leftToRight")
B.e=new A.aK(2,"bottomToTop")
B.H=new A.aK(3,"rightToLeft")
B.a9=new A.eM(null)
B.aa=new A.eN(null)
B.I=new A.bl(0,"sources")
B.J=new A.bl(1,"sinks")
B.K=new A.bl(2,"compact")
B.m={}
B.O=new A.aa(B.m,[],A.am("aa<d,b>"))
B.ab=new A.az(4,1e4,2e4,B.K,B.O)
B.ae=new A.ba(0.5,1,"center")
B.ac=new A.ba(0,0,"start")
B.ad=new A.ba(1,2,"end")
B.af=t([B.ac,B.ae,B.ad],A.am("y<ba>"))
B.a1=new A.bG(1,"vertical")
B.x=t([B.o,B.a1],A.am("y<bG>"))
B.R=new A.b1(0,"left")
B.t=new A.b1(1,"right")
B.S=new A.b1(2,"top")
B.B=new A.b1(3,"bottom")
B.L=t([B.R,B.t,B.S,B.B],A.am("y<b1>"))
B.M=t([B.I,B.J,B.K],A.am("y<bl>"))
B.aC=t([],u.b)
B.q=t([],u.l)
B.y=t([],u.t)
B.f=t([],u.g)
B.z=t([],u.T)
B.ag=t([],u.c)
B.l=t([],u.s)
B.ah=t(["Spouse groups introduce feedback ancestry between groups."],u.s)
B.r=t([B.c,B.G,B.e,B.H],A.am("y<aK>"))
B.ap=new A.bM(0,"report")
B.T=new A.bM(1,"reject")
B.N=t([B.ap,B.T],A.am("y<bM>"))
B.aD=new A.aa(B.m,[],A.am("aa<d,k<ab>>"))
B.ai=new A.aa(B.m,[],A.am("aa<d,a>"))
B.j=new A.aa(B.m,[],A.am("aa<d,m>"))
B.aE=new A.aa(B.m,[],A.am("aa<d,bp>"))
B.A=new A.a(0,0)
B.aj=new A.a(0,1)
B.ak=new A.a(0,-1)
B.al=new A.a(1,0)
B.am=new A.a(-1,0)
B.P=new A.bL(16,12e3,24,80,8,12,120,12,32,null,B.t,!0,!0,2,32,64,1024)
B.an=new A.m(0,0,0,0)
B.ao=new A.bp(0,0,0,0)
B.i=new A.c4(B.m,0,A.am("c4<d>"))
B.aq=A.aF("my")
B.ar=A.aF("mz")
B.as=A.aF("kP")
B.at=A.aF("iU")
B.au=A.aF("kR")
B.av=A.aF("kS")
B.aw=A.aF("kT")
B.ax=A.aF("o")
B.ay=A.aF("lb")
B.az=A.aF("lc")
B.aA=A.aF("ld")
B.aB=A.aF("j3")})();(function staticFields(){$.ib=null
$.ar=A.f([],u.J)
$.jI=null
$.jt=null
$.js=null
$.ke=null
$.kc=null
$.km=null
$.iw=null
$.iA=null
$.jk=null
$.ii=A.f([],A.am("y<k<o>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"mA","jo",()=>A.mg("_$dart_dartClosure"))
t($,"mP","kz",()=>A.f([new J.d2()],A.am("y<cq>")))
t($,"mE","kp",()=>A.b3(A.i3({
toString:function(){return"$receiver$"}})))
t($,"mF","kq",()=>A.b3(A.i3({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"mG","kr",()=>A.b3(A.i3(null)))
t($,"mH","ks",()=>A.b3(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"mK","kv",()=>A.b3(A.i3(void 0)))
t($,"mL","kw",()=>A.b3(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"mJ","ku",()=>A.b3(A.jN(null)))
t($,"mI","kt",()=>A.b3(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"mN","ky",()=>A.b3(A.jN(void 0)))
t($,"mM","kx",()=>A.b3(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"mO","iO",()=>A.kk(B.ax))
t($,"mB","ko",()=>A.l_())})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bJ,SharedArrayBuffer:A.bJ,ArrayBufferView:A.cj,DataView:A.d9,Float32Array:A.da,Float64Array:A.db,Int16Array:A.dc,Int32Array:A.dd,Int8Array:A.de,Uint16Array:A.df,Uint32Array:A.dg,Uint8ClampedArray:A.ck,CanvasPixelArray:A.ck,Uint8Array:A.dh})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bK.$nativeSuperclassTag="ArrayBufferView"
A.cC.$nativeSuperclassTag="ArrayBufferView"
A.cD.$nativeSuperclassTag="ArrayBufferView"
A.ch.$nativeSuperclassTag="ArrayBufferView"
A.cE.$nativeSuperclassTag="ArrayBufferView"
A.cF.$nativeSuperclassTag="ArrayBufferView"
A.ci.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$1$2=function(a,b){return this(a,b)}
Function.prototype.$2$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.mp
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=diagram_worker.js.map

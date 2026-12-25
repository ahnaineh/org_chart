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
if(a[b]!==t){A.nw(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.h(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.jD(b)
return new t(c,this)}:function(){if(t===null)t=A.jD(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.jD(a).prototype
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
jI(a,b,c,d){return{i:a,p:b,e:c,x:d}},
iV(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.jG==null){A.nj()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.e(A.kj("Return interceptor for "+A.L(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.ig
if(p==null)p=$.ig=A.iU(o)
q=r[p]}if(q!=null)return q
q=A.no(a)
if(q!=null)return q
if(typeof a=="function")return B.a9
t=Object.getPrototypeOf(a)
if(t==null)return B.T
if(t===Object.prototype)return B.T
if(typeof r=="function"){p=$.ig
if(p==null)p=$.ig=A.iU(o)
Object.defineProperty(r,p,{value:B.A,enumerable:false,writable:true,configurable:true})
return B.A}return B.A},
k0(a,b){if(a<0||a>4294967295)throw A.e(A.at(a,0,4294967295,"length",null))
return J.lH(new Array(a),b)},
jk(a,b){if(a<0)throw A.e(A.H("Length must be a non-negative integer: "+a,null))
return A.h(new Array(a),b.i("A<0>"))},
dN(a,b){if(a<0)throw A.e(A.H("Length must be a non-negative integer: "+a,null))
return A.h(new Array(a),b.i("A<0>"))},
lH(a,b){var t=A.h(a,b.i("A<0>"))
t.$flags=1
return t},
lI(a,b){var t=u.h
return J.cn(t.a(a),t.a(b))},
c1(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.c9.prototype
return J.cB.prototype}if(typeof a=="string")return J.bL.prototype
if(a==null)return J.cA.prototype
if(typeof a=="boolean")return J.dO.prototype
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b7.prototype
if(typeof a=="symbol")return J.cb.prototype
if(typeof a=="bigint")return J.ca.prototype
return a}if(a instanceof A.n)return a
return J.iV(a)},
Y(a){if(typeof a=="string")return J.bL.prototype
if(a==null)return a
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b7.prototype
if(typeof a=="symbol")return J.cb.prototype
if(typeof a=="bigint")return J.ca.prototype
return a}if(a instanceof A.n)return a
return J.iV(a)},
N(a){if(a==null)return a
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b7.prototype
if(typeof a=="symbol")return J.cb.prototype
if(typeof a=="bigint")return J.ca.prototype
return a}if(a instanceof A.n)return a
return J.iV(a)},
nd(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.c9.prototype
return J.cB.prototype}if(a==null)return a
if(!(a instanceof A.n))return J.bu.prototype
return a},
ne(a){if(typeof a=="number")return J.bK.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bu.prototype
return a},
nf(a){if(typeof a=="number")return J.bK.prototype
if(typeof a=="string")return J.bL.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bu.prototype
return a},
ng(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.b7.prototype
if(typeof a=="symbol")return J.cb.prototype
if(typeof a=="bigint")return J.ca.prototype
return a}if(a instanceof A.n)return a
return J.iV(a)},
a8(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.c1(a).F(a,b)},
lg(a,b){if(typeof a=="number"&&typeof b=="number")return a-b
return J.ne(a).O(a,b)},
jO(a,b){if(typeof b==="number")if(Array.isArray(a)||A.nn(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.N(a).h(a,b)},
lh(a,b,c){return J.N(a).j(a,b,c)},
bz(a,b){return J.N(a).n(a,b)},
li(a,b,c){return J.ng(a).bY(a,b,c)},
aW(a,b){return J.N(a).aG(a,b)},
cn(a,b){return J.nf(a).K(a,b)},
lj(a,b){return J.N(a).E(a,b)},
ds(a,b){return J.N(a).H(a,b)},
lk(a,b,c,d){return J.N(a).a0(a,b,c,d)},
ll(a,b){return J.N(a).N(a,b)},
ek(a){return J.N(a).gB(a)},
z(a){return J.c1(a).gC(a)},
c5(a){return J.Y(a).gt(a)},
jh(a){return J.N(a).gI(a)},
B(a){return J.N(a).gp(a)},
jP(a){return J.N(a).gv(a)},
ab(a){return J.Y(a).gl(a)},
jQ(a){return J.N(a).gca(a)},
lm(a){return J.c1(a).gL(a)},
el(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.nd(a).gbj(a)},
ln(a,b,c){return J.N(a).aw(a,b,c)},
bA(a,b,c){return J.N(a).aa(a,b,c)},
lo(a,b){return J.Y(a).sl(a,b)},
lp(a,b,c,d,e){return J.N(a).X(a,b,c,d,e)},
dt(a,b){return J.N(a).Y(a,b)},
lq(a,b){return J.N(a).M(a,b)},
aX(a){return J.c1(a).q(a)},
dL:function dL(){},
dO:function dO(){},
cA:function cA(){},
cC:function cC(){},
bo:function bo(){},
dZ:function dZ(){},
bu:function bu(){},
b7:function b7(){},
ca:function ca(){},
cb:function cb(){},
A:function A(a){this.$ti=a},
dM:function dM(){},
fA:function fA(a){this.$ti=a},
bB:function bB(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bK:function bK(){},
c9:function c9(){},
cB:function cB(){},
bL:function bL(){}},A={jl:function jl(){},
cr(a,b,c){if(u.O.b(a))return new A.d1(a,b.i("@<0>").D(c).i("d1<1,2>"))
return new A.bD(a,b.i("@<0>").D(c).i("bD<1,2>"))},
k2(a){return new A.bN("Field '"+a+"' has been assigned during initialization.")},
lK(a){return new A.bN("Field '"+a+"' has not been initialized.")},
lJ(a){return new A.bN("Field '"+a+"' has already been initialized.")},
y(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
bt(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
n_(a,b,c){return a},
jH(a){var t,s
for(t=$.ay.length,s=0;s<t;++s)if(a===$.ay[s])return!0
return!1},
bf(a,b,c,d){A.ak(b,"start")
if(c!=null){A.ak(c,"end")
if(b>c)A.au(A.at(b,0,c,"start",null))}return new A.a2(a,b,c,d.i("a2<0>"))},
aT(a,b,c,d){if(u.O.b(a))return new A.b1(a,b,c.i("@<0>").D(d).i("b1<1,2>"))
return new A.ap(a,b,c.i("@<0>").D(d).i("ap<1,2>"))},
kg(a,b,c){var t="count"
if(u.O.b(a)){A.cp(b,t,u.S)
A.ak(b,t)
return new A.c8(a,b,c.i("c8<0>"))}A.cp(b,t,u.S)
A.ak(b,t)
return new A.be(a,b,c.i("be<0>"))},
fy(a,b,c){return new A.c7(a,b,c.i("c7<0>"))},
V(){return new A.cd("No element")},
k_(){return new A.cd("Too few elements")},
e2(a,b,c,d,e){if(c-b<=32)A.lY(a,b,c,d,e)
else A.lX(a,b,c,d,e)},
lY(a,b,c,d,e){var t,s,r,q,p,o
for(t=b+1,s=J.N(a);t<=c;++t){r=s.h(a,t)
q=t
for(;;){if(q>b){p=d.$2(s.h(a,q-1),r)
if(typeof p!=="number")return p.W()
p=p>0}else p=!1
if(!p)break
o=q-1
s.j(a,q,s.h(a,o))
q=o}s.j(a,q,r)}},
lX(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k=B.c.U(a4-a3+1,6),j=a3+k,i=a4-k,h=B.c.U(a3+a4,2),g=h-k,f=h+k,e=J.N(a2),d=e.h(a2,j),c=e.h(a2,g),b=e.h(a2,h),a=e.h(a2,f),a0=e.h(a2,i),a1=a5.$2(d,c)
if(typeof a1!=="number")return a1.W()
if(a1>0){t=c
c=d
d=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.W()
if(a1>0){t=a0
a0=a
a=t}a1=a5.$2(d,b)
if(typeof a1!=="number")return a1.W()
if(a1>0){t=b
b=d
d=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.W()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(d,a)
if(typeof a1!=="number")return a1.W()
if(a1>0){t=a
a=d
d=t}a1=a5.$2(b,a)
if(typeof a1!=="number")return a1.W()
if(a1>0){t=a
a=b
b=t}a1=a5.$2(c,a0)
if(typeof a1!=="number")return a1.W()
if(a1>0){t=a0
a0=c
c=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.W()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.W()
if(a1>0){t=a0
a0=a
a=t}e.j(a2,j,d)
e.j(a2,h,b)
e.j(a2,i,a0)
e.j(a2,g,e.h(a2,a3))
e.j(a2,f,e.h(a2,a4))
s=a3+1
r=a4-1
q=J.a8(a5.$2(c,a),0)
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
A.e2(a2,a3,s-2,a5,a6)
A.e2(a2,r+2,a4,a5,a6)
if(q)return
if(s<j&&r>i){while(J.a8(a5.$2(e.h(a2,s),c),0))++s
while(J.a8(a5.$2(e.h(a2,r),a),0))--r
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
break}}A.e2(a2,s,r,a5,a6)}else A.e2(a2,s,r,a5,a6)},
bv:function bv(){},
cs:function cs(a,b){this.a=a
this.$ti=b},
bD:function bD(a,b){this.a=a
this.$ti=b},
d1:function d1(a,b){this.a=a
this.$ti=b},
cY:function cY(){},
i8:function i8(a,b){this.a=a
this.b=b},
aY:function aY(a,b){this.a=a
this.$ti=b},
bE:function bE(a,b){this.a=a
this.$ti=b},
eQ:function eQ(a,b){this.a=a
this.b=b},
eP:function eP(a){this.a=a},
bN:function bN(a){this.a=a},
i0:function i0(){},
q:function q(){},
w:function w(){},
a2:function a2(a,b,c,d){var _=this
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
b1:function b1(a,b,c){this.a=a
this.b=b
this.$ti=c},
cG:function cG(a,b,c){var _=this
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
a6:function a6(a,b,c){this.a=a
this.b=b
this.$ti=c},
be:function be(a,b,c){this.a=a
this.b=b
this.$ti=c},
c8:function c8(a,b,c){this.a=a
this.b=b
this.$ti=c},
cT:function cT(a,b,c){this.a=a
this.b=b
this.$ti=c},
bH:function bH(a){this.$ti=a},
cx:function cx(a){this.$ti=a},
bJ:function bJ(a,b,c){this.a=a
this.b=b
this.$ti=c},
c7:function c7(a,b,c){this.a=a
this.b=b
this.$ti=c},
aw:function aw(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
U:function U(){},
S:function S(a,b){this.a=a
this.$ti=b},
dj:function dj(){},
bm(a,b,c){var t,s,r,q,p,o,n,m=A.aH(a.gG(),!0,b),l=m.length,k=0
for(;;){if(!(k<l)){t=!0
break}s=m[k]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++k}if(t){r={}
for(q=0,k=0;k<m.length;m.length===l||(0,A.o)(m),++k,q=p){s=m[k]
c.a(a.h(0,s))
p=q+1
r[s]=q}o=A.aH(a.gR(),!0,c)
n=new A.av(r,o,b.i("@<0>").D(c).i("av<1,2>"))
n.$keys=m
return n}return new A.cu(A.lO(a,b,c),b.i("@<0>").D(c).i("cu<1,2>"))},
jW(){throw A.e(A.aL("Cannot modify unmodifiable Map"))},
lz(){throw A.e(A.aL("Cannot modify constant Set"))},
l3(a){var t=A.l2(a)
if(t!=null)return t
return"minified:"+a},
nn(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
L(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.aX(a)
return t},
e_(a){var t,s=$.k9
if(s==null)s=$.k9=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
e0(a){var t,s,r,q
if(a instanceof A.n)return A.ar(A.a_(a),null)
t=J.c1(a)
if(t===B.a8||t===B.aa||u.ak.b(a)){s=B.C(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.ar(A.a_(a),null)},
ka(a){var t,s,r
if(a==null||typeof a=="number"||A.jB(a))return J.aX(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.al)return a.q(0)
if(a instanceof A.bj)return a.bT(!0)
t=$.lf()
for(s=0;s<1;++s){r=t[s].dt(a)
if(r!=null)return r}return"Instance of '"+A.e0(a)+"'"},
af(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.b1(t,10)|55296)>>>0,t&1023|56320)}throw A.e(A.at(a,0,1114111,null,null))},
az(a){throw A.e(A.kM(a))},
a(a,b){if(a==null)J.ab(a)
throw A.e(A.iR(a,b))},
iR(a,b){var t,s="index",r=null
if(!A.kH(b))return new A.aO(!0,b,s,r)
t=A.Q(J.ab(a))
if(b<0||b>=t)return A.dI(b,t,a,r,s)
return new A.cO(r,r,!0,b,s,"Value not in range")},
n5(a,b,c){if(a<0||a>c)return A.at(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.at(b,a,c,"end",null)
return new A.aO(!0,b,"end",null)},
kM(a){return new A.aO(!0,a,null,null)},
eg(a){return a},
e(a){return A.a1(a,new Error())},
a1(a,b){var t
if(a==null)a=new A.cW()
b.dartException=a
t=A.ny
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
ny(){return J.aX(this.dartException)},
au(a,b){throw A.a1(a,b==null?new Error():b)},
I(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.au(A.mx(a,b,c),t)},
mx(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.cX("'"+t+"': Cannot "+p+" "+m+l+o)},
o(a){throw A.e(A.T(a))},
bh(a){var t,s,r,q,p,o
a=A.nt(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.h([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.i6(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
i7(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
ki(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
jm(a,b){var t=b==null,s=t?null:b.method
return new A.dP(a,s,t?null:b.receiver)},
jL(a){if(a==null)return new A.h2(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.c4(a,a.dartException)
return A.mZ(a)},
c4(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
mZ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.b1(s,16)&8191)===10)switch(r){case 438:return A.c4(a,A.jm(A.L(t)+" (Error "+r+")",null))
case 445:case 5007:A.L(t)
return A.c4(a,new A.cM())}}if(a instanceof TypeError){q=$.l5()
p=$.l6()
o=$.l7()
n=$.l8()
m=$.lb()
l=$.lc()
k=$.la()
$.l9()
j=$.le()
i=$.ld()
h=q.a6(t)
if(h!=null)return A.c4(a,A.jm(A.x(t),h))
else{h=p.a6(t)
if(h!=null){h.method="call"
return A.c4(a,A.jm(A.x(t),h))}else if(o.a6(t)!=null||n.a6(t)!=null||m.a6(t)!=null||l.a6(t)!=null||k.a6(t)!=null||n.a6(t)!=null||j.a6(t)!=null||i.a6(t)!=null){A.x(t)
return A.c4(a,new A.cM())}}return A.c4(a,new A.e6(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.cU()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.c4(a,new A.aO(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.cU()
return a},
l_(a){if(a==null)return J.z(a)
if(typeof a=="object")return A.e_(a)
return J.z(a)},
na(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.j(0,a[t],a[s])}return b},
nb(a,b){var t,s=a.length
for(t=0;t<s;++t)b.n(0,a[t])
return b},
mG(a,b,c,d,e,f){u._.a(a)
switch(A.Q(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.ic("Unsupported number of arguments for wrapped closure"))},
n1(a,b){var t=a.$identity
if(!!t)return t
t=A.n2(a,b)
a.$identity=t
return t},
n2(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.mG)},
ly(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.e3().constructor.prototype):Object.create(new A.c6(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.jV(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.lu(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.jV(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
lu(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.lr)}throw A.e("Error in functionType of tearoff")},
lv(a,b,c,d){var t=A.jU
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
jV(a,b,c,d){if(c)return A.lx(a,b,d)
return A.lv(b.length,d,a,b)},
lw(a,b,c,d){var t=A.jU,s=A.ls
switch(b?-1:a){case 0:throw A.e(new A.e1("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
lx(a,b,c){var t,s
if($.jS==null)$.jS=A.jR("interceptor")
if($.jT==null)$.jT=A.jR("receiver")
t=b.length
s=A.lw(t,c,a,b)
return s},
jD(a){return A.ly(a)},
lr(a,b){return A.dg(v.typeUniverse,A.a_(a.a),b)},
jU(a){return a.a},
ls(a){return a.b},
jR(a){var t,s,r,q=new A.c6("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.e(A.H("Field name "+a+" not found.",null))},
iU(a){return v.getIsolateTag(a)},
nS(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
no(a){var t,s,r,q,p,o=A.x($.kU.$1(a)),n=$.iS[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.iZ[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.iu($.kL.$2(a,o))
if(r!=null){n=$.iS[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.iZ[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.j0(t)
$.iS[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.iZ[o]=t
return t}if(q==="-"){p=A.j0(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.l0(a,t)
if(q==="*")throw A.e(A.kj(o))
if(v.leafTags[o]===true){p=A.j0(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.l0(a,t)},
l0(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.jI(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
j0(a){return J.jI(a,!1,null,!!a.$iax)},
nq(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.j0(t)
else return J.jI(t,c,null,null)},
nj(){if(!0===$.jG)return
$.jG=!0
A.nk()},
nk(){var t,s,r,q,p,o,n,m
$.iS=Object.create(null)
$.iZ=Object.create(null)
A.ni()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.l1.$1(p)
if(o!=null){n=A.nq(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
ni(){var t,s,r,q,p,o,n=B.a_()
n=A.cl(B.a0,A.cl(B.a1,A.cl(B.D,A.cl(B.D,A.cl(B.a2,A.cl(B.a3,A.cl(B.a4(B.C),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.kU=new A.iW(q)
$.kL=new A.iX(p)
$.l1=new A.iY(o)},
cl(a,b){return a(b)||b},
n4(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
nt(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
G:function G(a,b){this.a=a
this.b=b},
ch:function ch(a,b,c){this.a=a
this.b=b
this.c=c},
cu:function cu(a,b){this.a=a
this.$ti=b},
ct:function ct(){},
av:function av(a,b,c){this.a=a
this.b=b
this.$ti=c},
bW:function bW(a,b){this.a=a
this.$ti=b},
bX:function bX(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cv:function cv(){},
cw:function cw(a,b,c){this.a=a
this.b=b
this.$ti=c},
dJ:function dJ(){},
aQ:function aQ(a,b){this.a=a
this.$ti=b},
cR:function cR(){},
i6:function i6(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cM:function cM(){},
dP:function dP(a,b,c){this.a=a
this.b=b
this.c=c},
e6:function e6(a){this.a=a},
h2:function h2(a){this.a=a},
al:function al(){},
dx:function dx(){},
dy:function dy(){},
e4:function e4(){},
e3:function e3(){},
c6:function c6(a,b){this.a=a
this.b=b},
e1:function e1(a){this.a=a},
b8:function b8(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fB:function fB(a){this.a=a},
fY:function fY(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
O:function O(a,b){this.a=a
this.$ti=b},
aF:function aF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
D:function D(a,b){this.a=a
this.$ti=b},
ad:function ad(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
E:function E(a,b){this.a=a
this.$ti=b},
am:function am(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
iW:function iW(a){this.a=a},
iX:function iX(a){this.a=a},
iY:function iY(a){this.a=a},
bj:function bj(){},
cf:function cf(){},
cg:function cg(){},
nw(a){throw A.a1(A.k2(a),new Error())},
ej(){throw A.a1(A.lK(""),new Error())},
jK(){throw A.a1(A.lJ(""),new Error())},
nx(){throw A.a1(A.k2(""),new Error())},
m3(a){var t=new A.ie(a)
return t.b=t},
ie:function ie(a){this.b=null
this.c=a},
dk(a){var t,s,r
if(u.aP.b(a))return a
t=J.Y(a)
s=A.aj(t.gl(a),null,!1,u.A)
for(r=0;r<t.gl(a);++r)B.a.j(s,r,t.h(a,r))
return s},
lS(a,b,c){return new Float64Array(a,b,c)},
bk(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.iR(b,a))},
bx(a,b,c){var t
if(!(a>>>0!==a))t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.e(A.n5(a,b,c))
return b},
bP:function bP(){},
cK:function cK(){},
ir:function ir(a){this.a=a},
dS:function dS(){},
ae:function ae(){},
bq:function bq(){},
cJ:function cJ(){},
dT:function dT(){},
cH:function cH(){},
dU:function dU(){},
cI:function cI(){},
dV:function dV(){},
dW:function dW(){},
dX:function dX(){},
cL:function cL(){},
dY:function dY(){},
d8:function d8(){},
d9:function d9(){},
da:function da(){},
db:function db(){},
jr(a,b){var t=b.c
return t==null?b.c=A.de(a,"jY",[b.x]):t},
kd(a){var t=a.w
if(t===6||t===7)return A.kd(a.x)
return t===11||t===12},
lW(a){return a.as},
W(a){return A.iq(v.typeUniverse,a,!1)},
nm(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.by(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
by(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.by(a0,t,a2,a3)
if(s===t)return a1
return A.kv(a0,s,!0)
case 7:t=a1.x
s=A.by(a0,t,a2,a3)
if(s===t)return a1
return A.ku(a0,s,!0)
case 8:r=a1.y
q=A.ck(a0,r,a2,a3)
if(q===r)return a1
return A.de(a0,a1.x,q)
case 9:p=a1.x
o=A.by(a0,p,a2,a3)
n=a1.y
m=A.ck(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.jx(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.ck(a0,k,a2,a3)
if(j===k)return a1
return A.kw(a0,l,j)
case 11:i=a1.x
h=A.by(a0,i,a2,a3)
g=a1.y
f=A.mW(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.kt(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.ck(a0,e,a2,a3)
p=a1.x
o=A.by(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.jy(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.e(A.dv("Attempted to substitute unexpected RTI kind "+a))}},
ck(a,b,c,d){var t,s,r,q,p=b.length,o=A.is(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.by(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
mX(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.is(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.by(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
mW(a,b,c,d){var t,s=b.a,r=A.ck(a,s,c,d),q=b.b,p=A.ck(a,q,c,d),o=b.c,n=A.mX(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.e9()
t.a=r
t.b=p
t.c=n
return t},
h(a,b){a[v.arrayRti]=b
return a},
iQ(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.nh(t)
return a.$S()}return null},
nl(a,b){var t
if(A.kd(b))if(a instanceof A.al){t=A.iQ(a)
if(t!=null)return t}return A.a_(a)},
a_(a){if(a instanceof A.n)return A.k(a)
if(Array.isArray(a))return A.u(a)
return A.jA(J.c1(a))},
u(a){var t=a[v.arrayRti],s=u.gn
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
k(a){var t=a.$ti
return t!=null?t:A.jA(a)},
jA(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.mE(a,t)},
mE(a,b){var t=a instanceof A.al?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.mn(v.typeUniverse,t.name)
b.$ccache=s
return s},
nh(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.iq(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
aD(a){return A.aV(A.k(a))},
jF(a){var t=A.iQ(a)
return A.aV(t==null?A.a_(a):t)},
jC(a){var t
if(a instanceof A.bj)return A.n8(a.$r,a.aX())
t=a instanceof A.al?A.iQ(a):null
if(t!=null)return t
if(u.dm.b(a))return J.lm(a).a
if(Array.isArray(a))return A.u(a)
return A.a_(a)},
aV(a){var t=a.r
return t==null?a.r=new A.ip(a):t},
n8(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.a(r,0)
t=A.dg(v.typeUniverse,A.jC(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.ky(v.typeUniverse,t,A.jC(r[s]))}return A.dg(v.typeUniverse,t,a)},
aN(a){return A.aV(A.iq(v.typeUniverse,a,!1))},
mD(a){var t=this
t.b=A.mV(t)
return t.b(a)},
mV(a){var t,s,r,q,p
if(a===u.K)return A.mM
if(A.c2(a))return A.mQ
t=a.w
if(t===6)return A.mB
if(t===1)return A.kJ
if(t===7)return A.mH
s=A.mU(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.c2)){a.f="$i"+r
if(r==="j")return A.mK
if(a===u.m)return A.mJ
return A.mP}}else if(t===10){q=A.n4(a.x,a.y)
p=q==null?A.kJ:q
return p==null?A.kB(p):p}return A.mz},
mU(a){if(a.w===8){if(a===u.S)return A.kH
if(a===u.V||a===u.o)return A.mL
if(a===u.N)return A.mO
if(a===u.y)return A.jB}return null},
mC(a){var t=this,s=A.my
if(A.c2(t))s=A.mu
else if(t===u.K)s=A.kB
else if(A.cm(t)){s=A.mA
if(t===u.gs)s=A.ms
else if(t===u.dk)s=A.iu
else if(t===u.fQ)s=A.mq
else if(t===u.cg)s=A.jz
else if(t===u.cD)s=A.mr
else if(t===u.an)s=A.mt}else if(t===u.S)s=A.Q
else if(t===u.N)s=A.x
else if(t===u.y)s=A.c0
else if(t===u.o)s=A.a3
else if(t===u.V)s=A.a9
else if(t===u.m)s=A.it
t.a=s
return t.a(a)},
mz(a){var t=this
if(a==null)return A.cm(t)
return A.kV(v.typeUniverse,A.nl(a,t),t)},
mB(a){if(a==null)return!0
return this.x.b(a)},
mP(a){var t,s=this
if(a==null)return A.cm(s)
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.c1(a)[t]},
mK(a){var t,s=this
if(a==null)return A.cm(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.c1(a)[t]},
mJ(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
kI(a){if(typeof a=="object"){if(a instanceof A.n)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
my(a){var t=this
if(a==null){if(A.cm(t))return a}else if(t.b(a))return a
throw A.a1(A.kE(a,t),new Error())},
mA(a){var t=this
if(a==null||t.b(a))return a
throw A.a1(A.kE(a,t),new Error())},
kE(a,b){return new A.ci("TypeError: "+A.kn(a,A.ar(b,null)))},
kN(a,b,c,d){if(A.kV(v.typeUniverse,a,b))return a
throw A.a1(A.mf("The type argument '"+A.ar(a,null)+"' is not a subtype of the type variable bound '"+A.ar(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
kn(a,b){return A.dD(a)+": type '"+A.ar(A.jC(a),null)+"' is not a subtype of type '"+b+"'"},
mf(a){return new A.ci("TypeError: "+a)},
aC(a,b){return new A.ci("TypeError: "+A.kn(a,b))},
mH(a){var t=this
return t.x.b(a)||A.jr(v.typeUniverse,t).b(a)},
mM(a){return a!=null},
kB(a){if(a!=null)return a
throw A.a1(A.aC(a,"Object"),new Error())},
mQ(a){return!0},
mu(a){return a},
kJ(a){return!1},
jB(a){return!0===a||!1===a},
c0(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a1(A.aC(a,"bool"),new Error())},
mq(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a1(A.aC(a,"bool?"),new Error())},
a9(a){if(typeof a=="number")return a
throw A.a1(A.aC(a,"double"),new Error())},
mr(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aC(a,"double?"),new Error())},
kH(a){return typeof a=="number"&&Math.floor(a)===a},
Q(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a1(A.aC(a,"int"),new Error())},
ms(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a1(A.aC(a,"int?"),new Error())},
mL(a){return typeof a=="number"},
a3(a){if(typeof a=="number")return a
throw A.a1(A.aC(a,"num"),new Error())},
jz(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aC(a,"num?"),new Error())},
mO(a){return typeof a=="string"},
x(a){if(typeof a=="string")return a
throw A.a1(A.aC(a,"String"),new Error())},
iu(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a1(A.aC(a,"String?"),new Error())},
it(a){if(A.kI(a))return a
throw A.a1(A.aC(a,"JSObject"),new Error())},
mt(a){if(a==null)return a
if(A.kI(a))return a
throw A.a1(A.aC(a,"JSObject?"),new Error())},
kK(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.ar(a[r],b)
return t},
mT(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.kK(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.ar(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
kF(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.h([],u.s)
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
if(m===8){q=A.mY(a.x)
p=a.y
return p.length>0?q+("<"+A.kK(p,b)+">"):q}if(m===10)return A.mT(a,b)
if(m===11)return A.kF(a,b,null)
if(m===12)return A.kF(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
mY(a){var t=A.l2(a)
if(t!=null)return t
return"minified:"+a},
mo(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
mn(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.iq(a,b,!1)
else if(typeof n=="number"){t=n
s=A.df(a,5,"#")
r=A.is(t)
for(q=0;q<t;++q)r[q]=s
p=A.de(a,b,r)
o[b]=p
return p}else return n},
mm(a,b){return A.kz(a.tR,b)},
ml(a,b){return A.kz(a.eT,b)},
iq(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.kx(a,null,b,!1)
s.set(b,t)
return t},
dg(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.kx(a,b,c,!0)
r.set(c,s)
return s},
ky(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.jx(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
kx(a,b,c,d){return A.mc(A.m6(a,b,c,d))},
bw(a,b){b.a=A.mC
b.b=A.mD
return b},
df(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aJ(null,null)
t.w=b
t.as=c
s=A.bw(a,t)
a.eC.set(c,s)
return s},
kv(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.mj(a,b,s,c)
a.eC.set(s,t)
return t},
mj(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.c2(b))if(!(b===u.P||b===u.u))if(t!==6)s=t===7&&A.cm(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.aJ(null,null)
r.w=6
r.x=b
r.as=c
return A.bw(a,r)},
ku(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.mh(a,b,s,c)
a.eC.set(s,t)
return t},
mh(a,b,c,d){var t,s
if(d){t=b.w
if(A.c2(b)||b===u.K)return b
else if(t===1)return A.de(a,"jY",[b])
else if(b===u.P||b===u.u)return u.eH}s=new A.aJ(null,null)
s.w=7
s.x=b
s.as=c
return A.bw(a,s)},
mk(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aJ(null,null)
t.w=13
t.x=b
t.as=r
s=A.bw(a,t)
a.eC.set(r,s)
return s},
dd(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
mg(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
de(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.dd(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aJ(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bw(a,s)
a.eC.set(q,r)
return r},
jx(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.dd(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aJ(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bw(a,p)
a.eC.set(r,o)
return o},
kw(a,b,c){var t,s,r="+"+(b+"("+A.dd(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aJ(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bw(a,t)
a.eC.set(r,s)
return s},
kt(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.dd(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.dd(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.mg(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aJ(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bw(a,q)
a.eC.set(s,p)
return p},
jy(a,b,c,d){var t,s=b.as+("<"+A.dd(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.mi(a,b,c,s,d)
a.eC.set(s,t)
return t},
mi(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.is(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.by(a,b,s,0)
n=A.ck(a,c,s,0)
return A.jy(a,o,n,c!==n)}}m=new A.aJ(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bw(a,m)},
m6(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
mc(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.m8(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.kp(a,s,m,l,!1)
else if(r===46)s=A.kp(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bY(a.u,a.e,l.pop()))
break
case 94:l.push(A.mk(a.u,l.pop()))
break
case 35:l.push(A.df(a.u,5,"#"))
break
case 64:l.push(A.df(a.u,2,"@"))
break
case 126:l.push(A.df(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.ma(a,l)
break
case 38:A.m9(a,l)
break
case 63:q=a.u
l.push(A.kv(q,A.bY(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.ku(q,A.bY(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.m7(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.kq(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.md(a.u,a.e,p)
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
return A.bY(a.u,a.e,n)},
m8(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
kp(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.mo(t,p.x)[q]
if(o==null)A.au('No "'+q+'" in "'+A.lW(p)+'"')
d.push(A.dg(t,p,o))}else d.push(q)
return n},
ma(a,b){var t,s=a.u,r=A.ko(a,b),q=b.pop()
if(typeof q=="string")b.push(A.de(s,q,r))
else{t=A.bY(s,a.e,q)
switch(t.w){case 11:b.push(A.jy(s,t,r,a.n))
break
default:b.push(A.jx(s,t,r))
break}}},
m7(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.ko(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bY(q,a.e,p)
r=new A.e9()
r.a=t
r.b=o
r.c=n
b.push(A.kt(q,s,r))
return
case-4:b.push(A.kw(q,b.pop(),t))
return
default:throw A.e(A.dv("Unexpected state under `()`: "+A.L(p)))}},
m9(a,b){var t=b.pop()
if(0===t){b.push(A.df(a.u,1,"0&"))
return}if(1===t){b.push(A.df(a.u,4,"1&"))
return}throw A.e(A.dv("Unexpected extended operation "+A.L(t)))},
ko(a,b){var t=b.splice(a.p)
A.kq(a.u,a.e,t)
a.p=b.pop()
return t},
bY(a,b,c){if(typeof c=="string")return A.de(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.mb(a,b,c)}else return c},
kq(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bY(a,b,c[t])},
md(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bY(a,b,c[t])},
mb(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.e(A.dv("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.e(A.dv("Bad index "+c+" for "+b.q(0)))},
kV(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.a4(a,b,null,c,null)
s.set(c,t)}return t},
a4(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.c2(d))return!0
t=b.w
if(t===4)return!0
if(A.c2(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.a4(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.u){if(r===7)return A.a4(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.K){if(t===7)return A.a4(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.a4(a,b.x,c,d,e))return!1
return A.a4(a,A.jr(a,b),c,d,e)}if(t===6)return A.a4(a,q,c,d,e)&&A.a4(a,b.x,c,d,e)
if(r===7){if(A.a4(a,b,c,d.x,e))return!0
return A.a4(a,b,c,A.jr(a,d),e)}if(r===6)return A.a4(a,b,c,q,e)||A.a4(a,b,c,d.x,e)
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
if(!A.a4(a,k,c,j,e)||!A.a4(a,j,e,k,c))return!1}return A.kG(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.kG(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.mI(a,b,c,d,e)}if(p&&r===10)return A.mN(a,b,c,d,e)
return!1},
kG(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.a4(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.a4(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.a4(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.a4(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.a4(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
mI(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.dg(a,b,s[p])
return A.kA(a,q,null,c,d.y,e)}return A.kA(a,b.y,null,c,d.y,e)},
kA(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.a4(a,b[t],d,e[t],f))return!1
return!0},
mN(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.a4(a,s[t],c,r[t],e))return!1
return!0},
cm(a){var t=a.w,s=!0
if(!(a===u.P||a===u.u))if(!A.c2(a))if(t!==6)s=t===7&&A.cm(a.x)
return s},
c2(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
kz(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
is(a){return a>0?new Array(a):v.typeUniverse.sEA},
aJ:function aJ(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
e9:function e9(){this.c=this.b=this.a=null},
ip:function ip(a){this.a=a},
e8:function e8(){},
ci:function ci(a){this.a=a},
ks(a,b,c){return 0},
aM:function aM(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aB:function aB(a,b){this.a=a
this.$ti=b},
lC(a,b){return new A.d3(a.i("@<0>").D(b).i("d3<1,2>"))},
jt(a,b){var t=a[b]
return t===a?null:t},
jv(a,b,c){if(c==null)a[b]=a
else a[b]=c},
ju(){var t=Object.create(null)
A.jv(t,"<non-identifier-key>",t)
delete t["<non-identifier-key>"]
return t},
k5(a,b){return new A.b8(a.i("@<0>").D(b).i("b8<1,2>"))},
an(a,b,c){return b.i("@<0>").D(c).i("k4<1,2>").a(A.na(a,new A.b8(b.i("@<0>").D(c).i("b8<1,2>"))))},
l(a,b){return new A.b8(a.i("@<0>").D(b).i("b8<1,2>"))},
jo(a){return new A.aU(a.i("aU<0>"))},
aG(a){return new A.aU(a.i("aU<0>"))},
aS(a,b){return b.i("k6<0>").a(A.nb(a,new A.aU(b.i("aU<0>"))))},
jw(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
ed(a,b,c){var t=new A.ag(a,b,c.i("ag<0>"))
t.c=a.e
return t},
jj(a,b){var t=J.B(a)
if(t.k())return t.gm()
return null},
lO(a,b,c){var t=A.k5(b,c)
a.N(0,new A.fZ(t,b,c))
return t},
h_(a,b,c){var t=A.k5(b,c)
t.u(0,a)
return t},
lP(a,b){var t,s,r=A.jo(b)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.o)(a),++s)r.n(0,b.a(a[s]))
return r},
cE(a,b){var t=A.jo(b)
t.u(0,a)
return t},
lQ(a,b){var t=u.h
return J.cn(t.a(a),t.a(b))},
jp(a){var t,s
if(A.jH(a))return"{...}"
t=new A.ce("")
try{s={}
B.a.n($.ay,a)
t.a+="{"
s.a=!0
a.N(0,new A.h1(s,t))
t.a+="}"}finally{if(0>=$.ay.length)return A.a($.ay,-1)
$.ay.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
lR(a){return 8},
mp(){throw A.e(A.aL("Cannot change an unmodifiable set"))},
d3:function d3(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
id:function id(a){this.a=a},
bV:function bV(a,b){this.a=a
this.$ti=b},
d4:function d4(a,b,c){var _=this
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
ec:function ec(a){this.a=a
this.b=null},
ag:function ag(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
fZ:function fZ(a,b,c){this.a=a
this.b=b
this.c=c},
t:function t(){},
F:function F(){},
h0:function h0(a){this.a=a},
h1:function h1(a,b){this.a=a
this.b=b},
d6:function d6(a,b){this.a=a
this.$ti=b},
d7:function d7(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
dh:function dh(){},
cc:function cc(){},
bT:function bT(a,b){this.a=a
this.$ti=b},
cF:function cF(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
d5:function d5(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
bd:function bd(){},
dc:function dc(){},
ee:function ee(){},
bU:function bU(a,b){this.a=a
this.$ti=b},
cj:function cj(){},
di:function di(){},
mS(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.jL(s)
r=A.dE(String(t))
throw A.e(r)}r=A.iP(q)
return r},
iP(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.ea(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.iP(a[t])
return a},
k1(a,b,c){return new A.cD(a,b)},
mw(a){return a.e3()},
m4(a,b){return new A.ii(a,[],A.n3())},
m5(a,b,c){var t,s=new A.ce(""),r=A.m4(s,b)
r.aO(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
ea:function ea(a,b){this.a=a
this.b=b
this.c=null},
ih:function ih(a){this.a=a},
eb:function eb(a){this.a=a},
dz:function dz(){},
dB:function dB(){},
cD:function cD(a,b){this.a=a
this.b=b},
dQ:function dQ(a,b){this.a=a
this.b=b},
fC:function fC(){},
fE:function fE(a){this.b=a},
fD:function fD(a){this.a=a},
ij:function ij(){},
ik:function ik(a,b){this.a=a
this.b=b},
ii:function ii(a,b,c){this.c=a
this.a=b
this.b=c},
aj(a,b,c,d){var t,s=c?J.jk(a,d):J.k0(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
aH(a,b,c){var t,s=A.h([],c.i("A<0>"))
for(t=J.B(a);t.k();)B.a.n(s,c.a(t.gm()))
if(b)return s
s.$flags=1
return s},
v(a,b){var t,s
if(Array.isArray(a))return A.h(a.slice(0),b.i("A<0>"))
t=A.h([],b.i("A<0>"))
for(s=J.B(a);s.k();)B.a.n(t,s.gm())
return t},
ao(a,b){var t=A.aH(a,!1,b)
t.$flags=3
return t},
kh(a,b,c){var t=J.B(b)
if(!t.k())return a
if(c.length===0){do a+=A.L(t.gm())
while(t.k())}else{a+=A.L(t.gm())
while(t.k())a=a+c+A.L(t.gm())}return a},
jX(a){return a.gdF()},
bI(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.e(A.co(b,"name","No enum value with that name"))},
dD(a){if(typeof a=="number"||A.jB(a)||a==null)return J.aX(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ka(a)},
dv(a){return new A.du(a)},
H(a,b){return new A.aO(!1,null,b,a)},
co(a,b,c){return new A.aO(!0,a,b,c)},
cp(a,b,c){return a},
at(a,b,c,d,e){return new A.cO(b,c,!0,a,d,"Invalid value")},
br(a,b,c){if(0>a||a>c)throw A.e(A.at(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.at(b,a,c,"end",null))
return b}return c},
ak(a,b){if(a<0)throw A.e(A.at(a,0,null,b,null))
return a},
dI(a,b,c,d,e){return new A.dH(b,!0,a,e,"Index out of range")},
jZ(a,b,c){if(0>a||a>=b)throw A.e(A.dI(a,b,c,null,"index"))
return a},
aL(a){return new A.cX(a)},
kj(a){return new A.e5(a)},
aK(a){return new A.cd(a)},
T(a){return new A.dA(a)},
dE(a){return new A.cz(a)},
lF(a,b){if(a<=0)return new A.bH(b.i("bH<0>"))
if(!b.i("0(c)").b(A.kO()))throw A.e(A.H("Generator must be supplied or element type must allow integers","generator"))
return new A.d2(a,A.kO(),b.i("d2<0>"))},
lG(a,b,c){var t,s
if(A.jH(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.h([],u.s)
B.a.n($.ay,a)
try{A.mR(a,t)}finally{if(0>=$.ay.length)return A.a($.ay,-1)
$.ay.pop()}s=A.kh(b,u.hf.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
fz(a,b,c){var t,s
if(A.jH(a))return b+"..."+c
t=new A.ce(b)
B.a.n($.ay,a)
try{s=t
s.a=A.kh(s.a,a,", ")}finally{if(0>=$.ay.length)return A.a($.ay,-1)
$.ay.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
m2(a){return A.Q(a)},
mR(a,b){var t,s,r,q,p,o,n,m=a.gp(a),l=0,k=0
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
k7(a,b,c,d,e){return new A.bE(a,b.i("@<0>").D(c).D(d).D(e).i("bE<1,2,3,4>"))},
aI(a,b,c,d,e,f,g,h,i,j){var t
if(B.b===c){t=J.z(a)
b=J.z(b)
return A.bt(A.y(A.y($.bl(),t),b))}if(B.b===d){t=J.z(a)
b=J.z(b)
c=J.z(c)
return A.bt(A.y(A.y(A.y($.bl(),t),b),c))}if(B.b===e){t=J.z(a)
b=J.z(b)
c=J.z(c)
d=J.z(d)
return A.bt(A.y(A.y(A.y(A.y($.bl(),t),b),c),d))}if(B.b===f){t=J.z(a)
b=J.z(b)
c=J.z(c)
d=J.z(d)
e=e.gC(e)
return A.bt(A.y(A.y(A.y(A.y(A.y($.bl(),t),b),c),d),e))}if(B.b===g){t=J.z(a)
b=J.z(b)
c=J.z(c)
d=J.z(d)
e=e.gC(e)
f=J.z(f)
return A.bt(A.y(A.y(A.y(A.y(A.y(A.y($.bl(),t),b),c),d),e),f))}if(B.b===h){t=J.z(a)
b=J.z(b)
c=J.z(c)
d=J.z(d)
e=e.gC(e)
f=J.z(f)
g=J.z(g)
return A.bt(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bl(),t),b),c),d),e),f),g))}if(B.b===i){t=J.z(a)
b=J.z(b)
c=J.z(c)
d=J.z(d)
e=e.gC(e)
f=J.z(f)
g=J.z(g)
h=h.gC(h)
return A.bt(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bl(),t),b),c),d),e),f),g),h))}if(B.b===j){t=J.z(a)
b=J.z(b)
c=J.z(c)
d=J.z(d)
e=e.gC(e)
f=J.z(f)
g=J.z(g)
h=h.gC(h)
i=J.z(i)
return A.bt(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bl(),t),b),c),d),e),f),g),h),i))}t=J.z(a)
b=J.z(b)
c=J.z(c)
d=J.z(d)
e=e.gC(e)
f=J.z(f)
g=J.z(g)
h=h.gC(h)
i=J.z(i)
j=J.z(j)
j=A.bt(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bl(),t),b),c),d),e),f),g),h),i),j))
return j},
kf(a,b){return new A.bU(A.cE(a,b),b.i("bU<0>"))},
e7:function e7(){},
X:function X(){},
du:function du(a){this.a=a},
cW:function cW(){},
aO:function aO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cO:function cO(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dH:function dH(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cX:function cX(a){this.a=a},
e5:function e5(a){this.a=a},
cd:function cd(a){this.a=a},
dA:function dA(a){this.a=a},
cU:function cU(){},
ic:function ic(a){this.a=a},
cz:function cz(a){this.a=a},
f:function f(){},
d2:function d2(a,b,c){this.a=a
this.b=b
this.$ti=c},
C:function C(a,b,c){this.a=a
this.b=b
this.$ti=c},
bQ:function bQ(){},
n:function n(){},
ce:function ce(a){this.a=a},
cP(a,b){var t=a.a,s=b.a,r=a.b,q=b.b
return new A.m(Math.min(t,s),Math.min(r,q),Math.max(t,s),Math.max(r,q))},
hp(a,b,c){var t=a.a-c/2,s=a.b-b/2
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
a7(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=J.N(a0)
if(a.S(a0,new A.j4()))return!1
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
d=new A.j5(f)
if(d.$4(q,p,g.a,e)&&d.$4(m,l,g.b,g.d)&&f.a<f.b)return!1}}return!0},
j4:function j4(){},
j5:function j5(a){this.a=a},
nr(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=A.l(u.N,u.z)
for(t=b.a,s=t.c,r=s.length,q=0;q<r;++q){p=s[q].a
o=t.bf(p)
n=a.h(0,p)
if(o.gl(0)===0){if(n!=null)j.j(0,p,n)
continue}m=new A.j1(o,b)
l=m.$1(c)
k=m.$1(d)
j.j(0,p,n==null?l:new A.m(l.a+n.a-k.a,l.b+n.b-k.b,l.c+n.c-k.c,l.d+n.d-k.d))}return j},
j1:function j1(a,b){this.a=a
this.b=b},
j2:function j2(a,b){this.a=a
this.b=b},
j3:function j3(){},
k3(a,b,c,d,e,f){var t,s,r,q=u.A
q=A.l(q,q)
for(t=e.gJ(),t=t.gp(t);t.k();){s=t.gm()
r=s.a
s=s.b
q.j(0,r,new A.aq(s.a,s.b))}q=new A.dR(a,A.bm(q,u.N,u.Y),d,b,f,c)
q.cm(a,b,c,d,e,f)
return q},
aE(a,b,c,d,e){var t=u.N,s=u.z,r=A.bm(c,t,s),q=A.bm(d,t,u.H),p=A.kf(b,t)
t=A.ao(a,t)
return new A.bO(q,c.gR().a0(0,A.lN(d,e),new A.fX(),s),r,p,t)},
lN(a,b){var t,s,r,q,p,o,n,m,l
if(a.gt(a))return B.W
for(t=a.gJ(),t=t.gp(t),s=0,r=0,q=0,p=0;t.k();){o=t.gm()
n=o.b
o=b.h(0,o.a)
o.toString
m=n.a
if(!isFinite(m)||!isFinite(n.b))throw A.e(A.aK("Layout produced non-finite coordinates."))
s=Math.min(s,m)
l=n.b
r=Math.min(r,l)
q=Math.max(q,m+o.a)
p=Math.max(p,l+o.b)}return new A.m(s,r,q,p)},
aP:function aP(a,b){this.a=a
this.b=b},
bp:function bp(a,b,c){this.c=a
this.a=b
this.b=c},
dR:function dR(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bO:function bO(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fX:function fX(){},
as:function as(){},
fa:function fa(a,b){this.a=a
this.b=b},
aZ:function aZ(){},
eR:function eR(){},
bF:function bF(a,b){this.a=a
this.b=b},
bC:function bC(a,b){this.a=a
this.b=b},
fV:function fV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
b0:function b0(a,b){this.a=a
this.b=b},
eS:function eS(){},
eY:function eY(a){this.a=a},
eT:function eT(a){this.a=a},
eW:function eW(a){this.a=a},
eX:function eX(a,b){this.a=a
this.b=b},
eU:function eU(a,b,c){this.a=a
this.b=b
this.c=c},
eV:function eV(a){this.a=a},
b3:function b3(a,b,c){this.a=a
this.b=b
this.c=c},
fb:function fb(){},
ff:function ff(a,b,c){this.a=a
this.b=b
this.c=c},
fd:function fd(){},
fe:function fe(){},
fc:function fc(a,b){this.a=a
this.b=b},
kk(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=J.N(a),f=A.cP(g.gB(a).b,g.gB(a).b)
for(t=g.gp(a),s=B.y;t.k();){r=t.gm().b
f=f.b6(A.cP(r,r))
s=new A.b(s.a+r.a,s.b+r.b)}q=s.be(0,g.gl(a))
if(g.gl(a)<=8||b>=40||Math.max(f.c-f.a,f.d-f.b)<0.000001)return new A.cZ(f,q,g.gl(a),a,null)
p=f.ga_()
o=J.dN(4,u.fN)
for(t=u.d2,n=0;n<4;++n)o[n]=A.h([],t)
for(t=g.gp(a),r=p.b,m=p.a;t.k();){l=t.gm()
k=l.b
j=k.a>=m?1:0
B.a.n(o[j+(k.b>=r?2:0)],l)}g=g.gl(a)
t=A.h([],u.E)
for(r=b+1,i=0;i<4;++i){h=o[i]
if(B.a.gI(h))t.push(A.kk(h,r))}return new A.cZ(f,q,g,null,t)},
fg:function fg(a){this.a=a
this.b=0},
cZ:function cZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hb:function hb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hc:function hc(a,b){this.a=a
this.b=b},
b5:function b5(a,b){this.a=a
this.b=b},
fk:function fk(a){this.a=a},
fh:function fh(){},
fi:function fi(a){this.a=a},
fj:function fj(a){this.a=a},
b6:function b6(a,b,c){this.a=a
this.b=b
this.c=c},
fs:function fs(a){this.a=a},
fr:function fr(a){this.a=a},
ft:function ft(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fu:function fu(a,b){this.a=a
this.b=b},
fv:function fv(a){this.a=a},
fw:function fw(a){this.a=a},
fx:function fx(a){this.a=a},
lL(a,b,c,d,e,f){var t,s,r,q,p=c.length,o=u.L,n=J.dN(p,o)
for(t=u.Z,s=0;s<p;++s)n[s]=A.h([],t)
r=J.dN(p,o)
for(q=0;q<p;++q)r[q]=A.h([],t)
o=new A.fG(e,c,a,f,n,r,B.aj,new Int32Array(p))
o.cl(a,b,c,d,e,f)
return o},
fG:function fG(a,b,c,d,e,f,g,h){var _=this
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
fI:function fI(a,b){this.a=a
this.b=b},
fH:function fH(a,b,c){this.a=a
this.b=b
this.c=c},
bn:function bn(a,b){this.a=a
this.b=b},
aR:function aR(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fK:function fK(a){this.a=a},
fL:function fL(){},
fM:function fM(){},
fN:function fN(a){this.a=a},
fQ:function fQ(a){this.a=a},
fR:function fR(a){this.a=a},
fO:function fO(a){this.a=a},
fP:function fP(a){this.a=a},
fJ:function fJ(a){this.a=a},
fS:function fS(a,b){this.a=a
this.b=b},
fT:function fT(){},
fU:function fU(a){this.a=a},
ba:function ba(a){this.a=a},
hg:function hg(a){this.a=a},
hh:function hh(a){this.a=a},
hi:function hi(a){this.a=a},
hj:function hj(){},
hf:function hf(a){this.a=a},
hk:function hk(){},
hl:function hl(a){this.a=a},
hn:function hn(){},
ho:function ho(){},
hm:function hm(a,b){this.a=a
this.b=b},
bb:function bb(a,b,c){this.a=a
this.b=b
this.c=c},
hq:function hq(a,b,c){this.a=a
this.b=b
this.c=c},
bc:function bc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hX:function hX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bg:function bg(a){this.a=a},
i2:function i2(){},
i3:function i3(a){this.a=a},
i4:function i4(a){this.a=a},
i5:function i5(a){this.a=a},
i1:function i1(){},
dC(a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=u.N,a5=A.v(a9,a4),a6=A.lP(a5,A.u(a5).c)
if(a6.a!==a5.length||B.a.S(a5,new A.f_()))throw A.e(A.H("Node IDs must be nonempty and unique.",a3))
t=u.b
s=A.h([],t)
for(r=J.B(a7),q=u.gr,p=u.H;r.k();){o=r.gm()
n=o.r
if(!(n.length===0)){q.a(n)
m=o.a
l=o.b
k=o.c
j=o.d
i=o.e
o=o.f
h=A.aH(n,!1,p)
h.$flags=3
o=new A.P(m,l,k,j,i,o,h)}s.push(o)}g=A.aG(a4)
r=u.c
q=A.l(a4,r)
for(p=a5.length,f=0;o=a5.length,f<o;a5.length===p||(0,A.o)(a5),++f)q.j(0,a5[f],A.h([],t))
p=A.l(a4,r)
for(f=0;f<a5.length;a5.length===o||(0,A.o)(a5),++f)p.j(0,a5[f],A.h([],t))
for(t=s.length,f=0;f<s.length;s.length===t||(0,A.o)(s),++f){e=s[f]
if(B.a.S(e.r,new A.f0()))throw A.e(A.H("Invalid edge waypoint",a3))
o=e.a
if(o.length===0||!g.n(0,o))throw A.e(A.H("Edge IDs must be nonempty and unique: "+o,a3))
n=e.b
if(!a6.E(0,n)||!a6.E(0,e.c))throw A.e(A.H("Edge "+o+" refers to an unknown endpoint.",a3))
o=p.h(0,n)
o.toString
J.bz(o,e)
o=q.h(0,e.c)
o.toString
J.bz(o,e)}t=u.R
d=A.v(a8,t)
c=A.aG(a4)
b=A.aG(a4)
for(o=d.length,f=0;n=d.length,f<n;d.length===o||(0,A.o)(d),++f){a=d[f]
n=a.a
if(n.length===0||!c.n(0,n)||a6.E(0,n))throw A.e(A.H("Groups require unique IDs distinct from node IDs.",a3))
for(n=a.e.a,m=A.k(n),l=new A.ag(n,n.r,m.i("ag<1>")),l.c=n.e,m=m.c;l.k();){n=l.d
if(n==null)n=m.a(n)
if(!a6.E(0,n)||!b.n(0,n))throw A.e(A.H("Group membership must reference existing nodes in only one group.",a3))}}o=A.l(a4,t)
for(f=0;m=d.length,f<m;d.length===n||(0,A.o)(d),++f){a0=d[f]
o.j(0,a0.a,a0)}for(f=0;f<d.length;d.length===m||(0,A.o)(d),++f){a=d[f]
a1=a.c
if(a1!=null&&!o.A(a1))throw A.e(A.H("Unknown parent group",a3))
a2=A.aS([a.a],a4)
while(a1!=null){if(!a2.n(0,a1))throw A.e(A.H("Cyclic group hierarchy",a3))
a1=o.h(0,a1).c}if(a.e.gl(0)===0&&!B.a.S(d,new A.f1(a)))throw A.e(A.H("Empty group",a3))}t=A.ao(d,t)
o=u.A
return new A.eZ(A.ao(a5,a4),A.ao(s,u.p),t,A.bm(q.aq(0,new A.f2(),o,o),a4,r),A.bm(p.aq(0,new A.f3(),o,o),a4,r))},
P:function P(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
ah:function ah(a,b,c){this.a=a
this.c=b
this.e=c},
eZ:function eZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.r=$},
f_:function f_(){},
f0:function f0(){},
f1:function f1(a){this.a=a},
f2:function f2(){},
f3:function f3(){},
f8:function f8(a){this.a=a},
f9:function f9(a){this.a=a},
f5:function f5(a){this.a=a},
f4:function f4(a){this.a=a},
f6:function f6(a,b){this.a=a
this.b=b},
f7:function f7(){},
nu(c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4={}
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
j=A.v(new A.O(r,k),k.i("f.E"))
B.a.a2(j)
k=u.N
i=A.l(k,u.cC)
for(h=j.length,g=0;f=j.length,g<f;j.length===h||(0,A.o)(j),++g){e=j[g]
f=s.h(0,e)
f.toString
d=c4.b
c=q.h(0,e)
c.toString
i.j(0,e,c6.dm(n,c7.gaN(),o,t,d,f,c))}h=u.i
d=A.l(k,h)
for(c=u.H,g=0;g<j.length;j.length===f||(0,A.o)(j),++g){e=j[g]
b=A.v(i.h(0,e).a,c)
B.a.u(b,i.h(0,e).b)
d.j(0,e,b)}f=u.g
a=A.h([],f)
for(a0=0;a0<d.h(0,B.a.gB(j)).length;++a0){b=d.h(0,B.a.gB(j))
if(!(a0<b.length))return A.a(b,a0)
a1=b[a0]
if(!B.a.a1(j,new A.jb(d,a0,a1)))break
B.a.n(a,a1)}a2=p===B.d||p===B.e
a3=c4.b
if(a.length!==0)a3=B.a.gv(a)
else{a4=new A.D(r,l.i("D<2>")).a1(0,new A.jc(c4,a2))
l=c7.gaN()
a5=l*(a4?-1:1)
l=c4.b
a6=l.a5(0,a2?new A.b(0,a5):new A.b(a5,0))
for(l=a6.a,b=a6.b,a7=1;a7>=0.00390625;a7/=2){a8=c4.b
a9=a8.a
a8=a8.b
a1=new A.b(a9+(l-a9)*a7,a8+(b-a8)*a7)
if(B.a.a1(j,new A.jd(c4,a1,i))){a3=a1
break}}}l=c4.b
b=A.hp(l,0,0)
a8=A.hp(a3,0,0)
a9=u.z
b0=A.v(c4.a,a9)
B.a.u(b0,i.h(0,B.a.gB(j)).c)
b1=a.length
b1=b1===0?B.i:A.bf(a,0,A.n_(b1-1,"count",u.S),c).av(0)
b2=c4.b
b3=b2.F(0,a3)?A.h([b2,a3],f):c7.a8(new A.a5(b,a8,p,!1,!1,0,0,1,0,1,l,a3,b0,m,b1)).a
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
c0=new A.a2(b7,b8,c3,b9.i("a2<1>"))
c0.a9(b7,b8,c3,b9.c)
c0=c0.av(0)
b7=A.v(m,h)
b7.push(b3)
l.j(0,e,new A.a5(new A.m(a8,b0,b1,b2),b4,p,!1,!1,0,0,1,0,1,a3,b5,b6,b7,c0))}c1=c7.au(l)
l=A.l(k,h)
for(d=j.length,g=0;g<j.length;j.length===d||(0,A.o)(j),++g){e=j[g]
b=A.v(b3,c)
a8=c1.h(0,e).a
a9=A.u(a8)
b0=new A.a2(a8,1,c3,a9.i("a2<1>"))
b0.a9(a8,1,c3,a9.c)
B.a.u(b,b0)
l.j(0,e,b)}c2=B.a.a1(j,new A.je(c4,c1,l,i))
i=A.h([a3,a3],f)
h=A.l(k,h)
for(k=j.length,g=0;g<j.length;j.length===k||(0,A.o)(j),++g){e=j[g]
h.j(0,e,c1.h(0,e).a)}return A.en(c2,h,i,l,b3)},
jb:function jb(a,b,c){this.a=a
this.b=b
this.c=c},
jc:function jc(a,b){this.a=a
this.b=b},
jd:function jd(a,b,c){this.a=a
this.b=b
this.c=c},
je:function je(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
em:function em(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
en(a,b,c,d,e){var t,s,r,q,p,o,n=u.H,m=A.ao(e,n),l=A.ao(c,n),k=u.A,j=A.l(k,k)
for(t=new A.E(b,A.k(b).i("E<1,2>")).gp(0);t.k();){s=t.d
r=s.a
q=A.aH(s.b,!1,n)
q.$flags=3
j.j(0,r,q)}t=u.N
r=u.i
j=A.bm(j,t,r)
k=A.l(k,k)
for(p=new A.E(d,A.k(d).i("E<1,2>")).gp(0);p.k();){s=p.d
o=s.a
q=A.aH(s.b,!1,n)
q.$flags=3
k.j(0,o,q)}return new A.cq(m,l,j,A.bm(k,t,r),a)},
cq:function cq(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dw:function dw(a,b){this.a=a
this.b=b},
eE:function eE(a,b){this.a=a
this.b=b},
eJ:function eJ(a){this.a=a},
eO:function eO(a){this.a=a},
eF:function eF(a){this.a=a},
eH:function eH(a){this.a=a},
eK:function eK(a){this.a=a},
eN:function eN(a){this.a=a},
eL:function eL(a){this.a=a},
eI:function eI(a){this.a=a},
eD:function eD(a){this.a=a},
eM:function eM(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eG:function eG(a){this.a=a},
ew:function ew(a){this.a=a},
eA:function eA(a){this.a=a},
eC:function eC(a){this.a=a},
eB:function eB(a){this.a=a},
ex:function ex(a){this.a=a},
ez:function ez(a){this.a=a},
ey:function ey(a){this.a=a},
er:function er(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
eo:function eo(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
es:function es(a,b){this.a=a
this.b=b},
et:function et(a){this.a=a},
eu:function eu(a){this.a=a},
ep:function ep(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eq:function eq(a){this.a=a},
ev:function ev(a){this.a=a},
jJ(a){var t,s,r,q=a.a
if(q.a===0)return A.bM(B.p)
t=a.gB(0).at
for(q=new A.ad(q,q.r,q.e,a.$ti.i("ad<1>")),s=J.N(t);q.k();){r=q.d.at
if(r!==t)r=J.jh(r)||s.gI(t)
else r=!1
if(r)return null}return t instanceof A.aA?t:A.bM(t)},
b9:function b9(a,b){this.a=a
this.b=b},
a5:function a5(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ai:function ai(a,b){this.a=a
this.b=b},
bG:function bG(){},
ns(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a7.a<2)return null
t=A.k(a7)
s=t.i("D<2>")
r=u.V
q=s.i("i(f.E)")
p=s.i("f.E")
o=A.aT(new A.D(a7,s),q.a(new A.j6()),p,r).P(0,B.o)
n=A.aT(new A.D(a7,s),q.a(new A.j7()),p,r).P(0,B.n)
if(n<=o)return null
m=Math.min(a6,(n-o)/2)
l=(o+n)/2
for(s=A.aS([m,m/2,0],r),s=A.ed(s,s.r,s.$ti.c),t=t.i("am<1,2>"),q=u.g,p=u.N,k=u.i,j=u.n,i=s.$ti.c;s.k();){h=s.d
if(h==null)h=i.a(h)
g=o+h
f=n-h
e=A.aS([l,g,f],r)
for(d=a8.length,c=0;c<a8.length;a8.length===d||(0,A.o)(a8),++c){b=a8[c]
e.u(0,A.h([b.a-h,b.c+h],j))}h=e.$ti
d=h.i("R<1>")
a=A.v(new A.R(e,h.i("r(1)").a(new A.j8(g,f)),d),d.i("f.E"))
B.a.M(a,new A.j9(l))
for(h=a.length,c=0;c<a.length;a.length===h||(0,A.o)(a),++c){a0=a[c]
d=A.l(p,k)
for(a1=new A.am(a7,a7.r,a7.e,t);a1.k();){a2=a1.d
a3=a2.a
a4=a2.b
a5=a4.a
a4=a4.b
d.j(0,a3,A.h([a5,new A.b(a0,a5.b),new A.b(a0,a4.b),a4],q))}if(new A.D(d,d.$ti.i("D<2>")).a1(0,new A.ja(a8)))return d}}return null},
j6:function j6(){},
j7:function j7(){},
j8:function j8(a,b){this.a=a
this.b=b},
j9:function j9(a){this.a=a},
ja:function ja(a){this.a=a},
dG:function dG(a,b,c){this.a=a
this.b=b
this.c=c},
dF:function dF(a,b){this.a=a
this.b=b},
fl:function fl(a,b){this.a=a
this.b=b},
fm:function fm(a){this.a=a},
fn:function fn(a,b){this.a=a
this.b=b},
fo:function fo(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fq:function fq(){},
fp:function fp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bM(a){var t=A.h([],u.t),s=A.h([],u.U)
t=new A.aA(null,0,0,0,t,s,new Float64Array(32))
J.ll(u.x.a(a),t.gb2(t))
return t},
jn(a){var t=A.h([],u.t),s=A.h([],u.U),r=new Float64Array(32)
return new A.aA(a,a.b+a.e.length,a.c+a.w,a.d+a.x,t,s,r)},
aA:function aA(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.x=_.w=0},
fF:function fF(a,b){this.a=a
this.b=b},
lT(a,b,c){var t,s,r,q,p=a.c,o=p===B.d||p===B.e,n=o?c.a-b.a:c.b-b.b
if(n===0)return new A.G(b,c)
p=new A.h4(o)
t=new A.h5(o)
s=new A.h3(a)
if(a.w===1){r=p.$1(a.a)
if(typeof r!=="number")return A.az(r)
r=Math.abs(n)<=r}else r=!1
if(r){q=t.$2(b,c)
if(s.$2(q,c))return new A.G(q,c)}if(a.y===1){p=p.$1(a.b)
if(typeof p!=="number")return A.az(p)
p=Math.abs(n)<=p}else p=!1
if(p){q=t.$2(c,b)
if(s.$2(b,q))return new A.G(b,q)}return new A.G(b,c)},
k8(a){var t
switch(a.a){case 0:t=B.R
break
case 1:t=B.Q
break
case 2:t=B.P
break
case 3:t=B.O
break
default:t=null}return t},
bR:function bR(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
h6:function h6(){},
h7:function h7(a){this.a=a},
h8:function h8(a){this.a=a},
h4:function h4(a){this.a=a},
h5:function h5(a){this.a=a},
h3:function h3(a){this.a=a},
h9:function h9(){},
ha:function ha(){},
cN:function cN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hd:function hd(a){this.a=a},
he:function he(a){this.a=a},
ef(a){var t,s,r,q,p,o,n,m,l=A.h([],u.g)
for(t=J.B(a);t.k();){s=t.gm()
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
cS(a){var t=new A.bs(A.ef(a))
t.al(a)
return t},
cQ:function cQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hW:function hW(){},
hr:function hr(a,b,c){this.a=a
this.b=b
this.c=c},
bs:function bs(a){var _=this
_.a=a
_.c=_.b=1/0
_.e=_.d=-1/0
_.r=_.f=0},
lU(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.k(b),f=A.jJ(new A.D(b,g.i("D<2>")))
if(f==null){t=u.i
s=A.aG(t)
for(r=new A.ad(b,b.r,b.e,g.i("ad<2>"));r.k();)for(q=J.B(r.d.at);q.k();)s.n(0,t.a(q.gm()))
f=A.bM(s)}g=g.i("O<1>")
p=A.v(new A.O(b,g),g.i("f.E"))
B.a.a2(p)
g=u.N
t=A.h_(b,g,u.k)
s=A.h_(c,g,u.M)
r=$.dr
q=Math.max(d,2e4)
o=A.l(g,u.S)
for(g=A.fy(p,0,g),n=J.B(g.a),m=g.b,g=new A.aw(n,m,A.k(g).i("aw<1>")),l=f.b,k=f.e;g.k();){j=g.c
j=j>=0?new A.G(m+j,n.gm()):A.au(A.V())
o.j(0,j.b,l+k.length+j.a)}g=A.h([],u.U)
for(i=0;i<l+k.length;++i)g.push(f.bg(i))
for(n=p.length,h=0;h<p.length;p.length===n||(0,A.o)(p),++h){m=c.h(0,p[h]).a
l=new A.bs(A.ef(m))
l.al(m)
g.push(l)}return new A.hs(a,t,s,e,r+2*q,p,o,new A.hr(a.b,a.r,g))},
hz(a,b,c,d){var t,s,r,q=b.O(0,a),p=c.O(0,a)
if(q.a*p.a+q.b*p.b>0){t=Math.sqrt(p.gc5())
s=Math.sqrt(q.gc5())
r=d?8:12
r=t>=Math.min(s,r)
t=r}else t=!1
return t},
kb(a){var t,s,r,q,p,o,n,m,l=A.h([],u.g)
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
l.pop()}else break}if(l.length!==0&&B.a.gv(l).F(0,r))continue
B.a.n(l,r)}if(l.length<2)return null
s=new A.ht()
if(s.$2(l[1].O(0,l[0]),t.h(a,1).O(0,t.h(a,0)))){r=B.a.gv(l)
q=l.length
p=q-2
if(!(p>=0))return A.a(l,p)
t=s.$2(r.O(0,l[p]),J.lg(t.gv(a),t.h(a,t.gl(a)-2)))}else t=!1
return t?l:null},
hu(a){var t=A.h([],u.T),s=a.a
if(!s.gt(0))t.push(s)
s=a.b
if(!s.gt(0))t.push(s)
return t},
hs:function hs(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
hC:function hC(){},
hD:function hD(a){this.a=a},
hG:function hG(a,b){this.a=a
this.b=b},
hE:function hE(a){this.a=a},
hF:function hF(a,b){this.a=a
this.b=b},
ht:function ht(){},
hA:function hA(){},
hB:function hB(a,b){this.a=a
this.b=b},
hy:function hy(a,b){this.a=a
this.b=b},
hw:function hw(a,b,c){this.a=a
this.b=b
this.c=c},
hx:function hx(a,b,c){this.a=a
this.b=b
this.c=c},
hv:function hv(a,b,c){this.a=a
this.b=b
this.c=c},
jg(a){var t,s,r,q,p,o,n,m,l,k=A.h([],u.g)
for(t=J.B(a);t.k();){s=t.gm()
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
hJ(a,b){var t,s,r,q=a.length
for(t=q,s=0;s<t;){r=s+t>>>1
if(!(r<q))return A.a(a,r)
if(a[r]<b)s=r+1
else t=r}return s},
kc(a,b,c){var t,s,r=A.h([],u.n)
for(t=J.B(a);t.k();){s=t.gm()
if(c){if(b>s.b&&b<s.d){B.a.n(r,s.a)
B.a.n(r,s.c)}}else if(b>s.a&&b<s.c){B.a.n(r,s.b)
B.a.n(r,s.d)}}return new Float64Array(A.dk(r))},
kr(){var t,s,r,q=new Float64Array(192)
B.h.aI(q,0,192,1/0)
t=new Float64Array(192)
s=new Uint8Array(192)
r=new Float64Array(128)
B.h.aI(r,0,128,0/0)
return new A.c_(q,t,s,r)},
me(){return A.kr()},
kl(a,b){var t=new A.d0(b)
t.cn(a,b)
return t},
km(a,b,c){var t,s,r,q=a.length,p=q>>>2
for(t=0;t<p;){s=t+p>>>1
r=s*4+b
if(!(r<q))return A.a(a,r)
if(a[r]<c)t=s+1
else p=s}return t*4},
hH:function hH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=$},
hV:function hV(a,b){this.a=a
this.b=b},
hT:function hT(a){this.a=a},
hR:function hR(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
hS:function hS(a,b){this.a=a
this.b=b},
hU:function hU(a){this.a=a},
hQ:function hQ(a){this.a=a},
hM:function hM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hN:function hN(a,b,c){this.a=a
this.b=b
this.c=c},
hO:function hO(){},
hP:function hP(){},
hL:function hL(a,b,c){this.a=a
this.b=b
this.c=c},
hK:function hK(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
hI:function hI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
io:function io(a,b){this.a=a
this.b=b},
c_:function c_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
il:function il(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
bZ:function bZ(a){this.a=a
this.b=!1},
d0:function d0(a){var _=this
_.a=a
_.d=_.c=_.b=$},
ia:function ia(a){this.a=a},
ib:function ib(a,b){this.a=a
this.b=b},
i9:function i9(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
cV:function cV(a){this.a=a},
np(){var t,s=A.it(v.G.self),r=new A.j_()
if(typeof r=="function")A.au(A.H("Attempting to rewrap a JS function.",null))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.mv,r)
t[$.jM()]=r
s.onmessage=t},
j_:function j_(){},
ei(a){var t
for(t=$.jN(),t=new A.E(t,A.k(t).i("E<1,2>")).gp(0);t.k();){A.aV(t.d.b.$ti.c)
a.gL(a)}throw A.e(A.aL(A.L(a.gL(a))+" is not a built-in layout"))},
dl(a){var t=$.jN().h(0,a.h(0,"type"))
if(t==null)throw A.e(A.dE("Unknown layout "+A.L(a.h(0,"type"))))
return t.b.$1(a)},
bi(a,b,c){return new A.d_(a,b,c.i("d_<0>"))},
kC(a){var t,s,r,q=u.e3,p=A.h([],q)
for(t=a.length,s=0;s<t;++s){r=a[s]
p.push(A.h([A.jX(r.gdI()),r.gdW()],q))}return p},
kD(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.h([],u.fW)
for(t=u.j,s=J.aW(t.a(a),t),r=s.$ti,s=new A.J(s,s.gl(0),r.i("J<t.E>")),q=u.a1,p=u.N,r=r.i("t.E");s.k();){o=s.d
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
if(!m)throw A.e(A.aK("Pattern matching error"))
o=A.bI(B.K,i,q)
h=A.aH(J.aW(l,p),!1,p)
h.$flags=3
g.push(new A.bC(o,h))}return g},
d_:function d_(a,b,c){this.a=a
this.b=b
this.$ti=c},
iv:function iv(){},
iw:function iw(){},
ix:function ix(){},
iH:function iH(){},
iI:function iI(){},
iJ:function iJ(){},
iK:function iK(){},
iL:function iL(){},
iM:function iM(){},
iN:function iN(){},
iO:function iO(){},
iy:function iy(){},
iz:function iz(){},
iA:function iA(){},
iB:function iB(){},
iC:function iC(){},
iD:function iD(){},
iE:function iE(){},
iF:function iF(){},
iG:function iG(){},
lM(a){var t,s,r,q,p,o,n,m,l,k,j,i=null,h=u.N,g=u.X,f=A.dl(u.f.a(a.h(0,"layout")).V(0,h,g)),e=u.j,d=J.aW(e.a(a.h(0,"nodes")),h),c=A.h([],u.b)
for(e=J.aW(e.a(a.h(0,"edges")),e),t=e.$ti,e=new A.J(e,e.gl(0),t.i("J<t.E>")),t=t.i("t.E");e.k();){s=e.d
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
if(!q)throw A.e(A.aK("Pattern matching error"))
c.push(new A.P(k,p,o,i,i,i,B.i))}e=A.dC(c,A.kP(a.h(0,"groups")),d)
d=A.dm(a.h(0,"sizes"),new A.fW(),u.Y)
c=A.bI(B.w,A.x(a.h(0,"orientation")),u.Q)
t=A.bI(B.ah,A.x(a.h(0,"levelAlignment")),u.ej)
s=A.a3(a.h(0,"spacing"))
j=f.ai(A.k3(e,t,A.a3(a.h(0,"levelSpacing")),c,d,s))
s=A.dp(j.a,A.kT(),u.H)
d=A.dp(j.c,A.nc(),u.z)
c=j.d
f=A.v(c,c.$ti.c)
return A.an(["positions",s,"groupBounds",d,"feedbackEdges",f,"diagnostics",j.e],h,g)},
fW:function fW(){},
jq(a){var t,s,r,q,p,o,n,m,l,k,j,i="distributePorts",h=null,g="clearance"
switch(a.h(0,"type")){case"straight":return new A.cV(A.c0(a.h(0,i)))
case"polyline":return new A.cN(A.a3(a.h(0,g)),A.Q(a.h(0,"maxVertices")),A.Q(a.h(0,"maxVisibilityTests")),u.fu.a(A.jq(u.f.a(a.h(0,"fallback")))))
case"orthogonal":t=J.aW(u.j.a(a.h(0,"costs")),u.o)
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
if(!q)throw A.e(A.aK("Pattern matching error"))
k=A.iu(a.h(0,"feedbackSide"))
s=A.a3(a.h(0,g))
r=A.a3(a.h(0,"edgeSeparation"))
q=A.a3(a.h(0,"loopExtent"))
m=u.dg
j=A.bI(B.M,A.x(a.h(0,"selfLoopSide")),m)
m=k==null?h:A.bI(B.M,k,m)
return new A.bR(s,r,q,j,m,A.c0(a.h(0,i)),new A.cQ(l,p,o,n),A.Q(a.h(0,"searchLimit")),A.c0(a.h(0,"refine")))
default:throw A.e(A.dE("Unknown router "+A.L(a.h(0,"type"))))}},
lV(a){var t,s,r,q,p,o,n=A.h([],u.fn)
for(t=u.j,s=J.B(t.a(a.h(0,"obstacleSets"))),r=u.T;s.k();){q=s.gm()
p=A.h([],r)
for(o=J.B(t.a(q));o.k();)p.push(A.dn(o.gm()))
n.push(p)}return A.an(["routes",A.dp(A.jq(u.f.a(a.h(0,"router"))).au(A.dm(a.h(0,"requests"),new A.hY(new A.i_(),n),u.k)),new A.hZ(),u.M)],u.N,u.X)},
i_:function i_(){},
hY:function hY(a,b){this.a=a
this.b=b},
hZ:function hZ(){},
ji(a,b,c){var t=a.BYTES_PER_ELEMENT,s=(A.br(b,c,B.c.ak(a.byteLength,t))-b)*t
if(B.c.T(s,8)!==0)throw A.e(A.H("The number of bytes to view must be a multiple of 8",null))
return J.li(B.h.gd_(a),a.byteOffset+b*t,B.c.U(s,8))},
l2(a){return v.mangledGlobalNames[a]},
mv(a,b,c){u._.a(a)
if(A.Q(c)>=1)return a.$1(b)
return a.$0()},
kZ(a,b,c){A.kN(c,u.o,"T","min")
return Math.min(c.a(a),c.a(b))},
kY(a,b,c){A.kN(c,u.o,"T","max")
return Math.max(c.a(a),c.a(b))},
ke(a,b){var t,s,r,q,p,o,n,m=J.Y(a)
if(m.gt(a))return B.W
t=m.gB(a).a
s=m.gB(a).b
for(m=a.length,r=s,q=t,p=1;p<m;++p){o=a[p]
n=o.a
t=Math.min(t,n)
q=Math.max(q,n)
n=o.b
s=Math.min(s,n)
r=Math.max(r,n)}return new A.m(t-b,s-b,q+b,r+b)},
jf(a,b){var t
switch(b.a){case 0:t=a.gc_()
break
case 1:t=a.gc0()
break
case 2:t=a.gce()
break
case 3:t=a.gcZ()
break
default:t=null}return t},
dq(a,b,c,d){var t,s,r=c?a.r:a.x,q=c?a.w:a.y,p=d?(r+1)/(q+1):0.5,o=a.c,n=o===B.d||o===B.e
o=a.b
t=a.a
s=c!==(n?o.ga_().b<t.ga_().b:o.ga_().a<t.ga_().a)
if(n){o=b.a
t=s?b.d:b.b
t=new A.b(o+(b.c-o)*p,t)
o=t}else{o=s?b.c:b.a
t=b.b
t=new A.b(o,t+(b.d-t)*p)
o=t}return o},
c3(a,b,c,d){var t,s,r,q,p,o
if(b.gt(0)){t=d?1:-1
return c===B.d||c===B.e?new A.b(0,t):new A.b(t,0)}s=a.a
r=a.b
q=[Math.abs(s-b.a),Math.abs(s-b.c),Math.abs(r-b.b),Math.abs(r-b.d)]
for(p=0,o=1;o<4;++o){s=q[o]
if(!(p>=0&&p<4))return A.a(q,p)
if(s<q[p])p=o}s=[B.R,B.Q,B.P,B.O]
if(!(p>=0&&p<4))return A.a(s,p)
return s[p]},
lt(a3){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=A.x(a3.h(0,"source")),f=u.f,e=u.N,d=f.a(a3.h(0,"targetIds")).V(0,e,e),c=A.eh(a3.h(0,"origin")),b=A.dn(a3.h(0,"parentBounds")),a=u.z,a0=A.dm(a3.h(0,"targets"),A.kR(),a),a1=A.dm(a3.h(0,"targetPorts"),A.kQ(),u.H),a2=A.h([],u.T)
for(t=u.j,s=J.B(t.a(a3.h(0,"obstacles")));s.k();)a2.push(A.dn(s.gm()))
s=A.h([],u.t)
for(r=J.B(t.a(a3.h(0,"occupiedRoutes")));r.k();)s.push(A.jE(r.gm()))
r=A.bI(B.w,A.x(a3.h(0,"orientation")),u.Q)
q=a3.h(0,"boundary")
A:{p=h
o=!1
n=h
m=!1
if(t.b(q)){t=J.Y(q)
if(t.gl(q)===2){l=t.h(q,0)
o=typeof l=="number"
if(o){A.a3(l)
p=t.h(q,1)
t=typeof p=="number"
n=l}else t=m}else t=m}else t=m
if(t){t=new A.dF(n,A.a3(o?p:J.jO(q,1)))
break A}t=h
break A}m=A.kP(a3.h(0,"groups"))
a=A.dm(a3.h(0,"groupBounds"),A.kR(),a)
f=A.jq(f.a(a3.h(0,"router")))
k=A.a3(a3.h(0,"clearance"))
j=A.jz(a3.h(0,"branchFraction"))
if(j==null)j=h
i=t!=null&&m.length!==0?A.nu(new A.em(g,d,c,b,a0,a,a1,a2,r,s,t,m),t,f):new A.dw(k,j).cc(a2,s,r,c,b,f,a1,a0)
g=u.i
return A.an(["stem",A.iT(i.a),"bus",A.iT(i.b),"branches",A.dp(i.c,A.kS(),g),"paths",A.dp(i.d,A.kS(),g),"avoidedObstacles",i.e],e,u.X)},
n6(a){u.H.a(a)
return A.h([a.a,a.b],u.n)},
eh(a){var t,s,r,q=J.aW(u.j.a(a),u.o),p=q.a,o=J.Y(p),n=o.gl(p)===2
if(n){t=q.$ti.y[1]
s=t.a(o.h(p,0))
r=t.a(o.h(p,1))
r=r}else{s=null
r=null}if(!n)throw A.e(A.aK("Pattern matching error"))
if(!(isFinite(s)&&isFinite(r)))throw A.e(B.a6)
return new A.b(s,r)},
iT(a){var t,s,r,q
u.i.a(a)
t=A.h([],u.gy)
for(s=J.B(a),r=u.n;s.k();){q=s.gm()
t.push(A.h([q.a,q.b],r))}return t},
jE(a){var t,s=A.h([],u.g)
for(t=J.B(u.j.a(a));t.k();)s.push(A.eh(t.gm()))
return s},
n7(a){u.z.a(a)
return A.h([a.a,a.b,a.c,a.d],u.n)},
dn(a){var t,s,r,q=null,p=J.aW(u.j.a(a),u.o),o=p.a,n=J.Y(o),m=n.gl(o)===4,l=q,k=q,j=q
if(m){t=p.$ti.y[1]
s=t.a(n.h(o,0))
l=t.a(n.h(o,1))
k=t.a(n.h(o,2))
j=t.a(n.h(o,3))
j=j}else s=q
if(!m)throw A.e(A.aK("Pattern matching error"))
r=new A.m(s,l,k,j)
if(!r.gdg(0)||k-s<0||j-l<0)throw A.e(B.a7)
return r},
dp(a,b,c){var t,s,r=A.l(u.N,u.X)
for(t=a.gJ(),t=t.gp(t);t.k();){s=t.gm()
r.j(0,s.a,b.$1(s.b))}return r},
dm(a,b,c){var t,s,r,q,p=A.l(u.N,c)
for(t=u.f.a(a).gJ(),t=t.gp(t);t.k();){s=t.gm()
r=s.a
q=s.b
p.j(0,A.x(r),b.$1(q))}return p},
kP(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.h([],u.aO)
for(t=u.j,s=J.aW(t.a(a),t),r=s.$ti,s=new A.J(s,s.gl(0),r.i("J<t.E>")),q=u.N,p=u.am,r=r.i("t.E");s.k();){o=s.d
if(o==null)o=r.a(o)
n=J.Y(o)
m=n.gl(o)===3
l=null
k=null
if(m){j=n.h(o,0)
A.x(j)
i=n.h(o,1)
A.iu(i)
h=n.h(o,2)
t.a(h)
k=h
l=i
g=j}else g=null
if(!m)throw A.e(A.aK("Pattern matching error"))
o=J.aW(k,q)
n=A.jo(q)
n.u(0,o)
f.push(new A.ah(g,l,new A.bU(n,p)))}return f},
n9(a){var t,s
if(!J.a8(a.h(0,"version"),2))throw A.e(A.dE("Unsupported version "+A.L(a.h(0,"version"))))
t=a.h(0,"operation")
A:{if("layout"===t){s=A.lM(a)
break A}if("routing"===t){s=A.lV(a)
break A}if("branch"===t){s=A.lt(a)
break A}s=A.au(A.dE("Unknown operation "+A.L(t)))}return s}},B={}
var w=[A,J,B]
var $={}
A.jl.prototype={}
J.dL.prototype={
F(a,b){return a===b},
gC(a){return A.e_(a)},
q(a){return"Instance of '"+A.e0(a)+"'"},
gL(a){return A.aV(A.jA(this))}}
J.dO.prototype={
q(a){return String(a)},
gC(a){return a?519018:218159},
gL(a){return A.aV(u.y)},
$iM:1,
$ir:1}
J.cA.prototype={
F(a,b){return null==b},
q(a){return"null"},
gC(a){return 0},
$iM:1}
J.cC.prototype={$iZ:1}
J.bo.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.dZ.prototype={}
J.bu.prototype={}
J.b7.prototype={
q(a){var t=a[$.l4()]
if(t==null)t=a[$.jM()]
if(t==null)return this.ck(a)
return"JavaScript function for "+J.aX(t)},
$ib4:1}
J.ca.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.cb.prototype={
gC(a){return 0},
q(a){return String(a)}}
J.A.prototype={
aG(a,b){return new A.aY(a,A.u(a).i("@<1>").D(b).i("aY<1,2>"))},
n(a,b){A.u(a).c.a(b)
a.$flags&1&&A.I(a,29)
a.push(b)},
u(a,b){var t
A.u(a).i("f<1>").a(b)
a.$flags&1&&A.I(a,"addAll",2)
if(Array.isArray(b)){this.co(a,b)
return}for(t=J.B(b);t.k();)a.push(t.gm())},
co(a,b){var t,s
u.gn.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.e(A.T(a))
for(s=0;s<t;++s)a.push(b[s])},
d0(a){a.$flags&1&&A.I(a,"clear","clear")
a.length=0},
N(a,b){var t,s
A.u(a).i("~(1)").a(b)
t=a.length
for(s=0;s<t;++s){b.$1(a[s])
if(a.length!==t)throw A.e(A.T(a))}},
aa(a,b,c){var t=A.u(a)
return new A.a0(a,t.D(c).i("1(2)").a(b),t.i("@<1>").D(c).i("a0<1,2>"))},
ba(a,b){var t,s=A.aj(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.j(s,t,A.L(a[t]))
return s.join(b)},
Y(a,b){return A.bf(a,b,null,A.u(a).c)},
P(a,b){var t,s,r
A.u(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.e(A.V())
if(0>=t)return A.a(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.e(A.T(a))}return s},
a0(a,b,c,d){var t,s,r
d.a(b)
A.u(a).D(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.e(A.T(a))}return s},
H(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
Z(a,b,c){if(b<0||b>a.length)throw A.e(A.at(b,0,a.length,"start",null))
if(c<b||c>a.length)throw A.e(A.at(c,b,a.length,"end",null))
if(b===c)return A.h([],A.u(a))
return A.h(a.slice(b,c),A.u(a))},
aw(a,b,c){A.br(b,c,a.length)
return A.bf(a,b,c,A.u(a).c)},
gB(a){if(a.length>0)return a[0]
throw A.e(A.V())},
gv(a){var t=a.length
if(t>0)return a[t-1]
throw A.e(A.V())},
X(a,b,c,d,e){var t,s,r,q,p
A.u(a).i("f<1>").a(d)
a.$flags&2&&A.I(a,5)
A.br(b,c,a.length)
t=c-b
if(t===0)return
A.ak(e,"skipCount")
if(u.j.b(d)){s=d
r=e}else{s=J.dt(d,e).aj(0,!1)
r=0}q=J.Y(s)
if(r+t>q.gl(s))throw A.e(A.k_())
if(r<b)for(p=t-1;p>=0;--p)a[b+p]=q.h(s,r+p)
else for(p=0;p<t;++p)a[b+p]=q.h(s,r+p)},
aI(a,b,c,d){var t
A.u(a).i("1?").a(d)
a.$flags&2&&A.I(a,"fillRange")
A.br(b,c,a.length)
for(t=b;t<c;++t)a[t]=d},
S(a,b){var t,s
A.u(a).i("r(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.e(A.T(a))}return!1},
a1(a,b){var t,s
A.u(a).i("r(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.e(A.T(a))}return!0},
gca(a){return new A.S(a,A.u(a).i("S<1>"))},
M(a,b){var t,s,r,q,p,o=A.u(a)
o.i("c(1,1)?").a(b)
a.$flags&2&&A.I(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.mF()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.W()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.n1(b,2))
if(q>0)this.cL(a,q)},
a2(a){return this.M(a,null)},
cL(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
da(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.a(a,t)
if(J.a8(a[t],b))return t}return-1},
E(a,b){var t
for(t=0;t<a.length;++t)if(J.a8(a[t],b))return!0
return!1},
gt(a){return a.length===0},
gI(a){return a.length!==0},
q(a){return A.fz(a,"[","]")},
gp(a){return new J.bB(a,a.length,A.u(a).i("bB<1>"))},
gC(a){return A.e_(a)},
gl(a){return a.length},
sl(a,b){a.$flags&1&&A.I(a,"set length","change the length of")
if(b<0)throw A.e(A.at(b,0,null,"newLength",null))
if(b>a.length)A.u(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.e(A.iR(a,b))
return a[b]},
j(a,b,c){A.u(a).c.a(c)
a.$flags&2&&A.I(a)
if(!(b>=0&&b<a.length))throw A.e(A.iR(a,b))
a[b]=c},
$iac:1,
$iq:1,
$if:1,
$ij:1}
J.dM.prototype={
dt(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.e0(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.fA.prototype={}
J.bB.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.o(r)
throw A.e(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iK:1}
J.bK.prototype={
K(a,b){var t
A.a3(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gb9(b)
if(this.gb9(a)===t)return 0
if(this.gb9(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gb9(a){return a===0?1/a<0:a<0},
gbj(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
cd(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.e(A.aL(""+a+".toInt()"))},
aJ(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.e(A.aL(""+a+".floor()"))},
c1(a,b,c){if(this.K(b,c)>0)throw A.e(A.kM(b))
if(this.K(a,b)<0)return b
if(this.K(a,c)>0)return c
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
ak(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bS(a,b)},
U(a,b){return(a|0)===a?a/b|0:this.bS(a,b)},
bS(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.e(A.aL("Result of truncating division is "+A.L(t)+": "+A.L(a)+" ~/ "+b))},
b1(a,b){var t
if(a>0)t=this.cT(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cT(a,b){return b>31?0:a>>>b},
gL(a){return A.aV(u.o)},
$ib_:1,
$ii:1,
$iaa:1}
J.c9.prototype={
gbj(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
gL(a){return A.aV(u.S)},
$iM:1,
$ic:1}
J.cB.prototype={
gL(a){return A.aV(u.V)},
$iM:1}
J.bL.prototype={
aB(a,b,c){return a.substring(b,A.br(b,c,a.length))},
K(a,b){var t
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
gL(a){return A.aV(u.N)},
gl(a){return a.length},
$iac:1,
$iM:1,
$ib_:1,
$id:1}
A.bv.prototype={
gp(a){return new A.cs(J.B(this.ga3()),A.k(this).i("cs<1,2>"))},
gl(a){return J.ab(this.ga3())},
gt(a){return J.c5(this.ga3())},
gI(a){return J.jh(this.ga3())},
Y(a,b){var t=A.k(this)
return A.cr(J.dt(this.ga3(),b),t.c,t.y[1])},
H(a,b){return A.k(this).y[1].a(J.ds(this.ga3(),b))},
gB(a){return A.k(this).y[1].a(J.ek(this.ga3()))},
gv(a){return A.k(this).y[1].a(J.jP(this.ga3()))},
E(a,b){return J.lj(this.ga3(),b)},
q(a){return J.aX(this.ga3())}}
A.cs.prototype={
k(){return this.a.k()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$iK:1}
A.bD.prototype={
ga3(){return this.a}}
A.d1.prototype={$iq:1}
A.cY.prototype={
h(a,b){return this.$ti.y[1].a(J.jO(this.a,b))},
j(a,b,c){var t=this.$ti
J.lh(this.a,b,t.c.a(t.y[1].a(c)))},
sl(a,b){J.lo(this.a,b)},
n(a,b){var t=this.$ti
J.bz(this.a,t.c.a(t.y[1].a(b)))},
M(a,b){var t
this.$ti.i("c(2,2)?").a(b)
t=b==null?null:new A.i8(this,b)
J.lq(this.a,t)},
aw(a,b,c){var t=this.$ti
return A.cr(J.ln(this.a,b,c),t.c,t.y[1])},
X(a,b,c,d,e){var t=this.$ti
J.lp(this.a,b,c,A.cr(t.i("f<2>").a(d),t.y[1],t.c),e)},
aA(a,b,c,d){return this.X(0,b,c,d,0)},
$iq:1,
$ij:1}
A.i8.prototype={
$2(a,b){var t=this.a.$ti,s=t.c
s.a(a)
s.a(b)
t=t.y[1]
return this.b.$2(t.a(a),t.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.aY.prototype={
aG(a,b){return new A.aY(this.a,this.$ti.i("@<1>").D(b).i("aY<1,2>"))},
ga3(){return this.a}}
A.bE.prototype={
V(a,b,c){return new A.bE(this.a,this.$ti.i("@<1,2>").D(b).D(c).i("bE<1,2,3,4>"))},
A(a){return this.a.A(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
j(a,b,c){var t=this.$ti
t.y[2].a(b)
t.y[3].a(c)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
ae(a,b){return this.$ti.i("4?").a(this.a.ae(0,b))},
N(a,b){this.a.N(0,new A.eQ(this,this.$ti.i("~(3,4)").a(b)))},
gG(){var t=this.$ti
return A.cr(this.a.gG(),t.c,t.y[2])},
gR(){var t=this.$ti
return A.cr(this.a.gR(),t.y[1],t.y[3])},
gl(a){var t=this.a
return t.gl(t)},
gt(a){var t=this.a
return t.gt(t)},
gI(a){var t=this.a
return t.gI(t)},
gJ(){return this.a.gJ().aa(0,new A.eP(this),this.$ti.i("C<3,4>"))}}
A.eQ.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.eP.prototype={
$1(a){var t=this.a.$ti
t.i("C<1,2>").a(a)
return new A.C(t.y[2].a(a.a),t.y[3].a(a.b),t.i("C<3,4>"))},
$S(){return this.a.$ti.i("C<3,4>(C<1,2>)")}}
A.bN.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.i0.prototype={}
A.q.prototype={}
A.w.prototype={
gp(a){var t=this
return new A.J(t,t.gl(t),A.k(t).i("J<w.E>"))},
gt(a){return this.gl(this)===0},
gB(a){if(this.gl(this)===0)throw A.e(A.V())
return this.H(0,0)},
gv(a){var t=this
if(t.gl(t)===0)throw A.e(A.V())
return t.H(0,t.gl(t)-1)},
E(a,b){var t,s=this,r=s.gl(s)
for(t=0;t<r;++t){if(J.a8(s.H(0,t),b))return!0
if(r!==s.gl(s))throw A.e(A.T(s))}return!1},
aa(a,b,c){var t=A.k(this)
return new A.a0(this,t.D(c).i("1(w.E)").a(b),t.i("@<w.E>").D(c).i("a0<1,2>"))},
P(a,b){var t,s,r,q=this
A.k(q).i("w.E(w.E,w.E)").a(b)
t=q.gl(q)
if(t===0)throw A.e(A.V())
s=q.H(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.H(0,r))
if(t!==q.gl(q))throw A.e(A.T(q))}return s},
Y(a,b){return A.bf(this,b,null,A.k(this).i("w.E"))}}
A.a2.prototype={
a9(a,b,c,d){var t,s=this.b
A.ak(s,"start")
t=this.c
if(t!=null){A.ak(t,"end")
if(s>t)throw A.e(A.at(s,0,t,"start",null))}},
gcu(){var t=J.ab(this.a),s=this.c
if(s==null||s>t)return t
return s},
gcW(){var t=J.ab(this.a),s=this.b
if(s>t)return t
return s},
gl(a){var t,s=J.ab(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
H(a,b){var t=this,s=t.gcW()+b
if(b<0||s>=t.gcu())throw A.e(A.dI(b,t.gl(0),t,null,"index"))
return J.ds(t.a,s)},
Y(a,b){var t,s,r=this
A.ak(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.bH(r.$ti.i("bH<1>"))
return A.bf(r.a,t,s,r.$ti.c)},
ds(a,b){var t,s,r,q=this
A.ak(b,"count")
t=q.c
s=q.b
r=s+b
if(t==null)return A.bf(q.a,s,r,q.$ti.c)
else{if(t<r)return q
return A.bf(q.a,s,r,q.$ti.c)}},
aj(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.Y(o),m=n.gl(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.jk(0,o):J.k0(0,o)}s=A.aj(t,n.H(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.j(s,r,n.H(o,p+r))
if(n.gl(o)<m)throw A.e(A.T(q))}return s},
av(a){return this.aj(0,!0)}}
A.J.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.Y(r),p=q.gl(r)
if(s.b!==p)throw A.e(A.T(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.H(r,t);++s.c
return!0},
$iK:1}
A.ap.prototype={
gp(a){return new A.cG(J.B(this.a),this.b,A.k(this).i("cG<1,2>"))},
gl(a){return J.ab(this.a)},
gt(a){return J.c5(this.a)},
gB(a){return this.b.$1(J.ek(this.a))},
gv(a){return this.b.$1(J.jP(this.a))},
H(a,b){return this.b.$1(J.ds(this.a,b))}}
A.b1.prototype={$iq:1}
A.cG.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iK:1}
A.a0.prototype={
gl(a){return J.ab(this.a)},
H(a,b){return this.b.$1(J.ds(this.a,b))}}
A.R.prototype={
gp(a){return new A.a6(J.B(this.a),this.b,this.$ti.i("a6<1>"))}}
A.a6.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iK:1}
A.be.prototype={
Y(a,b){A.cp(b,"count",u.S)
A.ak(b,"count")
return new A.be(this.a,this.b+b,A.k(this).i("be<1>"))},
gp(a){var t=this.a
return new A.cT(t.gp(t),this.b,A.k(this).i("cT<1>"))}}
A.c8.prototype={
gl(a){var t=this.a,s=t.gl(t)-this.b
if(s>=0)return s
return 0},
Y(a,b){A.cp(b,"count",u.S)
A.ak(b,"count")
return new A.c8(this.a,this.b+b,this.$ti)},
$iq:1}
A.cT.prototype={
k(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.k()
this.b=0
return t.k()},
gm(){return this.a.gm()},
$iK:1}
A.bH.prototype={
gp(a){return B.Z},
gt(a){return!0},
gl(a){return 0},
gB(a){throw A.e(A.V())},
gv(a){throw A.e(A.V())},
H(a,b){throw A.e(A.at(b,0,0,"index",null))},
E(a,b){return!1},
Y(a,b){A.ak(b,"count")
return this}}
A.cx.prototype={
k(){return!1},
gm(){throw A.e(A.V())},
$iK:1}
A.bJ.prototype={
gl(a){return J.ab(this.a)},
gt(a){return J.c5(this.a)},
gI(a){return J.jh(this.a)},
gB(a){return new A.G(this.b,J.ek(this.a))},
H(a,b){return new A.G(b+this.b,J.ds(this.a,b))},
E(a,b){return!1},
Y(a,b){A.cp(b,"count",u.S)
A.ak(b,"count")
return new A.bJ(J.dt(this.a,b),b+this.b,A.k(this).i("bJ<1>"))},
gp(a){return new A.aw(J.B(this.a),this.b,A.k(this).i("aw<1>"))}}
A.c7.prototype={
gv(a){var t,s=this.a,r=J.Y(s),q=r.gl(s)
if(q<=0)throw A.e(A.V())
t=r.gv(s)
if(q!==r.gl(s))throw A.e(A.T(this))
return new A.G(q-1+this.b,t)},
E(a,b){return!1},
Y(a,b){A.cp(b,"count",u.S)
A.ak(b,"count")
return new A.c7(J.dt(this.a,b),this.b+b,this.$ti)},
$iq:1}
A.aw.prototype={
k(){if(++this.c>=0&&this.a.k())return!0
this.c=-2
return!1},
gm(){var t=this.c
return t>=0?new A.G(this.b+t,this.a.gm()):A.au(A.V())},
$iK:1}
A.U.prototype={
sl(a,b){throw A.e(A.aL("Cannot change the length of a fixed-length list"))},
n(a,b){A.a_(a).i("U.E").a(b)
throw A.e(A.aL("Cannot add to a fixed-length list"))}}
A.S.prototype={
gl(a){return J.ab(this.a)},
H(a,b){var t=this.a,s=J.Y(t)
return s.H(t,s.gl(t)-1-b)}}
A.dj.prototype={}
A.G.prototype={$r:"+(1,2)",$s:1}
A.ch.prototype={$r:"+(1,2,3)",$s:2}
A.cu.prototype={}
A.ct.prototype={
V(a,b,c){var t=A.k(this)
return A.k7(this,t.c,t.y[1],b,c)},
gt(a){return this.gl(this)===0},
gI(a){return this.gl(this)!==0},
q(a){return A.jp(this)},
j(a,b,c){var t=A.k(this)
t.c.a(b)
t.y[1].a(c)
A.jW()},
ae(a,b){A.jW()},
gJ(){return new A.aB(this.d9(),A.k(this).i("aB<C<1,2>>"))},
d9(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gJ(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gG(),p=p.gp(p),o=A.k(t),n=o.y[1],o=o.i("C<1,2>")
case 2:if(!p.k()){s=3
break}m=p.gm()
l=t.h(0,m)
s=4
return a.b=new A.C(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$ip:1}
A.av.prototype={
gl(a){return this.b.length},
gbz(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
N(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbz()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gG(){return new A.bW(this.gbz(),this.$ti.i("bW<1>"))},
gR(){return new A.bW(this.b,this.$ti.i("bW<2>"))}}
A.bW.prototype={
gl(a){return this.a.length},
gt(a){return 0===this.a.length},
gI(a){return 0!==this.a.length},
gp(a){var t=this.a
return new A.bX(t,t.length,this.$ti.i("bX<1>"))}}
A.bX.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iK:1}
A.cv.prototype={
n(a,b){A.k(this).c.a(b)
A.lz()}}
A.cw.prototype={
gl(a){return this.b},
gt(a){return this.b===0},
gI(a){return this.b!==0},
gp(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bX(t,t.length,s.$ti.i("bX<1>"))},
E(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.dJ.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.aQ&&this.a.F(0,b.a)&&A.jF(this)===A.jF(b)},
gC(a){return A.aI(this.a,A.jF(this),B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
q(a){var t=B.a.ba([A.aV(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+t+">")}}
A.aQ.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.nm(A.iQ(this.a),this.$ti)}}
A.cR.prototype={}
A.i6.prototype={
a6(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.cM.prototype={
q(a){return"Null check operator used on a null value"}}
A.dP.prototype={
q(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.e6.prototype={
q(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.h2.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.al.prototype={
q(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.l3(s==null?"unknown":s)+"'"},
$ib4:1,
gdz(){return this},
$C:"$1",
$R:1,
$D:null}
A.dx.prototype={$C:"$0",$R:0}
A.dy.prototype={$C:"$2",$R:2}
A.e4.prototype={}
A.e3.prototype={
q(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.l3(t)+"'"}}
A.c6.prototype={
F(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.c6))return!1
return this.$_target===b.$_target&&this.a===b.a},
gC(a){return(A.l_(this.a)^A.e_(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.e0(this.a)+"'")}}
A.e1.prototype={
q(a){return"RuntimeError: "+this.a}}
A.b8.prototype={
gl(a){return this.a},
gt(a){return this.a===0},
gI(a){return this.a!==0},
gG(){return new A.O(this,A.k(this).i("O<1>"))},
gR(){return new A.D(this,A.k(this).i("D<2>"))},
gJ(){return new A.E(this,A.k(this).i("E<1,2>"))},
A(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.dc(a)},
dc(a){var t=this.d
if(t==null)return!1
return this.aK(this.bx(t,a),a)>=0},
u(a,b){A.k(this).i("p<1,2>").a(b).N(0,new A.fB(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.dd(b)},
dd(a){var t,s,r=this.d
if(r==null)return null
t=this.bx(r,a)
s=this.aK(t,a)
if(s<0)return null
return t[s].b},
j(a,b,c){var t,s,r=this,q=A.k(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.bo(t==null?r.b=r.aZ():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.bo(s==null?r.c=r.aZ():s,b,c)}else r.df(b,c)},
df(a,b){var t,s,r,q,p=this,o=A.k(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aZ()
s=p.b7(a)
r=t[s]
if(r==null)t[s]=[p.b_(a,b)]
else{q=p.aK(r,a)
if(q>=0)r[q].b=b
else r.push(p.b_(a,b))}},
ad(a,b){var t,s,r=this,q=A.k(r)
q.c.a(a)
q.i("2()").a(b)
if(r.A(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
ae(a,b){var t=this
if(typeof b=="string")return t.bm(t.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return t.bm(t.c,b)
else return t.de(b)},
de(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.b7(a)
s=o[t]
r=p.aK(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.bU(q)
if(s.length===0)delete o[t]
return q.b},
N(a,b){var t,s,r=this
A.k(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.e(A.T(r))
t=t.c}},
bo(a,b,c){var t,s=A.k(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.b_(b,c)
else t.b=c},
bm(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.bU(t)
delete a[b]
return t.b},
bD(){this.r=this.r+1&1073741823},
b_(a,b){var t=this,s=A.k(t),r=new A.fY(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.bD()
return r},
bU(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.bD()},
b7(a){return J.z(a)&1073741823},
bx(a,b){return a[this.b7(b)]},
aK(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a8(a[s].a,b))return s
return-1},
q(a){return A.jp(this)},
aZ(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ik4:1}
A.fB.prototype={
$2(a,b){var t=this.a,s=A.k(t)
t.j(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.k(this.a).i("~(1,2)")}}
A.fY.prototype={}
A.O.prototype={
gl(a){return this.a.a},
gt(a){return this.a.a===0},
gp(a){var t=this.a
return new A.aF(t,t.r,t.e,this.$ti.i("aF<1>"))},
E(a,b){return this.a.A(b)}}
A.aF.prototype={
gm(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.T(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iK:1}
A.D.prototype={
gl(a){return this.a.a},
gt(a){return this.a.a===0},
gp(a){var t=this.a
return new A.ad(t,t.r,t.e,this.$ti.i("ad<1>"))}}
A.ad.prototype={
gm(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.T(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iK:1}
A.E.prototype={
gl(a){return this.a.a},
gt(a){return this.a.a===0},
gp(a){var t=this.a
return new A.am(t,t.r,t.e,this.$ti.i("am<1,2>"))}}
A.am.prototype={
gm(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.T(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.C(t.a,t.b,s.$ti.i("C<1,2>"))
s.c=t.c
return!0}},
$iK:1}
A.iW.prototype={
$1(a){return this.a(a)},
$S:30}
A.iX.prototype={
$2(a,b){return this.a(a,b)},
$S:48}
A.iY.prototype={
$1(a){return this.a(A.x(a))},
$S:25}
A.bj.prototype={
q(a){return this.bT(!1)},
bT(a){var t,s,r,q,p,o=this.cw(),n=this.aX(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.ka(p):m+A.L(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
cw(){var t,s=this.$s
while($.im.length<=s)B.a.n($.im,null)
t=$.im[s]
if(t==null){t=this.cq()
B.a.j($.im,s,t)}return t},
cq(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.dN(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.j(k,r,s[t])}}return A.ao(k,l)}}
A.cf.prototype={
aX(){return[this.a,this.b]},
F(a,b){if(b==null)return!1
return b instanceof A.cf&&this.$s===b.$s&&J.a8(this.a,b.a)&&J.a8(this.b,b.b)},
gC(a){return A.aI(this.$s,this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.cg.prototype={
aX(){return[this.a,this.b,this.c]},
F(a,b){var t=this
if(b==null)return!1
return b instanceof A.cg&&t.$s===b.$s&&J.a8(t.a,b.a)&&J.a8(t.b,b.b)&&J.a8(t.c,b.c)},
gC(a){var t=this
return A.aI(t.$s,t.a,t.b,t.c,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.ie.prototype={
bK(){var t,s=this,r=s.b
if(r===s){t=s.c.$0()
if(s.b!==s)throw A.e(new A.bN("Local '' has been assigned during initialization."))
s.b=t
r=t}return r}}
A.bP.prototype={
gL(a){return B.aq},
bY(a,b,c){return new Float64Array(a,b,c)},
$iM:1,
$ibP:1}
A.cK.prototype={
gd_(a){if(((a.$flags|0)&2)!==0)return new A.ir(a.buffer)
else return a.buffer},
cB(a,b,c,d){var t=A.at(b,0,c,d,null)
throw A.e(t)},
bq(a,b,c,d){if(b>>>0!==b||b>c)this.cB(a,b,c,d)}}
A.ir.prototype={
bY(a,b,c){var t=A.lS(this.a,b,c)
t.$flags=3
return t}}
A.dS.prototype={
gL(a){return B.ar},
$iM:1}
A.ae.prototype={
gl(a){return a.length},
cS(a,b,c,d,e){var t,s,r=a.length
this.bq(a,b,r,"start")
this.bq(a,c,r,"end")
if(b>c)throw A.e(A.at(b,0,c,null,null))
t=c-b
s=d.length
if(s-e<t)throw A.e(A.aK("Not enough elements"))
if(e!==0||s!==t)d=d.subarray(e,e+t)
a.set(d,b)},
$iac:1,
$iax:1}
A.bq.prototype={
h(a,b){A.bk(b,a,a.length)
return a[b]},
j(a,b,c){A.a9(c)
a.$flags&2&&A.I(a)
A.bk(b,a,a.length)
a[b]=c},
X(a,b,c,d,e){u.bM.a(d)
a.$flags&2&&A.I(a,5)
if(u.d4.b(d)){this.cS(a,b,c,d,e)
return}this.bl(a,b,c,d,e)},
aA(a,b,c,d){return this.X(a,b,c,d,0)},
$iq:1,
$if:1,
$ij:1}
A.cJ.prototype={
j(a,b,c){A.Q(c)
a.$flags&2&&A.I(a)
A.bk(b,a,a.length)
a[b]=c},
X(a,b,c,d,e){u.J.a(d)
a.$flags&2&&A.I(a,5)
this.bl(a,b,c,d,e)},
aA(a,b,c,d){return this.X(a,b,c,d,0)},
$iq:1,
$if:1,
$ij:1}
A.dT.prototype={
gL(a){return B.as},
Z(a,b,c){return new Float32Array(a.subarray(b,A.bx(b,c,a.length)))},
$iM:1}
A.cH.prototype={
gL(a){return B.at},
Z(a,b,c){return new Float64Array(a.subarray(b,A.bx(b,c,a.length)))},
$iM:1,
$ib2:1}
A.dU.prototype={
gL(a){return B.au},
h(a,b){A.bk(b,a,a.length)
return a[b]},
Z(a,b,c){return new Int16Array(a.subarray(b,A.bx(b,c,a.length)))},
$iM:1}
A.cI.prototype={
gL(a){return B.av},
h(a,b){A.bk(b,a,a.length)
return a[b]},
Z(a,b,c){return new Int32Array(a.subarray(b,A.bx(b,c,a.length)))},
$iM:1,
$idK:1}
A.dV.prototype={
gL(a){return B.aw},
h(a,b){A.bk(b,a,a.length)
return a[b]},
Z(a,b,c){return new Int8Array(a.subarray(b,A.bx(b,c,a.length)))},
$iM:1}
A.dW.prototype={
gL(a){return B.ay},
h(a,b){A.bk(b,a,a.length)
return a[b]},
Z(a,b,c){return new Uint16Array(a.subarray(b,A.bx(b,c,a.length)))},
$iM:1}
A.dX.prototype={
gL(a){return B.az},
h(a,b){A.bk(b,a,a.length)
return a[b]},
Z(a,b,c){return new Uint32Array(a.subarray(b,A.bx(b,c,a.length)))},
$iM:1}
A.cL.prototype={
gL(a){return B.aA},
gl(a){return a.length},
h(a,b){A.bk(b,a,a.length)
return a[b]},
Z(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.bx(b,c,a.length)))},
$iM:1}
A.dY.prototype={
gL(a){return B.aB},
gl(a){return a.length},
h(a,b){A.bk(b,a,a.length)
return a[b]},
Z(a,b,c){return new Uint8Array(a.subarray(b,A.bx(b,c,a.length)))},
$iM:1,
$ijs:1}
A.d8.prototype={}
A.d9.prototype={}
A.da.prototype={}
A.db.prototype={}
A.aJ.prototype={
i(a){return A.dg(v.typeUniverse,this,a)},
D(a){return A.ky(v.typeUniverse,this,a)}}
A.e9.prototype={}
A.ip.prototype={
q(a){return A.ar(this.a,null)}}
A.e8.prototype={
q(a){return this.a}}
A.ci.prototype={}
A.aM.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
cN(a,b){var t,s,r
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
p.d=null}r=p.cN(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.ks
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
p.a=A.ks
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.e(A.aK("sync*"))}return!1},
dG(a){var t,s,r=this
if(a instanceof A.aB){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.n(s,r.a)
r.a=t
return 2}else{r.d=J.B(a)
return 2}},
$iK:1}
A.aB.prototype={
gp(a){return new A.aM(this.a(),this.$ti.i("aM<1>"))}}
A.d3.prototype={
gl(a){return this.a},
gt(a){return this.a===0},
gI(a){return this.a!==0},
gG(){return new A.bV(this,A.k(this).i("bV<1>"))},
gR(){var t=A.k(this)
return A.aT(new A.bV(this,t.i("bV<1>")),new A.id(this),t.c,t.y[1])},
A(a){var t,s
if(typeof a=="string"&&a!=="__proto__"){t=this.b
return t==null?!1:t[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){s=this.c
return s==null?!1:s[a]!=null}else return this.ct(a)},
ct(a){var t=this.d
if(t==null)return!1
return this.ab(this.bt(t,a),a)>=0},
h(a,b){var t,s,r
if(typeof b=="string"&&b!=="__proto__"){t=this.b
s=t==null?null:A.jt(t,b)
return s}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
s=r==null?null:A.jt(r,b)
return s}else return this.cA(b)},
cA(a){var t,s,r=this.d
if(r==null)return null
t=this.bt(r,a)
s=this.ab(t,a)
return s<0?null:t[s+1]},
j(a,b,c){var t,s,r=this,q=A.k(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
r.bs(t==null?r.b=A.ju():t,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
r.bs(s==null?r.c=A.ju():s,b,c)}else r.cR(b,c)},
cR(a,b){var t,s,r,q,p=this,o=A.k(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=A.ju()
s=p.ag(a)
r=t[s]
if(r==null){A.jv(t,s,[a,b]);++p.a
p.e=null}else{q=p.ab(r,a)
if(q>=0)r[q+1]=b
else{r.push(a,b);++p.a
p.e=null}}},
ad(a,b){var t,s,r=this,q=A.k(r)
q.c.a(a)
q.i("2()").a(b)
if(r.A(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
ae(a,b){var t=this
if(typeof b=="string"&&b!=="__proto__")return t.bM(t.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return t.bM(t.c,b)
else return t.cJ(b)},
cJ(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.ag(a)
s=o[t]
r=p.ab(s,a)
if(r<0)return null;--p.a
p.e=null
q=s.splice(r,2)[1]
if(0===s.length)delete o[t]
return q},
N(a,b){var t,s,r,q,p,o,n=this,m=A.k(n)
m.i("~(1,2)").a(b)
t=n.bu()
for(s=t.length,r=m.c,m=m.y[1],q=0;q<s;++q){p=t[q]
r.a(p)
o=n.h(0,p)
b.$2(p,o==null?m.a(o):o)
if(t!==n.e)throw A.e(A.T(n))}},
bu(){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.e
if(i!=null)return i
i=A.aj(j.a,null,!1,u.A)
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
bs(a,b,c){var t=A.k(this)
t.c.a(b)
t.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.jv(a,b,c)},
bM(a,b){var t
if(a!=null&&a[b]!=null){t=A.k(this).y[1].a(A.jt(a,b))
delete a[b];--this.a
this.e=null
return t}else return null},
ag(a){return J.z(a)&1073741823},
bt(a,b){return a[this.ag(b)]},
ab(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;s+=2)if(J.a8(a[s],b))return s
return-1},
$ilB:1}
A.id.prototype={
$1(a){var t=this.a,s=A.k(t)
t=t.h(0,s.c.a(a))
return t==null?s.y[1].a(t):t},
$S(){return A.k(this.a).i("2(1)")}}
A.bV.prototype={
gl(a){return this.a.a},
gt(a){return this.a.a===0},
gI(a){return this.a.a!==0},
gp(a){var t=this.a
return new A.d4(t,t.bu(),this.$ti.i("d4<1>"))},
E(a,b){return this.a.A(b)}}
A.d4.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.b,r=t.c,q=t.a
if(s!==q.e)throw A.e(A.T(q))
else if(r>=s.length){t.d=null
return!1}else{t.d=s[r]
t.c=r+1
return!0}},
$iK:1}
A.aU.prototype={
gp(a){var t=this,s=new A.ag(t,t.r,A.k(t).i("ag<1>"))
s.c=t.e
return s},
gl(a){return this.a},
gt(a){return this.a===0},
gI(a){return this.a!==0},
E(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.e.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.e.a(s[b])!=null}else return this.cs(b)},
cs(a){var t=this.d
if(t==null)return!1
return this.ab(t[this.ag(a)],a)>=0},
N(a,b){var t,s,r=this,q=A.k(r)
q.i("~(1)").a(b)
t=r.e
s=r.r
for(q=q.c;t!=null;){b.$1(q.a(t.a))
if(s!==r.r)throw A.e(A.T(r))
t=t.b}},
gB(a){var t=this.e
if(t==null)throw A.e(A.aK("No elements"))
return A.k(this).c.a(t.a)},
gv(a){var t=this.f
if(t==null)throw A.e(A.aK("No elements"))
return A.k(this).c.a(t.a)},
n(a,b){var t,s,r=this
A.k(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.br(t==null?r.b=A.jw():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.br(s==null?r.c=A.jw():s,b)}else return r.aC(b)},
aC(a){var t,s,r,q=this
A.k(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.jw()
s=q.ag(a)
r=t[s]
if(r==null)t[s]=[q.aQ(a)]
else{if(q.ab(r,a)>=0)return!1
r.push(q.aQ(a))}return!0},
br(a,b){A.k(this).c.a(b)
if(u.e.a(a[b])!=null)return!1
a[b]=this.aQ(b)
return!0},
aQ(a){var t=this,s=new A.ec(A.k(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
ag(a){return J.z(a)&1073741823},
ab(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a8(a[s].a,b))return s
return-1},
$ik6:1}
A.ec.prototype={}
A.ag.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.e(A.T(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iK:1}
A.fZ.prototype={
$2(a,b){this.a.j(0,this.b.a(a),this.c.a(b))},
$S:53}
A.t.prototype={
gp(a){return new A.J(a,this.gl(a),A.a_(a).i("J<t.E>"))},
H(a,b){return this.h(a,b)},
N(a,b){var t,s
A.a_(a).i("~(t.E)").a(b)
t=this.gl(a)
for(s=0;s<t;++s){b.$1(this.h(a,s))
if(t!==this.gl(a))throw A.e(A.T(a))}},
gt(a){return this.gl(a)===0},
gI(a){return!this.gt(a)},
gB(a){if(this.gl(a)===0)throw A.e(A.V())
return this.h(a,0)},
gv(a){if(this.gl(a)===0)throw A.e(A.V())
return this.h(a,this.gl(a)-1)},
E(a,b){var t,s=this.gl(a)
for(t=0;t<s;++t){if(J.a8(this.h(a,t),b))return!0
if(s!==this.gl(a))throw A.e(A.T(a))}return!1},
S(a,b){var t,s
A.a_(a).i("r(t.E)").a(b)
t=this.gl(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gl(a))throw A.e(A.T(a))}return!1},
aa(a,b,c){var t=A.a_(a)
return new A.a0(a,t.D(c).i("1(t.E)").a(b),t.i("@<t.E>").D(c).i("a0<1,2>"))},
a0(a,b,c,d){var t,s,r
d.a(b)
A.a_(a).D(d).i("1(1,t.E)").a(c)
t=this.gl(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gl(a))throw A.e(A.T(a))}return s},
Y(a,b){return A.bf(a,b,null,A.a_(a).i("t.E"))},
aj(a,b){var t,s,r,q,p=this
if(p.gt(a)){t=J.jk(0,A.a_(a).i("t.E"))
return t}s=p.h(a,0)
r=A.aj(p.gl(a),s,!0,A.a_(a).i("t.E"))
for(q=1;q<p.gl(a);++q)B.a.j(r,q,p.h(a,q))
return r},
av(a){return this.aj(a,!0)},
n(a,b){var t
A.a_(a).i("t.E").a(b)
t=this.gl(a)
this.sl(a,t+1)
this.j(a,t,b)},
aG(a,b){return new A.aY(a,A.a_(a).i("@<t.E>").D(b).i("aY<1,2>"))},
M(a,b){var t,s=A.a_(a)
s.i("c(t.E,t.E)?").a(b)
t=b==null?A.n0():b
A.e2(a,0,this.gl(a)-1,t,s.i("t.E"))},
a2(a){return this.M(a,null)},
Z(a,b,c){var t,s=this.gl(a)
A.br(b,c,s)
t=A.v(this.aw(a,b,c),A.a_(a).i("t.E"))
return t},
aw(a,b,c){A.br(b,c,this.gl(a))
return A.bf(a,b,c,A.a_(a).i("t.E"))},
aI(a,b,c,d){var t
A.a_(a).i("t.E?").a(d)
A.br(b,c,this.gl(a))
for(t=b;t<c;++t)this.j(a,t,d)},
X(a,b,c,d,e){var t,s,r,q,p
A.a_(a).i("f<t.E>").a(d)
A.br(b,c,this.gl(a))
t=c-b
if(t===0)return
A.ak(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.dt(d,e).aj(0,!1)
s=0}if(s+t>r.length)throw A.e(A.k_())
if(s<b)for(q=t-1;q>=0;--q){p=s+q
if(!(p<r.length))return A.a(r,p)
this.j(a,b+q,r[p])}else for(q=0;q<t;++q){p=s+q
if(!(p<r.length))return A.a(r,p)
this.j(a,b+q,r[p])}},
aA(a,b,c,d){return this.X(a,b,c,d,0)},
af(a,b,c){A.a_(a).i("f<t.E>").a(c)
this.aA(a,b,b+c.length,c)},
gca(a){return new A.S(a,A.a_(a).i("S<t.E>"))},
q(a){return A.fz(a,"[","]")},
$iq:1,
$if:1,
$ij:1}
A.F.prototype={
V(a,b,c){var t=A.k(this)
return A.k7(this,t.i("F.K"),t.i("F.V"),b,c)},
N(a,b){var t,s,r,q=A.k(this)
q.i("~(F.K,F.V)").a(b)
for(t=this.gG(),t=t.gp(t),q=q.i("F.V");t.k();){s=t.gm()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gJ(){return this.gG().aa(0,new A.h0(this),A.k(this).i("C<F.K,F.V>"))},
aq(a,b,c,d){var t,s,r,q,p,o=A.k(this)
o.D(c).D(d).i("C<1,2>(F.K,F.V)").a(b)
t=A.l(c,d)
for(s=this.gG(),s=s.gp(s),o=o.i("F.V");s.k();){r=s.gm()
q=this.h(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.j(0,p.a,p.b)}return t},
dq(a,b){var t,s,r,q,p,o=this,n=A.k(o)
n.i("r(F.K,F.V)").a(b)
t=A.h([],n.i("A<F.K>"))
for(s=o.gG(),s=s.gp(s),n=n.i("F.V");s.k();){r=s.gm()
q=o.h(0,r)
if(b.$2(r,q==null?n.a(q):q))B.a.n(t,r)}for(n=t.length,p=0;p<t.length;t.length===n||(0,A.o)(t),++p)o.ae(0,t[p])},
A(a){return this.gG().E(0,a)},
gl(a){var t=this.gG()
return t.gl(t)},
gt(a){var t=this.gG()
return t.gt(t)},
gI(a){var t=this.gG()
return t.gI(t)},
gR(){return new A.d6(this,A.k(this).i("d6<F.K,F.V>"))},
q(a){return A.jp(this)},
$ip:1}
A.h0.prototype={
$1(a){var t=this.a,s=A.k(t)
s.i("F.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("F.V").a(t)
return new A.C(a,t,s.i("C<F.K,F.V>"))},
$S(){return A.k(this.a).i("C<F.K,F.V>(F.K)")}}
A.h1.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.L(a)
s.a=(s.a+=t)+": "
t=A.L(b)
s.a+=t},
$S:26}
A.d6.prototype={
gl(a){var t=this.a
return t.gl(t)},
gt(a){var t=this.a
return t.gt(t)},
gI(a){var t=this.a
return t.gI(t)},
gB(a){var t=this.a,s=t.gG()
s=t.h(0,s.gB(s))
return s==null?this.$ti.y[1].a(s):s},
gv(a){var t=this.a,s=t.gG()
s=t.h(0,s.gv(s))
return s==null?this.$ti.y[1].a(s):s},
gp(a){var t=this.a,s=t.gG()
return new A.d7(s.gp(s),t,this.$ti.i("d7<1,2>"))}}
A.d7.prototype={
k(){var t=this,s=t.a
if(s.k()){t.c=t.b.h(0,s.gm())
return!0}t.c=null
return!1},
gm(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iK:1}
A.dh.prototype={
j(a,b,c){var t=A.k(this)
t.c.a(b)
t.y[1].a(c)
throw A.e(A.aL("Cannot modify unmodifiable map"))}}
A.cc.prototype={
V(a,b,c){return this.a.V(0,b,c)},
h(a,b){return this.a.h(0,b)},
j(a,b,c){var t=A.k(this)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
A(a){return this.a.A(a)},
N(a,b){this.a.N(0,A.k(this).i("~(1,2)").a(b))},
gt(a){var t=this.a
return t.gt(t)},
gl(a){var t=this.a
return t.gl(t)},
gG(){return this.a.gG()},
q(a){return this.a.q(0)},
gR(){return this.a.gR()},
gJ(){return this.a.gJ()},
$ip:1}
A.bT.prototype={
V(a,b,c){return new A.bT(this.a.V(0,b,c),b.i("@<0>").D(c).i("bT<1,2>"))}}
A.cF.prototype={
gp(a){var t=this
return new A.d5(t,t.c,t.d,t.b,t.$ti.i("d5<1>"))},
gt(a){return this.b===this.c},
gl(a){return(this.c-this.b&this.a.length-1)>>>0},
gB(a){var t,s=this,r=s.b
if(r===s.c)throw A.e(A.V())
t=s.a
if(!(r<t.length))return A.a(t,r)
r=t[r]
return r==null?s.$ti.c.a(r):r},
gv(a){var t,s=this,r=s.b,q=s.c
if(r===q)throw A.e(A.V())
r=s.a
t=r.length
q=(q-1&t-1)>>>0
if(!(q>=0&&q<t))return A.a(r,q)
q=r[q]
return q==null?s.$ti.c.a(q):q},
H(a,b){var t,s,r,q=this
A.jZ(b,q.gl(0),q)
t=q.a
s=t.length
r=(q.b+b&s-1)>>>0
if(!(r>=0&&r<s))return A.a(t,r)
r=t[r]
return r==null?q.$ti.c.a(r):r},
u(a,b){var t,s
this.$ti.i("f<1>").a(b)
for(t=J.B(b.a),s=new A.a6(t,b.b,b.$ti.i("a6<1>"));s.k();)this.aC(t.gm())},
q(a){return A.fz(this,"{","}")},
aC(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.a.j(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.aj(s*2,null,!1,o.i("1?"))
o=p.a
t=p.b
q=o.length-t
B.a.X(r,0,q,o,t)
B.a.X(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.d5.prototype={
gm(){var t=this.e
return t==null?this.$ti.c.a(t):t},
k(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.au(A.T(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.a(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iK:1}
A.bd.prototype={
gt(a){return this.gl(this)===0},
gI(a){return this.gl(this)!==0},
u(a,b){var t
for(t=J.B(A.k(this).i("f<1>").a(b));t.k();)this.n(0,t.gm())},
q(a){return A.fz(this,"{","}")},
Y(a,b){return A.kg(this,b,A.k(this).c)},
gB(a){var t=this.gp(this)
if(!t.k())throw A.e(A.V())
return t.gm()},
gv(a){var t,s=this.gp(this)
if(!s.k())throw A.e(A.V())
do t=s.gm()
while(s.k())
return t},
H(a,b){var t,s
A.ak(b,"index")
t=this.gp(this)
for(s=b;t.k();){if(s===0)return t.gm();--s}throw A.e(A.dI(b,b-s,this,null,"index"))},
$iq:1,
$if:1,
$ibS:1}
A.dc.prototype={}
A.ee.prototype={
n(a,b){this.$ti.c.a(b)
return A.mp()}}
A.bU.prototype={
E(a,b){return this.a.E(0,b)},
gl(a){return this.a.a},
gp(a){var t=this.a
return A.ed(t,t.r,A.k(t).c)}}
A.cj.prototype={}
A.di.prototype={}
A.ea.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.cH(b):t}},
gl(a){return this.b==null?this.c.a:this.ah().length},
gt(a){return this.gl(0)===0},
gI(a){return this.gl(0)>0},
gG(){if(this.b==null){var t=this.c
return new A.O(t,A.k(t).i("O<1>"))}return new A.eb(this)},
gR(){var t,s=this
if(s.b==null){t=s.c
return new A.D(t,A.k(t).i("D<2>"))}return A.aT(s.ah(),new A.ih(s),u.N,u.A)},
j(a,b,c){var t,s,r=this
A.x(b)
if(r.b==null)r.c.j(0,b,c)
else if(r.A(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.bV().j(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
ae(a,b){if(this.b!=null&&!this.A(b))return null
return this.bV().ae(0,b)},
N(a,b){var t,s,r,q,p=this
u.fH.a(b)
if(p.b==null)return p.c.N(0,b)
t=p.ah()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.iP(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.e(A.T(p))}},
ah(){var t=u.bE.a(this.c)
if(t==null)t=this.c=A.h(Object.keys(this.a),u.s)
return t},
bV(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.l(u.N,u.A)
s=o.ah()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.j(0,p,o.h(0,p))}if(q===0)B.a.n(s,"")
else B.a.d0(s)
o.a=o.b=null
return o.c=t},
cH(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.iP(this.a[a])
return this.b[a]=t}}
A.ih.prototype={
$1(a){return this.a.h(0,A.x(a))},
$S:25}
A.eb.prototype={
gl(a){return this.a.gl(0)},
H(a,b){var t=this.a
if(t.b==null)t=t.gG().H(0,b)
else{t=t.ah()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gp(a){var t=this.a
if(t.b==null){t=t.gG()
t=t.gp(t)}else{t=t.ah()
t=new J.bB(t,t.length,A.u(t).i("bB<1>"))}return t},
E(a,b){return this.a.A(b)}}
A.dz.prototype={}
A.dB.prototype={}
A.cD.prototype={
q(a){var t=A.dD(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.dQ.prototype={
q(a){return"Cyclic error in JSON stringify"}}
A.fC.prototype={
d5(a,b){var t=A.mS(a,this.gd6().a)
return t},
d7(a,b){var t=A.m5(a,this.gd8().b,null)
return t},
gd8(){return B.ac},
gd6(){return B.ab}}
A.fE.prototype={}
A.fD.prototype={}
A.ij.prototype={
cg(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.j.aB(a,s,r)
s=r+1
p=A.af(92)
t.a+=p
p=A.af(117)
t.a+=p
p=A.af(100)
t.a+=p
p=q>>>8&15
p=A.af(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.af(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.af(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.j.aB(a,s,r)
s=r+1
p=A.af(92)
t.a+=p
switch(q){case 8:p=A.af(98)
t.a+=p
break
case 9:p=A.af(116)
t.a+=p
break
case 10:p=A.af(110)
t.a+=p
break
case 12:p=A.af(102)
t.a+=p
break
case 13:p=A.af(114)
t.a+=p
break
default:p=A.af(117)
t.a+=p
p=A.af(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.af(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.af(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.j.aB(a,s,r)
s=r+1
p=A.af(92)
t.a+=p
p=A.af(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.j.aB(a,s,n)},
aP(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.e(new A.dQ(a,null))}B.a.n(t,a)},
aO(a){var t,s,r,q,p=this
if(p.cf(a))return
p.aP(a)
try{t=p.b.$1(a)
if(!p.cf(t)){r=A.k1(a,null,p.gbI())
throw A.e(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.jL(q)
r=A.k1(a,s,p.gbI())
throw A.e(r)}},
cf(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.f.q(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.cg(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.aP(a)
r.dv(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aP(a)
s=r.dw(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
dv(a){var t,s,r=this.c
r.a+="["
t=J.N(a)
if(t.gI(a)){this.aO(t.h(a,0))
for(s=1;s<t.gl(a);++s){r.a+=","
this.aO(t.h(a,s))}}r.a+="]"},
dw(a){var t,s,r,q,p,o,n=this,m={}
if(a.gt(a)){n.c.a+="{}"
return!0}t=a.gl(a)*2
s=A.aj(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.N(0,new A.ik(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.cg(A.x(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.aO(s[o])}q.a+="}"
return!0}}
A.ik.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.j(t,s.a++,a)
B.a.j(t,s.a++,b)},
$S:26}
A.ii.prototype={
gbI(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.e7.prototype={
q(a){return this.an()},
$icy:1}
A.X.prototype={}
A.du.prototype={
q(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.dD(t)
return"Assertion failed"}}
A.cW.prototype={}
A.aO.prototype={
gaU(){return"Invalid argument"+(!this.a?"(s)":"")},
gaT(){return""},
q(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.L(q),o=t.gaU()+r+p
if(!t.a)return o
return o+t.gaT()+": "+A.dD(t.gb8())},
gb8(){return this.b}}
A.cO.prototype={
gb8(){return A.jz(this.b)},
gaU(){return"RangeError"},
gaT(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.L(r):""
else if(r==null)t=": Not greater than or equal to "+A.L(s)
else if(r>s)t=": Not in inclusive range "+A.L(s)+".."+A.L(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.L(s)
return t}}
A.dH.prototype={
gb8(){return A.Q(this.b)},
gaU(){return"RangeError"},
gaT(){if(A.Q(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gl(a){return this.f}}
A.cX.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.e5.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.cd.prototype={
q(a){return"Bad state: "+this.a}}
A.dA.prototype={
q(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.dD(t)+"."}}
A.cU.prototype={
q(a){return"Stack Overflow"},
$iX:1}
A.ic.prototype={
q(a){return"Exception: "+this.a}}
A.cz.prototype={
q(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.f.prototype={
aG(a,b){return A.cr(this,A.k(this).i("f.E"),b)},
aa(a,b,c){var t=A.k(this)
return A.aT(this,t.D(c).i("1(f.E)").a(b),t.i("f.E"),c)},
du(a,b){var t=A.k(this)
return new A.R(this,t.i("r(f.E)").a(b),t.i("R<f.E>"))},
E(a,b){var t
for(t=this.gp(this);t.k();)if(J.a8(t.gm(),b))return!0
return!1},
P(a,b){var t,s
A.k(this).i("f.E(f.E,f.E)").a(b)
t=this.gp(this)
if(!t.k())throw A.e(A.V())
s=t.gm()
while(t.k())s=b.$2(s,t.gm())
return s},
a0(a,b,c,d){var t,s
d.a(b)
A.k(this).D(d).i("1(1,f.E)").a(c)
for(t=this.gp(this),s=b;t.k();)s=c.$2(s,t.gm())
return s},
a1(a,b){var t
A.k(this).i("r(f.E)").a(b)
for(t=this.gp(this);t.k();)if(!b.$1(t.gm()))return!1
return!0},
ba(a,b){var t,s,r=this.gp(this)
if(!r.k())return""
t=J.aX(r.gm())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.aX(r.gm())
while(r.k())}else{s=t
do s=s+b+J.aX(r.gm())
while(r.k())}return s.charCodeAt(0)==0?s:s},
S(a,b){var t
A.k(this).i("r(f.E)").a(b)
for(t=this.gp(this);t.k();)if(b.$1(t.gm()))return!0
return!1},
aj(a,b){var t=A.k(this).i("f.E")
if(b)t=A.v(this,t)
else{t=A.v(this,t)
t.$flags=1
t=t}return t},
gl(a){var t,s=this.gp(this)
for(t=0;s.k();)++t
return t},
gt(a){return!this.gp(this).k()},
gI(a){return!this.gt(this)},
Y(a,b){return A.kg(this,b,A.k(this).i("f.E"))},
gB(a){var t=this.gp(this)
if(!t.k())throw A.e(A.V())
return t.gm()},
gv(a){var t,s=this.gp(this)
if(!s.k())throw A.e(A.V())
do t=s.gm()
while(s.k())
return t},
H(a,b){var t,s
A.ak(b,"index")
t=this.gp(this)
for(s=b;t.k();){if(s===0)return t.gm();--s}throw A.e(A.dI(b,b-s,this,null,"index"))},
q(a){return A.lG(this,"(",")")}}
A.d2.prototype={
H(a,b){A.jZ(b,this.a,this)
return this.b.$1(b)},
gl(a){return this.a}}
A.C.prototype={
q(a){return"MapEntry("+A.L(this.a)+": "+A.L(this.b)+")"}}
A.bQ.prototype={
gC(a){return A.n.prototype.gC.call(this,0)},
q(a){return"null"}}
A.n.prototype={$in:1,
F(a,b){return this===b},
gC(a){return A.e_(this)},
q(a){return"Instance of '"+A.e0(this)+"'"},
gL(a){return A.aD(this)},
toString(){return this.q(this)}}
A.ce.prototype={
gl(a){return this.a.length},
q(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ilZ:1}
A.b.prototype={
gc5(){var t=this.a,s=this.b
return t*t+s*s},
a5(a,b){return new A.b(this.a+b.a,this.b+b.b)},
O(a,b){return new A.b(this.a-b.a,this.b-b.b)},
ci(a,b){return new A.b(this.a*b,this.b*b)},
be(a,b){return new A.b(this.a/b,this.b/b)},
F(a,b){if(b==null)return!1
return b instanceof A.b&&this.a===b.a&&this.b===b.b},
gC(a){return A.aI(this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.aq.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.aq&&this.a===b.a&&this.b===b.b},
gC(a){return A.aI(this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.m.prototype={
gce(){return new A.b((this.a+this.c)/2,this.b)},
gcZ(){return new A.b((this.a+this.c)/2,this.d)},
gc_(){return new A.b(this.a,(this.b+this.d)/2)},
gc0(){return new A.b(this.c,(this.b+this.d)/2)},
ga_(){var t=this
return new A.b((t.a+t.c)/2,(t.b+t.d)/2)},
gt(a){var t=this
return t.c-t.a<=0||t.d-t.b<=0},
gdg(a){var t=this
return isFinite(t.a)&&isFinite(t.b)&&isFinite(t.c)&&isFinite(t.d)},
ac(a){var t=this
return new A.m(t.a-a,t.b-a,t.c+a,t.d+a)},
b6(a){var t=this
return new A.m(Math.min(t.a,a.a),Math.min(t.b,a.b),Math.max(t.c,a.c),Math.max(t.d,a.d))},
ar(a){var t=this
u.z.a(a)
return t.a<a.c&&t.c>a.a&&t.b<a.d&&t.d>a.b},
F(a,b){var t=this
if(b==null)return!1
return b instanceof A.m&&t.a===b.a&&t.b===b.b&&t.c===b.c&&t.d===b.d},
gC(a){var t=this
return A.aI(t.a,t.b,t.c,t.d,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.j4.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:3}
A.j5.prototype={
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
$S:58}
A.j1.prototype={
$1(a){var t=this.a,s=t.$ti
return new A.b1(t,s.i("m(1)").a(new A.j2(u.W.a(a),this.b)),s.i("b1<1,m>")).P(0,new A.j3())},
$S:67}
A.j2.prototype={
$1(a){var t,s,r
A.x(a)
t=this.a.h(0,a)
t.toString
s=this.b.b.h(0,a)
r=t.a
t=t.b
return new A.m(r,t,r+s.a,t+s.b)},
$S:107}
A.j3.prototype={
$2(a,b){var t=u.z
return t.a(a).b6(t.a(b))},
$S:20}
A.aP.prototype={
an(){return"GraphOrientation."+this.b}}
A.bp.prototype={
an(){return"LevelAlignment."+this.b}}
A.dR.prototype={
cm(a,b,c,d,e,f){var t,s,r,q,p,o=this.e,n=!0
if(isFinite(o))if(!(o<0)){o=this.f
o=!isFinite(o)||o<0}else o=n
else o=n
if(o)throw A.e(A.H("Layout spacing must be finite and nonnegative.",null))
for(o=this.a.a,n=o.length,t=0;t<n;++t){s=o[t]
r=e.h(0,s)
q=!0
if(r!=null){p=r.a
if(isFinite(p)){q=r.b
q=!isFinite(q)||p<0||q<0}}if(q)throw A.e(A.H("Missing or invalid size for "+s+".",null))}},
b4(a,b,c){var t,s,r,q=this
u.a7.a(c)
t=a==null?q.a:a
s=c==null?q.b:c
r=b==null?q.c:b
return A.k3(t,q.d,q.f,r,s,q.e)},
d3(a){return this.b4(null,a,null)},
d4(a){return this.b4(null,null,a)},
c2(a,b){return this.b4(a,null,b)},
c4(a){var t,s=this.c
s=s===B.d||s===B.e
t=this.b
return s?t.h(0,a).a:t.h(0,a).b},
c7(a){var t,s
A.x(a)
t=this.c
t=t===B.d||t===B.e
s=this.b
return t?s.h(0,a).b:s.h(0,a).a}}
A.bO.prototype={}
A.fX.prototype={
$2(a,b){var t=u.z
return t.a(a).b6(t.a(b))},
$S:20}
A.as.prototype={
gaH(){return!1},
ai(a){var t,s,r,q,p,o,n,m,l=a.c,k=l===B.e
if(!(k||l===B.G)||this.gaH())return this.a4(a)
t=this.a4(a.d3(l===B.d||k?B.d:B.F))
s=new A.fa(a,t)
r=u.N
q=A.l(r,u.H)
for(l=t.a.gJ(),l=l.gp(l),k=a.b;l.k();){p=l.gm()
o=p.a
p=p.b
n=k.h(0,o)
m=p.a
p=p.b
n=s.$1(new A.m(m,p,m+n.a,p+n.b))
q.j(0,o,new A.b(n.a,n.b))}l=A.l(r,u.z)
for(r=t.c.gJ(),r=r.gp(r);r.k();){p=r.gm()
l.j(0,p.a,s.$1(p.b))}return A.aE(t.e,t.d,l,q,k)}}
A.fa.prototype={
$1(a){var t,s,r,q,p,o,n,m=this.a.c
m=m===B.d||m===B.e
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
A.aZ.prototype={
a4(a){var t,s,r,q,p=a.a.a,o=a.b,n=o.gR().a0(0,0,new A.eR(),u.V),m=p.length,l=m<2?0:(n+a.e)/(2*Math.sin(3.141592653589793/m)),k=A.l(u.N,u.H)
for(t=l+n/2,s=0;s<m;++s){r=6.283185307179586*s/m-1.5707963267948966
q=o.h(0,p[s])
q.toString
k.j(0,p[s],new A.b(t+l*Math.cos(r)-q.a/2,t+l*Math.sin(r)-q.b/2))}return A.aE(B.l,B.m,B.k,k,o)}}
A.eR.prototype={
$2(a,b){var t,s
A.a9(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:29}
A.bF.prototype={
an(){return"ConstraintAxis."+this.b}}
A.bC.prototype={}
A.fV.prototype={}
A.b0.prototype={
gaH(){return!0},
a4(c5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=null,b8="Cyclic ordering constraints",b9=this.a.ai(c5),c0=b9.a,c1=u.N,c2=A.h_(c0,c1,u.H),c3=A.k(c2).i("O<1>"),c4=A.cE(new A.O(c2,c3),c3.i("f.E"))
c3=this.b
t=c3.a
s=A.v(t.gG(),c1)
r=c3.b
q=A.v(r,u.v)
p=c3.c
B.a.u(q,p)
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.o)(q),++n)B.a.u(s,q[n].b)
if(B.a.a1(s,c4.gd2(c4))){s=c3.d
s=!isFinite(s)||s<0||t.gR().S(0,new A.eS())}else s=!0
if(s)throw A.e(A.H("Invalid layout constraints",b7))
for(s=A.k(c4),q=s.i("ag<1>"),s=s.c,o=u.V,m=A.u(p),l=m.i("r(1)"),m=m.i("a6<1>"),c3=c3.d,k=u.cb,j=A.u(r),i=j.i("r(1)"),j=j.i("a6<1>"),n=0;n<2;++n){h=B.K[n]
g=A.l(c1,c1)
for(f=new A.ag(c4,c4.r,q),f.c=c4.e;f.k();){e=f.d
if(e==null)e=s.a(e)
g.j(0,e,e)}d=new A.eY(g)
for(f=i.a(new A.eT(h)),e=B.a.gp(r),f=new A.a6(e,f,j);f.k();){c=e.gm().b
if(c.length===0)continue
for(b=A.u(c),a=b.i("a2<1>"),a0=new A.a2(c,1,b7,a),a0.a9(c,1,b7,b.c),a0=new A.J(a0,a0.gl(0),a.i("J<w.E>")),a=a.i("w.E");a0.k();){b=a0.d
g.j(0,d.$1(b==null?a.a(b):b),d.$1(B.a.gB(c)))}}a1=new A.eW(h)
a2=new A.eX(h,c5)
a3=A.l(c1,o)
a4=A.l(c1,o)
for(g=new A.ag(c4,c4.r,q),g.c=c4.e;g.k();){f=g.d
if(f==null)f=s.a(f)
a5=d.$1(f)
a4.ad(a5,new A.eU(a1,c2,f))
a6=t.h(0,f)
if(a6 instanceof A.b){a7=a1.$1(a6)
if(a3.A(a5)){f=a3.h(0,a5)
f.toString
f=Math.abs(f-a7)>1e-7}else f=!1
if(f)throw A.e(A.H("Conflicting pinned alignment",b7))
a3.j(0,a5,a7)
a4.j(0,a5,a7)}}a8=A.h([],k)
for(g=l.a(new A.eV(h)),f=B.a.gp(p),g=new A.a6(f,g,m);g.k();)for(e=f.gm().b,c=e.length,a9=1;a9<c;++a9){b=a9-1
a=d.$1(e[b])
a0=d.$1(e[a9])
b=a2.$1(e[b])
if(typeof b!=="number")return b.a5()
B.a.n(a8,new A.ch(a,a0,b+c3))}g=A.l(c1,o)
for(f=a4.$ti.i("aF<1>"),e=new A.aF(a4,a4.r,a4.e,f);e.k();){c=e.d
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
if(b0===a4.a)throw A.e(A.H(b8,b7))}for(f=new A.aF(a4,a4.r,a4.e,f);f.k();){e=f.d
c=g.h(0,e)
c.toString
if(!(c<0))if(a3.A(e)){c=a3.h(0,e)
c.toString
b=g.h(0,e)
b.toString
b=c>b+1e-7
c=b}else c=!1
else c=!0
if(c)throw A.e(A.H("Conflicting pinned ordering",b7))
c=a4.h(0,e)
c.toString
b=g.h(0,e)
b.toString
a4.j(0,e,B.f.c1(c,0,b))}for(b0=0;b0<=a4.a;++b0){for(f=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===f||(0,A.o)(a8),++b2){e=a8[b2]
b5=e.b
c=a4.h(0,e.a)
c.toString
b6=c+e.c
e=a4.h(0,b5)
e.toString
if(e<b6-1e-7){e=g.h(0,b5)
e.toString
if(b6>e+1e-7)throw A.e(A.H("Conflicting ordering constraints",b7))
a4.j(0,b5,b6)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.e(A.H(b8,b7))}for(g=new A.ag(c4,c4.r,q),g.c=c4.e,f=h===B.r;g.k();){e=g.d
if(e==null)e=s.a(e)
c=c2.h(0,e)
c.toString
b=a4.h(0,d.$1(e))
b.toString
c2.j(0,e,f?new A.b(b,c.b):new A.b(c.a,b))}}return A.aE(b9.e,b9.d,A.nr(b9.c,c5,c2,c0),c2,c5.b)}}
A.eS.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
if(isFinite(t)){s=a.b
t=!isFinite(s)||t<0||s<0}else t=!0
return t},
$S:3}
A.eY.prototype={
$1(a){var t,s
for(t=this.a;t.h(0,a)!==a;a=s){s=t.h(0,a)
s.toString}return a},
$S:12}
A.eT.prototype={
$1(a){return u.v.a(a).a===this.a},
$S:33}
A.eW.prototype={
$1(a){return this.a===B.r?a.a:a.b},
$S:1}
A.eX.prototype={
$1(a){var t=this.b.b
return this.a===B.r?t.h(0,a).a:t.h(0,a).b},
$S:10}
A.eU.prototype={
$0(){var t=this.b.h(0,this.c)
t.toString
return this.a.$1(t)},
$S:49}
A.eV.prototype={
$1(a){return u.v.a(a).a===this.a},
$S:33}
A.b3.prototype={
a4(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c0.c,c2=!0
if(isFinite(c1))if(!(c1<0))if(!(c1>2)){t=c0.a
if(t>=0)if(t<=1e4){c2=c0.b
c2=!isFinite(c2)||c2<=0}}if(c2)throw A.e(A.H("Invalid force-layout settings",null))
c2=c3.a
t=c2.a
s=A.h(t.slice(0),A.u(t))
B.a.a2(s)
r=s.length
t=u.N
q=u.H
p=A.l(t,q)
for(o=c0.b,n=0;n<r;n=l){m=n*3.141592653589793*(3-Math.sqrt(5))
l=n+1
k=o*Math.sqrt(l)
if(!(n<s.length))return A.a(s,n)
p.j(0,s[n],new A.b(k*Math.cos(m),k*Math.sin(m)))}c2=c2.b
j=A.h(c2.slice(0),A.u(c2))
B.a.M(j,new A.fb())
for(c2=c0.a,i=o*0.15,h=o*o,g=p.$ti.i("E<1,2>"),f=g.i("f.E"),e=0;e<c2;++e){d=A.l(t,q)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.o)(s),++b){a=s[b]
a0=p.h(0,a)
d.j(0,a,new A.b(-a0.a*0.015,-a0.b*0.015))}if(p.a===0)c=null
else{c=A.v(new A.E(p,g),f)
c=A.kk(c,0)}a1=new A.fg(c)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.o)(s),++b){a=s[b]
a0=d.h(0,a)
a0.toString
a2=p.h(0,a)
a2.toString
a2=a1.dr(a,a2,h,c1)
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
b0=new A.hb(o,A.l(u.dL,u.q),A.h([],c1),A.h([],c1))
for(c1=s.length,c2=c3.e,i=c2/2,h=c3.b,b1=0,b2=0,b=0;b<s.length;s.length===c1||(0,A.o)(s),++b){a=s[b]
g=h.h(0,a)
g.toString
f=p.h(0,a)
d=g.a
c=g.b
a0=f.a-d/2
f=f.b-c/2
b3=new A.b(a0,f)
b4=new A.ff(b0,g,c3)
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
b1=Math.max(b1,d)}c1=a9.$ti.i("D<2>")
c2=u.V
q=a9.aq(0,new A.fc(new A.D(a9,c1).a0(0,0,new A.fd(),c2),new A.D(a9,c1).a0(0,0,new A.fe(),c2)),t,q)
return A.aE(b2===0?B.l:A.h([""+b2+" nodes adjusted to prevent rectangle overlap"],u.s),B.m,B.k,q,h)}}
A.fb.prototype={
$2(a,b){var t=u.p
return B.j.K(t.a(a).a,t.a(b).a)},
$S:39}
A.ff.prototype={
$1(a){var t=this.b,s=a.a,r=a.b
return!this.a.ar(new A.m(s,r,s+t.a,r+t.b).ac(this.c.e/2))},
$S:3}
A.fd.prototype={
$2(a,b){return Math.min(A.a9(a),u.H.a(b).a)},
$S:27}
A.fe.prototype={
$2(a,b){return Math.min(A.a9(a),u.H.a(b).b)},
$S:27}
A.fc.prototype={
$2(a,b){return new A.C(A.x(a),u.H.a(b).O(0,new A.b(this.a,this.b)),u.d)},
$S:23}
A.fg.prototype={
dr(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=A.h([],u.E),i=this.a
if(i!=null)j.push(i)
for(i=b.a,t=b.b,s=d*d,r=B.y;q=j.length,q!==0;){if(0>=q)return A.a(j,-1)
p=j.pop()
q=p.d
if(q!=null)for(q=J.B(q);q.k();){o=q.gm()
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
A.cZ.prototype={}
A.hb.prototype={
aW(a){return new A.aB(this.cC(a),u.bn)},
cC(a){var t=this
return function(){var s=a
var r=0,q=1,p=[],o,n,m,l,k
return function $async$aW(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=t.a,n=B.f.aJ(s.a/o),m=s.c/o,l=s.b/o,o=s.d/o
case 2:if(!(n<=B.f.aJ(m))){r=4
break}k=B.f.aJ(l)
case 5:if(!(k<=B.f.aJ(o))){r=7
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
bF(a){var t=this.a
return((a.c-a.a)/t+2)*((a.d-a.b)/t+2)>64},
ar(a){var t=this
if(t.bF(a))return B.a.S(t.d,a.gaM())
return B.a.S(t.c,a.gaM())||t.aW(a).S(0,new A.hc(t,a))},
n(a,b){var t,s,r,q,p,o,n=this
B.a.n(n.d,b)
if(n.bF(b)){B.a.n(n.c,b)
return}for(t=n.aW(b),s=t.$ti,t=new A.aM(t.a(),s.i("aM<1>")),r=n.b,s=s.c,q=u.T;t.k();){p=t.b
if(p==null)p=s.a(p)
o=r.h(0,p)
if(o==null){o=A.h([],q)
r.j(0,p,o)}B.a.n(o,b)}}}
A.hc.prototype={
$1(a){var t=this.a.b.h(0,u.dL.a(a))
if(t==null)t=B.u
return B.a.S(t,this.b.gaM())},
$S:63}
A.b5.prototype={
a4(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=this.b
if(!isFinite(b0)||b0<0)throw A.e(A.co(b0,"spouseSpacing",a9))
t=u.N
s=A.l(t,t)
for(r=b1.a,q=r.a,p=q.length,o=0;o<p;++o){n=q[o]
s.j(0,n,n)}m=new A.fk(s)
for(l=this.a,k=l.length,o=0;o<l.length;l.length===k||(0,A.o)(l),++o){j=l[o]
i=j.a
h=j.b
if(s.A(i)&&s.A(h))s.j(0,m.$1(h),m.$1(i))}g=A.l(t,u.a)
for(o=0;o<p;++o){n=q[o]
J.bz(g.ad(m.$1(n),new A.fh()),n)}f=A.l(t,u.Y)
for(s=g.$ti,q=s.i("E<1,2>"),p=new A.E(g,q).gp(0),l=b1.c,k=u.V,j=l===B.e;p.k();){e=p.d
d=e.b
c=J.N(d)
b=c.a0(d,0,new A.fi(b1),k)
a=c.gl(d)
if(typeof b!=="number")return b.a5()
a0=b+b0*(a-1)
a1=c.a0(d,0,new A.fj(b1),k)
d=e.a
f.j(0,d,l===B.d||j?new A.aq(a0,a1):new A.aq(a1,a0))}a2=A.h([],u.b)
a3=A.aG(u.fz)
for(r=r.b,p=r.length,o=0;o<p;++o){a4=r[o]
i=m.$1(a4.b)
h=m.$1(a4.c)
if(i!==h&&a3.n(0,new A.G(i,h)))B.a.n(a2,new A.P(a4.a,i,h,a9,a9,a9,B.i))}a5=B.ad.ai(b1.c2(A.dC(a2,B.v,new A.O(g,s.i("O<1>"))),f))
a6=A.l(t,u.H)
for(t=new A.E(g,q).gp(0),s=b1.b,r=a5.a,q=b1.d;t.k();){e=t.d
for(p=J.B(e.b),k=e.a,a7=0;p.k();){d=p.gm()
c=f.h(0,k)
c.toString
b=l!==B.d
a8=!b||j?c.b:c.a
c=r.h(0,k)
c.toString
a=(a8-(!b||j?s.h(0,d).b:s.h(0,d).a))*q.c
a=!b||j?new A.b(a7,a):new A.b(a,a7)
a6.j(0,d,new A.b(c.a+a.a,c.b+a.b))
a7+=(!b||j?s.h(0,d).a:s.h(0,d).b)+b0}}return A.aE(a5.d.gl(0)===0?B.l:B.ak,B.m,B.k,a6,s)}}
A.fk.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.h(0,s)!==s;s=r){r=t.h(0,s)
r.toString}return s},
$S:12}
A.fh.prototype={
$0(){return A.h([],u.s)},
$S:11}
A.fi.prototype={
$2(a,b){return A.a9(a)+this.a.c4(A.x(b))},
$S:24}
A.fj.prototype={
$2(a,b){return Math.max(A.a9(a),this.a.c7(A.x(b)))},
$S:24}
A.b6.prototype={
a4(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c
if(!isFinite(g)||g<0)throw A.e(A.co(g,"padding",null))
g=u.N
t=A.l(g,u.R)
for(s=a.a.c,r=s.length,q=0;q<r;++q){p=s[q]
t.j(0,p.a,p)}s=A.l(g,g)
for(r=t.$ti,o=new A.ad(t,t.r,t.e,r.i("ad<2>"));o.k();){n=o.d
for(m=n.e.a,l=A.k(m),k=new A.ag(m,m.r,l.i("ag<1>")),k.c=m.e,n=n.a,l=l.c;k.k();){m=k.d
s.j(0,m==null?l.a(m):m,n)}}r=r.i("D<2>")
j=A.v(new A.D(t,r),r.i("f.E"))
B.a.M(j,new A.fr(new A.fs(t)))
i=A.l(g,u.e2)
h=new A.ft(this,a,s,t,i)
for(g=j.length,q=0;q<j.length;j.length===g||(0,A.o)(j),++q){t=j[q].a
i.j(0,t,h.$1(t))}return h.$1(null)}}
A.fs.prototype={
$1(a){var t,s,r
for(t=this.a,s=0;r=a.c,r!=null;a=r){++s
r=t.h(0,r)
r.toString}return s},
$S:43}
A.fr.prototype={
$2(a,b){var t,s=u.R
s.a(a)
s.a(b)
s=this.a
t=J.cn(s.$1(b),s.$1(a))
return t===0?B.j.K(a.a,b.a):t},
$S:45}
A.ft.prototype={
$1(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=u.N,a8=A.l(a7,u.cq)
for(t=a6.b,s=t.a,r=s.a,q=A.u(r),p=q.i("r(1)").a(new A.fu(a6.c,a9)),r=B.a.gp(r),q=new A.a6(r,p,q.i("a6<1>"));q.k();){p=r.gm()
a8.j(0,p,A.aS([p],a7))}for(r=a6.d,q=A.k(r).i("D<2>"),p=q.i("r(f.E)").a(new A.fv(a9)),r=new A.D(r,q).gp(0),q=new A.a6(r,p,q.i("a6<f.E>"));q.k();){p=r.gm().a
a8.j(0,p,s.bf(p))}r=A.l(a7,a7)
for(q=a8.$ti,p=new A.E(a8,q.i("E<1,2>")).gp(0);p.k();){o=p.d
for(n=o.b,n=n.gp(n),m=o.a;n.k();)r.j(0,n.gm(),m)}p=A.l(a7,u.Y)
for(n=q.i("aF<1>"),m=new A.aF(a8,a8.r,a8.e,n),l=t.b,k=a6.e;m.k();){j=m.d
if(k.A(j)){i=k.h(0,j).b
i=new A.aq(i.c-i.a,i.d-i.b)}else{i=l.h(0,j)
i.toString}p.j(0,j,i)}s=s.b
m=A.u(s)
h=A.dC(new A.ap(new A.R(s,m.i("r(1)").a(new A.fw(r)),m.i("R<1>")),m.i("P(1)").a(new A.fx(r)),m.i("ap<1,P>")),B.v,new A.O(a8,q.i("O<1>")))
s=a9==null
r=a6.a
q=s?r.b:r.a
g=q.ai(t.c2(h,p))
if(s)f=B.y
else{t=r.c
f=new A.b(t,t)}e=A.l(a7,u.H)
d=A.l(a7,u.z)
t=A.cE(g.d,a7)
a7=A.v(g.e,a7)
for(q=new A.aF(a8,a8.r,a8.e,n),p=g.a,n=g.b,m=n.a,j=n.b,i=f.a,c=f.b;q.k();){b=q.d
a=p.h(0,b)
a0=a.a-m+i
a=a.b-j+c
a1=k.h(0,b)
if(a1 instanceof A.bO){for(b=a1.a.gJ(),b=b.gp(b),a2=a1.b,a3=a2.a,a2=a2.b;b.k();){a4=b.gm()
a5=a4.a
a4=a4.b
e.j(0,a5,new A.b(a0+a4.a-a3,a+a4.b-a2))}for(b=a1.c.gJ(),b=b.gp(b),a3=a0-a3,a2=a-a2;b.k();){a=b.gm()
a0=a.a
a=a.b
d.j(0,a0,new A.m(a.a+a3,a.b+a2,a.c+a3,a.d+a2))}t.u(0,a1.d)
B.a.u(a7,a1.e)}else e.j(0,b,new A.b(a0,a))}if(!s){s=2*r.c
d.j(0,a9,new A.m(0,0,0+(n.c-m+s),0+(n.d-j+s)))}return A.aE(a7,t,d,e,l)},
$S:47}
A.fu.prototype={
$1(a){return this.a.h(0,A.x(a))==this.b},
$S:0}
A.fv.prototype={
$1(a){return u.R.a(a).c==this.a},
$S:7}
A.fw.prototype={
$1(a){var t,s,r
u.p.a(a)
t=this.a
s=a.b
if(t.A(s)){r=a.c
t=t.A(r)&&t.h(0,s)!=t.h(0,r)}else t=!1
return t},
$S:6}
A.fx.prototype={
$1(a){var t,s
u.p.a(a)
t=this.a
s=t.h(0,a.b)
s.toString
t=t.h(0,a.c)
t.toString
return new A.P(a.a,s,t,null,null,null,B.i)},
$S:51}
A.fG.prototype={
cl(a,b,c,d,e,f){var t,s,r,q,p,o,n,m=this
for(t=d.length,s=m.f,r=m.e,q=0;q<d.length;d.length===t||(0,A.o)(d),++q){p=d[q]
o=p.a
n=p.b
if(!(o>=0&&o<s.length))return A.a(s,o)
J.bz(s[o],n)
if(!(n>=0&&n<r.length))return A.a(r,n)
J.bz(r[n],o)}m.r=m.by(b,A.lF(m.b.length,u.S))
m.aF()},
by(a,b){var t,s,r,q,p,o,n,m
u.J.a(b)
t=J.dN(a,u.L)
for(s=u.Z,r=0;r<a;++r)t[r]=A.h([],s)
for(s=J.B(b),q=this.b,p=q.length;s.k();){o=s.gm()
if(o>>>0!==o||o>=p)return A.a(q,o)
n=q[o]
if(!(n>=0&&n<t.length))return A.a(t,n)
B.a.n(t[n],o)}s=A.h([],u.r)
for(q=t.length,m=0;m<q;++m)s.push(new Int32Array(A.dk(t[m])))
return s},
aF(){var t,s,r,q,p,o,n,m,l
for(t=this.r,s=t.length,r=this.w,q=r.$flags|0,p=0;p<s;++p){o=t[p]
for(n=o.length,m=0;m<n;++m){l=o[m]
q&2&&A.I(r)
if(!(l>=0&&l<r.length))return A.a(r,l)
r[l]=m}}},
aE(){var t,s,r,q=A.h([],u.r)
for(t=this.r,s=t.length,r=0;r<t.length;t.length===s||(0,A.o)(t),++r)q.push(new Int32Array(A.dk(t[r])))
return q},
dl(a,b){var t,s,r,q,p=this
p.x=p.aS()
if(b===0){p.b0(a)
return}t=p.aE()
p.bR(b)
p.b0(a)
if(p.x===0)return
s=p.aE()
r=p.x
q=p.y
p.y=!1
p.r=p.cX(t)
p.aF()
p.x=p.aS()
p.bR(b)
p.b0(a)
if(p.x>=r){p.r=s
p.x=r
p.y=q
p.aF()}},
cX(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
u.f0.a(a)
t=c.b.length
s=new Uint8Array(t)
r=u.Z
q=A.h([],r)
for(p=a.length,o=c.f,n=c.e,m=0;l=a.length,m<l;a.length===p||(0,A.o)(a),++m){k=a[m]
for(l=k.length,j=0;j<l;++j){i=k[j]
if(!(i>=0&&i<t))return A.a(s,i)
if(s[i]!==0)continue
h=A.h([i],r)
while(g=h.length,g!==0){if(0>=g)return A.a(h,-1)
f=h.pop()
if(!(f>=0&&f<t))return A.a(s,f)
if(s[f]!==0)continue
if(!(f<t))return A.a(s,f)
s[f]=1
B.a.n(q,f)
if(!(f<n.length))return A.a(n,f)
g=J.jQ(n[f])
e=g.$ti
g=new A.J(g,g.gl(0),e.i("J<w.E>"))
e=e.i("w.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.n(h,d)}if(!(f<o.length))return A.a(o,f)
g=J.jQ(o[f])
e=g.$ti
g=new A.J(g,g.gl(0),e.i("J<w.E>"))
e=e.i("w.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.n(h,d)}}}}return c.by(l,q)},
bR(a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.aE(),d=f.x,c=f.b.length,b=new Float64Array(c),a=f.w,a0=a.$flags|0,a1=a.length,a2=f.f,a3=f.e,a4=0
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
b[m]=k/q}i=B.x.av(o)
B.a.M(i,new A.fI(f,b))
for(q=i.length,p=o.$flags|0,h=0;h<q;++h){j=i[h]
p&2&&A.I(o)
if(!(h<r))return A.a(o,h)
o[h]=j
a0&2&&A.I(a)
if(!(j>=0&&j<a1))return A.a(a,j)
a[j]=h}}g=f.aS()
if(g<d){e=f.aE()
d=g}++a4}f.r=e
f.x=d
f.aF()},
aS(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(t=this.f,s=this.w,r=s.length,q=0,p=0;o=p+1,n=this.r,m=n.length,o<m;p=o){l=n[o].length+1
k=new Int32Array(l)
if(!(p<m))return A.a(n,p)
n=n[p]
m=n.length
j=0
i=0
for(;i<m;++i){h=n[i]
if(!(h>=0&&h<t.length))return A.a(t,h)
g=J.B(t[h])
while(g.k()){f=g.gm()
if(f>>>0!==f||f>=r)return A.a(s,f)
e=s[f]+1
d=0
for(;e>0;e-=(e&-e)>>>0){if(!(e<l))return A.a(k,e)
d+=k[e]}q+=j-d}if(!(h<t.length))return A.a(t,h)
g=J.B(t[h])
while(g.k()){f=g.gm()
if(f>>>0!==f||f>=r)return A.a(s,f)
e=s[f]+1
for(;e<l;e+=(e&-e)>>>0){if(!(e>=0))return A.a(k,e)
f=k[e]
if(!(e<l))return A.a(k,e)
k[e]=f+1}}if(!(h<t.length))return A.a(t,h)
j+=J.ab(t[h])}}return q},
b0(a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a0.w,a2=a1.$flags|0,a3=a0.e,a4=a0.f,a5=a1.length,a6=a8,a7=0
for(;;){if(!(a7<4&&a6>0&&a0.x>0))break
for(t=a0.r,s=t.length,r=!1,q=0;q<t.length;t.length===s||(0,A.o)(t),++q){p=t[q]
for(o=p.length,n=p.$flags|0,m=0;l=m+1,l<o;m=l){if(!(m<o))return A.a(p,m)
k=p[m]
j=p[l]
if(!(k>=0&&k<a3.length))return A.a(a3,k)
i=J.ab(a3[k])
if(!(j>=0&&j<a3.length))return A.a(a3,j)
h=J.ab(a3[j])
if(!(k<a4.length))return A.a(a4,k)
g=J.ab(a4[k])
if(!(j<a4.length))return A.a(a4,j)
f=i*h+g*J.ab(a4[j])
if(f>a6){a0.y=!0
return}a6-=f
for(i=[a3,a4],e=0,d=0;d<2;++d){c=i[d]
if(!(k<c.length))return A.a(c,k)
h=J.B(c[k])
while(h.k()){g=h.gm()
if(!(j<c.length))return A.a(c,j)
b=J.B(c[j])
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
cY(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
for(t=d.f,s=d.a,r=0,q=0;q<t.length;++q)for(p=J.B(t[q]),o=q<s;p.k();){n=p.gm()
r+=o&&n<s?2:1}for(t=r*a,p=d.c,o=p.length,m=null,l=1/0,k=0;k<4;++k){j=d.cp(B.al[k],24)
for(n=j.length,i=1/0,h=-1/0,q=0;q<s;++q){if(!(q<n))return A.a(j,q)
g=j[q]
if(!(q<o))return A.a(p,q)
f=p[q]/2
i=Math.min(i,g-f)
h=Math.max(h,g+f)}e=(d.aR(j)+t)*Math.max(1,h-i)
if(e<l*0.98){l=e
m=j}}return m==null?d.bG():m},
cp(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b={}
c.z=-1/0
c.Q=1/0
t=c.bG()
if(c.r.length<2)return t
b.a=new Float64Array(A.dk(t))
b.b=c.aR(t)
b.c=0
s=new A.fH(b,c,t)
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
c.Q=m/2*a}for(l=n-1;l>=0;--l)c.ap(l,t,!0,!1)
for(l=n+1;l<c.r.length;++l)c.ap(l,t,!1,!0)
s.$0()
d=0
for(;;){if(!(d<a0&&b.c<6))break
if((d&1)===0)for(l=c.r.length-1,r=d>=4;l>=0;--l)c.ap(l,t,!0,r)
else for(r=d>=4,l=0;l<c.r.length;++l)c.ap(l,t,r,!0)
s.$0();++d}B.h.af(t,0,b.a)
c.as=!0
b.c=0
d=0
for(;;){if(!(d<a0&&b.c<6))break
for(r=(d&1)===0,l=0;q=c.r.length,l<q;++l)c.ap(r?l:q-1-l,t,!0,!0)
s.$0();++d}c.as=!1
return b.a},
bG(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b.length,c=new Float64Array(d)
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
aR(a){var t,s,r,q,p,o,n,m,l,k
for(t=this.f,s=a.length,r=this.a,q=0,p=0;p<t.length;++p)for(o=J.B(t[p]),n=p<r;o.k();){m=o.gm()
l=n&&m<r?2:1
if(!(p<s))return A.a(a,p)
k=a[p]
if(m>>>0!==m||m>=s)return A.a(a,m)
q+=l*Math.abs(k-a[m])}return q},
ap(b4,b5,b6,b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=b2.r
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
e=J.B(l[f])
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
e=J.B(i[f])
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
l=B.x.gB(t)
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
a3=B.f.c1(r[a9],a7,a8)
b0=a9+1
if(b0<h){if(!(b0<s))return A.a(p,b0)
b1=p[b0]}else b1=s
for(g=p[a9],b3=b5.$flags|0;g<b1;++g){if(!(g>=0&&g<s))return A.a(t,g)
n=t[g]
m=o[g]
b3&2&&A.I(b5)
if(!(n>=0&&n<k))return A.a(b5,n)
b5[n]=a3+m}}}}
A.fI.prototype={
$2(a,b){var t,s,r,q
A.Q(a)
A.Q(b)
t=this.b
s=t.length
if(!(a>=0&&a<s))return A.a(t,a)
r=t[a]
if(!(b>=0&&b<s))return A.a(t,b)
q=B.f.K(r,t[b])
if(q!==0)t=q
else{t=this.a.w
s=t.length
if(!(a<s))return A.a(t,a)
r=t[a]
if(!(b<s))return A.a(t,b)
t=r-t[b]}return t},
$S:28}
A.fH.prototype={
$0(){var t=this.c,s=this.b.aR(t),r=this.a,q=r.b
if(s<q*0.9999-0.000001)r.c=0
else ++r.c
if(s<q){r.b=s
r.a=new Float64Array(A.dk(t))}},
$S:56}
A.bn.prototype={
an(){return"LayerRanking."+this.b}}
A.aR.prototype={
cI(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=u.N,a9=u.S,b0=A.h_(b2.bb(),a8,a9),b1=this.d
if(b1===B.H||b0.a===0)return b0
t=b2.a
s=A.h(t.slice(0),A.u(t))
B.a.M(s,new A.fK(b0))
r=A.l(a8,a9)
for(q=t.length,p=b2.e,o=b2.d,n=u.s,m=0;m<q;++m){l=t[m]
if(r.A(l))continue
k=A.aS([l],a8)
j=A.h([l],n)
i=b0.h(0,l)
i.toString
for(h=i,g=0;g<j.length;++g){f=j[g]
i=b0.h(0,f)
i.toString
h=Math.max(h,i)
i=o.h(0,f)
i.toString
i=A.v(J.bA(i,new A.fL(),a8),a8)
e=p.h(0,f)
e.toString
B.a.u(i,J.bA(e,new A.fM(),a8))
e=i.length
d=0
for(;d<i.length;i.length===e||(0,A.o)(i),++d){c=i[d]
if(k.n(0,c))B.a.n(j,c)}}for(i=k.$ti,e=new A.ag(k,k.r,i.i("ag<1>")),e.c=k.e,i=i.c;e.k();){b=e.d
r.j(0,b==null?i.a(b):b,h)}}a=A.l(a8,a9)
for(a8=A.u(s).i("S<1>"),t=new A.S(s,a8),t=new A.J(t,t.gl(0),a8.i("J<w.E>")),q=a8.i("w.E");t.k();){n=t.d
if(n==null)n=q.a(n)
i=p.h(0,n)
i.toString
if(J.c5(i)){i=r.h(0,n)
i.toString}else{i=p.h(0,n)
i.toString
i=J.bA(i,new A.fN(a),a9).P(0,B.B)}a.j(0,n,i)}if(b1===B.I)return a
a0=new A.fQ(b2)
b1=a0.$1(a)
t=a0.$1(b0)
if(typeof b1!=="number")return b1.az()
if(typeof t!=="number")return A.az(t)
a1=b1<t?a:b0
for(a2=0;a2<8;++a2){b1=J.B((a2&1)===0?new A.S(s,a8):s)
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
a5=i.gt(q)?1:i.aa(q,new A.fO(a1),a9).P(0,B.X)
if(e.gt(n)){q=r.h(0,t)
q.toString
a6=q}else a6=e.aa(n,new A.fP(a1),a9).P(0,B.B)
a7=a4<0?a6:a5
q=a1.h(0,t)
q.toString
if(a4*(a7-q)<0){a1.j(0,t,a7)
a3=!0}}if(!a3)break}return a1},
cr(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="Fixed ranks conflict at ",a2=this.cI(a4),a3=this.e
if(a3.gt(a3))return a2
for(t=a3.gJ(),t=t.gp(t);t.k();){s=t.gm()
r=s.a
if(!a2.A(r)||s.b<1)throw A.e(A.H("Invalid fixed rank for "+r,null))}q=a4.bb()
t=a4.a
p=A.h(t.slice(0),A.u(t))
B.a.M(p,new A.fJ(q))
t=u.N
s=u.S
o=A.l(t,s)
for(r=p.length,n=a4.d,m=0;m<p.length;p.length===r||(0,A.o)(p),++m){l=p[m]
k=n.h(0,l)
k.toString
k=J.B(k)
j=1
while(k.k()){i=o.h(0,k.gm().b)
i.toString
j=Math.max(j,i+1)}h=a3.h(0,l)
k=h==null
if(!k&&h<j)throw A.e(A.H(a1+l,null))
o.j(0,l,k?j:h)}g=A.l(t,s)
for(r=A.u(p).i("S<1>"),k=new A.S(p,r),k=new A.J(k,k.gl(0),r.i("J<w.E>")),i=a4.e,r=r.i("w.E");k.k();){f=k.d
if(f==null)f=r.a(f)
e=a3.h(0,f)
d=i.h(0,f)
d.toString
d=J.B(d)
while(d.k()){c=g.h(0,d.gm().c)
if(c!=null){b=c-1
e=e==null?b:Math.min(e,b)}}if(e!=null){d=o.h(0,f)
d.toString
if(e<d)throw A.e(A.H(a1+f,null))
g.j(0,f,e)}}a=A.l(t,s)
for(t=p.length,m=0;m<p.length;p.length===t||(0,A.o)(p),++m){l=p[m]
s=o.h(0,l)
s.toString
r=n.h(0,l)
r.toString
r=J.B(r)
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
a4(d4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=this
for(t=d3.a,s=d3.b,r=d3.c,q=u.N,p=u.S,o=A.an(["crossingSweeps",t,"maxDummyNodes",s,"crossingRefinementBudget",r],q,p),o=new A.E(o,A.k(o).i("E<1,2>")).gp(0);o.k();){n=o.d
m=n.b
if(m<0)throw A.e(A.co(m,n.a,"Must be nonnegative"))}l=d4.a
k=A.aG(q)
o=u.s
j=A.h([],o)
for(m=l.a,i=m.length,h=l.e,g=u.aK,f=0;f<i;++f){e=m[f]
if(!k.n(0,e))continue
d=A.h([new A.G(e,0)],g)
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
if(a2.A(a1))continue
d=A.h([a1],o)
a2.j(0,a1,a3)
while(a1=d.length,a1!==0){if(0>=a1)return A.a(d,-1)
a1=a0.h(0,d.pop())
a1.toString
a1=J.B(a1)
while(a1.k()){a4=a1.gm().b
if(!a2.A(a4)){a2.j(0,a4,a3)
B.a.n(d,a4)}}}++a3}h=A.l(q,p)
for(a5=0;a5<i;++a5)h.j(0,m[a5],a5)
g=A.l(q,p)
for(a5=0;a0=j.length,a5<a0;++a5){a1=a0-1-a5
if(!(a1>=0))return A.a(j,a1)
g.j(0,j[a1],a5)}a6=A.aj(a3,0,!1,p)
a7=A.aj(a3,0,!1,p)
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
b3=A.cE(new A.ap(new A.R(a0,g.a(new A.fS(a2,a1)),a4),h.i("d(1)").a(new A.fT()),a9),a9.i("f.E"))
b4=A.dC(new A.R(a0,g.a(new A.fU(b3)),a4),B.v,m)
b5=d3.cr(b4)
b6=A.h([],o)
p=A.l(q,p)
for(a5=0;a5<i;++a5)p.j(0,m[a5],a5)
o=A.k(b5).i("D<2>")
o=A.cE(new A.D(b5,o),o.i("f.E"))
b7=A.v(o,A.k(o).c)
B.a.a2(b7)
b8=b7.length===0?0:B.a.gv(b7)
o=A.h([],u.Z)
for(f=0;f<i;++f){h=b5.h(0,m[f])
h.toString
o.push(h-1)}b9=A.h([],u.ce)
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
for(p=d4.b,h=d4.c,g=h===B.e,a5=0;a5<i;++a5){a0=m[a5]
a0=h===B.d||g?p.h(0,a0).a:p.h(0,a0).b
if(!(a5<s))return A.a(c5,a5)
c5[a5]=a0}a0=d4.e
c6=A.lL(c5,b8,new Int32Array(A.dk(o)),b9,i,a0)
c6.dl(r,t)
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
d0+=c7[c9]+t}d1=c6.cY(a0+t)
for(t=d1.length,d2=1/0,a5=0;a5<i;++a5){if(!(a5<t))return A.a(d1,a5)
r=d1[a5]
if(!(a5<s))return A.a(c5,a5)
d2=Math.min(d2,r-c5[a5]/2)}r=A.l(q,u.H)
for(m=A.fy(m,0,q),i=J.B(m.a),a0=m.b,m=new A.aw(i,a0,A.k(m).i("aw<1>")),a1=d4.d;m.k();){a4=m.c
a4=a4>=0?new A.G(a0+a4,i.gm()):A.au(A.V())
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
return A.aE(t,b3,B.k,r,p)}}
A.fK.prototype={
$2(a,b){var t,s
A.x(a)
A.x(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.c.K(s,t)},
$S:8}
A.fL.prototype={
$1(a){return u.p.a(a).b},
$S:9}
A.fM.prototype={
$1(a){return u.p.a(a).c},
$S:9}
A.fN.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:13}
A.fQ.prototype={
$1(a){return B.a.a0(this.a.b,0,new A.fR(u.g6.a(a)),u.S)},
$S:77}
A.fR.prototype={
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
A.fO.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).b)
t.toString
return t+1},
$S:13}
A.fP.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:13}
A.fJ.prototype={
$2(a,b){var t,s
A.x(a)
A.x(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.c.K(s,t)},
$S:8}
A.fS.prototype={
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
$S:6}
A.fT.prototype={
$1(a){return u.p.a(a).a},
$S:9}
A.fU.prototype={
$1(a){return!this.a.E(0,u.p.a(a).a)},
$S:6}
A.ba.prototype={
a4(b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this.a
if(!isFinite(b4))throw A.e(A.co(b4,"startAngle",null))
t=b5.a.gc6()
s=t.bd()
if(s.length===0)return A.aE(B.l,B.m,B.k,B.an,b5.b)
r=u.N
q=u.S
p=A.l(r,q)
for(o=A.u(s),n=o.i("S<1>"),m=new A.S(s,n),m=new A.J(m,m.gl(0),n.i("J<w.E>")),l=t.e,n=n.i("w.E");m.k();){k=m.d
if(k==null)k=n.a(k)
j=l.h(0,k)
j.toString
p.j(0,k,Math.max(1,A.eg(J.lk(j,0,new A.hg(p),q))))}n=o.i("R<1>")
i=A.v(new A.R(s,o.i("r(1)").a(new A.hh(t)),n),n.i("f.E"))
h=B.a.a0(i,0,new A.hi(p),q)
g=A.l(r,u.a6)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.o)(i),++f){e=i[f]
n=p.h(0,e)
n.toString
d=6.283185307179586*n/h
g.j(0,e,new A.G(b4,d))
b4+=d}c=t.bb()
b=A.l(q,u.a)
for(q=s.length,f=0;f<s.length;s.length===q||(0,A.o)(s),++f){e=s[f]
a=g.h(0,e)
a0=a.a
o=l.h(0,e)
o.toString
o=J.B(o)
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
J.bz(b.ad(o,new A.hj()),e)}a0=new A.hf(g)
q=b5.b
o=u.V
a1=q.gR().a0(0,0,new A.hk(),o)
n=u.H
a2=A.l(r,n)
m=b.$ti.i("O<1>")
l=A.v(new A.O(b,m),m.i("f.E"))
B.a.a2(l)
k=l.length
j=a1+b5.f
a3=a1+b5.e
a4=0
f=0
for(;f<l.length;l.length===k||(0,A.o)(l),++f){a5=l[f]
a6=b.h(0,a5)
a6.toString
a7=J.N(a6)
a7.M(a6,new A.hl(a0))
a8=new A.O(b,m).gp(0)
if(!a8.k())A.au(A.V())
if(a5!==a8.gm())a4+=j
if(a7.gl(a6)>1){for(a9=6.283185307179586,b0=0;b0<a7.gl(a6);b0=b1){b1=b0+1
if(b1<a7.gl(a6))b2=a0.$1(a7.h(a6,b1))
else{b3=a0.$1(a7.gB(a6))
if(typeof b3!=="number")return b3.a5()
b2=b3+6.283185307179586}b3=a0.$1(a7.h(a6,b0))
if(typeof b3!=="number")return A.az(b3)
a9=Math.min(a9,b2-b3)}a4=Math.max(a4,a3/(2*Math.sin(a9/2)))}for(a6=a7.gp(a6);a6.k();){a7=a6.gm()
b3=q.h(0,a7)
b3.toString
a2.j(0,a7,new A.b(a4*Math.cos(a0.$1(a7))-b3.a/2,a4*Math.sin(a0.$1(a7))-b3.b/2))}}m=a2.$ti.i("D<2>")
l=m.i("i(f.E)")
k=m.i("f.E")
return A.aE(B.l,B.m,B.k,a2.aq(0,new A.hm(A.aT(new A.D(a2,m),l.a(new A.hn()),k,o).P(0,B.n),A.aT(new A.D(a2,m),l.a(new A.ho()),k,o).P(0,B.n)),r,n),q)}}
A.hg.prototype={
$2(a,b){var t
A.Q(a)
t=this.a.h(0,u.p.a(b).c)
t.toString
return a+t},
$S:21}
A.hh.prototype={
$1(a){var t=this.a.d.h(0,A.x(a))
t.toString
return J.c5(t)},
$S:0}
A.hi.prototype={
$2(a,b){var t
A.Q(a)
t=this.a.h(0,A.x(b))
t.toString
return a+t},
$S:110}
A.hj.prototype={
$0(){return A.h([],u.s)},
$S:11}
A.hf.prototype={
$1(a){var t=this.a
return t.h(0,a).a+t.h(0,a).b/2},
$S:10}
A.hk.prototype={
$2(a,b){var t,s
A.a9(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:29}
A.hl.prototype={
$2(a,b){var t
A.x(a)
A.x(b)
t=this.a
return J.cn(t.$1(a),t.$1(b))},
$S:8}
A.hn.prototype={
$1(a){return u.H.a(a).a},
$S:1}
A.ho.prototype={
$1(a){return u.H.a(a).b},
$S:1}
A.hm.prototype={
$2(a,b){return new A.C(A.x(a),u.H.a(b).O(0,new A.b(this.a,this.b)),u.d)},
$S:23}
A.bb.prototype={
gaH(){return!0},
a4(a){var t,s,r,q,p,o,n,m=this.a.ai(a),l=a.c,k=new A.hq(this,l===B.d||l===B.e,m)
l=u.N
t=A.l(l,u.H)
for(s=m.a.gJ(),s=s.gp(s),r=a.b;s.k();){q=s.gm()
p=q.a
q=q.b
o=r.h(0,p)
n=q.a
q=q.b
o=k.$1(new A.m(n,q,n+o.a,q+o.b))
t.j(0,p,new A.b(o.a,o.b))}l=A.l(l,u.z)
for(s=m.c.gJ(),s=s.gp(s);s.k();){q=s.gm()
l.j(0,q.a,k.$1(q.b))}return A.aE(m.e,m.d,l,t,r)}}
A.hq.prototype={
$1(a){var t=this,s=t.b,r=t.a,q=s?r.c:r.b,p=s?r.b:r.c
if(q){s=t.c.b
s=s.a+s.c-a.c}else s=a.a
if(p){r=t.c.b
r=r.b+r.d-a.d}else r=a.b
return new A.m(s,r,s+(a.c-a.a),r+(a.d-a.b))},
$S:4}
A.bc.prototype={
gaH(){return!0},
a4(a){var t,s,r,q,p,o,n,m,l,k=a.a,j=u.N,i=u.H,h=A.l(j,i)
for(t=k.a,s=t.length,r=0;r<s;++r){q=t[r]
h.j(0,q,new A.hX(this,k,q,a).$0())}t=A.l(j,u.Y)
for(s=new A.E(h,h.$ti.i("E<1,2>")).gp(0),p=a.b;s.k();){o=s.d
q=o.a
n=o.b
t.j(0,q,new A.aq(p.h(0,q).a+2*n.a,p.h(0,q).b+2*n.b))}m=this.a.ai(a.d4(t))
j=A.l(j,i)
for(i=m.a.gJ(),i=i.gp(i);i.k();){t=i.gm()
q=t.a
l=t.b
t=h.h(0,q)
j.j(0,q,new A.b(l.a+t.a,l.b+t.b))}return A.aE(m.e,m.d,m.c,j,p)}}
A.hX.prototype={
$0(){var t,s,r,q=this,p=q.b,o=q.c,n=p.d.h(0,o)
n.toString
n=J.ab(n)
p=p.e.h(0,o)
p.toString
t=q.a
s=q.d
r=t.d
o=r+Math.max(0,(Math.max(n,J.ab(p))-1)*t.c-s.c4(o))/2
t=r+t.b
p=s.c
return p===B.d||p===B.e?new A.b(o,t):new A.b(t,o)},
$S:40}
A.bg.prototype={
a4(b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this.a
if(b6<1)throw A.e(A.co(b6,"leafColumns","Must be positive"))
t=b7.a.gc6()
s=t.bd()
b6=u.N
r=u.V
q=A.l(b6,r)
p=A.l(b6,r)
o=A.l(b6,u.a0)
for(n=A.u(s),m=n.i("S<1>"),l=new A.S(s,m),l=new A.J(l,l.gl(0),m.i("J<w.E>")),k=b7.b,j=b7.c,i=b7.e,h=t.e,m=m.i("w.E"),g=j===B.e;l.k();){f=l.d
if(f==null)f=m.a(f)
e=h.h(0,f)
e.toString
e=J.bA(e,new A.i2(),b6)
d=A.v(e,e.$ti.i("w.E"))
c=A.l(b6,r)
if(d.length!==0&&B.a.a1(d,new A.i3(t)))b=this.cF(b7,d,c,q)
else{for(e=d.length,b=0,a=0;a0=d.length,a<a0;d.length===e||(0,A.o)(d),++a){a1=d[a]
c.j(0,a1,b)
a0=p.h(0,a1)
a0.toString
b+=a0+i}if(a0!==0)b-=i}e=j===B.d||g?k.h(0,f).a:k.h(0,f).b
a2=Math.max(e,b)
o.j(0,f,c.aq(0,new A.i4((a2-b)/2),b6,r))
p.j(0,f,a2)}a3=A.l(b6,r)
for(m=n.i("r(1)").a(new A.i5(t)),l=B.a.gp(s),n=new A.a6(l,m,n.i("a6<1>")),a4=0;n.k();){m=l.gm()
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
h=A.jj(h,i)
a9=h==null?null:h.b
if(a9==null)b0=0
else{h=a5.h(0,a9)
h.toString
b0=h+1}a5.j(0,a8,b0)
if(!q.A(a8)){h=a6.h(0,b0)
if(h==null)h=0
f=j===B.d||g?k.h(0,a8).b:k.h(0,a8).a
a6.j(0,b0,Math.max(h,f))}}b1=A.l(n,r)
r=a6.$ti.i("O<1>")
r=A.v(new A.O(a6,r),r.i("f.E"))
B.a.a2(r)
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
h=A.jj(h,i)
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
for(m=o.h(0,a8),m=new A.am(m,m.r,m.e,A.k(m).i("am<1,2>"));m.k();){b5=m.d
a3.j(0,b5.a,n+b5.b)}}return A.aE(B.l,B.m,B.k,b3,k)},
cF(a9,b0,b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8
u.a.a(b0)
t=u.a0
t.a(b1)
t.a(b2)
t=b0.length
s=Math.min(this.a,t)
r=t>s
q=A.aj(s,0,!1,u.V)
for(t=u.N,p=A.fy(b0,0,t),o=J.B(p.a),n=p.b,p=new A.aw(o,n,A.k(p).i("aw<1>")),m=a9.b,l=a9.c,k=l===B.e,l=l!==B.d;p.k();){j=p.c
j=j>=0?new A.G(n+j,o.gm()):A.au(A.V())
i=j.b
h=B.c.T(j.a,s)
if(!(h>=0&&h<s))return A.a(q,h)
j=q[h]
g=!l||k?m.h(0,i).a:m.h(0,i).b
B.a.j(q,h,Math.max(j,g))}f=r&&s===2
if(f)B.a.aI(q,0,2,B.a.P(q,B.o))
e=a9.e
d=f?e*2:e
c=s>2?a9.f:e
b=r&&s===1?e:0
for(p=A.u(b0),o=p.c,p=p.i("a2<1>"),n=a9.gdj(),j=a9.d.c,a=c,a0=0;g=a0*s,g<b0.length;++a0){a1=new A.a2(b0,g,null,p)
a1.a9(b0,g,null,o)
a2=a1.ds(0,s).av(0)
a1=A.u(a2)
a3=new A.a0(a2,a1.i("i(1)").a(n),a1.i("a0<1,i>")).P(0,B.o)
for(g=A.fy(a2,0,t),a1=J.B(g.a),a4=g.b,g=new A.aw(a1,a4,A.k(g).i("aw<1>")),a5=a0>0,a6=b;g.k();){a7=g.c
a7=a7>=0?new A.G(a4+a7,a1.gm()):A.au(A.V())
h=a7.a
i=a7.b
if(!(h>=0&&h<s))return A.a(q,h)
a7=q[h]
a8=!l||k?m.h(0,i).a:m.h(0,i).b
b1.j(0,i,f&&h===0?a6+(a7-a8):a6)
if(a5)b2.j(0,i,a+(a3-(!l||k?m.h(0,i).b:m.h(0,i).a))*j)
a6+=q[h]+d}if(a5)a+=a3+c}return b+B.a.a0(q,0,new A.i1(),u.o)+d*(s-1)}}
A.i2.prototype={
$1(a){return u.p.a(a).c},
$S:9}
A.i3.prototype={
$1(a){var t=this.a.e.h(0,A.x(a))
t.toString
return J.c5(t)},
$S:0}
A.i4.prototype={
$2(a,b){return new A.C(A.x(a),A.a9(b)+this.a,u.fm)},
$S:41}
A.i5.prototype={
$1(a){var t=this.a.d.h(0,A.x(a))
t.toString
return J.c5(t)},
$S:0}
A.i1.prototype={
$2(a,b){return A.a3(a)+A.a9(b)},
$S:42}
A.P.prototype={}
A.ah.prototype={}
A.eZ.prototype={
bd(){var t,s,r,q,p,o,n,m,l,k,j=null,i=A.l(u.N,u.S)
for(t=this.a,s=t.length,r=this.d,q=0;q<s;++q){p=t[q]
o=r.h(0,p)
o.toString
i.j(0,p,J.ab(o))}r=A.u(t)
o=r.i("r(1)").a(new A.f8(i))
n=new A.cF(A.aj(A.lR(j),j,!1,u.dk),u.ha)
n.u(0,new A.R(t,o,r.i("R<1>")))
m=A.h([],u.s)
for(t=this.e;!n.gt(0);){r=n.b
if(r===n.c)A.au(A.V());++n.d
o=n.a
if(!(r<o.length))return A.a(o,r)
l=o[r]
if(l==null)l=A.x(l)
B.a.j(o,r,j)
n.b=(n.b+1&n.a.length-1)>>>0
B.a.n(m,l)
r=t.h(0,l)
r.toString
r=J.B(r)
while(r.k()){o=r.gm().c
k=i.h(0,o)
k.toString
i.j(0,o,k-1)
if(i.h(0,o)===0)n.aC(o)}}if(m.length!==s)throw A.e(A.H("Ancestry contains a cycle involving "+i.gG().du(0,new A.f9(i)).ba(0,", ")+".",j))
return m},
bb(){var t,s,r,q,p,o,n,m,l,k=u.N,j=u.S,i=A.l(k,j)
for(t=this.bd(),s=t.length,r=this.d,q=0;q<t.length;t.length===s||(0,A.o)(t),++q){p=t[q]
o=r.h(0,p)
o.toString
o=J.B(o)
n=1
while(o.k()){m=i.h(0,o.gm().b)
m.toString
l=m+1
if(l>n)n=l}i.j(0,p,n)}return A.bm(i,k,j)},
gc6(){var t,s=this,r=s.r
if(r===$){t=s.cz()
s.r!==$&&A.nx()
s.r=t
r=t}return r},
cz(){var t,s,r,q,p,o,n=this,m=u.N,l=A.l(m,u.p),k=A.l(m,m),j=new A.f5(k)
for(t=n.b,s=t.length,r=0;r<s;++r){q=t[r]
p=q.c
if(l.A(p))continue
o=j.$1(q.b)
if(o===p)continue
l.j(0,p,q)
k.j(0,p,o)}if(l.a===s)return n
m=A.aG(m)
for(s=new A.ad(l,l.r,l.e,l.$ti.i("ad<2>"));s.k();)m.n(0,s.d.a)
s=A.u(t)
return A.dC(new A.R(t,s.i("r(1)").a(new A.f4(m)),s.i("R<1>")),n.c,n.a)},
bf(a){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=A.l(j,u.R)
for(t=this.c,s=t.length,r=0;r<s;++r){q=t[r]
i.j(0,q.a,q)}if(!i.A(a))throw A.e(A.H("Unknown group "+a,null))
p=A.aG(j)
o=A.h([a],u.s)
for(s=A.u(t),n=s.i("r(1)"),m=s.i("R<1>"),l=s.i("d(1)"),s=s.i("ap<1,d>"),k=0;k<o.length;++k){p.u(0,i.h(0,o[k]).e)
B.a.u(o,new A.ap(new A.R(t,n.a(new A.f6(o,k)),m),l.a(new A.f7()),s))}return A.kf(p,j)}}
A.f_.prototype={
$1(a){return A.x(a).length===0},
$S:0}
A.f0.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:3}
A.f1.prototype={
$1(a){return u.R.a(a).c===this.a.a},
$S:7}
A.f2.prototype={
$2(a,b){return new A.C(A.x(a),A.ao(u.c.a(b),u.p),u.bz)},
$S:38}
A.f3.prototype={
$2(a,b){return new A.C(A.x(a),A.ao(u.c.a(b),u.p),u.bz)},
$S:38}
A.f8.prototype={
$1(a){return this.a.h(0,A.x(a))===0},
$S:0}
A.f9.prototype={
$1(a){var t=this.a.h(0,A.x(a))
t.toString
return t>0},
$S:0}
A.f5.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.A(s);s=r){r=t.h(0,s)
r.toString}for(;a!==s;a=r){r=t.h(0,a)
r.toString
t.j(0,a,s)}return s},
$S:12}
A.f4.prototype={
$1(a){return this.a.E(0,u.p.a(a).a)},
$S:6}
A.f6.prototype={
$1(a){var t,s
u.R.a(a)
t=this.a
s=this.b
if(!(s<t.length))return A.a(t,s)
return a.c===t[s]},
$S:7}
A.f7.prototype={
$1(a){return u.R.a(a).a},
$S:44}
A.jb.prototype={
$1(a){var t,s
A.x(a)
t=this.a
s=this.b
if(t.h(0,a).length>s){t=t.h(0,a)
if(!(s<t.length))return A.a(t,s)
s=t[s].F(0,this.c)
t=s}else t=!1
return t},
$S:0}
A.jc.prototype={
$1(a){var t
u.z.a(a)
t=this.a.b
return this.b?a.ga_().b<t.b:a.ga_().a<t.a},
$S:5}
A.jd.prototype={
$1(a){var t,s
A.x(a)
t=this.a
s=A.h([t.b,this.b],u.g)
t=A.v(t.a,u.z)
B.a.u(t,this.c.h(0,a).c)
return A.a7(s,t)},
$S:0}
A.je.prototype={
$1(a){var t,s,r=this
A.x(a)
if(r.b.h(0,a).b){t=r.c.h(0,a)
t.toString
s=A.v(r.a.a,u.z)
B.a.u(s,r.d.h(0,a).c)
t=A.a7(t,s)}else t=!1
return t},
$S:0}
A.em.prototype={}
A.cq.prototype={}
A.dw.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.dw&&A.aD(b)===A.aD(this)&&b.a===this.a&&b.b==this.b},
gC(a){return A.aI(A.aD(this),this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
cc(d6,d7,d8,d9,e0,e1,e2,e3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=null
u.D.a(e3)
u.W.a(e2)
u.q.a(d6)
u.w.a(d7)
t=d4.a
s=!0
if(isFinite(t))if(!(t<0)){s=d4.b
if(s!=null)s=!isFinite(s)||s<0||s>1
else s=!1
s=s||e3.a===0}if(s)throw A.e(A.H("Invalid branch routing request",d5))
r=d8===B.d||d8===B.e
s=A.k(e3)
if(new A.D(e3,s.i("D<2>")).a1(0,new A.eE(r,e0))){q=new A.eJ(r)
p=new A.eO(q)
t=q.$1(d9)
o=p.$1(e0)
n=u.N
m=A.l(n,u.z)
for(s=new A.E(e3,s.i("E<1,2>")).gp(0);s.k();){l=s.d
m.j(0,l.a,p.$1(l.b))}s=u.H
k=A.l(n,s)
for(j=new A.E(e2,A.k(e2).i("E<1,2>")).gp(0);j.k();){l=j.d
k.j(0,l.a,q.$1(l.b))}j=A.u(d6)
i=j.i("a0<1,m>")
j=A.v(new A.a0(d6,j.i("m(1)").a(p),i),i.i("w.E"))
i=A.u(d7)
h=i.i("a0<1,j<b>>")
i=A.v(new A.a0(d7,i.i("j<b>(1)").a(new A.eF(q)),h),h.i("w.E"))
g=d4.cc(j,i,d8,t,o,e1,k,m)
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
for(j=g.c.gJ(),j=j.gp(j);j.k();){i=j.gm()
h=i.a
i=J.bA(i.b,q,s)
i=A.v(i,i.$ti.i("w.E"))
k.j(0,h,i)}n=A.l(n,m)
for(m=g.d.gJ(),m=m.gp(m);m.k();){j=m.gm()
i=j.a
j=J.bA(j.b,q,s)
j=A.v(j,j.$ti.i("w.E"))
n.j(0,i,j)}return A.en(g.e,k,o,n,t)}f=new A.eH(r)
e=new A.eK(r)
d=new A.eN(r)
c=new A.eL(r)
b=new A.eI(r)
o=u.N
n=u.H
m=A.l(o,n)
for(s=s.i("E<1,2>"),k=new A.E(e3,s).gp(0);k.k();){l=k.d
j=l.a
i=e2.h(0,j)
if(i==null){i=l.b
h=i.a
a=i.b
i=r?new A.b((h+i.c)/2,a):new A.b(h,(a+i.d)/2)}m.j(0,j,i)}k=e.$1(d9)
j=b.$1(e0)
a0=Math.max(A.eg(k),A.eg(j))
j=m.$ti.i("D<2>")
k=u.V
i=j.i("i(f.E)")
h=j.i("f.E")
a1=A.aT(new A.D(m,j),i.a(e),h,k).P(0,B.n)
a2=Math.min(t,Math.max(0,a1-a0)/2)
a3=a0+a2
a4=a1-a2
a=a4>=a3
if(a&&d4.b!=null){a5=d4.b
a5.toString
a6=a3+(a4-a3)*a5}else a6=a3
a5=u.n
a7=A.h([f.$1(d9)],a5)
i.a(f)
B.a.u(a7,A.aT(new A.D(m,j),f,h,k))
a8=B.a.P(a7,B.n)
a7=A.h([f.$1(d9)],a5)
B.a.u(a7,A.aT(new A.D(m,j),f,h,k))
a9=B.a.P(a7,B.o)
b0=new A.eD(d6)
b1=new A.eM(b0,d9,d,f,a8,a9)
b2=A.aS([a6],k)
if(a&&!b1.$1(a6)){b2.u(0,A.h([a3,a4],a5))
for(k=d6.length,b3=0;b3<d6.length;d6.length===k||(0,A.o)(d6),++b3){p=d6[b3]
j=c.$1(p)
if(typeof j!=="number")return j.O()
i=b.$1(p)
if(typeof i!=="number")return i.a5()
i=[j-t,i+t]
b4=0
for(;b4<2;++b4){b5=i[b4]
if(b5>=a3&&b5<=a4)b2.n(0,b5)}}}b6=A.v(b2,b2.$ti.c)
B.a.M(b6,new A.eG(a6))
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
if(!b0.$1(A.h([d.$2(a8,b9),d.$2(a9,b9)],a)))break A
a5=c1.a
a7=c1.b
c2=e1.a8(new A.a5(new A.m(k,j,i,h),new A.m(a5,a7,a5+0,a7+0),d8,!1,!1,0,0,1,0,1,d9,c1,d6,d7,B.i)).a
if(b0.$1(c2)){c0=c2
b7=b9
b8=!0
break}}b6.length===t||(0,A.o)(b6);++b3}}t=c0==null
if(t){c3=d4.cV(b0,m,b7,d9,e3,r)
if(c3!=null)return c3}c4=d.$2(f.$1(d9),b7)
c5=t?A.h([d9,c4],u.g):c0
c6=A.h([d.$2(a8,b7),d.$2(a9,b7)],u.g)
t=u.i
c7=A.l(o,t)
c8=A.l(o,t)
c9=A.l(o,u.k)
for(t=new A.E(e3,s).gp(0);t.k();){d0=t.d
o=d0.a
k=m.h(0,o)
k.toString
d1=d.$2(f.$1(k),b7)
k=d1.a
j=d1.b
c9.j(0,o,new A.a5(new A.m(k,j,k+0,j+0),d0.b,d8,!1,!1,0,0,1,0,1,d1,m.h(0,o),d6,d7,B.i))}d2=e1.au(c9)
for(t=new A.E(e3,s).gp(0),s=c4.a,o=c4.b,d3=b8;t.k();){k=t.d.a
j=m.h(0,k)
j.toString
d1=d.$2(f.$1(j),b7)
j=d2.h(0,k).a
c7.j(0,k,j)
i=A.v(c5,n)
if(!(s===d1.a&&o===d1.b))i.push(d1)
h=A.u(j)
a=new A.a2(j,1,d5,h.i("a2<1>"))
a.a9(j,1,d5,h.c)
B.a.u(i,a)
c8.j(0,k,i)
d3=d3&&b0.$1(j)}return A.en(d3,c7,c6,c8,c5)},
cV(b5,b6,b7,b8,b9,c0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
u.D.a(b9)
u.W.a(b6)
u.ai.a(b5)
t=new A.ew(c0)
s=new A.eA(c0)
r=new A.eC(c0)
q=new A.eB(s)
p=new A.ex(s)
o=new A.ez(t)
n=new A.ey(t)
m=A.k(b6)
if(!new A.E(b6,m.i("E<1,2>")).S(0,new A.er(this,t,s,b9,o,n,q,b7,p))||new A.E(b9,A.k(b9).i("E<1,2>")).S(0,new A.es(b6,c0)))return null
l=A.k(b9)
k=l.i("D<2>")
j=A.v(new A.D(b9,k),k.i("f.E"))
B.a.M(j,new A.et(o))
k=o.$1(B.a.gB(j))
i=this.a
if(typeof k!=="number")return k.O()
h=A.h([k-i],u.n)
g=n.$1(B.a.gB(j))
for(k=j.length,f=0;f<j.length;j.length===k||(0,A.o)(j),++f){e=j[f]
d=o.$1(e)
if(typeof d!=="number")return d.W()
if(d>g){d=o.$1(e)
if(typeof d!=="number")return A.az(d)
B.a.n(h,(g+d)/2)}g=Math.max(g,A.eg(n.$1(e)))}B.a.n(h,g+i)
c=t.$1(b8)
B.a.M(h,new A.eu(c))
b=new A.ep(s,b8,r,c,b7,b5)
for(k=h.length,i=l.i("am<1,2>"),d=u.g,a=u.N,a0=u.i,f=0;f<h.length;h.length===k||(0,A.o)(h),++f){a1=h[f]
a2=A.l(a,a0)
for(a3=new A.am(b9,b9.r,b9.e,i);a3.k();){a4=a3.d
a5=a4.a
e=a4.b
a4=(e.a+e.c)/2
a6=(e.b+e.d)/2
a7=r.$2(a1,s.$1(new A.b(a4,a6)))
a8=o.$1(e)
if(typeof a8!=="number")return a8.W()
a8=a8>a1?o.$1(e):n.$1(e)
a2.j(0,a5,A.h([a7,r.$2(a8,s.$1(new A.b(a4,a6)))],d))}a9=b.$2(a1,a2)
if(a9!=null)return a9}l=l.i("E<1,2>")
b0=A.v(new A.E(b9,l),l.i("f.E"))
B.a.M(b0,new A.ev(q))
b1=A.l(a,u.V)
for(l=b0.length,b2=b7,b3=1/0,f=0;f<b0.length;b0.length===l||(0,A.o)(b0),++f){k=b0[f]
e=k.b
i=q.$1(e)
if(typeof i!=="number")return i.W()
if(i>b3){i=q.$1(e)
if(typeof i!=="number")return A.az(i)
b2=(b3+i)/2
b3=p.$1(e)}b3=b3==1/0||b3==-1/0?p.$1(e):Math.max(b3,A.eg(p.$1(e)))
b1.j(0,k.a,b2)}for(l=h.length,m=m.i("am<1,2>"),f=0;f<h.length;h.length===l||(0,A.o)(h),++f){a1=h[f]
k=A.l(a,a0)
for(i=new A.am(b6,b6.r,b6.e,m);i.k();){a2=i.d
a5=a2.a
b4=a2.b
a2=b1.h(0,a5)
a2.toString
a2=A.h([r.$2(a1,a2)],d)
if(!J.a8(t.$1(b4),a1)){a3=t.$1(b4)
a4=b1.h(0,a5)
a4.toString
a2.push(r.$2(a3,a4))}a2.push(b4)
k.j(0,a5,a2)}a9=b.$2(a1,k)
if(a9!=null)return a9}return null}}
A.eE.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.ga_().b<t.ga_().b:a.ga_().a<t.ga_().a},
$S:5}
A.eJ.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
s=a.b
return this.a?new A.b(t,-s):new A.b(-t,s)},
$S:14}
A.eO.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return A.cP(t.$1(new A.b(a.a,a.b)),t.$1(new A.b(a.c,a.d)))},
$S:4}
A.eF.prototype={
$1(a){var t=J.bA(u.i.a(a),this.a,u.H)
t=A.v(t,t.$ti.i("w.E"))
return t},
$S:46}
A.eH.prototype={
$1(a){u.H.a(a)
return this.a?a.a:a.b},
$S:1}
A.eK.prototype={
$1(a){u.H.a(a)
return this.a?a.b:a.a},
$S:1}
A.eN.prototype={
$2(a,b){return this.a?new A.b(a,b):new A.b(b,a)},
$S:32}
A.eL.prototype={
$1(a){return this.a?a.b:a.a},
$S:2}
A.eI.prototype={
$1(a){return this.a?a.d:a.c},
$S:2}
A.eD.prototype={
$1(a){return A.a7(u.i.a(a),this.a)},
$S:34}
A.eM.prototype={
$1(a){var t=this,s=t.a,r=t.b,q=t.c,p=u.g
return s.$1(A.h([r,q.$2(t.d.$1(r),a)],p))&&s.$1(A.h([q.$2(t.e,a),q.$2(t.f,a)],p))},
$S:15}
A.eG.prototype={
$2(a,b){var t,s
A.a9(a)
A.a9(b)
t=this.a
s=B.f.K(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.f.K(a,b)},
$S:16}
A.ew.prototype={
$1(a){return this.a?a.a:a.b},
$S:1}
A.eA.prototype={
$1(a){return this.a?a.b:a.a},
$S:1}
A.eC.prototype={
$2(a,b){return this.a?new A.b(a,b):new A.b(b,a)},
$S:32}
A.eB.prototype={
$1(a){return this.a.$1(new A.b(a.a,a.b))},
$S:2}
A.ex.prototype={
$1(a){return this.a.$1(new A.b(a.c,a.d))},
$S:2}
A.ez.prototype={
$1(a){return this.a.$1(new A.b(a.a,a.b))},
$S:2}
A.ey.prototype={
$1(a){return this.a.$1(new A.b(a.c,a.d))},
$S:2}
A.er.prototype={
$1(a){var t,s,r=this
u.d.a(a)
t=a.b
s=r.d
return new A.E(s,A.k(s).i("E<1,2>")).S(0,new A.eo(r.a,a,r.e,r.b.$1(t),r.f,r.r,r.w,r.x,r.c.$1(t)))},
$S:52}
A.eo.prototype={
$1(a){var t,s,r,q,p,o=this
u.l.a(a)
t=!1
if(a.a!==o.b.a){s=a.b
r=o.c.$1(s)
q=o.a.a
if(typeof r!=="number")return r.O()
p=o.d
if(r-q<p){r=o.e.$1(s)
if(typeof r!=="number")return r.a5()
if(r+q>p){r=o.f.$1(s)
if(typeof r!=="number")return r.dB()
if(r>=o.r){t=o.w.$1(s)
if(typeof t!=="number")return t.dC()
t=t<=o.x}}}}return t},
$S:35}
A.es.prototype={
$1(a){var t,s
u.l.a(a)
t=this.a.h(0,a.a)
s=a.b
return!J.a8(t,this.b?s.gce():s.gc_())},
$S:35}
A.et.prototype={
$2(a,b){var t=u.z
t.a(a)
t.a(b)
t=this.a
return J.cn(t.$1(a),t.$1(b))},
$S:54}
A.eu.prototype={
$2(a,b){var t,s
A.a9(a)
A.a9(b)
t=this.a
s=B.f.K(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.f.K(a,b)},
$S:16}
A.ep.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=this
u.by.a(b)
t=A.k(b)
s=t.i("D<2>")
r=A.aT(new A.D(b,s),s.i("i(f.E)").a(new A.eq(h.a)),s.i("f.E"),u.V).P(0,B.o)
q=h.c
p=h.d
o=h.e
n=u.g
m=A.h([h.b,q.$2(p,o)],n)
if(a!==p)m.push(q.$2(a,o))
l=A.h([q.$2(a,o),q.$2(a,r)],n)
q=h.f
if(!q.$1(m)||!q.$1(l)||!new A.D(b,s).a1(0,q))return null
s=A.l(u.N,u.i)
for(t=new A.E(b,t.i("E<1,2>")).gp(0),q=u.H;t.k();){p=t.d
k=p.a
j=p.b
p=A.v(m,q)
o=J.N(j)
n=o.gB(j)
i=B.a.gv(m)
if(!(n.a===i.a&&n.b===i.b))p.push(o.gB(j))
B.a.u(p,o.Y(j,1))
s.j(0,k,p)}return A.en(!0,b,l,s,m)},
$S:55}
A.eq.prototype={
$1(a){return this.a.$1(J.ek(u.i.a(a)))},
$S:17}
A.ev.prototype={
$2(a,b){var t=u.l
t.a(a)
t.a(b)
t=this.a
return J.cn(t.$1(a.b),t.$1(b.b))},
$S:57}
A.b9.prototype={
an(){return"PortSide."+this.b}}
A.a5.prototype={
bw(a,b,c){var t,s,r,q=this
u.fO.a(a)
t=b==null?q.r:b
s=c==null?q.x:c
r=a==null?q.at:a
return new A.a5(q.a,q.b,q.c,q.d,q.e,q.f,t,q.w,s,q.y,q.z,q.Q,q.as,r,q.ax)},
am(a){return this.bw(a,null,null)},
bv(a,b){return this.bw(null,a,b)}}
A.ai.prototype={}
A.bG.prototype={
gaN(){return 12},
au(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.B.a(a)
t=A.l(u.N,u.M)
s=A.k(a)
r=A.jJ(new A.D(a,s.i("D<2>")))
q=r==null
p=q?A.bM(B.p):A.jn(r)
s=s.i("O<1>")
s=A.v(new A.O(a,s),s.i("f.E"))
B.a.a2(s)
o=s.length
n=u.w
m=u.i
l=0
for(;l<s.length;s.length===o||(0,A.o)(s),++l){k=s[l]
j=a.h(0,k)
j.toString
if(q){n.a(p)
i=A.v(j.at,m)
B.a.u(i,p)
j=j.am(n.a(i))}else j=j.am(n.a(p))
h=this.a8(j)
t.j(0,k,h)
p.n(0,h.a)}return t}}
A.j6.prototype={
$1(a){return u.C.a(a).a.a},
$S:36}
A.j7.prototype={
$1(a){return u.C.a(a).b.a},
$S:36}
A.j8.prototype={
$1(a){A.a9(a)
return a>=this.a&&a<=this.b},
$S:15}
A.j9.prototype={
$2(a,b){var t,s
A.a9(a)
A.a9(b)
t=this.a
s=B.f.K(Math.abs(a-t),Math.abs(b-t))
return s===0?B.f.K(a,b):s},
$S:16}
A.ja.prototype={
$1(a){return A.a7(u.i.a(a),this.a)},
$S:34}
A.dG.prototype={}
A.dF.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.dF&&b.a===this.a&&b.b===this.b},
gC(a){return A.aI(this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
dm(a1,a2,a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
u.ac.a(a3)
u.D.a(a1)
t=a0.a
s=!0
if(isFinite(t))if(!(t<=0)){s=a0.b
s=!isFinite(s)||s<=0||!isFinite(a2)||a2<0}if(s)throw A.e(A.H("Invalid group boundary routing settings",null))
s=u.N
r=A.l(s,u.R)
for(q=a3.length,p=0;p<a3.length;a3.length===q||(0,A.o)(a3),++p){o=a3[p]
r.j(0,o.a,o)}n=new A.fl(a3,r)
m=n.$1(a4)
l=n.$1(a6)
k=A.l(s,u.i)
j=new A.fn(a1,k)
s=u.g
r=A.h([],s)
for(q=m.length,i=J.N(l),p=0;p<m.length;m.length===q||(0,A.o)(m),++p){h=m[p]
if(!i.E(l,h))r.push(j.$2(h,a7))}s=A.h([],s)
for(q=A.u(l).i("S<1>"),i=new A.S(l,q),i=new A.J(i,i.gl(0),q.i("J<w.E>")),g=J.N(m),q=q.i("w.E");i.k();){f=i.d
if(f==null)f=q.a(f)
if(!g.E(m,f))s.push(j.$2(f,a5))}e=A.h([],u.T)
d=Math.max(a0.b/2,a2+t+1)
for(t=a3.length,p=0;p<a3.length;a3.length===t||(0,A.o)(a3),++p){c=a3[p]
b=a1.h(0,c.a)
if(b==null||b.c-b.a<=0||b.d-b.b<=0)continue
q=new A.fo(a0,k,c,d,e)
i=b.b
g=b.a
f=b.c
q.$4(!0,i,g,f)
a=b.d
q.$4(!0,a,g,f)
q.$4(!1,g,i,a)
q.$4(!1,f,i,a)}return new A.dG(r,s,e)}}
A.fl.prototype={
$1(a){var t,s,r=this.a,q=A.u(r),p=q.i("R<1>"),o=A.v(new A.R(r,q.i("r(1)").a(new A.fm(a)),p),p.i("f.E"))
if(o.length>1)throw A.e(A.H("Node belongs to multiple direct containers",null))
t=A.h([],u.s)
r=A.jj(o,u.R)
s=r==null?null:r.a
for(r=this.b;s!=null;){if(B.a.E(t,s)||!r.A(s))throw A.e(A.H("Invalid group hierarchy",null))
B.a.n(t,s)
s=r.h(0,s).c}return t},
$S:59}
A.fm.prototype={
$1(a){return u.R.a(a).e.a.E(0,this.a)},
$S:7}
A.fn.prototype={
$2(a,b){var t,s,r,q,p,o=this.a.h(0,a)
if(o==null||o.gt(0))throw A.e(A.H("Missing container bounds for "+a,null))
t=b.O(0,o.ga_())
s=Math.max(Math.abs(t.a)/((o.c-o.a)/2),Math.abs(t.b)/((o.d-o.b)/2))
r=s===0?o.gc0():o.ga_().a5(0,t.be(0,s))
q=this.b
p=q.h(0,a)
if(p==null){p=A.h([],u.g)
q.j(0,a,p)
q=p}else q=p
B.a.n(q,r)
return r},
$S:60}
A.fo.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m=this,l={},k=A.h([],u.fD),j=m.b.h(0,m.c.a)
if(j==null)j=B.i
t=j.length
s=m.d
r=0
for(;r<j.length;j.length===t||(0,A.o)(j),++r){q=j[r]
if(Math.abs((a?q.b:q.a)-b)<0.000001){p=a?q.a:q.b
B.a.n(k,new A.G(Math.max(c,p-s),Math.min(d,p+s)))}}B.a.M(k,new A.fq())
l.a=c
o=new A.fp(l,m.a,m.e,a,b)
for(j=k.length,r=0;r<k.length;k.length===j||(0,A.o)(k),++r){n=k[r]
o.$1(n.a)
l.a=Math.max(l.a,n.b)}o.$1(d)},
$S:61}
A.fq.prototype={
$2(a,b){var t=u.a6
return B.f.K(t.a(a).a,t.a(b).a)},
$S:62}
A.fp.prototype={
$1(a){var t,s,r=this,q=r.a.a
if(a<=q)return
t=r.e
s=r.b.a
if(r.d){s/=2
s=new A.m(q,t-s,a,t+s)
q=s}else{s/=2
s=new A.m(t-s,q,t+s,a)
q=s}B.a.n(r.c,q)},
$S:37}
A.aA.prototype={
gl(a){return this.b+this.e.length},
sl(a,b){A.au(A.aL("Lanes are append-only"))},
h(a,b){var t,s=this.b
if(b<s)s=this.a.h(0,b)
else{t=this.e
s=b-s
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}return s},
j(a,b,c){u.i.a(c)
return A.au(A.aL("Lanes are append-only"))},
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
B.h.af(p,0,o)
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
bg(a){var t,s,r,q,p=this,o=p.b
if(a<o)return p.a.bg(a)
t=a-o
for(o=p.f,s=p.e;r=o.length,r<=t;){if(!(r<s.length))return A.a(s,r)
r=s[r]
q=new A.bs(A.ef(r))
q.al(r)
B.a.n(o,q)}if(!(t>=0))return A.a(o,t)
return o[t]},
gbA(){return new A.aB(this.cE(),u.d9)},
cE(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m
return function $async$gbA(a,b,c){if(b===1){q.push(c)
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
bh(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=new Float64Array(64),f=a==null,e=f?-1/0:a.a-a0,d=f?-1/0:a.b-a0,c=f?1/0:a.c+a0,b=f?1/0:a.d+a0
for(f=this.gbA(),t=f.$ti,f=new A.aM(f.a(),t.i("aM<1>")),t=t.c,s=0;f.k();){r=f.b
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
B.h.af(i,0,g)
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
s+=4}}return A.ji(g,0,s)}}
A.fF.prototype={
cj(a,b,c,d,a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a?a0:a1,g=a?a1:a0,f=a?a2:a3,e=a?a3:a2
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
k=l.a5(0,new A.b(a2,a3).O(0,l).ci(0,m))
j=a?k.a:k.b
if(j<b||j>=c)return 0
if(m>0&&m<1)return i.a.b
return k.F(0,a4)||k.F(0,a5)?0:i.a.c}}
A.bR.prototype={
gaN(){return this.a},
F(a,b){var t=this
if(b==null)return!1
return b instanceof A.bR&&A.aD(b)===A.aD(t)&&b.a===t.a&&b.b===t.b&&b.c===t.c&&b.d===t.d&&b.e==t.e&&b.f===t.f&&b.r.F(0,t.r)&&b.w===t.w&&b.x===t.x},
gC(a){var t=this
return A.aI(A.aD(t),t.a,t.b,t.c,t.d,t.e,t.f,t.r,t.w,t.x)},
bW(){var t=this,s=t.a,r=!0
if(isFinite(s))if(!(s<0)){s=t.b
if(isFinite(s))if(!(s<=0)){s=t.c
s=!isFinite(s)||s<=0||!t.r.gdh()||t.w<1}else s=r
else s=r}else s=r
else s=r
if(s)throw A.e(A.H("Invalid routing settings",null))},
gbN(){var t=this
return new A.hH(t.a,t.b,t.r,t.w)},
au(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
u.B.a(a)
b.bW()
t=$.dr
s=b.f?B.am:b.cO(a)
if(s.gt(s))r=b.bk(a)
else{q=A.h([],u.t)
for(p=s.gR(),p=p.gp(p);p.k();)q.push(p.gm().a)
p=A.k(a)
o=A.jJ(new A.D(a,p.i("D<2>")))
if(o==null)n=null
else{n=A.jn(o)
B.a.N(u.x.a(q),n.gb2(n))}m=u.N
l=A.l(m,u.k)
for(k=new A.E(a,p.i("E<1,2>")).gp(0),j=u.w,i=n==null,h=u.i;k.k();){g=k.d
f=g.a
e=g.b
if(!s.A(f)){if(i){j.a(q)
g=A.v(e.at,h)
B.a.u(g,q)
g=e.am(j.a(g))}else g=e.am(j.a(n))
l.j(0,f,g)}}d=b.bk(l)
q=A.l(m,u.M)
p=p.i("O<1>")
p=A.v(new A.O(a,p),p.i("f.E"))
B.a.a2(p)
m=p.length
c=0
for(;c<p.length;p.length===m||(0,A.o)(p),++c){f=p[c]
l=s.h(0,f)
if(l==null){l=d.h(0,f)
l.toString}q.j(0,f,l)}r=q}if(!b.x)return r
q=s.gG()
q=A.cE(q,A.k(q).i("f.E"))
q=A.lU(b,a,r,$.dr-t,q)
q.cM()
q.bQ()
if(q.cK())q.bQ()
return q.c},
cO(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=u.B
b0.a(b1)
t=A.l(u.d6,u.S)
for(s=A.k(b1),r=new A.ad(b1,b1.r,b1.e,s.i("ad<2>"));r.k();){q=r.d
p=new A.G(q.a,q.b)
q=t.h(0,p)
t.j(0,p,(q==null?0:q)+1)}r=u.N
o=A.l(r,u.M)
for(q=[!0,!1],n=this.a,m=u.T,l=u.z,k=u.C,j=u.H,s=s.i("O<1>"),i=s.i("f.E"),h=u.b7,g=0;g<2;++g){f=q[g]
e=A.l(h,b0)
d=A.v(new A.O(b1,s),i)
B.a.a2(d)
c=d.length
b=0
for(;b<d.length;d.length===c||(0,A.o)(d),++b){a=d[b]
a0=b1.h(0,a)
a0.toString
a1=!0
if(!o.A(a)){a2=a0.a
a3=a0.b
a4=t.h(0,new A.G(a2,a3))
a4.toString
if(a4<=1)if(a0.ax.length===0)if(!a0.d)if(!a0.e){a1=a0.c
a1=(a1===B.d||a1===B.e?(a3.b+a3.d)/2<(a2.b+a2.d)/2:(a3.a+a3.c)/2<(a2.a+a2.c)/2)||a0.z!=null||a0.Q!=null}}if(a1)continue
a1=f?a0.b:a0.a
e.ad(new A.G(a1,a0.c),new A.h6()).j(0,a,a0)}for(d=new A.ad(e,e.r,e.e,e.$ti.i("ad<2>"));d.k();){c=d.d
if(c.gl(c)<2)continue
a0=c.gR()
a0=a0.gB(a0).c
a5=a0===B.d||a0===B.e
a6=new A.h7(a5)
a0=A.l(r,k)
for(a1=c.gJ(),a1=a1.gp(a1);a1.k();){a2=a1.gm()
a3=a2.a
a2=a2.b
a4=a2.a
a4=a6.$1(a5?new A.b((a4.a+a4.c)/2,a4.d):new A.b(a4.c,(a4.b+a4.d)/2))
a2=a2.b
a0.j(0,a3,new A.G(a4,a6.$1(a5?new A.b((a2.a+a2.c)/2,a2.b):new A.b(a2.a,(a2.b+a2.d)/2))))}a1=A.aG(l)
for(c=c.gR(),c=c.gp(c);c.k();){a2=c.gm()
for(a3=A.h([a2.a,a2.b],m),B.a.u(a3,a2.as),a2=a3.length,b=0;b<a3.length;a3.length===a2||(0,A.o)(a3),++b)a1.n(0,a3[b])}c=a1.$ti
a2=c.i("b1<1,m>")
c=A.v(new A.b1(a1,c.i("m(1)").a(new A.h8(a5)),a2),a2.i("f.E"))
a7=A.ns(n,a0,c)
if(a7!=null)for(c=new A.am(a7,a7.r,a7.e,A.k(a7).i("am<1,2>"));c.k();){a8=c.d
a0=a8.a
a1=J.bA(a8.b,a6,j)
a1=A.v(a1,a1.$ti.i("w.E"))
a9=A.aH(A.jg(a1),!1,j)
a9.$flags=3
o.j(0,a0,new A.ai(a9,!0))}}}return o},
a7(a){var t,s,r,q,p,o=this,n=a.ax
if(n.length!==0){t=B.a.gB(n)
s=B.a.gv(n)
n=a.c
return new A.G(o.a7(new A.a5(a.a,A.hp(t,0,0),n,!1,!1,0,a.r,a.w,0,1,a.z,t,B.u,B.p,B.i)).a,o.a7(new A.a5(A.hp(s,0,0),a.b,n,!1,!1,0,0,1,a.x,a.y,s,a.Q,B.u,B.p,B.i)).b)}if(a.d){n=a.z
if(n==null)n=A.jf(a.a,o.d)
r=a.Q
return new A.G(n,r==null?A.jf(a.a,o.gbC()):r)}q=o.e
if(q==null){n=a.c
q=n===B.d||n===B.e?B.t:B.z}n=o.f
if(n&&!a.e&&a.z==null&&a.Q==null)return A.lT(a,A.dq(a,a.a,!0,!0),A.dq(a,a.b,!1,!0))
r=a.z
if(r==null){r=a.a
r=a.e?A.jf(r,q):A.dq(a,r,!0,n)}p=a.Q
if(p==null){p=a.b
n=a.e?A.jf(p,q):A.dq(a,p,!1,n)}else n=p
return new A.G(r,n)},
gbC(){switch(this.d.a){case 1:var t=B.z
break
case 3:t=B.U
break
case 0:t=B.V
break
case 2:t=B.t
break
default:t=null}return t},
a8(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null
b2.bW()
t=b4.ax
if(t.length!==0){if(B.a.S(t,new A.h9()))throw A.e(A.H("Invalid waypoints",b3))
s=A.h([],u.g)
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
a2=A.h([m,l],k)
B.a.u(a2,j)
a3=b2.a8(new A.a5(b,a1,r,!1,!1,0,q,p,o,n,d,a0,a2,i,B.i))
f=f&&a3.b
for(d=a3.a,b=d.length,a4=0;a4<b;++a4){a5=d[a4]
if(s.length!==0){a0=B.a.gv(s)
a0=!(a0.a===a5.a&&a0.b===a5.b)}else a0=!0
if(a0)B.a.n(s,a5)}}return new A.ai(A.ao(s,u.H),f)}t=b4.f*b2.b
if(b4.d){a6=b2.c+t
a7=b4.a
a8=b2.a7(b4)
c=a8.a
a=a8.b
t=b2.d
switch(t.a){case 1:r=a7.c+a6
q=a7.d+a6
q=A.h([new A.b(r,c.b),new A.b(r,q),new A.b(a.a,q)],u.g)
r=q
break
case 3:r=a7.d+a6
q=a7.a-a6
q=A.h([new A.b(c.a,r),new A.b(q,r),new A.b(q,a.b)],u.g)
r=q
break
case 0:r=a7.a-a6
q=a7.b-a6
q=A.h([new A.b(r,c.b),new A.b(r,q),new A.b(a.a,q)],u.g)
r=q
break
case 2:r=a7.b-a6
q=a7.c+a6
q=A.h([new A.b(c.a,r),new A.b(q,r),new A.b(q,a.b)],u.g)
r=q
break
default:r=b3}q=A.h([c],u.g)
B.a.u(q,r)
q.push(a)
a9=b4.z==null?A.k8(t):A.c3(c,a7,b4.c,!0)
b0=b4.Q==null?A.k8(b2.gbC()):A.c3(a,a7,b4.c,!1)
t=new A.ha()
p=!1
if(t.$2(B.a.gB(r).O(0,c),a9))if(t.$2(B.a.gv(r).O(0,a),b0)){t=A.h([a7],u.T)
B.a.u(t,b4.as)
t=A.a7(q,t)}else t=p
else t=p
if(t)return new A.ai(A.ao(q,u.H),!0)
t=b2.gbN()
r=A.h([a7],u.T)
q=b4.at
q=q instanceof A.aA?q:A.bM(q)
return t.cb(c,a,a9,b0,a6,r,b4.as,q)}b1=b2.a7(b4)
c=b1.a
a=b1.b
r=b4.a
q=b4.c
a9=A.c3(c,r,q,!0)
p=b4.b
b0=A.c3(a,p,q,!1)
q=b2.gbN()
o=A.h([],u.T)
if(!r.gt(0))o.push(r)
if(!p.gt(0))o.push(p)
r=b4.at
r=r instanceof A.aA?r:A.bM(r)
return q.cb(c,a,a9,b0,b2.a+t,o,b4.as,r)}}
A.h6.prototype={
$0(){return A.l(u.N,u.k)},
$S:65}
A.h7.prototype={
$1(a){u.H.a(a)
return this.a?new A.b(a.b,a.a):a},
$S:14}
A.h8.prototype={
$1(a){u.z.a(a)
return this.a?new A.m(a.b,a.a,a.d,a.c):a},
$S:4}
A.h4.prototype={
$1(a){return(this.a?a.c-a.a:a.d-a.b)/4},
$S:2}
A.h5.prototype={
$2(a,b){return this.a?new A.b(b.a,a.b):new A.b(a.a,b.b)},
$S:66}
A.h3.prototype={
$2(a,b){return A.a7(A.h([a,b],u.g),this.a.as)},
$S:18}
A.h9.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:3}
A.ha.prototype={
$2(a,b){var t=a.a,s=b.b,r=a.b,q=b.a
return t*s===r*q&&t*q+r*s>0},
$S:18}
A.cN.prototype={
F(a,b){var t=this
if(b==null)return!1
return b instanceof A.cN&&A.aD(b)===A.aD(t)&&b.a===t.a&&b.b===t.b&&b.c===t.c&&b.d.F(0,t.d)},
gC(a){var t=this
return A.aI(A.aD(t),t.a,t.b,t.c,t.d,B.b,B.b,B.b,B.b,B.b)},
gaN(){return this.a},
a8(c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=this,c8=c7.a
if(!isFinite(c8)||c8<0||c7.b<2||c7.c<1)throw A.e(A.H("Invalid visibility routing limits",null))
t=c7.d.a8(c9)
if(c9.d||c9.e||t.a.length<2)return t
s=t.a
r=u.g
q=A.h([B.a.gB(s)],r)
B.a.u(q,c9.ax)
q.push(B.a.gv(s))
s=c9.a
p=c9.b
o=A.aS([s,p],u.z)
n=c9.as
o.u(0,n)
m=A.v(o,o.$ti.c)
l=c7.c
for(o=u.V,c8=A.aS([c8,c8/2,0],o),c8=A.ed(c8,c8.r,c8.$ti.c),k=u.gx,j=u.S,i=u.y,h=c7.b,g=u.H,f=u.T,e=A.u(n),d=e.i("r(1)"),c=e.i("R<1>"),b=e.i("m(1)"),e=e.i("ap<1,m>"),a=c8.$ti.c;c8.k();){a0=c8.d
if(a0==null)a0=a.a(a0)
a1=A.h([s,p],f)
B.a.u(a1,new A.ap(new A.R(n,d.a(new A.hd(c9)),c),b.a(new A.he(a0)),e))
a2=A.h([],r)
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
a0.u(0,A.h([new A.b(b0,b1),new A.b(b2,b1),new A.b(b0,b3),new A.b(b2,b3)],r))}b4=A.v(a0,a0.$ti.c)
a0=b4.length
if(a0>h||l<=0)break
b5=A.aj(a0,1/0,!1,o)
a7=b4.length
b6=A.aj(a7,-1,!1,j)
b0=b4.length
b7=A.aj(b0,!1,!1,i)
B.a.j(b5,0,0)
b8=B.a.da(b4,a6)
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
if(A.a7(A.h([b2,b4[c2]],r),a1)){B.a.j(b5,c2,c4)
B.a.j(b6,c2,c0)}}if(l<0)break}if(!(b8>=0&&b8<a0))return A.a(b5,b8)
if(!isFinite(b5[b8])||l<0)break
c5=A.h([],r)
c1=b8
while(c1>=0){if(!(c1<b4.length))return A.a(b4,c1)
B.a.n(c5,b4[c1])
if(!(c1<a7))return A.a(b6,c1)
c1=b6[c1]}a0=new A.S(c5,k)
a7=a2.length===0?0:1
b0=new A.a2(a0,a7,null,k.i("a2<w.E>"))
b0.a9(a0,a7,null,k.i("w.E"))
B.a.u(a2,b0);++a4}if(a3&&A.a7(a2,m)){c6=A.aH(a2,!1,g)
c6.$flags=3
return new A.ai(c6,!0)}if(l<=0)break}return t}}
A.hd.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return!a.F(0,t.a)&&!a.F(0,t.b)},
$S:5}
A.he.prototype={
$1(a){return u.z.a(a).ac(this.a)},
$S:4}
A.cQ.prototype={
gdh(){var t=this
return B.a.a1(A.h([t.a,t.b,t.c,t.d],u.n),new A.hW())},
F(a,b){var t=this
if(b==null)return!1
return b instanceof A.cQ&&b.a===t.a&&b.b===t.b&&b.c===t.c&&b.d===t.d},
gC(a){var t=this
return A.aI(t.a,t.b,t.c,t.d,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.hW.prototype={
$1(a){A.a9(a)
return isFinite(a)&&a>=0},
$S:15}
A.hr.prototype={
c8(a){var t,s,r,q=this.a,p=a.a-q,o=a.c+q,n=a.b-q,m=a.d+q
q=A.h([],u.Z)
for(t=this.c,s=0;s<t.length;++s){r=t[s]
if(r.b<=o&&r.d>=p&&r.c<=m&&r.e>=n)q.push(s)}return q},
bc(a,b,c,d,e){var t,s,r,q,p,o,n,m=this
u.i.a(b)
u.eg.a(c)
t=A.cS(b)
if(c==null)c=m.c8(new A.m(t.b,t.c,t.d,t.e))
s=t.f+t.r*m.b.a
for(r=c.length,q=m.c,p=0;p<c.length;c.length===r||(0,A.o)(c),++p){o=c[p]
if(s>=d)return s
if(o===a||o===e)continue
n=q.length
if(o<a){if(!(o>=0&&o<n))return A.a(q,o)
n=m.ao(q[o],t)}else{if(!(o>=0&&o<n))return A.a(q,o)
n=m.ao(t,q[o])}s+=n}return s},
c9(a,b,c){return this.bc(a,b,null,1/0,c)},
aL(a,b){return this.bc(a,b,null,1/0,null)},
dk(a,b,c,d){return this.bc(a,b,c,d,null)},
ao(c1,c2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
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
a5=B.a.gB(t)
if(!(f===a5.a&&a4===a5.b)){a5=B.a.gv(t)
b4=f===a5.a&&a4===a5.b}else b4=!0
a5=B.a.gB(s)
if(!(f===a5.a&&a4===a5.b)){a5=B.a.gv(s)
b5=f===a5.a&&a4===a5.b}else b5=!0
if(!(b4&&b5)){if(m==null){m=A.aG(q)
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
A.bs.prototype={
al(a){var t,s,r,q,p,o,n,m,l,k=this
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
A.hs.prototype={
bn(a,b){var t
u.i.a(b)
this.c.j(0,a,new A.ai(A.ao(b,u.H),!0))
t=this.r.h(0,a)
t.toString
B.a.j(this.w.c,t,A.cS(b))},
cD(a){var t,s,r,q,p,o
u.cq.a(a)
t=this.b.h(0,a.gB(0)).at
t=A.jn(t instanceof A.aA?t:A.bM(t))
s=A.h([],u.t)
for(r=this.c,r=new A.E(r,A.k(r).i("E<1,2>")).gp(0);r.k();){q=r.d
p=q.a
o=q.b
if(!a.E(0,p))s.push(o.a)}B.a.N(u.x.a(s),t.gb2(t))
return t},
cM(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this
for(t=a5.c,s=a5.a,r=a5.b,q=u.N,p=u.w,o=a5.e,n=u.i,m=a5.w,l=a5.r,k=u.H,j=m.c,i=a5.f,h=a5.d,g=u.V,f=0;f<2;++f){e=A.l(q,g)
for(d=i.length,c=0;c<i.length;i.length===d||(0,A.o)(i),++c){b=i[c]
if(!h.E(0,b)){if(t.h(0,b).b){a=n.a(t.h(0,b).a)
a0=l.h(0,b)
a0.toString
a=m.aL(a0,a)
a0=r.h(0,b)
a0.toString
a0=a-a5.bB(a0)
a=a0}else a=1/0
e.j(0,b,a)}}e.dq(0,new A.hC())
d=e.$ti.i("O<1>")
a1=A.v(new A.O(e,d),d.i("f.E"))
B.a.M(a1,new A.hD(e))
for(e=a1.length,a2=!1,c=0;c<a1.length;a1.length===e||(0,A.o)(a1),++c){b=a1[c]
if($.dr>=o)return
d=t.h(0,b)
d.toString
a=r.h(0,b)
a.toString
a3=s.a8(a.am(p.a(a5.cD(A.aS([b],q)))))
if(a3.b)if(d.b){a=n.a(a3.a)
a0=l.h(0,b)
a0.toString
a=m.aL(a0,a)
d=n.a(d.a)
a0=l.h(0,b)
a0.toString
d=a<m.aL(a0,d)-1e-7}else d=!0
else d=!1
if(d){d=n.a(a3.a)
a4=A.aH(d,!1,k)
a4.$flags=3
t.j(0,b,new A.ai(a4,!0))
a=l.h(0,b)
a.toString
a0=new A.bs(A.ef(d))
a0.al(d)
B.a.j(j,a,a0)
a2=!0}}if(!a2)return}},
bB(a){var t,s,r,q,p,o,n,m
if(a.d||a.ax.length!==0)return-1/0
t=this.a
s=t.a7(a)
r=s.a
q=s.b
p=q.O(0,r)
o=p.a
n=p.b
m=Math.abs(o)+Math.abs(n)
if(o===0||n===0)return m
o=a.c
o=A.c3(r,a.a,o,!0).a===0===(A.c3(q,a.b,o,!1).a===0)?2:1
return m+o*t.r.a},
bQ(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this
for(t=b4.f,s=u.i,r=b4.c,q=u.H,p=b4.w,o=b4.r,n=p.c,m=b4.d,l=b4.b,k=0;k<3;++k){for(j=t.length,i=!1,h=0;h<t.length;t.length===j||(0,A.o)(t),++h){g=t[h]
f={}
e=l.h(0,g)
e.toString
d=r.h(0,g)
d.toString
if(m.E(0,g)||!d.b||e.ax.length!==0||d.a.length<4)continue
c=f.a=d.a
s.a(c)
d=o.h(0,g)
d.toString
b=p.aL(d,c)
if(b<=b4.bB(e)+1e-7)continue
a=new A.hG(f,b4)
a0=a.$0()
for(d=e.as,a1=1;a2=f.a,a1<a2.length-2;++a1){for(a2=b4.bP(a2,a1),a3=a2.$ti,a2=new A.aM(a2.a(),a3.i("aM<1>")),a3=a3.c,a4=a1+2,a5=a1-1,a6=a1+3,a7=null;a2.k();){a8=a2.b
if(a8==null)a8=a3.a(a8)
a9=A.kb(a8)
if(a9==null)continue
b0=o.h(0,g)
b0.toString
b1=p.dk(b0,a9,a0,b)
b0=!1
if(b1<b-0.000001){b2=s.a(f.a)
s.a(a8)
if(A.a7(a8,A.hu(e))&&A.a7(a8,d)){b0=J.N(a8)
a8=b4.aD(B.a.Z(b2,a1,a4),b0.Z(a8,a1,a4),A.hu(e))&&b4.aD(b2,b0.Z(a8,a5,a6),d)}else a8=b0}else a8=b0
if(a8){a7=a9
b=b1}}if(a7==null)continue
f.a=a7
a0=a.$0()
a1=0}if(a2===c)continue
s.a(a2)
b3=A.aH(a2,!1,q)
b3.$flags=3
r.j(0,g,new A.ai(b3,!0))
e=o.h(0,g)
e.toString
d=new A.bs(A.ef(a2))
d.al(a2)
B.a.j(n,e,d)
i=!0}if(!i)return}},
bP(a,b){return new A.aB(this.cU(u.i.a(a),b),u.cA)},
cU(a,b){var t=this
return function(){var s=a,r=b
var q=0,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,a0,a1,a2,a3,a4,a5,a6,a7
return function $async$bP(a8,a9,b0){if(a9===1){o.push(b0)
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
break}e=new A.hE(j)
d=e.$1(n)
a7=A.aG(u.V)
if(r>=2){if(!(i<s.length)){A.a(s,i)
q=1
break}a7.n(0,e.$1(s[i]))}m=s.length
if(r+3<m){if(!(g<m)){A.a(s,g)
q=1
break}a7.n(0,e.$1(s[g]))}for(m=t.a.b,k=u.n,c=0;c<6;++c){i=B.L[c]*m
a7.u(0,A.h([d-i,d+i],k))}a7=A.ed(a7,a7.r,a7.$ti.c),m=A.u(s),k=m.c,m=m.i("a2<1>"),i=u.H,a0=a7.$ti.c,a1=r===1
case 3:if(!a7.k()){q=4
break}a2=a7.d
if(a2==null)a2=a0.a(a2)
a3=new A.hF(j,a2)
a4=a3.$1(n)
a5=a3.$1(l)
a6=!0
if(a2!==d)if(!(a1&&!A.hz(h,n,a4,!0)))a2=r===s.length-3&&!A.hz(f,l,a5,!1)
else a2=a6
else a2=a6
if(a2){q=3
break}a2=new A.a2(s,0,r,m)
a2.a9(s,0,r,k)
a2=A.v(a2,i)
a2.push(a4)
a2.push(a5)
a6=new A.a2(s,g,null,m)
a6.a9(s,g,null,k)
B.a.u(a2,a6)
q=5
return a8.b=a2,1
case 5:q=3
break
case 4:case 1:return 0
case 2:return a8.c=o.at(-1),3}}}},
aD(a,b,c){var t,s,r,q,p,o,n=u.i
n.a(a)
n.a(b)
u.fA.a(c)
t=Math.min(this.a.a/2,8)
s=A.ke(b,t)
for(n=c.length,r=u.T,q=0;q<c.length;c.length===n||(0,A.o)(c),++q){p=c[q]
if(!p.ar(s))continue
o=A.h([new A.m(p.a-t,p.b-t,p.c+t,p.d+t)],r)
if(!A.a7(b,o)&&A.a7(a,o))return!1}return!0},
cK(){var t,s,r,q,p,o,n,m,l,k,j,i
if(!this.a.f)return!1
for(t=!1,s=0;s<2;++s){r=B.N[s]
for(q=this.cG(r),p=J.B(q.a),q=new A.a6(p,q.b,q.$ti.i("a6<1>"));q.k();){o=p.gm()
for(n=J.Y(o),m=0;m<2;++m){for(l=!1,k=0;k<n.gl(o);k=j)for(j=k+1,i=j;i<n.gl(o);++i)if(this.cv(n.h(o,k),n.h(o,i),r)){t=!0
l=!0}if(!l)break}}}return t},
cG(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=A.l(u.cu,u.a)
for(t=h.f,s=t.length,r=h.a,q=h.d,p=h.b,o=0;o<t.length;t.length===s||(0,A.o)(t),++o){n=t[o]
m=p.h(0,n)
m.toString
l=a?m.w:m.y
k=!0
if(!q.E(0,n))if(!m.d)if(!m.e)if(m.ax.length===0)k=(a?m.z:m.Q)!=null||l<2
if(k)continue
j=r.a7(m)
k=m.c
i=a?A.c3(j.a,m.a,k,!0):A.c3(j.b,m.b,k,!1)
J.bz(g.ad(new A.ch(a?m.a:m.b,i,l),new A.hA()),n)}t=g.$ti.i("D<2>")
return new A.R(new A.D(g,t),t.i("r(f.E)").a(new A.hB(h,a)),t.i("R<f.E>"))},
cv(a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a4.r,a6=a5.h(0,a7)
a6.toString
a5=a5.h(0,a8)
a5.toString
t=a4.w
s=t.c
r=s.length
if(!(a6>=0&&a6<r))return A.a(s,a6)
q=s[a6]
if(!(a5>=0&&a5<r))return A.a(s,a5)
if(!(t.ao(q,s[a5])>0))return!1
p=new A.hy(a4,a9)
o=p.$2(a7,a8)
n=p.$2(a8,a7)
t=a4.c
m=t.h(0,a7).a
l=t.h(0,a8).a
k=new A.hw(a4,a6,a5)
j=new A.hx(a4,a5,a6)
i=new A.hv(a4,a6,a5)
a5=k.$1(m)
a6=j.$1(l)
if(typeof a5!=="number")return a5.a5()
if(typeof a6!=="number")return A.az(a6)
t=i.$2(m,l)
if(typeof t!=="number")return A.az(t)
h=a5+a6+t-0.000001
t=A.h([],u.g)
for(a5=[m,l],a6=a4.a.b,s=-a6,g=0;g<2;++g){f=a5[g]
r=f.length
if(r>2)for(q=[0,s,a6],r-=2,e=0;e<3;++e){d=q[e]
c=a9?f[1]:f[r]
t.push(new A.b(c.a+d,c.b+d))}}a5=A.h([],u.gR)
for(a6=t.length,g=0;s=t.length,g<s;t.length===a6||(0,A.o)(t),++g){b=a4.bL(l,n,a9,t[g])
if(b!=null)a5.push(new A.G(b,j.$1(b)))}for(a=null,g=0;g<t.length;t.length===s||(0,A.o)(t),++g){a0=a4.bL(m,o,a9,t[g])
if(a0==null)continue
a1=k.$1(a0)
for(a6=a5.length,e=0;e<a5.length;a5.length===a6||(0,A.o)(a5),++e){r=a5[e]
a2=r.a
r=a1+r.b
if(r>=h)continue
q=i.$2(a0,a2)
if(typeof q!=="number")return A.az(q)
a3=r+q
if(a3<h){a=new A.G(a0,a2)
h=a3}}}if(a==null)return!1
a5=a4.b
a5.j(0,a7,o)
a5.j(0,a8,n)
a4.bn(a7,a.a)
a4.bn(a8,a.b)
return!0},
bL(a,b,c,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=u.i
d.a(a)
if(a.length<3)return e
if(c)t=a
else{s=A.u(a).i("S<1>")
t=A.v(new A.S(a,s),s.i("w.E"))}r=this.a.a7(b)
q=r.a
p=r.b
s=c?p:q
if(!s.F(0,B.a.gv(t)))return e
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
s=!g.F(0,j)}else s=!1
if(s)return e
if(A.hz(o,o.a5(0,m.O(0,n)),h,c)){s=t.length
if(s===4){if(3>=s)return A.a(t,3)
s=!A.hz(t[3],t[2],g,!c)}else s=!1}else s=!0
if(s)return e
s=u.g
n=A.h([o,h,g],s)
B.a.u(n,A.bf(t,3,e,A.u(t).c))
f=A.kb(n)
if(f==null)return e
if(!c){n=A.u(f).i("S<1>")
f=A.v(new A.S(f,n),n.i("w.E"))}d.a(f)
d=!1
if(A.a7(f,A.hu(b))&&A.a7(f,b.as))if(this.aD(a,f,b.as)){d=t.length
if(1>=d)return A.a(t,1)
n=t[1]
if(2>=d)return A.a(t,2)
s=this.aD(A.h([n,t[2]],s),A.h([h,g],s),A.hu(b))
d=s}return d?f:e}}
A.hC.prototype={
$2(a,b){A.x(a)
return A.a9(b)<=1e-7},
$S:68}
A.hD.prototype={
$2(a,b){var t,s,r
A.x(a)
A.x(b)
t=this.a
s=t.h(0,b)
s.toString
t=t.h(0,a)
t.toString
r=B.f.K(s,t)
return r===0?B.j.K(a,b):r},
$S:8}
A.hG.prototype={
$0(){var t=this.b
return t.w.c8(A.ke(this.a.a,B.a.gv(B.L)*t.a.b))},
$S:69}
A.hE.prototype={
$1(a){return this.a?a.b:a.a},
$S:1}
A.hF.prototype={
$1(a){var t=this.b
return this.a?new A.b(a.a,t):new A.b(t,a.b)},
$S:14}
A.ht.prototype={
$2(a,b){return J.el(a.a)===J.el(b.a)&&J.el(a.b)===J.el(b.b)},
$S:18}
A.hA.prototype={
$0(){return A.h([],u.s)},
$S:11}
A.hB.prototype={
$1(a){var t,s,r,q,p,o
u.a.a(a)
t=A.aG(u.S)
for(s=J.N(a),r=s.gp(a),q=this.b,p=this.a.b;r.k();){o=r.gm()
t.n(0,q?p.h(0,o).r:p.h(0,o).x)}return t.a===s.gl(a)},
$S:70}
A.hy.prototype={
$2(a,b){var t=this.b,s=this.a.b,r=t?s.h(0,b).r:s.h(0,b).x
return t?s.h(0,a).bv(r,null):s.h(0,a).bv(null,r)},
$S:71}
A.hw.prototype={
$1(a){return this.a.w.c9(this.b,u.i.a(a),this.c)},
$S:17}
A.hx.prototype={
$1(a){return this.a.w.c9(this.b,u.i.a(a),this.c)},
$S:17}
A.hv.prototype={
$2(a,b){var t=u.i
t.a(a)
t.a(b)
t=this.a.w
return this.b<this.c?t.ao(A.cS(a),A.cS(b)):t.ao(A.cS(b),A.cS(a))},
$S:72}
A.hH.prototype={
cb(b2,b3,b4,b5,b6,b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=u.q
b1.a(b7)
b1.a(b8)
b1=b0.a
t=A.cP(b2,b3).ac(b0.gbO()*4+b1*2+2)
s=A.v(b7,u.z)
for(r=b8.length,q=0;q<b8.length;b8.length===r||(0,A.o)(b8),++q){p=b8[q]
if(!p.ar(t))o=!(isFinite(p.a)&&isFinite(p.b)&&isFinite(p.c)&&isFinite(p.d))
else o=!0
if(o)s.push(p)}n=new A.hV(b7,b8)
for(b1=A.aS([b1,b1/2,b1/4,Math.min(2,b1),0],u.V),b1=A.ed(b1,b1.r,b1.$ti.c),r=u.g,o=b0.d,m=A.u(s),l=m.i("m(1)"),m=m.i("a0<1,m>"),k=m.i("w.E"),j=b3.a,i=b2.a,h=j-i,g=b3.b,f=b2.b,e=g-f,e=h*h+e*e,h=b4.a,d=b4.b,c=b5.a,b=b5.b,a=b1.$ti.c;b1.k();){a0=b1.d
if(a0==null)a0=a.a(a0)
a1=Math.min(Math.sqrt(e)/3,Math.min(b6,Math.max(1,a0+1)))
a2=new A.b(i+h*a1,f+d*a1)
a3=new A.b(j+c*a1,g+b*a1)
if(!A.a7(A.h([b2,a2],r),s)||!A.a7(A.h([a3,b3],r),s))continue
a4=A.v(new A.a0(s,l.a(new A.hT(a0)),m),k)
a0=new A.hR(b0,a2,a3,a4,n,a0,b4,b5)
a5=new A.bZ(o)
a6=a0.$3(b9,a5,!0)
if(a6==null&&!b9.gt(b9)&&a5.b){a6=a0.$3(b9,new A.bZ(o),!1)
if(a6==null)a6=a0.$3(A.bM(B.p),new A.bZ(o),!0)}if(a6==null)continue
a0=A.h([b2],r)
B.a.u(a0,a6)
a0.push(b3)
a7=A.jg(a0)
a8=B.a.a1(a7,new A.hU(t))
if(A.a7(a7,s))a0=a8||A.a7(a7,b8)
else a0=!1
if(a0){b1=a7.length<2?A.h([b2,b3],r):a7
a9=A.aH(b1,!1,u.H)
a9.$flags=3
return new A.ai(a9,!0)}}return new A.ai(A.ao(A.h([b2,b3],r),u.H),!1)},
gbO(){return Math.max(32,Math.max(this.a*2,this.b*3))},
gbJ(){var t=this,s=t.e
return s===$?t.e=new A.fF(t.c,t.b):s},
cP(c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=null
u.q.a(c2)
u.cm.a(c3)
for(t=c2.length,s=0;s<c2.length;c2.length===t||(0,A.o)(c2),++s){r=new A.hQ(c2[s])
if(r.$1(c0)||r.$1(c1))return b9}q=new A.hN(A.m3(new A.hM(b8,c4,c0,c1)),c0,c1)
t=A.h([],u.t)
r=c0.a
p=c1.a
if(r===p||c0.b===c1.b)t.push(A.h([c0,c1],u.g))
o=c0.b
n=u.g
t.push(A.h([c0,new A.b(p,o),c1],n))
m=c1.b
t.push(A.h([c0,new A.b(r,m),c1],n))
for(l=t.length,k=b8.c.a,j=b9,i=1/0,s=0;s<t.length;t.length===l||(0,A.o)(t),++s){h=A.jg(t[s])
if(h.length<2||!A.a7(h,c2))continue
g=new A.hO()
if(1>=h.length)return A.a(h,1)
f=h[1]
e=h[0]
e=g.$2(new A.b(f.a-e.a,f.b-e.b),c8)
if(typeof e!=="number")return e.az()
if(!(e<0)){f=B.a.gv(h)
e=h.length
d=e-2
if(!(d>=0))return A.a(h,d)
d=h[d]
d=g.$2(new A.b(f.a-d.a,f.b-d.b),c6)
if(typeof d!=="number")return d.az()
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
if(typeof e!=="number")return A.az(e)
c+=e}if(c===0)return h
a1=b+c+(f-2)*k
if(a1<i){i=a1
j=h}}g=new A.hP()
for(a2=Math.abs(r-p)+Math.abs(o-m)+2*k,t=b8.b,a3=p-r,a4=m-o,a5=i,a6=0;a6<=24;a6=a7)for(l=(a6&1)===1,a7=a6+1,k=(a7>>>1)*t,f=a6>0,s=0;s<2;++s){a8=B.N[s]
a9=a8?a4:a3
b0=k*(l?1:-1)
if(Math.abs(b0)>=Math.abs(a9)/2&&f)continue
e=a8?o:r
b1=e+a9/2+b0
h=A.jg(a8?A.h([c0,new A.b(r,b1),new A.b(p,b1),c1],n):A.h([c0,new A.b(b1,o),new A.b(b1,m),c1],n))
e=h.length
d=!0
if(e===4){if(1>=e)return A.a(h,1)
e=h[1]
e=g.$2(new A.b(e.a-r,e.b-o),c8)
if(typeof e!=="number")return e.az()
if(!(e<0)){if(2>=h.length)return A.a(h,2)
e=h[2]
e=g.$2(new A.b(p-e.a,m-e.b),c6)
if(typeof e!=="number")return e.az()
e=e<0||!A.a7(h,c2)}else e=d}else e=d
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
if(typeof d!=="number")return A.az(d)
c+=d;++a}a1=a2+c
if(c===0&&a1<=i)return h
if(a1<a5){a5=a1
j=h}}b2=b8.gbO()
b3=A.cP(c0,c1)
for(r=[b3.ac(b2),b3.ac(b2*4),null],p=b8.d,o=A.u(c2),n=o.i("r(1)"),o=o.i("R<1>"),m=o.i("f.E"),s=0;s<3;++s){b4=r[s]
if(c5.a<=0){c5.b=!0
return b9}l=b4==null
if(l)b5=c3.$0()
else b5=A.v(new A.R(c2,n.a(b4.gaM()),o),m)
b6=c4.bh(b4,t)
b7=b8.cQ(c0,c1,b5,b6,c5,c6,j,l?c5.a:Math.max(1,B.c.U(p,4)),c7,b4,c8,a5)
if(b7!=null)return b7}return b9},
cQ(d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=null
u.q.a(d8)
u.f_.a(e2)
t=d6.a
s=d7.a
r=d4.bp(t,s,d8,e4?d9:d5,e5,!0)
q=d6.b
p=d7.b
o=d4.bp(q,p,d8,e4?d9:d5,e5,!1)
n=r.length
m=o.length
l=A.hJ(o,q)*n+A.hJ(r,t)
k=A.hJ(o,p)*n+A.hJ(r,s)
j=new A.hL(d4,s,p)
i=A.kl(d9,d4.gbJ())
s=u.h6
h=A.aj(n,d5,!1,s)
g=new A.hK(n,o,r,A.aj(m,d5,!1,s),d8,h,i,d6,d7)
s=n*m
p=s<=1048576
s=p?A.aj(B.c.U(s,64)+1,d5,!1,u.ca):d5
p=p?d5:A.lC(u.S,u.fZ)
f=new A.io(s,p)
e=l*3
d=j.$3(t,q,0)
t=new Float64Array(128)
q=new Float64Array(128)
c=new A.il(t,q,new Float64Array(128))
c.bX(0,d,d,e)
f.bi(e,0,e)
t=s!=null
q=d4.c.a
b=0
for(;;){a=c.d>0
if(a){a0=b+1
a1=b<e3&&e0.a>0
b=a0}else a1=!1
if(!a1)break
A:{--e0.a
a2=c.dn(0)
if(!f.d1(a2))break A
a3=B.c.U(a2,3)
a4=B.c.T(a2,3)
if(a3===k){a5=A.h([d7],u.g)
for(a6=a2;a6!==e;){q=B.c.U(a6,192)
if(t){if(!(q>=0&&q<s.length))return A.a(s,q)
q=s[q]}else q=p.h(0,q)
a6=B.f.cd(q.b[B.c.T(a6,192)])
a7=B.c.U(a6,3)
q=r[B.c.T(a7,n)]
a=B.c.ak(a7,n)
if(!(a>=0&&a<m))return A.a(o,a)
B.a.n(a5,new A.b(q,o[a]))}t=u.gx
t=A.v(new A.S(a5,t),t.i("w.E"))
return t}a8=B.c.ak(a3,n)
a9=B.c.T(a3,n)
b0=f.c3(a2)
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
c4=o[a8]}else{c5=B.c.ak(c2,n)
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
d0=f.di(c1,c0)
if(isNaN(d0)){d0=g.$2(c1,c0)
c5=f.bH(B.c.U(c1,64)).d
c6=B.c.T(c1,64)
d1=c0?0:1
d1=c6*2+d1
c5.$flags&2&&A.I(c5)
if(!(d1>=0&&d1<128))return A.a(c5,d1)
c5[d1]=d0}if(d0===1/0)continue B
c5=a&&a4!==c7?q:0
d2=b0+d0+c5
if(d2<f.c3(c8)){d3=j.$3(c3,c4,c7)
c5=d2+d3
if(c5>=e7)continue B
f.bi(c8,d2,a2)
c.bX(0,c5,d3,c8)}}}}$.dr=$.dr+(b+n+m)
if(a)e0.b=!0
return e2},
bp(a,a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={}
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
l=new A.hI(b,s,r,m)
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
g+=2}e=A.ji(m,0,b.a)
B.h.a2(e)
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
d=c}}return A.ji(m,0,d)}}
A.hV.prototype={
$1(a){var t,s,r,q,p=A.h([],u.T)
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.o)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}for(t=this.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.o)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}return p},
$S:73}
A.hT.prototype={
$1(a){return u.z.a(a).ac(this.a)},
$S:4}
A.hR.prototype={
$3(a,b,c){var t=this,s=t.w
return t.a.cP(t.b,t.c,t.d,new A.hS(t.e,t.f),a,b,new A.b(-s.a,-s.b),c,t.r)},
$S:74}
A.hS.prototype={
$0(){return this.a.$1(this.b)},
$S:75}
A.hU.prototype={
$1(a){var t,s,r
u.H.a(a)
t=a.a
s=this.a
r=!1
if(t>=s.a)if(t<=s.c){t=a.b
t=t>=s.b&&t<=s.d}else t=r
else t=r
return t},
$S:3}
A.hQ.prototype={
$1(a){var t=a.a,s=this.a,r=!1
if(t>s.a)if(t<s.c){t=a.b
t=t>s.b&&t<s.d}else t=r
else t=r
return t},
$S:3}
A.hM.prototype={
$0(){var t=this,s=t.a
return A.kl(t.b.bh(A.cP(t.c,t.d).ac(1),s.b),s.gbJ())},
$S:115}
A.hN.prototype={
$2(a,b){var t=a.b,s=b.b,r=this.a,q=this.b,p=this.c,o=a.a
if(t===s){s=b.a
p=r.bK().b5(!0,Math.min(o,s),Math.max(o,s),t,q,p)
t=p}else t=r.bK().b5(!1,Math.min(t,s),Math.max(t,s),o,q,p)
return t},
$S:19}
A.hO.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:19}
A.hP.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:19}
A.hL.prototype={
$3(a,b,c){var t=Math.abs(a-this.b),s=Math.abs(b-this.c),r=t>0,q=!0
if(!(r&&s>0))if(!(r&&c===2)){r=s>0&&c===1
q=r}r=q?this.a.c.a:0
return t+s+r},
$S:78}
A.hK.prototype={
$2(a,b){var t,s,r,q,p,o,n=this,m=n.a,l=B.c.T(a,m),k=B.c.ak(a,m)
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
if(r==null){r=A.kc(n.e,t,!0)
B.a.j(m,k,r)
p=r}else p=r}else{m=n.f
if(!(l<m.length))return A.a(m,l)
r=m[l]
if(r==null){r=A.kc(n.e,t,!1)
B.a.j(m,l,r)
p=r}else p=r}for(m=p.length,o=0;o<m;o+=2){if(q>p[o]){r=o+1
if(!(r<m))return A.a(p,r)
r=s<p[r]}else r=!1
if(r)return 1/0}return q-s+n.r.b5(b,s,q,t,n.w,n.x)},
$S:79}
A.hI.prototype={
$1(a){var t,s,r=this
if(a>=r.b&&a<=r.c){t=r.d
s=r.a.a++
t.$flags&2&&A.I(t)
if(!(s<t.length))return A.a(t,s)
t[s]=a}},
$S:37}
A.io.prototype={
aV(a){var t=this.a
if(t!=null){if(!(a>=0&&a<t.length))return A.a(t,a)
t=t[a]}else t=this.b.h(0,a)
return t},
bH(a){var t,s=this.a
if(s!=null){if(!(a>=0&&a<s.length))return A.a(s,a)
t=s[a]
if(t==null){t=A.kr()
B.a.j(s,a,t)
s=t}else s=t}else s=this.b.ad(a,A.nv())
return s},
c3(a){var t=this.aV(B.c.U(a,192))
if(t==null)return 1/0
return t.a[B.c.T(a,192)]},
d1(a){var t,s=this.aV(B.c.U(a,192))
s.toString
t=B.c.T(a,192)
s=s.c
if(s[t]!==0)return!1
s.$flags&2&&A.I(s)
s[t]=1
return!0},
bi(a,b,c){var t=this.bH(B.c.U(a,192)),s=B.c.T(a,192),r=t.a
r.$flags&2&&A.I(r)
r[s]=b
r=t.b
r.$flags&2&&A.I(r)
r[s]=c},
di(a,b){var t,s,r,q=this.aV(B.c.U(a,64))
if(q==null)return 0/0
t=q.d
s=B.c.T(a,64)
r=b?0:1
r=s*2+r
if(!(r>=0&&r<128))return A.a(t,r)
return t[r]}}
A.c_.prototype={}
A.il.prototype={
bX(a,b,c,d){var t,s,r,q=this,p=q.d,o=q.a
if(p===o.length){t=p*2
p=new Float64Array(t)
B.h.af(p,0,o)
q.a=p
p=new Float64Array(t)
B.h.af(p,0,q.b)
q.b=p
p=new Float64Array(t)
B.h.af(p,0,q.c)
q.c=p}s=q.d++
for(;s>0;s=r){r=B.c.b1(s-1,1)
if(!q.aY(b,c,d,r))break
q.bE(r,s)}p=q.a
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
aY(a,b,c,d){var t,s,r=this.a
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
bE(a,b){var t,s=this.a,r=s.length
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
dn(a){var t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=j.length
if(0>=i)return A.a(j,0)
t=B.f.cd(j[0])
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
r=k.aY(j,i,r[l],m)
j=r}else j=!1
if(j)m=l
if(k.aY(q,p,o,m))break
k.bE(m,n)}j=k.a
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
A.bZ.prototype={}
A.d0.prototype={
cn(a,b){var t,s,r,q=this,p=u.Z,o=A.h([],p),n=A.h([],p),m=A.h([],p)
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
else B.a.n(m,t)}}p=new A.ia(a)
s=u.gN
r=s.a(p.$2(o,1))
q.b!==$&&A.jK()
q.b=r
r=s.a(p.$2(n,0))
q.c!==$&&A.jK()
q.c=r
p=s.a(p.$2(m,-1))
q.d!==$&&A.jK()
q.d=p},
b5(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k=this,j=new A.i9(k,a,b,c,d,e,f)
if(a){t=k.b
t===$&&A.ej()
s=t}else{t=k.c
t===$&&A.ej()
s=t}r=a?1:0
t=k.a.b
q=d+t
p=A.km(s,r,d-t)
t=s.length
o=0
for(;;){if(p<t){n=p+r
if(!(n<t))return A.a(s,n)
n=s[n]<=q}else n=!1
if(!n)break
n=j.$2(s,p)
if(typeof n!=="number")return A.az(n)
o+=n
p+=4}if(a){t=k.c
t===$&&A.ej()
m=t}else{t=k.b
t===$&&A.ej()
m=t}l=a?0:1
p=A.km(m,l,b)
t=m.length
for(;;){if(p<t){n=p+l
if(!(n<t))return A.a(m,n)
n=m[n]<c}else n=!1
if(!n)break
n=j.$2(m,p)
if(typeof n!=="number")return A.az(n)
o+=n
p+=4}p=0
for(;;){t=k.d
t===$&&A.ej()
if(!(p<t.length))break
t=j.$2(t,p)
if(typeof t!=="number")return A.az(t)
o+=t
p+=4}return o}}
A.ia.prototype={
$2(a,b){var t,s,r,q
u.L.a(a)
if(b>=0)B.a.M(a,new A.ib(this.a,b))
t=a.length
s=new Float64Array(t*4)
for(t=this.a,r=0;r<a.length;++r){q=r*4
B.h.X(s,q,q+4,t,a[r])}return s},
$S:80}
A.ib.prototype={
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
p=B.f.K(r,t[s])
return p===0?a-b:p},
$S:28}
A.i9.prototype={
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
return p.a.a.cj(p.b,p.c,p.d,p.e,t,s,r,a[q],p.f,p.r)},
$S:81}
A.cV.prototype={
F(a,b){if(b==null)return!1
return b instanceof A.cV&&A.aD(b)===A.aD(this)&&b.a===this.a},
gC(a){return A.aI(A.aD(this),this.a,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
a7(a){var t,s
if(a.d)return B.S.a7(a)
t=a.z
if(t==null)t=A.dq(a,a.a,!0,this.a)
s=a.Q
return new A.G(t,s==null?A.dq(a,a.b,!1,this.a):s)},
a8(a){var t,s
if(a.d)return B.S.a8(a)
t=this.a7(a)
s=A.h([t.a],u.g)
B.a.u(s,a.ax)
s.push(t.b)
return new A.ai(A.ao(s,u.H),!1)}}
A.j_.prototype={
$1(a){var t,s,r,q
A.it(a)
t=null
try{s=u.f.a(B.E.d5(A.x(a.data),null))
t=A.n9(s)}catch(q){r=A.jL(q)
t=A.an(["error",J.aX(r)],u.N,u.X)}A.it(v.G.self).postMessage(B.E.d7(t,null))},
$S:82}
A.d_.prototype={}
A.iv.prototype={
$1(a){return A.an(["leafColumns",a.gdR()],u.N,u.X)},
$S:83}
A.iw.prototype={
$1(a){return new A.bg(A.Q(u.G.a(a).h(0,"leafColumns")))},
$S:84}
A.ix.prototype={
$1(a){return A.an(["sweeps",a.gdM(),"refinementBudget",a.gdL(),"maxDummyNodes",a.gdV(),"ranking",A.jX(a.ge1()),"fixedRanks",a.gdN()],u.N,u.X)},
$S:85}
A.iH.prototype={
$1(a){var t,s
u.G.a(a)
t=A.Q(a.h(0,"sweeps"))
s=A.Q(a.h(0,"refinementBudget"))
return new A.aR(t,A.Q(a.h(0,"maxDummyNodes")),s,A.bI(B.ai,A.x(a.h(0,"ranking")),u.e4),u.f.a(a.h(0,"fixedRanks")).V(0,u.N,u.S))},
$S:86}
A.iI.prototype={
$1(a){return A.l(u.N,u.X)},
$S:87}
A.iJ.prototype={
$1(a){u.G.a(a)
return B.Y},
$S:88}
A.iK.prototype={
$1(a){return A.an(["startAngle",a.gdE()],u.N,u.X)},
$S:89}
A.iL.prototype={
$1(a){return new A.ba(A.a3(u.G.a(a).h(0,"startAngle")))},
$S:90}
A.iM.prototype={
$1(a){return A.an(["iterations",a.gdQ(),"idealLength",a.gdO(),"theta",a.ge2()],u.N,u.X)},
$S:91}
A.iN.prototype={
$1(a){u.G.a(a)
return new A.b3(A.Q(a.h(0,"iterations")),A.a3(a.h(0,"idealLength")),A.a3(a.h(0,"theta")))},
$S:92}
A.iO.prototype={
$1(a){var t,s,r,q,p,o=A.h([],u.bj)
for(t=a.gdU(),s=t.length,r=u.s,q=0;q<s;++q){p=t[q]
o.push(A.h([p.a,p.b],r))}return A.an(["marriages",o,"spouseSpacing",a.gdD()],u.N,u.X)},
$S:93}
A.iy.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k
u.G.a(a)
t=A.h([],u.eZ)
for(s=u.j,s=J.aW(s.a(a.h(0,"marriages")),s),r=s.$ti,s=new A.J(s,s.gl(0),r.i("J<t.E>")),r=r.i("t.E");s.k();){q=s.d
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
if(!o)throw A.e(A.aK("Pattern matching error"))
t.push(new A.G(k,n))}return new A.b5(t,A.a3(a.h(0,"spouseSpacing")))},
$S:94}
A.iz.prototype={
$1(a){return A.an(["inner",A.ei(a.gdP()),"outer",A.ei(a.gdY()),"padding",a.gdZ()],u.N,u.X)},
$S:95}
A.iA.prototype={
$1(a){var t,s,r
u.G.a(a)
t=u.f
s=u.N
r=u.X
return new A.b6(A.dl(t.a(a.h(0,"inner")).V(0,s,r)),A.dl(t.a(a.h(0,"outer")).V(0,s,r)),A.a3(a.h(0,"padding")))},
$S:96}
A.iB.prototype={
$1(a){return A.an(["base",A.ei(a.gbZ()),"mainAxis",a.gdS(),"crossAxis",a.gdK()],u.N,u.X)},
$S:97}
A.iC.prototype={
$1(a){u.G.a(a)
return new A.bb(A.dl(u.f.a(a.h(0,"base")).V(0,u.N,u.X)),A.c0(a.h(0,"mainAxis")),A.c0(a.h(0,"crossAxis")))},
$S:98}
A.iD.prototype={
$1(a){return A.an(["base",A.ei(a.gbZ()),"pinned",A.dp(a.gb3().ge_(),A.kT(),u.H),"alignments",A.kC(a.gb3().gdH()),"ordering",A.kC(a.gb3().gdX()),"gap",a.gb3().gdA()],u.N,u.X)},
$S:99}
A.iE.prototype={
$1(a){var t,s,r,q,p,o,n,m
u.G.a(a)
t=u.N
s=A.dl(u.f.a(a.h(0,"base")).V(0,t,u.X))
r=u.H
q=A.dm(a.h(0,"pinned"),A.kQ(),r)
p=A.kD(a.h(0,"alignments"))
o=A.kD(a.h(0,"ordering"))
n=A.a3(a.h(0,"gap"))
m=u.v
return new A.b0(s,new A.fV(A.bm(q,t,r),A.ao(p,m),A.ao(o,m),n))},
$S:100}
A.iF.prototype={
$1(a){return A.an(["base",A.ei(a.gbZ()),"clearance",a.gdJ(),"portSpacing",a.ge0(),"margin",a.gdT()],u.N,u.X)},
$S:101}
A.iG.prototype={
$1(a){u.G.a(a)
return new A.bc(A.dl(u.f.a(a.h(0,"base")).V(0,u.N,u.X)),A.a3(a.h(0,"clearance")),A.a3(a.h(0,"portSpacing")),A.a3(a.h(0,"margin")))},
$S:102}
A.fW.prototype={
$1(a){var t=A.eh(a)
return new A.aq(t.a,t.b)},
$S:103}
A.i_.prototype={
$1(a){return a==null?null:A.eh(a)},
$S:104}
A.hY.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
u.f.a(a)
t=A.dn(a.h(0,"source"))
s=A.dn(a.h(0,"target"))
r=A.bI(B.w,A.x(a.h(0,"orientation")),u.Q)
q=A.c0(a.h(0,"selfLoop"))
p=A.c0(a.h(0,"feedback"))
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
h=A.h([],u.t)
for(f=J.B(u.j.a(a.h(0,"occupiedRoutes")));f.k();)h.push(A.jE(f.gm()))
return new A.a5(t,s,r,q,p,o,n,m,l,k,i,j,g,h,A.jE(a.h(0,"waypoints")))},
$S:105}
A.hZ.prototype={
$1(a){u.M.a(a)
return A.an(["points",A.iT(a.a),"avoidedObstacles",a.b],u.N,u.K)},
$S:106};(function aliases(){var t=J.bo.prototype
t.ck=t.q
t=A.t.prototype
t.bl=t.X
t=A.bG.prototype
t.bk=t.au})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._static_1,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers.installStaticTearOff
t(J,"mF","lI",31)
t(A,"n0","lQ",31)
s(A.aU.prototype,"gd2","E",50)
r(A,"n3","mw",30)
r(A,"kO","m2",108)
q(A.m.prototype,"gaM","ar",5)
q(A.dR.prototype,"gdj","c7",10)
s(A.aA.prototype,"gb2","n",64)
p(A,"nv","me",109)
o(A,"kX",2,null,["$1$2","$2"],["kZ",function(a,b){return A.kZ(a,b,u.o)}],22,0)
o(A,"kW",2,null,["$1$2","$2"],["kY",function(a,b){return A.kY(a,b,u.o)}],22,0)
r(A,"kT","n6",111)
r(A,"kQ","eh",112)
r(A,"kS","iT",113)
r(A,"nc","n7",114)
r(A,"kR","dn",76)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.n,null)
r(A.n,[A.jl,J.dL,A.cR,J.bB,A.f,A.cs,A.al,A.F,A.X,A.i0,A.J,A.cG,A.a6,A.cT,A.cx,A.aw,A.U,A.bj,A.cc,A.ct,A.bX,A.bd,A.i6,A.h2,A.fY,A.aF,A.ad,A.am,A.ie,A.ir,A.aJ,A.e9,A.ip,A.aM,A.d4,A.ec,A.ag,A.t,A.d7,A.dh,A.d5,A.ee,A.dz,A.dB,A.ij,A.e7,A.cU,A.ic,A.cz,A.C,A.bQ,A.ce,A.b,A.aq,A.m,A.dR,A.bO,A.as,A.bC,A.fV,A.fg,A.cZ,A.hb,A.fG,A.P,A.ah,A.eZ,A.em,A.cq,A.dw,A.a5,A.ai,A.bG,A.dG,A.dF,A.fF,A.cQ,A.hr,A.bs,A.hs,A.hH,A.io,A.c_,A.il,A.bZ,A.d0,A.d_])
r(J.dL,[J.dO,J.cA,J.cC,J.ca,J.cb,J.bK,J.bL])
r(J.cC,[J.bo,J.A,A.bP,A.cK])
r(J.bo,[J.dZ,J.bu,J.b7])
s(J.dM,A.cR)
s(J.fA,J.A)
r(J.bK,[J.c9,J.cB])
r(A.f,[A.bv,A.q,A.ap,A.R,A.be,A.bJ,A.bW,A.aB])
r(A.bv,[A.bD,A.dj])
s(A.d1,A.bD)
s(A.cY,A.dj)
r(A.al,[A.dy,A.eP,A.dJ,A.dx,A.e4,A.iW,A.iY,A.id,A.h0,A.ih,A.j4,A.j5,A.j1,A.j2,A.fa,A.eS,A.eY,A.eT,A.eW,A.eX,A.eV,A.ff,A.hc,A.fk,A.fs,A.ft,A.fu,A.fv,A.fw,A.fx,A.fL,A.fM,A.fN,A.fQ,A.fO,A.fP,A.fS,A.fT,A.fU,A.hh,A.hf,A.hn,A.ho,A.hq,A.i2,A.i3,A.i5,A.f_,A.f0,A.f1,A.f8,A.f9,A.f5,A.f4,A.f6,A.f7,A.jb,A.jc,A.jd,A.je,A.eE,A.eJ,A.eO,A.eF,A.eH,A.eK,A.eL,A.eI,A.eD,A.eM,A.ew,A.eA,A.eB,A.ex,A.ez,A.ey,A.er,A.eo,A.es,A.eq,A.j6,A.j7,A.j8,A.ja,A.fl,A.fm,A.fo,A.fp,A.h7,A.h8,A.h4,A.h9,A.hd,A.he,A.hW,A.hE,A.hF,A.hB,A.hw,A.hx,A.hV,A.hT,A.hR,A.hU,A.hQ,A.hL,A.hI,A.j_,A.iv,A.iw,A.ix,A.iH,A.iI,A.iJ,A.iK,A.iL,A.iM,A.iN,A.iO,A.iy,A.iz,A.iA,A.iB,A.iC,A.iD,A.iE,A.iF,A.iG,A.fW,A.i_,A.hY,A.hZ])
r(A.dy,[A.i8,A.eQ,A.fB,A.iX,A.fZ,A.h1,A.ik,A.j3,A.fX,A.eR,A.fb,A.fd,A.fe,A.fc,A.fi,A.fj,A.fr,A.fI,A.fK,A.fR,A.fJ,A.hg,A.hi,A.hk,A.hl,A.hm,A.i4,A.i1,A.f2,A.f3,A.eN,A.eG,A.eC,A.et,A.eu,A.ep,A.ev,A.j9,A.fn,A.fq,A.h5,A.h3,A.ha,A.hC,A.hD,A.ht,A.hy,A.hv,A.hN,A.hO,A.hP,A.hK,A.ia,A.ib,A.i9])
s(A.aY,A.cY)
r(A.F,[A.bE,A.b8,A.d3,A.ea])
r(A.X,[A.bN,A.cW,A.dP,A.e6,A.e1,A.e8,A.cD,A.du,A.aO,A.cX,A.e5,A.cd,A.dA])
r(A.q,[A.w,A.bH,A.O,A.D,A.E,A.bV,A.d6])
r(A.w,[A.a2,A.a0,A.S,A.cF,A.eb,A.d2])
s(A.b1,A.ap)
s(A.c8,A.be)
s(A.c7,A.bJ)
r(A.bj,[A.cf,A.cg])
s(A.G,A.cf)
s(A.ch,A.cg)
s(A.cj,A.cc)
s(A.bT,A.cj)
s(A.cu,A.bT)
s(A.av,A.ct)
r(A.bd,[A.cv,A.dc,A.di])
s(A.cw,A.cv)
s(A.aQ,A.dJ)
s(A.cM,A.cW)
r(A.e4,[A.e3,A.c6])
r(A.cK,[A.dS,A.ae])
r(A.ae,[A.d8,A.da])
s(A.d9,A.d8)
s(A.bq,A.d9)
s(A.db,A.da)
s(A.cJ,A.db)
r(A.bq,[A.dT,A.cH])
r(A.cJ,[A.dU,A.cI,A.dV,A.dW,A.dX,A.cL,A.dY])
s(A.ci,A.e8)
s(A.aU,A.dc)
s(A.bU,A.di)
s(A.dQ,A.cD)
s(A.fC,A.dz)
r(A.dB,[A.fE,A.fD])
s(A.ii,A.ij)
r(A.aO,[A.cO,A.dH])
r(A.e7,[A.aP,A.bp,A.bF,A.bn,A.b9])
r(A.as,[A.aZ,A.b0,A.b3,A.b5,A.b6,A.aR,A.ba,A.bb,A.bc,A.bg])
r(A.dx,[A.eU,A.fh,A.fH,A.hj,A.hX,A.h6,A.hG,A.hA,A.hS,A.hM])
s(A.aA,A.t)
r(A.bG,[A.bR,A.cN,A.cV])
t(A.dj,A.t)
t(A.d8,A.t)
t(A.d9,A.U)
t(A.da,A.t)
t(A.db,A.U)
t(A.cj,A.dh)
t(A.di,A.ee)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",i:"double",aa:"num",d:"String",r:"bool",bQ:"Null",j:"List",n:"Object",p:"Map",Z:"JSObject"},mangledNames:{},types:["r(d)","i(b)","i(m)","r(b)","m(m)","r(m)","r(P)","r(ah)","c(d,d)","d(P)","i(d)","j<d>()","d(d)","c(P)","b(b)","r(i)","c(i,i)","i(j<b>)","r(b,b)","i(b,b)","m(m,m)","c(c,P)","0^(0^,0^)<aa>","C<d,b>(d,b)","i(i,d)","@(d)","~(n?,n?)","i(i,b)","c(c,c)","i(i,aq)","@(@)","c(@,@)","b(i,i)","r(bC)","r(j<b>)","r(C<d,m>)","i(+(b,b))","~(i)","C<@,@>(d,j<P>)","c(P,P)","b()","C<d,i>(d,i)","i(aa,i)","c(ah)","d(ah)","c(ah,ah)","j<b>(j<b>)","bO(d?)","@(@,d)","i()","r(n?)","P(P)","r(C<d,b>)","~(@,@)","c(m,m)","cq?(i,p<d,j<b>>)","~()","c(C<d,m>,C<d,m>)","r(i,i,i,i)","j<d>(d)","b(d,b)","~(r,i,i,i)","c(+(i,i),+(i,i))","r(+(c,c))","~(n?)","p<d,a5>()","b(b,b)","m(p<d,b>)","r(d,i)","j<c>()","r(j<d>)","a5(d,d)","i(j<b>,j<b>)","j<m>(i)","j<b>?(aA,bZ,r)","j<m>()","m(n?)","c(p<d,c>)","i(i,i,c)","i(c,r)","b2(j<c>,c)","i(b2,c)","bQ(Z)","p<d,n?>(bg)","bg(p<d,n?>)","p<d,n?>(aR)","aR(p<d,n?>)","p<d,n?>(aZ)","aZ(p<d,n?>)","p<d,n?>(ba)","ba(p<d,n?>)","p<d,n?>(b3)","b3(p<d,n?>)","p<d,n?>(b5)","b5(p<d,n?>)","p<d,n?>(b6)","b6(p<d,n?>)","p<d,n?>(bb)","bb(p<d,n?>)","p<d,n?>(b0)","b0(p<d,n?>)","p<d,n?>(bc)","bc(p<d,n?>)","aq(n?)","b?(n?)","a5(n?)","p<d,n>(ai)","m(d)","c(c)","c_()","c(c,d)","j<i>(b)","b(n?)","j<j<i>>(j<b>)","j<i>(m)","d0()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.G&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.ch&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.mm(v.typeUniverse,JSON.parse('{"b7":"bo","dZ":"bo","bu":"bo","nD":"bP","dO":{"r":[],"M":[]},"cA":{"M":[]},"cC":{"Z":[]},"bo":{"Z":[]},"A":{"j":["1"],"q":["1"],"Z":[],"f":["1"],"ac":["1"]},"dM":{"cR":[]},"fA":{"A":["1"],"j":["1"],"q":["1"],"Z":[],"f":["1"],"ac":["1"]},"bB":{"K":["1"]},"bK":{"i":[],"aa":[],"b_":["aa"]},"c9":{"i":[],"c":[],"aa":[],"b_":["aa"],"M":[]},"cB":{"i":[],"aa":[],"b_":["aa"],"M":[]},"bL":{"d":[],"b_":["d"],"ac":["@"],"M":[]},"bv":{"f":["2"]},"cs":{"K":["2"]},"bD":{"bv":["1","2"],"f":["2"],"f.E":"2"},"d1":{"bD":["1","2"],"bv":["1","2"],"q":["2"],"f":["2"],"f.E":"2"},"cY":{"t":["2"],"j":["2"],"bv":["1","2"],"q":["2"],"f":["2"]},"aY":{"cY":["1","2"],"t":["2"],"j":["2"],"bv":["1","2"],"q":["2"],"f":["2"],"t.E":"2","f.E":"2"},"bE":{"F":["3","4"],"p":["3","4"],"F.K":"3","F.V":"4"},"bN":{"X":[]},"q":{"f":["1"]},"w":{"q":["1"],"f":["1"]},"a2":{"w":["1"],"q":["1"],"f":["1"],"w.E":"1","f.E":"1"},"J":{"K":["1"]},"ap":{"f":["2"],"f.E":"2"},"b1":{"ap":["1","2"],"q":["2"],"f":["2"],"f.E":"2"},"cG":{"K":["2"]},"a0":{"w":["2"],"q":["2"],"f":["2"],"w.E":"2","f.E":"2"},"R":{"f":["1"],"f.E":"1"},"a6":{"K":["1"]},"be":{"f":["1"],"f.E":"1"},"c8":{"be":["1"],"q":["1"],"f":["1"],"f.E":"1"},"cT":{"K":["1"]},"bH":{"q":["1"],"f":["1"],"f.E":"1"},"cx":{"K":["1"]},"bJ":{"f":["+(c,1)"],"f.E":"+(c,1)"},"c7":{"bJ":["1"],"q":["+(c,1)"],"f":["+(c,1)"],"f.E":"+(c,1)"},"aw":{"K":["+(c,1)"]},"S":{"w":["1"],"q":["1"],"f":["1"],"w.E":"1","f.E":"1"},"G":{"cf":[],"bj":[]},"ch":{"cg":[],"bj":[]},"cu":{"bT":["1","2"],"cj":["1","2"],"cc":["1","2"],"dh":["1","2"],"p":["1","2"]},"ct":{"p":["1","2"]},"av":{"ct":["1","2"],"p":["1","2"]},"bW":{"f":["1"],"f.E":"1"},"bX":{"K":["1"]},"cv":{"bd":["1"],"bS":["1"],"q":["1"],"f":["1"]},"cw":{"cv":["1"],"bd":["1"],"bS":["1"],"q":["1"],"f":["1"]},"dJ":{"al":[],"b4":[]},"aQ":{"al":[],"b4":[]},"cM":{"X":[]},"dP":{"X":[]},"e6":{"X":[]},"al":{"b4":[]},"dx":{"al":[],"b4":[]},"dy":{"al":[],"b4":[]},"e4":{"al":[],"b4":[]},"e3":{"al":[],"b4":[]},"c6":{"al":[],"b4":[]},"e1":{"X":[]},"b8":{"F":["1","2"],"k4":["1","2"],"p":["1","2"],"F.K":"1","F.V":"2"},"O":{"q":["1"],"f":["1"],"f.E":"1"},"aF":{"K":["1"]},"D":{"q":["1"],"f":["1"],"f.E":"1"},"ad":{"K":["1"]},"E":{"q":["C<1,2>"],"f":["C<1,2>"],"f.E":"C<1,2>"},"am":{"K":["C<1,2>"]},"cf":{"bj":[]},"cg":{"bj":[]},"bP":{"Z":[],"M":[]},"cK":{"Z":[]},"dS":{"Z":[],"M":[]},"ae":{"ax":["1"],"Z":[],"ac":["1"]},"bq":{"t":["i"],"ae":["i"],"j":["i"],"ax":["i"],"q":["i"],"Z":[],"ac":["i"],"f":["i"],"U":["i"]},"cJ":{"t":["c"],"ae":["c"],"j":["c"],"ax":["c"],"q":["c"],"Z":[],"ac":["c"],"f":["c"],"U":["c"]},"dT":{"bq":[],"t":["i"],"ae":["i"],"j":["i"],"ax":["i"],"q":["i"],"Z":[],"ac":["i"],"f":["i"],"U":["i"],"M":[],"t.E":"i","U.E":"i"},"cH":{"bq":[],"b2":[],"t":["i"],"ae":["i"],"j":["i"],"ax":["i"],"q":["i"],"Z":[],"ac":["i"],"f":["i"],"U":["i"],"M":[],"t.E":"i","U.E":"i"},"dU":{"t":["c"],"ae":["c"],"j":["c"],"ax":["c"],"q":["c"],"Z":[],"ac":["c"],"f":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"cI":{"dK":[],"t":["c"],"ae":["c"],"j":["c"],"ax":["c"],"q":["c"],"Z":[],"ac":["c"],"f":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"dV":{"t":["c"],"ae":["c"],"j":["c"],"ax":["c"],"q":["c"],"Z":[],"ac":["c"],"f":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"dW":{"t":["c"],"ae":["c"],"j":["c"],"ax":["c"],"q":["c"],"Z":[],"ac":["c"],"f":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"dX":{"t":["c"],"ae":["c"],"j":["c"],"ax":["c"],"q":["c"],"Z":[],"ac":["c"],"f":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"cL":{"t":["c"],"ae":["c"],"j":["c"],"ax":["c"],"q":["c"],"Z":[],"ac":["c"],"f":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"dY":{"js":[],"t":["c"],"ae":["c"],"j":["c"],"ax":["c"],"q":["c"],"Z":[],"ac":["c"],"f":["c"],"U":["c"],"M":[],"t.E":"c","U.E":"c"},"e8":{"X":[]},"ci":{"X":[]},"aM":{"K":["1"]},"aB":{"f":["1"],"f.E":"1"},"d3":{"F":["1","2"],"lB":["1","2"],"p":["1","2"],"F.K":"1","F.V":"2"},"bV":{"q":["1"],"f":["1"],"f.E":"1"},"d4":{"K":["1"]},"aU":{"bd":["1"],"k6":["1"],"bS":["1"],"q":["1"],"f":["1"]},"ag":{"K":["1"]},"t":{"j":["1"],"q":["1"],"f":["1"]},"F":{"p":["1","2"]},"d6":{"q":["2"],"f":["2"],"f.E":"2"},"d7":{"K":["2"]},"cc":{"p":["1","2"]},"bT":{"cj":["1","2"],"cc":["1","2"],"dh":["1","2"],"p":["1","2"]},"cF":{"w":["1"],"q":["1"],"f":["1"],"w.E":"1","f.E":"1"},"d5":{"K":["1"]},"bd":{"bS":["1"],"q":["1"],"f":["1"]},"dc":{"bd":["1"],"bS":["1"],"q":["1"],"f":["1"]},"bU":{"bd":["1"],"ee":["1"],"bS":["1"],"q":["1"],"f":["1"]},"ea":{"F":["d","@"],"p":["d","@"],"F.K":"d","F.V":"@"},"eb":{"w":["d"],"q":["d"],"f":["d"],"w.E":"d","f.E":"d"},"cD":{"X":[]},"dQ":{"X":[]},"i":{"aa":[],"b_":["aa"]},"c":{"aa":[],"b_":["aa"]},"j":{"q":["1"],"f":["1"]},"aa":{"b_":["aa"]},"bS":{"q":["1"],"f":["1"]},"d":{"b_":["d"]},"e7":{"cy":[]},"du":{"X":[]},"cW":{"X":[]},"aO":{"X":[]},"cO":{"X":[]},"dH":{"X":[]},"cX":{"X":[]},"e5":{"X":[]},"cd":{"X":[]},"dA":{"X":[]},"cU":{"X":[]},"d2":{"w":["1"],"q":["1"],"f":["1"],"w.E":"1","f.E":"1"},"ce":{"lZ":[]},"aP":{"cy":[]},"bp":{"cy":[]},"aZ":{"as":[]},"bF":{"cy":[]},"b0":{"as":[]},"b3":{"as":[]},"b5":{"as":[]},"b6":{"as":[]},"bn":{"cy":[]},"aR":{"as":[]},"ba":{"as":[]},"bb":{"as":[]},"bc":{"as":[]},"bg":{"as":[]},"b9":{"cy":[]},"aA":{"t":["j<b>"],"j":["j<b>"],"q":["j<b>"],"f":["j<b>"],"t.E":"j<b>"},"bR":{"bG":[]},"cN":{"bG":[]},"cV":{"bG":[]},"lE":{"j":["c"],"q":["c"],"f":["c"]},"js":{"j":["c"],"q":["c"],"f":["c"]},"m1":{"j":["c"],"q":["c"],"f":["c"]},"lD":{"j":["c"],"q":["c"],"f":["c"]},"m_":{"j":["c"],"q":["c"],"f":["c"]},"dK":{"j":["c"],"q":["c"],"f":["c"]},"m0":{"j":["c"],"q":["c"],"f":["c"]},"lA":{"j":["i"],"q":["i"],"f":["i"]},"b2":{"j":["i"],"q":["i"],"f":["i"]}}'))
A.ml(v.typeUniverse,JSON.parse('{"dj":2,"ae":1,"dc":1,"di":1,"dz":2,"dB":2}'))
var u=(function rtii(){var t=A.W
return{v:t("bC"),h:t("b_<@>"),a1:t("bF"),p:t("P"),R:t("ah"),M:t("ai"),k:t("a5"),O:t("q<@>"),bU:t("X"),gN:t("b2"),_:t("b4"),Q:t("aP"),cC:t("dG"),F:t("aQ<i>"),I:t("aQ<c>"),x:t("f<j<b>>"),gr:t("f<b>"),fA:t("f<m>"),bM:t("f<i>"),hf:t("f<@>"),J:t("f<c>"),fW:t("A<bC>"),b:t("A<P>"),aO:t("A<ah>"),r:t("A<dK>"),t:t("A<j<b>>"),fn:t("A<j<m>>"),bj:t("A<j<d>>"),gy:t("A<j<i>>"),d2:t("A<C<d,b>>"),e3:t("A<n>"),g:t("A<b>"),gR:t("A<+(j<b>,i)>"),eZ:t("A<+(d,d)>"),aK:t("A<+(d,c)>"),fD:t("A<+(i,i)>"),ce:t("A<+(c,c)>"),cb:t("A<+(d,d,i)>"),T:t("A<m>"),U:t("A<bs>"),s:t("A<d>"),E:t("A<cZ>"),n:t("A<i>"),gn:t("A<@>"),Z:t("A<c>"),aP:t("ac<@>"),u:t("cA"),m:t("Z"),cj:t("b7"),aU:t("ax<@>"),e4:t("bn"),e2:t("bO"),ej:t("bp"),ha:t("cF<d>"),c:t("j<P>"),ac:t("j<ah>"),f0:t("j<dK>"),w:t("j<j<b>>"),fN:t("j<C<d,b>>"),i:t("j<b>"),q:t("j<m>"),cm:t("j<m>()"),a:t("j<d>"),j:t("j<@>"),L:t("j<c>"),d:t("C<d,b>"),l:t("C<d,m>"),fm:t("C<d,i>"),bz:t("C<@,@>"),B:t("p<d,a5>"),W:t("p<d,b>"),D:t("p<d,m>"),a0:t("p<d,i>"),g6:t("p<d,c>"),f:t("p<@,@>"),by:t("p<d,j<b>>"),G:t("p<d,n?>"),d4:t("bq"),P:t("bQ"),K:t("n"),H:t("b"),fu:t("bR"),dg:t("b9"),gT:t("nE"),bQ:t("+()"),C:t("+(b,b)"),b7:t("+(m,aP)"),d6:t("+(m,m)"),fz:t("+(d,d)"),a6:t("+(i,i)"),dL:t("+(c,c)"),cu:t("+(m,b,c)"),z:t("m"),gx:t("S<b>"),bJ:t("S<d>"),cq:t("bS<d>"),Y:t("aq"),N:t("d"),dm:t("M"),ak:t("bu"),am:t("bU<d>"),fZ:t("c_"),cA:t("aB<j<b>>"),d9:t("aB<+(b2,c)>"),bn:t("aB<+(c,c)>"),y:t("r"),ai:t("r(j<b>)"),V:t("i"),A:t("@"),S:t("c"),h6:t("b2?"),eH:t("jY<bQ>?"),an:t("Z?"),fO:t("j<j<b>>?"),f_:t("j<b>?"),bE:t("j<@>?"),eg:t("j<c>?"),a7:t("p<d,aq>?"),X:t("n?"),dk:t("d?"),e:t("ec?"),ca:t("c_?"),fQ:t("r?"),cD:t("i?"),gs:t("c?"),cg:t("aa?"),o:t("aa"),fH:t("~(d,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a8=J.dL.prototype
B.a=J.A.prototype
B.c=J.c9.prototype
B.f=J.bK.prototype
B.j=J.bL.prototype
B.a9=J.b7.prototype
B.aa=J.cC.prototype
B.h=A.cH.prototype
B.x=A.cI.prototype
B.T=J.dZ.prototype
B.A=J.bu.prototype
B.o=new A.aQ(A.kW(),u.F)
B.X=new A.aQ(A.kW(),u.I)
B.n=new A.aQ(A.kX(),u.F)
B.B=new A.aQ(A.kX(),u.I)
B.Y=new A.aZ()
B.Z=new A.cx(A.W("cx<0&>"))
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

B.E=new A.fC()
B.b=new A.i0()
B.r=new A.bF(0,"horizontal")
B.a6=new A.cz("Point is not finite")
B.a7=new A.cz("Invalid rectangle")
B.d=new A.aP(0,"topToBottom")
B.F=new A.aP(1,"leftToRight")
B.e=new A.aP(2,"bottomToTop")
B.G=new A.aP(3,"rightToLeft")
B.ab=new A.fD(null)
B.ac=new A.fE(null)
B.H=new A.bn(0,"sources")
B.I=new A.bn(1,"sinks")
B.J=new A.bn(2,"compact")
B.q={}
B.ao=new A.av(B.q,[],A.W("av<d,c>"))
B.ad=new A.aR(4,1e4,2e4,B.J,B.ao)
B.ag=new A.bp(0.5,1,"center")
B.ae=new A.bp(0,0,"start")
B.af=new A.bp(1,2,"end")
B.ah=t([B.ae,B.ag,B.af],A.W("A<bp>"))
B.a5=new A.bF(1,"vertical")
B.K=t([B.r,B.a5],A.W("A<bF>"))
B.L=t([0.5,1,1.5,2,3,4],u.n)
B.U=new A.b9(0,"left")
B.t=new A.b9(1,"right")
B.V=new A.b9(2,"top")
B.z=new A.b9(3,"bottom")
B.M=t([B.U,B.t,B.V,B.z],A.W("A<b9>"))
B.ai=t([B.H,B.I,B.J],A.W("A<bn>"))
B.aC=t([],u.b)
B.v=t([],u.aO)
B.aj=t([],u.r)
B.p=t([],u.t)
B.i=t([],u.g)
B.u=t([],u.T)
B.l=t([],u.s)
B.ak=t(["Spouse groups introduce feedback ancestry between groups."],u.s)
B.N=t([!0,!1],A.W("A<r>"))
B.w=t([B.d,B.F,B.e,B.G],A.W("A<aP>"))
B.al=t([1,1.15,1.35,1/0],u.n)
B.am=new A.av(B.q,[],A.W("av<d,ai>"))
B.an=new A.av(B.q,[],A.W("av<d,b>"))
B.k=new A.av(B.q,[],A.W("av<d,m>"))
B.y=new A.b(0,0)
B.O=new A.b(0,1)
B.P=new A.b(0,-1)
B.Q=new A.b(1,0)
B.R=new A.b(-1,0)
B.ap=new A.cQ(24,80,120,8)
B.S=new A.bR(16,12,32,B.t,null,!0,B.ap,12e3,!0)
B.W=new A.m(0,0,0,0)
B.m=new A.cw(B.q,0,A.W("cw<d>"))
B.aq=A.aN("nz")
B.ar=A.aN("nA")
B.as=A.aN("lA")
B.at=A.aN("b2")
B.au=A.aN("lD")
B.av=A.aN("dK")
B.aw=A.aN("lE")
B.ax=A.aN("n")
B.ay=A.aN("m_")
B.az=A.aN("m0")
B.aA=A.aN("m1")
B.aB=A.aN("js")})();(function staticFields(){$.ig=null
$.ay=A.h([],u.e3)
$.k9=null
$.jT=null
$.jS=null
$.kU=null
$.kL=null
$.l1=null
$.iS=null
$.iZ=null
$.jG=null
$.im=A.h([],A.W("A<j<n>?>"))
$.dr=0})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"nC","l4",()=>A.iU("_$dart_dartClosure"))
t($,"nB","jM",()=>A.iU("_$dart_dartClosure_dartJSInterop"))
t($,"nR","lf",()=>A.h([new J.dM()],A.W("A<cR>")))
t($,"nF","l5",()=>A.bh(A.i7({
toString:function(){return"$receiver$"}})))
t($,"nG","l6",()=>A.bh(A.i7({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"nH","l7",()=>A.bh(A.i7(null)))
t($,"nI","l8",()=>A.bh(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"nL","lb",()=>A.bh(A.i7(void 0)))
t($,"nM","lc",()=>A.bh(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"nK","la",()=>A.bh(A.ki(null)))
t($,"nJ","l9",()=>A.bh(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"nO","le",()=>A.bh(A.ki(void 0)))
t($,"nN","ld",()=>A.bh(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"nQ","bl",()=>A.l_(B.ax))
t($,"nP","jN",()=>A.an(["tree",A.bi(new A.iv(),new A.iw(),A.W("bg")),"layered",A.bi(new A.ix(),new A.iH(),A.W("aR")),"circular",A.bi(new A.iI(),new A.iJ(),A.W("aZ")),"radial",A.bi(new A.iK(),new A.iL(),A.W("ba")),"force",A.bi(new A.iM(),new A.iN(),A.W("b3")),"genogram",A.bi(new A.iO(),new A.iy(),A.W("b5")),"grouped",A.bi(new A.iz(),new A.iA(),A.W("b6")),"reflected",A.bi(new A.iB(),new A.iC(),A.W("bb")),"constrained",A.bi(new A.iD(),new A.iE(),A.W("b0")),"routing",A.bi(new A.iF(),new A.iG(),A.W("bc"))],u.N,A.W("d_<as>")))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bP,SharedArrayBuffer:A.bP,ArrayBufferView:A.cK,DataView:A.dS,Float32Array:A.dT,Float64Array:A.cH,Int16Array:A.dU,Int32Array:A.cI,Int8Array:A.dV,Uint16Array:A.dW,Uint32Array:A.dX,Uint8ClampedArray:A.cL,CanvasPixelArray:A.cL,Uint8Array:A.dY})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ae.$nativeSuperclassTag="ArrayBufferView"
A.d8.$nativeSuperclassTag="ArrayBufferView"
A.d9.$nativeSuperclassTag="ArrayBufferView"
A.bq.$nativeSuperclassTag="ArrayBufferView"
A.da.$nativeSuperclassTag="ArrayBufferView"
A.db.$nativeSuperclassTag="ArrayBufferView"
A.cJ.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.np
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=diagram_worker.js.map

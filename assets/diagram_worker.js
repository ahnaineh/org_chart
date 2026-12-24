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
if(a[b]!==t){A.mZ(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.d(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.jo(b)
return new t(c,this)}:function(){if(t===null)t=A.jo(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.jo(a).prototype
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
js(a,b,c,d){return{i:a,p:b,e:c,x:d}},
iD(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.jq==null){A.mN()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.e(A.jX("Return interceptor for "+A.J(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.ij
if(p==null)p=$.ij=A.iC(o)
q=r[p]}if(q!=null)return q
q=A.mR(a)
if(q!=null)return q
if(typeof a=="function")return B.ac
t=Object.getPrototypeOf(a)
if(t==null)return B.R
if(t===Object.prototype)return B.R
if(typeof r=="function"){p=$.ij
if(p==null)p=$.ij=A.iC(o)
Object.defineProperty(r,p,{value:B.B,enumerable:false,writable:true,configurable:true})
return B.B}return B.B},
jJ(a,b){if(a<0||a>4294967295)throw A.e(A.aB(a,0,4294967295,"length",null))
return J.lc(new Array(a),b)},
j0(a,b){if(a<0)throw A.e(A.z("Length must be a non-negative integer: "+a,null))
return A.d(new Array(a),b.i("y<0>"))},
dp(a,b){if(a<0)throw A.e(A.z("Length must be a non-negative integer: "+a,null))
return A.d(new Array(a),b.i("y<0>"))},
lc(a,b){var t=A.d(a,b.i("y<0>"))
t.$flags=1
return t},
ld(a,b){var t=u.F
return J.iW(t.a(a),t.a(b))},
bQ(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bX.prototype
return J.cn.prototype}if(typeof a=="string")return J.bx.prototype
if(a==null)return J.cm.prototype
if(typeof a=="boolean")return J.dq.prototype
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b9.prototype
if(typeof a=="symbol")return J.bZ.prototype
if(typeof a=="bigint")return J.bY.prototype
return a}if(a instanceof A.n)return a
return J.iD(a)},
K(a){if(typeof a=="string")return J.bx.prototype
if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b9.prototype
if(typeof a=="symbol")return J.bZ.prototype
if(typeof a=="bigint")return J.bY.prototype
return a}if(a instanceof A.n)return a
return J.iD(a)},
a7(a){if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b9.prototype
if(typeof a=="symbol")return J.bZ.prototype
if(typeof a=="bigint")return J.bY.prototype
return a}if(a instanceof A.n)return a
return J.iD(a)},
mG(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bX.prototype
return J.cn.prototype}if(a==null)return a
if(!(a instanceof A.n))return J.bo.prototype
return a},
mH(a){if(typeof a=="number")return J.bw.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bo.prototype
return a},
mI(a){if(typeof a=="number")return J.bw.prototype
if(typeof a=="string")return J.bx.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bo.prototype
return a},
mJ(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.b9.prototype
if(typeof a=="symbol")return J.bZ.prototype
if(typeof a=="bigint")return J.bY.prototype
return a}if(a instanceof A.n)return a
return J.iD(a)},
a4(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bQ(a).K(a,b)},
kO(a,b){if(typeof a=="number"&&typeof b=="number")return a-b
return J.mH(a).M(a,b)},
bT(a,b){return J.a7(a).p(a,b)},
kP(a,b,c){return J.mJ(a).bV(a,b,c)},
iW(a,b){return J.mI(a).F(a,b)},
jw(a,b){return J.a7(a).H(a,b)},
jx(a,b,c,d){return J.a7(a).U(a,b,c,d)},
kQ(a,b){return J.a7(a).L(a,b)},
kR(a){return J.a7(a).gC(a)},
av(a){return J.bQ(a).gN(a)},
d6(a){return J.K(a).gv(a)},
kS(a){return J.a7(a).gaz(a)},
x(a){return J.a7(a).gn(a)},
al(a){return J.K(a).gm(a)},
jy(a){return J.a7(a).gc6(a)},
kT(a){return J.bQ(a).gO(a)},
dX(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.mG(a).gbk(a)},
b4(a,b,c){return J.a7(a).a6(a,b,c)},
bi(a){return J.bQ(a).q(a)},
dm:function dm(){},
dq:function dq(){},
cm:function cm(){},
co:function co(){},
bk:function bk(){},
dB:function dB(){},
bo:function bo(){},
b9:function b9(){},
bY:function bY(){},
bZ:function bZ(){},
y:function y(a){this.$ti=a},
dn:function dn(){},
f_:function f_(a){this.$ti=a},
bs:function bs(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bw:function bw(){},
bX:function bX(){},
cn:function cn(){},
bx:function bx(){}},A={j1:function j1(){},
jD(a,b,c){if(u.J.b(a))return new A.cK(a,b.i("@<0>").D(c).i("cK<1,2>"))
return new A.bt(a,b.i("@<0>").D(c).i("bt<1,2>"))},
lf(a){return new A.by("Field '"+a+"' has not been initialized.")},
le(a){return new A.by("Field '"+a+"' has already been initialized.")},
bn(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
j9(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
jl(a,b,c){return a},
jr(a){var t,s
for(t=$.ay.length,s=0;s<t;++s)if(a===$.ay[s])return!0
return!1},
dJ(a,b,c,d){A.c1(b,"start")
if(c!=null){A.c1(c,"end")
if(b>c)A.b3(A.aB(b,0,c,"start",null))}return new A.Y(a,b,c,d.i("Y<0>"))},
aW(a,b,c,d){if(u.J.b(a))return new A.b6(a,b,c.i("@<0>").D(d).i("b6<1,2>"))
return new A.ar(a,b,c.i("@<0>").D(d).i("ar<1,2>"))},
ao(){return new A.bG("No element")},
l9(){return new A.bG("Too many elements")},
jH(){return new A.bG("Too few elements")},
dG(a,b,c,d,e){if(c-b<=32)A.lu(a,b,c,d,e)
else A.lt(a,b,c,d,e)},
lu(a,b,c,d,e){var t,s,r,q,p,o
for(t=b+1,s=J.K(a);t<=c;++t){r=s.h(a,t)
q=t
for(;;){if(q>b){p=d.$2(s.h(a,q-1),r)
if(typeof p!=="number")return p.a3()
p=p>0}else p=!1
if(!p)break
o=q-1
s.j(a,q,s.h(a,o))
q=o}s.j(a,q,r)}},
lt(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k=B.b.T(a4-a3+1,6),j=a3+k,i=a4-k,h=B.b.T(a3+a4,2),g=h-k,f=h+k,e=J.K(a2),d=e.h(a2,j),c=e.h(a2,g),b=e.h(a2,h),a=e.h(a2,f),a0=e.h(a2,i),a1=a5.$2(d,c)
if(typeof a1!=="number")return a1.a3()
if(a1>0){t=c
c=d
d=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.a3()
if(a1>0){t=a0
a0=a
a=t}a1=a5.$2(d,b)
if(typeof a1!=="number")return a1.a3()
if(a1>0){t=b
b=d
d=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.a3()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(d,a)
if(typeof a1!=="number")return a1.a3()
if(a1>0){t=a
a=d
d=t}a1=a5.$2(b,a)
if(typeof a1!=="number")return a1.a3()
if(a1>0){t=a
a=b
b=t}a1=a5.$2(c,a0)
if(typeof a1!=="number")return a1.a3()
if(a1>0){t=a0
a0=c
c=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.a3()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.a3()
if(a1>0){t=a0
a0=a
a=t}e.j(a2,j,d)
e.j(a2,h,b)
e.j(a2,i,a0)
e.j(a2,g,e.h(a2,a3))
e.j(a2,f,e.h(a2,a4))
s=a3+1
r=a4-1
q=J.a4(a5.$2(c,a),0)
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
A.dG(a2,a3,s-2,a5,a6)
A.dG(a2,r+2,a4,a5,a6)
if(q)return
if(s<j&&r>i){while(J.a4(a5.$2(e.h(a2,s),c),0))++s
while(J.a4(a5.$2(e.h(a2,r),a),0))--r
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
break}}A.dG(a2,s,r,a5,a6)}else A.dG(a2,s,r,a5,a6)},
c6:function c6(){},
cf:function cf(a,b){this.a=a
this.$ti=b},
bt:function bt(a,b){this.a=a
this.$ti=b},
cK:function cK(a,b){this.a=a
this.$ti=b},
bu:function bu(a,b){this.a=a
this.$ti=b},
ed:function ed(a,b){this.a=a
this.b=b},
ec:function ec(a){this.a=a},
by:function by(a){this.a=a},
i3:function i3(){},
w:function w(){},
t:function t(){},
Y:function Y(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
M:function M(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ar:function ar(a,b,c){this.a=a
this.b=b
this.$ti=c},
b6:function b6(a,b,c){this.a=a
this.b=b
this.$ti=c},
cu:function cu(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
O:function O(a,b,c){this.a=a
this.b=b
this.$ti=c},
F:function F(a,b,c){this.a=a
this.b=b
this.$ti=c},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
ck:function ck(a){this.$ti=a},
cl:function cl(a){this.$ti=a},
U:function U(){},
T:function T(a,b){this.a=a
this.$ti=b},
af(a,b,c){var t,s,r,q,p,o,n,m=A.aa(a.gE(),!0,b),l=m.length,k=0
for(;;){if(!(k<l)){t=!0
break}s=m[k]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++k}if(t){r={}
for(q=0,k=0;k<m.length;m.length===l||(0,A.q)(m),++k,q=p){s=m[k]
c.a(a.h(0,s))
p=q+1
r[s]=q}o=A.aa(a.gI(),!0,c)
n=new A.ag(r,o,b.i("@<0>").D(c).i("ag<1,2>"))
n.$keys=m
return n}return new A.ch(A.j3(a,b,c),b.i("@<0>").D(c).i("ch<1,2>"))},
l2(){throw A.e(A.aC("Cannot modify unmodifiable Map"))},
l3(){throw A.e(A.aC("Cannot modify constant Set"))},
kA(a){var t=A.kz(a)
if(t!=null)return t
return"minified:"+a},
nk(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
J(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.bi(a)
return t},
dD(a){var t,s=$.jQ
if(s==null)s=$.jQ=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
dE(a){var t,s,r,q
if(a instanceof A.n)return A.at(A.a2(a),null)
t=J.bQ(a)
if(t===B.ab||t===B.ad||u.ak.b(a)){s=B.E(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.at(A.a2(a),null)},
jR(a){var t,s,r
if(a==null||typeof a=="number"||A.ji(a))return J.bi(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.am)return a.q(0)
if(a instanceof A.bf)return a.bS(!0)
t=$.kN()
for(s=0;s<1;++s){r=t[s].dq(a)
if(r!=null)return r}return"Instance of '"+A.dE(a)+"'"},
ad(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.b6(t,10)|55296)>>>0,t&1023|56320)}throw A.e(A.aB(a,0,1114111,null,null))},
aF(a){throw A.e(A.ko(a))},
a(a,b){if(a==null)J.al(a)
throw A.e(A.dV(a,b))},
dV(a,b){var t,s="index"
if(!A.kj(b))return new A.aO(!0,b,s,null)
t=A.A(J.al(a))
if(b<0||b>=t)return A.eY(b,t,a,null,s)
return A.lo(b,s)},
mA(a,b,c){if(a<0||a>c)return A.aB(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.aB(b,a,c,"end",null)
return new A.aO(!0,b,"end",null)},
ko(a){return new A.aO(!0,a,null,null)},
jm(a){return a},
e(a){return A.a1(a,new Error())},
a1(a,b){var t
if(a==null)a=new A.cG()
b.dartException=a
t=A.n_
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
n_(){return J.bi(this.dartException)},
b3(a,b){throw A.a1(a,b==null?new Error():b)},
I(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.b3(A.m2(a,b,c),t)},
m2(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.a.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.cH("'"+t+"': Cannot "+p+" "+m+l+o)},
q(a){throw A.e(A.Q(a))},
be(a){var t,s,r,q,p,o
a=A.mV(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.d([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.ia(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
ib(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
jW(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
j2(a,b){var t=b==null,s=t?null:b.method
return new A.dr(a,s,t?null:b.receiver)},
ju(a){if(a==null)return new A.fS(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bS(a,a.dartException)
return A.mu(a)},
bS(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
mu(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.b6(s,16)&8191)===10)switch(r){case 438:return A.bS(a,A.j2(A.J(t)+" (Error "+r+")",null))
case 445:case 5007:A.J(t)
return A.bS(a,new A.cA())}}if(a instanceof TypeError){q=$.kD()
p=$.kE()
o=$.kF()
n=$.kG()
m=$.kJ()
l=$.kK()
k=$.kI()
$.kH()
j=$.kM()
i=$.kL()
h=q.a7(t)
if(h!=null)return A.bS(a,A.j2(A.v(t),h))
else{h=p.a7(t)
if(h!=null){h.method="call"
return A.bS(a,A.j2(A.v(t),h))}else if(o.a7(t)!=null||n.a7(t)!=null||m.a7(t)!=null||l.a7(t)!=null||k.a7(t)!=null||n.a7(t)!=null||j.a7(t)!=null||i.a7(t)!=null){A.v(t)
return A.bS(a,new A.cA())}}return A.bS(a,new A.dM(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.cF()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.bS(a,new A.aO(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.cF()
return a},
kw(a){if(a==null)return J.av(a)
if(typeof a=="object")return A.dD(a)
return J.av(a)},
mE(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.j(0,a[t],a[s])}return b},
mF(a,b){var t,s=a.length
for(t=0;t<s;++t)b.p(0,a[t])
return b},
mb(a,b,c,d,e,f){u.c.a(a)
switch(A.A(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.ig("Unsupported number of arguments for wrapped closure"))},
mw(a,b){var t=a.$identity
if(!!t)return t
t=A.mx(a,b)
a.$identity=t
return t},
mx(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.mb)},
l1(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.dH().constructor.prototype):Object.create(new A.bU(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.jE(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.kY(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.jE(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
kY(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.kU)}throw A.e("Error in functionType of tearoff")},
kZ(a,b,c,d){var t=A.jC
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
jE(a,b,c,d){if(c)return A.l0(a,b,d)
return A.kZ(b.length,d,a,b)},
l_(a,b,c,d){var t=A.jC,s=A.kV
switch(b?-1:a){case 0:throw A.e(new A.dF("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
l0(a,b,c){var t,s
if($.jA==null)$.jA=A.jz("interceptor")
if($.jB==null)$.jB=A.jz("receiver")
t=b.length
s=A.l_(t,c,a,b)
return s},
jo(a){return A.l1(a)},
kU(a,b){return A.d0(v.typeUniverse,A.a2(a.a),b)},
jC(a){return a.a},
kV(a){return a.b},
jz(a){var t,s,r,q=new A.bU("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.e(A.z("Field name "+a+" not found.",null))},
iC(a){return v.getIsolateTag(a)},
nj(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
mR(a){var t,s,r,q,p,o=A.v($.kq.$1(a)),n=$.iB[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.iH[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.d3($.kn.$2(a,o))
if(r!=null){n=$.iB[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.iH[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.iI(t)
$.iB[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.iH[o]=t
return t}if(q==="-"){p=A.iI(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.kx(a,t)
if(q==="*")throw A.e(A.jX(o))
if(v.leafTags[o]===true){p=A.iI(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.kx(a,t)},
kx(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.js(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
iI(a){return J.js(a,!1,null,!!a.$iaw)},
mT(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.iI(t)
else return J.js(t,c,null,null)},
mN(){if(!0===$.jq)return
$.jq=!0
A.mO()},
mO(){var t,s,r,q,p,o,n,m
$.iB=Object.create(null)
$.iH=Object.create(null)
A.mM()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.ky.$1(p)
if(o!=null){n=A.mT(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
mM(){var t,s,r,q,p,o,n=B.Z()
n=A.cc(B.a_,A.cc(B.a0,A.cc(B.F,A.cc(B.F,A.cc(B.a1,A.cc(B.a2,A.cc(B.a3(B.E),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.kq=new A.iE(q)
$.kn=new A.iF(p)
$.ky=new A.iG(o)},
cc(a,b){return a(b)||b},
mz(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
mV(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
P:function P(a,b){this.a=a
this.b=b},
cW:function cW(a,b,c){this.a=a
this.b=b
this.c=c},
ch:function ch(a,b){this.a=a
this.$ti=b},
cg:function cg(){},
ag:function ag(a,b,c){this.a=a
this.b=b
this.$ti=c},
bJ:function bJ(a,b){this.a=a
this.$ti=b},
bK:function bK(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ci:function ci(){},
cj:function cj(a,b,c){this.a=a
this.b=b
this.$ti=c},
dk:function dk(){},
aV:function aV(a,b){this.a=a
this.$ti=b},
cE:function cE(){},
ia:function ia(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cA:function cA(){},
dr:function dr(a,b,c){this.a=a
this.b=b
this.c=c},
dM:function dM(a){this.a=a},
fS:function fS(a){this.a=a},
am:function am(){},
d9:function d9(){},
da:function da(){},
dK:function dK(){},
dH:function dH(){},
bU:function bU(a,b){this.a=a
this.b=b},
dF:function dF(a){this.a=a},
ba:function ba(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
f0:function f0(a){this.a=a},
fO:function fO(a,b){this.a=a
this.b=b
this.c=null},
G:function G(a,b){this.a=a
this.$ti=b},
aI:function aI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
C:function C(a,b){this.a=a
this.$ti=b},
a5:function a5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
W:function W(a,b){this.a=a
this.$ti=b},
ap:function ap(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
iE:function iE(a){this.a=a},
iF:function iF(a){this.a=a},
iG:function iG(a){this.a=a},
bf:function bf(){},
c7:function c7(){},
c8:function c8(){},
mZ(a){throw A.a1(new A.by("Field '"+a+"' has been assigned during initialization."),new Error())},
dW(){throw A.a1(A.lf(""),new Error())},
jt(){throw A.a1(A.le(""),new Error())},
lA(a){var t=new A.ii(a)
return t.b=t},
ii:function ii(a){this.b=null
this.c=a},
d4(a){var t,s,r
if(u.aP.b(a))return a
t=J.K(a)
s=A.ah(t.gm(a),null,!1,u.A)
for(r=0;r<t.gm(a);++r)B.a.j(s,r,t.h(a,r))
return s},
lm(a,b,c){return new Float64Array(a,b,c)},
bg(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.dV(b,a))},
bq(a,b,c){var t
if(!(a>>>0!==a))t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.e(A.mA(a,b,c))
return b},
bC:function bC(){},
cy:function cy(){},
iu:function iu(a){this.a=a},
du:function du(){},
ac:function ac(){},
bm:function bm(){},
cx:function cx(){},
dv:function dv(){},
cv:function cv(){},
dw:function dw(){},
cw:function cw(){},
dx:function dx(){},
dy:function dy(){},
dz:function dz(){},
cz:function cz(){},
dA:function dA(){},
cS:function cS(){},
cT:function cT(){},
cU:function cU(){},
cV:function cV(){},
j8(a,b){var t=b.c
return t==null?b.c=A.cZ(a,"jF",[b.x]):t},
jS(a){var t=a.w
if(t===6||t===7)return A.jS(a.x)
return t===11||t===12},
ls(a){return a.as},
aj(a){return A.it(v.typeUniverse,a,!1)},
mQ(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.br(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
br(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.br(a0,t,a2,a3)
if(s===t)return a1
return A.k9(a0,s,!0)
case 7:t=a1.x
s=A.br(a0,t,a2,a3)
if(s===t)return a1
return A.k8(a0,s,!0)
case 8:r=a1.y
q=A.cb(a0,r,a2,a3)
if(q===r)return a1
return A.cZ(a0,a1.x,q)
case 9:p=a1.x
o=A.br(a0,p,a2,a3)
n=a1.y
m=A.cb(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.je(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.cb(a0,k,a2,a3)
if(j===k)return a1
return A.ka(a0,l,j)
case 11:i=a1.x
h=A.br(a0,i,a2,a3)
g=a1.y
f=A.mr(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.k7(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.cb(a0,e,a2,a3)
p=a1.x
o=A.br(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.jf(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.e(A.d8("Attempted to substitute unexpected RTI kind "+a))}},
cb(a,b,c,d){var t,s,r,q,p=b.length,o=A.iv(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.br(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
ms(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.iv(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.br(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
mr(a,b,c,d){var t,s=b.a,r=A.cb(a,s,c,d),q=b.b,p=A.cb(a,q,c,d),o=b.c,n=A.ms(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.dP()
t.a=r
t.b=p
t.c=n
return t},
d(a,b){a[v.arrayRti]=b
return a},
iA(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.mL(t)
return a.$S()}return null},
mP(a,b){var t
if(A.jS(b))if(a instanceof A.am){t=A.iA(a)
if(t!=null)return t}return A.a2(a)},
a2(a){if(a instanceof A.n)return A.l(a)
if(Array.isArray(a))return A.u(a)
return A.jh(J.bQ(a))},
u(a){var t=a[v.arrayRti],s=u.gn
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
l(a){var t=a.$ti
return t!=null?t:A.jh(a)},
jh(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.m9(a,t)},
m9(a,b){var t=a instanceof A.am?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.lU(v.typeUniverse,t.name)
b.$ccache=s
return s},
mL(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.it(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
mK(a){return A.bh(A.l(a))},
jp(a){var t=A.iA(a)
return A.bh(t==null?A.a2(a):t)},
jk(a){var t
if(a instanceof A.bf)return A.mC(a.$r,a.b1())
t=a instanceof A.am?A.iA(a):null
if(t!=null)return t
if(u.dm.b(a))return J.kT(a).a
if(Array.isArray(a))return A.u(a)
return A.a2(a)},
bh(a){var t=a.r
return t==null?a.r=new A.is(a):t},
mC(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.a(r,0)
t=A.d0(v.typeUniverse,A.jk(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.kc(v.typeUniverse,t,A.jk(r[s]))}return A.d0(v.typeUniverse,t,a)},
aN(a){return A.bh(A.it(v.typeUniverse,a,!1))},
m8(a){var t=this
t.b=A.mq(t)
return t.b(a)},
mq(a){var t,s,r,q,p
if(a===u.K)return A.mh
if(A.bR(a))return A.ml
t=a.w
if(t===6)return A.m6
if(t===1)return A.kl
if(t===7)return A.mc
s=A.mp(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.bR)){a.f="$i"+r
if(r==="k")return A.mf
if(a===u.D)return A.me
return A.mk}}else if(t===10){q=A.mz(a.x,a.y)
p=q==null?A.kl:q
return p==null?A.kf(p):p}return A.m4},
mp(a){if(a.w===8){if(a===u.S)return A.kj
if(a===u.V||a===u.o)return A.mg
if(a===u.N)return A.mj
if(a===u.y)return A.ji}return null},
m7(a){var t=this,s=A.m3
if(A.bR(t))s=A.m_
else if(t===u.K)s=A.kf
else if(A.cd(t)){s=A.m5
if(t===u.gt)s=A.jg
else if(t===u.dk)s=A.d3
else if(t===u.fQ)s=A.lX
else if(t===u.cg)s=A.iw
else if(t===u.cD)s=A.lY
else if(t===u.an)s=A.lZ}else if(t===u.S)s=A.A
else if(t===u.N)s=A.v
else if(t===u.y)s=A.bO
else if(t===u.o)s=A.D
else if(t===u.V)s=A.a_
else if(t===u.D)s=A.dU
t.a=s
return t.a(a)},
m4(a){var t=this
if(a==null)return A.cd(t)
return A.kr(v.typeUniverse,A.mP(a,t),t)},
m6(a){if(a==null)return!0
return this.x.b(a)},
mk(a){var t,s=this
if(a==null)return A.cd(s)
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.bQ(a)[t]},
mf(a){var t,s=this
if(a==null)return A.cd(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.bQ(a)[t]},
me(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
kk(a){if(typeof a=="object"){if(a instanceof A.n)return u.D.b(a)
return!0}if(typeof a=="function")return!0
return!1},
m3(a){var t=this
if(a==null){if(A.cd(t))return a}else if(t.b(a))return a
throw A.a1(A.kg(a,t),new Error())},
m5(a){var t=this
if(a==null||t.b(a))return a
throw A.a1(A.kg(a,t),new Error())},
kg(a,b){return new A.c9("TypeError: "+A.k0(a,A.at(b,null)))},
jn(a,b,c,d){if(A.kr(v.typeUniverse,a,b))return a
throw A.a1(A.lM("The type argument '"+A.at(a,null)+"' is not a subtype of the type variable bound '"+A.at(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
k0(a,b){return A.dg(a)+": type '"+A.at(A.jk(a),null)+"' is not a subtype of type '"+b+"'"},
lM(a){return new A.c9("TypeError: "+a)},
aE(a,b){return new A.c9("TypeError: "+A.k0(a,b))},
mc(a){var t=this
return t.x.b(a)||A.j8(v.typeUniverse,t).b(a)},
mh(a){return a!=null},
kf(a){if(a!=null)return a
throw A.a1(A.aE(a,"Object"),new Error())},
ml(a){return!0},
m_(a){return a},
kl(a){return!1},
ji(a){return!0===a||!1===a},
bO(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a1(A.aE(a,"bool"),new Error())},
lX(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a1(A.aE(a,"bool?"),new Error())},
a_(a){if(typeof a=="number")return a
throw A.a1(A.aE(a,"double"),new Error())},
lY(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aE(a,"double?"),new Error())},
kj(a){return typeof a=="number"&&Math.floor(a)===a},
A(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a1(A.aE(a,"int"),new Error())},
jg(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a1(A.aE(a,"int?"),new Error())},
mg(a){return typeof a=="number"},
D(a){if(typeof a=="number")return a
throw A.a1(A.aE(a,"num"),new Error())},
iw(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aE(a,"num?"),new Error())},
mj(a){return typeof a=="string"},
v(a){if(typeof a=="string")return a
throw A.a1(A.aE(a,"String"),new Error())},
d3(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a1(A.aE(a,"String?"),new Error())},
dU(a){if(A.kk(a))return a
throw A.a1(A.aE(a,"JSObject"),new Error())},
lZ(a){if(a==null)return a
if(A.kk(a))return a
throw A.a1(A.aE(a,"JSObject?"),new Error())},
km(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.at(a[r],b)
return t},
mo(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.km(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.at(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
kh(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.d([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.p(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.a(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.at(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.at(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.at(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.at(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.at(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
at(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.at(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.at(a.x,b)+">"
if(m===8){q=A.mt(a.x)
p=a.y
return p.length>0?q+("<"+A.km(p,b)+">"):q}if(m===10)return A.mo(a,b)
if(m===11)return A.kh(a,b,null)
if(m===12)return A.kh(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
mt(a){var t=A.kz(a)
if(t!=null)return t
return"minified:"+a},
lV(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
lU(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.it(a,b,!1)
else if(typeof n=="number"){t=n
s=A.d_(a,5,"#")
r=A.iv(t)
for(q=0;q<t;++q)r[q]=s
p=A.cZ(a,b,r)
o[b]=p
return p}else return n},
lT(a,b){return A.kd(a.tR,b)},
lS(a,b){return A.kd(a.eT,b)},
it(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.kb(a,null,b,!1)
s.set(b,t)
return t},
d0(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.kb(a,b,c,!0)
r.set(c,s)
return s},
kc(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.je(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
kb(a,b,c,d){return A.lJ(A.lD(a,b,c,d))},
bp(a,b){b.a=A.m7
b.b=A.m8
return b},
d_(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aK(null,null)
t.w=b
t.as=c
s=A.bp(a,t)
a.eC.set(c,s)
return s},
k9(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.lQ(a,b,s,c)
a.eC.set(s,t)
return t},
lQ(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.bR(b))if(!(b===u.P||b===u.u))if(t!==6)s=t===7&&A.cd(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.aK(null,null)
r.w=6
r.x=b
r.as=c
return A.bp(a,r)},
k8(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.lO(a,b,s,c)
a.eC.set(s,t)
return t},
lO(a,b,c,d){var t,s
if(d){t=b.w
if(A.bR(b)||b===u.K)return b
else if(t===1)return A.cZ(a,"jF",[b])
else if(b===u.P||b===u.u)return u.eH}s=new A.aK(null,null)
s.w=7
s.x=b
s.as=c
return A.bp(a,s)},
lR(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aK(null,null)
t.w=13
t.x=b
t.as=r
s=A.bp(a,t)
a.eC.set(r,s)
return s},
cY(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
lN(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
cZ(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.cY(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aK(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bp(a,s)
a.eC.set(q,r)
return r},
je(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.cY(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aK(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bp(a,p)
a.eC.set(r,o)
return o},
ka(a,b,c){var t,s,r="+"+(b+"("+A.cY(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aK(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bp(a,t)
a.eC.set(r,s)
return s},
k7(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.cY(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.cY(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.lN(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aK(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bp(a,q)
a.eC.set(s,p)
return p},
jf(a,b,c,d){var t,s=b.as+("<"+A.cY(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.lP(a,b,c,s,d)
a.eC.set(s,t)
return t},
lP(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.iv(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.br(a,b,s,0)
n=A.cb(a,c,s,0)
return A.jf(a,o,n,c!==n)}}m=new A.aK(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bp(a,m)},
lD(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
lJ(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.lF(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.k3(a,s,m,l,!1)
else if(r===46)s=A.k3(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bL(a.u,a.e,l.pop()))
break
case 94:l.push(A.lR(a.u,l.pop()))
break
case 35:l.push(A.d_(a.u,5,"#"))
break
case 64:l.push(A.d_(a.u,2,"@"))
break
case 126:l.push(A.d_(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.lH(a,l)
break
case 38:A.lG(a,l)
break
case 63:q=a.u
l.push(A.k9(q,A.bL(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.k8(q,A.bL(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.lE(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.k4(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.lK(a.u,a.e,p)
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
return A.bL(a.u,a.e,n)},
lF(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
k3(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.lV(t,p.x)[q]
if(o==null)A.b3('No "'+q+'" in "'+A.ls(p)+'"')
d.push(A.d0(t,p,o))}else d.push(q)
return n},
lH(a,b){var t,s=a.u,r=A.k2(a,b),q=b.pop()
if(typeof q=="string")b.push(A.cZ(s,q,r))
else{t=A.bL(s,a.e,q)
switch(t.w){case 11:b.push(A.jf(s,t,r,a.n))
break
default:b.push(A.je(s,t,r))
break}}},
lE(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.k2(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bL(q,a.e,p)
r=new A.dP()
r.a=t
r.b=o
r.c=n
b.push(A.k7(q,s,r))
return
case-4:b.push(A.ka(q,b.pop(),t))
return
default:throw A.e(A.d8("Unexpected state under `()`: "+A.J(p)))}},
lG(a,b){var t=b.pop()
if(0===t){b.push(A.d_(a.u,1,"0&"))
return}if(1===t){b.push(A.d_(a.u,4,"1&"))
return}throw A.e(A.d8("Unexpected extended operation "+A.J(t)))},
k2(a,b){var t=b.splice(a.p)
A.k4(a.u,a.e,t)
a.p=b.pop()
return t},
bL(a,b,c){if(typeof c=="string")return A.cZ(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.lI(a,b,c)}else return c},
k4(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bL(a,b,c[t])},
lK(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bL(a,b,c[t])},
lI(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.e(A.d8("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.e(A.d8("Bad index "+c+" for "+b.q(0)))},
kr(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.a0(a,b,null,c,null)
s.set(c,t)}return t},
a0(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.bR(d))return!0
t=b.w
if(t===4)return!0
if(A.bR(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.a0(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.u){if(r===7)return A.a0(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.K){if(t===7)return A.a0(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.a0(a,b.x,c,d,e))return!1
return A.a0(a,A.j8(a,b),c,d,e)}if(t===6)return A.a0(a,q,c,d,e)&&A.a0(a,b.x,c,d,e)
if(r===7){if(A.a0(a,b,c,d.x,e))return!0
return A.a0(a,b,c,A.j8(a,d),e)}if(r===6)return A.a0(a,b,c,q,e)||A.a0(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.c)return!0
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
if(!A.a0(a,k,c,j,e)||!A.a0(a,j,e,k,c))return!1}return A.ki(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.ki(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.md(a,b,c,d,e)}if(p&&r===10)return A.mi(a,b,c,d,e)
return!1},
ki(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.a0(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.a0(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.a0(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.a0(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.a0(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
md(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.d0(a,b,s[p])
return A.ke(a,q,null,c,d.y,e)}return A.ke(a,b.y,null,c,d.y,e)},
ke(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.a0(a,b[t],d,e[t],f))return!1
return!0},
mi(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.a0(a,s[t],c,r[t],e))return!1
return!0},
cd(a){var t=a.w,s=!0
if(!(a===u.P||a===u.u))if(!A.bR(a))if(t!==6)s=t===7&&A.cd(a.x)
return s},
bR(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
kd(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
iv(a){return a>0?new Array(a):v.typeUniverse.sEA},
aK:function aK(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dP:function dP(){this.c=this.b=this.a=null},
is:function is(a){this.a=a},
dO:function dO(){},
c9:function c9(a){this.a=a},
k6(a,b,c){return 0},
aL:function aL(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aD:function aD(a,b){this.a=a
this.$ti=b},
l6(a,b){return new A.cM(a.i("@<0>").D(b).i("cM<1,2>"))},
k1(a,b){var t=a[b]
return t===a?null:t},
jc(a,b,c){if(c==null)a[b]=a
else a[b]=c},
jb(){var t=Object.create(null)
A.jc(t,"<non-identifier-key>",t)
delete t["<non-identifier-key>"]
return t},
jM(a,b){return new A.ba(a.i("@<0>").D(b).i("ba<1,2>"))},
au(a,b,c){return b.i("@<0>").D(c).i("jL<1,2>").a(A.mE(a,new A.ba(b.i("@<0>").D(c).i("ba<1,2>"))))},
j(a,b){return new A.ba(a.i("@<0>").D(b).i("ba<1,2>"))},
cs(a){return new A.b2(a.i("b2<0>"))},
bb(a){return new A.b2(a.i("b2<0>"))},
aJ(a,b){return b.i("jN<0>").a(A.mF(a,new A.b2(b.i("b2<0>"))))},
jd(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
cO(a,b,c){var t=new A.a6(a,b,c.i("a6<0>"))
t.c=a.e
return t},
jI(a,b){var t=J.x(a)
if(t.k())return t.gl()
return null},
j3(a,b,c){var t=A.jM(b,c)
a.L(0,new A.fP(t,b,c))
return t},
cr(a,b,c){var t=A.jM(b,c)
t.t(0,a)
return t},
j4(a,b){var t,s=A.cs(b)
for(t=J.x(a);t.k();)s.p(0,b.a(t.gl()))
return s},
c_(a,b){var t=A.cs(b)
t.t(0,a)
return t},
lk(a,b){var t=u.F
return B.d.F(t.a(a),t.a(b))},
j5(a){var t,s
if(A.jr(a))return"{...}"
t=new A.c5("")
try{s={}
B.a.p($.ay,a)
t.a+="{"
s.a=!0
a.L(0,new A.fR(s,t))
t.a+="}"}finally{if(0>=$.ay.length)return A.a($.ay,-1)
$.ay.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
ll(a){return 8},
lW(){throw A.e(A.aC("Cannot change an unmodifiable set"))},
cM:function cM(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
ih:function ih(a){this.a=a},
bI:function bI(a,b){this.a=a
this.$ti=b},
cN:function cN(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b2:function b2(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dS:function dS(a){this.a=a
this.b=null},
a6:function a6(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
fP:function fP(a,b,c){this.a=a
this.b=b
this.c=c},
B:function B(){},
H:function H(){},
fQ:function fQ(a){this.a=a},
fR:function fR(a,b){this.a=a
this.b=b},
cQ:function cQ(a,b){this.a=a
this.$ti=b},
cR:function cR(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
d1:function d1(){},
bB:function bB(){},
bH:function bH(a,b){this.a=a
this.$ti=b},
ct:function ct(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
cP:function cP(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
bd:function bd(){},
cX:function cX(){},
dT:function dT(){},
b1:function b1(a,b){this.a=a
this.$ti=b},
ca:function ca(){},
d2:function d2(){},
mn(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.ju(s)
r=A.dh(String(t))
throw A.e(r)}r=A.ix(q)
return r},
ix(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dQ(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.ix(a[t])
return a},
jK(a,b,c){return new A.cp(a,b)},
m1(a){return a.e5()},
lB(a,b){return new A.il(a,[],A.my())},
lC(a,b,c){var t,s=new A.c5(""),r=A.lB(s,b)
r.aQ(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dQ:function dQ(a,b){this.a=a
this.b=b
this.c=null},
ik:function ik(a){this.a=a},
dR:function dR(a){this.a=a},
db:function db(){},
dd:function dd(){},
cp:function cp(a,b){this.a=a
this.b=b},
ds:function ds(a,b){this.a=a
this.b=b},
f1:function f1(){},
f3:function f3(a){this.b=a},
f2:function f2(a){this.a=a},
im:function im(){},
io:function io(a,b){this.a=a
this.b=b},
il:function il(a,b,c){this.c=a
this.a=b
this.b=c},
ah(a,b,c,d){var t,s=c?J.j0(a,d):J.jJ(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
aa(a,b,c){var t,s=A.d([],c.i("y<0>"))
for(t=J.x(a);t.k();)B.a.p(s,c.a(t.gl()))
if(b)return s
s.$flags=1
return s},
r(a,b){var t,s
if(Array.isArray(a))return A.d(a.slice(0),b.i("y<0>"))
t=A.d([],b.i("y<0>"))
for(s=J.x(a);s.k();)B.a.p(t,s.gl())
return t},
aq(a,b){var t=A.aa(a,!1,b)
t.$flags=3
return t},
jV(a,b,c){var t=J.x(b)
if(!t.k())return a
if(c.length===0){do a+=A.J(t.gl())
while(t.k())}else{a+=A.J(t.gl())
while(t.k())a=a+c+A.J(t.gl())}return a},
df(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.e(A.ce(b,"name","No enum value with that name"))},
dg(a){if(typeof a=="number"||A.ji(a)||a==null)return J.bi(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jR(a)},
d8(a){return new A.d7(a)},
z(a,b){return new A.aO(!1,null,b,a)},
ce(a,b,c){return new A.aO(!0,a,b,c)},
lo(a,b){return new A.cC(null,null,!0,a,b,"Value not in range")},
aB(a,b,c,d,e){return new A.cC(b,c,!0,a,d,"Invalid value")},
c2(a,b,c){if(0>a||a>c)throw A.e(A.aB(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.aB(b,a,c,"end",null))
return b}return c},
c1(a,b){if(a<0)throw A.e(A.aB(a,0,null,b,null))
return a},
eY(a,b,c,d,e){return new A.dj(b,!0,a,e,"Index out of range")},
jG(a,b,c){if(0>a||a>=b)throw A.e(A.eY(a,b,c,null,"index"))
return a},
aC(a){return new A.cH(a)},
jX(a){return new A.dL(a)},
c4(a){return new A.bG(a)},
Q(a){return new A.dc(a)},
dh(a){return new A.b7(a)},
la(a,b){if(a<=0)return new A.ck(b.i("ck<0>"))
if(!b.i("0(c)").b(A.kp()))throw A.e(A.z("Generator must be supplied or element type must allow integers","generator"))
return new A.cL(a,A.kp(),b.i("cL<0>"))},
lb(a,b,c){var t,s
if(A.jr(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.d([],u.s)
B.a.p($.ay,a)
try{A.mm(a,t)}finally{if(0>=$.ay.length)return A.a($.ay,-1)
$.ay.pop()}s=A.jV(b,u.U.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
eZ(a,b,c){var t,s
if(A.jr(a))return b+"..."+c
t=new A.c5(b)
B.a.p($.ay,a)
try{s=t
s.a=A.jV(s.a,a,", ")}finally{if(0>=$.ay.length)return A.a($.ay,-1)
$.ay.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
lz(a){return A.A(a)},
mm(a,b){var t,s,r,q,p,o,n,m=a.gn(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.J(m.gl())
B.a.p(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gl();++k
if(!m.k()){if(k<=4){B.a.p(b,A.J(q))
return}s=A.J(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gl();++k
for(;m.k();q=p,p=o){o=m.gl();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.p(b,"...")
return}}r=A.J(q)
s=A.J(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.p(b,n)
B.a.p(b,r)
B.a.p(b,s)},
jO(a,b,c,d,e){return new A.bu(a,b.i("@<0>").D(c).D(d).D(e).i("bu<1,2,3,4>"))},
cB(a,b,c,d){var t
if(B.i===c){t=J.av(a)
b=J.av(b)
return A.j9(A.bn(A.bn($.iV(),t),b))}if(B.i===d){t=J.av(a)
b=J.av(b)
c=J.av(c)
return A.j9(A.bn(A.bn(A.bn($.iV(),t),b),c))}t=J.av(a)
b=J.av(b)
c=J.av(c)
d=J.av(d)
d=A.j9(A.bn(A.bn(A.bn(A.bn($.iV(),t),b),c),d))
return d},
i4(a,b){return new A.b1(A.c_(a,b),b.i("b1<0>"))},
dN:function dN(){},
V:function V(){},
d7:function d7(a){this.a=a},
cG:function cG(){},
aO:function aO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cC:function cC(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dj:function dj(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cH:function cH(a){this.a=a},
dL:function dL(a){this.a=a},
bG:function bG(a){this.a=a},
dc:function dc(a){this.a=a},
cF:function cF(){},
ig:function ig(a){this.a=a},
b7:function b7(a){this.a=a},
i:function i(){},
cL:function cL(a,b,c){this.a=a
this.b=b
this.$ti=c},
E:function E(a,b,c){this.a=a
this.b=b
this.$ti=c},
bD:function bD(){},
n:function n(){},
c5:function c5(a){this.a=a},
cD(a,b){var t=a.a,s=b.a,r=a.b,q=b.b
return new A.m(Math.min(t,s),Math.min(r,q),Math.max(t,s),Math.max(r,q))},
hE(a,b,c){var t=a.a-c/2,s=a.b-b/2
return new A.m(t,s,t+c,s+b)},
b:function b(a,b){this.a=a
this.b=b},
ai:function ai(a,b){this.a=a
this.b=b},
m:function m(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
de(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=u.N,a4=A.r(a8,a3),a5=A.j4(a4,A.u(a4).c)
if(a5.a!==a4.length||B.a.J(a4,new A.en()))throw A.e(A.z("Node IDs must be nonempty and unique.",a2))
t=u.b
s=A.d([],t)
for(r=J.x(a6),q=u.H;r.k();){p=r.gl()
o=p.a
n=p.b
m=p.c
l=p.d
k=p.e
j=p.f
i=A.aa(p.r,!1,q)
i.$flags=3
s.push(new A.L(o,n,m,l,k,j,i))}h=A.bb(a3)
r=u._
q=A.j(a3,r)
for(p=a4.length,g=0;o=a4.length,g<o;a4.length===p||(0,A.q)(a4),++g)q.j(0,a4[g],A.d([],t))
p=A.j(a3,r)
for(g=0;g<a4.length;a4.length===o||(0,A.q)(a4),++g)p.j(0,a4[g],A.d([],t))
for(t=s.length,g=0;g<s.length;s.length===t||(0,A.q)(s),++g){f=s[g]
if(B.a.J(f.r,new A.eo()))throw A.e(A.z("Invalid edge waypoint",a2))
o=f.a
if(o.length===0||!h.p(0,o))throw A.e(A.z("Edge IDs must be nonempty and unique: "+o,a2))
n=f.b
if(!a5.A(0,n)||!a5.A(0,f.c))throw A.e(A.z("Edge "+o+" refers to an unknown endpoint.",a2))
o=p.h(0,n)
o.toString
J.bT(o,f)
o=q.h(0,f.c)
o.toString
J.bT(o,f)}t=u.R
e=A.r(a7,t)
d=A.bb(a3)
c=A.bb(a3)
for(o=e.length,g=0;n=e.length,g<n;e.length===o||(0,A.q)(e),++g){b=e[g]
n=b.a
if(n.length===0||!d.p(0,n)||a5.A(0,n))throw A.e(A.z("Groups require unique IDs distinct from node IDs.",a2))
for(n=b.e.a,m=A.l(n),l=new A.a6(n,n.r,m.i("a6<1>")),l.c=n.e,m=m.c;l.k();){n=l.d
if(n==null)n=m.a(n)
if(!a5.A(0,n)||!c.p(0,n))throw A.e(A.z("Group membership must reference existing nodes in only one group.",a2))}}o=A.j(a3,t)
for(g=0;m=e.length,g<m;e.length===n||(0,A.q)(e),++g){a=e[g]
o.j(0,a.a,a)}for(g=0;g<e.length;e.length===m||(0,A.q)(e),++g){b=e[g]
a0=b.c
if(a0!=null&&!o.B(a0))throw A.e(A.z("Unknown parent group",a2))
a1=A.aJ([b.a],a3)
while(a0!=null){if(!a1.p(0,a0))throw A.e(A.z("Cyclic group hierarchy",a2))
a0=o.h(0,a0).c}if(b.e.gm(0)===0&&!B.a.J(e,new A.ep(b)))throw A.e(A.z("Empty group",a2))}t=A.aq(e,t)
o=u.A
return new A.em(A.aq(a4,a3),A.aq(s,u.p),t,A.af(q.aB(0,new A.eq(),o,o),a3,r),A.af(p.aB(0,new A.er(),o,o),a3,r))},
L:function L(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
a8:function a8(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
em:function em(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
en:function en(){},
eo:function eo(){},
ep:function ep(a){this.a=a},
eq:function eq(){},
er:function er(){},
ex:function ex(a){this.a=a},
ey:function ey(a){this.a=a},
es:function es(a,b){this.a=a
this.b=b},
et:function et(){},
eu:function eu(a,b){this.a=a
this.b=b},
ev:function ev(){},
ew:function ew(a,b){this.a=a
this.b=b},
cq(a,b,c,d,e,f){var t,s,r,q=u.A
q=A.j(q,q)
for(t=e.gu(),t=t.gn(t);t.k();){s=t.gl()
r=s.a
s=s.b
q.j(0,r,new A.ai(s.a,s.b))}q=new A.fM(a,A.af(q,u.N,u.Y),c,b,f,d)
q.cj(a,b,c,d,e,f)
return q},
aA(a,b,c,d,e,f){var t,s=u.N,r=u.z,q=A.af(d,s,r),p=A.af(e,s,u.H),o=A.i4(b,s)
s=A.aq(a,s)
t=A.r(d.gI(),r)
return new A.bA(c,p,B.a.U(t,A.lj(e,f),new A.fN(),r),q,o,s)},
lj(a,b){var t,s,r,q,p,o,n,m,l
if(a.gv(a))return B.U
for(t=a.gu(),t=t.gn(t),s=0,r=0,q=0,p=0;t.k();){o=t.gl()
n=o.b
o=b.h(0,o.a)
o.toString
m=n.a
if(!isFinite(m)||!isFinite(n.b))throw A.e(A.c4("Layout produced non-finite coordinates."))
s=Math.min(s,m)
l=n.b
r=Math.min(r,l)
q=Math.max(q,m+o.a)
p=Math.max(p,l+o.b)}return new A.m(s,r,q,p)},
aT:function aT(a,b){this.a=a
this.b=b},
bl:function bl(a,b,c){this.c=a
this.a=b
this.b=c},
fM:function fM(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bA:function bA(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fN:function fN(){},
a9:function a9(){},
ez:function ez(a,b){this.a=a
this.b=b},
aP:function aP(){},
ee:function ee(){},
bV:function bV(a,b){this.a=a
this.b=b},
az:function az(a,b){this.a=a
this.b=b},
fl:function fl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aQ:function aQ(a,b){this.a=a
this.b=b},
ef:function ef(){},
el:function el(a){this.a=a},
eg:function eg(a){this.a=a},
ej:function ej(a){this.a=a},
ek:function ek(a,b){this.a=a
this.b=b},
eh:function eh(a,b,c){this.a=a
this.b=b
this.c=c},
ei:function ei(a){this.a=a},
aR:function aR(a,b,c){this.a=a
this.b=b
this.c=c},
eA:function eA(){},
eE:function eE(a,b,c){this.a=a
this.b=b
this.c=c},
eC:function eC(){},
eD:function eD(){},
eB:function eB(a,b){this.a=a
this.b=b},
jY(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=J.a7(a),f=A.cD(g.gC(a).b,g.gC(a).b)
for(t=g.gn(a),s=B.z;t.k();){r=t.gl().b
f=f.aw(A.cD(r,r))
s=new A.b(s.a+r.a,s.b+r.b)}q=s.bg(0,g.gm(a))
if(g.gm(a)<=8||b>=40||Math.max(f.c-f.a,f.d-f.b)<0.000001)return new A.cI(f,q,g.gm(a),a,null)
p=f.gW()
o=J.dp(4,u.fN)
for(t=u.d2,n=0;n<4;++n)o[n]=A.d([],t)
for(t=g.gn(a),r=p.b,m=p.a;t.k();){l=t.gl()
k=l.b
j=k.a>=m?1:0
B.a.p(o[j+(k.b>=r?2:0)],l)}g=g.gm(a)
t=A.d([],u.gf)
for(r=b+1,i=0;i<4;++i){h=o[i]
if(B.a.gaz(h))t.push(A.jY(h,r))}return new A.cI(f,q,g,null,t)},
eF:function eF(a){this.a=a
this.b=0},
cI:function cI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hp:function hp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hq:function hq(a,b){this.a=a
this.b=b},
aS:function aS(a,b){this.a=a
this.b=b},
eJ:function eJ(a){this.a=a},
eG:function eG(){},
eH:function eH(a){this.a=a},
eI:function eI(a){this.a=a},
aU:function aU(a,b,c){this.a=a
this.b=b
this.c=c},
eS:function eS(a){this.a=a},
eR:function eR(a){this.a=a},
eT:function eT(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eU:function eU(a,b){this.a=a
this.b=b},
eV:function eV(a){this.a=a},
eW:function eW(a){this.a=a},
eX:function eX(a){this.a=a},
lg(a,b,c,d,e,f){var t,s,r,q,p=c.length,o=u.L,n=J.dp(p,o)
for(t=u.Z,s=0;s<p;++s)n[s]=A.d([],t)
r=J.dp(p,o)
for(q=0;q<p;++q)r[q]=A.d([],t)
o=new A.f5(e,c,a,f,n,r,B.an,new Int32Array(p))
o.ci(a,b,c,d,e,f)
return o},
f5:function f5(a,b,c,d,e,f,g,h){var _=this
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
f7:function f7(a,b){this.a=a
this.b=b},
f6:function f6(a,b,c){this.a=a
this.b=b
this.c=c},
bz:function bz(a,b){this.a=a
this.b=b},
aH:function aH(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
f9:function f9(a){this.a=a},
fa:function fa(){},
fb:function fb(){},
fc:function fc(a){this.a=a},
ff:function ff(a){this.a=a},
fg:function fg(a){this.a=a},
fd:function fd(a){this.a=a},
fe:function fe(a){this.a=a},
f8:function f8(a){this.a=a},
fh:function fh(a,b){this.a=a
this.b=b},
fi:function fi(){},
fj:function fj(a){this.a=a},
fk:function fk(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aX:function aX(a){this.a=a},
hu:function hu(){},
hv:function hv(a){this.a=a},
hw:function hw(a){this.a=a},
hx:function hx(a){this.a=a},
hy:function hy(){},
ht:function ht(a){this.a=a},
hz:function hz(){},
hA:function hA(a){this.a=a},
hC:function hC(){},
hD:function hD(){},
hB:function hB(a,b){this.a=a
this.b=b},
aY:function aY(a,b,c){this.a=a
this.b=b
this.c=c},
hF:function hF(a,b,c){this.a=a
this.b=b
this.c=c},
aZ:function aZ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hK:function hK(){},
hH:function hH(a,b){this.a=a
this.b=b},
hI:function hI(a,b){this.a=a
this.b=b},
hJ:function hJ(){},
hR:function hR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hS:function hS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hL:function hL(a){this.a=a},
hM:function hM(a){this.a=a},
hN:function hN(){},
hO:function hO(a){this.a=a},
hP:function hP(){},
hQ:function hQ(a,b){this.a=a
this.b=b},
hG:function hG(a,b){this.a=a
this.b=b},
lp(a,b,c,d,e,f){var t,s,r,q,p,o=u.N,n=A.af(f,o,u.e),m=u.A
m=A.j(m,m)
for(t=new A.W(d,A.l(d).i("W<1,2>")).gn(0),s=u.Y;t.k();){r=t.d
q=r.a
p=A.aa(r.b,!1,s)
p.$flags=3
m.j(0,q,p)}return new A.b_(a,b,e,n,A.af(m,o,u.dx),c)},
bE:function bE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i2:function i2(){},
c3:function c3(a,b){this.a=a
this.b=b},
b_:function b_(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hU:function hU(){},
hZ:function hZ(a,b){this.a=a
this.b=b},
i_:function i_(a,b){this.a=a
this.b=b},
hV:function hV(){},
hW:function hW(){},
hX:function hX(a){this.a=a},
hY:function hY(a,b,c){this.a=a
this.b=b
this.c=c},
b0:function b0(a){this.a=a},
i5:function i5(){},
i6:function i6(){},
i7:function i7(a){this.a=a},
i8:function i8(a){this.a=a},
i9:function i9(a){this.a=a},
mW(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c8.gE(),b5=A.r(b4,A.l(b4).i("i.E"))
B.a.V(b5)
b4=u.N
t=A.j(b4,u.cC)
for(s=b5.length,r=0;q=b5.length,r<q;b5.length===s||(0,A.q)(b5),++r){p=b5[r]
q=c6.h(0,p)
q.toString
o=c7.h(0,p)
o.toString
t.j(0,p,b6.dh(b7,c4.gaP(),b8,c5,c2,q,o))}s=u.i
o=A.j(b4,s)
for(n=u.H,r=0;r<b5.length;b5.length===q||(0,A.q)(b5),++r){p=b5[r]
m=A.r(t.h(0,p).a,n)
B.a.t(m,t.h(0,p).b)
o.j(0,p,m)}q=u.g
l=A.d([],q)
for(k=0;k<o.h(0,B.a.gC(b5)).length;++k){m=o.h(0,B.a.gC(b5))
if(!(k<m.length))return A.a(m,k)
j=m[k]
if(!B.a.R(b5,new A.iQ(o,k,j)))break
B.a.p(l,j)}i=c1===B.c||c1===B.e
if(l.length!==0)h=B.a.gG(l)
else{g=c8.gI().R(0,new A.iR(i,c2))
m=c4.gaP()
f=m*(g?-1:1)
e=c2.ac(0,i?new A.b(0,f):new A.b(f,0))
m=c2.a
d=e.a-m
c=c2.b
b=e.b-c
a=1
for(;;){if(!(a>=0.00390625)){h=c2
break}j=new A.b(m+d*a,c+b*a)
if(B.a.R(b5,new A.iS(c2,j,b9,t))){h=j
break}a/=2}}m=A.hE(c2,0,0)
d=A.hE(h,0,0)
c=u.z
b=A.r(b9,c)
B.a.t(b,t.h(0,B.a.gC(b5)).c)
a0=l.length
a0=a0===0?B.h:A.dJ(l,0,A.jl(a0-1,"count",u.S),n).ao(0)
a1=c2.K(0,h)?A.d([c2,h],q):c4.a2(new A.an(m,d,c1,!1,!1,0,0,1,0,1,c2,h,b,c0,a0)).a
m=A.j(b4,u.j)
for(d=b5.length,b=h.a,a0=h.b,a2=b+0,a3=a0+0,r=0;r<b5.length;b5.length===d||(0,A.q)(b5),++r){p=b5[r]
a4=c8.h(0,p)
a4.toString
a5=c7.h(0,p)
a6=A.r(b9,c)
B.a.t(a6,t.h(0,p).c)
a7=o.h(0,p)
a7.toString
a8=l.length
a9=A.u(a7)
b0=new A.Y(a7,a8,b3,a9.i("Y<1>"))
b0.a9(a7,a8,b3,a9.c)
b0=b0.ao(0)
a7=A.r(c0,s)
a7.push(a1)
m.j(0,p,new A.an(new A.m(b,a0,a2,a3),a4,c1,!1,!1,0,0,1,0,1,h,a5,a6,a7,b0))}b1=c4.aD(m)
o=A.j(b4,s)
for(m=b5.length,r=0;r<b5.length;b5.length===m||(0,A.q)(b5),++r){p=b5[r]
d=A.r(a1,n)
c=b1.h(0,p).a
b=A.u(c)
a0=new A.Y(c,1,b3,b.i("Y<1>"))
a0.a9(c,1,b3,b.c)
B.a.t(d,a0)
o.j(0,p,d)}b2=B.a.R(b5,new A.iT(b1,o,b9,t))
t=A.d([h,h],q)
s=A.j(b4,s)
for(b4=b5.length,r=0;r<b5.length;b5.length===b4||(0,A.q)(b5),++r){p=b5[r]
s.j(0,p,b1.h(0,p).a)}return A.iZ(b2,s,t,o,a1)},
iQ:function iQ(a,b,c){this.a=a
this.b=b
this.c=c},
iR:function iR(a,b){this.a=a
this.b=b},
iS:function iS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iT:function iT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iY:function iY(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
iZ(a,b,c,d,e){var t,s,r,q,p,o,n=u.H,m=A.aq(e,n),l=A.aq(c,n),k=u.A,j=A.j(k,k)
for(t=new A.W(b,A.l(b).i("W<1,2>")).gn(0);t.k();){s=t.d
r=s.a
q=A.aa(s.b,!1,n)
q.$flags=3
j.j(0,r,q)}t=u.N
r=u.i
j=A.af(j,t,r)
k=A.j(k,k)
for(p=new A.W(d,A.l(d).i("W<1,2>")).gn(0);p.k();){s=p.d
o=s.a
q=A.aa(s.b,!1,n)
q.$flags=3
k.j(0,o,q)}return new A.dZ(m,l,j,A.af(k,t,r),a)},
dZ:function dZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
e_:function e_(a,b){this.a=a
this.b=b},
e1:function e1(a,b){this.a=a
this.b=b},
e6:function e6(a){this.a=a},
eb:function eb(a){this.a=a},
e2:function e2(a){this.a=a},
e4:function e4(a){this.a=a},
e7:function e7(a){this.a=a},
ea:function ea(a){this.a=a},
e8:function e8(a){this.a=a},
e5:function e5(a){this.a=a},
e0:function e0(a){this.a=a},
e9:function e9(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
e3:function e3(a){this.a=a},
jj(a){var t,s,r,q=a.a
if(q.a===0)return A.bj(B.p)
t=a.gC(0).at
for(q=new A.a5(q,q.r,q.e,a.$ti.i("a5<1>")),s=J.a7(t);q.k();){r=q.d.at
if(r!==t)r=J.kS(r)||s.gaz(t)
else r=!1
if(r)return null}return t instanceof A.ax?t:A.bj(t)},
ln(a,b,c){var t,s,r,q,p=a.c,o=p===B.c||p===B.e,n=o?c.a-b.a:c.b-b.b
if(n===0)return new A.P(b,c)
p=new A.fU(o)
t=new A.fV(o)
s=new A.fT(a)
if(a.w===1){r=p.$1(a.a)
if(typeof r!=="number")return A.aF(r)
r=Math.abs(n)<=r}else r=!1
if(r){q=t.$2(b,c)
if(s.$2(q,c))return new A.P(q,c)}if(a.y===1){p=p.$1(a.b)
if(typeof p!=="number")return A.aF(p)
p=Math.abs(n)<=p}else p=!1
if(p){q=t.$2(c,b)
if(s.$2(b,q))return new A.P(b,q)}return new A.P(b,c)},
h0(a,b){var t,s,r,q=a.length
for(t=q,s=0;s<t;){r=s+t>>>1
if(!(r<q))return A.a(a,r)
if(a[r]<b)s=r+1
else t=r}return s},
jP(a,b,c){var t,s,r=A.d([],u.n)
for(t=J.x(a);t.k();){s=t.gl()
if(c){if(b>s.b&&b<s.d){B.a.p(r,s.a)
B.a.p(r,s.c)}}else if(b>s.a&&b<s.c){B.a.p(r,s.b)
B.a.p(r,s.d)}}return new Float64Array(A.d4(r))},
k5(){var t,s,r,q=new Float64Array(192)
B.f.c1(q,0,192,1/0)
t=new Float64Array(192)
s=new Uint8Array(192)
r=new Float64Array(128)
B.f.c1(r,0,128,0/0)
return new A.bN(q,t,s,r)},
lL(){return A.k5()},
jZ(a,b){var t=new A.cJ(b)
t.ck(a,b)
return t},
k_(a,b,c){var t,s,r,q=a.length,p=q>>>2
for(t=0;t<p;){s=t+p>>>1
r=s*4+b
if(!(r<q))return A.a(a,r)
if(a[r]<c)t=s+1
else p=s}return t*4},
iy(a,b){var t
switch(b.a){case 0:t=a.gcW()
break
case 1:t=a.gbW()
break
case 2:t=a.gdn()
break
case 3:t=a.gcT()
break
default:t=null}return t},
d5(a,b,c,d){var t,s,r=c?a.r:a.x,q=c?a.w:a.y,p=d?(r+1)/(q+1):0.5,o=a.c,n=o===B.c||o===B.e
o=a.b
t=a.a
s=c!==(n?o.gW().b<t.gW().b:o.gW().a<t.gW().a)
if(n){o=b.a
t=s?b.d:b.b
t=new A.b(o+(b.c-o)*p,t)
o=t}else{o=s?b.c:b.a
t=b.b
t=new A.b(o,t+(b.d-t)*p)
o=t}return o},
bP(a,b,c,d){var t,s,r,q,p,o
if(b.gv(0)){t=d?1:-1
return c===B.c||c===B.e?new A.b(0,t):new A.b(t,0)}s=a.a
r=a.b
q=[Math.abs(s-b.a),Math.abs(s-b.c),Math.abs(r-b.b),Math.abs(r-b.d)]
for(p=0,o=1;o<4;++o){s=q[o]
if(!(p>=0&&p<4))return A.a(q,p)
if(s<q[p])p=o}s=[B.au,B.at,B.as,B.ar]
if(!(p>=0&&p<4))return A.a(s,p)
return s[p]},
bc:function bc(a,b){this.a=a
this.b=b},
an:function an(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Z:function Z(a,b){this.a=a
this.b=b},
bv:function bv(){},
dI:function dI(a){this.a=a},
c0:function c0(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
hj:function hj(){},
hl:function hl(a){this.a=a},
hm:function hm(a){this.a=a},
hk:function hk(){},
fZ:function fZ(){},
h_:function h_(){},
fY:function fY(a){this.a=a},
h1:function h1(){},
h2:function h2(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
hg:function hg(a){this.a=a},
hh:function hh(a){this.a=a},
hi:function hi(a,b){this.a=a
this.b=b},
fX:function fX(){},
hf:function hf(a){this.a=a},
fU:function fU(a){this.a=a},
fV:function fV(a){this.a=a},
fT:function fT(a){this.a=a},
hn:function hn(){},
ho:function ho(){},
h7:function h7(a,b){this.a=a
this.b=b},
h5:function h5(a){this.a=a},
h3:function h3(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
h4:function h4(a,b){this.a=a
this.b=b},
h6:function h6(a){this.a=a},
he:function he(a){this.a=a},
ha:function ha(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hb:function hb(a,b,c){this.a=a
this.b=b
this.c=c},
hc:function hc(){},
hd:function hd(){},
h9:function h9(a,b,c){this.a=a
this.b=b
this.c=c},
h8:function h8(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
fW:function fW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ir:function ir(a,b){this.a=a
this.b=b},
bN:function bN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ip:function ip(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
bM:function bM(a){this.a=a
this.b=!1},
cJ:function cJ(a){var _=this
_.a=a
_.d=_.c=_.b=$},
id:function id(a){this.a=a},
ie:function ie(a,b){this.a=a
this.b=b},
ic:function ic(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
mU(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a7.a<2)return null
t=A.l(a7)
s=t.i("C<2>")
r=u.V
q=s.i("h(i.E)")
p=s.i("i.E")
o=A.aW(new A.C(a7,s),q.a(new A.iL()),p,r).X(0,B.C)
n=A.aW(new A.C(a7,s),q.a(new A.iM()),p,r).X(0,B.o)
if(n<=o)return null
m=Math.min(a6,(n-o)/2)
l=(o+n)/2
for(s=A.aJ([m,m/2,0],r),s=A.cO(s,s.r,s.$ti.c),t=t.i("ap<1,2>"),q=u.g,p=u.N,k=u.i,j=u.n,i=s.$ti.c;s.k();){h=s.d
if(h==null)h=i.a(h)
g=o+h
f=n-h
e=A.aJ([l,g,f],r)
for(d=a8.length,c=0;c<a8.length;a8.length===d||(0,A.q)(a8),++c){b=a8[c]
e.t(0,A.d([b.a-h,b.c+h],j))}h=e.$ti
d=h.i("F<1>")
a=A.r(new A.F(e,h.i("p(1)").a(new A.iN(g,f)),d),d.i("i.E"))
B.a.P(a,new A.iO(l))
for(h=a.length,c=0;c<a.length;a.length===h||(0,A.q)(a),++c){a0=a[c]
d=A.j(p,k)
for(a1=new A.ap(a7,a7.r,a7.e,t);a1.k();){a2=a1.d
a3=a2.a
a4=a2.b
a5=a4.a
a4=a4.b
d.j(0,a3,A.d([a5,new A.b(a0,a5.b),new A.b(a0,a4.b),a4],q))}if(new A.C(d,d.$ti.i("C<2>")).R(0,new A.iP(a8)))return d}}return null},
iL:function iL(){},
iM:function iM(){},
iN:function iN(a,b){this.a=a
this.b=b},
iO:function iO(a){this.a=a},
iP:function iP(a){this.a=a},
di:function di(a,b,c){this.a=a
this.b=b
this.c=c},
eK:function eK(a,b){this.a=a
this.b=b},
eL:function eL(a,b){this.a=a
this.b=b},
eM:function eM(a){this.a=a},
eN:function eN(a,b){this.a=a
this.b=b},
eO:function eO(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eQ:function eQ(){},
eP:function eP(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bj(a){var t=A.d([],u.t),s=A.d([],u.B)
t=new A.ax(null,0,0,0,t,s,new Float64Array(32))
J.kQ(u.m.a(a),t.gaM(t))
return t},
dt(a){var t=A.d([],u.t),s=A.d([],u.B),r=new Float64Array(32)
return new A.ax(a,a.b+a.e.length,a.c+a.w,a.d+a.x,t,s,r)},
ax:function ax(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.x=_.w=0},
f4:function f4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dC:function dC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hr:function hr(a){this.a=a},
hs:function hs(a){this.a=a},
a3(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=J.a7(a0)
if(a.J(a0,new A.iJ()))return!1
for(t=1;t<a.gm(a0);++t){s=a.h(a0,t-1)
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
for(i=a1.length,p-=q,l-=m,h=0;h<a1.length;a1.length===i||(0,A.q)(a1),++h){g=a1[h]
f={}
e=g.c
d=!0
if(!(e<=o)){c=g.a
if(!(c>=n)){b=g.d
if(!(b<=k)){d=g.b
d=d>=j||e-c<=0||b-d<=0}}}if(d)continue
f.a=0
f.b=1
d=new A.iK(f)
if(d.$4(q,p,g.a,e)&&d.$4(m,l,g.b,g.d)&&f.a<f.b)return!1}}return!0},
iJ:function iJ(){},
iK:function iK(a){this.a=a},
aM(a){var t,s,r,q,p,o,n,m,l=A.d([],u.g)
for(t=J.x(a);t.k();){s=t.gl()
if(l.length!==0){r=B.a.gG(l)
r=r.a===s.a&&r.b===s.b}else r=!1
if(r)continue
for(r=s.a,q=s.b;l.length>1;){p=B.a.gG(l)
o=l.length
n=o-2
if(!(n>=0))return A.a(l,n)
n=l[n]
o=p.a-n.a
n=p.b-n.b
p=B.a.gG(l)
m=r-p.a
p=q-p.b
if(Math.abs(o*p-n*m)>1e-7||o*m+n*p<=0)break
if(0>=l.length)return A.a(l,-1)
l.pop()}B.a.p(l,s)}return l},
jU(a){var t=new A.as(A.aM(a))
t.Y(a)
return t},
hT:function hT(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
as:function as(a){var _=this
_.a=a
_.c=_.b=1/0
_.e=_.d=-1/0
_.r=_.f=0},
mS(){return A.mY()},
mY(){var t,s=A.dU(v.G.self),r=new A.iU()
if(typeof r=="function")A.b3(A.z("Attempting to rewrap a JS function.",null))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.m0,r)
t[$.jv()]=r
s.onmessage=t},
iU:function iU(){},
li(){var t=new A.fm(A.j(u.N,u.h1))
t.a1(new A.S("reflected",new A.fo(t),new A.fp(t),u.gF),u.aA)
t.a1(new A.S("tree",new A.fq(),new A.fB(),u.gD),u.g2)
t.a1(new A.S("layered",new A.fD(),new A.fE(),u.g9),u.dU)
t.a1(new A.S("circular",new A.fF(),new A.fG(),u.ea),u.bA)
t.a1(new A.S("radial",new A.fH(),new A.fI(),u.h8),u.c5)
t.a1(new A.S("force",new A.fJ(),new A.fr(),u.bd),u.cz)
t.a1(new A.S("family",new A.fs(),new A.ft(),u.cy),u.gV)
t.a1(new A.S("grouped",new A.fu(t),new A.fv(t),u.ar),u.aH)
t.a1(new A.S("constrained",new A.fw(t,new A.fn()),new A.fx(t,new A.fK()),u.fb),u.fS)
t.a1(new A.S("routing",new A.fy(t),new A.fz(t),u.bq),u.bk)
t.a1(new A.S("regional",new A.fA(t),new A.fC(t),u.fT),u.bf)
return t},
S:function S(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
fm:function fm(a){this.a=a},
fL:function fL(a){this.a=a},
fo:function fo(a){this.a=a},
fp:function fp(a){this.a=a},
fq:function fq(){},
fB:function fB(){},
fD:function fD(){},
fE:function fE(){},
fF:function fF(){},
fG:function fG(){},
fH:function fH(){},
fI:function fI(){},
fJ:function fJ(){},
fr:function fr(){},
fs:function fs(){},
ft:function ft(){},
fu:function fu(a){this.a=a},
fv:function fv(a){this.a=a},
fn:function fn(){},
fK:function fK(){},
fw:function fw(a,b){this.a=a
this.b=b},
fx:function fx(a,b){this.a=a
this.b=b},
fy:function fy(a){this.a=a},
fz:function fz(a){this.a=a},
fA:function fA(a){this.a=a},
fC:function fC(a){this.a=a},
lq(a){u.H.a(a)
return A.d([a.a,a.b],u.n)},
i0(a){var t=J.K(a),s=A.D(t.h(a,0))
t=A.D(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.e(B.aa)
return new A.b(s,t)},
j6(a){var t,s=J.K(a),r=A.D(s.h(a,0)),q=A.D(s.h(a,1)),p=A.D(s.h(a,2))
s=A.D(s.h(a,3))
t=new A.m(r,q,p,s)
if(!t.gc4(0)||p-r<0||s-q<0)throw A.e(B.a9)
return t},
j7(a){var t,s,r,q,p,o,n,m,l,k="distributePorts",j="clearance",i="feedbackSide",h=new A.i1(a)
switch(a.h(0,"type")){case"straight":return new A.dI(A.bO(a.h(0,k)))
case"polyline":return new A.dC(h.$1(j),A.A(a.h(0,"maxVertices")),A.A(a.h(0,"maxVisibilityTests")),u.fu.a(A.j7(u.f.a(a.h(0,"fallback")))))
case"orthogonal":t=h.$1(j)
s=A.A(a.h(0,"searchLimit"))
r=h.$1("bendPenalty")
q=h.$1("crossingPenalty")
p=h.$1("contactPenalty")
o=h.$1("overlapPenalty")
n=h.$1("edgeSeparation")
m=h.$1("parallelSpacing")
h=h.$1("loopExtent")
l=a.h(0,i)==null?null:A.df(B.L,A.v(a.h(0,i)),u.f0)
return new A.c0(t,s,r,q,o,n,p,m,h,l,A.df(B.L,A.v(a.h(0,"selfLoopSide")),u.f0),A.bO(a.h(0,k)),A.bO(a.h(0,"coordinateSharedPorts")),A.A(a.h(0,"optimizationPasses")),A.A(a.h(0,"optimizationBudget")),A.A(a.h(0,"optimizationEdgeLimit")),A.A(a.h(0,"optimizationSegmentLimit")))
default:throw A.e(A.dh("Unknown worker router "+A.J(a.h(0,"type"))))}},
lr(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2="sourcePort",b3="targetPort"
if(!J.a4(b4.h(0,"version"),1)||!J.a4(b4.h(0,"operation"),"routing"))throw A.e(B.a7)
t=A.d([],u.fn)
for(s=u.U,r=J.x(s.a(b4.h(0,"obstacleSets"))),q=u.T;r.k();){p=r.gl()
o=A.d([],q)
for(n=J.x(s.a(p));n.k();)o.push(A.j6(n.gl()))
t.push(o)}r=u.N
m=A.j(r,u.j)
for(q=u.f,o=q.a(b4.h(0,"requests")).gu(),o=o.gn(o),n=u.g,l=u.t,k=u.ds;o.k();){j=o.gl()
i=q.a(j.b)
j=A.v(j.a)
h=A.j6(i.h(0,"source"))
g=A.j6(i.h(0,"target"))
f=A.df(B.r,A.v(i.h(0,"orientation")),k)
e=A.bO(i.h(0,"selfLoop"))
d=A.bO(i.h(0,"feedback"))
c=A.A(i.h(0,"parallelIndex"))
b=A.A(i.h(0,"sourceIndex"))
a=A.A(i.h(0,"sourceCount"))
a0=A.A(i.h(0,"targetIndex"))
a1=A.A(i.h(0,"targetCount"))
a2=i.h(0,b2)==null?null:A.i0(i.h(0,b2))
a3=i.h(0,b3)==null?null:A.i0(i.h(0,b3))
a4=A.A(i.h(0,"obstacles"))
if(!(a4>=0&&a4<t.length))return A.a(t,a4)
a4=t[a4]
a5=A.d([],l)
for(a6=J.x(s.a(i.h(0,"occupiedRoutes")));a6.k();){a7=a6.gl()
a8=A.d([],n)
for(a9=J.x(s.a(a7));a9.k();)a8.push(A.i0(a9.gl()))
a5.push(a8)}a6=A.d([],n)
for(a8=J.x(s.a(i.h(0,"waypoints")));a8.k();)a6.push(A.i0(a8.gl()))
m.j(0,j,new A.an(h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6))}b0=A.j7(q.a(b4.h(0,"router"))).aD(m)
t=A.j(r,u.h6)
for(s=new A.W(b0,A.l(b0).i("W<1,2>")).gn(0),q=u.K;s.k();){b1=s.d
o=b1.a
n=b1.b
l=n.a
k=A.u(l)
j=k.i("O<1,k<h>>")
l=A.r(new A.O(l,k.i("k<h>(1)").a(A.mX()),j),j.i("t.E"))
t.j(0,o,A.au(["points",l,"avoidedObstacles",n.b],r,q))}return A.au(["version",1,"operation","routing","routes",t],r,u.X)},
i1:function i1(a){this.a=a},
j_(a,b,c){var t=a.BYTES_PER_ELEMENT,s=(A.c2(b,c,B.b.ap(a.byteLength,t))-b)*t
if(B.b.S(s,8)!==0)throw A.e(A.z("The number of bytes to view must be a multiple of 8",null))
return J.kP(B.f.gcU(a),a.byteOffset+b*t,B.b.T(s,8))},
kz(a){return v.mangledGlobalNames[a]},
m0(a,b,c){u.c.a(a)
if(A.A(c)>=1)return a.$1(b)
return a.$0()},
kv(a,b,c){A.jn(c,u.o,"T","min")
return Math.min(c.a(a),c.a(b))},
ku(a,b,c){A.jn(c,u.o,"T","max")
return Math.max(c.a(a),c.a(b))},
jT(a,b){var t,s,r,q,p,o,n,m=J.K(a)
if(m.gv(a))return B.U
t=m.gC(a).a
s=m.gC(a).b
for(r=s,q=t,p=1;p<m.gm(a);++p){o=m.h(a,p)
n=o.a
t=Math.min(t,n)
q=Math.max(q,n)
n=o.b
s=Math.min(s,n)
r=Math.max(r,n)}return new A.m(t-b,s-b,q+b,r+b)},
kX(a){u.H.a(a)
return A.d([a.a,a.b],u.n)},
iX(a){var t=J.K(a),s=A.D(t.h(a,0))
t=A.D(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.e(B.a5)
return new A.b(s,t)},
dY(a){var t,s=J.K(a),r=A.D(s.h(a,0)),q=A.D(s.h(a,1)),p=A.D(s.h(a,2))
s=A.D(s.h(a,3))
t=new A.m(r,q,p,s)
if(!t.gc4(0)||p-r<0||s-q<0)throw A.e(B.a6)
return t},
kW(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(!J.a4(a6.h(0,"version"),1)||!J.a4(a6.h(0,"operation"),"branch"))throw A.e(B.a8)
t=a6.h(0,"boundary")
s=A.v(a6.h(0,"source"))
r=u.f
q=u.N
p=A.j3(r.a(a6.h(0,"targetIds")),q,q)
o=A.iX(a6.h(0,"origin"))
n=A.dY(a6.h(0,"parent"))
m=u.z
l=A.j(q,m)
for(k=r.a(a6.h(0,"targets")).gu(),k=k.gn(k);k.k();){j=k.gl()
l.j(0,A.v(j.a),A.dY(j.b))}k=u.H
j=A.j(q,k)
for(i=r.a(a6.h(0,"ports")).gu(),i=i.gn(i);i.k();){h=i.gl()
j.j(0,A.v(h.a),A.iX(h.b))}i=A.d([],u.T)
for(h=u.U,g=J.x(h.a(a6.h(0,"obstacles")));g.k();)i.push(A.dY(g.gl()))
g=A.d([],u.t)
for(f=J.x(h.a(a6.h(0,"occupied"))),e=u.g;f.k();){d=f.gl()
c=A.d([],e)
for(b=J.x(h.a(d));b.k();)c.push(A.iX(b.gl()))
g.push(c)}f=A.df(B.r,A.v(a6.h(0,"orientation")),u.ds)
if(t==null)e=null
else{e=J.K(t)
e=new A.eK(A.D(e.h(t,0)),A.D(e.h(t,1)))}c=A.d([],u.l)
for(b=J.x(h.a(a6.h(0,"groups"))),a=u.k;b.k();){a0=b.gl()
a1=J.K(a0)
a2=A.v(a1.h(a0,"id"))
a3=A.d3(a1.h(a0,"parent"))
a1=A.aa(h.a(a1.h(a0,"members")),!0,q)
a4=A.cs(q)
a4.t(0,a1)
c.push(new A.a8(a2,"",a3,!1,new A.b1(a4,a)))}h=A.j(q,m)
for(b=r.a(a6.h(0,"bounds")).gu(),b=b.gn(b);b.k();){a=b.gl()
h.j(0,A.v(a.a),A.dY(a.b))}p=A.af(p,q,q)
l=A.af(l,q,m)
k=A.af(j,q,k)
c=A.aq(c,u.R)
m=A.af(h,q,m)
r=A.j7(r.a(a6.h(0,"router")))
h=A.D(a6.h(0,"clearance"))
j=A.iw(a6.h(0,"fraction"))
if(j==null)j=null
a5=e!=null&&c.length!==0?A.mW(e,m,c,i,g,f,o,n,r,s,p,k,l):new A.e_(h,j).c7(i,g,f,o,n,r,k,l)
s=a5.a
r=A.u(s)
p=r.i("O<1,k<h>>")
s=A.r(new A.O(s,r.i("k<h>(1)").a(A.iz()),p),p.i("t.E"))
r=a5.b
p=A.u(r)
o=p.i("O<1,k<h>>")
r=A.r(new A.O(r,p.i("k<h>(1)").a(A.iz()),o),o.i("t.E"))
p=u.I
o=A.j(q,p)
for(n=a5.c.gu(),n=n.gn(n),m=u.r;n.k();){l=n.gl()
k=l.a
l=J.b4(l.b,A.iz(),m)
l=A.r(l,l.$ti.i("t.E"))
o.j(0,k,l)}p=A.j(q,p)
for(n=a5.d.gu(),n=n.gn(n);n.k();){l=n.gl()
k=l.a
l=J.b4(l.b,A.iz(),m)
l=A.r(l,l.$ti.i("t.E"))
p.j(0,k,l)}return A.au(["version",1,"stem",s,"bus",r,"branches",o,"paths",p,"avoided",a5.e],q,u.X)},
mD(a){var t,s=a.h(0,"operation")
A:{if(s==null||"layout"===s){t=A.lh(a)
break A}if("routing"===s){t=A.lr(a)
break A}if("branch"===s){t=A.kW(a)
break A}t=A.b3(A.dh("Unknown geometry operation "+A.J(s)))}return t},
lh(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!J.a4(a.h(0,"version"),1))throw A.e(A.dh("Unsupported layout protocol"))
t=u.U
s=u.N
r=A.aa(t.a(a.h(0,"nodes")),!0,s)
q=A.d([],u.b)
for(p=J.x(t.a(a.h(0,"edges")));p.k();){o=p.gl()
n=J.K(o)
q.push(new A.L(A.v(n.h(o,0)),A.v(n.h(o,1)),A.v(n.h(o,2)),null,null,null,B.h))}p=A.d([],u.l)
for(n=J.x(t.a(a.h(0,"groups"))),m=u.k;n.k();){l=n.gl()
k=J.K(l)
j=A.v(k.h(l,"id"))
i=A.d3(k.h(l,"parent"))
k=A.aa(t.a(k.h(l,"members")),!0,s)
h=A.cs(s)
h.t(0,k)
p.push(new A.a8(j,"",i,!1,new A.b1(h,m)))}g=A.de(q,p,r)
t=A.j(s,u.Y)
for(r=u.f,q=r.a(a.h(0,"sizes")).gu(),q=q.gn(q);q.k();){p=q.gl()
n=A.v(p.a)
p=p.b
m=J.K(p)
t.j(0,n,new A.ai(A.D(m.h(p,0)),A.D(m.h(p,1))))}r=r.a(a.h(0,"algorithm"))
r=$.kC().af(r)
q=A.A(a.h(0,"orientation"))
if(!(q>=0&&q<4))return A.a(B.r,q)
q=B.r[q]
p=A.D(a.h(0,"spacing"))
n=A.D(a.h(0,"runSpacing"))
m=A.d3(a.h(0,"levelAlignment"))
if(m==null)m="center"
f=r.ag(A.cq(g,A.df(B.ak,m,u.ej),q,n,t,p))
p=A.j(s,u.X)
p.j(0,"version",1)
t=u.r
n=A.j(s,t)
for(r=f.b.gu(),r=r.gn(r),q=u.n;r.k();){m=r.gl()
k=m.a
m=m.b
n.j(0,k,A.d([m.a,m.b],q))}p.j(0,"positions",n)
t=A.j(s,t)
for(s=f.d.gu(),s=s.gn(s);s.k();){r=s.gl()
n=r.a
r=r.b
t.j(0,n,A.d([r.a,r.b,r.c,r.d],q))}p.j(0,"bounds",t)
t=f.e
t=A.r(t,t.$ti.c)
p.j(0,"feedback",t)
p.j(0,"diagnostics",f.f)
return p}},B={}
var w=[A,J,B]
var $={}
A.j1.prototype={}
J.dm.prototype={
K(a,b){return a===b},
gN(a){return A.dD(a)},
q(a){return"Instance of '"+A.dE(a)+"'"},
gO(a){return A.bh(A.jh(this))}}
J.dq.prototype={
q(a){return String(a)},
gN(a){return a?519018:218159},
gO(a){return A.bh(u.y)},
$iN:1,
$ip:1}
J.cm.prototype={
K(a,b){return null==b},
q(a){return"null"},
gN(a){return 0},
$iN:1}
J.co.prototype={$iX:1}
J.bk.prototype={
gN(a){return 0},
q(a){return String(a)}}
J.dB.prototype={}
J.bo.prototype={}
J.b9.prototype={
q(a){var t=a[$.kB()]
if(t==null)t=a[$.jv()]
if(t==null)return this.cg(a)
return"JavaScript function for "+J.bi(t)},
$ib8:1}
J.bY.prototype={
gN(a){return 0},
q(a){return String(a)}}
J.bZ.prototype={
gN(a){return 0},
q(a){return String(a)}}
J.y.prototype={
p(a,b){A.u(a).c.a(b)
a.$flags&1&&A.I(a,29)
a.push(b)},
cC(a,b,c){var t,s,r,q,p
A.u(a).i("p(1)").a(b)
t=[]
s=a.length
for(r=0;r<s;++r){q=a[r]
if(!b.$1(q))t.push(q)
if(a.length!==s)throw A.e(A.Q(a))}p=t.length
if(p===s)return
this.sm(a,p)
for(r=0;r<t.length;++r)a[r]=t[r]},
t(a,b){var t
A.u(a).i("i<1>").a(b)
a.$flags&1&&A.I(a,"addAll",2)
if(Array.isArray(b)){this.cl(a,b)
return}for(t=J.x(b);t.k();)a.push(t.gl())},
cl(a,b){var t,s
u.gn.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.e(A.Q(a))
for(s=0;s<t;++s)a.push(b[s])},
cX(a){a.$flags&1&&A.I(a,"clear","clear")
a.length=0},
L(a,b){var t,s
A.u(a).i("~(1)").a(b)
t=a.length
for(s=0;s<t;++s){b.$1(a[s])
if(a.length!==t)throw A.e(A.Q(a))}},
a6(a,b,c){var t=A.u(a)
return new A.O(a,t.D(c).i("1(2)").a(b),t.i("@<1>").D(c).i("O<1,2>"))},
aA(a,b){var t,s=A.ah(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.j(s,t,A.J(a[t]))
return s.join(b)},
dl(a,b){return A.dJ(a,0,A.jl(b,"count",u.S),A.u(a).c)},
X(a,b){var t,s,r
A.u(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.e(A.ao())
if(0>=t)return A.a(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.e(A.Q(a))}return s},
U(a,b,c,d){var t,s,r
d.a(b)
A.u(a).D(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.e(A.Q(a))}return s},
d6(a,b,c){var t,s,r,q=A.u(a)
q.i("p(1)").a(b)
q.i("1()?").a(c)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.e(A.Q(a))}q=c.$0()
return q},
H(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
a0(a,b,c){if(b<0||b>a.length)throw A.e(A.aB(b,0,a.length,"start",null))
if(c<b||c>a.length)throw A.e(A.aB(c,b,a.length,"end",null))
if(b===c)return A.d([],A.u(a))
return A.d(a.slice(b,c),A.u(a))},
gC(a){if(a.length>0)return a[0]
throw A.e(A.ao())},
gG(a){var t=a.length
if(t>0)return a[t-1]
throw A.e(A.ao())},
gcf(a){var t=a.length
if(t===1){if(0>=t)return A.a(a,0)
return a[0]}if(t===0)throw A.e(A.ao())
throw A.e(A.l9())},
a4(a,b,c,d,e){var t,s,r,q
A.u(a).i("i<1>").a(d)
a.$flags&2&&A.I(a,5)
A.c2(b,c,a.length)
t=c-b
if(t===0)return
A.c1(e,"skipCount")
s=d
r=J.K(s)
if(e+t>r.gm(s))throw A.e(A.jH())
if(e<b)for(q=t-1;q>=0;--q)a[b+q]=r.h(s,e+q)
else for(q=0;q<t;++q)a[b+q]=r.h(s,e+q)},
J(a,b){var t,s
A.u(a).i("p(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.e(A.Q(a))}return!1},
R(a,b){var t,s
A.u(a).i("p(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.e(A.Q(a))}return!0},
gc6(a){return new A.T(a,A.u(a).i("T<1>"))},
P(a,b){var t,s,r,q,p,o=A.u(a)
o.i("c(1,1)?").a(b)
a.$flags&2&&A.I(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.ma()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.a3()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.mw(b,2))
if(q>0)this.cE(a,q)},
V(a){return this.P(a,null)},
cE(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
d7(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.a(a,t)
if(J.a4(a[t],b))return t}return-1},
A(a,b){var t
for(t=0;t<a.length;++t)if(J.a4(a[t],b))return!0
return!1},
gv(a){return a.length===0},
gaz(a){return a.length!==0},
q(a){return A.eZ(a,"[","]")},
gn(a){return new J.bs(a,a.length,A.u(a).i("bs<1>"))},
gN(a){return A.dD(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.I(a,"set length","change the length of")
if(b>a.length)A.u(a).c.a(null)
a.length=b},
h(a,b){A.A(b)
if(!(b>=0&&b<a.length))throw A.e(A.dV(a,b))
return a[b]},
j(a,b,c){A.u(a).c.a(c)
a.$flags&2&&A.I(a)
if(!(b>=0&&b<a.length))throw A.e(A.dV(a,b))
a[b]=c},
$iab:1,
$iw:1,
$ii:1,
$ik:1}
J.dn.prototype={
dq(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.dE(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.f_.prototype={}
J.bs.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.q(r)
throw A.e(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iR:1}
J.bw.prototype={
F(a,b){var t
A.D(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gbc(b)
if(this.gbc(a)===t)return 0
if(this.gbc(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gbc(a){return a===0?1/a<0:a<0},
gbk(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
c8(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.e(A.aC(""+a+".toInt()"))},
cV(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.e(A.aC(""+a+".ceil()"))},
aN(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.e(A.aC(""+a+".floor()"))},
bX(a,b,c){if(this.F(b,c)>0)throw A.e(A.ko(b))
if(this.F(a,b)<0)return b
if(this.F(a,c)>0)return c
return a},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gN(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
S(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
ap(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bR(a,b)},
T(a,b){return(a|0)===a?a/b|0:this.bR(a,b)},
bR(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.e(A.aC("Result of truncating division is "+A.J(t)+": "+A.J(a)+" ~/ "+b))},
b6(a,b){var t
if(a>0)t=this.cK(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cK(a,b){return b>31?0:a>>>b},
gO(a){return A.bh(u.o)},
$ib5:1,
$ih:1,
$iak:1}
J.bX.prototype={
gbk(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
gO(a){return A.bh(u.S)},
$iN:1,
$ic:1}
J.cn.prototype={
gO(a){return A.bh(u.V)},
$iN:1}
J.bx.prototype={
aG(a,b,c){return a.substring(b,A.c2(b,c,a.length))},
F(a,b){var t
A.v(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
q(a){return a},
gN(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gO(a){return A.bh(u.N)},
gm(a){return a.length},
h(a,b){A.A(b)
if(b>=a.length)throw A.e(A.dV(a,b))
return a[b]},
$iab:1,
$iN:1,
$ib5:1,
$if:1}
A.c6.prototype={
gn(a){var t=this.a
return new A.cf(t.gn(t),A.l(this).i("cf<1,2>"))},
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gC(a){var t=this.a
return A.l(this).y[1].a(t.gC(t))},
A(a,b){return this.a.A(0,b)},
q(a){return this.a.q(0)}}
A.cf.prototype={
k(){return this.a.k()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iR:1}
A.bt.prototype={}
A.cK.prototype={$iw:1}
A.bu.prototype={
aa(a,b,c){return new A.bu(this.a,this.$ti.i("@<1,2>").D(b).D(c).i("bu<1,2,3,4>"))},
B(a){return this.a.B(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
j(a,b,c){var t=this.$ti
t.y[2].a(b)
t.y[3].a(c)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
L(a,b){this.a.L(0,new A.ed(this,this.$ti.i("~(3,4)").a(b)))},
gE(){var t=this.$ti
return A.jD(this.a.gE(),t.c,t.y[2])},
gI(){var t=this.$ti
return A.jD(this.a.gI(),t.y[1],t.y[3])},
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gu(){return this.a.gu().a6(0,new A.ec(this),this.$ti.i("E<3,4>"))}}
A.ed.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.ec.prototype={
$1(a){var t=this.a.$ti
t.i("E<1,2>").a(a)
return new A.E(t.y[2].a(a.a),t.y[3].a(a.b),t.i("E<3,4>"))},
$S(){return this.a.$ti.i("E<3,4>(E<1,2>)")}}
A.by.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.i3.prototype={}
A.w.prototype={}
A.t.prototype={
gn(a){var t=this
return new A.M(t,t.gm(t),A.l(t).i("M<t.E>"))},
gv(a){return this.gm(this)===0},
gC(a){if(this.gm(this)===0)throw A.e(A.ao())
return this.H(0,0)},
A(a,b){var t,s=this,r=s.gm(s)
for(t=0;t<r;++t){if(J.a4(s.H(0,t),b))return!0
if(r!==s.gm(s))throw A.e(A.Q(s))}return!1},
aA(a,b){var t,s,r,q=this,p=q.gm(q)
if(b.length!==0){if(p===0)return""
t=A.J(q.H(0,0))
if(p!==q.gm(q))throw A.e(A.Q(q))
for(s=t,r=1;r<p;++r){s=s+b+A.J(q.H(0,r))
if(p!==q.gm(q))throw A.e(A.Q(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.J(q.H(0,r))
if(p!==q.gm(q))throw A.e(A.Q(q))}return s.charCodeAt(0)==0?s:s}},
a6(a,b,c){var t=A.l(this)
return new A.O(this,t.D(c).i("1(t.E)").a(b),t.i("@<t.E>").D(c).i("O<1,2>"))},
X(a,b){var t,s,r,q=this
A.l(q).i("t.E(t.E,t.E)").a(b)
t=q.gm(q)
if(t===0)throw A.e(A.ao())
s=q.H(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.H(0,r))
if(t!==q.gm(q))throw A.e(A.Q(q))}return s},
c9(a){var t,s=this,r=A.cs(A.l(s).i("t.E"))
for(t=0;t<s.gm(s);++t)r.p(0,s.H(0,t))
return r}}
A.Y.prototype={
a9(a,b,c,d){var t,s=this.b
A.c1(s,"start")
t=this.c
if(t!=null){A.c1(t,"end")
if(s>t)throw A.e(A.aB(s,0,t,"start",null))}},
gcr(){var t=J.al(this.a),s=this.c
if(s==null||s>t)return t
return s},
gcN(){var t=J.al(this.a),s=this.b
if(s>t)return t
return s},
gm(a){var t,s=J.al(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
H(a,b){var t=this,s=t.gcN()+b
if(b<0||s>=t.gcr())throw A.e(A.eY(b,t.gm(0),t,null,"index"))
return J.jw(t.a,s)},
be(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.K(o),m=n.gm(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.j0(0,o):J.jJ(0,o)}s=A.ah(t,n.H(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.j(s,r,n.H(o,p+r))
if(n.gm(o)<m)throw A.e(A.Q(q))}return s},
ao(a){return this.be(0,!0)}}
A.M.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.K(r),p=q.gm(r)
if(s.b!==p)throw A.e(A.Q(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.H(r,t);++s.c
return!0},
$iR:1}
A.ar.prototype={
gn(a){return new A.cu(J.x(this.a),this.b,A.l(this).i("cu<1,2>"))},
gm(a){return J.al(this.a)},
gv(a){return J.d6(this.a)},
gC(a){return this.b.$1(J.kR(this.a))}}
A.b6.prototype={$iw:1}
A.cu.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gl())
return!0}t.a=null
return!1},
gl(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iR:1}
A.O.prototype={
gm(a){return J.al(this.a)},
H(a,b){return this.b.$1(J.jw(this.a,b))}}
A.F.prototype={
gn(a){return new A.ae(J.x(this.a),this.b,this.$ti.i("ae<1>"))}}
A.ae.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iR:1}
A.ck.prototype={
gn(a){return B.Y},
gv(a){return!0},
gm(a){return 0},
gC(a){throw A.e(A.ao())},
A(a,b){return!1}}
A.cl.prototype={
k(){return!1},
gl(){throw A.e(A.ao())},
$iR:1}
A.U.prototype={
sm(a,b){throw A.e(A.aC("Cannot change the length of a fixed-length list"))},
p(a,b){A.a2(a).i("U.E").a(b)
throw A.e(A.aC("Cannot add to a fixed-length list"))}}
A.T.prototype={
gm(a){return J.al(this.a)},
H(a,b){var t=this.a,s=J.K(t)
return s.H(t,s.gm(t)-1-b)}}
A.P.prototype={$r:"+(1,2)",$s:1}
A.cW.prototype={$r:"+(1,2,3)",$s:2}
A.ch.prototype={}
A.cg.prototype={
aa(a,b,c){var t=A.l(this)
return A.jO(this,t.c,t.y[1],b,c)},
gv(a){return this.gm(this)===0},
q(a){return A.j5(this)},
j(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
A.l2()},
gu(){return new A.aD(this.d5(),A.l(this).i("aD<E<1,2>>"))},
d5(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gu(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gE(),p=p.gn(p),o=A.l(t),n=o.y[1],o=o.i("E<1,2>")
case 2:if(!p.k()){s=3
break}m=p.gl()
l=t.h(0,m)
s=4
return a.b=new A.E(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$io:1}
A.ag.prototype={
gm(a){return this.b.length},
gbB(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
B(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.B(b))return null
return this.b[this.a[b]]},
L(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbB()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gE(){return new A.bJ(this.gbB(),this.$ti.i("bJ<1>"))},
gI(){return new A.bJ(this.b,this.$ti.i("bJ<2>"))}}
A.bJ.prototype={
gm(a){return this.a.length},
gv(a){return 0===this.a.length},
gn(a){var t=this.a
return new A.bK(t,t.length,this.$ti.i("bK<1>"))}}
A.bK.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iR:1}
A.ci.prototype={
p(a,b){A.l(this).c.a(b)
A.l3()}}
A.cj.prototype={
gm(a){return this.b},
gv(a){return this.b===0},
gn(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bK(t,t.length,s.$ti.i("bK<1>"))},
A(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.dk.prototype={
K(a,b){if(b==null)return!1
return b instanceof A.aV&&this.a.K(0,b.a)&&A.jp(this)===A.jp(b)},
gN(a){return A.cB(this.a,A.jp(this),B.i,B.i)},
q(a){var t=B.a.aA([A.bh(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+t+">")}}
A.aV.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.mQ(A.iA(this.a),this.$ti)}}
A.cE.prototype={}
A.ia.prototype={
a7(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.cA.prototype={
q(a){return"Null check operator used on a null value"}}
A.dr.prototype={
q(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.dM.prototype={
q(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.fS.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.am.prototype={
q(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.kA(s==null?"unknown":s)+"'"},
$ib8:1,
gdv(){return this},
$C:"$1",
$R:1,
$D:null}
A.d9.prototype={$C:"$0",$R:0}
A.da.prototype={$C:"$2",$R:2}
A.dK.prototype={}
A.dH.prototype={
q(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.kA(t)+"'"}}
A.bU.prototype={
K(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bU))return!1
return this.$_target===b.$_target&&this.a===b.a},
gN(a){return(A.kw(this.a)^A.dD(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dE(this.a)+"'")}}
A.dF.prototype={
q(a){return"RuntimeError: "+this.a}}
A.ba.prototype={
gm(a){return this.a},
gv(a){return this.a===0},
gE(){return new A.G(this,A.l(this).i("G<1>"))},
gI(){return new A.C(this,A.l(this).i("C<2>"))},
gu(){return new A.W(this,A.l(this).i("W<1,2>"))},
B(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.d9(a)},
d9(a){var t=this.d
if(t==null)return!1
return this.ba(this.bw(t,a),a)>=0},
t(a,b){A.l(this).i("o<1,2>").a(b).L(0,new A.f0(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.da(b)},
da(a){var t,s,r=this.d
if(r==null)return null
t=this.bw(r,a)
s=this.ba(t,a)
if(s<0)return null
return t[s].b},
j(a,b,c){var t,s,r=this,q=A.l(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.bn(t==null?r.b=r.b3():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.bn(s==null?r.c=r.b3():s,b,c)}else r.dc(b,c)},
dc(a,b){var t,s,r,q,p=this,o=A.l(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.b3()
s=p.c3(a)
r=t[s]
if(r==null)t[s]=[p.b4(a,b)]
else{q=p.ba(r,a)
if(q>=0)r[q].b=b
else r.push(p.b4(a,b))}},
ai(a,b){var t,s,r=this,q=A.l(r)
q.c.a(a)
q.i("2()").a(b)
if(r.B(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
L(a,b){var t,s,r=this
A.l(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.e(A.Q(r))
t=t.c}},
bn(a,b,c){var t,s=A.l(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.b4(b,c)
else t.b=c},
b4(a,b){var t=this,s=A.l(t),r=new A.fO(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
c3(a){return J.av(a)&1073741823},
bw(a,b){return a[this.c3(b)]},
ba(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a4(a[s].a,b))return s
return-1},
q(a){return A.j5(this)},
b3(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ijL:1}
A.f0.prototype={
$2(a,b){var t=this.a,s=A.l(t)
t.j(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.l(this.a).i("~(1,2)")}}
A.fO.prototype={}
A.G.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.aI(t,t.r,t.e,this.$ti.i("aI<1>"))},
A(a,b){return this.a.B(b)}}
A.aI.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.Q(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iR:1}
A.C.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.a5(t,t.r,t.e,this.$ti.i("a5<1>"))}}
A.a5.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.Q(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iR:1}
A.W.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.ap(t,t.r,t.e,this.$ti.i("ap<1,2>"))}}
A.ap.prototype={
gl(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.Q(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.E(t.a,t.b,s.$ti.i("E<1,2>"))
s.c=t.c
return!0}},
$iR:1}
A.iE.prototype={
$1(a){return this.a(a)},
$S:31}
A.iF.prototype={
$2(a,b){return this.a(a,b)},
$S:43}
A.iG.prototype={
$1(a){return this.a(A.v(a))},
$S:34}
A.bf.prototype={
q(a){return this.bS(!1)},
bS(a){var t,s,r,q,p,o=this.cs(),n=this.b1(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.jR(p):m+A.J(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
cs(){var t,s=this.$s
while($.iq.length<=s)B.a.p($.iq,null)
t=$.iq[s]
if(t==null){t=this.cn()
B.a.j($.iq,s,t)}return t},
cn(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.dp(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.j(k,r,s[t])}}return A.aq(k,l)}}
A.c7.prototype={
b1(){return[this.a,this.b]},
K(a,b){if(b==null)return!1
return b instanceof A.c7&&this.$s===b.$s&&J.a4(this.a,b.a)&&J.a4(this.b,b.b)},
gN(a){return A.cB(this.$s,this.a,this.b,B.i)}}
A.c8.prototype={
b1(){return[this.a,this.b,this.c]},
K(a,b){var t=this
if(b==null)return!1
return b instanceof A.c8&&t.$s===b.$s&&J.a4(t.a,b.a)&&J.a4(t.b,b.b)&&J.a4(t.c,b.c)},
gN(a){var t=this
return A.cB(t.$s,t.a,t.b,t.c)}}
A.ii.prototype={
bL(){var t,s=this,r=s.b
if(r===s){t=s.c.$0()
if(s.b!==s)throw A.e(new A.by("Local '' has been assigned during initialization."))
s.b=t
r=t}return r}}
A.bC.prototype={
gO(a){return B.ax},
bV(a,b,c){return new Float64Array(a,b,c)},
$iN:1,
$ibC:1}
A.cy.prototype={
gcU(a){if(((a.$flags|0)&2)!==0)return new A.iu(a.buffer)
else return a.buffer},
cv(a,b,c,d){var t=A.aB(b,0,c,d,null)
throw A.e(t)},
bp(a,b,c,d){if(b>>>0!==b||b>c)this.cv(a,b,c,d)}}
A.iu.prototype={
bV(a,b,c){var t=A.lm(this.a,b,c)
t.$flags=3
return t}}
A.du.prototype={
gO(a){return B.ay},
$iN:1}
A.ac.prototype={
gm(a){return a.length},
cJ(a,b,c,d,e){var t,s,r=a.length
this.bp(a,b,r,"start")
this.bp(a,c,r,"end")
if(b>c)throw A.e(A.aB(b,0,c,null,null))
t=c-b
s=d.length
if(s-e<t)throw A.e(A.c4("Not enough elements"))
if(e!==0||s!==t)d=d.subarray(e,e+t)
a.set(d,b)},
$iab:1,
$iaw:1}
A.bm.prototype={
h(a,b){A.A(b)
A.bg(b,a,a.length)
return a[b]},
j(a,b,c){A.a_(c)
a.$flags&2&&A.I(a)
A.bg(b,a,a.length)
a[b]=c},
a4(a,b,c,d,e){u.bM.a(d)
a.$flags&2&&A.I(a,5)
if(u.d4.b(d)){this.cJ(a,b,c,d,e)
return}this.bm(a,b,c,d,e)},
aR(a,b,c,d){return this.a4(a,b,c,d,0)},
$iw:1,
$ii:1,
$ik:1}
A.cx.prototype={
j(a,b,c){A.A(c)
a.$flags&2&&A.I(a)
A.bg(b,a,a.length)
a[b]=c},
a4(a,b,c,d,e){u.hb.a(d)
a.$flags&2&&A.I(a,5)
this.bm(a,b,c,d,e)},
aR(a,b,c,d){return this.a4(a,b,c,d,0)},
$iw:1,
$ii:1,
$ik:1}
A.dv.prototype={
gO(a){return B.az},
a0(a,b,c){return new Float32Array(a.subarray(b,A.bq(b,c,a.length)))},
$iN:1}
A.cv.prototype={
gO(a){return B.aA},
a0(a,b,c){return new Float64Array(a.subarray(b,A.bq(b,c,a.length)))},
$iN:1,
$iaG:1}
A.dw.prototype={
gO(a){return B.aB},
h(a,b){A.A(b)
A.bg(b,a,a.length)
return a[b]},
a0(a,b,c){return new Int16Array(a.subarray(b,A.bq(b,c,a.length)))},
$iN:1}
A.cw.prototype={
gO(a){return B.aC},
h(a,b){A.A(b)
A.bg(b,a,a.length)
return a[b]},
a0(a,b,c){return new Int32Array(a.subarray(b,A.bq(b,c,a.length)))},
$iN:1,
$idl:1}
A.dx.prototype={
gO(a){return B.aD},
h(a,b){A.A(b)
A.bg(b,a,a.length)
return a[b]},
a0(a,b,c){return new Int8Array(a.subarray(b,A.bq(b,c,a.length)))},
$iN:1}
A.dy.prototype={
gO(a){return B.aF},
h(a,b){A.A(b)
A.bg(b,a,a.length)
return a[b]},
a0(a,b,c){return new Uint16Array(a.subarray(b,A.bq(b,c,a.length)))},
$iN:1}
A.dz.prototype={
gO(a){return B.aG},
h(a,b){A.A(b)
A.bg(b,a,a.length)
return a[b]},
a0(a,b,c){return new Uint32Array(a.subarray(b,A.bq(b,c,a.length)))},
$iN:1}
A.cz.prototype={
gO(a){return B.aH},
gm(a){return a.length},
h(a,b){A.A(b)
A.bg(b,a,a.length)
return a[b]},
a0(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.bq(b,c,a.length)))},
$iN:1}
A.dA.prototype={
gO(a){return B.aI},
gm(a){return a.length},
h(a,b){A.A(b)
A.bg(b,a,a.length)
return a[b]},
a0(a,b,c){return new Uint8Array(a.subarray(b,A.bq(b,c,a.length)))},
$iN:1,
$ija:1}
A.cS.prototype={}
A.cT.prototype={}
A.cU.prototype={}
A.cV.prototype={}
A.aK.prototype={
i(a){return A.d0(v.typeUniverse,this,a)},
D(a){return A.kc(v.typeUniverse,this,a)}}
A.dP.prototype={}
A.is.prototype={
q(a){return A.at(this.a,null)}}
A.dO.prototype={
q(a){return this.a}}
A.c9.prototype={}
A.aL.prototype={
gl(){var t=this.b
return t==null?this.$ti.c.a(t):t},
cF(a,b){var t,s,r
a=A.A(a)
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
p.d=null}r=p.cF(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.k6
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
p.a=A.k6
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.e(A.c4("sync*"))}return!1},
dC(a){var t,s,r=this
if(a instanceof A.aD){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.p(s,r.a)
r.a=t
return 2}else{r.d=J.x(a)
return 2}},
$iR:1}
A.aD.prototype={
gn(a){return new A.aL(this.a(),this.$ti.i("aL<1>"))}}
A.cM.prototype={
gm(a){return this.a},
gv(a){return this.a===0},
gE(){return new A.bI(this,A.l(this).i("bI<1>"))},
gI(){var t=A.l(this)
return A.aW(new A.bI(this,t.i("bI<1>")),new A.ih(this),t.c,t.y[1])},
B(a){var t,s
if(typeof a=="string"&&a!=="__proto__"){t=this.b
return t==null?!1:t[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){s=this.c
return s==null?!1:s[a]!=null}else return this.cq(a)},
cq(a){var t=this.d
if(t==null)return!1
return this.am(this.bt(t,a),a)>=0},
h(a,b){var t,s,r
if(typeof b=="string"&&b!=="__proto__"){t=this.b
s=t==null?null:A.k1(t,b)
return s}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
s=r==null?null:A.k1(r,b)
return s}else return this.ct(b)},
ct(a){var t,s,r=this.d
if(r==null)return null
t=this.bt(r,a)
s=this.am(t,a)
return s<0?null:t[s+1]},
j(a,b,c){var t,s,r=this,q=A.l(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
r.bs(t==null?r.b=A.jb():t,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
r.bs(s==null?r.c=A.jb():s,b,c)}else r.cI(b,c)},
cI(a,b){var t,s,r,q,p=this,o=A.l(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=A.jb()
s=p.aq(a)
r=t[s]
if(r==null){A.jc(t,s,[a,b]);++p.a
p.e=null}else{q=p.am(r,a)
if(q>=0)r[q+1]=b
else{r.push(a,b);++p.a
p.e=null}}},
ai(a,b){var t,s,r=this,q=A.l(r)
q.c.a(a)
q.i("2()").a(b)
if(r.B(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
L(a,b){var t,s,r,q,p,o,n=this,m=A.l(n)
m.i("~(1,2)").a(b)
t=n.bu()
for(s=t.length,r=m.c,m=m.y[1],q=0;q<s;++q){p=t[q]
r.a(p)
o=n.h(0,p)
b.$2(p,o==null?m.a(o):o)
if(t!==n.e)throw A.e(A.Q(n))}},
bu(){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.e
if(i!=null)return i
i=A.ah(j.a,null,!1,u.A)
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
bs(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.jc(a,b,c)},
aq(a){return J.av(a)&1073741823},
bt(a,b){return a[this.aq(b)]},
am(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;s+=2)if(J.a4(a[s],b))return s
return-1},
$il5:1}
A.ih.prototype={
$1(a){var t=this.a,s=A.l(t)
t=t.h(0,s.c.a(a))
return t==null?s.y[1].a(t):t},
$S(){return A.l(this.a).i("2(1)")}}
A.bI.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.cN(t,t.bu(),this.$ti.i("cN<1>"))},
A(a,b){return this.a.B(b)}}
A.cN.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.b,r=t.c,q=t.a
if(s!==q.e)throw A.e(A.Q(q))
else if(r>=s.length){t.d=null
return!1}else{t.d=s[r]
t.c=r+1
return!0}},
$iR:1}
A.b2.prototype={
gn(a){var t=this,s=new A.a6(t,t.r,A.l(t).i("a6<1>"))
s.c=t.e
return s},
gm(a){return this.a},
gv(a){return this.a===0},
A(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.Q.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.Q.a(s[b])!=null}else return this.cp(b)},
cp(a){var t=this.d
if(t==null)return!1
return this.am(t[this.aq(a)],a)>=0},
L(a,b){var t,s,r=this,q=A.l(r)
q.i("~(1)").a(b)
t=r.e
s=r.r
for(q=q.c;t!=null;){b.$1(q.a(t.a))
if(s!==r.r)throw A.e(A.Q(r))
t=t.b}},
gC(a){var t=this.e
if(t==null)throw A.e(A.c4("No elements"))
return A.l(this).c.a(t.a)},
p(a,b){var t,s,r=this
A.l(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.br(t==null?r.b=A.jd():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.br(s==null?r.c=A.jd():s,b)}else return r.aH(b)},
aH(a){var t,s,r,q=this
A.l(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.jd()
s=q.aq(a)
r=t[s]
if(r==null)t[s]=[q.aU(a)]
else{if(q.am(r,a)>=0)return!1
r.push(q.aU(a))}return!0},
br(a,b){A.l(this).c.a(b)
if(u.Q.a(a[b])!=null)return!1
a[b]=this.aU(b)
return!0},
aU(a){var t=this,s=new A.dS(A.l(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
aq(a){return J.av(a)&1073741823},
am(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a4(a[s].a,b))return s
return-1},
$ijN:1}
A.dS.prototype={}
A.a6.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.e(A.Q(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iR:1}
A.fP.prototype={
$2(a,b){this.a.j(0,this.b.a(a),this.c.a(b))},
$S:61}
A.B.prototype={
gn(a){return new A.M(a,this.gm(a),A.a2(a).i("M<B.E>"))},
H(a,b){return this.h(a,b)},
L(a,b){var t,s
A.a2(a).i("~(B.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){b.$1(this.h(a,s))
if(t!==this.gm(a))throw A.e(A.Q(a))}},
gv(a){return this.gm(a)===0},
gaz(a){return this.gm(a)!==0},
gC(a){if(this.gm(a)===0)throw A.e(A.ao())
return this.h(a,0)},
gG(a){if(this.gm(a)===0)throw A.e(A.ao())
return this.h(a,this.gm(a)-1)},
J(a,b){var t,s
A.a2(a).i("p(B.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gm(a))throw A.e(A.Q(a))}return!1},
a6(a,b,c){var t=A.a2(a)
return new A.O(a,t.D(c).i("1(B.E)").a(b),t.i("@<B.E>").D(c).i("O<1,2>"))},
U(a,b,c,d){var t,s,r
d.a(b)
A.a2(a).D(d).i("1(1,B.E)").a(c)
t=this.gm(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gm(a))throw A.e(A.Q(a))}return s},
be(a,b){var t,s,r,q,p=this
if(p.gm(a)===0){t=J.j0(0,A.a2(a).i("B.E"))
return t}s=p.h(a,0)
r=A.ah(p.gm(a),s,!0,A.a2(a).i("B.E"))
for(q=1;q<p.gm(a);++q)B.a.j(r,q,p.h(a,q))
return r},
ao(a){return this.be(a,!0)},
p(a,b){var t
A.a2(a).i("B.E").a(b)
t=this.gm(a)
this.sm(a,t+1)
this.j(a,t,b)},
P(a,b){var t,s=A.a2(a)
s.i("c(B.E,B.E)?").a(b)
t=b==null?A.mv():b
A.dG(a,0,this.gm(a)-1,t,s.i("B.E"))},
V(a){return this.P(a,null)},
a0(a,b,c){var t,s=this.gm(a)
A.c2(b,c,s)
A.c2(b,c,this.gm(a))
t=A.a2(a).i("B.E")
t=A.r(A.dJ(a,b,c,t),t)
return t},
c1(a,b,c,d){var t
A.a2(a).i("B.E?").a(d)
A.c2(b,c,this.gm(a))
for(t=b;t<c;++t)this.j(a,t,d)},
a4(a,b,c,d,e){var t,s,r
A.a2(a).i("i<B.E>").a(d)
A.c2(b,c,this.gm(a))
t=c-b
if(t===0)return
A.c1(e,"skipCount")
if(e+t>d.length)throw A.e(A.jH())
if(e<b)for(s=t-1;s>=0;--s){r=e+s
if(!(r<d.length))return A.a(d,r)
this.j(a,b+s,d[r])}else for(s=0;s<t;++s){r=e+s
if(!(r<d.length))return A.a(d,r)
this.j(a,b+s,d[r])}},
aR(a,b,c,d){return this.a4(a,b,c,d,0)},
aj(a,b,c){A.a2(a).i("i<B.E>").a(c)
this.aR(a,b,b+c.length,c)},
gc6(a){return new A.T(a,A.a2(a).i("T<B.E>"))},
q(a){return A.eZ(a,"[","]")},
$iw:1,
$ii:1,
$ik:1}
A.H.prototype={
aa(a,b,c){var t=A.l(this)
return A.jO(this,t.i("H.K"),t.i("H.V"),b,c)},
L(a,b){var t,s,r,q=A.l(this)
q.i("~(H.K,H.V)").a(b)
for(t=this.gE(),t=t.gn(t),q=q.i("H.V");t.k();){s=t.gl()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gu(){return this.gE().a6(0,new A.fQ(this),A.l(this).i("E<H.K,H.V>"))},
aB(a,b,c,d){var t,s,r,q,p,o=A.l(this)
o.D(c).D(d).i("E<1,2>(H.K,H.V)").a(b)
t=A.j(c,d)
for(s=this.gE(),s=s.gn(s),o=o.i("H.V");s.k();){r=s.gl()
q=this.h(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.j(0,p.a,p.b)}return t},
B(a){return this.gE().A(0,a)},
gm(a){var t=this.gE()
return t.gm(t)},
gv(a){var t=this.gE()
return t.gv(t)},
gI(){return new A.cQ(this,A.l(this).i("cQ<H.K,H.V>"))},
q(a){return A.j5(this)},
$io:1}
A.fQ.prototype={
$1(a){var t=this.a,s=A.l(t)
s.i("H.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("H.V").a(t)
return new A.E(a,t,s.i("E<H.K,H.V>"))},
$S(){return A.l(this.a).i("E<H.K,H.V>(H.K)")}}
A.fR.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.J(a)
s.a=(s.a+=t)+": "
t=A.J(b)
s.a+=t},
$S:28}
A.cQ.prototype={
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gC(a){var t=this.a,s=t.gE()
s=t.h(0,s.gC(s))
return s==null?this.$ti.y[1].a(s):s},
gn(a){var t=this.a,s=t.gE()
return new A.cR(s.gn(s),t,this.$ti.i("cR<1,2>"))}}
A.cR.prototype={
k(){var t=this,s=t.a
if(s.k()){t.c=t.b.h(0,s.gl())
return!0}t.c=null
return!1},
gl(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iR:1}
A.d1.prototype={
j(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
throw A.e(A.aC("Cannot modify unmodifiable map"))}}
A.bB.prototype={
aa(a,b,c){return this.a.aa(0,b,c)},
h(a,b){return this.a.h(0,b)},
j(a,b,c){var t=A.l(this)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
B(a){return this.a.B(a)},
L(a,b){this.a.L(0,A.l(this).i("~(1,2)").a(b))},
gv(a){var t=this.a
return t.gv(t)},
gm(a){var t=this.a
return t.gm(t)},
gE(){return this.a.gE()},
q(a){return this.a.q(0)},
gI(){return this.a.gI()},
gu(){return this.a.gu()},
$io:1}
A.bH.prototype={
aa(a,b,c){return new A.bH(this.a.aa(0,b,c),b.i("@<0>").D(c).i("bH<1,2>"))}}
A.ct.prototype={
gn(a){var t=this
return new A.cP(t,t.c,t.d,t.b,t.$ti.i("cP<1>"))},
gv(a){return this.b===this.c},
gm(a){return(this.c-this.b&this.a.length-1)>>>0},
gC(a){var t,s=this,r=s.b
if(r===s.c)throw A.e(A.ao())
t=s.a
if(!(r<t.length))return A.a(t,r)
r=t[r]
return r==null?s.$ti.c.a(r):r},
H(a,b){var t,s,r,q=this
A.jG(b,q.gm(0),q)
t=q.a
s=t.length
r=(q.b+b&s-1)>>>0
if(!(r>=0&&r<s))return A.a(t,r)
r=t[r]
return r==null?q.$ti.c.a(r):r},
t(a,b){var t,s
this.$ti.i("i<1>").a(b)
for(t=J.x(b.a),s=new A.ae(t,b.b,b.$ti.i("ae<1>"));s.k();)this.aH(t.gl())},
q(a){return A.eZ(this,"{","}")},
aH(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.a.j(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.ah(s*2,null,!1,o.i("1?"))
o=p.a
t=p.b
q=o.length-t
B.a.a4(r,0,q,o,t)
B.a.a4(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.cP.prototype={
gl(){var t=this.e
return t==null?this.$ti.c.a(t):t},
k(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.b3(A.Q(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.a(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iR:1}
A.bd.prototype={
gv(a){return this.gm(this)===0},
t(a,b){var t
for(t=J.x(A.l(this).i("i<1>").a(b));t.k();)this.p(0,t.gl())},
cZ(a){var t,s,r
for(t=a.a,t=A.cO(t,t.r,A.l(t).c),s=t.$ti.c;t.k();){r=t.d
if(!this.A(0,r==null?s.a(r):r))return!1}return!0},
q(a){return A.eZ(this,"{","}")},
R(a,b){var t
A.l(this).i("p(1)").a(b)
for(t=this.gn(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
J(a,b){var t
A.l(this).i("p(1)").a(b)
for(t=this.gn(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gC(a){var t=this.gn(this)
if(!t.k())throw A.e(A.ao())
return t.gl()},
$iw:1,
$ii:1,
$ibF:1}
A.cX.prototype={}
A.dT.prototype={
p(a,b){this.$ti.c.a(b)
return A.lW()}}
A.b1.prototype={
A(a,b){return this.a.A(0,b)},
gm(a){return this.a.a},
gn(a){var t=this.a
return A.cO(t,t.r,A.l(t).c)}}
A.ca.prototype={}
A.d2.prototype={}
A.dQ.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.cA(b):t}},
gm(a){return this.b==null?this.c.a:this.ak().length},
gv(a){return this.gm(0)===0},
gE(){if(this.b==null){var t=this.c
return new A.G(t,A.l(t).i("G<1>"))}return new A.dR(this)},
gI(){var t,s=this
if(s.b==null){t=s.c
return new A.C(t,A.l(t).i("C<2>"))}return A.aW(s.ak(),new A.ik(s),u.N,u.A)},
j(a,b,c){var t,s,r=this
A.v(b)
if(r.b==null)r.c.j(0,b,c)
else if(r.B(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.cQ().j(0,b,c)},
B(a){if(this.b==null)return this.c.B(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
L(a,b){var t,s,r,q,p=this
u.fH.a(b)
if(p.b==null)return p.c.L(0,b)
t=p.ak()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.ix(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.e(A.Q(p))}},
ak(){var t=u.bE.a(this.c)
if(t==null)t=this.c=A.d(Object.keys(this.a),u.s)
return t},
cQ(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.j(u.N,u.A)
s=o.ak()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.j(0,p,o.h(0,p))}if(q===0)B.a.p(s,"")
else B.a.cX(s)
o.a=o.b=null
return o.c=t},
cA(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.ix(this.a[a])
return this.b[a]=t}}
A.ik.prototype={
$1(a){return this.a.h(0,A.v(a))},
$S:34}
A.dR.prototype={
gm(a){return this.a.gm(0)},
H(a,b){var t=this.a
if(t.b==null)t=t.gE().H(0,b)
else{t=t.ak()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gn(a){var t=this.a
if(t.b==null){t=t.gE()
t=t.gn(t)}else{t=t.ak()
t=new J.bs(t,t.length,A.u(t).i("bs<1>"))}return t},
A(a,b){return this.a.B(b)}}
A.db.prototype={}
A.dd.prototype={}
A.cp.prototype={
q(a){var t=A.dg(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.ds.prototype={
q(a){return"Cyclic error in JSON stringify"}}
A.f1.prototype={
d0(a,b){var t=A.mn(a,this.gd1().a)
return t},
c0(a,b){var t=A.lC(a,this.gd4().b,null)
return t},
gd4(){return B.af},
gd1(){return B.ae}}
A.f3.prototype={}
A.f2.prototype={}
A.im.prototype={
cb(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.k.aG(a,s,r)
s=r+1
p=A.ad(92)
t.a+=p
p=A.ad(117)
t.a+=p
p=A.ad(100)
t.a+=p
p=q>>>8&15
p=A.ad(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.ad(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ad(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.k.aG(a,s,r)
s=r+1
p=A.ad(92)
t.a+=p
switch(q){case 8:p=A.ad(98)
t.a+=p
break
case 9:p=A.ad(116)
t.a+=p
break
case 10:p=A.ad(110)
t.a+=p
break
case 12:p=A.ad(102)
t.a+=p
break
case 13:p=A.ad(114)
t.a+=p
break
default:p=A.ad(117)
t.a+=p
p=A.ad(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.ad(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ad(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.k.aG(a,s,r)
s=r+1
p=A.ad(92)
t.a+=p
p=A.ad(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.k.aG(a,s,n)},
aT(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.e(new A.ds(a,null))}B.a.p(t,a)},
aQ(a){var t,s,r,q,p=this
if(p.ca(a))return
p.aT(a)
try{t=p.b.$1(a)
if(!p.ca(t)){r=A.jK(a,null,p.gbI())
throw A.e(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.ju(q)
r=A.jK(a,s,p.gbI())
throw A.e(r)}},
ca(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.d.q(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.cb(a)
t.a+='"'
return!0}else if(u.a.b(a)){r.aT(a)
r.dt(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aT(a)
s=r.du(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
dt(a){var t,s,r=this.c
r.a+="["
t=J.a7(a)
if(t.gaz(a)){this.aQ(t.h(a,0))
for(s=1;s<t.gm(a);++s){r.a+=","
this.aQ(t.h(a,s))}}r.a+="]"},
du(a){var t,s,r,q,p,o,n=this,m={}
if(a.gv(a)){n.c.a+="{}"
return!0}t=a.gm(a)*2
s=A.ah(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.L(0,new A.io(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.cb(A.v(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.aQ(s[o])}q.a+="}"
return!0}}
A.io.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.j(t,s.a++,a)
B.a.j(t,s.a++,b)},
$S:28}
A.il.prototype={
gbI(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.dN.prototype={
q(a){return this.al()},
$ibW:1}
A.V.prototype={}
A.d7.prototype={
q(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.dg(t)
return"Assertion failed"}}
A.cG.prototype={}
A.aO.prototype={
gaZ(){return"Invalid argument"+(!this.a?"(s)":"")},
gaY(){return""},
q(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.J(q),o=t.gaZ()+r+p
if(!t.a)return o
return o+t.gaY()+": "+A.dg(t.gbb())},
gbb(){return this.b}}
A.cC.prototype={
gbb(){return A.iw(this.b)},
gaZ(){return"RangeError"},
gaY(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.J(r):""
else if(r==null)t=": Not greater than or equal to "+A.J(s)
else if(r>s)t=": Not in inclusive range "+A.J(s)+".."+A.J(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.J(s)
return t}}
A.dj.prototype={
gbb(){return A.A(this.b)},
gaZ(){return"RangeError"},
gaY(){if(A.A(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gm(a){return this.f}}
A.cH.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.dL.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.bG.prototype={
q(a){return"Bad state: "+this.a}}
A.dc.prototype={
q(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.dg(t)+"."}}
A.cF.prototype={
q(a){return"Stack Overflow"},
$iV:1}
A.ig.prototype={
q(a){return"Exception: "+this.a}}
A.b7.prototype={
q(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.i.prototype={
a6(a,b,c){var t=A.l(this)
return A.aW(this,t.D(c).i("1(i.E)").a(b),t.i("i.E"),c)},
ds(a,b){var t=A.l(this)
return new A.F(this,t.i("p(i.E)").a(b),t.i("F<i.E>"))},
A(a,b){var t
for(t=this.gn(this);t.k();)if(J.a4(t.gl(),b))return!0
return!1},
X(a,b){var t,s
A.l(this).i("i.E(i.E,i.E)").a(b)
t=this.gn(this)
if(!t.k())throw A.e(A.ao())
s=t.gl()
while(t.k())s=b.$2(s,t.gl())
return s},
U(a,b,c,d){var t,s
d.a(b)
A.l(this).D(d).i("1(1,i.E)").a(c)
for(t=this.gn(this),s=b;t.k();)s=c.$2(s,t.gl())
return s},
R(a,b){var t
A.l(this).i("p(i.E)").a(b)
for(t=this.gn(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
aA(a,b){var t,s,r=this.gn(this)
if(!r.k())return""
t=J.bi(r.gl())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.bi(r.gl())
while(r.k())}else{s=t
do s=s+b+J.bi(r.gl())
while(r.k())}return s.charCodeAt(0)==0?s:s},
J(a,b){var t
A.l(this).i("p(i.E)").a(b)
for(t=this.gn(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gm(a){var t,s=this.gn(this)
for(t=0;s.k();)++t
return t},
gv(a){return!this.gn(this).k()},
gC(a){var t=this.gn(this)
if(!t.k())throw A.e(A.ao())
return t.gl()},
H(a,b){var t,s
A.c1(b,"index")
t=this.gn(this)
for(s=b;t.k();){if(s===0)return t.gl();--s}throw A.e(A.eY(b,b-s,this,null,"index"))},
q(a){return A.lb(this,"(",")")}}
A.cL.prototype={
H(a,b){A.jG(b,this.a,this)
return this.b.$1(b)},
gm(a){return this.a}}
A.E.prototype={
q(a){return"MapEntry("+A.J(this.a)+": "+A.J(this.b)+")"}}
A.bD.prototype={
gN(a){return A.n.prototype.gN.call(this,0)},
q(a){return"null"}}
A.n.prototype={$in:1,
K(a,b){return this===b},
gN(a){return A.dD(this)},
q(a){return"Instance of '"+A.dE(this)+"'"},
gO(a){return A.mK(this)},
toString(){return this.q(this)}}
A.c5.prototype={
gm(a){return this.a.length},
q(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ilv:1}
A.b.prototype={
gc_(){var t=this.a,s=this.b
return t*t+s*s},
ac(a,b){return new A.b(this.a+b.a,this.b+b.b)},
M(a,b){return new A.b(this.a-b.a,this.b-b.b)},
cd(a,b){return new A.b(this.a*b,this.b*b)},
bg(a,b){return new A.b(this.a/b,this.b/b)},
K(a,b){if(b==null)return!1
return b instanceof A.b&&this.a===b.a&&this.b===b.b},
gN(a){return A.cB(this.a,this.b,B.i,B.i)}}
A.ai.prototype={
K(a,b){if(b==null)return!1
return b instanceof A.ai&&this.a===b.a&&this.b===b.b},
gN(a){return A.cB(this.a,this.b,B.i,B.i)}}
A.m.prototype={
gdn(){return new A.b((this.a+this.c)/2,this.b)},
gcT(){return new A.b((this.a+this.c)/2,this.d)},
gcW(){return new A.b(this.a,(this.b+this.d)/2)},
gbW(){return new A.b(this.c,(this.b+this.d)/2)},
gW(){var t=this
return new A.b((t.a+t.c)/2,(t.b+t.d)/2)},
gv(a){var t=this
return t.c-t.a<=0||t.d-t.b<=0},
gc4(a){var t=this
return isFinite(t.a)&&isFinite(t.b)&&isFinite(t.c)&&isFinite(t.d)},
aS(a){var t=this,s=a.a,r=a.b
return new A.m(t.a+s,t.b+r,t.c+s,t.d+r)},
ab(a){var t=this
return new A.m(t.a-a,t.b-a,t.c+a,t.d+a)},
aw(a){var t=this
return new A.m(Math.min(t.a,a.a),Math.min(t.b,a.b),Math.max(t.c,a.c),Math.max(t.d,a.d))},
ah(a){var t=this
u.z.a(a)
return t.a<a.c&&t.c>a.a&&t.b<a.d&&t.d>a.b},
K(a,b){var t=this
if(b==null)return!1
return b instanceof A.m&&t.a===b.a&&t.b===b.b&&t.c===b.c&&t.d===b.d},
gN(a){var t=this
return A.cB(t.a,t.b,t.c,t.d)}}
A.L.prototype={}
A.a8.prototype={}
A.em.prototype={
bf(){var t,s,r,q,p,o,n,m,l,k,j=null,i=A.j(u.N,u.S)
for(t=this.a,s=t.length,r=this.d,q=0;q<s;++q){p=t[q]
o=r.h(0,p)
o.toString
i.j(0,p,J.al(o))}r=A.u(t)
o=r.i("p(1)").a(new A.ex(i))
n=new A.ct(A.ah(A.ll(j),j,!1,u.dk),u.ha)
n.t(0,new A.F(t,o,r.i("F<1>")))
m=A.d([],u.s)
for(t=this.e;!n.gv(0);){r=n.b
if(r===n.c)A.b3(A.ao());++n.d
o=n.a
if(!(r<o.length))return A.a(o,r)
l=o[r]
if(l==null)l=A.v(l)
B.a.j(o,r,j)
n.b=(n.b+1&n.a.length-1)>>>0
B.a.p(m,l)
r=t.h(0,l)
r.toString
r=J.x(r)
while(r.k()){o=r.gl().c
k=i.h(0,o)
k.toString
i.j(0,o,k-1)
if(i.h(0,o)===0)n.aH(o)}}if(m.length!==s)throw A.e(A.z("Ancestry contains a cycle involving "+i.gE().ds(0,new A.ey(i)).aA(0,", ")+".",j))
return m},
bd(){var t,s,r,q,p,o,n,m,l,k=u.N,j=u.S,i=A.j(k,j)
for(t=this.bf(),s=t.length,r=this.d,q=0;q<t.length;t.length===s||(0,A.q)(t),++q){p=t[q]
o=r.h(0,p)
o.toString
o=J.x(o)
n=1
while(o.k()){m=i.h(0,o.gl().b)
m.toString
l=m+1
if(l>n)n=l}i.j(0,p,n)}return A.af(i,k,j)},
aE(a){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=A.j(j,u.R)
for(t=this.c,s=t.length,r=0;r<s;++r){q=t[r]
i.j(0,q.a,q)}if(!i.B(a))throw A.e(A.z("Unknown group "+a,null))
p=A.bb(j)
o=A.d([a],u.s)
for(s=A.u(t),n=s.i("p(1)"),m=s.i("F<1>"),l=s.i("f(1)"),s=s.i("ar<1,f>"),k=0;k<o.length;++k){p.t(0,i.h(0,o[k]).e)
B.a.t(o,new A.ar(new A.F(t,n.a(new A.es(o,k)),m),l.a(new A.et()),s))}return A.i4(p,j)},
cc(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.C.a(a)
t=this.c
s=A.u(t)
r=s.i("F<1>")
q=A.r(new A.F(t,s.i("p(1)").a(new A.eu(this,a)),r),r.i("i.E"))
t=A.u(q)
p=new A.O(q,t.i("f(1)").a(new A.ev()),t.i("O<1,f>")).c9(0)
t=A.d([],u.l)
for(s=q.length,r=a.ga5(a),o=u.N,n=u.k,m=0;m<q.length;q.length===s||(0,A.q)(q),++m){l=q[m]
k=l.c
k=p.A(0,k)?k:null
j=l.e
i=j.$ti
i.i("p(1)").a(r)
h=A.cs(o)
h.t(0,new A.F(j,r,i.i("F<1>")))
t.push(new A.a8(l.a,l.b,k,!1,new A.b1(h,n)))}return t},
d8(a){var t,s,r,q,p,o
u.C.a(a)
t=this.a
s=A.u(t)
r=s.i("p(1)").a(a.ga5(a))
q=this.cc(a)
p=this.b
o=A.u(p)
return A.de(new A.F(p,o.i("p(1)").a(new A.ew(a,B.j)),o.i("F<1>")),q,new A.F(t,r,s.i("F<1>")))}}
A.en.prototype={
$1(a){return A.v(a).length===0},
$S:0}
A.eo.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.ep.prototype={
$1(a){return u.R.a(a).c===this.a.a},
$S:5}
A.eq.prototype={
$2(a,b){return new A.E(A.v(a),A.aq(u._.a(b),u.p),u.bz)},
$S:24}
A.er.prototype={
$2(a,b){return new A.E(A.v(a),A.aq(u._.a(b),u.p),u.bz)},
$S:24}
A.ex.prototype={
$1(a){return this.a.h(0,A.v(a))===0},
$S:0}
A.ey.prototype={
$1(a){var t=this.a.h(0,A.v(a))
t.toString
return t>0},
$S:0}
A.es.prototype={
$1(a){var t,s
u.R.a(a)
t=this.a
s=this.b
if(!(s<t.length))return A.a(t,s)
return a.c===t[s]},
$S:5}
A.et.prototype={
$1(a){return u.R.a(a).a},
$S:27}
A.eu.prototype={
$1(a){var t=this.b
return this.a.aE(u.R.a(a).a).J(0,t.ga5(t))},
$S:5}
A.ev.prototype={
$1(a){return u.R.a(a).a},
$S:27}
A.ew.prototype={
$1(a){var t,s
u.p.a(a)
t=a.b
s=this.a.a
return s.A(0,t)&&s.A(0,a.c)&&!this.b.A(0,t)},
$S:6}
A.aT.prototype={
al(){return"GraphOrientation."+this.b}}
A.bl.prototype={
al(){return"LevelAlignment."+this.b}}
A.fM.prototype={
cj(a,b,c,d,e,f){var t,s,r,q,p,o=this.e,n=!0
if(isFinite(o))if(!(o<0)){o=this.f
o=!isFinite(o)||o<0}else o=n
else o=n
if(o)throw A.e(A.z("Layout spacing must be finite and nonnegative.",null))
for(o=this.a.a,n=o.length,t=0;t<n;++t){s=o[t]
r=e.h(0,s)
q=!0
if(r!=null){p=r.a
if(isFinite(p)){q=r.b
q=!isFinite(q)||p<0||q<0}}if(q)throw A.e(A.z("Missing or invalid size for "+s+".",null))}},
d_(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).a:t.h(0,a).b},
df(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).b:t.h(0,a).a}}
A.bA.prototype={}
A.fN.prototype={
$2(a,b){var t=u.z
return t.a(a).aw(t.a(b))},
$S:29}
A.a9.prototype={
gav(){return!1},
ag(a){var t,s,r,q,p,o,n,m,l=a.c,k=l===B.e
if(!(k||l===B.H)||this.gav())return this.Z(a)
t=a.b
l=l===B.c||k?B.c:B.G
s=this.Z(A.cq(a.a,a.d,l,a.f,t,a.e))
r=new A.ez(a,s)
l=u.N
k=A.j(l,u.H)
for(q=s.b.gu(),q=q.gn(q);q.k();){p=q.gl()
o=p.a
p=p.b
n=t.h(0,o)
m=p.a
p=p.b
n=r.$1(new A.m(m,p,m+n.a,p+n.b))
k.j(0,o,new A.b(n.a,n.b))}l=A.j(l,u.z)
for(q=s.d.gu(),q=q.gn(q);q.k();){p=q.gl()
l.j(0,p.a,r.$1(p.b))}return A.aA(s.f,s.e,null,l,k,t)}}
A.ez.prototype={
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
$S:3}
A.aP.prototype={
Z(a){var t,s,r,q,p=a.a.a,o=a.b,n=o.gI().U(0,0,new A.ee(),u.V),m=p.length,l=m<2?0:(n+a.e)/(2*Math.sin(3.141592653589793/m)),k=A.j(u.N,u.H)
for(t=l+n/2,s=0;s<m;++s){r=6.283185307179586*s/m-1.5707963267948966
q=o.h(0,p[s])
q.toString
k.j(0,p[s],new A.b(t+l*Math.cos(r)-q.a/2,t+l*Math.sin(r)-q.b/2))}return A.aA(B.m,B.j,null,B.l,k,o)}}
A.ee.prototype={
$2(a,b){var t,s
A.a_(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:12}
A.bV.prototype={
al(){return"ConstraintAxis."+this.b}}
A.az.prototype={}
A.fl.prototype={}
A.aQ.prototype={
gav(){return!0},
Z(d0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=null,c3="Cyclic ordering constraints",c4=this.a.ag(d0),c5=c4.b,c6=u.N,c7=A.cr(c5,c6,u.H),c8=A.l(c7).i("G<1>"),c9=A.c_(new A.G(c7,c8),c8.i("i.E"))
c8=this.b
t=c8.a
s=A.r(t.gE(),c6)
r=c8.b
q=A.r(r,u.x)
p=c8.c
B.a.t(q,p)
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.q)(q),++n)B.a.t(s,q[n].b)
if(B.a.R(s,c9.ga5(c9))){s=c8.d
s=!isFinite(s)||s<0||t.gI().J(0,new A.ef())}else s=!0
if(s)throw A.e(A.z("Invalid layout constraints",c2))
for(s=A.l(c9),q=s.i("a6<1>"),s=s.c,o=u.V,m=A.u(p),l=m.i("p(1)"),m=m.i("ae<1>"),c8=c8.d,k=u.cb,j=A.u(r),i=j.i("p(1)"),j=j.i("ae<1>"),n=0;n<2;++n){h=B.v[n]
g=A.j(c6,c6)
for(f=new A.a6(c9,c9.r,q),f.c=c9.e;f.k();){e=f.d
if(e==null)e=s.a(e)
g.j(0,e,e)}d=new A.el(g)
for(f=i.a(new A.eg(h)),e=B.a.gn(r),f=new A.ae(e,f,j);f.k();){c=e.gl().b
if(c.length===0)continue
for(b=A.u(c),a=b.i("Y<1>"),a0=new A.Y(c,1,c2,a),a0.a9(c,1,c2,b.c),a0=new A.M(a0,a0.gm(0),a.i("M<t.E>")),a=a.i("t.E");a0.k();){b=a0.d
g.j(0,d.$1(b==null?a.a(b):b),d.$1(B.a.gC(c)))}}a1=new A.ej(h)
a2=new A.ek(h,d0)
a3=A.j(c6,o)
a4=A.j(c6,o)
for(g=new A.a6(c9,c9.r,q),g.c=c9.e;g.k();){f=g.d
if(f==null)f=s.a(f)
a5=d.$1(f)
a4.ai(a5,new A.eh(a1,c7,f))
a6=t.h(0,f)
if(a6 instanceof A.b){a7=a1.$1(a6)
if(a3.B(a5)){f=a3.h(0,a5)
f.toString
f=Math.abs(f-a7)>1e-7}else f=!1
if(f)throw A.e(A.z("Conflicting pinned alignment",c2))
a3.j(0,a5,a7)
a4.j(0,a5,a7)}}a8=A.d([],k)
for(g=l.a(new A.ei(h)),f=B.a.gn(p),g=new A.ae(f,g,m);g.k();)for(e=f.gl().b,c=e.length,a9=1;a9<c;++a9){b=a9-1
a=d.$1(e[b])
a0=d.$1(e[a9])
b=a2.$1(e[b])
if(typeof b!=="number")return b.ac()
B.a.p(a8,new A.cW(a,a0,b+c8))}g=A.j(c6,o)
for(f=a4.$ti.i("aI<1>"),e=new A.aI(a4,a4.r,a4.e,f);e.k();){c=e.d
b=a3.h(0,c)
g.j(0,c,b==null?1/0:b)}for(b0=0;b0<=a4.a;++b0){for(e=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===e||(0,A.q)(a8),++b2){c=a8[b2]
b3=c.a
b=g.h(0,c.b)
b.toString
b4=b-c.c
c=g.h(0,b3)
c.toString
if(b4<c-1e-7){g.j(0,b3,b4)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.e(A.z(c3,c2))}for(f=new A.aI(a4,a4.r,a4.e,f);f.k();){e=f.d
c=g.h(0,e)
c.toString
if(!(c<0))if(a3.B(e)){c=a3.h(0,e)
c.toString
b=g.h(0,e)
b.toString
b=c>b+1e-7
c=b}else c=!1
else c=!0
if(c)throw A.e(A.z("Conflicting pinned ordering",c2))
c=a4.h(0,e)
c.toString
b=g.h(0,e)
b.toString
a4.j(0,e,B.d.bX(c,0,b))}for(b0=0;b0<=a4.a;++b0){for(f=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===f||(0,A.q)(a8),++b2){e=a8[b2]
b5=e.b
c=a4.h(0,e.a)
c.toString
b6=c+e.c
e=a4.h(0,b5)
e.toString
if(e<b6-1e-7){e=g.h(0,b5)
e.toString
if(b6>e+1e-7)throw A.e(A.z("Conflicting ordering constraints",c2))
a4.j(0,b5,b6)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.e(A.z(c3,c2))}for(g=new A.a6(c9,c9.r,q),g.c=c9.e,f=h===B.q;g.k();){e=g.d
if(e==null)e=s.a(e)
c=c7.h(0,e)
c.toString
b=a4.h(0,d.$1(e))
b.toString
c7.j(0,e,f?new A.b(b,c.b):new A.b(c.a,b))}}b7=A.j(c6,u.z)
for(c6=c4.d.gu(),c6=c6.gn(c6),c8=d0.a,t=d0.b;c6.k();){s=c6.gl()
for(r=s.a,q=c8.aE(r).a,p=A.l(q),o=new A.a6(q,q.r,p.i("a6<1>")),o.c=q.e,p=p.c,b8=c2,b9=b8;o.k();){q=o.d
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
b9=b9==null?c2:b9.aw(c0)
if(b9==null)b9=c0
b8=b8==null?c2:b8.aw(c1)
if(b8==null)b8=c1}if(b9!=null&&b8!=null){q=b8.a
p=b9.a
s=s.b
b7.j(0,r,new A.m(q-(p-s.a),b8.b-(b9.b-s.b),b8.c+(s.c-b9.c),b8.d+(s.d-b9.d)))}}return A.aA(c4.f,c4.e,c2,b7,c7,t)}}
A.ef.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
if(isFinite(t)){s=a.b
t=!isFinite(s)||t<0||s<0}else t=!0
return t},
$S:1}
A.el.prototype={
$1(a){var t,s
for(t=this.a;t.h(0,a)!==a;a=s){s=t.h(0,a)
s.toString}return a},
$S:33}
A.eg.prototype={
$1(a){return u.x.a(a).a===this.a},
$S:30}
A.ej.prototype={
$1(a){return this.a===B.q?a.a:a.b},
$S:4}
A.ek.prototype={
$1(a){var t=this.b.b
return this.a===B.q?t.h(0,a).a:t.h(0,a).b},
$S:13}
A.eh.prototype={
$0(){var t=this.b.h(0,this.c)
t.toString
return this.a.$1(t)},
$S:68}
A.ei.prototype={
$1(a){return u.x.a(a).a===this.a},
$S:30}
A.aR.prototype={
Z(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c0.c,c2=!0
if(isFinite(c1))if(!(c1<0))if(!(c1>2)){t=c0.a
if(t>=0)if(t<=1e4){c2=c0.b
c2=!isFinite(c2)||c2<=0}}if(c2)throw A.e(A.z("Invalid force-layout settings",null))
c2=c3.a
t=c2.a
s=A.d(t.slice(0),A.u(t))
B.a.V(s)
r=s.length
t=u.N
q=u.H
p=A.j(t,q)
for(o=c0.b,n=0;n<r;n=l){m=n*3.141592653589793*(3-Math.sqrt(5))
l=n+1
k=o*Math.sqrt(l)
if(!(n<s.length))return A.a(s,n)
p.j(0,s[n],new A.b(k*Math.cos(m),k*Math.sin(m)))}c2=c2.b
j=A.d(c2.slice(0),A.u(c2))
B.a.P(j,new A.eA())
for(c2=c0.a,i=o*0.15,h=o*o,g=p.$ti.i("W<1,2>"),f=g.i("i.E"),e=0;e<c2;++e){d=A.j(t,q)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.q)(s),++b){a=s[b]
a0=p.h(0,a)
d.j(0,a,new A.b(-a0.a*0.015,-a0.b*0.015))}if(p.a===0)c=null
else{c=A.r(new A.W(p,g),f)
c=A.jY(c,0)}a1=new A.eF(c)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.q)(s),++b){a=s[b]
a0=d.h(0,a)
a0.toString
a2=p.h(0,a)
a2.toString
a2=a1.dj(a,a2,h,c1)
d.j(0,a,new A.b(a0.a+a2.a,a0.b+a2.b))}for(c=j.length,b=0;b<j.length;j.length===c||(0,A.q)(j),++b){a3=j[b]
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
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.q)(s),++b){a=s[b]
a8=d.h(0,a)
a0=a8.a
a2=a8.b
a4=a0*a0+a2*a2
if(Math.sqrt(a4)>0){a5=p.h(0,a)
a5.toString
a6=Math.sqrt(a4)
a4=Math.min(Math.sqrt(a4),a7)
p.j(0,a,new A.b(a5.a+a0/a6*a4,a5.b+a2/a6*a4))}}}a9=A.j(t,q)
c1=u.T
b0=new A.hp(o,A.j(u.dL,u.q),A.d([],c1),A.d([],c1))
for(c1=s.length,c2=c3.e,i=c2/2,h=c3.b,b1=0,b2=0,b=0;b<s.length;s.length===c1||(0,A.q)(s),++b){a=s[b]
g=h.h(0,a)
g.toString
f=p.h(0,a)
d=g.a
c=g.b
a0=f.a-d/2
f=f.b-c/2
b3=new A.b(a0,f)
b4=new A.eE(b0,g,c3)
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
b0.p(0,new A.m(g-i,f-i,d,f+c+i))
b1=Math.max(b1,d)}c1=a9.$ti.i("C<2>")
c2=u.V
q=a9.aB(0,new A.eB(new A.C(a9,c1).U(0,0,new A.eC(),c2),new A.C(a9,c1).U(0,0,new A.eD(),c2)),t,q)
return A.aA(b2===0?B.m:A.d([""+b2+" nodes adjusted to prevent rectangle overlap"],u.s),B.j,null,B.l,q,h)}}
A.eA.prototype={
$2(a,b){var t=u.p
return B.k.F(t.a(a).a,t.a(b).a)},
$S:50}
A.eE.prototype={
$1(a){var t=this.b,s=a.a,r=a.b
return!this.a.ah(new A.m(s,r,s+t.a,r+t.b).ab(this.c.e/2))},
$S:1}
A.eC.prototype={
$2(a,b){return Math.min(A.a_(a),u.H.a(b).a)},
$S:22}
A.eD.prototype={
$2(a,b){return Math.min(A.a_(a),u.H.a(b).b)},
$S:22}
A.eB.prototype={
$2(a,b){return new A.E(A.v(a),u.H.a(b).M(0,new A.b(this.a,this.b)),u.au)},
$S:23}
A.eF.prototype={
dj(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=A.d([],u.gf),i=this.a
if(i!=null)j.push(i)
for(i=b.a,t=b.b,s=d*d,r=B.z;q=j.length,q!==0;){if(0>=q)return A.a(j,-1)
p=j.pop()
q=p.d
if(q!=null)for(q=J.x(q);q.k();){o=q.gl()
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
B.a.t(j,q)}}}return r}}
A.cI.prototype={}
A.hp.prototype={
b0(a){return new A.aD(this.cw(a),u.bn)},
cw(a){var t=this
return function(){var s=a
var r=0,q=1,p=[],o,n,m,l,k
return function $async$b0(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=t.a,n=B.d.aN(s.a/o),m=s.c/o,l=s.b/o,o=s.d/o
case 2:if(!(n<=B.d.aN(m))){r=4
break}k=B.d.aN(l)
case 5:if(!(k<=B.d.aN(o))){r=7
break}r=8
return b.b=new A.P(n,k),1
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
ah(a){var t=this
if(t.bF(a))return B.a.J(t.d,a.gaC())
return B.a.J(t.c,a.gaC())||t.b0(a).J(0,new A.hq(t,a))},
p(a,b){var t,s,r,q,p,o,n=this
B.a.p(n.d,b)
if(n.bF(b)){B.a.p(n.c,b)
return}for(t=n.b0(b),s=t.$ti,t=new A.aL(t.a(),s.i("aL<1>")),r=n.b,s=s.c,q=u.T;t.k();){p=t.b
if(p==null)p=s.a(p)
o=r.h(0,p)
if(o==null){o=A.d([],q)
r.j(0,p,o)}B.a.p(o,b)}}}
A.hq.prototype={
$1(a){var t=this.a.b.h(0,u.dL.a(a))
if(t==null)t=B.w
return B.a.J(t,this.b.gaC())},
$S:73}
A.aS.prototype={
Z(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=this.b
if(!isFinite(b0)||b0<0)throw A.e(A.ce(b0,"spouseSpacing",a9))
t=u.N
s=A.j(t,t)
for(r=b1.a,q=r.a,p=q.length,o=0;o<p;++o){n=q[o]
s.j(0,n,n)}m=new A.eJ(s)
for(l=this.a,k=l.length,o=0;o<l.length;l.length===k||(0,A.q)(l),++o){j=l[o]
i=j.a
h=j.b
if(s.B(i)&&s.B(h))s.j(0,m.$1(h),m.$1(i))}g=A.j(t,u.h)
for(o=0;o<p;++o){n=q[o]
J.bT(g.ai(m.$1(n),new A.eG()),n)}f=A.j(t,u.Y)
for(s=g.$ti,q=s.i("W<1,2>"),p=new A.W(g,q).gn(0),l=b1.c,k=u.V,j=l===B.e;p.k();){e=p.d
d=e.b
c=J.a7(d)
b=c.U(d,0,new A.eH(b1),k)
a=c.gm(d)
if(typeof b!=="number")return b.ac()
a0=b+b0*(a-1)
a1=c.U(d,0,new A.eI(b1),k)
d=e.a
f.j(0,d,l===B.c||j?new A.ai(a0,a1):new A.ai(a1,a0))}a2=A.d([],u.b)
a3=A.bb(u.fz)
for(r=r.b,p=r.length,o=0;o<p;++o){a4=r[o]
i=m.$1(a4.b)
h=m.$1(a4.c)
if(i!==h&&a3.p(0,new A.P(i,h)))B.a.p(a2,new A.L(a4.a,i,h,a9,a9,a9,B.h))}r=b1.d
a5=B.ag.ag(A.cq(A.de(a2,B.x,new A.G(g,s.i("G<1>"))),r,l,b1.f,f,b1.e))
a6=A.j(t,u.H)
for(t=new A.W(g,q).gn(0),s=b1.b,q=a5.b;t.k();){e=t.d
for(p=J.x(e.b),k=e.a,a7=0;p.k();){d=p.gl()
c=f.h(0,k)
c.toString
b=l!==B.c
a8=!b||j?c.b:c.a
c=q.h(0,k)
c.toString
a=(a8-(!b||j?s.h(0,d).b:s.h(0,d).a))*r.c
a=!b||j?new A.b(a7,a):new A.b(a,a7)
a6.j(0,d,new A.b(c.a+a.a,c.b+a.b))
a7+=(!b||j?s.h(0,d).a:s.h(0,d).b)+b0}}return A.aA(a5.e.gm(0)===0?B.m:B.ao,B.j,a9,B.l,a6,s)}}
A.eJ.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.h(0,s)!==s;s=r){r=t.h(0,s)
r.toString}return s},
$S:33}
A.eG.prototype={
$0(){return A.d([],u.s)},
$S:14}
A.eH.prototype={
$2(a,b){return A.a_(a)+this.a.d_(A.v(b))},
$S:25}
A.eI.prototype={
$2(a,b){return Math.max(A.a_(a),this.a.df(A.v(b)))},
$S:25}
A.aU.prototype={
Z(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c
if(!isFinite(g)||g<0)throw A.e(A.ce(g,"padding",null))
g=u.N
t=A.j(g,u.R)
for(s=a.a.c,r=s.length,q=0;q<r;++q){p=s[q]
t.j(0,p.a,p)}s=A.j(g,g)
for(r=t.$ti,o=new A.a5(t,t.r,t.e,r.i("a5<2>"));o.k();){n=o.d
for(m=n.e.a,l=A.l(m),k=new A.a6(m,m.r,l.i("a6<1>")),k.c=m.e,n=n.a,l=l.c;k.k();){m=k.d
s.j(0,m==null?l.a(m):m,n)}}r=r.i("C<2>")
j=A.r(new A.C(t,r),r.i("i.E"))
B.a.P(j,new A.eR(new A.eS(t)))
i=A.j(g,u.e2)
h=new A.eT(this,a,s,t,i)
for(g=j.length,q=0;q<j.length;j.length===g||(0,A.q)(j),++q){t=j[q].a
i.j(0,t,h.$1(t))}return h.$1(null)}}
A.eS.prototype={
$1(a){var t,s,r
for(t=this.a,s=0;r=a.c,r!=null;a=r){++s
r=t.h(0,r)
r.toString}return s},
$S:47}
A.eR.prototype={
$2(a,b){var t,s=u.R
s.a(a)
s.a(b)
s=this.a
t=J.iW(s.$1(b),s.$1(a))
return t===0?B.k.F(a.a,b.a):t},
$S:53}
A.eT.prototype={
$1(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=u.N,a8=A.j(a7,u.C)
for(t=a6.b,s=t.a,r=s.a,q=A.u(r),p=q.i("p(1)").a(new A.eU(a6.c,a9)),r=B.a.gn(r),q=new A.ae(r,p,q.i("ae<1>"));q.k();){p=r.gl()
a8.j(0,p,A.aJ([p],a7))}for(r=a6.d,q=A.l(r).i("C<2>"),p=q.i("p(i.E)").a(new A.eV(a9)),r=new A.C(r,q).gn(0),q=new A.ae(r,p,q.i("ae<i.E>"));q.k();){p=r.gl().a
a8.j(0,p,s.aE(p))}r=A.j(a7,a7)
for(q=a8.$ti,p=new A.W(a8,q.i("W<1,2>")).gn(0);p.k();){o=p.d
for(n=o.b,n=n.gn(n),m=o.a;n.k();)r.j(0,n.gl(),m)}p=A.j(a7,u.Y)
for(n=q.i("aI<1>"),m=new A.aI(a8,a8.r,a8.e,n),l=t.b,k=a6.e;m.k();){j=m.d
if(k.B(j)){i=k.h(0,j).c
i=new A.ai(i.c-i.a,i.d-i.b)}else{i=l.h(0,j)
i.toString}p.j(0,j,i)}s=s.b
m=A.u(s)
h=A.de(new A.ar(new A.F(s,m.i("p(1)").a(new A.eW(r)),m.i("F<1>")),m.i("L(1)").a(new A.eX(r)),m.i("ar<1,L>")),B.x,new A.G(a8,q.i("G<1>")))
s=a9==null
r=a6.a
q=s?r.b:r.a
g=q.ag(A.cq(h,t.d,t.c,t.f,p,t.e))
if(s)f=B.z
else{t=r.c
f=new A.b(t,t)}e=A.j(a7,u.H)
d=A.j(a7,u.z)
t=A.c_(g.e,a7)
a7=A.r(g.f,a7)
for(q=new A.aI(a8,a8.r,a8.e,n),p=g.b,n=g.c,m=n.a,j=n.b,i=f.a,c=f.b;q.k();){b=q.d
a=p.h(0,b)
a0=a.a-m+i
a=a.b-j+c
a1=k.h(0,b)
if(a1 instanceof A.bA){for(b=a1.b.gu(),b=b.gn(b),a2=a1.c,a3=a2.a,a2=a2.b;b.k();){a4=b.gl()
a5=a4.a
a4=a4.b
e.j(0,a5,new A.b(a0+a4.a-a3,a+a4.b-a2))}for(b=a1.d.gu(),b=b.gn(b),a3=a0-a3,a2=a-a2;b.k();){a=b.gl()
d.j(0,a.a,a.b.aS(new A.b(a3,a2)))}t.t(0,a1.e)
B.a.t(a7,a1.f)}else e.j(0,b,new A.b(a0,a))}if(!s){s=2*r.c
d.j(0,a9,new A.m(0,0,0+(n.c-m+s),0+(n.d-j+s)))}return A.aA(a7,t,null,d,e,l)},
$S:54}
A.eU.prototype={
$1(a){return this.a.h(0,A.v(a))==this.b},
$S:0}
A.eV.prototype={
$1(a){return u.R.a(a).c==this.a},
$S:5}
A.eW.prototype={
$1(a){var t,s,r
u.p.a(a)
t=this.a
s=a.b
if(t.B(s)){r=a.c
t=t.B(r)&&t.h(0,s)!=t.h(0,r)}else t=!1
return t},
$S:6}
A.eX.prototype={
$1(a){var t,s
u.p.a(a)
t=this.a
s=t.h(0,a.b)
s.toString
t=t.h(0,a.c)
t.toString
return new A.L(a.a,s,t,null,null,null,B.h)},
$S:71}
A.f5.prototype={
ci(a,b,c,d,e,f){var t,s,r,q,p,o,n,m=this
for(t=d.length,s=m.f,r=m.e,q=0;q<d.length;d.length===t||(0,A.q)(d),++q){p=d[q]
o=p.a
n=p.b
if(!(o>=0&&o<s.length))return A.a(s,o)
J.bT(s[o],n)
if(!(n>=0&&n<r.length))return A.a(r,n)
J.bT(r[n],o)}m.r=m.bx(b,A.la(m.b.length,u.S))
m.aK()},
bx(a,b){var t,s,r,q,p,o,n,m
u.hb.a(b)
t=J.dp(a,u.L)
for(s=u.Z,r=0;r<a;++r)t[r]=A.d([],s)
for(s=J.x(b),q=this.b,p=q.length;s.k();){o=s.gl()
if(o>>>0!==o||o>=p)return A.a(q,o)
n=q[o]
if(!(n>=0&&n<t.length))return A.a(t,n)
B.a.p(t[n],o)}s=A.d([],u.O)
for(q=t.length,m=0;m<q;++m)s.push(new Int32Array(A.d4(t[m])))
return s},
aK(){var t,s,r,q,p,o,n,m,l
for(t=this.r,s=t.length,r=this.w,q=r.$flags|0,p=0;p<s;++p){o=t[p]
for(n=o.length,m=0;m<n;++m){l=o[m]
q&2&&A.I(r)
if(!(l>=0&&l<r.length))return A.a(r,l)
r[l]=m}}},
aJ(){var t,s,r,q=A.d([],u.O)
for(t=this.r,s=t.length,r=0;r<t.length;t.length===s||(0,A.q)(t),++r)q.push(new Int32Array(A.d4(t[r])))
return q},
dg(a,b){var t,s,r,q,p=this
p.x=p.aX()
if(b===0){p.b5(a)
return}t=p.aJ()
p.bQ(b)
p.b5(a)
if(p.x===0)return
s=p.aJ()
r=p.x
q=p.y
p.y=!1
p.r=p.cO(t)
p.aK()
p.x=p.aX()
p.bQ(b)
p.b5(a)
if(p.x>=r){p.r=s
p.x=r
p.y=q
p.aK()}},
cO(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
u.dg.a(a)
t=c.b.length
s=new Uint8Array(t)
r=u.Z
q=A.d([],r)
for(p=a.length,o=c.f,n=c.e,m=0;l=a.length,m<l;a.length===p||(0,A.q)(a),++m){k=a[m]
for(l=k.length,j=0;j<l;++j){i=k[j]
if(!(i>=0&&i<t))return A.a(s,i)
if(s[i]!==0)continue
h=A.d([i],r)
while(g=h.length,g!==0){if(0>=g)return A.a(h,-1)
f=h.pop()
if(!(f>=0&&f<t))return A.a(s,f)
if(s[f]!==0)continue
if(!(f<t))return A.a(s,f)
s[f]=1
B.a.p(q,f)
if(!(f<n.length))return A.a(n,f)
g=J.jy(n[f])
e=g.$ti
g=new A.M(g,g.gm(0),e.i("M<t.E>"))
e=e.i("t.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.p(h,d)}if(!(f<o.length))return A.a(o,f)
g=J.jy(o[f])
e=g.$ti
g=new A.M(g,g.gm(0),e.i("M<t.E>"))
e=e.i("t.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.p(h,d)}}}}return c.bx(l,q)},
bQ(a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.aJ(),d=f.x,c=f.b.length,b=new Float64Array(c),a=f.w,a0=a.$flags|0,a1=a.length,a2=f.f,a3=f.e,a4=0
for(;;){if(!(a4<a5&&d>0))break
t=(a4&1)===0
for(s=0;r=f.r,q=r.length,s<q;++s){p=t?s:q-1-s
if(!(p>=0))return A.a(r,p)
o=r[p]
for(r=o.length,n=0;n<r;++n){m=o[n]
if(t){if(!(m>=0&&m<a3.length))return A.a(a3,m)
l=a3[m]}else{if(!(m>=0&&m<a2.length))return A.a(a2,m)
l=a2[m]}q=J.K(l)
if(q.gv(l)){if(!(m>=0&&m<a1))return A.a(a,m)
q=a[m]
if(!(m<c))return A.a(b,m)
b[m]=q
continue}for(p=q.gn(l),k=0;p.k();){j=p.gl()
if(j>>>0!==j||j>=a1)return A.a(a,j)
k+=a[j]}q=q.gm(l)
if(!(m>=0&&m<c))return A.a(b,m)
b[m]=k/q}i=B.y.ao(o)
B.a.P(i,new A.f7(f,b))
for(q=i.length,p=o.$flags|0,h=0;h<q;++h){j=i[h]
p&2&&A.I(o)
if(!(h<r))return A.a(o,h)
o[h]=j
a0&2&&A.I(a)
if(!(j>=0&&j<a1))return A.a(a,j)
a[j]=h}}g=f.aX()
if(g<d){e=f.aJ()
d=g}++a4}f.r=e
f.x=d
f.aK()},
aX(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(t=this.f,s=this.w,r=s.length,q=0,p=0;o=p+1,n=this.r,m=n.length,o<m;p=o){l=n[o].length+1
k=new Int32Array(l)
if(!(p<m))return A.a(n,p)
n=n[p]
m=n.length
j=0
i=0
for(;i<m;++i){h=n[i]
if(!(h>=0&&h<t.length))return A.a(t,h)
g=J.x(t[h])
while(g.k()){f=g.gl()
if(f>>>0!==f||f>=r)return A.a(s,f)
e=s[f]+1
d=0
for(;e>0;e-=(e&-e)>>>0){if(!(e<l))return A.a(k,e)
d+=k[e]}q+=j-d}if(!(h<t.length))return A.a(t,h)
g=J.x(t[h])
while(g.k()){f=g.gl()
if(f>>>0!==f||f>=r)return A.a(s,f)
e=s[f]+1
for(;e<l;e+=(e&-e)>>>0){if(!(e>=0))return A.a(k,e)
f=k[e]
if(!(e<l))return A.a(k,e)
k[e]=f+1}}if(!(h<t.length))return A.a(t,h)
j+=J.al(t[h])}}return q},
b5(a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a0.w,a2=a1.$flags|0,a3=a0.e,a4=a0.f,a5=a1.length,a6=a8,a7=0
for(;;){if(!(a7<4&&a6>0&&a0.x>0))break
for(t=a0.r,s=t.length,r=!1,q=0;q<t.length;t.length===s||(0,A.q)(t),++q){p=t[q]
for(o=p.length,n=p.$flags|0,m=0;l=m+1,l<o;m=l){if(!(m<o))return A.a(p,m)
k=p[m]
j=p[l]
if(!(k>=0&&k<a3.length))return A.a(a3,k)
i=J.al(a3[k])
if(!(j>=0&&j<a3.length))return A.a(a3,j)
h=J.al(a3[j])
if(!(k<a4.length))return A.a(a4,k)
g=J.al(a4[k])
if(!(j<a4.length))return A.a(a4,j)
f=i*h+g*J.al(a4[j])
if(f>a6){a0.y=!0
return}a6-=f
for(i=[a3,a4],e=0,d=0;d<2;++d){c=i[d]
if(!(k<c.length))return A.a(c,k)
h=J.x(c[k])
while(h.k()){g=h.gl()
if(!(j<c.length))return A.a(c,j)
b=J.x(c[j])
while(b.k()){a=b.gl()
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
cR(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
for(t=d.f,s=d.a,r=0,q=0;q<t.length;++q)for(p=J.x(t[q]),o=q<s;p.k();){n=p.gl()
r+=o&&n<s?2:1}for(t=r*a,p=d.c,o=p.length,m=null,l=1/0,k=0;k<4;++k){j=d.cm(B.ap[k],24)
for(n=j.length,i=1/0,h=-1/0,q=0;q<s;++q){if(!(q<n))return A.a(j,q)
g=j[q]
if(!(q<o))return A.a(p,q)
f=p[q]/2
i=Math.min(i,g-f)
h=Math.max(h,g+f)}e=(d.aV(j)+t)*Math.max(1,h-i)
if(e<l*0.98){l=e
m=j}}return m==null?d.bG():m},
cm(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b={}
c.z=-1/0
c.Q=1/0
t=c.bG()
if(c.r.length<2)return t
b.a=new Float64Array(A.d4(t))
b.b=c.aV(t)
b.c=0
s=new A.f6(b,c,t)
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
c.Q=m/2*a}for(l=n-1;l>=0;--l)c.au(l,t,!0,!1)
for(l=n+1;l<c.r.length;++l)c.au(l,t,!1,!0)
s.$0()
d=0
for(;;){if(!(d<a0&&b.c<6))break
if((d&1)===0)for(l=c.r.length-1,r=d>=4;l>=0;--l)c.au(l,t,!0,r)
else for(r=d>=4,l=0;l<c.r.length;++l)c.au(l,t,r,!0)
s.$0();++d}B.f.aj(t,0,b.a)
c.as=!0
b.c=0
d=0
for(;;){if(!(d<a0&&b.c<6))break
for(r=(d&1)===0,l=0;q=c.r.length,l<q;++l)c.au(r?l:q-1-l,t,!0,!0)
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
aV(a){var t,s,r,q,p,o,n,m,l,k
for(t=this.f,s=a.length,r=this.a,q=0,p=0;p<t.length;++p)for(o=J.x(t[p]),n=p<r;o.k();){m=o.gl()
l=n&&m<r?2:1
if(!(p<s))return A.a(a,p)
k=a[p]
if(m>>>0!==m||m>=s)return A.a(a,m)
q+=l*Math.abs(k-a[m])}return q},
au(b4,b5,b6,b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=b2.r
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
e=J.x(l[f])
d=f<j
while(e.k()){c=e.gl()
if(b2.as){a0=c<j&&d?2:1
if(c>>>0!==c||c>=k)return A.a(b5,c)
a1=b5[c]
if(!(f<k))return A.a(b5,f)
a2=a0/Math.max(0.5,Math.abs(a1-b5[f]))}else a2=c<j&&d?2:1
if(c>>>0!==c||c>=k)return A.a(b5,c)
b+=a2*b5[c]
a+=a2}}if(b6){if(!(f>=0&&f<i.length))return A.a(i,f)
e=J.x(i[f])
d=f<j
while(e.k()){c=e.gl()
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
l=B.y.gC(t)
if(!(l>=0&&l<n))return A.a(b3,l)
a7=m+b3[l]/2
l=b2.Q
m=B.y.gG(t)
if(!(m>=0&&m<n))return A.a(b3,m)
m=b3[m]
b3=s-1
if(!(b3>=0))return A.a(o,b3)
a8=Math.max(a7,l-m/2-o[b3])
for(a9=0;a9<h;a9=b0){if(!(a9<s))return A.a(r,a9)
a3=B.d.bX(r[a9],a7,a8)
b0=a9+1
if(b0<h){if(!(b0<s))return A.a(p,b0)
b1=p[b0]}else b1=s
for(g=p[a9],b3=b5.$flags|0;g<b1;++g){if(!(g>=0&&g<s))return A.a(t,g)
n=t[g]
m=o[g]
b3&2&&A.I(b5)
if(!(n>=0&&n<k))return A.a(b5,n)
b5[n]=a3+m}}}}
A.f7.prototype={
$2(a,b){var t,s,r,q
A.A(a)
A.A(b)
t=this.b
s=t.length
if(!(a>=0&&a<s))return A.a(t,a)
r=t[a]
if(!(b>=0&&b<s))return A.a(t,b)
q=B.d.F(r,t[b])
if(q!==0)t=q
else{t=this.a.w
s=t.length
if(!(a<s))return A.a(t,a)
r=t[a]
if(!(b<s))return A.a(t,b)
t=r-t[b]}return t},
$S:26}
A.f6.prototype={
$0(){var t=this.c,s=this.b.aV(t),r=this.a,q=r.b
if(s<q*0.9999-0.000001)r.c=0
else ++r.c
if(s<q){r.b=s
r.a=new Float64Array(A.d4(t))}},
$S:80}
A.bz.prototype={
al(){return"LayerRanking."+this.b}}
A.aH.prototype={
cB(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=u.N,a9=u.S,b0=A.cr(b2.bd(),a8,a9),b1=this.d
if(b1===B.I||b0.a===0)return b0
t=b2.a
s=A.d(t.slice(0),A.u(t))
B.a.P(s,new A.f9(b0))
r=A.j(a8,a9)
for(q=t.length,p=b2.e,o=b2.d,n=u.s,m=0;m<q;++m){l=t[m]
if(r.B(l))continue
k=A.aJ([l],a8)
j=A.d([l],n)
i=b0.h(0,l)
i.toString
for(h=i,g=0;g<j.length;++g){f=j[g]
i=b0.h(0,f)
i.toString
h=Math.max(h,i)
i=o.h(0,f)
i.toString
i=A.r(J.b4(i,new A.fa(),a8),a8)
e=p.h(0,f)
e.toString
B.a.t(i,J.b4(e,new A.fb(),a8))
e=i.length
d=0
for(;d<i.length;i.length===e||(0,A.q)(i),++d){c=i[d]
if(k.p(0,c))B.a.p(j,c)}}for(i=k.$ti,e=new A.a6(k,k.r,i.i("a6<1>")),e.c=k.e,i=i.c;e.k();){b=e.d
r.j(0,b==null?i.a(b):b,h)}}a=A.j(a8,a9)
for(a8=A.u(s).i("T<1>"),t=new A.T(s,a8),t=new A.M(t,t.gm(0),a8.i("M<t.E>")),q=a8.i("t.E");t.k();){n=t.d
if(n==null)n=q.a(n)
i=p.h(0,n)
i.toString
if(J.d6(i)){i=r.h(0,n)
i.toString}else{i=p.h(0,n)
i.toString
i=J.b4(i,new A.fc(a),a9).X(0,B.D)}a.j(0,n,i)}if(b1===B.J)return a
a0=new A.ff(b2)
b1=a0.$1(a)
t=a0.$1(b0)
if(typeof b1!=="number")return b1.aF()
if(typeof t!=="number")return A.aF(t)
a1=b1<t?a:b0
for(a2=0;a2<8;++a2){b1=J.x((a2&1)===0?new A.T(s,a8):s)
a3=!1
while(b1.k()){t=b1.gl()
q=o.h(0,t)
q.toString
n=p.h(0,t)
n.toString
i=J.K(q)
e=J.K(n)
a4=i.gm(q)-e.gm(n)
if(a4===0)continue
a5=i.gv(q)?1:i.a6(q,new A.fd(a1),a9).X(0,B.W)
if(e.gv(n)){q=r.h(0,t)
q.toString
a6=q}else a6=e.a6(n,new A.fe(a1),a9).X(0,B.D)
a7=a4<0?a6:a5
q=a1.h(0,t)
q.toString
if(a4*(a7-q)<0){a1.j(0,t,a7)
a3=!0}}if(!a3)break}return a1},
co(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="Fixed ranks conflict at ",a2=this.cB(a4),a3=this.e
if(a3.gv(a3))return a2
for(t=a3.gu(),t=t.gn(t);t.k();){s=t.gl()
r=s.a
if(!a2.B(r)||s.b<1)throw A.e(A.z("Invalid fixed rank for "+r,null))}q=a4.bd()
t=a4.a
p=A.d(t.slice(0),A.u(t))
B.a.P(p,new A.f8(q))
t=u.N
s=u.S
o=A.j(t,s)
for(r=p.length,n=a4.d,m=0;m<p.length;p.length===r||(0,A.q)(p),++m){l=p[m]
k=n.h(0,l)
k.toString
k=J.x(k)
j=1
while(k.k()){i=o.h(0,k.gl().b)
i.toString
j=Math.max(j,i+1)}h=a3.h(0,l)
k=h==null
if(!k&&h<j)throw A.e(A.z(a1+l,null))
o.j(0,l,k?j:h)}g=A.j(t,s)
for(r=A.u(p).i("T<1>"),k=new A.T(p,r),k=new A.M(k,k.gm(0),r.i("M<t.E>")),i=a4.e,r=r.i("t.E");k.k();){f=k.d
if(f==null)f=r.a(f)
e=a3.h(0,f)
d=i.h(0,f)
d.toString
d=J.x(d)
while(d.k()){c=g.h(0,d.gl().c)
if(c!=null){b=c-1
e=e==null?b:Math.min(e,b)}}if(e!=null){d=o.h(0,f)
d.toString
if(e<d)throw A.e(A.z(a1+f,null))
g.j(0,f,e)}}a=A.j(t,s)
for(t=p.length,m=0;m<p.length;p.length===t||(0,A.q)(p),++m){l=p[m]
s=o.h(0,l)
s.toString
r=n.h(0,l)
r.toString
r=J.x(r)
j=s
while(r.k()){s=a.h(0,r.gl().b)
s.toString
j=Math.max(j,s+1)}s=a2.h(0,l)
s.toString
a0=Math.max(j,s)
if(g.h(0,l)!=null){s=g.h(0,l)
s.toString
a0=Math.min(a0,s)}s=a3.h(0,l)
a.j(0,l,s==null?a0:s)}return a},
Z(d3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=this
for(t=d2.a,s=d2.b,r=d2.c,q=u.N,p=u.S,o=A.au(["crossingSweeps",t,"maxDummyNodes",s,"crossingRefinementBudget",r],q,p),o=new A.W(o,A.l(o).i("W<1,2>")).gn(0);o.k();){n=o.d
m=n.b
if(m<0)throw A.e(A.ce(m,n.a,"Must be nonnegative"))}l=d3.a
k=A.bb(q)
o=u.s
j=A.d([],o)
for(m=l.a,i=m.length,h=l.e,g=u.aK,f=0;f<i;++f){e=m[f]
if(!k.p(0,e))continue
d=A.d([new A.P(e,0)],g)
while(d.length!==0){c=B.a.gG(d)
b=c.a
a=c.b
a0=h.h(0,b)
a0.toString
a1=J.K(a0)
if(a===a1.gm(a0)){B.a.p(j,b)
if(0>=d.length)return A.a(d,-1)
d.pop()
continue}B.a.j(d,d.length-1,new A.P(b,a+1))
if(k.p(0,a1.h(a0,a).c))B.a.p(d,new A.P(a1.h(a0,a).c,0))}}a2=A.j(q,p)
for(h=u.bJ,g=new A.T(j,h),g=new A.M(g,g.gm(0),h.i("M<t.E>")),a0=l.d,h=h.i("t.E"),a3=0;g.k();){a1=g.d
if(a1==null)a1=h.a(a1)
if(a2.B(a1))continue
d=A.d([a1],o)
a2.j(0,a1,a3)
while(a1=d.length,a1!==0){if(0>=a1)return A.a(d,-1)
a1=a0.h(0,d.pop())
a1.toString
a1=J.x(a1)
while(a1.k()){a4=a1.gl().b
if(!a2.B(a4)){a2.j(0,a4,a3)
B.a.p(d,a4)}}}++a3}h=A.j(q,p)
for(a5=0;a5<i;++a5)h.j(0,m[a5],a5)
g=A.j(q,p)
for(a5=0;a0=j.length,a5<a0;++a5){a1=a0-1-a5
if(!(a1>=0))return A.a(j,a1)
g.j(0,j[a1],a5)}a6=A.ah(a3,0,!1,p)
a7=A.ah(a3,0,!1,p)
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
B.a.j(a7,a9,a7[a9]+1)}}a1=A.j(q,p)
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
g=h.i("p(1)")
a4=h.i("F<1>")
a9=h.i("ar<1,f>")
b3=A.c_(new A.ar(new A.F(a0,g.a(new A.fh(a2,a1)),a4),h.i("f(1)").a(new A.fi()),a9),a9.i("i.E"))
b4=A.de(new A.F(a0,g.a(new A.fj(b3)),a4),B.x,m)
b5=d2.co(b4)
b6=A.d([],o)
p=A.j(q,p)
for(a5=0;a5<i;++a5)p.j(0,m[a5],a5)
o=A.l(b5).i("C<2>")
o=A.c_(new A.C(b5,o),o.i("i.E"))
b7=A.r(o,A.l(o).c)
B.a.V(b7)
b8=b7.length===0?0:B.a.gG(b7)
o=A.d([],u.Z)
for(f=0;f<i;++f){h=b5.h(0,m[f])
h.toString
o.push(h-1)}b9=A.d([],u.ce)
for(h=b4.b,g=h.length,c0=0,f=0;f<g;++f){a8=h[f]
a0=a8.b
a1=b5.h(0,a0)
a1.toString
a4=a8.c
a9=b5.h(0,a4)
a9.toString
c1=a9-a1
if(c1>1&&c0+c1-1>s){B.a.p(b6,"Long-edge normalization budget reached: "+a8.a)
continue}a0=p.h(0,a0)
a0.toString
for(c2=a1+1,c3=a0;c2<a9;++c2,c3=c4){c4=o.length
B.a.p(o,c2-1);++c0
B.a.p(b9,new A.P(c3,c4))}a0=p.h(0,a4)
a0.toString
B.a.p(b9,new A.P(c3,a0))}s=o.length
c5=new Float64Array(s)
for(p=d3.b,h=d3.c,g=h===B.e,a5=0;a5<i;++a5){a0=m[a5]
a0=h===B.c||g?p.h(0,a0).a:p.h(0,a0).b
if(!(a5<s))return A.a(c5,a5)
c5[a5]=a0}s=d3.e
c6=A.lg(c5,b8,new Int32Array(A.d4(o)),b9,i,s)
c6.dg(r,t)
if(c6.y)B.a.p(b6,"Crossing refinement budget reached")
c7=new Float64Array(b8)
c8=new Float64Array(b8)
for(a5=0;a5<i;++a5){if(!(a5<o.length))return A.a(o,a5)
c9=o[a5]
if(!(c9>=0&&c9<b8))return A.a(c7,c9)
t=c7[c9]
r=m[a5]
r=h===B.c||g?p.h(0,r).b:p.h(0,r).a
r=Math.max(t,r)
if(!(c9<b8))return A.a(c7,c9)
c7[c9]=r}for(t=d3.f,d0=0,c9=0;c9<b8;++c9){if(!(c9<b8))return A.a(c8,c9)
c8[c9]=d0
if(!(c9<b8))return A.a(c7,c9)
d0+=c7[c9]+t}d1=new A.fk(l,c5,d3,c8,o,c7).$1(c6.cR(s+t))
t=A.r(b6,q)
t.push("Layer crossings: "+c6.x)
return A.aA(t,b3,null,B.l,d1,p)}}
A.f9.prototype={
$2(a,b){var t,s
A.v(a)
A.v(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.F(s,t)},
$S:7}
A.fa.prototype={
$1(a){return u.p.a(a).b},
$S:2}
A.fb.prototype={
$1(a){return u.p.a(a).c},
$S:2}
A.fc.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:15}
A.ff.prototype={
$1(a){return B.a.U(this.a.b,0,new A.fg(u.d.a(a)),u.S)},
$S:40}
A.fg.prototype={
$2(a,b){var t,s
A.A(a)
u.p.a(b)
t=this.a
s=t.h(0,b.c)
s.toString
t=t.h(0,b.b)
t.toString
return a+s-t},
$S:20}
A.fd.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).b)
t.toString
return t+1},
$S:15}
A.fe.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:15}
A.f8.prototype={
$2(a,b){var t,s
A.v(a)
A.v(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.F(s,t)},
$S:7}
A.fh.prototype={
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
A.fi.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.fj.prototype={
$1(a){return!this.a.A(0,u.p.a(a).a)},
$S:6}
A.fk.prototype={
$1(a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this
for(t=a2.a.a,s=t.length,r=a3.length,q=a2.b,p=q.length,o=1/0,n=0;n<s;++n){if(!(n<r))return A.a(a3,n)
m=a3[n]
if(!(n<p))return A.a(q,n)
o=Math.min(o,m-q[n]/2)}m=A.j(u.N,u.H)
for(l=a2.c,k=a2.d,j=a2.e,i=k.length,h=l.d,g=a2.f,f=g.length,e=l.b,n=0;n<s;++n){d=t[n]
if(!(n<r))return A.a(a3,n)
c=a3[n]
if(!(n<p))return A.a(q,n)
c=c-q[n]/2-o
if(!(n<j.length))return A.a(j,n)
b=j[n]
if(!(b>=0&&b<i))return A.a(k,b)
a=k[b]
if(!(b<f))return A.a(g,b)
b=g[b]
a0=l.c
a1=a0!==B.c
b=a+(b-(!a1||a0===B.e?e.h(0,d).b:e.h(0,d).a))*h.c
m.j(0,d,!a1||a0===B.e?new A.b(c,b):new A.b(b,c))}return m},
$S:74}
A.aX.prototype={
Z(b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=this.a
if(!isFinite(b4))throw A.e(A.ce(b4,"startAngle",b3))
t=b5.a
if(t.d.gI().J(0,new A.hu()))throw A.e(A.z("RadialTreeLayout requires a forest.",b3))
s=t.bf()
if(s.length===0)return A.aA(B.m,B.j,b3,B.l,B.aq,b5.b)
r=u.N
q=u.S
p=A.j(r,q)
for(o=A.u(s),n=o.i("T<1>"),m=new A.T(s,n),m=new A.M(m,m.gm(0),n.i("M<t.E>")),l=t.e,n=n.i("t.E");m.k();){k=m.d
if(k==null)k=n.a(k)
j=l.h(0,k)
j.toString
p.j(0,k,Math.max(1,A.jm(J.jx(j,0,new A.hv(p),q))))}n=o.i("F<1>")
i=A.r(new A.F(s,o.i("p(1)").a(new A.hw(b5)),n),n.i("i.E"))
h=B.a.U(i,0,new A.hx(p),q)
g=A.j(r,u.a6)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.q)(i),++f){e=i[f]
n=p.h(0,e)
n.toString
d=6.283185307179586*n/h
g.j(0,e,new A.P(b4,d))
b4+=d}c=t.bd()
b=A.j(q,u.h)
for(t=s.length,f=0;f<s.length;s.length===t||(0,A.q)(s),++f){e=s[f]
a=g.h(0,e)
a0=a.a
q=l.h(0,e)
q.toString
q=J.x(q)
o=a.b
while(q.k()){n=q.gl().c
m=p.h(0,n)
m.toString
k=p.h(0,e)
k.toString
d=o*m/k
g.j(0,n,new A.P(a0,d))
a0+=d}q=c.h(0,e)
q.toString
J.bT(b.ai(q,new A.hy()),e)}a0=new A.ht(g)
t=b5.b
q=u.V
a1=t.gI().U(0,0,new A.hz(),q)
o=u.H
a2=A.j(r,o)
n=b.$ti.i("G<1>")
m=A.r(new A.G(b,n),n.i("i.E"))
B.a.V(m)
l=m.length
k=a1+b5.f
j=a1+b5.e
a3=0
f=0
for(;f<m.length;m.length===l||(0,A.q)(m),++f){a4=m[f]
a5=b.h(0,a4)
a5.toString
a6=J.a7(a5)
a6.P(a5,new A.hA(a0))
a7=new A.G(b,n).gn(0)
if(!a7.k())A.b3(A.ao())
if(a4!==a7.gl())a3+=k
if(a6.gm(a5)>1){for(a8=6.283185307179586,a9=0;a9<a6.gm(a5);a9=b0){b0=a9+1
if(b0<a6.gm(a5))b1=a0.$1(a6.h(a5,b0))
else{b2=a0.$1(a6.gC(a5))
if(typeof b2!=="number")return b2.ac()
b1=b2+6.283185307179586}b2=a0.$1(a6.h(a5,a9))
if(typeof b2!=="number")return A.aF(b2)
a8=Math.min(a8,b1-b2)}a3=Math.max(a3,j/(2*Math.sin(a8/2)))}for(a5=a6.gn(a5);a5.k();){a6=a5.gl()
b2=t.h(0,a6)
b2.toString
a2.j(0,a6,new A.b(a3*Math.cos(a0.$1(a6))-b2.a/2,a3*Math.sin(a0.$1(a6))-b2.b/2))}}n=a2.$ti.i("C<2>")
m=n.i("h(i.E)")
l=n.i("i.E")
return A.aA(B.m,B.j,b3,B.l,a2.aB(0,new A.hB(A.aW(new A.C(a2,n),m.a(new A.hC()),l,q).X(0,B.o),A.aW(new A.C(a2,n),m.a(new A.hD()),l,q).X(0,B.o)),r,o),t)}}
A.hu.prototype={
$1(a){return J.al(u._.a(a))>1},
$S:32}
A.hv.prototype={
$2(a,b){var t
A.A(a)
t=this.a.h(0,u.p.a(b).c)
t.toString
return a+t},
$S:20}
A.hw.prototype={
$1(a){var t=this.a.a.d.h(0,A.v(a))
t.toString
return J.d6(t)},
$S:0}
A.hx.prototype={
$2(a,b){var t
A.A(a)
t=this.a.h(0,A.v(b))
t.toString
return a+t},
$S:107}
A.hy.prototype={
$0(){return A.d([],u.s)},
$S:14}
A.ht.prototype={
$1(a){var t=this.a
return t.h(0,a).a+t.h(0,a).b/2},
$S:13}
A.hz.prototype={
$2(a,b){var t,s
A.a_(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:12}
A.hA.prototype={
$2(a,b){var t
A.v(a)
A.v(b)
t=this.a
return J.iW(t.$1(a),t.$1(b))},
$S:7}
A.hC.prototype={
$1(a){return u.H.a(a).a},
$S:4}
A.hD.prototype={
$1(a){return u.H.a(a).b},
$S:4}
A.hB.prototype={
$2(a,b){return new A.E(A.v(a),u.H.a(b).M(0,new A.b(this.a,this.b)),u.au)},
$S:23}
A.aY.prototype={
gav(){return!0},
Z(a){var t,s,r,q,p,o,n,m=this.a.ag(a),l=a.c,k=new A.hF(this,l===B.c||l===B.e,m)
l=u.N
t=A.j(l,u.H)
for(s=m.b.gu(),s=s.gn(s),r=a.b;s.k();){q=s.gl()
p=q.a
q=q.b
o=r.h(0,p)
n=q.a
q=q.b
o=k.$1(new A.m(n,q,n+o.a,q+o.b))
t.j(0,p,new A.b(o.a,o.b))}l=A.j(l,u.z)
for(s=m.d.gu(),s=s.gn(s);s.k();){q=s.gl()
l.j(0,q.a,k.$1(q.b))}return A.aA(m.f,m.e,null,l,t,r)}}
A.hF.prototype={
$1(a){var t=this,s=t.b,r=t.a,q=s?r.c:r.b,p=s?r.b:r.c
if(q){s=t.c.c
s=s.a+s.c-a.c}else s=a.a
if(p){r=t.c.c
r=r.b+r.d-a.d}else r=a.b
return new A.m(s,r,s+(a.c-a.a),r+(a.d-a.b))},
$S:3}
A.aZ.prototype={
gav(){return!0},
Z(b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=null,a7={},a8=a5.b,a9=!0
if(a8.gm(0)!==0){t=b0.a.a
if(a8.R(0,B.a.ga5(t)))if(B.a.R(t,a5.c.gbY())){a9=a5.d
a9=a9!=null&&!a8.a.A(0,a9)}}if(a9)throw A.e(A.z("Invalid regional layout selection or positions",a6))
a9=a5.c
if(a9.gI().J(0,new A.hK()))throw A.e(A.z("Invalid fixed positions",a6))
for(t=b0.a,s=t.c,r=s.length,q=a8.ga5(a8),p=0;p<r;++p){o=s[p].a
n=t.aE(o)
if(n.J(0,q)&&!a8.cZ(n))throw A.e(A.z("Region splits container "+o,a6))}s=b0.b
r=b0.e
m=a5.a.ag(A.cq(t.d8(a8),b0.d,b0.c,b0.f,s,r))
l=new A.hH(a5,b0)
k=l.$1(a9)
q=m.b
j=l.$1(q)
o=a5.d
i=o==null
if(i)h=new A.b(k.a,k.b).M(0,new A.b(j.a,j.b))
else{g=a9.h(0,o)
g.toString
o=q.h(0,o)
o.toString
h=g.M(0,o)}a7.a=h
o=A.d([],u.T)
for(t=t.a,g=t.length,a8=a8.a,p=0;p<g;++p){f=t[p]
if(!a8.A(0,f)){e=a9.h(0,f)
e.toString
d=s.h(0,f)
c=e.a
e=e.b
o.push(new A.m(c-r,e-r,c+d.a+r,e+d.b+r))}}b=new A.hR(a5,m,b0,o)
if(!b.$1(a7.a)){if(!i)throw A.e(A.c4("Anchored region conflicts with fixed nodes"))
a8=u.V
a=A.aJ([a7.a.a],a8)
a0=A.aJ([a7.a.b],a8)
for(t=o.length,i=j.c,g=j.a,e=u.n,d=j.d,c=j.b,p=0;p<o.length;o.length===t||(0,A.q)(o),++p){a1=o[p]
a.t(0,A.d([a1.a-i,a1.c-g],e))
a0.t(0,A.d([a1.b-d,a1.d-c],e))}a2=A.r(a,a.$ti.c)
B.a.P(a2,new A.hL(a7))
a3=A.r(a0,a0.$ti.c)
B.a.P(a3,new A.hM(a7))
a8=A.d([new A.b(B.a.U(o,k.c,new A.hN(),a8)-g+r,k.b-c)],u.g)
for(t=A.dJ(a2,0,A.jl(32,"count",u.S),A.u(a2).c),r=t.$ti,t=new A.M(t,t.gm(0),r.i("M<t.E>")),o=A.u(a3),i=o.c,o=o.i("Y<1>"),g=o.i("M<t.E>"),e=o.i("t.E"),r=r.i("t.E");t.k();){d=t.d
if(d==null)d=r.a(d)
c=new A.Y(a3,0,32,o)
c.a9(a3,0,32,i)
c=new A.M(c,c.gm(0),g)
while(c.k()){a4=c.d
a8.push(new A.b(d,a4==null?e.a(a4):a4))}}B.a.P(a8,new A.hO(a7))
a7.a=B.a.d6(a8,b,new A.hP())}a8=u.N
a9=A.cr(a9,a8,u.H)
for(t=q.gu(),t=t.gn(t);t.k();){r=t.gl()
q=r.a
r=r.b
o=a7.a
a9.j(0,q,new A.b(r.a+o.a,r.b+o.b))}t=A.c_(m.e,a8)
r=a5.f
q=r.$ti
t.t(0,new A.F(r,q.i("p(1)").a(new A.hQ(a5,b0)),q.i("F<1>")))
a8=A.cr(a5.e,a8,u.z)
for(r=m.d.gu(),r=r.gn(r);r.k();){q=r.gl()
a8.j(0,q.a,q.b.aS(a7.a))}return A.aA(m.f,t,a6,a8,a9,s)}}
A.hK.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.hH.prototype={
$1(a){var t=this.a.b,s=t.$ti
return new A.b6(t,s.i("m(1)").a(new A.hI(u.fK.a(a),this.b)),s.i("b6<1,m>")).X(0,new A.hJ())},
$S:41}
A.hI.prototype={
$1(a){var t,s,r
A.v(a)
t=this.a.h(0,a)
t.toString
s=this.b.b.h(0,a)
r=t.a
t=t.b
return new A.m(r,t,r+s.a,t+s.b)},
$S:42}
A.hJ.prototype={
$2(a,b){var t=u.z
return t.a(a).aw(t.a(b))},
$S:29}
A.hR.prototype={
$1(a){var t=this
return t.a.b.R(0,new A.hS(t.b,t.c,u.H.a(a),t.d))},
$S:1}
A.hS.prototype={
$1(a){var t,s,r,q=this
A.v(a)
t=q.a.b.h(0,a)
t.toString
s=q.b.b.h(0,a)
r=t.a
t=t.b
return!B.a.J(q.d,new A.m(r,t,r+s.a,t+s.b).aS(q.c).gaC())},
$S:0}
A.hL.prototype={
$2(a,b){var t
A.a_(a)
A.a_(b)
t=this.a.a.a
return B.d.F(Math.abs(a-t),Math.abs(b-t))},
$S:10}
A.hM.prototype={
$2(a,b){var t
A.a_(a)
A.a_(b)
t=this.a.a.b
return B.d.F(Math.abs(a-t),Math.abs(b-t))},
$S:10}
A.hN.prototype={
$2(a,b){return Math.max(A.a_(a),u.z.a(b).c)},
$S:44}
A.hO.prototype={
$2(a,b){var t=u.H
t.a(a)
t.a(b)
t=this.a.a
return B.d.F(a.M(0,t).gc_(),b.M(0,t).gc_())},
$S:45}
A.hP.prototype={
$0(){return A.b3(A.c4("No free regional placement"))},
$S:46}
A.hQ.prototype={
$1(a){return B.a.J(this.b.a.b,new A.hG(this.a,A.v(a)))},
$S:0}
A.hG.prototype={
$1(a){var t
u.p.a(a)
if(a.a===this.b){t=this.a.b.a
t=!t.A(0,a.b)||!t.A(0,a.c)}else t=!1
return t},
$S:6}
A.bE.prototype={
dr(){var t=this
if(B.a.J(A.d([t.a,t.b,t.c,t.d],u.n),new A.i2()))throw A.e(A.z("Reservations must be finite and nonnegative",null))}}
A.i2.prototype={
$1(a){A.a_(a)
return!isFinite(a)||a<0},
$S:16}
A.c3.prototype={
al(){return"RoutingSpaceConflict."+this.b}}
A.b_.prototype={
gav(){return!0},
Z(b8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6=b4.b,b7=!0
if(isFinite(b6))if(!(b6<0)){b6=b4.c
b6=!isFinite(b6)||b6<0}else b6=b7
else b6=b7
if(b6)throw A.e(A.z("Invalid routing space settings",b5))
b6=b8.a
b7=b6.a
t=A.j4(b7,A.u(b7).c)
s=b6.b
r=A.u(s)
q=new A.O(s,r.i("f(1)").a(new A.hU()),r.i("O<1,f>")).c9(0)
s=b4.d
if(!s.gE().R(0,t.ga5(t))||!b4.e.gE().R(0,q.ga5(q)))throw A.e(A.z("Unknown routing reservation owner",b5))
for(r=s.gI(),r=r.gn(r);r.k();)r.gl().dr()
for(r=b4.e.gI(),r=r.gn(r);r.k();)for(p=J.x(r.gl());p.k();){o=p.gl()
n=o.a
if(isFinite(n)){o=o.b
o=!isFinite(o)||n<0||o<0}else o=!0
if(o)throw A.e(A.z("Invalid reserved label size",b5))}r=b8.c
p=r!==B.c
m=!p||r===B.e
o=u.N
l=A.j(o,u.e)
k=A.j(o,u.Y)
for(n=b7.length,j=b8.b,i=b6.d,h=b6.e,g=b4.c,f=r===B.e,e=0;e<n;++e){d=b7[e]
c=s.h(0,d)
if(c==null)c=B.av
b=new A.hZ(b4,m)
a=i.h(0,d)
a.toString
a0=h.h(0,d)
a0.toString
a1=J.a7(a)
a2=b.$1(a1.a6(a,new A.hV(),o))
a3=J.a7(a0)
a4=b.$1(a3.a6(a0,new A.hW(),o))
a0=Math.max(a1.gm(a),a3.gm(a0))
b=!p||f?j.h(0,d).a:j.h(0,d).b
a5=Math.max(0,(a0-1)*g-b)/2
b=m?a5:a2
b=c.a+b
a=m?a5:a4
a=c.c+a
a0=m?a2:a5
a0=c.b+a0
a1=m?a4:a5
a1=c.d+a1
l.j(0,d,new A.bE(b,a0,a,a1))
a6=j.h(0,d)
k.j(0,d,new A.ai(a6.a+b+a,a6.b+a0+a1))}a7=b4.a.ag(A.cq(b6,b8.d,r,b8.f,k,b8.e))
b6=A.j(o,u.H)
for(b7=a7.b,s=b7.gu(),s=s.gn(s);s.k();){r=s.gl()
p=r.a
r=r.b
b6.j(0,p,new A.b(r.a+l.h(0,p).a,r.b+l.h(0,p).b))}s=u.s
a8=A.d([],s)
r=b7.gE()
a9=A.r(r,A.l(r).i("i.E"))
B.a.P(a9,new A.hX(a7))
b0=A.d([],s)
for(s=a9.length,r=u.bB,e=0;e<a9.length;a9.length===s||(0,A.q)(a9),++e){d=a9[e]
p=b7.h(0,d)
p.toString
n=k.h(0,d)
i=p.a
p=p.b
b1=new A.m(i,p,i+n.a,p+n.b)
n=r.a(new A.hY(a7,k,b1))
b0.$flags&1&&A.I(b0,16)
B.a.cC(b0,n,!0)
for(p=b0.length,b2=0;b2<b0.length;b0.length===p||(0,A.q)(b0),++b2){b3=b0[b2]
n=b7.h(0,b3)
n.toString
i=k.h(0,b3)
h=n.a
n=n.b
if(b1.ah(new A.m(h,n,h+i.a,n+i.b)))B.a.p(a8,b3+"/"+d)}B.a.p(b0,d)}if(a8.length!==0&&b4.f===B.V)throw A.e(A.c4("Placement violates reserved routing space: "+B.a.dl(a8,8).aA(0,", ")))
b7=A.r(a7.f,o)
s=a8.length
if(s!==0)b7.push(""+s+" routing envelopes overlap")
return A.aA(b7,a7.e,b5,a7.d,b6,j)}}
A.hU.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hZ.prototype={
$1(a){var t,s,r,q,p,o,n,m,l
u.cs.a(a)
for(t=a.$ti,s=new A.M(a,a.gm(0),t.i("M<t.E>")),r=this.a,q=this.b,p=u.V,o=r.e,t=t.i("t.E"),n=0;s.k();){m=s.d
l=o.h(0,m==null?t.a(m):m)
if(l==null)l=B.am
n=Math.max(n,J.jx(l,0,new A.i_(r,q),p))}return r.b+n/2},
$S:48}
A.i_.prototype={
$2(a,b){A.a_(a)
u.Y.a(b)
return a+(this.b?b.b:b.a)+this.a.c},
$S:12}
A.hV.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hW.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hX.prototype={
$2(a,b){var t
A.v(a)
A.v(b)
t=this.a.b
return B.d.F(t.h(0,a).a,t.h(0,b).a)},
$S:7}
A.hY.prototype={
$1(a){var t
A.v(a)
t=this.a.b.h(0,a)
t.toString
return t.a+this.b.h(0,a).a<=this.c.a},
$S:0}
A.b0.prototype={
Z(c6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this.a
if(c5<1)throw A.e(A.ce(c5,"leafColumns","Must be positive"))
t=c6.a
s=t.d
if(s.gI().J(0,new A.i5()))throw A.e(A.z("TreeLayout requires at most one parent per node.",null))
r=t.bf()
q=u.N
p=u.S
o=A.j(q,p)
n=u.V
m=A.j(q,n)
l=A.j(q,u.a0)
for(k=A.u(r),j=k.i("T<1>"),i=new A.T(r,j),i=new A.M(i,i.gm(0),j.i("M<t.E>")),h=c6.b,g=c6.c,f=c6.e,e=t.e,j=j.i("t.E"),d=g===B.e;i.k();){c=i.d
if(c==null)c=j.a(c)
b=e.h(0,c)
b.toString
b=J.b4(b,new A.i6(),q)
a=A.r(b,b.$ti.i("t.E"))
a0=A.j(q,n)
if(a.length!==0&&B.a.R(a,new A.i7(t))){b=a.length
a1=Math.min(c5,b)
a2=B.d.cV(b/a1)
a3=A.ah(a1,0,!1,n)
for(a4=0;a4<a.length;++a4){b=B.b.S(a4,a1)
if(!(b>=0&&b<a1))return A.a(a3,b)
a5=a3[b]
a6=a[a4]
a6=g===B.c||d?h.h(0,a6).a:h.h(0,a6).b
B.a.j(a3,b,Math.max(a5,a6))}for(a7=0,a8=0;a8<a2;){for(b=a8*a1,++a8,a9=0,b0=0;b0<a1;++b0){a4=b+b0
a5=a.length
if(a4<a5){if(!(a4>=0))return A.a(a,a4)
a0.j(0,a[a4],a9)
if(!(a4<a.length))return A.a(a,a4)
o.j(0,a[a4],a8)}a9+=a3[b0]+f}a7=a9-f}}else{for(b=a.length,a7=0,b1=0;a5=a.length,b1<a5;a.length===b||(0,A.q)(a),++b1){b2=a[b1]
a0.j(0,b2,a7)
o.j(0,b2,1)
a5=m.h(0,b2)
a5.toString
a7+=a5+f}if(a5!==0)a7-=f}b=g===B.c||d?h.h(0,c).a:h.h(0,c).b
b3=Math.max(b,a7)
l.j(0,c,a0.aB(0,new A.i8((b3-a7)/2),q,n))
m.j(0,c,b3)}b4=A.j(q,n)
for(c5=k.i("p(1)").a(new A.i9(t)),j=B.a.gn(r),k=new A.ae(j,c5,k.i("ae<1>")),b5=0;k.k();){c5=j.gl()
b4.j(0,c5,b5)
c5=m.h(0,c5)
c5.toString
b5+=c5+f}b6=A.j(q,p)
b7=A.j(p,n)
for(c5=r.length,k=u.p,b1=0;b1<r.length;r.length===c5||(0,A.q)(r),++b1){b8=r[b1]
j=s.h(0,b8)
j.toString
j=A.jI(j,k)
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
c5=b7.$ti.i("G<1>")
c5=A.r(new A.G(b7,c5),c5.i("i.E"))
B.a.V(c5)
s=c5.length
p=c6.f
c2=0
b1=0
for(;b1<c5.length;c5.length===s||(0,A.q)(c5),++b1){c0=c5[b1]
c1.j(0,c0,c2)
n=b7.h(0,c0)
n.toString
c2+=n+p}c3=A.j(q,u.H)
for(c5=r.length,s=c6.d,b1=0;b1<r.length;r.length===c5||(0,A.q)(r),++b1){b8=r[b1]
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
c3.j(0,b8,!n||d?new A.b(p,k):new A.b(k,p))
for(p=l.h(0,b8),p=new A.ap(p,p.r,p.e,A.l(p).i("ap<1,2>"));p.k();){c4=p.d
b4.j(0,c4.a,q+c4.b)}}return A.aA(B.m,B.j,null,B.l,c3,h)}}
A.i5.prototype={
$1(a){return J.al(u._.a(a))>1},
$S:32}
A.i6.prototype={
$1(a){return u.p.a(a).c},
$S:2}
A.i7.prototype={
$1(a){var t=this.a.e.h(0,A.v(a))
t.toString
return J.d6(t)},
$S:0}
A.i8.prototype={
$2(a,b){return new A.E(A.v(a),A.a_(b)+this.a,u.fm)},
$S:49}
A.i9.prototype={
$1(a){var t=this.a.d.h(0,A.v(a))
t.toString
return J.d6(t)},
$S:0}
A.iQ.prototype={
$1(a){var t,s
A.v(a)
t=this.a
s=this.b
if(t.h(0,a).length>s){t=t.h(0,a)
if(!(s<t.length))return A.a(t,s)
s=t[s].K(0,this.c)
t=s}else t=!1
return t},
$S:0}
A.iR.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gW().b<t.b:a.gW().a<t.a},
$S:9}
A.iS.prototype={
$1(a){var t,s,r=this
A.v(a)
t=A.d([r.a,r.b],u.g)
s=A.r(r.c,u.z)
B.a.t(s,r.d.h(0,a).c)
return A.a3(t,s)},
$S:0}
A.iT.prototype={
$1(a){var t,s,r=this
A.v(a)
if(r.a.h(0,a).b){t=r.b.h(0,a)
t.toString
s=A.r(r.c,u.z)
B.a.t(s,r.d.h(0,a).c)
t=A.a3(t,s)}else t=!1
return t},
$S:0}
A.iY.prototype={}
A.dZ.prototype={}
A.e_.prototype={
c7(d2,d3,d4,d5,d6,d7,d8,d9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0=this,d1=null
u.fv.a(d9)
u.fK.a(d8)
u.q.a(d2)
u.v.a(d3)
t=d0.a
s=!0
if(isFinite(t))if(!(t<0)){s=d0.b
if(s!=null)s=!isFinite(s)||s<0||s>1
else s=!1
s=s||d9.gv(d9)}if(s)throw A.e(A.z("Invalid branch routing request",d1))
r=d4===B.c||d4===B.e
if(d9.gI().R(0,new A.e1(r,d6))){q=new A.e6(r)
p=new A.eb(q)
t=q.$1(d5)
s=p.$1(d6)
o=u.N
n=A.j(o,u.z)
for(m=d9.gu(),m=m.gn(m);m.k();){l=m.gl()
n.j(0,l.a,p.$1(l.b))}m=u.H
l=A.j(o,m)
for(k=d8.gu(),k=k.gn(k);k.k();){j=k.gl()
l.j(0,j.a,q.$1(j.b))}k=A.u(d2)
j=k.i("O<1,m>")
k=A.r(new A.O(d2,k.i("m(1)").a(p),j),j.i("t.E"))
j=A.u(d3)
i=j.i("O<1,k<b>>")
j=A.r(new A.O(d3,j.i("k<b>(1)").a(new A.e2(q)),i),i.i("t.E"))
h=d0.c7(k,j,d4,t,s,d7,l,n)
t=h.a
s=A.u(t)
n=s.i("O<1,b>")
t=A.r(new A.O(t,s.i("b(1)").a(q),n),n.i("t.E"))
s=h.b
n=A.u(s)
l=n.i("O<1,b>")
s=A.r(new A.O(s,n.i("b(1)").a(q),l),l.i("t.E"))
n=u.i
l=A.j(o,n)
for(k=h.c.gu(),k=k.gn(k);k.k();){j=k.gl()
i=j.a
j=J.b4(j.b,q,m)
j=A.r(j,j.$ti.i("t.E"))
l.j(0,i,j)}o=A.j(o,n)
for(n=h.d.gu(),n=n.gn(n);n.k();){k=n.gl()
j=k.a
k=J.b4(k.b,q,m)
k=A.r(k,k.$ti.i("t.E"))
o.j(0,j,k)}return A.iZ(h.e,l,s,o,t)}g=new A.e4(r)
f=new A.e7(r)
e=new A.ea(r)
d=new A.e8(r)
c=new A.e5(r)
s=u.N
o=u.H
n=A.j(s,o)
for(m=d9.gu(),m=m.gn(m);m.k();){l=m.gl()
k=l.a
j=d8.h(0,k)
if(j==null){l=l.b
j=l.a
i=l.b
l=r?new A.b((j+l.c)/2,i):new A.b(j,(i+l.d)/2)}else l=j
n.j(0,k,l)}m=f.$1(d5)
l=c.$1(d6)
b=Math.max(A.jm(m),A.jm(l))
l=n.$ti.i("C<2>")
m=u.V
k=l.i("h(i.E)")
j=l.i("i.E")
a=A.aW(new A.C(n,l),k.a(f),j,m).X(0,B.o)
a0=Math.min(t,Math.max(0,a-b)/2)
a1=b+a0
a2=a-a0
i=a2>=a1
if(i&&d0.b!=null){a3=d0.b
a3.toString
a4=a1+(a2-a1)*a3}else a4=a1
a3=u.n
a5=A.d([g.$1(d5)],a3)
k.a(g)
B.a.t(a5,A.aW(new A.C(n,l),g,j,m))
a6=B.a.X(a5,B.o)
a5=A.d([g.$1(d5)],a3)
B.a.t(a5,A.aW(new A.C(n,l),g,j,m))
a7=B.a.X(a5,B.C)
a8=new A.e0(d2)
a9=new A.e9(a8,d5,e,g,a6,a7)
b0=A.aJ([a4],m)
if(i&&!a9.$1(a4)){b0.t(0,A.d([a1,a2],a3))
for(m=d2.length,b1=0;b1<d2.length;d2.length===m||(0,A.q)(d2),++b1){p=d2[b1]
l=d.$1(p)
if(typeof l!=="number")return l.M()
k=c.$1(p)
if(typeof k!=="number")return k.ac()
k=[l-t,k+t]
b2=0
for(;b2<2;++b2){b3=k[b2]
if(b3>=a1&&b3<=a2)b0.p(0,b3)}}}b4=A.r(b0,b0.$ti.c)
B.a.P(b4,new A.e3(a4))
t=b4.length
b1=0
for(;;){if(!(b1<b4.length)){b5=a4
b6=!1
break}b7=b4[b1]
if(a9.$1(b7)){b5=b7
b6=!0
break}b4.length===t||(0,A.q)(b4);++b1}b8=d1
if(!b6){t=b4.length
m=d5.a
l=d5.b
k=m+0
j=l+0
i=u.g
b1=0
for(;;){if(!(b1<b4.length)){b6=!1
break}A:{b7=b4[b1]
b9=e.$2(g.$1(d5),b7)
if(!a8.$1(A.d([e.$2(a6,b7),e.$2(a7,b7)],i)))break A
a3=b9.a
a5=b9.b
c0=d7.a2(new A.an(new A.m(m,l,k,j),new A.m(a3,a5,a3+0,a5+0),d4,!1,!1,0,0,1,0,1,d5,b9,d2,d3,B.h)).a
if(a8.$1(c0)){b8=c0
b5=b7
b6=!0
break}}b4.length===t||(0,A.q)(b4);++b1}}c1=e.$2(g.$1(d5),b5)
c2=b8==null?A.d([d5,c1],u.g):b8
c3=A.d([e.$2(a6,b5),e.$2(a7,b5)],u.g)
t=u.i
c4=A.j(s,t)
c5=A.j(s,t)
c6=A.j(s,u.j)
for(t=d9.gu(),t=t.gn(t);t.k();){s=t.gl()
m=s.a
l=n.h(0,m)
l.toString
c7=e.$2(g.$1(l),b5)
l=c7.a
k=c7.b
c6.j(0,m,new A.an(new A.m(l,k,l+0,k+0),s.b,d4,!1,!1,0,0,1,0,1,c7,n.h(0,m),d2,d3,B.h))}c8=d7.aD(c6)
for(t=d9.gu(),t=t.gn(t),s=c1.a,m=c1.b,c9=b6;t.k();){l=t.gl().a
k=n.h(0,l)
k.toString
c7=e.$2(g.$1(k),b5)
k=c8.h(0,l).a
c4.j(0,l,k)
j=A.r(c2,o)
if(!(s===c7.a&&m===c7.b))j.push(c7)
i=A.u(k)
a3=new A.Y(k,1,d1,i.i("Y<1>"))
a3.a9(k,1,d1,i.c)
B.a.t(j,a3)
c5.j(0,l,j)
c9=c9&&a8.$1(k)}return A.iZ(c9,c4,c3,c5,c2)}}
A.e1.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gW().b<t.gW().b:a.gW().a<t.gW().a},
$S:9}
A.e6.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
s=a.b
return this.a?new A.b(t,-s):new A.b(-t,s)},
$S:17}
A.eb.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return A.cD(t.$1(new A.b(a.a,a.b)),t.$1(new A.b(a.c,a.d)))},
$S:3}
A.e2.prototype={
$1(a){var t=J.b4(u.i.a(a),this.a,u.H)
t=A.r(t,t.$ti.i("t.E"))
return t},
$S:51}
A.e4.prototype={
$1(a){u.H.a(a)
return this.a?a.a:a.b},
$S:4}
A.e7.prototype={
$1(a){u.H.a(a)
return this.a?a.b:a.a},
$S:4}
A.ea.prototype={
$2(a,b){return this.a?new A.b(a,b):new A.b(b,a)},
$S:52}
A.e8.prototype={
$1(a){return this.a?a.b:a.a},
$S:18}
A.e5.prototype={
$1(a){return this.a?a.d:a.c},
$S:18}
A.e0.prototype={
$1(a){return A.a3(u.i.a(a),this.a)},
$S:35}
A.e9.prototype={
$1(a){var t=this,s=t.a,r=t.b,q=t.c,p=u.g
return s.$1(A.d([r,q.$2(t.d.$1(r),a)],p))&&s.$1(A.d([q.$2(t.e,a),q.$2(t.f,a)],p))},
$S:16}
A.e3.prototype={
$2(a,b){var t,s
A.a_(a)
A.a_(b)
t=this.a
s=B.d.F(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.d.F(a,b)},
$S:10}
A.bc.prototype={
al(){return"PortSide."+this.b}}
A.an.prototype={
bv(a,b,c){var t,s,r,q=this
u.fO.a(a)
t=b==null?q.r:b
s=c==null?q.x:c
r=a==null?q.at:a
return new A.an(q.a,q.b,q.c,q.d,q.e,q.f,t,q.w,s,q.y,q.z,q.Q,q.as,r,q.ax)},
ad(a){return this.bv(a,null,null)},
aI(a,b){return this.bv(null,a,b)}}
A.Z.prototype={}
A.bv.prototype={
gaP(){return 12},
aD(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.w.a(a)
t=A.j(u.N,u.M)
s=A.l(a)
r=A.jj(new A.C(a,s.i("C<2>")))
q=r==null
p=q?A.bj(B.p):A.dt(r)
s=s.i("G<1>")
s=A.r(new A.G(a,s),s.i("i.E"))
B.a.V(s)
o=s.length
n=u.v
m=u.i
l=0
for(;l<s.length;s.length===o||(0,A.q)(s),++l){k=s[l]
j=a.h(0,k)
j.toString
if(q){n.a(p)
i=A.r(j.at,m)
B.a.t(i,p)
j=j.ad(n.a(i))}else j=j.ad(n.a(p))
h=this.a2(j)
t.j(0,k,h)
p.p(0,h.a)}return t}}
A.dI.prototype={
a8(a){var t,s
if(a.d)return B.Q.a8(a)
t=a.z
if(t==null)t=A.d5(a,a.a,!0,this.a)
s=a.Q
return new A.P(t,s==null?A.d5(a,a.b,!1,this.a):s)},
a2(a){var t,s
if(a.d)return B.Q.a2(a)
t=this.a8(a)
s=A.d([t.a],u.g)
B.a.t(s,a.ax)
s.push(t.b)
return new A.Z(A.aq(s,u.H),!1)}}
A.c0.prototype={
gaP(){return this.a},
bT(){var t,s=this,r=!0
if(s.at>=0)if(s.ax>=0)if(s.ay>=0)if(s.ch>=0){t=s.a
if(isFinite(t))if(!(t<0))if(s.b>=1){t=s.c
if(isFinite(t))if(!(t<0)){t=s.r
if(isFinite(t))if(!(t<0)){t=s.d
if(isFinite(t))if(!(t<0)){t=s.e
if(isFinite(t))if(!(t<0)){t=s.f
if(isFinite(t))if(!(t<=0)){t=s.w
if(isFinite(t))if(!(t<0)){r=s.x
r=!isFinite(r)||r<=0}}}}}}}}if(r)throw A.e(A.z("Invalid routing settings",null))},
aD(b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=u.w
b8.a(b9)
b7.bT()
if(b7.Q||!b7.as)return b7.cu(b9,b7.bl(b9))
t=A.j(u.d6,u.S)
for(s=A.l(b9),r=new A.a5(b9,b9.r,b9.e,s.i("a5<2>"));r.k();){q=r.d
p=new A.P(q.a,q.b)
q=t.h(0,p)
t.j(0,p,(q==null?0:q)+1)}r=u.N
q=u.M
o=A.j(r,q)
for(n=[!0,!1],m=b7.a,l=u.T,k=u.z,j=u.E,i=u.H,h=s.i("G<1>"),g=h.i("i.E"),f=u.b7,e=0;e<2;++e){d=n[e]
c=A.j(f,b8)
b=A.r(new A.G(b9,h),g)
B.a.V(b)
a=b.length
a0=0
for(;a0<b.length;b.length===a||(0,A.q)(b),++a0){a1=b[a0]
a2=b9.h(0,a1)
a2.toString
a3=!0
if(!o.B(a1)){a4=a2.a
a5=a2.b
a6=t.h(0,new A.P(a4,a5))
a6.toString
if(a6<=1)if(a2.ax.length===0)if(!a2.d)if(!a2.e){a3=a2.c
a3=(a3===B.c||a3===B.e?(a5.b+a5.d)/2<(a4.b+a4.d)/2:(a5.a+a5.c)/2<(a4.a+a4.c)/2)||a2.z!=null||a2.Q!=null}}if(a3)continue
a3=d?a2.b:a2.a
c.ai(new A.P(a3,a2.c),new A.hj()).j(0,a1,a2)}for(b=new A.a5(c,c.r,c.e,c.$ti.i("a5<2>"));b.k();){a=b.d
if(a.gm(a)<2)continue
a2=a.gI()
a2=a2.gC(a2).c
a7=a2===B.c||a2===B.e
a8=new A.hl(a7)
a2=A.j(r,j)
for(a3=a.gu(),a3=a3.gn(a3);a3.k();){a4=a3.gl()
a5=a4.a
a4=a4.b
a6=a4.a
a6=a8.$1(a7?new A.b((a6.a+a6.c)/2,a6.d):new A.b(a6.c,(a6.b+a6.d)/2))
a4=a4.b
a2.j(0,a5,new A.P(a6,a8.$1(a7?new A.b((a4.a+a4.c)/2,a4.b):new A.b(a4.a,(a4.b+a4.d)/2))))}a3=A.bb(k)
for(a=a.gI(),a=a.gn(a);a.k();){a4=a.gl()
for(a5=A.d([a4.a,a4.b],l),B.a.t(a5,a4.as),a4=a5.length,a0=0;a0<a5.length;a5.length===a4||(0,A.q)(a5),++a0)a3.p(0,a5[a0])}a=a3.$ti
a4=a.i("b6<1,m>")
a=A.r(new A.b6(a3,a.i("m(1)").a(new A.hm(a7)),a4),a4.i("i.E"))
a9=A.mU(m,a2,a)
if(a9!=null)for(a=new A.ap(a9,a9.r,a9.e,A.l(a9).i("ap<1,2>"));a.k();){b0=a.d
a2=b0.a
a3=J.b4(b0.b,a8,i)
a3=A.r(a3,a3.$ti.i("t.E"))
b1=A.aa(b7.aL(a3),!1,i)
b1.$flags=3
o.j(0,a2,new A.Z(b1,!0))}}}b2=A.jj(new A.C(b9,s.i("C<2>")))
b8=o.$ti
n=b8.i("C<2>")
m=u.i
n=A.aW(new A.C(o,n),n.i("k<b>(i.E)").a(new A.hk()),n.i("i.E"),m)
b3=A.r(n,A.l(n).i("i.E"))
if(b2==null)b4=null
else{b4=A.dt(b2)
B.a.L(u.m.a(b3),b4.gaM(b4))}n=A.j(r,u.j)
for(s=new A.W(b9,s.i("W<1,2>")).gn(0),l=u.v,k=b4==null;s.k();){b0=s.d
j=b0.a
if(!o.B(j)){i=b0.b
if(k){l.a(b3)
f=A.r(i.at,m)
B.a.t(f,b3)
i=i.ad(l.a(f))}else i=i.ad(l.a(b4))
n.j(0,j,i)}}b8=b8.i("G<1>")
b5=A.c_(new A.G(o,b8),b8.i("i.E"))
o.t(0,b7.bl(n))
b6=b7.by(b9,o,b5)
q=A.j(r,q)
b8=A.r(new A.G(b9,h),g)
B.a.V(b8)
s=b8.length
e=0
for(;e<b8.length;b8.length===s||(0,A.q)(b8),++e){a1=b8[e]
r=b6.h(0,a1)
r.toString
q.j(0,a1,r)}return q},
by(c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this
u.w.a(c5)
u.W.a(c6)
u.C.a(c7)
if(c5.a>c4.ay||c4.at===0||c4.ax===0)return c6
t=A.l(c5)
s=A.jj(new A.C(c5,t.i("C<2>")))
if(s==null){r=u.i
q=A.bb(r)
for(p=new A.a5(c5,c5.r,c5.e,t.i("a5<2>"));p.k();)for(o=J.x(p.d.at);o.k();)q.p(0,r.a(o.gl()))
s=A.bj(q)}n=s.d+s.x
m=new A.fZ()
r=m.$1(new A.C(c6,A.l(c6).i("C<2>")))
if(typeof r!=="number")return A.aF(r)
q=c4.ch
if(n+r>q)return c6
r=u.N
l=A.cr(c6,r,u.M)
p=A.l(l)
o=p.i("G<1>")
k=A.r(new A.G(l,o),o.i("i.E"))
o=A.j(r,u.S)
for(j=s.b,i=s.e,h=0;h<k.length;++h)o.j(0,k[h],j+i.length+h)
g=A.d([],u.B)
for(h=0;h<j+i.length;++h)g.push(s.bh(h))
for(j=new A.a5(l,l.r,l.e,p.i("a5<2>"));j.k();){i=j.d.a
f=new A.as(A.aM(i))
f.Y(i)
g.push(f)}e=new A.hT(c4.f,c4.c,c4.d,c4.e,c4.r,g)
j=m.$1(new A.C(l,p.i("C<2>")))
if(typeof j!=="number")return A.aF(j)
d=n+j
t=t.i("G<1>")
c=A.r(new A.G(c5,t),t.i("i.E"))
B.a.V(c)
for(t=c4.at,j=u.m,i=u.v,p=p.i("ap<1,2>"),f=u.t,b=u.i,a=c4.ax,a0=u.V,a1=0,a2=0;a2<t;++a2){a3=A.j(r,a0)
for(a4=c.length,a5=0;a5<c.length;c.length===a4||(0,A.q)(c),++a5){a6=c[a5]
if(c7.A(0,a6))continue
a7=l.h(0,a6)
if(a7.b){a8=o.h(0,a6)
a8.toString
a9=b.a(a7.a)
b0=new A.as(A.aM(a9))
b0.Y(a9)
b0=e.ae(a8,b0,-1)
a8=c5.h(0,a6)
a8.toString
b1=b0-c4.aW(a8)}else b1=1/0
if(b1>1e-7)a3.j(0,a6,b1)}a4=a3.$ti.i("G<1>")
b2=A.r(new A.G(a3,a4),a4.i("i.E"))
B.a.P(b2,new A.fY(a3))
for(a4=b2.length,b3=!1,a5=0;a5<b2.length;b2.length===a4||(0,A.q)(b2),++a5,a1=b4){a6=b2[a5]
b4=a1+1
if(a1>=a){a1=b4
break}a8=l.h(0,a6)
a8.toString
a9=o.h(0,a6)
a9.toString
b0=b.a(a8.a)
b5=new A.as(A.aM(b0))
b5.Y(b0)
b6=e.ae(a9,b5,-1)
a8=a8.b
if(a8){b5=c5.h(0,a6)
b5.toString
b5=b6<=c4.aW(b5)+1e-7}else b5=!1
if(b5)continue
b5=c5.h(0,a6)
b5.toString
b7=c5.h(0,a6).at
b7=A.dt(b7 instanceof A.ax?b7:A.bj(b7))
b8=A.d([],f)
for(b9=new A.ap(l,l.r,l.e,p);b9.k();){c0=b9.d
if(c0.a!==a6)b8.push(c0.b.a)}B.a.L(j.a(b8),b7.gaM(b7))
c1=c4.a2(b5.ad(i.a(b7)))
if(!c1.b)continue
b5=c1.a
c2=d+Math.max(0,b5.length-1)-Math.max(0,b0.length-1)
if(c2>q)continue
if(a8){b.a(b5)
a8=new A.as(A.aM(b5))
a8.Y(b5)
a8=e.ae(a9,a8,-1)<b6-1e-7}else a8=!0
if(a8){l.j(0,a6,c1)
b.a(b5)
a8=new A.as(A.aM(b5))
a8.Y(b5)
B.a.j(g,a9,a8)
d=c2
b3=!0}}if(!b3)break}c4.bE(c5,l,e,o,c7)
c3=c4.cD(c5,l,e,o,c7)
if(c3!=null)c4.bE(c3,l,e,o,c7)
return l},
cu(a,b){return this.by(a,b,B.j)},
cD(d4,d5,d6,d7,d8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=this,d3=null
u.w.a(d4)
u.W.a(d5)
u.d.a(d7)
u.C.a(d8)
if(!d2.Q)return d3
t=A.cr(d4,u.N,u.j)
for(s=u.H,r=u.i,q=d6.f,p=u.t,o=u.m,n=u.v,m=A.l(d5).i("ap<1,2>"),l=A.l(d4).i("G<1>"),k=l.i("i.E"),j=u.z,i=u.h,h=!1,g=0,f=0;f<2;++f){e=B.N[f]
d=A.j(j,i)
c=A.r(new A.G(d4,l),k)
B.a.V(c)
b=c.length
a=0
for(;a<c.length;c.length===b||(0,A.q)(c),++a){a0=c[a]
a1=d4.h(0,a0)
a1.toString
a2=!0
if(!d8.A(0,a0))if(!a1.d)if(!a1.e)if(a1.ax.length===0)if(e)a2=a1.z!=null||a1.w<2
else a2=a1.Q!=null||a1.y<2
if(a2)continue
a1=e?a1.a:a1.b
J.bT(d.ai(a1,new A.h1()),a0)}for(c=new A.a5(d,d.r,d.e,d.$ti.i("a5<2>"));c.k();){b=c.d
for(a1=J.K(b),a3=0;a3<2;++a3){for(a4=!1,a5=0;a5<a1.gm(b);a5=a6)for(a6=a5+1,a7=a6;a7<a1.gm(b);++a7){a8={}
a9=a1.h(b,a5)
b0=a1.h(b,a7)
a2=d7.h(0,a9)
a2.toString
b1=d7.h(0,b0)
b1.toString
b2=q.length
if(!(a2<b2))return A.a(q,a2)
a2=q[a2]
if(!(b1<b2))return A.a(q,b1)
if(!(d6.ar(a2,q[b1])>0))continue
b3=g+1
if(g>=64)return h?t:d3
a2=t.h(0,a9)
a2.toString
b1=t.h(0,b0)
b1.toString
b4=e?a2.aI(b1.r,d3):a2.aI(d3,b1.x)
b5=e?b1.aI(a2.r,d3):b1.aI(d3,a2.x)
b1=d2.bK(b4,e)
b2=d2.bK(b5,e)
if(!(b1.a===b2.a&&b1.b===b2.b)){g=b3
continue}b6=d5.h(0,a9).a
b7=d5.h(0,b0).a
b1=d7.h(0,a9)
b1.toString
b2=d7.h(0,b0)
b2.toString
b8=d6.c5(b1,b6,b2,b7)
a8.a=b8
a8.a=b8-0.000001
a8.b=null
b9=new A.h2(a8,d2,d6,d7,a9,b0,b4,b5,b6,b7)
r.a(b6)
b1=b6.length
if(b1<3)b1=d3
else b1=e?b6[1]:b6[b1-2]
r.a(b7)
b2=b7.length
if(b2<3)b2=d3
else b2=e?b7[1]:b7[b2-2]
c0=d2.cP(b1,b2)
b2=A.d([],p)
for(b1=c0.length,a=0;a<c0.length;c0.length===b1||(0,A.q)(c0),++a){c1=d2.bM(b6,b4,e,c0[a])
if(c1!=null)b2.push(c1)}b1=A.d([],p)
for(c1=c0.length,a=0;a<c0.length;c0.length===c1||(0,A.q)(c0),++a){c2=d2.bM(b7,b5,e,c0[a])
if(c2!=null)b1.push(c2)}for(c1=b2.length,a=0;a<b2.length;b2.length===c1||(0,A.q)(b2),++a){c3=b2[a]
for(c2=b1.length,c4=0;c4<b1.length;b1.length===c2||(0,A.q)(b1),++c4)b9.$2(c3,b1[c4])}if(a8.b==null){a2=a2.at
c5=A.dt(a2 instanceof A.ax?a2:A.bj(a2))
a2=A.d([],p)
for(b1=new A.ap(d5,d5.r,d5.e,m);b1.k();){c6=b1.d
b2=c6.a
if(b2!==a9&&b2!==b0)a2.push(c6.b.a)}B.a.L(o.a(a2),c5.gaM(c5))
c7=d2.a2(b4.ad(n.a(c5)))
a2=A.dt(c5)
b1=c7.a
a2.p(0,b1)
c8=d2.a2(b5.ad(n.a(a2)))
if(c7.b&&c8.b)b9.$2(b1,c8.a)}a2=a8.b
if(a2==null){g=b3
continue}c9=a2.a
d0=a2.b
t.j(0,a9,b4)
t.j(0,b0,b5)
d1=A.aa(c9,!1,s)
d1.$flags=3
d5.j(0,a9,new A.Z(d1,!0))
d1=A.aa(d0,!1,s)
d1.$flags=3
d5.j(0,b0,new A.Z(d1,!0))
a2=d7.h(0,a9)
a2.toString
r.a(c9)
b1=new A.as(A.aM(c9))
b1.Y(c9)
B.a.j(q,a2,b1)
b1=d7.h(0,b0)
b1.toString
r.a(d0)
a2=new A.as(A.aM(d0))
a2.Y(d0)
B.a.j(q,b1,a2)
g=b3
h=!0
a4=!0}if(!a4)break}}}return h?t:d3},
cP(a,b){var t,s,r,q,p,o,n=u.g,m=A.d([],n)
for(t=[a,b],s=this.f,r=0;r<2;++r){q=t[r]
if(q!=null){p=q.a
o=q.b
B.a.t(m,A.d([q,new A.b(p-s,o-s),new A.b(p+s,o+s)],n))}}return m},
bM(a,b,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
u.i.a(a)
if(a.length<3)return c
if(a0)t=a
else{s=A.u(a).i("T<1>")
t=A.r(new A.T(a,s),s.i("t.E"))}r=this.a8(b)
q=r.a
p=r.b
s=a0?p:q
if(!s.K(0,B.a.gG(t)))return c
o=a0?q:p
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
l=l!==j.b}if(l)return c
if(k){l=a1.a
h=new A.b(l,o.b)
if(2>=s)return A.a(t,2)
g=new A.b(l,j.b)}else{l=a1.b
h=new A.b(o.a,l)
if(2>=s)return A.a(t,2)
g=new A.b(j.a,l)}if(s===3){if(2>=s)return A.a(t,2)
s=!g.K(0,j)}else s=!1
if(s)return c
f=m.M(0,n)
e=h.M(0,o)
if(f.a*e.a+f.b*e.b<=0)return c
s=A.d([o,h,g],u.g)
B.a.t(s,A.dJ(t,3,c,A.u(t).c))
d=this.bq(s)
if(d==null)return c
if(a0)s=d
else{s=A.u(d).i("T<1>")
s=A.r(new A.T(d,s),s.i("t.E"))}return s},
bA(a,b,c){var t,s,r,q,p,o,n,m=u.i
m.a(a)
m.a(b)
t=Math.min(this.a/2,8)
s=A.jT(a,t)
for(m=c.as,r=m.length,q=u.T,p=0;p<m.length;m.length===r||(0,A.q)(m),++p){o=m[p]
if(!o.ah(s))continue
n=A.d([new A.m(o.a-t,o.b-t,o.c+t,o.d+t)],q)
if(!A.a3(a,n)&&A.a3(b,n))return!1}return!0},
bz(a,b){var t,s
u.i.a(a)
t=A.d([],u.T)
s=b.a
if(!s.gv(0))t.push(s)
s=b.b
if(!s.gv(0))t.push(s)
return A.a3(a,t)&&A.a3(a,b.as)},
bK(a,b){var t=this.a8(a),s=a.c
return b?A.bP(t.a,a.a,s,!0):A.bP(t.b,a.b,s,!1)},
bE(a4,a5,a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
u.w.a(a4)
u.W.a(a5)
u.d.a(a7)
u.C.a(a8)
t=A.l(a4).i("G<1>")
s=A.r(new A.G(a4,t),t.i("i.E"))
B.a.V(s)
for(t=u.H,r=u.i,q=a6.f,p=0;p<3;++p){for(o=s.length,n=!1,m=0;m<s.length;s.length===o||(0,A.q)(s),++m){l=s[m]
k=a4.h(0,l)
k.toString
j=a5.h(0,l)
j.toString
i=a7.h(0,l)
i.toString
if(a8.A(0,l)||!j.b||k.ax.length!==0||j.a.length<4)continue
h=j.a
r.a(h)
j=new A.as(A.aM(h))
j.Y(h)
g=a6.ae(i,j,-1)
if(g<=a3.aW(k)+1e-7)continue
for(f=!1,e=1;e<h.length-2;++e){for(j=a3.bP(h,e),d=j.$ti,j=new A.aL(j.a(),d.i("aL<1>")),d=d.c,c=null;j.k();){b=j.b
if(b==null)b=d.a(b)
a=a3.bq(b)
if(a==null)continue
r.a(a)
a0=new A.as(A.aM(a))
a0.Y(a)
a1=a6.ae(i,a0,-1)
if(a1<g-0.000001&&a3.cL(b,h,e,k)){c=a
g=a1}}if(c==null)continue
if(c.length<4){h=c
f=!0
break}h=c
f=!0
e=0}if(!f)continue
a2=A.aa(h,!1,t)
a2.$flags=3
a5.j(0,l,new A.Z(a2,!0))
r.a(h)
k=new A.as(A.aM(h))
k.Y(h)
B.a.j(q,i,k)
n=!0}if(!n)break}},
bP(a,b){return new A.aD(this.cM(u.i.a(a),b),u.cA)},
cM(a,b){var t=this
return function(){var s=a,r=b
var q=0,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,a0,a1,a2,a3,a4,a5
return function $async$bP(a6,a7,a8){if(a7===1){o.push(a8)
q=p}for(;;)switch(q){case 0:a5=s.length
if(!(r<a5)){A.a(s,r)
q=1
break}n=s[r]
m=r+1
if(!(m<a5)){A.a(s,m)
q=1
break}l=s[m]
m=n.b
k=l.b
j=m===k
if(!j&&n.a!==l.a){q=1
break}i=r-1
if(!(i>=0&&i<a5)){A.a(s,i)
q=1
break}h=s[i]
g=r+2
if(!(g<a5)){A.a(s,g)
q=1
break}f=s[g]
if(j)a5=h.a!==n.a||f.a!==l.a
else a5=h.b!==m||f.b!==k
if(a5){q=1
break}e=new A.hg(j)
d=e.$1(n)
a5=A.bb(u.V)
if(r>=2){if(!(i<s.length)){A.a(s,i)
q=1
break}a5.p(0,e.$1(s[i]))}m=s.length
if(r+3<m){if(!(g<m)){A.a(s,g)
q=1
break}a5.p(0,e.$1(s[g]))}for(m=t.f,k=u.n,c=0;c<6;++c){i=B.al[c]*m
a5.t(0,A.d([d-i,d+i],k))}a0=new A.hh(e)
a5=A.cO(a5,a5.r,a5.$ti.c),m=A.u(s),k=m.c,m=m.i("Y<1>"),i=u.H,a1=a5.$ti.c,a2=r===1
case 3:if(!a5.k()){q=4
break}a3=a5.d
if(a3==null)a3=a1.a(a3)
a4=!0
if(a3!==d)if(!(a2&&!a0.$3(B.a.gC(s),n,a3)))a4=r===s.length-3&&!a0.$3(B.a.gG(s),l,a3)
if(a4){q=3
break}a3=new A.hi(j,a3)
a4=new A.Y(s,0,r,m)
a4.a9(s,0,r,k)
a4=A.r(a4,i)
a4.push(a3.$1(n))
a4.push(a3.$1(l))
a3=new A.Y(s,g,null,m)
a3.a9(s,g,null,k)
B.a.t(a4,a3)
q=5
return a6.b=a4,1
case 5:q=3
break
case 4:case 1:return 0
case 2:return a6.c=o.at(-1),3}}}},
bq(a){var t,s,r,q,p,o,n,m,l
u.i.a(a)
t=A.d([],u.g)
for(s=J.a7(a),r=s.gn(a);r.k();){q=r.gl()
if(t.length!==0){p=B.a.gG(t)
p=p.a===q.a&&p.b===q.b}else p=!1
if(p)continue
for(p=q.a,o=q.b;n=t.length,n>1;){m=t[n-2]
l=B.a.gG(t)
n=l.a
if(!(m.a===n&&n===p)){n=l.b
n=m.b===n&&n===o}else n=!0
if(n){if(0>=t.length)return A.a(t,-1)
t.pop()}else break}if(t.length!==0&&B.a.gG(t).K(0,q))continue
B.a.p(t,q)}if(t.length<2)return null
r=new A.fX()
if(r.$2(t[1].M(0,t[0]),s.h(a,1).M(0,s.h(a,0)))){q=B.a.gG(t)
p=t.length
o=p-2
if(!(o>=0))return A.a(t,o)
s=r.$2(q.M(0,t[o]),J.kO(s.gG(a),s.h(a,s.gm(a)-2)))}else s=!1
return s?t:null},
cL(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.i
g.a(a)
g.a(b)
g=A.d([],u.T)
t=d.a
if(!t.gv(0))g.push(t)
t=d.b
if(!t.gv(0))g.push(t)
if(!A.a3(a,g)||!A.a3(a,d.as))return!1
s=Math.min(this.a/2,8)
r=new A.hf(s)
t=J.K(a)
q=c+1
p=u.g
o=A.d([t.h(a,c),t.h(a,q)],p)
for(n=g.length,m=0;m<g.length;g.length===n||(0,A.q)(g),++m){l=g[m]
if(!r.$2(o,l)){k=b.length
if(!(c<k))return A.a(b,c)
j=b[c]
if(!(q<k))return A.a(b,q)
j=r.$2(A.d([j,b[q]],p),l)
k=j}else k=!1
if(k)return!1}i=t.a0(a,c-1,c+3)
h=A.jT(i,s)
for(g=d.as,t=g.length,m=0;m<g.length;g.length===t||(0,A.q)(g),++m){l=g[m]
if(l.ah(h)&&!r.$2(i,l)&&r.$2(b,l))return!1}return!0},
aW(a){var t,s,r,q,p,o,n
if(a.d||a.ax.length!==0)return-1/0
t=this.a8(a)
s=t.a
r=t.b
q=r.M(0,s)
p=q.a
o=q.b
n=Math.abs(p)+Math.abs(o)
if(p===0||o===0)return n
p=a.c
p=A.bP(s,a.a,p,!0).a===0===(A.bP(r,a.b,p,!1).a===0)?2:1
return n+p*this.c},
a8(a){var t,s,r,q,p,o=this,n=a.ax
if(n.length!==0){t=B.a.gC(n)
s=B.a.gG(n)
n=a.c
return new A.P(o.a8(new A.an(a.a,A.hE(t,0,0),n,!1,!1,0,a.r,a.w,0,1,a.z,t,B.w,B.p,B.h)).a,o.a8(new A.an(A.hE(s,0,0),a.b,n,!1,!1,0,0,1,a.x,a.y,s,a.Q,B.w,B.p,B.h)).b)}if(a.d){n=a.z
if(n==null)n=A.iy(a.a,o.z)
r=a.Q
if(r==null){switch(o.z.a){case 1:r=B.A
break
case 3:r=B.S
break
case 0:r=B.T
break
case 2:r=B.t
break
default:r=null}r=A.iy(a.a,r)}return new A.P(n,r)}q=o.y
if(q==null){n=a.c
q=n===B.c||n===B.e?B.t:B.A}n=o.Q
if(n&&!a.e&&a.z==null&&a.Q==null)return A.ln(a,A.d5(a,a.a,!0,!0),A.d5(a,a.b,!1,!0))
r=a.z
if(r==null){r=a.a
r=a.e?A.iy(r,q):A.d5(a,r,!0,n)}p=a.Q
if(p==null){p=a.b
n=a.e?A.iy(p,q):A.d5(a,p,!1,n)}else n=p
return new A.P(r,n)},
a2(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null
b0.bT()
t=b2.ax
if(t.length!==0){if(B.a.J(t,new A.hn()))throw A.e(A.z("Invalid waypoints",b1))
s=A.d([],u.g)
for(r=b2.c,q=b2.r,p=b2.w,o=b2.x,n=b2.y,m=b2.a,l=b2.b,k=u.T,j=b2.as,i=b2.at,h=b2.z,g=b2.Q,f=!0,e=0;d=t.length,e<=d;++e){if(e===0)c=b1
else{b=e-1
if(!(b>=0))return A.a(t,b)
c=t[b]}if(e===d)a=b1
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
a2=A.d([m,l],k)
B.a.t(a2,j)
a3=b0.a2(new A.an(b,a1,r,!1,!1,0,q,p,o,n,d,a0,a2,i,B.h))
f=f&&a3.b
d=a3.a
if(!(s.length===0)){b=A.u(d)
a0=new A.Y(d,1,b1,b.i("Y<1>"))
a0.a9(d,1,b1,b.c)
d=a0}B.a.t(s,d)}return new A.Z(A.aq(s,u.H),f)}t=b2.f*b0.w
if(b2.d){a4=b0.x+t
a5=b2.a
a6=b0.a8(b2)
c=a6.a
a=a6.b
switch(b0.z.a){case 1:t=a5.c+a4
r=a5.d+a4
r=A.d([new A.b(t,c.b),new A.b(t,r),new A.b(a.a,r)],u.g)
t=r
break
case 3:t=a5.d+a4
r=a5.a-a4
r=A.d([new A.b(c.a,t),new A.b(r,t),new A.b(r,a.b)],u.g)
t=r
break
case 0:t=a5.a-a4
r=a5.b-a4
r=A.d([new A.b(t,c.b),new A.b(t,r),new A.b(a.a,r)],u.g)
t=r
break
case 2:t=a5.b-a4
r=a5.c+a4
r=A.d([new A.b(c.a,t),new A.b(r,t),new A.b(r,a.b)],u.g)
t=r
break
default:t=b1}r=A.d([c],u.g)
B.a.t(r,t)
r.push(a)
q=b2.c
a7=A.bP(c,a5,q,!0)
a8=A.bP(a,a5,q,!1)
q=new A.ho()
p=!1
if(q.$2(B.a.gC(t).M(0,c),a7))if(q.$2(B.a.gG(t).M(0,a),a8)){t=A.d([a5],u.T)
B.a.t(t,b2.as)
t=A.a3(r,t)}else t=p
else t=p
if(t)return new A.Z(A.aq(r,u.H),!0)
t=A.d([a5],u.T)
r=b2.at
r=r instanceof A.ax?r:A.bj(r)
return b0.bN(c,a,a7,a8,a4,t,b2.as,r)}a9=b0.a8(b2)
c=a9.a
a=a9.b
r=b2.a
q=b2.c
a7=A.bP(c,r,q,!0)
p=b2.b
a8=A.bP(a,p,q,!1)
q=A.d([],u.T)
if(!r.gv(0))q.push(r)
if(!p.gv(0))q.push(p)
r=b2.at
r=r instanceof A.ax?r:A.bj(r)
return b0.bN(c,a,a7,a8,b0.a+t,q,b2.as,r)},
bN(b2,b3,b4,b5,b6,b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=u.q
b1.a(b7)
b1.a(b8)
b1=b0.a
t=A.cD(b2,b3).ab(b0.gbO()*4+b1*2+2)
s=A.r(b7,u.z)
for(r=b8.length,q=0;q<b8.length;b8.length===r||(0,A.q)(b8),++q){p=b8[q]
if(!p.ah(t))o=!(isFinite(p.a)&&isFinite(p.b)&&isFinite(p.c)&&isFinite(p.d))
else o=!0
if(o)s.push(p)}n=new A.h7(b7,b8)
for(b1=A.aJ([b1,b1/2,b1/4,Math.min(2,b1),0],u.V),b1=A.cO(b1,b1.r,b1.$ti.c),r=u.g,o=b0.b,m=A.u(s),l=m.i("m(1)"),m=m.i("O<1,m>"),k=m.i("t.E"),j=b3.a,i=b2.a,h=j-i,g=b3.b,f=b2.b,e=g-f,e=h*h+e*e,h=b4.a,d=b4.b,c=b5.a,b=b5.b,a=b1.$ti.c;b1.k();){a0=b1.d
if(a0==null)a0=a.a(a0)
a1=Math.min(Math.sqrt(e)/3,Math.min(b6,Math.max(1,a0+1)))
a2=new A.b(i+h*a1,f+d*a1)
a3=new A.b(j+c*a1,g+b*a1)
if(!A.a3(A.d([b2,a2],r),s)||!A.a3(A.d([a3,b3],r),s))continue
a4=A.r(new A.O(s,l.a(new A.h5(a0)),m),k)
a0=new A.h3(b0,a2,a3,a4,n,a0,b4,b5)
a5=new A.bM(o)
a6=a0.$3(b9,a5,!0)
if(a6==null&&b9.gm(0)!==0&&a5.b){a6=a0.$3(b9,new A.bM(o),!1)
if(a6==null)a6=a0.$3(A.bj(B.p),new A.bM(o),!0)}if(a6==null)continue
a0=A.d([b2],r)
B.a.t(a0,a6)
a0.push(b3)
a7=b0.aL(a0)
a8=B.a.R(a7,new A.h6(t))
if(A.a3(a7,s))a0=a8||A.a3(a7,b8)
else a0=!1
if(a0){a9=A.aa(a7,!1,u.H)
a9.$flags=3
return new A.Z(a9,!0)}}return new A.Z(A.aq(A.d([b2,b3],r),u.H),!1)},
aL(a){var t,s,r,q,p,o,n,m,l,k
u.i.a(a)
t=A.d([],u.g)
for(s=J.x(a);s.k();){r=s.gl()
if(t.length!==0){q=B.a.gG(t)
q=q.a===r.a&&q.b===r.b}else q=!1
if(q)continue
for(q=r.a,p=r.b;o=t.length,o>1;){n=t[o-2]
m=B.a.gG(t)
o=n.a
l=m.a
if(!(o===l&&l===q)){k=m.b
k=n.b===k&&k===p}else k=!0
if(k){k=m.b
k=(l-o)*(q-l)+(k-n.b)*(p-k)>=0
o=k}else o=!1
if(o){if(0>=t.length)return A.a(t,-1)
t.pop()}else break}B.a.p(t,r)}return t},
gbO(){return Math.max(32,Math.max(this.a*2,this.f*3))},
gbJ(){var t=this
return new A.f4(t.f,t.e,t.d,t.r)},
cG(c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=null
u.q.a(c2)
u.cm.a(c3)
for(t=c2.length,s=0;s<c2.length;c2.length===t||(0,A.q)(c2),++s){r=new A.he(c2[s])
if(r.$1(c0)||r.$1(c1))return b9}q=new A.hb(A.lA(new A.ha(b8,c4,c0,c1)),c0,c1)
t=A.d([],u.t)
r=c0.a
p=c1.a
if(r===p||c0.b===c1.b)t.push(A.d([c0,c1],u.g))
o=c0.b
n=u.g
t.push(A.d([c0,new A.b(p,o),c1],n))
m=c1.b
t.push(A.d([c0,new A.b(r,m),c1],n))
for(l=t.length,k=b8.c,j=b9,i=1/0,s=0;s<t.length;t.length===l||(0,A.q)(t),++s){h=b8.aL(t[s])
if(h.length<2||!A.a3(h,c2))continue
g=new A.hc()
if(1>=h.length)return A.a(h,1)
f=h[1]
e=h[0]
e=g.$2(new A.b(f.a-e.a,f.b-e.b),c8)
if(typeof e!=="number")return e.aF()
if(!(e<0)){f=B.a.gG(h)
e=h.length
d=e-2
if(!(d>=0))return A.a(h,d)
d=h[d]
d=g.$2(new A.b(f.a-d.a,f.b-d.b),c6)
if(typeof d!=="number")return d.aF()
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
if(typeof e!=="number")return A.aF(e)
c+=e}if(c===0)return h
a1=b+c+(f-2)*k
if(a1<i){i=a1
j=h}}g=new A.hd()
for(a2=Math.abs(r-p)+Math.abs(o-m)+2*k,t=b8.f,a3=p-r,a4=m-o,a5=i,a6=0;a6<=24;a6=a7)for(l=(a6&1)===1,a7=a6+1,k=(a7>>>1)*t,f=a6>0,s=0;s<2;++s){a8=B.N[s]
a9=a8?a4:a3
b0=k*(l?1:-1)
if(Math.abs(b0)>=Math.abs(a9)/2&&f)continue
e=a8?o:r
b1=e+a9/2+b0
h=b8.aL(a8?A.d([c0,new A.b(r,b1),new A.b(p,b1),c1],n):A.d([c0,new A.b(b1,o),new A.b(b1,m),c1],n))
e=h.length
d=!0
if(e===4){if(1>=e)return A.a(h,1)
e=h[1]
e=g.$2(new A.b(e.a-r,e.b-o),c8)
if(typeof e!=="number")return e.aF()
if(!(e<0)){if(2>=h.length)return A.a(h,2)
e=h[2]
e=g.$2(new A.b(p-e.a,m-e.b),c6)
if(typeof e!=="number")return e.aF()
e=e<0||!A.a3(h,c2)}else e=d}else e=d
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
if(typeof d!=="number")return A.aF(d)
c+=d;++a}a1=a2+c
if(c===0&&a1<=i)return h
if(a1<a5){a5=a1
j=h}}b2=b8.gbO()
b3=A.cD(c0,c1)
for(r=[b3.ab(b2),b3.ab(b2*4),null],p=b8.b,o=A.u(c2),n=o.i("p(1)"),o=o.i("F<1>"),m=o.i("i.E"),s=0;s<3;++s){b4=r[s]
if(c5.a<=0){c5.b=!0
return b9}l=b4==null
if(l)b5=c3.$0()
else b5=A.r(new A.F(c2,n.a(b4.gaC()),o),m)
b6=c4.bi(b4,t)
b7=b8.cH(c0,c1,b5,b6,c5,c6,j,l?c5.a:Math.max(1,B.b.T(p,4)),c7,b4,c8,a5)
if(b7!=null)return b7}return b9},
cH(d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=null
u.q.a(d8)
u.f_.a(e2)
t=d6.a
s=d7.a
r=d4.bo(t,s,d8,e4?d9:d5,e5,!0)
q=d6.b
p=d7.b
o=d4.bo(q,p,d8,e4?d9:d5,e5,!1)
n=r.length
m=o.length
l=A.h0(o,q)*n+A.h0(r,t)
k=A.h0(o,p)*n+A.h0(r,s)
j=new A.h9(d4,s,p)
i=A.jZ(d9,d4.gbJ())
s=u.gs
h=A.ah(n,d5,!1,s)
g=new A.h8(n,o,r,A.ah(m,d5,!1,s),d8,h,i,d6,d7)
s=n*m
p=s<=1048576
s=p?A.ah(B.b.T(s,64)+1,d5,!1,u.ca):d5
p=p?d5:A.l6(u.S,u.fZ)
f=new A.ir(s,p)
e=l*3
d=j.$3(t,q,0)
t=new Float64Array(128)
q=new Float64Array(128)
c=new A.ip(t,q,new Float64Array(128))
c.bU(0,d,d,e)
f.bj(e,0,e)
t=s!=null
q=d4.c
b=0
for(;;){a=c.d>0
if(a){a0=b+1
a1=b<e3&&e0.a>0
b=a0}else a1=!1
if(!a1)break
A:{--e0.a
a2=c.di(0)
if(!f.cY(a2))break A
a3=B.b.T(a2,3)
a4=B.b.S(a2,3)
if(a3===k){a5=A.d([d7],u.g)
for(a6=a2;a6!==e;){q=B.b.T(a6,192)
if(t){if(!(q>=0&&q<s.length))return A.a(s,q)
q=s[q]}else q=p.h(0,q)
a6=B.d.c8(q.b[B.b.S(a6,192)])
a7=B.b.T(a6,3)
q=r[B.b.S(a7,n)]
a=B.b.ap(a7,n)
if(!(a>=0&&a<m))return A.a(o,a)
B.a.p(a5,new A.b(q,o[a]))}t=u.gx
t=A.r(new A.T(a5,t),t.i("t.E"))
return t}a8=B.b.ap(a3,n)
a9=B.b.S(a3,n)
b0=f.bZ(a2)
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
c2=b1}c3=c0?r[B.b.S(c2,n)]:r[a9]
if(c0){if(!(a8>=0&&a8<m))return A.a(o,a8)
c4=o[a8]}else{c5=B.b.ap(c2,n)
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
c5=B.b.T(c8,192)
if(t){if(!(c5>=0&&c5<s.length))return A.a(s,c5)
c9=s[c5]}else c9=p.h(0,c5)
if(c9!=null&&c9.c[B.b.S(c8,192)]!==0)continue B
d0=f.de(c1,c0)
if(isNaN(d0)){d0=g.$2(c1,c0)
c5=f.bH(B.b.T(c1,64)).d
c6=B.b.S(c1,64)
d1=c0?0:1
d1=c6*2+d1
c5.$flags&2&&A.I(c5)
if(!(d1>=0&&d1<128))return A.a(c5,d1)
c5[d1]=d0}if(d0===1/0)continue B
c5=a&&a4!==c7?q:0
d2=b0+d0+c5
if(d2<f.bZ(c8)){d3=j.$3(c3,c4,c7)
c5=d2+d3
if(c5>=e7)continue B
f.bj(c8,d2,a2)
c.bU(0,c5,d3,c8)}}}}if(a)e0.b=!0
return e2},
bo(a,a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={}
u.q.a(a1)
t=a3==null
if(t)s=-1/0
else s=a4?a3.a:a3.b
if(t)r=1/0
else r=a4?a3.c:a3.d
q=J.K(a1)
p=q.gm(a1)
o=a2==null
n=o?8:2
o=o?null:a2.length
if(o==null)o=0
m=new Float64Array(4+p*n+(o/2|0)*3)
b.a=0
l=new A.fW(b,s,r,m)
l.$1(a)
l.$1(a0)
if(!t){l.$1(s)
l.$1(r)}for(t=q.gn(a1),q=this.f;t.k();){p=t.gl()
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
g+=2}e=A.j_(m,0,b.a)
B.f.V(e)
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
d=c}}return A.j_(m,0,d)}}
A.hj.prototype={
$0(){return A.j(u.N,u.j)},
$S:55}
A.hl.prototype={
$1(a){u.H.a(a)
return this.a?new A.b(a.b,a.a):a},
$S:17}
A.hm.prototype={
$1(a){u.z.a(a)
return this.a?new A.m(a.b,a.a,a.d,a.c):a},
$S:3}
A.hk.prototype={
$1(a){return u.M.a(a).a},
$S:56}
A.fZ.prototype={
$1(a){return u.cS.a(a).U(0,0,new A.h_(),u.S)},
$S:57}
A.h_.prototype={
$2(a,b){return A.A(a)+Math.max(0,u.M.a(b).a.length-1)},
$S:58}
A.fY.prototype={
$2(a,b){var t,s,r
A.v(a)
A.v(b)
t=this.a
s=t.h(0,b)
s.toString
t=t.h(0,a)
t.toString
r=B.d.F(s,t)
return r===0?B.k.F(a,b):r},
$S:7}
A.h1.prototype={
$0(){return A.d([],u.s)},
$S:14}
A.h2.prototype={
$2(a,b){var t,s,r,q,p=this,o=u.i
o.a(a)
o.a(b)
o=p.d
t=o.h(0,p.e)
t.toString
o=o.h(0,p.f)
o.toString
s=p.c.c5(t,a,o,b)
o=p.a
t=!1
if(s<o.a){r=p.b
q=p.r
if(r.bz(a,q)){t=p.w
t=r.bz(b,t)&&r.bA(a,p.x,q)&&r.bA(b,p.y,t)}}if(t){o.a=s
o.b=new A.P(a,b)}},
$S:59}
A.hg.prototype={
$1(a){return this.a?a.b:a.a},
$S:4}
A.hh.prototype={
$3(a,b,c){var t,s,r=this.a,q=r.$1(b),p=r.$1(a)
if(typeof q!=="number")return q.M()
if(typeof p!=="number")return A.aF(p)
t=q-p
r=r.$1(a)
if(typeof r!=="number")return A.aF(r)
s=c-r
return t*s>0&&Math.abs(s)>=Math.min(Math.abs(t),8)},
$S:60}
A.hi.prototype={
$1(a){var t=this.b
return this.a?new A.b(a.a,t):new A.b(t,a.b)},
$S:17}
A.fX.prototype={
$2(a,b){return J.dX(a.a)===J.dX(b.a)&&J.dX(a.b)===J.dX(b.b)},
$S:19}
A.hf.prototype={
$2(a,b){return A.a3(u.i.a(a),A.d([b.ab(this.a)],u.T))},
$S:62}
A.fU.prototype={
$1(a){return(this.a?a.c-a.a:a.d-a.b)/4},
$S:18}
A.fV.prototype={
$2(a,b){return this.a?new A.b(b.a,a.b):new A.b(a.a,b.b)},
$S:63}
A.fT.prototype={
$2(a,b){return A.a3(A.d([a,b],u.g),this.a.as)},
$S:19}
A.hn.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.ho.prototype={
$2(a,b){var t=a.a,s=b.b,r=a.b,q=b.a
return t*s===r*q&&t*q+r*s>0},
$S:19}
A.h7.prototype={
$1(a){var t,s,r,q,p=A.d([],u.T)
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.q)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}for(t=this.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.q)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}return p},
$S:64}
A.h5.prototype={
$1(a){return u.z.a(a).ab(this.a)},
$S:3}
A.h3.prototype={
$3(a,b,c){var t=this,s=t.w
return t.a.cG(t.b,t.c,t.d,new A.h4(t.e,t.f),a,b,new A.b(-s.a,-s.b),c,t.r)},
$S:65}
A.h4.prototype={
$0(){return this.a.$1(this.b)},
$S:66}
A.h6.prototype={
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
A.he.prototype={
$1(a){var t=a.a,s=this.a,r=!1
if(t>s.a)if(t<s.c){t=a.b
t=t>s.b&&t<s.d}else t=r
else t=r
return t},
$S:1}
A.ha.prototype={
$0(){var t=this,s=t.a
return A.jZ(t.b.bi(A.cD(t.c,t.d).ab(1),s.f),s.gbJ())},
$S:67}
A.hb.prototype={
$2(a,b){var t=a.b,s=b.b,r=this.a,q=this.b,p=this.c,o=a.a
if(t===s){s=b.a
p=r.bL().b9(!0,Math.min(o,s),Math.max(o,s),t,q,p)
t=p}else t=r.bL().b9(!1,Math.min(t,s),Math.max(t,s),o,q,p)
return t},
$S:11}
A.hc.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:11}
A.hd.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:11}
A.h9.prototype={
$3(a,b,c){var t=Math.abs(a-this.b),s=Math.abs(b-this.c),r=t>0,q=!0
if(!(r&&s>0))if(!(r&&c===2)){r=s>0&&c===1
q=r}r=q?this.a.c:0
return t+s+r},
$S:69}
A.h8.prototype={
$2(a,b){var t,s,r,q,p,o,n=this,m=n.a,l=B.b.S(a,m),k=B.b.ap(a,m)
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
if(r==null){r=A.jP(n.e,t,!0)
B.a.j(m,k,r)
p=r}else p=r}else{m=n.f
if(!(l<m.length))return A.a(m,l)
r=m[l]
if(r==null){r=A.jP(n.e,t,!1)
B.a.j(m,l,r)
p=r}else p=r}for(m=p.length,o=0;o<m;o+=2){if(q>p[o]){r=o+1
if(!(r<m))return A.a(p,r)
r=s<p[r]}else r=!1
if(r)return 1/0}return q-s+n.r.b9(b,s,q,t,n.w,n.x)},
$S:70}
A.fW.prototype={
$1(a){var t,s,r=this
if(a>=r.b&&a<=r.c){t=r.d
s=r.a.a++
t.$flags&2&&A.I(t)
if(!(s<t.length))return A.a(t,s)
t[s]=a}},
$S:36}
A.ir.prototype={
b_(a){var t=this.a
if(t!=null){if(!(a>=0&&a<t.length))return A.a(t,a)
t=t[a]}else t=this.b.h(0,a)
return t},
bH(a){var t,s=this.a
if(s!=null){if(!(a>=0&&a<s.length))return A.a(s,a)
t=s[a]
if(t==null){t=A.k5()
B.a.j(s,a,t)
s=t}else s=t}else s=this.b.ai(a,A.mB())
return s},
bZ(a){var t=this.b_(B.b.T(a,192))
if(t==null)return 1/0
return t.a[B.b.S(a,192)]},
cY(a){var t,s=this.b_(B.b.T(a,192))
s.toString
t=B.b.S(a,192)
s=s.c
if(s[t]!==0)return!1
s.$flags&2&&A.I(s)
s[t]=1
return!0},
bj(a,b,c){var t=this.bH(B.b.T(a,192)),s=B.b.S(a,192),r=t.a
r.$flags&2&&A.I(r)
r[s]=b
r=t.b
r.$flags&2&&A.I(r)
r[s]=c},
de(a,b){var t,s,r,q=this.b_(B.b.T(a,64))
if(q==null)return 0/0
t=q.d
s=B.b.S(a,64)
r=b?0:1
r=s*2+r
if(!(r>=0&&r<128))return A.a(t,r)
return t[r]}}
A.bN.prototype={}
A.ip.prototype={
bU(a,b,c,d){var t,s,r,q=this,p=q.d,o=q.a
if(p===o.length){t=p*2
p=new Float64Array(t)
B.f.aj(p,0,o)
q.a=p
p=new Float64Array(t)
B.f.aj(p,0,q.b)
q.b=p
p=new Float64Array(t)
B.f.aj(p,0,q.c)
q.c=p}s=q.d++
for(;s>0;s=r){r=B.b.b6(s-1,1)
if(!q.b2(b,c,d,r))break
q.bD(r,s)}p=q.a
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
b2(a,b,c,d){var t,s,r=this.a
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
bD(a,b){var t,s=this.a,r=s.length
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
di(a){var t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=j.length
if(0>=i)return A.a(j,0)
t=B.d.c8(j[0])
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
r=k.b2(j,i,r[l],m)
j=r}else j=!1
if(j)m=l
if(k.b2(q,p,o,m))break
k.bD(m,n)}j=k.a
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
A.bM.prototype={}
A.cJ.prototype={
ck(a,b){var t,s,r,q=this,p=u.Z,o=A.d([],p),n=A.d([],p),m=A.d([],p)
for(p=a.length,t=0;t<p;t+=4){s=t+1
if(!(s<p))return A.a(a,s)
s=a[s]
r=t+3
if(!(r<p))return A.a(a,r)
if(s===a[r])B.a.p(o,t)
else{s=a[t]
r=t+2
if(!(r<p))return A.a(a,r)
if(s===a[r])B.a.p(n,t)
else B.a.p(m,t)}}p=new A.id(a)
s=u.gN
r=s.a(p.$2(o,1))
q.b!==$&&A.jt()
q.b=r
r=s.a(p.$2(n,0))
q.c!==$&&A.jt()
q.c=r
p=s.a(p.$2(m,-1))
q.d!==$&&A.jt()
q.d=p},
b9(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k=this,j=new A.ic(k,a,b,c,d,e,f)
if(a){t=k.b
t===$&&A.dW()
s=t}else{t=k.c
t===$&&A.dW()
s=t}r=a?1:0
t=k.a.a
q=d+t
p=A.k_(s,r,d-t)
t=s.length
o=0
for(;;){if(p<t){n=p+r
if(!(n<t))return A.a(s,n)
n=s[n]<=q}else n=!1
if(!n)break
n=j.$2(s,p)
if(typeof n!=="number")return A.aF(n)
o+=n
p+=4}if(a){t=k.c
t===$&&A.dW()
m=t}else{t=k.b
t===$&&A.dW()
m=t}l=a?0:1
p=A.k_(m,l,b)
t=m.length
for(;;){if(p<t){n=p+l
if(!(n<t))return A.a(m,n)
n=m[n]<c}else n=!1
if(!n)break
n=j.$2(m,p)
if(typeof n!=="number")return A.aF(n)
o+=n
p+=4}p=0
for(;;){t=k.d
t===$&&A.dW()
if(!(p<t.length))break
t=j.$2(t,p)
if(typeof t!=="number")return A.aF(t)
o+=t
p+=4}return o}}
A.id.prototype={
$2(a,b){var t,s,r,q
u.L.a(a)
if(b>=0)B.a.P(a,new A.ie(this.a,b))
t=a.length
s=new Float64Array(t*4)
for(t=this.a,r=0;r<a.length;++r){q=r*4
B.f.a4(s,q,q+4,t,a[r])}return s},
$S:72}
A.ie.prototype={
$2(a,b){var t,s,r,q,p
A.A(a)
A.A(b)
t=this.a
s=this.b
r=a+s
q=t.length
if(!(r>=0&&r<q))return A.a(t,r)
r=t[r]
s=b+s
if(!(s>=0&&s<q))return A.a(t,s)
p=B.d.F(r,t[s])
return p===0?a-b:p},
$S:26}
A.ic.prototype={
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
return p.a.a.ce(p.b,p.c,p.d,p.e,t,s,r,a[q],p.f,p.r)},
$S:111}
A.iL.prototype={
$1(a){return u.E.a(a).a.a},
$S:38}
A.iM.prototype={
$1(a){return u.E.a(a).b.a},
$S:38}
A.iN.prototype={
$1(a){A.a_(a)
return a>=this.a&&a<=this.b},
$S:16}
A.iO.prototype={
$2(a,b){var t,s
A.a_(a)
A.a_(b)
t=this.a
s=B.d.F(Math.abs(a-t),Math.abs(b-t))
return s===0?B.d.F(a,b):s},
$S:10}
A.iP.prototype={
$1(a){return A.a3(u.i.a(a),this.a)},
$S:35}
A.di.prototype={}
A.eK.prototype={
dh(a1,a2,a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
u.a1.a(a3)
u.fv.a(a1)
t=a0.a
s=!0
if(isFinite(t))if(!(t<=0)){s=a0.b
s=!isFinite(s)||s<=0||!isFinite(a2)||a2<0}if(s)throw A.e(A.z("Invalid group boundary routing settings",null))
s=u.N
r=A.j(s,u.R)
for(q=a3.length,p=0;p<q;++p){o=a3[p]
r.j(0,o.a,o)}n=new A.eL(a3,r)
m=n.$1(a4)
l=n.$1(a6)
k=A.j(s,u.i)
j=new A.eN(a1,k)
s=u.g
r=A.d([],s)
for(i=m.length,h=J.a7(l),p=0;p<m.length;m.length===i||(0,A.q)(m),++p){g=m[p]
if(!h.A(l,g))r.push(j.$2(g,a7))}s=A.d([],s)
for(i=A.u(l).i("T<1>"),h=new A.T(l,i),h=new A.M(h,h.gm(0),i.i("M<t.E>")),f=J.a7(m),i=i.i("t.E");h.k();){e=h.d
if(e==null)e=i.a(e)
if(!f.A(m,e))s.push(j.$2(e,a5))}d=A.d([],u.T)
c=Math.max(a0.b/2,a2+t+1)
for(p=0;p<q;++p){b=a3[p]
a=a1.h(0,b.a)
if(a==null||a.c-a.a<=0||a.d-a.b<=0)continue
t=new A.eO(a0,k,b,c,d)
i=a.b
h=a.a
f=a.c
t.$4(!0,i,h,f)
e=a.d
t.$4(!0,e,h,f)
t.$4(!1,h,i,e)
t.$4(!1,f,i,e)}return new A.di(r,s,d)}}
A.eL.prototype={
$1(a){var t,s,r=this.a,q=A.u(r),p=q.i("F<1>"),o=A.r(new A.F(r,q.i("p(1)").a(new A.eM(a)),p),p.i("i.E"))
if(o.length>1)throw A.e(A.z("Node belongs to multiple direct containers",null))
t=A.d([],u.s)
r=A.jI(o,u.R)
s=r==null?null:r.a
for(r=this.b;s!=null;){if(B.a.A(t,s)||!r.B(s))throw A.e(A.z("Invalid group hierarchy",null))
B.a.p(t,s)
s=r.h(0,s).c}return t},
$S:75}
A.eM.prototype={
$1(a){return u.R.a(a).e.a.A(0,this.a)},
$S:5}
A.eN.prototype={
$2(a,b){var t,s,r,q,p,o=this.a.h(0,a)
if(o==null||o.gv(0))throw A.e(A.z("Missing container bounds for "+a,null))
t=b.M(0,o.gW())
s=Math.max(Math.abs(t.a)/((o.c-o.a)/2),Math.abs(t.b)/((o.d-o.b)/2))
r=s===0?o.gbW():o.gW().ac(0,t.bg(0,s))
q=this.b
p=q.h(0,a)
if(p==null){p=A.d([],u.g)
q.j(0,a,p)
q=p}else q=p
B.a.p(q,r)
return r},
$S:76}
A.eO.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m=this,l={},k=A.d([],u.fD),j=m.b.h(0,m.c.a)
if(j==null)j=B.h
t=j.length
s=m.d
r=0
for(;r<j.length;j.length===t||(0,A.q)(j),++r){q=j[r]
if(Math.abs((a?q.b:q.a)-b)<0.000001){p=a?q.a:q.b
B.a.p(k,new A.P(Math.max(c,p-s),Math.min(d,p+s)))}}B.a.P(k,new A.eQ())
l.a=c
o=new A.eP(l,m.a,m.e,a,b)
for(j=k.length,r=0;r<k.length;k.length===j||(0,A.q)(k),++r){n=k[r]
o.$1(n.a)
l.a=Math.max(l.a,n.b)}o.$1(d)},
$S:77}
A.eQ.prototype={
$2(a,b){var t=u.a6
return B.d.F(t.a(a).a,t.a(b).a)},
$S:78}
A.eP.prototype={
$1(a){var t,s,r=this,q=r.a.a
if(a<=q)return
t=r.e
s=r.b.a
if(r.d){s/=2
s=new A.m(q,t-s,a,t+s)
q=s}else{s/=2
s=new A.m(t-s,q,t+s,a)
q=s}B.a.p(r.c,q)},
$S:36}
A.ax.prototype={
gm(a){return this.b+this.e.length},
sm(a,b){A.b3(A.aC("Lanes are append-only"))},
h(a,b){var t,s
A.A(b)
t=this.b
if(b<t)t=this.a.h(0,b)
else{s=this.e
t=b-t
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]}return t},
j(a,b,c){u.i.a(c)
return A.b3(A.aC("Lanes are append-only"))},
p(a,b){var t,s,r,q,p,o,n,m,l=this
u.i.a(b)
B.a.p(l.e,b)
t=J.K(b)
l.x=l.x+Math.max(0,t.gm(b)-1)
for(s=1;s<t.gm(b);++s){r=t.h(b,s-1)
q=t.h(b,s)
if(r.a===q.a&&r.b===q.b)continue
p=l.w
o=l.r
n=o.length
if(p*4===n){p=new Float64Array(n*2)
B.f.aj(p,0,o)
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
bh(a){var t,s,r,q,p=this,o=p.b
if(a<o)return p.a.bh(a)
t=a-o
for(o=p.f,s=p.e;r=o.length,r<=t;){if(!(r<s.length))return A.a(s,r)
r=s[r]
q=new A.as(A.aM(r))
q.Y(r)
B.a.p(o,q)}if(!(t>=0))return A.a(o,t)
return o[t]},
gbC(){return new A.aD(this.cz(),u.d9)},
cz(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m
return function $async$gbC(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:m=t.c+t.w
p=t
case 2:if(!(p!=null)){s=4
break}o=p.r
n=p.c
s=5
return a.b=new A.P(o,m-n),1
case 5:p=p.a
case 3:m=n
s=2
break
case 4:return 0
case 1:return a.c=q.at(-1),3}}}},
bi(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=new Float64Array(64),f=a==null,e=f?-1/0:a.a-a0,d=f?-1/0:a.b-a0,c=f?1/0:a.c+a0,b=f?1/0:a.d+a0
for(f=this.gbC(),t=f.$ti,f=new A.aL(f.a(),t.i("aL<1>")),t=t.c,s=0;f.k();){r=f.b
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
B.f.aj(i,0,g)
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
s+=4}}return A.j_(g,0,s)}}
A.f4.prototype={
ce(a,b,c,d,a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a?a0:a1,g=a?a1:a0,f=a?a2:a3,e=a?a3:a2
if(g===e){t=Math.abs(d-g)
s=i.a
if(t>s)return 0
r=Math.min(c,Math.max(h,f))-Math.max(b,Math.min(h,f))
if(r<=0)return 0
s=t<1e-7?1:(1-t/s)*0.25
return r*i.b*s}if(h===f){if(h<b||h>=c)return 0
q=Math.min(g,e)
p=Math.max(g,e)
if(d>q&&d<p)return i.c
if(d<q||d>p)return 0
o=a?h:d
n=a?d:h
if(!(o===a4.a&&n===a4.b))s=o===a5.a&&n===a5.b
else s=!0
return s?0:i.d}m=(d-g)/(e-g)
if(m<0||m>1)return 0
l=new A.b(a0,a1)
k=l.ac(0,new A.b(a2,a3).M(0,l).cd(0,m))
j=a?k.a:k.b
if(j<b||j>=c)return 0
if(m>0&&m<1)return i.c
return k.K(0,a4)||k.K(0,a5)?0:i.d}}
A.dC.prototype={
gaP(){return this.a},
a2(c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=this,c8=c7.a
if(!isFinite(c8)||c8<0||c7.b<2||c7.c<1)throw A.e(A.z("Invalid visibility routing limits",null))
t=c7.d.a2(c9)
if(c9.d||c9.e||t.a.length<2)return t
s=t.a
r=u.g
q=A.d([B.a.gC(s)],r)
B.a.t(q,c9.ax)
q.push(B.a.gG(s))
s=c9.a
p=c9.b
o=A.aJ([s,p],u.z)
n=c9.as
o.t(0,n)
m=A.r(o,o.$ti.c)
l=c7.c
for(o=u.V,c8=A.aJ([c8,c8/2,0],o),c8=A.cO(c8,c8.r,c8.$ti.c),k=u.gx,j=u.S,i=u.y,h=c7.b,g=u.H,f=u.T,e=A.u(n),d=e.i("p(1)"),c=e.i("F<1>"),b=e.i("m(1)"),e=e.i("ar<1,m>"),a=c8.$ti.c;c8.k();){a0=c8.d
if(a0==null)a0=a.a(a0)
a1=A.d([s,p],f)
B.a.t(a1,new A.ar(new A.F(n,d.a(new A.hr(c9)),c),b.a(new A.hs(a0)),e))
a2=A.d([],r)
a4=1
for(;;){a3=!1
if(!(a4<q.length)){a3=!0
break}a5=q[a4-1]
a6=q[a4]
a0=A.aJ([a5,a6],g)
for(a7=a1.length,a8=0;a8<a1.length;a1.length===a7||(0,A.q)(a1),++a8){a9=a1[a8]
b0=a9.a
b1=a9.b
b2=a9.c
b3=a9.d
a0.t(0,A.d([new A.b(b0,b1),new A.b(b2,b1),new A.b(b0,b3),new A.b(b2,b3)],r))}b4=A.r(a0,a0.$ti.c)
a0=b4.length
if(a0>h||l<=0)break
b5=A.ah(a0,1/0,!1,o)
a7=b4.length
b6=A.ah(a7,-1,!1,j)
b0=b4.length
b7=A.ah(b0,!1,!1,i)
B.a.j(b5,0,0)
b8=B.a.d7(b4,a6)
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
if(A.a3(A.d([b2,b4[c2]],r),a1)){B.a.j(b5,c2,c4)
B.a.j(b6,c2,c0)}}if(l<0)break}if(!(b8>=0&&b8<a0))return A.a(b5,b8)
if(!isFinite(b5[b8])||l<0)break
c5=A.d([],r)
c1=b8
while(c1>=0){if(!(c1<b4.length))return A.a(b4,c1)
B.a.p(c5,b4[c1])
if(!(c1<a7))return A.a(b6,c1)
c1=b6[c1]}a0=new A.T(c5,k)
a7=a2.length===0?0:1
b0=new A.Y(a0,a7,null,k.i("Y<t.E>"))
b0.a9(a0,a7,null,k.i("t.E"))
B.a.t(a2,b0);++a4}if(a3&&A.a3(a2,m)){c6=A.aa(a2,!1,g)
c6.$flags=3
return new A.Z(c6,!0)}if(l<=0)break}return t}}
A.hr.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return!a.K(0,t.a)&&!a.K(0,t.b)},
$S:9}
A.hs.prototype={
$1(a){return u.z.a(a).ab(this.a)},
$S:3}
A.iJ.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.iK.prototype={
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
$S:110}
A.hT.prototype={
c5(a,b,c,d){var t,s,r,q,p=this,o=u.i
o.a(b)
o.a(d)
t=A.jU(b)
s=A.jU(d)
o=p.ae(a,t,c)
r=p.ae(c,s,a)
q=a<c?p.ar(t,s):p.ar(s,t)
return o+r+q},
ae(a,b,c){var t,s,r=this,q=b.f,p=q+b.r*r.b,o=r.a*2+q*2e-7,n=b.b-o,m=b.d+o,l=b.c-o,k=b.e+o
for(q=r.f,t=0;t<q.length;++t){if(t===a||t===c)continue
s=q[t]
if(s.b>m||s.d<n||s.c>k||s.e<l)continue
p+=t<a?r.ar(s,b):r.ar(b,s)}return p},
ar(b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this
for(t=b8.a,s=b9.a,r=b7.a,q=u.H,p=0,o=0,n=0,m=null,l=1;l<t.length;++l){k=t[l-1]
j=t[l]
i=k.a
h=j.a-i
g=k.b
f=j.b-g
if(h===0&&f===0)continue
for(e=h*h+f*f,d=1;d<s.length;++d){c=s[d-1]
b=s[d]
a=b.a
a0=c.a
a1=a-a0
a2=b.b
a3=c.b
a4=a2-a3
if(a1===0&&a4===0)continue
a5=a0-i
a6=a3-g
a7=h*a4-f*a1
a0=a5*f-a6*h
if(Math.abs(a7)>1e-7){a8=(a5*a4-a6*a1)/a7
a9=a0/a7
if(a8>1e-7&&a8<0.9999999&&a9>1e-7&&a9<0.9999999)++n
else if(a8>=-1e-7&&a8<=1.0000001&&a9>=-1e-7&&a9<=1.0000001){a=i+h*a8
a0=g+f*a8
a2=B.a.gC(t)
if(!(a===a2.a&&a0===a2.b)){a2=B.a.gG(t)
b0=a===a2.a&&a0===a2.b}else b0=!0
a2=B.a.gC(s)
if(!(a===a2.a&&a0===a2.b)){a2=B.a.gG(s)
b1=a===a2.a&&a0===a2.b}else b1=!0
if(!(b0&&b1)){if(m==null){m=A.bb(q)
a2=m}else a2=m
a2.p(0,new A.b(a,a0))}}}else{b2=Math.sqrt(e)
b3=Math.abs(a0)/b2
if(b3>=r)continue
b4=(a5*h+a6*f)/b2
b5=((a-i)*h+(a2-g)*f)/b2
b6=Math.max(0,Math.min(b2,Math.max(b4,b5))-Math.max(0,Math.min(b4,b5)))
if(b3<1e-7)p+=b6
else o+=b6*(1-b3/r)}}}t=b7.d
s=m==null?null:m.a
if(s==null)s=0
return n*b7.c+p*t+s*b7.e+o*t*0.25}}
A.as.prototype={
Y(a){var t,s,r,q,p,o,n,m,l,k=this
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
gm(a){return this.f}}
A.iU.prototype={
$1(a){var t,s,r
A.dU(a)
try{A.dU(v.G.self).postMessage(B.u.c0(A.mD(u.f.a(B.u.d0(A.v(a.data),null))),null))}catch(s){t=A.ju(s)
r=u.N
A.dU(v.G.self).postMessage(B.u.c0(A.au(["error",J.bi(t)],r,r),null))}},
$S:81}
A.S.prototype={}
A.fm.prototype={
a1(a,b){var t
A.jn(b,u.bj,"T","register")
b.i("S<0>").a(a)
t=a.a
if(t.length===0||this.a.B(t))throw A.e(A.z("Duplicate or empty layout codec ID: "+t,null))
this.a.j(0,t,a)},
an(a){var t,s=this.a,r=A.l(s).i("C<2>"),q=r.i("F<i.E>"),p=A.r(new A.F(new A.C(s,r),r.i("p(i.E)").a(new A.fL(a)),q),q.i("i.E"))
if(p.length!==1)throw A.e(A.aC("Expected exactly one layout codec for "+A.J(a.gO(a))+"; found "+p.length))
t=B.a.gcf(p)
s=t.b.$1(t.$ti.c.a(a))
if(s.B("type"))throw A.e(A.z("Layout configuration reserves type",null))
r=A.j(u.N,u.X)
r.j(0,"type",t.a)
r.t(0,s)
return r},
af(a){var t,s=this.a.h(0,a.h(0,"type"))
if(s==null)throw A.e(A.dh("Unknown layout algorithm: "+A.J(a.h(0,"type"))))
t=A.j3(a,u.N,u.X)
return s.c.$1(t)}}
A.fL.prototype={
$1(a){u.h1.a(a)
return!1},
$S:82}
A.fo.prototype={
$1(a){return A.au(["base",this.a.an(a.gb7()),"main",a.gdT(),"cross",a.gdI()],u.N,u.X)},
$S:83}
A.fp.prototype={
$1(a){u.G.a(a)
return new A.aY(this.a.af(u.f.a(a.h(0,"base")).aa(0,u.N,u.X)),A.bO(a.h(0,"main")),A.bO(a.h(0,"cross")))},
$S:84}
A.fq.prototype={
$1(a){return A.au(["columns",a.gdS()],u.N,u.X)},
$S:85}
A.fB.prototype={
$1(a){return new A.b0(A.A(u.G.a(a).h(0,"columns")))},
$S:86}
A.fD.prototype={
$1(a){return A.au(["sweeps",a.gdK(),"refinementBudget",a.gdJ(),"dummies",a.gdU(),"ranking",a.ge1().gc2(),"fixedRanks",a.gdM()],u.N,u.X)},
$S:87}
A.fE.prototype={
$1(a){var t,s,r,q,p
u.G.a(a)
t=A.A(a.h(0,"sweeps"))
s=A.jg(a.h(0,"refinementBudget"))
if(s==null)s=2e4
r=A.A(a.h(0,"dummies"))
q=A.jg(a.h(0,"ranking"))
if(q==null)q=0
if(!(q>=0&&q<3))return A.a(B.M,q)
q=B.M[q]
p=u.fF.a(a.h(0,"fixedRanks"))
p=p==null?null:p.aa(0,u.N,u.S)
return new A.aH(t,r,s,q,p==null?B.P:p)},
$S:88}
A.fF.prototype={
$1(a){return A.j(u.N,u.X)},
$S:89}
A.fG.prototype={
$1(a){u.G.a(a)
return B.X},
$S:90}
A.fH.prototype={
$1(a){return A.au(["angle",a.gdB()],u.N,u.X)},
$S:91}
A.fI.prototype={
$1(a){return new A.aX(A.D(u.G.a(a).h(0,"angle")))},
$S:92}
A.fJ.prototype={
$1(a){return A.au(["iterations",a.gdQ(),"length",a.gdO(),"theta",a.ge4()],u.N,u.X)},
$S:93}
A.fr.prototype={
$1(a){var t,s,r
u.G.a(a)
t=A.A(a.h(0,"iterations"))
s=A.D(a.h(0,"length"))
r=A.iw(a.h(0,"theta"))
if(r==null)r=null
return new A.aR(t,s,r==null?0.7:r)},
$S:94}
A.fs.prototype={
$1(a){var t,s,r,q,p,o=A.d([],u.gE)
for(t=a.ge6(),s=t.length,r=u.s,q=0;q<s;++q){p=t[q]
o.push(A.d([p.a,p.b],r))}return A.au(["unions",o,"spacing",a.gdA()],u.N,u.X)},
$S:95}
A.ft.prototype={
$1(a){var t,s,r,q
u.G.a(a)
t=A.d([],u.eZ)
for(s=J.x(u.a.a(a.h(0,"unions")));s.k();){r=s.gl()
q=J.K(r)
t.push(new A.P(A.v(q.h(r,0)),A.v(q.h(r,1))))}return new A.aS(t,A.D(a.h(0,"spacing")))},
$S:96}
A.fu.prototype={
$1(a){var t=this.a
return A.au(["inner",t.an(a.gdP()),"outer",t.an(a.gdX()),"padding",a.gdY()],u.N,u.X)},
$S:97}
A.fv.prototype={
$1(a){var t,s
u.G.a(a)
t=this.a
s=u.f
return new A.aU(t.af(s.a(a.h(0,"inner"))),t.af(s.a(a.h(0,"outer"))),A.D(a.h(0,"padding")))},
$S:98}
A.fn.prototype={
$1(a){var t,s,r,q,p
u.et.a(a)
t=u.e3
s=A.d([],t)
for(r=a.length,q=0;q<r;++q){p=a[q]
s.push(A.d([p.gdF().gc2(),p.gdV()],t))}return s},
$S:99}
A.fK.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.d([],u.fW)
for(t=J.x(u.a.a(a)),s=u.U,r=u.N;t.k();){q=t.gl()
p=J.K(q)
o=A.A(p.h(q,0))
if(!(o>=0&&o<2))return A.a(B.v,o)
o=B.v[o]
n=A.aa(A.aa(s.a(p.h(q,1)),!0,r),!1,r)
n.$flags=3
m.push(new A.az(o,n))}return m},
$S:100}
A.fw.prototype={
$1(a){var t,s,r,q,p,o=this.a.an(a.gb7()),n=u.N,m=A.j(n,u.r)
for(t=a.gb8().gdZ().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
m.j(0,p.gaO(),A.d([p.ga_().gd2(),p.ga_().gd3()],r))}t=this.b
return A.au(["base",o,"pins",m,"align",t.$1(a.gb8().gdD()),"order",t.$1(a.gb8().gdW()),"gap",a.gb8().gdw()],n,u.X)},
$S:101}
A.fx.prototype={
$1(a){var t,s,r,q,p,o,n,m
u.G.a(a)
t=u.f
s=this.a.af(t.a(a.h(0,"base")))
r=u.N
q=u.H
p=A.j(r,q)
for(t=t.a(a.h(0,"pins")).gu(),t=t.gn(t);t.k();){o=t.gl()
n=A.v(o.a)
o=o.b
m=J.K(o)
p.j(0,n,new A.b(A.D(m.h(o,0)),A.D(m.h(o,1))))}t=this.b
o=t.$1(a.h(0,"align"))
t=t.$1(a.h(0,"order"))
n=A.D(a.h(0,"gap"))
m=u.x
return new A.aQ(s,new A.fl(A.af(p,r,q),A.aq(o,m),A.aq(t,m),n))},
$S:102}
A.fy.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.a.an(a.gb7()),f=a.gdG(),e=a.ge_(),d=a.gdH().gc2(),c=u.N,b=A.j(c,u.r)
for(t=a.ge3().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
b.j(0,p.gaO(),A.d([p.ga_().gdd(),p.ga_().gdm(),p.ga_().gdk(),p.ga_().gcS()],r))}t=A.j(c,u.I)
for(s=a.gdR().gu(),o=s.length,n=u.gy,q=0;q<o;++q){p=s[q]
m=p.gaO()
l=A.d([],n)
for(k=p.ga_(),j=k.length,i=0;i<j;++i){h=k[i]
l.push(A.d([h.ge7(),h.gdN()],r))}t.j(0,m,l)}return A.au(["base",g,"clearance",f,"ports",e,"conflict",d,"reservations",b,"labels",t],c,u.X)},
$S:103}
A.fz.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
u.G.a(a)
t=u.f
s=this.a.af(t.a(a.h(0,"base")))
r=A.D(a.h(0,"clearance"))
q=A.D(a.h(0,"ports"))
p=A.A(a.h(0,"conflict"))
if(!(p>=0&&p<2))return A.a(B.O,p)
p=B.O[p]
o=u.N
n=A.j(o,u.e)
for(m=t.a(a.h(0,"reservations")).gu(),m=m.gn(m);m.k();){l=m.gl()
k=A.v(l.a)
l=l.b
j=J.K(l)
n.j(0,k,new A.bE(A.D(j.h(l,0)),A.D(j.h(l,1)),A.D(j.h(l,2)),A.D(j.h(l,3))))}o=A.j(o,u.dx)
for(t=t.a(a.h(0,"labels")).gu(),t=t.gn(t),m=u.U,l=u.dN;t.k();){k=t.gl()
j=A.v(k.a)
i=A.d([],l)
for(k=J.x(m.a(k.b));k.k();){h=k.gl()
g=J.K(h)
i.push(new A.ai(A.D(g.h(h,0)),A.D(g.h(h,1))))}o.j(0,j,i)}return A.lp(s,r,p,o,q,n)},
$S:104}
A.fA.prototype={
$1(a){var t,s,r,q,p,o=this.a.an(a.gb7()),n=a.ge2().ao(0),m=a.gdE(),l=u.N,k=u.r,j=A.j(l,k)
for(t=a.ge0().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
j.j(0,p.gaO(),A.d([p.ga_().gd2(),p.ga_().gd3()],r))}k=A.j(l,k)
for(t=a.gdz().gu(),s=t.length,q=0;q<s;++q){p=t[q]
k.j(0,p.gaO(),A.d([p.ga_().gdd(),p.ga_().gdm(),p.ga_().gdk(),p.ga_().gcS()],r))}return A.au(["base",o,"region",n,"anchor",m,"positions",j,"bounds",k,"feedback",a.gdL().ao(0)],l,u.X)},
$S:105}
A.fC.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.G.a(a)
t=u.f
s=this.a.af(t.a(a.h(0,"base")))
r=u.a
q=u.N
p=A.aa(r.a(a.h(0,"region")),!0,q)
o=A.d3(a.h(0,"anchor"))
n=u.H
m=A.j(q,n)
for(l=t.a(a.h(0,"positions")).gu(),l=l.gn(l);l.k();){k=l.gl()
j=A.v(k.a)
k=k.b
i=J.K(k)
m.j(0,j,new A.b(A.D(i.h(k,0)),A.D(i.h(k,1))))}l=u.z
k=A.j(q,l)
for(t=t.a(a.h(0,"bounds")).gu(),t=t.gn(t);t.k();){j=t.gl()
i=A.v(j.a)
j=j.b
h=J.K(j)
k.j(0,i,new A.m(A.D(h.h(j,0)),A.D(h.h(j,1)),A.D(h.h(j,2)),A.D(h.h(j,3))))}t=A.j4(r.a(a.h(0,"feedback")),q)
l=A.af(k,q,l)
t=A.i4(t,q)
return new A.aZ(s,A.i4(p,q),A.af(m,q,n),o,l,t)},
$S:106}
A.i1.prototype={
$1(a){return A.D(this.a.h(0,a))},
$S:13};(function aliases(){var t=J.bk.prototype
t.cg=t.q
t=A.B.prototype
t.bm=t.a4
t=A.bv.prototype
t.bl=t.aD})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1,p=hunkHelpers._static_0,o=hunkHelpers.installStaticTearOff
t(J,"ma","ld",21)
s(J.y.prototype,"ga5","A",8)
r(A.ag.prototype,"gbY","B",8)
t(A,"mv","lk",21)
s(A.b2.prototype,"ga5","A",8)
r(A.bB.prototype,"gbY","B",8)
s(A.b1.prototype,"ga5","A",8)
q(A,"my","m1",31)
q(A,"kp","lz",108)
r(A.m.prototype,"gaC","ah",9)
p(A,"mB","lL",109)
s(A.ax.prototype,"gaM","p",79)
q(A,"mX","lq",39)
o(A,"kt",2,null,["$1$2","$2"],["kv",function(a,b){return A.kv(a,b,u.o)}],37,0)
o(A,"ks",2,null,["$1$2","$2"],["ku",function(a,b){return A.ku(a,b,u.o)}],37,0)
q(A,"iz","kX",39)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.n,null)
r(A.n,[A.j1,J.dm,A.cE,J.bs,A.i,A.cf,A.H,A.am,A.V,A.i3,A.M,A.cu,A.ae,A.cl,A.U,A.bf,A.bB,A.cg,A.bK,A.bd,A.ia,A.fS,A.fO,A.aI,A.a5,A.ap,A.ii,A.iu,A.aK,A.dP,A.is,A.aL,A.cN,A.dS,A.a6,A.B,A.cR,A.d1,A.cP,A.dT,A.db,A.dd,A.im,A.dN,A.cF,A.ig,A.b7,A.E,A.bD,A.c5,A.b,A.ai,A.m,A.L,A.a8,A.em,A.fM,A.bA,A.a9,A.az,A.fl,A.eF,A.cI,A.hp,A.f5,A.bE,A.iY,A.dZ,A.e_,A.an,A.Z,A.bv,A.ir,A.bN,A.ip,A.bM,A.cJ,A.di,A.eK,A.f4,A.hT,A.as,A.S,A.fm])
r(J.dm,[J.dq,J.cm,J.co,J.bY,J.bZ,J.bw,J.bx])
r(J.co,[J.bk,J.y,A.bC,A.cy])
r(J.bk,[J.dB,J.bo,J.b9])
s(J.dn,A.cE)
s(J.f_,J.y)
r(J.bw,[J.bX,J.cn])
r(A.i,[A.c6,A.w,A.ar,A.F,A.bJ,A.aD])
s(A.bt,A.c6)
s(A.cK,A.bt)
r(A.H,[A.bu,A.ba,A.cM,A.dQ])
r(A.am,[A.da,A.ec,A.dk,A.d9,A.dK,A.iE,A.iG,A.ih,A.fQ,A.ik,A.en,A.eo,A.ep,A.ex,A.ey,A.es,A.et,A.eu,A.ev,A.ew,A.ez,A.ef,A.el,A.eg,A.ej,A.ek,A.ei,A.eE,A.hq,A.eJ,A.eS,A.eT,A.eU,A.eV,A.eW,A.eX,A.fa,A.fb,A.fc,A.ff,A.fd,A.fe,A.fh,A.fi,A.fj,A.fk,A.hu,A.hw,A.ht,A.hC,A.hD,A.hF,A.hK,A.hH,A.hI,A.hR,A.hS,A.hQ,A.hG,A.i2,A.hU,A.hZ,A.hV,A.hW,A.hY,A.i5,A.i6,A.i7,A.i9,A.iQ,A.iR,A.iS,A.iT,A.e1,A.e6,A.eb,A.e2,A.e4,A.e7,A.e8,A.e5,A.e0,A.e9,A.hl,A.hm,A.hk,A.fZ,A.hg,A.hh,A.hi,A.fU,A.hn,A.h7,A.h5,A.h3,A.h6,A.he,A.h9,A.fW,A.iL,A.iM,A.iN,A.iP,A.eL,A.eM,A.eO,A.eP,A.hr,A.hs,A.iJ,A.iK,A.iU,A.fL,A.fo,A.fp,A.fq,A.fB,A.fD,A.fE,A.fF,A.fG,A.fH,A.fI,A.fJ,A.fr,A.fs,A.ft,A.fu,A.fv,A.fn,A.fK,A.fw,A.fx,A.fy,A.fz,A.fA,A.fC,A.i1])
r(A.da,[A.ed,A.f0,A.iF,A.fP,A.fR,A.io,A.eq,A.er,A.fN,A.ee,A.eA,A.eC,A.eD,A.eB,A.eH,A.eI,A.eR,A.f7,A.f9,A.fg,A.f8,A.hv,A.hx,A.hz,A.hA,A.hB,A.hJ,A.hL,A.hM,A.hN,A.hO,A.i_,A.hX,A.i8,A.ea,A.e3,A.h_,A.fY,A.h2,A.fX,A.hf,A.fV,A.fT,A.ho,A.hb,A.hc,A.hd,A.h8,A.id,A.ie,A.ic,A.iO,A.eN,A.eQ])
r(A.V,[A.by,A.cG,A.dr,A.dM,A.dF,A.dO,A.cp,A.d7,A.aO,A.cH,A.dL,A.bG,A.dc])
r(A.w,[A.t,A.ck,A.G,A.C,A.W,A.bI,A.cQ])
r(A.t,[A.Y,A.O,A.T,A.ct,A.dR,A.cL])
s(A.b6,A.ar)
r(A.bf,[A.c7,A.c8])
s(A.P,A.c7)
s(A.cW,A.c8)
s(A.ca,A.bB)
s(A.bH,A.ca)
s(A.ch,A.bH)
s(A.ag,A.cg)
r(A.bd,[A.ci,A.cX,A.d2])
s(A.cj,A.ci)
s(A.aV,A.dk)
s(A.cA,A.cG)
r(A.dK,[A.dH,A.bU])
r(A.cy,[A.du,A.ac])
r(A.ac,[A.cS,A.cU])
s(A.cT,A.cS)
s(A.bm,A.cT)
s(A.cV,A.cU)
s(A.cx,A.cV)
r(A.bm,[A.dv,A.cv])
r(A.cx,[A.dw,A.cw,A.dx,A.dy,A.dz,A.cz,A.dA])
s(A.c9,A.dO)
s(A.b2,A.cX)
s(A.b1,A.d2)
s(A.ds,A.cp)
s(A.f1,A.db)
r(A.dd,[A.f3,A.f2])
s(A.il,A.im)
r(A.aO,[A.cC,A.dj])
r(A.dN,[A.aT,A.bl,A.bV,A.bz,A.c3,A.bc])
r(A.a9,[A.aP,A.aQ,A.aR,A.aS,A.aU,A.aH,A.aX,A.aY,A.aZ,A.b_,A.b0])
r(A.d9,[A.eh,A.eG,A.f6,A.hy,A.hP,A.hj,A.h1,A.h4,A.ha])
r(A.bv,[A.dI,A.c0,A.dC])
s(A.ax,A.B)
t(A.cS,A.B)
t(A.cT,A.U)
t(A.cU,A.B)
t(A.cV,A.U)
t(A.ca,A.d1)
t(A.d2,A.dT)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",h:"double",ak:"num",f:"String",p:"bool",bD:"Null",k:"List",n:"Object",o:"Map",X:"JSObject"},mangledNames:{},types:["p(f)","p(b)","f(L)","m(m)","h(b)","p(a8)","p(L)","c(f,f)","p(n?)","p(m)","c(h,h)","h(b,b)","h(h,ai)","h(f)","k<f>()","c(L)","p(h)","b(b)","h(m)","p(b,b)","c(c,L)","c(@,@)","h(h,b)","E<f,b>(f,b)","E<@,@>(f,k<L>)","h(h,f)","c(c,c)","f(a8)","~(n?,n?)","m(m,m)","p(az)","@(@)","p(k<L>)","f(f)","@(f)","p(k<b>)","~(h)","0^(0^,0^)<ak>","h(+(b,b))","k<h>(b)","c(o<f,c>)","m(o<f,b>)","m(f)","@(@,f)","h(h,m)","c(b,b)","0&()","c(a8)","h(i<f>)","E<f,h>(f,h)","c(L,L)","k<b>(k<b>)","b(h,h)","c(a8,a8)","bA(f?)","o<f,an>()","k<b>(Z)","c(i<Z>)","c(c,Z)","~(k<b>,k<b>)","p(b,b,h)","~(@,@)","p(k<b>,m)","b(b,b)","k<m>(h)","k<b>?(ax,bM,p)","k<m>()","cJ()","h()","h(h,h,c)","h(c,p)","L(L)","aG(k<c>,c)","p(+(c,c))","o<f,b>(aG)","k<f>(f)","b(f,b)","~(p,h,h,h)","c(+(h,h),+(h,h))","~(n?)","~()","bD(X)","p(S<a9>)","o<f,n?>(aY)","aY(o<f,n?>)","o<f,n?>(b0)","b0(o<f,n?>)","o<f,n?>(aH)","aH(o<f,n?>)","o<f,n?>(aP)","aP(o<f,n?>)","o<f,n?>(aX)","aX(o<f,n?>)","o<f,n?>(aR)","aR(o<f,n?>)","o<f,n?>(aS)","aS(o<f,n?>)","o<f,n?>(aU)","aU(o<f,n?>)","k<n>(k<az>)","k<az>(n?)","o<f,n?>(aQ)","aQ(o<f,n?>)","o<f,n?>(b_)","b_(o<f,n?>)","o<f,n?>(aZ)","aZ(o<f,n?>)","c(c,f)","c(c)","bN()","p(h,h,h,h)","h(aG,c)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.P&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cW&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.lT(v.typeUniverse,JSON.parse('{"b9":"bk","dB":"bk","bo":"bk","n5":"bC","dq":{"p":[],"N":[]},"cm":{"N":[]},"co":{"X":[]},"bk":{"X":[]},"y":{"k":["1"],"w":["1"],"X":[],"i":["1"],"ab":["1"]},"dn":{"cE":[]},"f_":{"y":["1"],"k":["1"],"w":["1"],"X":[],"i":["1"],"ab":["1"]},"bs":{"R":["1"]},"bw":{"h":[],"ak":[],"b5":["ak"]},"bX":{"h":[],"c":[],"ak":[],"b5":["ak"],"N":[]},"cn":{"h":[],"ak":[],"b5":["ak"],"N":[]},"bx":{"f":[],"b5":["f"],"ab":["@"],"N":[]},"c6":{"i":["2"]},"cf":{"R":["2"]},"bt":{"c6":["1","2"],"i":["2"],"i.E":"2"},"cK":{"bt":["1","2"],"c6":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"bu":{"H":["3","4"],"o":["3","4"],"H.K":"3","H.V":"4"},"by":{"V":[]},"w":{"i":["1"]},"t":{"w":["1"],"i":["1"]},"Y":{"t":["1"],"w":["1"],"i":["1"],"t.E":"1","i.E":"1"},"M":{"R":["1"]},"ar":{"i":["2"],"i.E":"2"},"b6":{"ar":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"cu":{"R":["2"]},"O":{"t":["2"],"w":["2"],"i":["2"],"t.E":"2","i.E":"2"},"F":{"i":["1"],"i.E":"1"},"ae":{"R":["1"]},"ck":{"w":["1"],"i":["1"],"i.E":"1"},"cl":{"R":["1"]},"T":{"t":["1"],"w":["1"],"i":["1"],"t.E":"1","i.E":"1"},"P":{"c7":[],"bf":[]},"cW":{"c8":[],"bf":[]},"ch":{"bH":["1","2"],"ca":["1","2"],"bB":["1","2"],"d1":["1","2"],"o":["1","2"]},"cg":{"o":["1","2"]},"ag":{"cg":["1","2"],"o":["1","2"]},"bJ":{"i":["1"],"i.E":"1"},"bK":{"R":["1"]},"ci":{"bd":["1"],"bF":["1"],"w":["1"],"i":["1"]},"cj":{"ci":["1"],"bd":["1"],"bF":["1"],"w":["1"],"i":["1"]},"dk":{"am":[],"b8":[]},"aV":{"am":[],"b8":[]},"cA":{"V":[]},"dr":{"V":[]},"dM":{"V":[]},"am":{"b8":[]},"d9":{"am":[],"b8":[]},"da":{"am":[],"b8":[]},"dK":{"am":[],"b8":[]},"dH":{"am":[],"b8":[]},"bU":{"am":[],"b8":[]},"dF":{"V":[]},"ba":{"H":["1","2"],"jL":["1","2"],"o":["1","2"],"H.K":"1","H.V":"2"},"G":{"w":["1"],"i":["1"],"i.E":"1"},"aI":{"R":["1"]},"C":{"w":["1"],"i":["1"],"i.E":"1"},"a5":{"R":["1"]},"W":{"w":["E<1,2>"],"i":["E<1,2>"],"i.E":"E<1,2>"},"ap":{"R":["E<1,2>"]},"c7":{"bf":[]},"c8":{"bf":[]},"bC":{"X":[],"N":[]},"cy":{"X":[]},"du":{"X":[],"N":[]},"ac":{"aw":["1"],"X":[],"ab":["1"]},"bm":{"B":["h"],"ac":["h"],"k":["h"],"aw":["h"],"w":["h"],"X":[],"ab":["h"],"i":["h"],"U":["h"]},"cx":{"B":["c"],"ac":["c"],"k":["c"],"aw":["c"],"w":["c"],"X":[],"ab":["c"],"i":["c"],"U":["c"]},"dv":{"bm":[],"B":["h"],"ac":["h"],"k":["h"],"aw":["h"],"w":["h"],"X":[],"ab":["h"],"i":["h"],"U":["h"],"N":[],"B.E":"h","U.E":"h"},"cv":{"bm":[],"aG":[],"B":["h"],"ac":["h"],"k":["h"],"aw":["h"],"w":["h"],"X":[],"ab":["h"],"i":["h"],"U":["h"],"N":[],"B.E":"h","U.E":"h"},"dw":{"B":["c"],"ac":["c"],"k":["c"],"aw":["c"],"w":["c"],"X":[],"ab":["c"],"i":["c"],"U":["c"],"N":[],"B.E":"c","U.E":"c"},"cw":{"dl":[],"B":["c"],"ac":["c"],"k":["c"],"aw":["c"],"w":["c"],"X":[],"ab":["c"],"i":["c"],"U":["c"],"N":[],"B.E":"c","U.E":"c"},"dx":{"B":["c"],"ac":["c"],"k":["c"],"aw":["c"],"w":["c"],"X":[],"ab":["c"],"i":["c"],"U":["c"],"N":[],"B.E":"c","U.E":"c"},"dy":{"B":["c"],"ac":["c"],"k":["c"],"aw":["c"],"w":["c"],"X":[],"ab":["c"],"i":["c"],"U":["c"],"N":[],"B.E":"c","U.E":"c"},"dz":{"B":["c"],"ac":["c"],"k":["c"],"aw":["c"],"w":["c"],"X":[],"ab":["c"],"i":["c"],"U":["c"],"N":[],"B.E":"c","U.E":"c"},"cz":{"B":["c"],"ac":["c"],"k":["c"],"aw":["c"],"w":["c"],"X":[],"ab":["c"],"i":["c"],"U":["c"],"N":[],"B.E":"c","U.E":"c"},"dA":{"ja":[],"B":["c"],"ac":["c"],"k":["c"],"aw":["c"],"w":["c"],"X":[],"ab":["c"],"i":["c"],"U":["c"],"N":[],"B.E":"c","U.E":"c"},"dO":{"V":[]},"c9":{"V":[]},"aL":{"R":["1"]},"aD":{"i":["1"],"i.E":"1"},"cM":{"H":["1","2"],"l5":["1","2"],"o":["1","2"],"H.K":"1","H.V":"2"},"bI":{"w":["1"],"i":["1"],"i.E":"1"},"cN":{"R":["1"]},"b2":{"bd":["1"],"jN":["1"],"bF":["1"],"w":["1"],"i":["1"]},"a6":{"R":["1"]},"B":{"k":["1"],"w":["1"],"i":["1"]},"H":{"o":["1","2"]},"cQ":{"w":["2"],"i":["2"],"i.E":"2"},"cR":{"R":["2"]},"bB":{"o":["1","2"]},"bH":{"ca":["1","2"],"bB":["1","2"],"d1":["1","2"],"o":["1","2"]},"ct":{"t":["1"],"w":["1"],"i":["1"],"t.E":"1","i.E":"1"},"cP":{"R":["1"]},"bd":{"bF":["1"],"w":["1"],"i":["1"]},"cX":{"bd":["1"],"bF":["1"],"w":["1"],"i":["1"]},"b1":{"bd":["1"],"dT":["1"],"bF":["1"],"w":["1"],"i":["1"]},"dQ":{"H":["f","@"],"o":["f","@"],"H.K":"f","H.V":"@"},"dR":{"t":["f"],"w":["f"],"i":["f"],"t.E":"f","i.E":"f"},"cp":{"V":[]},"ds":{"V":[]},"h":{"ak":[],"b5":["ak"]},"c":{"ak":[],"b5":["ak"]},"k":{"w":["1"],"i":["1"]},"ak":{"b5":["ak"]},"bF":{"w":["1"],"i":["1"]},"f":{"b5":["f"]},"dN":{"bW":[]},"d7":{"V":[]},"cG":{"V":[]},"aO":{"V":[]},"cC":{"V":[]},"dj":{"V":[]},"cH":{"V":[]},"dL":{"V":[]},"bG":{"V":[]},"dc":{"V":[]},"cF":{"V":[]},"cL":{"t":["1"],"w":["1"],"i":["1"],"t.E":"1","i.E":"1"},"c5":{"lv":[]},"aT":{"bW":[]},"bl":{"bW":[]},"aP":{"a9":[]},"bV":{"bW":[]},"aQ":{"a9":[]},"aR":{"a9":[]},"aS":{"a9":[]},"aU":{"a9":[]},"bz":{"bW":[]},"aH":{"a9":[]},"aX":{"a9":[]},"aY":{"a9":[]},"aZ":{"a9":[]},"c3":{"bW":[]},"b_":{"a9":[]},"b0":{"a9":[]},"bc":{"bW":[]},"dI":{"bv":[]},"c0":{"bv":[]},"ax":{"B":["k<b>"],"k":["k<b>"],"w":["k<b>"],"i":["k<b>"],"B.E":"k<b>"},"dC":{"bv":[]},"l8":{"k":["c"],"w":["c"],"i":["c"]},"ja":{"k":["c"],"w":["c"],"i":["c"]},"ly":{"k":["c"],"w":["c"],"i":["c"]},"l7":{"k":["c"],"w":["c"],"i":["c"]},"lw":{"k":["c"],"w":["c"],"i":["c"]},"dl":{"k":["c"],"w":["c"],"i":["c"]},"lx":{"k":["c"],"w":["c"],"i":["c"]},"l4":{"k":["h"],"w":["h"],"i":["h"]},"aG":{"k":["h"],"w":["h"],"i":["h"]}}'))
A.lS(v.typeUniverse,JSON.parse('{"ac":1,"cX":1,"d2":1,"db":2,"dd":2}'))
var u=(function rtii(){var t=A.aj
return{x:t("az"),bA:t("aP"),F:t("b5<@>"),fS:t("aQ"),p:t("L"),R:t("a8"),bj:t("a9"),M:t("Z"),j:t("an"),J:t("w<@>"),bU:t("V"),gN:t("aG"),cz:t("aR"),c:t("b8"),gV:t("aS"),ds:t("aT"),cC:t("di"),aH:t("aU"),bL:t("aV<h>"),ad:t("aV<c>"),cS:t("i<Z>"),m:t("i<k<b>>"),cs:t("i<f>"),bM:t("i<h>"),U:t("i<@>"),hb:t("i<c>"),fW:t("y<az>"),b:t("y<L>"),l:t("y<a8>"),O:t("y<dl>"),t:t("y<k<b>>"),fn:t("y<k<m>>"),gE:t("y<k<f>>"),gy:t("y<k<h>>"),d2:t("y<E<f,b>>"),e3:t("y<n>"),g:t("y<b>"),eZ:t("y<+(f,f)>"),aK:t("y<+(f,c)>"),fD:t("y<+(h,h)>"),ce:t("y<+(c,c)>"),cb:t("y<+(f,f,h)>"),T:t("y<m>"),B:t("y<as>"),dN:t("y<ai>"),s:t("y<f>"),gf:t("y<cI>"),n:t("y<h>"),gn:t("y<@>"),Z:t("y<c>"),aP:t("ab<@>"),u:t("cm"),D:t("X"),cj:t("b9"),aU:t("aw<@>"),dU:t("aH"),ea:t("S<aP>"),fb:t("S<aQ>"),h1:t("S<a9>"),bd:t("S<aR>"),cy:t("S<aS>"),ar:t("S<aU>"),g9:t("S<aH>"),h8:t("S<aX>"),gF:t("S<aY>"),fT:t("S<aZ>"),bq:t("S<b_>"),gD:t("S<b0>"),e2:t("bA"),ej:t("bl"),ha:t("ct<f>"),et:t("k<az>"),_:t("k<L>"),a1:t("k<a8>"),dg:t("k<dl>"),v:t("k<k<b>>"),I:t("k<k<h>>"),fN:t("k<E<f,b>>"),i:t("k<b>"),q:t("k<m>"),cm:t("k<m>()"),dx:t("k<ai>"),h:t("k<f>"),r:t("k<h>"),a:t("k<@>"),L:t("k<c>"),au:t("E<f,b>"),fm:t("E<f,h>"),bz:t("E<@,@>"),W:t("o<f,Z>"),w:t("o<f,an>"),h6:t("o<f,n>"),fK:t("o<f,b>"),fv:t("o<f,m>"),a0:t("o<f,h>"),d:t("o<f,c>"),f:t("o<@,@>"),G:t("o<f,n?>"),d4:t("bm"),P:t("bD"),K:t("n"),H:t("b"),fu:t("c0"),f0:t("bc"),c5:t("aX"),gT:t("n6"),bQ:t("+()"),E:t("+(b,b)"),b7:t("+(m,aT)"),d6:t("+(m,m)"),fz:t("+(f,f)"),a6:t("+(h,h)"),dL:t("+(c,c)"),z:t("m"),aA:t("aY"),bf:t("aZ"),gx:t("T<b>"),bJ:t("T<f>"),bk:t("b_"),e:t("bE"),C:t("bF<f>"),Y:t("ai"),N:t("f"),g2:t("b0"),dm:t("N"),ak:t("bo"),k:t("b1<f>"),fZ:t("bN"),cA:t("aD<k<b>>"),d9:t("aD<+(aG,c)>"),bn:t("aD<+(c,c)>"),y:t("p"),bB:t("p(f)"),V:t("h"),A:t("@"),S:t("c"),gs:t("aG?"),eH:t("jF<bD>?"),an:t("X?"),fO:t("k<k<b>>?"),f_:t("k<b>?"),bE:t("k<@>?"),fF:t("o<@,@>?"),X:t("n?"),dk:t("f?"),Q:t("dS?"),ca:t("bN?"),fQ:t("p?"),cD:t("h?"),gt:t("c?"),cg:t("ak?"),o:t("ak"),fH:t("~(f,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.ab=J.dm.prototype
B.a=J.y.prototype
B.b=J.bX.prototype
B.d=J.bw.prototype
B.k=J.bx.prototype
B.ac=J.b9.prototype
B.ad=J.co.prototype
B.f=A.cv.prototype
B.y=A.cw.prototype
B.R=J.dB.prototype
B.B=J.bo.prototype
B.C=new A.aV(A.ks(),u.bL)
B.W=new A.aV(A.ks(),u.ad)
B.o=new A.aV(A.kt(),u.bL)
B.D=new A.aV(A.kt(),u.ad)
B.X=new A.aP()
B.Y=new A.cl(A.aj("cl<0&>"))
B.E=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.Z=function() {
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
B.a3=function(getTagFallback) {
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
B.a_=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.a2=function(hooks) {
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
B.a1=function(hooks) {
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
B.a0=function(hooks) {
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

B.u=new A.f1()
B.i=new A.i3()
B.q=new A.bV(0,"horizontal")
B.a5=new A.b7("Non-finite branch point")
B.a6=new A.b7("Invalid branch rectangle")
B.a7=new A.b7("Unsupported routing protocol")
B.a8=new A.b7("Unsupported branch protocol")
B.a9=new A.b7("Invalid route rectangle")
B.aa=new A.b7("Non-finite route point")
B.c=new A.aT(0,"topToBottom")
B.G=new A.aT(1,"leftToRight")
B.e=new A.aT(2,"bottomToTop")
B.H=new A.aT(3,"rightToLeft")
B.ae=new A.f2(null)
B.af=new A.f3(null)
B.I=new A.bz(0,"sources")
B.J=new A.bz(1,"sinks")
B.K=new A.bz(2,"compact")
B.n={}
B.P=new A.ag(B.n,[],A.aj("ag<f,c>"))
B.ag=new A.aH(4,1e4,2e4,B.K,B.P)
B.aj=new A.bl(0.5,1,"center")
B.ah=new A.bl(0,0,"start")
B.ai=new A.bl(1,2,"end")
B.ak=t([B.ah,B.aj,B.ai],A.aj("y<bl>"))
B.a4=new A.bV(1,"vertical")
B.v=t([B.q,B.a4],A.aj("y<bV>"))
B.al=t([0.5,1,1.5,2,3,4],u.n)
B.S=new A.bc(0,"left")
B.t=new A.bc(1,"right")
B.T=new A.bc(2,"top")
B.A=new A.bc(3,"bottom")
B.L=t([B.S,B.t,B.T,B.A],A.aj("y<bc>"))
B.M=t([B.I,B.J,B.K],A.aj("y<bz>"))
B.aJ=t([],u.b)
B.x=t([],u.l)
B.an=t([],u.O)
B.p=t([],u.t)
B.h=t([],u.g)
B.w=t([],u.T)
B.am=t([],u.dN)
B.m=t([],u.s)
B.ao=t(["Spouse groups introduce feedback ancestry between groups."],u.s)
B.N=t([!0,!1],A.aj("y<p>"))
B.r=t([B.c,B.G,B.e,B.H],A.aj("y<aT>"))
B.aw=new A.c3(0,"report")
B.V=new A.c3(1,"reject")
B.O=t([B.aw,B.V],A.aj("y<c3>"))
B.ap=t([1,1.15,1.35,1/0],u.n)
B.aK=new A.ag(B.n,[],A.aj("ag<f,k<ai>>"))
B.aq=new A.ag(B.n,[],A.aj("ag<f,b>"))
B.l=new A.ag(B.n,[],A.aj("ag<f,m>"))
B.aL=new A.ag(B.n,[],A.aj("ag<f,bE>"))
B.z=new A.b(0,0)
B.ar=new A.b(0,1)
B.as=new A.b(0,-1)
B.at=new A.b(1,0)
B.au=new A.b(-1,0)
B.Q=new A.c0(16,12e3,24,80,8,12,120,12,32,null,B.t,!0,!0,2,32,400,4096)
B.U=new A.m(0,0,0,0)
B.av=new A.bE(0,0,0,0)
B.j=new A.cj(B.n,0,A.aj("cj<f>"))
B.ax=A.aN("n0")
B.ay=A.aN("n1")
B.az=A.aN("l4")
B.aA=A.aN("aG")
B.aB=A.aN("l7")
B.aC=A.aN("dl")
B.aD=A.aN("l8")
B.aE=A.aN("n")
B.aF=A.aN("lw")
B.aG=A.aN("lx")
B.aH=A.aN("ly")
B.aI=A.aN("ja")})();(function staticFields(){$.ij=null
$.ay=A.d([],u.e3)
$.jQ=null
$.jB=null
$.jA=null
$.kq=null
$.kn=null
$.ky=null
$.iB=null
$.iH=null
$.jq=null
$.iq=A.d([],A.aj("y<k<n>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"n3","kB",()=>A.iC("_$dart_dartClosure"))
t($,"n2","jv",()=>A.iC("_$dart_dartClosure_dartJSInterop"))
t($,"ni","kN",()=>A.d([new J.dn()],A.aj("y<cE>")))
t($,"n7","kD",()=>A.be(A.ib({
toString:function(){return"$receiver$"}})))
t($,"n8","kE",()=>A.be(A.ib({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"n9","kF",()=>A.be(A.ib(null)))
t($,"na","kG",()=>A.be(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"nd","kJ",()=>A.be(A.ib(void 0)))
t($,"ne","kK",()=>A.be(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"nc","kI",()=>A.be(A.jW(null)))
t($,"nb","kH",()=>A.be(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"ng","kM",()=>A.be(A.jW(void 0)))
t($,"nf","kL",()=>A.be(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"nh","iV",()=>A.kw(B.aE))
t($,"n4","kC",()=>A.li())})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bC,SharedArrayBuffer:A.bC,ArrayBufferView:A.cy,DataView:A.du,Float32Array:A.dv,Float64Array:A.cv,Int16Array:A.dw,Int32Array:A.cw,Int8Array:A.dx,Uint16Array:A.dy,Uint32Array:A.dz,Uint8ClampedArray:A.cz,CanvasPixelArray:A.cz,Uint8Array:A.dA})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ac.$nativeSuperclassTag="ArrayBufferView"
A.cS.$nativeSuperclassTag="ArrayBufferView"
A.cT.$nativeSuperclassTag="ArrayBufferView"
A.bm.$nativeSuperclassTag="ArrayBufferView"
A.cU.$nativeSuperclassTag="ArrayBufferView"
A.cV.$nativeSuperclassTag="ArrayBufferView"
A.cx.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$2=function(a,b){return this(a,b)}
Function.prototype.$2$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.mS
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=diagram_worker.js.map

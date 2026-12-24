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
if(a[b]!==t){A.mr(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.h(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.j5(b)
return new t(c,this)}:function(){if(t===null)t=A.j5(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.j5(a).prototype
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
j9(a,b,c,d){return{i:a,p:b,e:c,x:d}},
im(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.j7==null){A.mf()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.e(A.jB("Return interceptor for "+A.H(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.i_
if(p==null)p=$.i_=A.il(o)
q=r[p]}if(q!=null)return q
q=A.mj(a)
if(q!=null)return q
if(typeof a=="function")return B.a8
t=Object.getPrototypeOf(a)
if(t==null)return B.P
if(t===Object.prototype)return B.P
if(typeof r=="function"){p=$.i_
if(p==null)p=$.i_=A.il(o)
Object.defineProperty(r,p,{value:B.B,enumerable:false,writable:true,configurable:true})
return B.B}return B.B},
jo(a,b){if(a<0||a>4294967295)throw A.e(A.bh(a,0,4294967295,"length",null))
return J.kL(new Array(a),b)},
jp(a,b){if(a<0)throw A.e(A.x("Length must be a non-negative integer: "+a))
return A.h(new Array(a),b.i("y<0>"))},
jn(a,b){if(a<0)throw A.e(A.x("Length must be a non-negative integer: "+a))
return A.h(new Array(a),b.i("y<0>"))},
kL(a,b){var t=A.h(a,b.i("y<0>"))
t.$flags=1
return t},
kM(a,b){var t=u.c
return J.iG(t.a(a),t.a(b))},
bG(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cb.prototype
return J.d4.prototype}if(typeof a=="string")return J.bq.prototype
if(a==null)return J.cc.prototype
if(typeof a=="boolean")return J.d3.prototype
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b3.prototype
if(typeof a=="symbol")return J.bO.prototype
if(typeof a=="bigint")return J.bN.prototype
return a}if(a instanceof A.n)return a
return J.im(a)},
J(a){if(typeof a=="string")return J.bq.prototype
if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b3.prototype
if(typeof a=="symbol")return J.bO.prototype
if(typeof a=="bigint")return J.bN.prototype
return a}if(a instanceof A.n)return a
return J.im(a)},
a0(a){if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b3.prototype
if(typeof a=="symbol")return J.bO.prototype
if(typeof a=="bigint")return J.bN.prototype
return a}if(a instanceof A.n)return a
return J.im(a)},
ma(a){if(typeof a=="number")return J.bM.prototype
if(typeof a=="string")return J.bq.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bV.prototype
return a},
mb(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.b3.prototype
if(typeof a=="symbol")return J.bO.prototype
if(typeof a=="bigint")return J.bN.prototype
return a}if(a instanceof A.n)return a
return J.im(a)},
a4(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bG(a).N(a,b)},
c3(a,b){return J.a0(a).p(a,b)},
kp(a,b,c){return J.mb(a).bv(a,b,c)},
iG(a,b){return J.ma(a).E(a,b)},
jd(a,b){return J.a0(a).H(a,b)},
dH(a,b,c,d){return J.a0(a).O(a,b,c,d)},
kq(a,b){return J.a0(a).M(a,b)},
kr(a){return J.a0(a).gD(a)},
as(a){return J.bG(a).gJ(a)},
cO(a){return J.J(a).gv(a)},
ks(a){return J.a0(a).gal(a)},
z(a){return J.a0(a).gn(a)},
at(a){return J.J(a).gm(a)},
kt(a){return J.bG(a).gK(a)},
aH(a,b,c){return J.a0(a).a3(a,b,c)},
bc(a){return J.bG(a).q(a)},
d1:function d1(){},
d3:function d3(){},
cc:function cc(){},
cd:function cd(){},
bd:function bd(){},
dg:function dg(){},
bV:function bV(){},
b3:function b3(){},
bN:function bN(){},
bO:function bO(){},
y:function y(a){this.$ti=a},
d2:function d2(){},
eK:function eK(a){this.$ti=a},
bm:function bm(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bM:function bM(){},
cb:function cb(){},
d4:function d4(){},
bq:function bq(){}},A={iL:function iL(){},
ji(a,b,c){if(u.O.b(a))return new A.cw(a,b.i("@<0>").C(c).i("cw<1,2>"))
return new A.bn(a,b.i("@<0>").C(c).i("bn<1,2>"))},
kO(a){return new A.bP("Field '"+a+"' has not been initialized.")},
kN(a){return new A.bP("Field '"+a+"' has already been initialized.")},
bi(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
iU(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
j3(a,b,c){return a},
j8(a){var t,s
for(t=$.ar.length,s=0;s<t;++s)if(a===$.ar[s])return!0
return!1},
iT(a,b,c,d){A.bR(b,"start")
if(c!=null){A.bR(c,"end")
if(b>c)A.aF(A.bh(b,0,c,"start",null))}return new A.a2(a,b,c,d.i("a2<0>"))},
b5(a,b,c,d){if(u.O.b(a))return new A.b_(a,b,c.i("@<0>").C(d).i("b_<1,2>"))
return new A.al(a,b,c.i("@<0>").C(d).i("al<1,2>"))},
av(){return new A.bA("No element")},
kJ(){return new A.bA("Too many elements")},
jl(){return new A.bA("Too few elements")},
dn(a,b,c,d,e){if(c-b<=32)A.l1(a,b,c,d,e)
else A.l0(a,b,c,d,e)},
l1(a,b,c,d,e){var t,s,r,q,p,o
for(t=b+1,s=J.J(a);t<=c;++t){r=s.h(a,t)
q=t
for(;;){if(q>b){p=d.$2(s.h(a,q-1),r)
if(typeof p!=="number")return p.a0()
p=p>0}else p=!1
if(!p)break
o=q-1
s.j(a,q,s.h(a,o))
q=o}s.j(a,q,r)}},
l0(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k=B.b.S(a4-a3+1,6),j=a3+k,i=a4-k,h=B.b.S(a3+a4,2),g=h-k,f=h+k,e=J.J(a2),d=e.h(a2,j),c=e.h(a2,g),b=e.h(a2,h),a=e.h(a2,f),a0=e.h(a2,i),a1=a5.$2(d,c)
if(typeof a1!=="number")return a1.a0()
if(a1>0){t=c
c=d
d=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.a0()
if(a1>0){t=a0
a0=a
a=t}a1=a5.$2(d,b)
if(typeof a1!=="number")return a1.a0()
if(a1>0){t=b
b=d
d=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.a0()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(d,a)
if(typeof a1!=="number")return a1.a0()
if(a1>0){t=a
a=d
d=t}a1=a5.$2(b,a)
if(typeof a1!=="number")return a1.a0()
if(a1>0){t=a
a=b
b=t}a1=a5.$2(c,a0)
if(typeof a1!=="number")return a1.a0()
if(a1>0){t=a0
a0=c
c=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.a0()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.a0()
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
A.dn(a2,a3,s-2,a5,a6)
A.dn(a2,r+2,a4,a5,a6)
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
break}}A.dn(a2,s,r,a5,a6)}else A.dn(a2,s,r,a5,a6)},
bW:function bW(){},
c5:function c5(a,b){this.a=a
this.$ti=b},
bn:function bn(a,b){this.a=a
this.$ti=b},
cw:function cw(a,b){this.a=a
this.$ti=b},
bo:function bo(a,b){this.a=a
this.$ti=b},
dY:function dY(a,b){this.a=a
this.b=b},
dX:function dX(a){this.a=a},
bP:function bP(a){this.a=a},
hM:function hM(){},
w:function w(){},
v:function v(){},
a2:function a2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
Q:function Q(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
al:function al(a,b,c){this.a=a
this.b=b
this.$ti=c},
b_:function b_(a,b,c){this.a=a
this.b=b
this.$ti=c},
cj:function cj(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
M:function M(a,b,c){this.a=a
this.b=b
this.$ti=c},
G:function G(a,b,c){this.a=a
this.b=b
this.$ti=c},
aa:function aa(a,b,c){this.a=a
this.b=b
this.$ti=c},
S:function S(){},
X:function X(a,b){this.a=a
this.$ti=b},
ab(a,b,c){var t,s,r,q,p,o,n,m=A.aj(a.gF(),!0,b),l=m.length,k=0
for(;;){if(!(k<l)){t=!0
break}s=m[k]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++k}if(t){r={}
for(q=0,k=0;k<m.length;m.length===l||(0,A.u)(m),++k,q=p){s=m[k]
c.a(a.h(0,s))
p=q+1
r[s]=q}o=A.aj(a.gI(),!0,c)
n=new A.ac(r,o,b.i("@<0>").C(c).i("ac<1,2>"))
n.$keys=m
return n}return new A.c7(A.iO(a,b,c),b.i("@<0>").C(c).i("c7<1,2>"))},
kD(){throw A.e(A.ax("Cannot modify unmodifiable Map"))},
kE(){throw A.e(A.ax("Cannot modify constant Set"))},
kb(a){var t=A.ka(a)
if(t!=null)return t
return"minified:"+a},
mN(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
H(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.bc(a)
return t},
di(a){var t,s=$.jw
if(s==null)s=$.jw=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
dj(a){var t,s,r,q
if(a instanceof A.n)return A.am(A.ae(a),null)
t=J.bG(a)
if(t===B.a7||t===B.a9||u.ak.b(a)){s=B.D(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.am(A.ae(a),null)},
jx(a){var t,s,r
if(a==null||typeof a=="number"||A.j0(a))return J.bc(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ag)return a.q(0)
if(a instanceof A.b9)return a.bs(!0)
t=$.ko()
for(s=0;s<1;++s){r=t[s].cM(a)
if(r!=null)return r}return"Instance of '"+A.dj(a)+"'"},
a9(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.aT(t,10)|55296)>>>0,t&1023|56320)}throw A.e(A.bh(a,0,1114111,null,null))},
bl(a){throw A.e(A.k0(a))},
c(a,b){if(a==null)J.at(a)
throw A.e(A.dF(a,b))},
dF(a,b){var t,s="index"
if(!A.jW(b))return new A.aY(!0,b,s,null)
t=A.A(J.at(a))
if(b<0||b>=t)return A.eI(b,t,a,null,s)
return A.kV(b,s)},
k0(a){return new A.aY(!0,a,null,null)},
ii(a){return a},
e(a){return A.a1(a,new Error())},
a1(a,b){var t
if(a==null)a=new A.ct()
b.dartException=a
t=A.ms
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
ms(){return J.bc(this.dartException)},
aF(a,b){throw A.a1(a,b==null?new Error():b)},
P(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.aF(A.ly(a,b,c),t)},
ly(a,b,c){var t,s,r,q,p,o,n,m,l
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
u(a){throw A.e(A.R(a))},
b8(a){var t,s,r,q,p,o
a=A.mn(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.h([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.hT(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
hU(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
jA(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
iM(a,b){var t=b==null,s=t?null:b.method
return new A.d5(a,s,t?null:b.receiver)},
jb(a){if(a==null)return new A.fN(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bI(a,a.dartException)
return A.m0(a)},
bI(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
m0(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.aT(s,16)&8191)===10)switch(r){case 438:return A.bI(a,A.iM(A.H(t)+" (Error "+r+")",null))
case 445:case 5007:A.H(t)
return A.bI(a,new A.co())}}if(a instanceof TypeError){q=$.ke()
p=$.kf()
o=$.kg()
n=$.kh()
m=$.kk()
l=$.kl()
k=$.kj()
$.ki()
j=$.kn()
i=$.km()
h=q.a4(t)
if(h!=null)return A.bI(a,A.iM(A.p(t),h))
else{h=p.a4(t)
if(h!=null){h.method="call"
return A.bI(a,A.iM(A.p(t),h))}else if(o.a4(t)!=null||n.a4(t)!=null||m.a4(t)!=null||l.a4(t)!=null||k.a4(t)!=null||n.a4(t)!=null||j.a4(t)!=null||i.a4(t)!=null){A.p(t)
return A.bI(a,new A.co())}}return A.bI(a,new A.dt(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.cs()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.bI(a,new A.aY(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.cs()
return a},
k7(a){if(a==null)return J.as(a)
if(typeof a=="object")return A.di(a)
return J.as(a)},
m8(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.j(0,a[t],a[s])}return b},
m9(a,b){var t,s=a.length
for(t=0;t<s;++t)b.p(0,a[t])
return b},
lI(a,b,c,d,e,f){u.Z.a(a)
switch(A.A(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.hZ("Unsupported number of arguments for wrapped closure"))},
m2(a,b){var t=a.$identity
if(!!t)return t
t=A.m3(a,b)
a.$identity=t
return t},
m3(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.lI)},
kC(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.dp().constructor.prototype):Object.create(new A.bJ(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.jj(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.ky(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.jj(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
ky(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.ku)}throw A.e("Error in functionType of tearoff")},
kz(a,b,c,d){var t=A.jh
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
jj(a,b,c,d){if(c)return A.kB(a,b,d)
return A.kz(b.length,d,a,b)},
kA(a,b,c,d){var t=A.jh,s=A.kv
switch(b?-1:a){case 0:throw A.e(new A.dm("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
kB(a,b,c){var t,s
if($.jf==null)$.jf=A.je("interceptor")
if($.jg==null)$.jg=A.je("receiver")
t=b.length
s=A.kA(t,c,a,b)
return s},
j5(a){return A.kC(a)},
ku(a,b){return A.cJ(v.typeUniverse,A.ae(a.a),b)},
jh(a){return a.a},
kv(a){return a.b},
je(a){var t,s,r,q=new A.bJ("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.e(A.x("Field name "+a+" not found."))},
il(a){return v.getIsolateTag(a)},
mM(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
mj(a){var t,s,r,q,p,o=A.p($.k1.$1(a)),n=$.ik[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.ir[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.cM($.k_.$2(a,o))
if(r!=null){n=$.ik[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.ir[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.is(t)
$.ik[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.ir[o]=t
return t}if(q==="-"){p=A.is(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.k8(a,t)
if(q==="*")throw A.e(A.jB(o))
if(v.leafTags[o]===true){p=A.is(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.k8(a,t)},
k8(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.j9(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
is(a){return J.j9(a,!1,null,!!a.$iaq)},
ml(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.is(t)
else return J.j9(t,c,null,null)},
mf(){if(!0===$.j7)return
$.j7=!0
A.mg()},
mg(){var t,s,r,q,p,o,n,m
$.ik=Object.create(null)
$.ir=Object.create(null)
A.me()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.k9.$1(p)
if(o!=null){n=A.ml(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
me(){var t,s,r,q,p,o,n=B.V()
n=A.c1(B.W,A.c1(B.X,A.c1(B.E,A.c1(B.E,A.c1(B.Y,A.c1(B.Z,A.c1(B.a_(B.D),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.k1=new A.io(q)
$.k_=new A.ip(p)
$.k9=new A.iq(o)},
c1(a,b){return a(b)||b},
m5(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
mn(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
Z:function Z(a,b){this.a=a
this.b=b},
cE:function cE(a,b,c){this.a=a
this.b=b
this.c=c},
c7:function c7(a,b){this.a=a
this.$ti=b},
c6:function c6(){},
ac:function ac(a,b,c){this.a=a
this.b=b
this.$ti=c},
bC:function bC(a,b){this.a=a
this.$ti=b},
bD:function bD(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c8:function c8(){},
c9:function c9(a,b,c){this.a=a
this.b=b
this.$ti=c},
d0:function d0(){},
aO:function aO(a,b){this.a=a
this.$ti=b},
cr:function cr(){},
hT:function hT(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
co:function co(){},
d5:function d5(a,b,c){this.a=a
this.b=b
this.c=c},
dt:function dt(a){this.a=a},
fN:function fN(a){this.a=a},
ag:function ag(){},
cR:function cR(){},
cS:function cS(){},
dr:function dr(){},
dp:function dp(){},
bJ:function bJ(a,b){this.a=a
this.b=b},
dm:function dm(a){this.a=a},
b4:function b4(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eL:function eL(a){this.a=a},
fI:function fI(a,b){this.a=a
this.b=b
this.c=null},
K:function K(a,b){this.a=a
this.$ti=b},
aB:function aB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
B:function B(a,b){this.a=a
this.$ti=b},
Y:function Y(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
O:function O(a,b){this.a=a
this.$ti=b},
ai:function ai(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
io:function io(a){this.a=a},
ip:function ip(a){this.a=a},
iq:function iq(a){this.a=a},
b9:function b9(){},
bX:function bX(){},
bY:function bY(){},
lz(a){return a},
kU(a,b,c){return new Float64Array(a,b,c)},
ba(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.dF(b,a))},
bv:function bv(){},
cm:function cm(){},
i9:function i9(a){this.a=a},
d8:function d8(){},
a8:function a8(){},
bg:function bg(){},
cl:function cl(){},
d9:function d9(){},
ck:function ck(){},
da:function da(){},
db:function db(){},
dc:function dc(){},
dd:function dd(){},
de:function de(){},
cn:function cn(){},
df:function df(){},
cA:function cA(){},
cB:function cB(){},
cC:function cC(){},
cD:function cD(){},
iS(a,b){var t=b.c
return t==null?b.c=A.cH(a,"jk",[b.x]):t},
jy(a){var t=a.w
if(t===6||t===7)return A.jy(a.x)
return t===11||t===12},
kZ(a){return a.as},
ap(a){return A.i8(v.typeUniverse,a,!1)},
mi(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.bk(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
bk(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bk(a0,t,a2,a3)
if(s===t)return a1
return A.jM(a0,s,!0)
case 7:t=a1.x
s=A.bk(a0,t,a2,a3)
if(s===t)return a1
return A.jL(a0,s,!0)
case 8:r=a1.y
q=A.c0(a0,r,a2,a3)
if(q===r)return a1
return A.cH(a0,a1.x,q)
case 9:p=a1.x
o=A.bk(a0,p,a2,a3)
n=a1.y
m=A.c0(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.iX(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.c0(a0,k,a2,a3)
if(j===k)return a1
return A.jN(a0,l,j)
case 11:i=a1.x
h=A.bk(a0,i,a2,a3)
g=a1.y
f=A.lY(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.jK(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.c0(a0,e,a2,a3)
p=a1.x
o=A.bk(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.iY(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.e(A.cQ("Attempted to substitute unexpected RTI kind "+a))}},
c0(a,b,c,d){var t,s,r,q,p=b.length,o=A.ia(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bk(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
lZ(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.ia(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bk(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
lY(a,b,c,d){var t,s=b.a,r=A.c0(a,s,c,d),q=b.b,p=A.c0(a,q,c,d),o=b.c,n=A.lZ(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.dw()
t.a=r
t.b=p
t.c=n
return t},
h(a,b){a[v.arrayRti]=b
return a},
ij(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.md(t)
return a.$S()}return null},
mh(a,b){var t
if(A.jy(b))if(a instanceof A.ag){t=A.ij(a)
if(t!=null)return t}return A.ae(a)},
ae(a){if(a instanceof A.n)return A.m(a)
if(Array.isArray(a))return A.t(a)
return A.j_(J.bG(a))},
t(a){var t=a[v.arrayRti],s=u.gn
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
m(a){var t=a.$ti
return t!=null?t:A.j_(a)},
j_(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.lG(a,t)},
lG(a,b){var t=a instanceof A.ag?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.lp(v.typeUniverse,t.name)
b.$ccache=s
return s},
md(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.i8(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
mc(a){return A.bb(A.m(a))},
j6(a){var t=A.ij(a)
return A.bb(t==null?A.ae(a):t)},
j2(a){var t
if(a instanceof A.b9)return A.m6(a.$r,a.aO())
t=a instanceof A.ag?A.ij(a):null
if(t!=null)return t
if(u.dm.b(a))return J.kt(a).a
if(Array.isArray(a))return A.t(a)
return A.ae(a)},
bb(a){var t=a.r
return t==null?a.r=new A.i7(a):t},
m6(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.c(r,0)
t=A.cJ(v.typeUniverse,A.j2(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.c(r,s)
t=A.jP(v.typeUniverse,t,A.j2(r[s]))}return A.cJ(v.typeUniverse,t,a)},
aG(a){return A.bb(A.i8(v.typeUniverse,a,!1))},
lF(a){var t=this
t.b=A.lX(t)
return t.b(a)},
lX(a){var t,s,r,q,p
if(a===u.K)return A.lO
if(A.bH(a))return A.lS
t=a.w
if(t===6)return A.lD
if(t===1)return A.jY
if(t===7)return A.lJ
s=A.lW(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.bH)){a.f="$i"+r
if(r==="k")return A.lM
if(a===u.m)return A.lL
return A.lR}}else if(t===10){q=A.m5(a.x,a.y)
p=q==null?A.jY:q
return p==null?A.jS(p):p}return A.lB},
lW(a){if(a.w===8){if(a===u.S)return A.jW
if(a===u.V||a===u.o)return A.lN
if(a===u.N)return A.lQ
if(a===u.y)return A.j0}return null},
lE(a){var t=this,s=A.lA
if(A.bH(t))s=A.lv
else if(t===u.K)s=A.jS
else if(A.c2(t)){s=A.lC
if(t===u.gt)s=A.iZ
else if(t===u.dk)s=A.cM
else if(t===u.fQ)s=A.ls
else if(t===u.cg)s=A.ib
else if(t===u.cD)s=A.lt
else if(t===u.an)s=A.lu}else if(t===u.S)s=A.A
else if(t===u.N)s=A.p
else if(t===u.y)s=A.bF
else if(t===u.o)s=A.D
else if(t===u.V)s=A.V
else if(t===u.m)s=A.dE
t.a=s
return t.a(a)},
lB(a){var t=this
if(a==null)return A.c2(t)
return A.k2(v.typeUniverse,A.mh(a,t),t)},
lD(a){if(a==null)return!0
return this.x.b(a)},
lR(a){var t,s=this
if(a==null)return A.c2(s)
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.bG(a)[t]},
lM(a){var t,s=this
if(a==null)return A.c2(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.bG(a)[t]},
lL(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
jX(a){if(typeof a=="object"){if(a instanceof A.n)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
lA(a){var t=this
if(a==null){if(A.c2(t))return a}else if(t.b(a))return a
throw A.a1(A.jT(a,t),new Error())},
lC(a){var t=this
if(a==null||t.b(a))return a
throw A.a1(A.jT(a,t),new Error())},
jT(a,b){return new A.bZ("TypeError: "+A.jE(a,A.am(b,null)))},
j4(a,b,c,d){if(A.k2(v.typeUniverse,a,b))return a
throw A.a1(A.lh("The type argument '"+A.am(a,null)+"' is not a subtype of the type variable bound '"+A.am(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
jE(a,b){return A.cX(a)+": type '"+A.am(A.j2(a),null)+"' is not a subtype of type '"+b+"'"},
lh(a){return new A.bZ("TypeError: "+a)},
ay(a,b){return new A.bZ("TypeError: "+A.jE(a,b))},
lJ(a){var t=this
return t.x.b(a)||A.iS(v.typeUniverse,t).b(a)},
lO(a){return a!=null},
jS(a){if(a!=null)return a
throw A.a1(A.ay(a,"Object"),new Error())},
lS(a){return!0},
lv(a){return a},
jY(a){return!1},
j0(a){return!0===a||!1===a},
bF(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a1(A.ay(a,"bool"),new Error())},
ls(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a1(A.ay(a,"bool?"),new Error())},
V(a){if(typeof a=="number")return a
throw A.a1(A.ay(a,"double"),new Error())},
lt(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.ay(a,"double?"),new Error())},
jW(a){return typeof a=="number"&&Math.floor(a)===a},
A(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a1(A.ay(a,"int"),new Error())},
iZ(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a1(A.ay(a,"int?"),new Error())},
lN(a){return typeof a=="number"},
D(a){if(typeof a=="number")return a
throw A.a1(A.ay(a,"num"),new Error())},
ib(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.ay(a,"num?"),new Error())},
lQ(a){return typeof a=="string"},
p(a){if(typeof a=="string")return a
throw A.a1(A.ay(a,"String"),new Error())},
cM(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a1(A.ay(a,"String?"),new Error())},
dE(a){if(A.jX(a))return a
throw A.a1(A.ay(a,"JSObject"),new Error())},
lu(a){if(a==null)return a
if(A.jX(a))return a
throw A.a1(A.ay(a,"JSObject?"),new Error())},
jZ(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.am(a[r],b)
return t},
lV(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.jZ(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.am(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
jU(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.h([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.p(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.c(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.am(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.am(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.am(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.am(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.am(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
am(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.am(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.am(a.x,b)+">"
if(m===8){q=A.m_(a.x)
p=a.y
return p.length>0?q+("<"+A.jZ(p,b)+">"):q}if(m===10)return A.lV(a,b)
if(m===11)return A.jU(a,b,null)
if(m===12)return A.jU(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.c(b,o)
return b[o]}return"?"},
m_(a){var t=A.ka(a)
if(t!=null)return t
return"minified:"+a},
lq(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
lp(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.i8(a,b,!1)
else if(typeof n=="number"){t=n
s=A.cI(a,5,"#")
r=A.ia(t)
for(q=0;q<t;++q)r[q]=s
p=A.cH(a,b,r)
o[b]=p
return p}else return n},
lo(a,b){return A.jQ(a.tR,b)},
ln(a,b){return A.jQ(a.eT,b)},
i8(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.jO(a,null,b,!1)
s.set(b,t)
return t},
cJ(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.jO(a,b,c,!0)
r.set(c,s)
return s},
jP(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.iX(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
jO(a,b,c,d){return A.lf(A.l9(a,b,c,d))},
bj(a,b){b.a=A.lE
b.b=A.lF
return b},
cI(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aD(null,null)
t.w=b
t.as=c
s=A.bj(a,t)
a.eC.set(c,s)
return s},
jM(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.ll(a,b,s,c)
a.eC.set(s,t)
return t},
ll(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.bH(b))if(!(b===u.P||b===u.u))if(t!==6)s=t===7&&A.c2(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.aD(null,null)
r.w=6
r.x=b
r.as=c
return A.bj(a,r)},
jL(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.lj(a,b,s,c)
a.eC.set(s,t)
return t},
lj(a,b,c,d){var t,s
if(d){t=b.w
if(A.bH(b)||b===u.K)return b
else if(t===1)return A.cH(a,"jk",[b])
else if(b===u.P||b===u.u)return u.eH}s=new A.aD(null,null)
s.w=7
s.x=b
s.as=c
return A.bj(a,s)},
lm(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aD(null,null)
t.w=13
t.x=b
t.as=r
s=A.bj(a,t)
a.eC.set(r,s)
return s},
cG(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
li(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
cH(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.cG(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aD(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bj(a,s)
a.eC.set(q,r)
return r},
iX(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.cG(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aD(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bj(a,p)
a.eC.set(r,o)
return o},
jN(a,b,c){var t,s,r="+"+(b+"("+A.cG(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aD(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bj(a,t)
a.eC.set(r,s)
return s},
jK(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.cG(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.cG(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.li(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aD(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bj(a,q)
a.eC.set(s,p)
return p},
iY(a,b,c,d){var t,s=b.as+("<"+A.cG(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.lk(a,b,c,s,d)
a.eC.set(s,t)
return t},
lk(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.ia(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bk(a,b,s,0)
n=A.c0(a,c,s,0)
return A.iY(a,o,n,c!==n)}}m=new A.aD(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bj(a,m)},
l9(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
lf(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.lb(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.jG(a,s,m,l,!1)
else if(r===46)s=A.jG(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bE(a.u,a.e,l.pop()))
break
case 94:l.push(A.lm(a.u,l.pop()))
break
case 35:l.push(A.cI(a.u,5,"#"))
break
case 64:l.push(A.cI(a.u,2,"@"))
break
case 126:l.push(A.cI(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.ld(a,l)
break
case 38:A.lc(a,l)
break
case 63:q=a.u
l.push(A.jM(q,A.bE(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.jL(q,A.bE(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.la(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.jH(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.lg(a.u,a.e,p)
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
return A.bE(a.u,a.e,n)},
lb(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
jG(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.lq(t,p.x)[q]
if(o==null)A.aF('No "'+q+'" in "'+A.kZ(p)+'"')
d.push(A.cJ(t,p,o))}else d.push(q)
return n},
ld(a,b){var t,s=a.u,r=A.jF(a,b),q=b.pop()
if(typeof q=="string")b.push(A.cH(s,q,r))
else{t=A.bE(s,a.e,q)
switch(t.w){case 11:b.push(A.iY(s,t,r,a.n))
break
default:b.push(A.iX(s,t,r))
break}}},
la(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.jF(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bE(q,a.e,p)
r=new A.dw()
r.a=t
r.b=o
r.c=n
b.push(A.jK(q,s,r))
return
case-4:b.push(A.jN(q,b.pop(),t))
return
default:throw A.e(A.cQ("Unexpected state under `()`: "+A.H(p)))}},
lc(a,b){var t=b.pop()
if(0===t){b.push(A.cI(a.u,1,"0&"))
return}if(1===t){b.push(A.cI(a.u,4,"1&"))
return}throw A.e(A.cQ("Unexpected extended operation "+A.H(t)))},
jF(a,b){var t=b.splice(a.p)
A.jH(a.u,a.e,t)
a.p=b.pop()
return t},
bE(a,b,c){if(typeof c=="string")return A.cH(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.le(a,b,c)}else return c},
jH(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bE(a,b,c[t])},
lg(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bE(a,b,c[t])},
le(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.e(A.cQ("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.e(A.cQ("Bad index "+c+" for "+b.q(0)))},
k2(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.a_(a,b,null,c,null)
s.set(c,t)}return t},
a_(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.bH(d))return!0
t=b.w
if(t===4)return!0
if(A.bH(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.a_(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.u){if(r===7)return A.a_(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.K){if(t===7)return A.a_(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.a_(a,b.x,c,d,e))return!1
return A.a_(a,A.iS(a,b),c,d,e)}if(t===6)return A.a_(a,q,c,d,e)&&A.a_(a,b.x,c,d,e)
if(r===7){if(A.a_(a,b,c,d.x,e))return!0
return A.a_(a,b,c,A.iS(a,d),e)}if(r===6)return A.a_(a,b,c,q,e)||A.a_(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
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
if(!A.a_(a,k,c,j,e)||!A.a_(a,j,e,k,c))return!1}return A.jV(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.jV(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.lK(a,b,c,d,e)}if(p&&r===10)return A.lP(a,b,c,d,e)
return!1},
jV(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.a_(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.a_(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.a_(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.a_(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.a_(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
lK(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.cJ(a,b,s[p])
return A.jR(a,q,null,c,d.y,e)}return A.jR(a,b.y,null,c,d.y,e)},
jR(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.a_(a,b[t],d,e[t],f))return!1
return!0},
lP(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.a_(a,s[t],c,r[t],e))return!1
return!0},
c2(a){var t=a.w,s=!0
if(!(a===u.P||a===u.u))if(!A.bH(a))if(t!==6)s=t===7&&A.c2(a.x)
return s},
bH(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
jQ(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
ia(a){return a>0?new Array(a):v.typeUniverse.sEA},
aD:function aD(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dw:function dw(){this.c=this.b=this.a=null},
i7:function i7(a){this.a=a},
dv:function dv(){},
bZ:function bZ(a){this.a=a},
jJ(a,b,c){return 0},
aE:function aE(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aX:function aX(a,b){this.a=a
this.$ti=b},
js(a,b){return new A.b4(a.i("@<0>").C(b).i("b4<1,2>"))},
an(a,b,c){return b.i("@<0>").C(c).i("jr<1,2>").a(A.m8(a,new A.b4(b.i("@<0>").C(c).i("b4<1,2>"))))},
j(a,b){return new A.b4(a.i("@<0>").C(b).i("b4<1,2>"))},
cg(a){return new A.aW(a.i("aW<0>"))},
bf(a){return new A.aW(a.i("aW<0>"))},
aC(a,b){return b.i("jt<0>").a(A.m9(a,new A.aW(b.i("aW<0>"))))},
iW(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
dA(a,b,c){var t=new A.a3(a,b,c.i("a3<0>"))
t.c=a.e
return t},
jm(a,b){var t=J.z(a)
if(t.k())return t.gl()
return null},
iO(a,b,c){var t=A.js(b,c)
a.M(0,new A.fJ(t,b,c))
return t},
d7(a,b,c){var t=A.js(b,c)
t.t(0,a)
return t},
fK(a,b){var t,s=A.cg(b)
for(t=J.z(a);t.k();)s.p(0,b.a(t.gl()))
return s},
ch(a,b){var t=A.cg(b)
t.t(0,a)
return t},
kS(a,b){var t=u.c
return B.d.E(t.a(a),t.a(b))},
iP(a){var t,s
if(A.j8(a))return"{...}"
t=new A.bU("")
try{s={}
B.a.p($.ar,a)
t.a+="{"
s.a=!0
a.M(0,new A.fM(s,t))
t.a+="}"}finally{if(0>=$.ar.length)return A.c($.ar,-1)
$.ar.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
kT(a){return 8},
lr(){throw A.e(A.ax("Cannot change an unmodifiable set"))},
aW:function aW(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dz:function dz(a){this.a=a
this.b=null},
a3:function a3(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
fJ:function fJ(a,b,c){this.a=a
this.b=b
this.c=c},
C:function C(){},
I:function I(){},
fL:function fL(a){this.a=a},
fM:function fM(a,b){this.a=a
this.b=b},
cy:function cy(a,b){this.a=a
this.$ti=b},
cz:function cz(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cK:function cK(){},
bu:function bu(){},
bB:function bB(a,b){this.a=a
this.$ti=b},
ci:function ci(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
cx:function cx(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
b7:function b7(){},
cF:function cF(){},
dD:function dD(){},
aV:function aV(a,b){this.a=a
this.$ti=b},
c_:function c_(){},
cL:function cL(){},
lU(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.jb(s)
r=A.cY(String(t))
throw A.e(r)}r=A.ic(q)
return r},
ic(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dx(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.ic(a[t])
return a},
jq(a,b,c){return new A.ce(a,b)},
lx(a){return a.ds()},
l7(a,b){return new A.i1(a,[],A.m4())},
l8(a,b,c){var t,s=new A.bU(""),r=A.l7(s,b)
r.aG(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dx:function dx(a,b){this.a=a
this.b=b
this.c=null},
i0:function i0(a){this.a=a},
dy:function dy(a){this.a=a},
cT:function cT(){},
cV:function cV(){},
ce:function ce(a,b){this.a=a
this.b=b},
d6:function d6(a,b){this.a=a
this.b=b},
eM:function eM(){},
eO:function eO(a){this.b=a},
eN:function eN(a){this.a=a},
i2:function i2(){},
i3:function i3(a,b){this.a=a
this.b=b},
i1:function i1(a,b,c){this.c=a
this.a=b
this.b=c},
ao(a,b,c,d){var t,s=c?J.jp(a,d):J.jo(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
aj(a,b,c){var t,s=A.h([],c.i("y<0>"))
for(t=J.z(a);t.k();)B.a.p(s,c.a(t.gl()))
if(b)return s
s.$flags=1
return s},
r(a,b){var t,s
if(Array.isArray(a))return A.h(a.slice(0),b.i("y<0>"))
t=A.h([],b.i("y<0>"))
for(s=J.z(a);s.k();)B.a.p(t,s.gl())
return t},
ak(a,b){var t=A.aj(a,!1,b)
t.$flags=3
return t},
jz(a,b,c){var t=J.z(b)
if(!t.k())return a
if(c.length===0){do a+=A.H(t.gl())
while(t.k())}else{a+=A.H(t.gl())
while(t.k())a=a+c+A.H(t.gl())}return a},
cW(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.e(A.c4(b,"name","No enum value with that name"))},
cX(a){if(typeof a=="number"||A.j0(a)||a==null)return J.bc(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jx(a)},
cQ(a){return new A.cP(a)},
x(a){return new A.aY(!1,null,null,a)},
c4(a,b,c){return new A.aY(!0,a,b,c)},
kV(a,b){return new A.cq(null,null,!0,a,b,"Value not in range")},
bh(a,b,c,d,e){return new A.cq(b,c,!0,a,d,"Invalid value")},
dk(a,b,c){if(0>a||a>c)throw A.e(A.bh(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.bh(b,a,c,"end",null))
return b}return c},
bR(a,b){if(a<0)throw A.e(A.bh(a,0,null,b,null))
return a},
eI(a,b,c,d,e){return new A.d_(b,!0,a,e,"Index out of range")},
ax(a){return new A.cu(a)},
jB(a){return new A.ds(a)},
bT(a){return new A.bA(a)},
R(a){return new A.cU(a)},
cY(a){return new A.b1(a)},
kK(a,b,c){var t,s
if(A.j8(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.h([],u.s)
B.a.p($.ar,a)
try{A.lT(a,t)}finally{if(0>=$.ar.length)return A.c($.ar,-1)
$.ar.pop()}s=A.jz(b,u.U.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
eJ(a,b,c){var t,s
if(A.j8(a))return b+"..."+c
t=new A.bU(b)
B.a.p($.ar,a)
try{s=t
s.a=A.jz(s.a,a,", ")}finally{if(0>=$.ar.length)return A.c($.ar,-1)
$.ar.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
lT(a,b){var t,s,r,q,p,o,n,m=a.gn(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.H(m.gl())
B.a.p(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.c(b,-1)
s=b.pop()
if(0>=b.length)return A.c(b,-1)
r=b.pop()}else{q=m.gl();++k
if(!m.k()){if(k<=4){B.a.p(b,A.H(q))
return}s=A.H(q)
if(0>=b.length)return A.c(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gl();++k
for(;m.k();q=p,p=o){o=m.gl();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.c(b,-1)
l-=b.pop().length+2;--k}B.a.p(b,"...")
return}}r=A.H(q)
s=A.H(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.c(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.p(b,n)
B.a.p(b,r)
B.a.p(b,s)},
ju(a,b,c,d,e){return new A.bo(a,b.i("@<0>").C(c).C(d).C(e).i("bo<1,2,3,4>"))},
cp(a,b,c,d){var t
if(B.i===c){t=J.as(a)
b=J.as(b)
return A.iU(A.bi(A.bi($.iF(),t),b))}if(B.i===d){t=J.as(a)
b=J.as(b)
c=J.as(c)
return A.iU(A.bi(A.bi(A.bi($.iF(),t),b),c))}t=J.as(a)
b=J.as(b)
c=J.as(c)
d=J.as(d)
d=A.iU(A.bi(A.bi(A.bi(A.bi($.iF(),t),b),c),d))
return d},
hN(a,b){return new A.aV(A.ch(a,b),b.i("aV<0>"))},
du:function du(){},
T:function T(){},
cP:function cP(a){this.a=a},
ct:function ct(){},
aY:function aY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cq:function cq(a,b,c,d,e,f){var _=this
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
ds:function ds(a){this.a=a},
bA:function bA(a){this.a=a},
cU:function cU(a){this.a=a},
cs:function cs(){},
hZ:function hZ(a){this.a=a},
b1:function b1(a){this.a=a},
i:function i(){},
E:function E(a,b,c){this.a=a
this.b=b
this.$ti=c},
bw:function bw(){},
n:function n(){},
bU:function bU(a){this.a=a},
dl(a,b){var t=a.a,s=b.a,r=a.b,q=b.b
return new A.l(Math.min(t,s),Math.min(r,q),Math.max(t,s),Math.max(r,q))},
hm(a,b,c){var t=a.a-c/2,s=a.b-b/2
return new A.l(t,s,t+c,s+b)},
a:function a(a,b){this.a=a
this.b=b},
ad:function ad(a,b){this.a=a
this.b=b},
l:function l(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ca(a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=u.N,a3=A.r(a7,a2),a4=A.fK(a3,A.t(a3).c)
if(a4.a!==a3.length||B.a.G(a3,new A.e7()))throw A.e(A.x("Node IDs must be nonempty and unique."))
t=u.b
s=A.h([],t)
for(r=J.z(a5),q=u.H;r.k();){p=r.gl()
o=p.a
n=p.b
m=p.c
l=p.d
k=p.e
j=p.f
i=A.aj(p.r,!1,q)
i.$flags=3
s.push(new A.F(o,n,m,l,k,j,i))}h=A.bf(a2)
r=u.j
q=A.j(a2,r)
for(p=a3.length,g=0;o=a3.length,g<o;a3.length===p||(0,A.u)(a3),++g)q.j(0,a3[g],A.h([],t))
p=A.j(a2,r)
for(g=0;g<a3.length;a3.length===o||(0,A.u)(a3),++g)p.j(0,a3[g],A.h([],t))
for(t=s.length,g=0;g<s.length;s.length===t||(0,A.u)(s),++g){f=s[g]
if(B.a.G(f.r,new A.e8()))throw A.e(A.x("Invalid edge waypoint"))
o=f.a
if(o.length===0||!h.p(0,o))throw A.e(A.x("Edge IDs must be nonempty and unique: "+o))
n=f.b
if(!a4.B(0,n)||!a4.B(0,f.c))throw A.e(A.x("Edge "+o+" refers to an unknown endpoint."))
o=p.h(0,n)
o.toString
J.c3(o,f)
o=q.h(0,f.c)
o.toString
J.c3(o,f)}t=u.R
e=A.r(a6,t)
d=A.bf(a2)
c=A.bf(a2)
for(o=e.length,g=0;n=e.length,g<n;e.length===o||(0,A.u)(e),++g){b=e[g]
n=b.a
if(n.length===0||!d.p(0,n)||a4.B(0,n))throw A.e(A.x("Groups require unique IDs distinct from node IDs."))
for(n=b.e.a,m=A.m(n),l=new A.a3(n,n.r,m.i("a3<1>")),l.c=n.e,m=m.c;l.k();){n=l.d
if(n==null)n=m.a(n)
if(!a4.B(0,n)||!c.p(0,n))throw A.e(A.x("Group membership must reference existing nodes in only one group."))}}o=A.j(a2,t)
for(g=0;m=e.length,g<m;e.length===n||(0,A.u)(e),++g){a=e[g]
o.j(0,a.a,a)}for(g=0;g<e.length;e.length===m||(0,A.u)(e),++g){b=e[g]
a0=b.c
if(a0!=null&&!o.A(a0))throw A.e(A.x("Unknown parent group"))
a1=A.aC([b.a],a2)
while(a0!=null){if(!a1.p(0,a0))throw A.e(A.x("Cyclic group hierarchy"))
a0=o.h(0,a0).c}if(b.e.gm(0)===0&&!B.a.G(e,new A.e9(b)))throw A.e(A.x("Empty group"))}t=A.ak(e,t)
o=u.A
return new A.e6(A.ak(a3,a2),A.ak(s,u.p),t,A.ab(q.an(0,new A.ea(),o,o),a2,r),A.ab(p.an(0,new A.eb(),o,o),a2,r))},
F:function F(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
a5:function a5(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
e6:function e6(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
e7:function e7(){},
e8:function e8(){},
e9:function e9(a){this.a=a},
ea:function ea(){},
eb:function eb(){},
eh:function eh(a){this.a=a},
ei:function ei(a){this.a=a},
ec:function ec(a,b){this.a=a
this.b=b},
ed:function ed(){},
ee:function ee(a,b){this.a=a
this.b=b},
ef:function ef(){},
eg:function eg(a,b){this.a=a
this.b=b},
cf(a,b,c,d,e,f){var t,s,r,q=u.A
q=A.j(q,q)
for(t=e.gu(),t=t.gn(t);t.k();){s=t.gl()
r=s.a
s=s.b
q.j(0,r,new A.ad(s.a,s.b))}q=new A.fG(a,A.ab(q,u.N,u.Y),c,b,f,d)
q.bS(a,b,c,d,e,f)
return q},
aw(a,b,c,d,e,f){var t,s=u.N,r=u.z,q=A.ab(d,s,r),p=A.ab(e,s,u.H),o=A.hN(b,s)
s=A.ak(a,s)
t=A.r(d.gI(),r)
return new A.bt(c,p,B.a.O(t,A.kR(e,f),new A.fH(),r),q,o,s)},
kR(a,b){var t,s,r,q,p,o,n,m,l
if(a.gv(a))return B.ao
for(t=a.gu(),t=t.gn(t),s=0,r=0,q=0,p=0;t.k();){o=t.gl()
n=o.b
o=b.h(0,o.a)
o.toString
m=n.a
if(!isFinite(m)||!isFinite(n.b))throw A.e(A.bT("Layout produced non-finite coordinates."))
s=Math.min(s,m)
l=n.b
r=Math.min(r,l)
q=Math.max(q,m+o.a)
p=Math.max(p,l+o.b)}return new A.l(s,r,q,p)},
aM:function aM(a,b){this.a=a
this.b=b},
be:function be(a,b,c){this.c=a
this.a=b
this.b=c},
fG:function fG(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bt:function bt(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fH:function fH(){},
a6:function a6(){},
ej:function ej(a,b){this.a=a
this.b=b},
aI:function aI(){},
dZ:function dZ(){},
bK:function bK(a,b){this.a=a
this.b=b},
au:function au(a,b){this.a=a
this.b=b},
ff:function ff(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aJ:function aJ(a,b){this.a=a
this.b=b},
e_:function e_(){},
e5:function e5(a){this.a=a},
e0:function e0(a){this.a=a},
e3:function e3(a){this.a=a},
e4:function e4(a,b){this.a=a
this.b=b},
e1:function e1(a,b,c){this.a=a
this.b=b
this.c=c},
e2:function e2(a){this.a=a},
aK:function aK(a,b,c){this.a=a
this.b=b
this.c=c},
ek:function ek(){},
eo:function eo(a,b,c){this.a=a
this.b=b
this.c=c},
em:function em(){},
en:function en(){},
el:function el(a,b){this.a=a
this.b=b},
jC(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=J.a0(a),f=A.dl(g.gD(a).b,g.gD(a).b)
for(t=g.gn(a),s=B.z;t.k();){r=t.gl().b
f=f.ak(A.dl(r,r))
s=new A.a(s.a+r.a,s.b+r.b)}q=s.b3(0,g.gm(a))
if(g.gm(a)<=8||b>=40||Math.max(f.c-f.a,f.d-f.b)<0.000001)return new A.cv(f,q,g.gm(a),a,null)
p=f.gT()
o=J.jn(4,u.e3)
for(t=u.d2,n=0;n<4;++n)o[n]=A.h([],t)
for(t=g.gn(a),r=p.b,m=p.a;t.k();){l=t.gl()
k=l.b
j=k.a>=m?1:0
B.a.p(o[j+(k.b>=r?2:0)],l)}g=g.gm(a)
t=A.h([],u.gf)
for(r=b+1,i=0;i<4;++i){h=o[i]
if(B.a.gal(h))t.push(A.jC(h,r))}return new A.cv(f,q,g,null,t)},
ep:function ep(a){this.a=a
this.b=0},
cv:function cv(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
h7:function h7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h8:function h8(a,b){this.a=a
this.b=b},
aL:function aL(a,b){this.a=a
this.b=b},
et:function et(a){this.a=a},
eq:function eq(){},
er:function er(a){this.a=a},
es:function es(a){this.a=a},
aN:function aN(a,b,c){this.a=a
this.b=b
this.c=c},
eC:function eC(a){this.a=a},
eB:function eB(a){this.a=a},
eD:function eD(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eE:function eE(a,b){this.a=a
this.b=b},
eF:function eF(a){this.a=a},
eG:function eG(a){this.a=a},
eH:function eH(a){this.a=a},
bs:function bs(a,b){this.a=a
this.b=b},
aA:function aA(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eR:function eR(a){this.a=a},
eS:function eS(){},
eT:function eT(){},
eU:function eU(a){this.a=a},
eX:function eX(a){this.a=a},
eY:function eY(a){this.a=a},
eV:function eV(a){this.a=a},
eW:function eW(a){this.a=a},
eQ:function eQ(a){this.a=a},
eZ:function eZ(a,b){this.a=a
this.b=b},
f_:function f_(){},
f0:function f0(a){this.a=a},
f6:function f6(a){this.a=a},
fb:function fb(a){this.a=a},
f1:function f1(){},
f2:function f2(){},
f7:function f7(a,b){this.a=a
this.b=b},
f8:function f8(a){this.a=a},
fa:function fa(a){this.a=a},
f9:function f9(a){this.a=a},
fc:function fc(a,b,c){this.a=a
this.b=b
this.c=c},
fd:function fd(a){this.a=a},
fe:function fe(a){this.a=a},
f3:function f3(a,b){this.a=a
this.b=b},
f4:function f4(a){this.a=a},
f5:function f5(a){this.a=a},
aQ:function aQ(a){this.a=a},
hc:function hc(){},
hd:function hd(a){this.a=a},
he:function he(a){this.a=a},
hf:function hf(a){this.a=a},
hg:function hg(){},
hb:function hb(a){this.a=a},
hh:function hh(){},
hi:function hi(a){this.a=a},
hk:function hk(){},
hl:function hl(){},
hj:function hj(a,b){this.a=a
this.b=b},
aR:function aR(a,b,c){this.a=a
this.b=b
this.c=c},
hn:function hn(a,b,c){this.a=a
this.b=b
this.c=c},
aS:function aS(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hs:function hs(){},
hp:function hp(a,b){this.a=a
this.b=b},
hq:function hq(a,b){this.a=a
this.b=b},
hr:function hr(){},
hz:function hz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hA:function hA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ht:function ht(a){this.a=a},
hu:function hu(a){this.a=a},
hv:function hv(){},
hw:function hw(a){this.a=a},
hx:function hx(){},
hy:function hy(a,b){this.a=a
this.b=b},
ho:function ho(a,b){this.a=a
this.b=b},
kW(a,b,c,d,e,f){var t,s,r,q,p,o=u.N,n=A.ab(f,o,u.W),m=u.A
m=A.j(m,m)
for(t=new A.O(d,A.m(d).i("O<1,2>")).gn(0),s=u.Y;t.k();){r=t.d
q=r.a
p=A.aj(r.b,!1,s)
p.$flags=3
m.j(0,q,p)}return new A.aT(a,b,e,n,A.ab(m,o,u.dx),c)},
bx:function bx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hL:function hL(){},
bS:function bS(a,b){this.a=a
this.b=b},
aT:function aT(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hC:function hC(){},
hH:function hH(a,b){this.a=a
this.b=b},
hI:function hI(a,b){this.a=a
this.b=b},
hD:function hD(){},
hE:function hE(){},
hF:function hF(a){this.a=a},
hG:function hG(a,b,c){this.a=a
this.b=b
this.c=c},
aU:function aU(a){this.a=a},
hO:function hO(){},
hP:function hP(){},
hQ:function hQ(a){this.a=a},
hR:function hR(a){this.a=a},
hS:function hS(a){this.a=a},
mo(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c8.gF(),b5=A.r(b4,A.m(b4).i("i.E"))
B.a.Z(b5)
b4=u.N
t=A.j(b4,u.cC)
for(s=b5.length,r=0;q=b5.length,r<q;b5.length===s||(0,A.u)(b5),++r){p=b5[r]
q=c6.h(0,p)
q.toString
o=c7.h(0,p)
o.toString
t.j(0,p,b6.cE(b7,c4.gaE(),b8,c5,c2,q,o))}s=u.i
o=A.j(b4,s)
for(n=u.H,r=0;r<b5.length;b5.length===q||(0,A.u)(b5),++r){p=b5[r]
m=A.r(t.h(0,p).a,n)
B.a.t(m,t.h(0,p).b)
o.j(0,p,m)}q=u.g
l=A.h([],q)
for(k=0;k<o.h(0,B.a.gD(b5)).length;++k){m=o.h(0,B.a.gD(b5))
if(!(k<m.length))return A.c(m,k)
j=m[k]
if(!B.a.P(b5,new A.iA(o,k,j)))break
B.a.p(l,j)}i=c1===B.c||c1===B.e
if(l.length!==0)h=B.a.gU(l)
else{g=c8.gI().P(0,new A.iB(i,c2))
m=c4.gaE()
f=m*(g?-1:1)
e=c2.a5(0,i?new A.a(0,f):new A.a(f,0))
m=c2.a
d=e.a-m
c=c2.b
b=e.b-c
a=1
for(;;){if(!(a>=0.00390625)){h=c2
break}j=new A.a(m+d*a,c+b*a)
if(B.a.P(b5,new A.iC(c2,j,b9,t))){h=j
break}a/=2}}m=A.hm(c2,0,0)
d=A.hm(h,0,0)
c=u.z
b=A.r(b9,c)
B.a.t(b,t.h(0,B.a.gD(b5)).c)
a0=l.length
a0=a0===0?B.f:A.iT(l,0,A.j3(a0-1,"count",u.S),n).aF(0)
a1=c2.N(0,h)?A.h([c2,h],q):c4.a6(new A.ah(m,d,c1,!1,!1,0,0,1,0,1,c2,h,b,c0,a0)).a
m=A.j(b4,u.k)
for(d=b5.length,b=h.a,a0=h.b,a2=b+0,a3=a0+0,r=0;r<b5.length;b5.length===d||(0,A.u)(b5),++r){p=b5[r]
a4=c8.h(0,p)
a4.toString
a5=c7.h(0,p)
a6=A.r(b9,c)
B.a.t(a6,t.h(0,p).c)
a7=o.h(0,p)
a7.toString
a8=l.length
a9=A.t(a7)
b0=new A.a2(a7,a8,b3,a9.i("a2<1>"))
b0.a9(a7,a8,b3,a9.c)
b0=b0.aF(0)
a7=A.r(c0,s)
a7.push(a1)
m.j(0,p,new A.ah(new A.l(b,a0,a2,a3),a4,c1,!1,!1,0,0,1,0,1,h,a5,a6,a7,b0))}b1=c4.aq(m)
o=A.j(b4,s)
for(m=b5.length,r=0;r<b5.length;b5.length===m||(0,A.u)(b5),++r){p=b5[r]
d=A.r(a1,n)
c=b1.h(0,p).a
b=A.t(c)
a0=new A.a2(c,1,b3,b.i("a2<1>"))
a0.a9(c,1,b3,b.c)
B.a.t(d,a0)
o.j(0,p,d)}b2=B.a.P(b5,new A.iD(b1,o,b9,t))
t=A.h([h,h],q)
s=A.j(b4,s)
for(b4=b5.length,r=0;r<b5.length;b5.length===b4||(0,A.u)(b5),++r){p=b5[r]
s.j(0,p,b1.h(0,p).a)}return A.iJ(b2,s,t,o,a1)},
iA:function iA(a,b,c){this.a=a
this.b=b
this.c=c},
iB:function iB(a,b){this.a=a
this.b=b},
iC:function iC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iD:function iD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iI:function iI(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
iJ(a,b,c,d,e){var t,s,r,q,p,o,n=u.H,m=A.ak(e,n),l=A.ak(c,n),k=u.A,j=A.j(k,k)
for(t=new A.O(b,A.m(b).i("O<1,2>")).gn(0);t.k();){s=t.d
r=s.a
q=A.aj(s.b,!1,n)
q.$flags=3
j.j(0,r,q)}t=u.N
r=u.i
j=A.ab(j,t,r)
k=A.j(k,k)
for(p=new A.O(d,A.m(d).i("O<1,2>")).gn(0);p.k();){s=p.d
o=s.a
q=A.aj(s.b,!1,n)
q.$flags=3
k.j(0,o,q)}return new A.dJ(m,l,j,A.ab(k,t,r),a)},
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
dW:function dW(a){this.a=a},
dN:function dN(a){this.a=a},
dP:function dP(a){this.a=a},
dS:function dS(a){this.a=a},
dV:function dV(a){this.a=a},
dT:function dT(a){this.a=a},
dQ:function dQ(a){this.a=a},
dL:function dL(a){this.a=a},
dU:function dU(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dO:function dO(a){this.a=a},
j1(a){var t,s,r,q=a.a
if(q.a===0)return A.br(B.p)
t=a.gD(0).at
for(q=new A.Y(q,q.r,q.e,a.$ti.i("Y<1>")),s=J.a0(t);q.k();){r=q.d.at
if(r!==t)r=J.ks(r)||s.gal(t)
else r=!1
if(r)return null}return t instanceof A.aP?t:A.br(t)},
fR(a,b){var t,s,r,q=a.length
for(t=q,s=0;s<t;){r=s+t>>>1
if(!(r<q))return A.c(a,r)
if(a[r]<b)s=r+1
else t=r}return s},
jv(a,b,c){var t,s,r=A.h([],u.n)
for(t=J.z(a);t.k();){s=t.gl()
if(c){if(b>s.b&&b<s.d){B.a.p(r,s.a)
B.a.p(r,s.c)}}else if(b>s.a&&b<s.c){B.a.p(r,s.b)
B.a.p(r,s.d)}}return new Float64Array(A.lz(r))},
jI(){var t,s,r,q=new Float64Array(192)
B.h.bD(q,0,192,1/0)
t=new Float64Array(192)
s=new Uint8Array(192)
r=new Float64Array(128)
B.h.bD(r,0,128,0/0)
return new A.dC(q,t,s,r)},
l6(a,b){var t=new A.hV(b)
t.bT(a,b)
return t},
jD(a,b,c){var t,s,r,q=a.length,p=q>>>2
for(t=0;t<p;){s=t+p>>>1
r=s*4+b
if(!(r<q))return A.c(a,r)
if(a[r]<c)t=s+1
else p=s}return t*4},
ig(a,b){var t
switch(b.a){case 0:t=a.gcj()
break
case 1:t=a.gbw()
break
case 2:t=a.gcL()
break
case 3:t=a.gcf()
break
default:t=null}return t},
id(a,b,c,d){var t,s,r=c?a.r:a.x,q=c?a.w:a.y,p=d?(r+1)/(q+1):0.5,o=a.c,n=o===B.c||o===B.e
o=a.b
t=a.a
s=c!==(n?o.gT().b<t.gT().b:o.gT().a<t.gT().a)
if(n){o=b.a
t=s?b.d:b.b
t=new A.a(o+(b.c-o)*p,t)
o=t}else{o=s?b.c:b.a
t=b.b
t=new A.a(o,t+(b.d-t)*p)
o=t}return o},
cN(a,b,c,d){var t,s,r,q,p,o
if(b.gv(0)){t=d?1:-1
return c===B.c||c===B.e?new A.a(0,t):new A.a(t,0)}s=a.a
r=a.b
q=[Math.abs(s-b.a),Math.abs(s-b.c),Math.abs(r-b.b),Math.abs(r-b.d)]
for(p=0,o=1;o<4;++o){s=q[o]
if(!(p>=0&&p<4))return A.c(q,p)
if(s<q[p])p=o}s=[B.an,B.am,B.al,B.ak]
if(!(p>=0&&p<4))return A.c(s,p)
return s[p]},
b6:function b6(a,b){this.a=a
this.b=b},
ah:function ah(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a7:function a7(a,b){this.a=a
this.b=b},
bp:function bp(){},
dq:function dq(a){this.a=a},
bQ:function bQ(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
h1:function h1(){},
h3:function h3(a){this.a=a},
h4:function h4(a){this.a=a},
h2:function h2(){},
fP:function fP(){},
fQ:function fQ(){},
h5:function h5(){},
h6:function h6(){},
fW:function fW(a,b){this.a=a
this.b=b},
fS:function fS(a){this.a=a},
fT:function fT(a,b){this.a=a
this.b=b},
fU:function fU(a,b){this.a=a
this.b=b},
fV:function fV(a){this.a=a},
h0:function h0(a){this.a=a},
fZ:function fZ(){},
h_:function h_(){},
fY:function fY(a,b,c){this.a=a
this.b=b
this.c=c},
fX:function fX(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
fO:function fO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i6:function i6(a){this.a=a},
dC:function dC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i4:function i4(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
dB:function dB(a){this.a=a
this.b=!1},
hV:function hV(a){var _=this
_.a=a
_.d=_.c=_.b=$},
hX:function hX(a){this.a=a},
hY:function hY(a,b){this.a=a
this.b=b},
hW:function hW(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
mm(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a7.a<2)return null
t=A.m(a7)
s=t.i("B<2>")
r=u.V
q=s.i("f(i.E)")
p=s.i("i.E")
o=A.b5(new A.B(a7,s),q.a(new A.iv()),p,r).V(0,B.v)
n=A.b5(new A.B(a7,s),q.a(new A.iw()),p,r).V(0,B.o)
if(n<=o)return null
m=Math.min(a6,(n-o)/2)
l=(o+n)/2
for(s=A.aC([m,m/2,0],r),s=A.dA(s,s.r,s.$ti.c),t=t.i("ai<1,2>"),q=u.g,p=u.N,k=u.i,j=u.n,i=s.$ti.c;s.k();){h=s.d
if(h==null)h=i.a(h)
g=o+h
f=n-h
e=A.aC([l,g,f],r)
for(d=a8.length,c=0;c<a8.length;a8.length===d||(0,A.u)(a8),++c){b=a8[c]
e.t(0,A.h([b.a-h,b.c+h],j))}h=e.$ti
d=h.i("G<1>")
a=A.r(new A.G(e,h.i("q(1)").a(new A.ix(g,f)),d),d.i("i.E"))
B.a.L(a,new A.iy(l))
for(h=a.length,c=0;c<a.length;a.length===h||(0,A.u)(a),++c){a0=a[c]
d=A.j(p,k)
for(a1=new A.ai(a7,a7.r,a7.e,t);a1.k();){a2=a1.d
a3=a2.a
a4=a2.b
a5=a4.a
a4=a4.b
d.j(0,a3,A.h([a5,new A.a(a0,a5.b),new A.a(a0,a4.b),a4],q))}if(new A.B(d,d.$ti.i("B<2>")).P(0,new A.iz(a8)))return d}}return null},
iv:function iv(){},
iw:function iw(){},
ix:function ix(a,b){this.a=a
this.b=b},
iy:function iy(a){this.a=a},
iz:function iz(a){this.a=a},
cZ:function cZ(a,b,c){this.a=a
this.b=b
this.c=c},
eu:function eu(a,b){this.a=a
this.b=b},
ev:function ev(a,b){this.a=a
this.b=b},
ew:function ew(a){this.a=a},
ex:function ex(a,b){this.a=a
this.b=b},
ey:function ey(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eA:function eA(){},
ez:function ez(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
br(a){var t=A.h([],u.t),s=A.h([],u.B)
t=new A.aP(null,0,0,0,t,s,new Float64Array(32))
J.kq(u.x.a(a),t.gaU(t))
return t},
iN(a){var t=A.h([],u.t),s=A.h([],u.B),r=new Float64Array(32)
return new A.aP(a,a.b+a.e.length,a.c+a.w,a.d+a.x,t,s,r)},
aP:function aP(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.x=_.w=0},
eP:function eP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dh:function dh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h9:function h9(a){this.a=a},
ha:function ha(a){this.a=a},
az(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=J.a0(a0)
if(a.G(a0,new A.it()))return!1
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
for(i=a1.length,p-=q,l-=m,h=0;h<a1.length;a1.length===i||(0,A.u)(a1),++h){g=a1[h]
f={}
e=g.c
d=!0
if(!(e<=o)){c=g.a
if(!(c>=n)){b=g.d
if(!(b<=k)){d=g.b
d=d>=j||e-c<=0||b-d<=0}}}if(d)continue
f.a=0
f.b=1
d=new A.iu(f)
if(d.$4(q,p,g.a,e)&&d.$4(m,l,g.b,g.d)&&f.a<f.b)return!1}}return!0},
it:function it(){},
iu:function iu(a){this.a=a},
ie(a){var t,s,r,q,p,o,n,m,l=A.h([],u.g)
for(t=J.z(a);t.k();){s=t.gl()
if(l.length!==0){r=B.a.gU(l)
r=r.a===s.a&&r.b===s.b}else r=!1
if(r)continue
for(r=s.a,q=s.b;l.length>1;){p=B.a.gU(l)
o=l.length
n=o-2
if(!(n>=0))return A.c(l,n)
n=l[n]
o=p.a-n.a
n=p.b-n.b
p=B.a.gU(l)
m=r-p.a
p=q-p.b
if(Math.abs(o*p-n*m)>1e-7||o*m+n*p<=0)break
if(0>=l.length)return A.c(l,-1)
l.pop()}B.a.p(l,s)}return l},
l_(a){var t=new A.by(A.ie(a))
t.az(a)
return t},
hB:function hB(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
by:function by(a){var _=this
_.a=a
_.c=_.b=1/0
_.e=_.d=-1/0
_.r=_.f=0},
mk(){return A.mq()},
mq(){var t,s=A.dE(v.G.self),r=new A.iE()
if(typeof r=="function")A.aF(A.x("Attempting to rewrap a JS function."))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.lw,r)
t[$.jc()]=r
s.onmessage=t},
iE:function iE(){},
kQ(){var t=new A.fg(A.j(u.N,u.h1))
t.a_(new A.N("reflected",new A.fi(t),new A.fj(t),u.gF),u.aA)
t.a_(new A.N("tree",new A.fk(),new A.fv(),u.gD),u.g2)
t.a_(new A.N("layered",new A.fx(),new A.fy(),u.g9),u.dU)
t.a_(new A.N("circular",new A.fz(),new A.fA(),u.aP),u.bA)
t.a_(new A.N("radial",new A.fB(),new A.fC(),u.h8),u.c5)
t.a_(new A.N("force",new A.fD(),new A.fl(),u.bd),u.cz)
t.a_(new A.N("family",new A.fm(),new A.fn(),u.cy),u.gV)
t.a_(new A.N("grouped",new A.fo(t),new A.fp(t),u.ar),u.aH)
t.a_(new A.N("constrained",new A.fq(t,new A.fh()),new A.fr(t,new A.fE()),u.fb),u.fS)
t.a_(new A.N("routing",new A.fs(t),new A.ft(t),u.bq),u.bk)
t.a_(new A.N("regional",new A.fu(t),new A.fw(t),u.fT),u.bf)
return t},
N:function N(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
fg:function fg(a){this.a=a},
fF:function fF(a){this.a=a},
fi:function fi(a){this.a=a},
fj:function fj(a){this.a=a},
fk:function fk(){},
fv:function fv(){},
fx:function fx(){},
fy:function fy(){},
fz:function fz(){},
fA:function fA(){},
fB:function fB(){},
fC:function fC(){},
fD:function fD(){},
fl:function fl(){},
fm:function fm(){},
fn:function fn(){},
fo:function fo(a){this.a=a},
fp:function fp(a){this.a=a},
fh:function fh(){},
fE:function fE(){},
fq:function fq(a,b){this.a=a
this.b=b},
fr:function fr(a,b){this.a=a
this.b=b},
fs:function fs(a){this.a=a},
ft:function ft(a){this.a=a},
fu:function fu(a){this.a=a},
fw:function fw(a){this.a=a},
kX(a){u.H.a(a)
return A.h([a.a,a.b],u.n)},
hJ(a){var t=J.J(a),s=A.D(t.h(a,0))
t=A.D(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.e(B.a6)
return new A.a(s,t)},
iQ(a){var t,s=J.J(a),r=A.D(s.h(a,0)),q=A.D(s.h(a,1)),p=A.D(s.h(a,2))
s=A.D(s.h(a,3))
t=new A.l(r,q,p,s)
if(!t.gbG(0)||p-r<0||s-q<0)throw A.e(B.a5)
return t},
iR(a){var t,s,r,q,p,o,n,m,l,k="distributePorts",j="clearance",i="feedbackSide",h=new A.hK(a)
switch(a.h(0,"type")){case"straight":return new A.dq(A.bF(a.h(0,k)))
case"polyline":return new A.dh(h.$1(j),A.A(a.h(0,"maxVertices")),A.A(a.h(0,"maxVisibilityTests")),u.fu.a(A.iR(u.f.a(a.h(0,"fallback")))))
case"orthogonal":t=h.$1(j)
s=A.A(a.h(0,"searchLimit"))
r=h.$1("bendPenalty")
q=h.$1("crossingPenalty")
p=h.$1("contactPenalty")
o=h.$1("overlapPenalty")
n=h.$1("edgeSeparation")
m=h.$1("parallelSpacing")
h=h.$1("loopExtent")
l=a.h(0,i)==null?null:A.cW(B.K,A.p(a.h(0,i)),u.f0)
return new A.bQ(t,s,r,q,o,n,p,m,h,l,A.cW(B.K,A.p(a.h(0,"selfLoopSide")),u.f0),A.bF(a.h(0,k)),A.bF(a.h(0,"coordinateSharedPorts")),A.A(a.h(0,"optimizationPasses")),A.A(a.h(0,"optimizationBudget")),A.A(a.h(0,"optimizationEdgeLimit")),A.A(a.h(0,"optimizationSegmentLimit")))
default:throw A.e(A.cY("Unknown worker router "+A.H(a.h(0,"type"))))}},
kY(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2="sourcePort",b3="targetPort"
if(!J.a4(b4.h(0,"version"),1)||!J.a4(b4.h(0,"operation"),"routing"))throw A.e(B.a3)
t=A.h([],u.fn)
for(s=u.U,r=J.z(s.a(b4.h(0,"obstacleSets"))),q=u.T;r.k();){p=r.gl()
o=A.h([],q)
for(n=J.z(s.a(p));n.k();)o.push(A.iQ(n.gl()))
t.push(o)}r=u.N
m=A.j(r,u.k)
for(q=u.f,o=q.a(b4.h(0,"requests")).gu(),o=o.gn(o),n=u.g,l=u.t,k=u.Q;o.k();){j=o.gl()
i=q.a(j.b)
j=A.p(j.a)
h=A.iQ(i.h(0,"source"))
g=A.iQ(i.h(0,"target"))
f=A.cW(B.t,A.p(i.h(0,"orientation")),k)
e=A.bF(i.h(0,"selfLoop"))
d=A.bF(i.h(0,"feedback"))
c=A.A(i.h(0,"parallelIndex"))
b=A.A(i.h(0,"sourceIndex"))
a=A.A(i.h(0,"sourceCount"))
a0=A.A(i.h(0,"targetIndex"))
a1=A.A(i.h(0,"targetCount"))
a2=i.h(0,b2)==null?null:A.hJ(i.h(0,b2))
a3=i.h(0,b3)==null?null:A.hJ(i.h(0,b3))
a4=A.A(i.h(0,"obstacles"))
if(!(a4>=0&&a4<t.length))return A.c(t,a4)
a4=t[a4]
a5=A.h([],l)
for(a6=J.z(s.a(i.h(0,"occupiedRoutes")));a6.k();){a7=a6.gl()
a8=A.h([],n)
for(a9=J.z(s.a(a7));a9.k();)a8.push(A.hJ(a9.gl()))
a5.push(a8)}a6=A.h([],n)
for(a8=J.z(s.a(i.h(0,"waypoints")));a8.k();)a6.push(A.hJ(a8.gl()))
m.j(0,j,new A.ah(h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6))}b0=A.iR(q.a(b4.h(0,"router"))).aq(m)
t=A.j(r,u.h6)
for(s=new A.O(b0,A.m(b0).i("O<1,2>")).gn(0),q=u.K;s.k();){b1=s.d
o=b1.a
n=b1.b
l=n.a
k=A.t(l)
j=k.i("M<1,k<f>>")
l=A.r(new A.M(l,k.i("k<f>(1)").a(A.mp()),j),j.i("v.E"))
t.j(0,o,A.an(["points",l,"avoidedObstacles",n.b],r,q))}return A.an(["version",1,"operation","routing","routes",t],r,u.X)},
hK:function hK(a){this.a=a},
iK(a,b,c){var t=a.BYTES_PER_ELEMENT,s=(A.dk(b,c,B.b.ai(a.byteLength,t))-b)*t
if(B.b.R(s,8)!==0)throw A.e(A.x("The number of bytes to view must be a multiple of 8"))
return J.kp(B.h.gcg(a),a.byteOffset+b*t,B.b.S(s,8))},
ka(a){return v.mangledGlobalNames[a]},
mr(a){throw A.a1(new A.bP("Field '"+a+"' has been assigned during initialization."),new Error())},
dG(){throw A.a1(A.kO(""),new Error())},
ja(){throw A.a1(A.kN(""),new Error())},
lw(a,b,c){u.Z.a(a)
if(A.A(c)>=1)return a.$1(b)
return a.$0()},
k6(a,b,c){A.j4(c,u.o,"T","min")
return Math.min(c.a(a),c.a(b))},
k5(a,b,c){A.j4(c,u.o,"T","max")
return Math.max(c.a(a),c.a(b))},
kx(a){u.H.a(a)
return A.h([a.a,a.b],u.n)},
iH(a){var t=J.J(a),s=A.D(t.h(a,0))
t=A.D(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.e(B.a1)
return new A.a(s,t)},
dI(a){var t,s=J.J(a),r=A.D(s.h(a,0)),q=A.D(s.h(a,1)),p=A.D(s.h(a,2))
s=A.D(s.h(a,3))
t=new A.l(r,q,p,s)
if(!t.gbG(0)||p-r<0||s-q<0)throw A.e(B.a2)
return t},
kw(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(!J.a4(a6.h(0,"version"),1)||!J.a4(a6.h(0,"operation"),"branch"))throw A.e(B.a4)
t=a6.h(0,"boundary")
s=A.p(a6.h(0,"source"))
r=u.f
q=u.N
p=A.iO(r.a(a6.h(0,"targetIds")),q,q)
o=A.iH(a6.h(0,"origin"))
n=A.dI(a6.h(0,"parent"))
m=u.z
l=A.j(q,m)
for(k=r.a(a6.h(0,"targets")).gu(),k=k.gn(k);k.k();){j=k.gl()
l.j(0,A.p(j.a),A.dI(j.b))}k=u.H
j=A.j(q,k)
for(i=r.a(a6.h(0,"ports")).gu(),i=i.gn(i);i.k();){h=i.gl()
j.j(0,A.p(h.a),A.iH(h.b))}i=A.h([],u.T)
for(h=u.U,g=J.z(h.a(a6.h(0,"obstacles")));g.k();)i.push(A.dI(g.gl()))
g=A.h([],u.t)
for(f=J.z(h.a(a6.h(0,"occupied"))),e=u.g;f.k();){d=f.gl()
c=A.h([],e)
for(b=J.z(h.a(d));b.k();)c.push(A.iH(b.gl()))
g.push(c)}f=A.cW(B.t,A.p(a6.h(0,"orientation")),u.Q)
if(t==null)e=null
else{e=J.J(t)
e=new A.eu(A.D(e.h(t,0)),A.D(e.h(t,1)))}c=A.h([],u.l)
for(b=J.z(h.a(a6.h(0,"groups"))),a=u.h;b.k();){a0=b.gl()
a1=J.J(a0)
a2=A.p(a1.h(a0,"id"))
a3=A.cM(a1.h(a0,"parent"))
a1=A.aj(h.a(a1.h(a0,"members")),!0,q)
a4=A.cg(q)
a4.t(0,a1)
c.push(new A.a5(a2,"",a3,!1,new A.aV(a4,a)))}h=A.j(q,m)
for(b=r.a(a6.h(0,"bounds")).gu(),b=b.gn(b);b.k();){a=b.gl()
h.j(0,A.p(a.a),A.dI(a.b))}p=A.ab(p,q,q)
l=A.ab(l,q,m)
k=A.ab(j,q,k)
c=A.ak(c,u.R)
m=A.ab(h,q,m)
r=A.iR(r.a(a6.h(0,"router")))
h=A.D(a6.h(0,"clearance"))
j=A.ib(a6.h(0,"fraction"))
if(j==null)j=null
a5=e!=null&&c.length!==0?A.mo(e,m,c,i,g,f,o,n,r,s,p,k,l):new A.dK(h,j).bJ(i,g,f,o,n,r,k,l)
s=a5.a
r=A.t(s)
p=r.i("M<1,k<f>>")
s=A.r(new A.M(s,r.i("k<f>(1)").a(A.ih()),p),p.i("v.E"))
r=a5.b
p=A.t(r)
o=p.i("M<1,k<f>>")
r=A.r(new A.M(r,p.i("k<f>(1)").a(A.ih()),o),o.i("v.E"))
p=u.I
o=A.j(q,p)
for(n=a5.c.gu(),n=n.gn(n),m=u.r;n.k();){l=n.gl()
k=l.a
l=J.aH(l.b,A.ih(),m)
l=A.r(l,l.$ti.i("v.E"))
o.j(0,k,l)}p=A.j(q,p)
for(n=a5.d.gu(),n=n.gn(n);n.k();){l=n.gl()
k=l.a
l=J.aH(l.b,A.ih(),m)
l=A.r(l,l.$ti.i("v.E"))
p.j(0,k,l)}return A.an(["version",1,"stem",s,"bus",r,"branches",o,"paths",p,"avoided",a5.e],q,u.X)},
m7(a){var t,s=a.h(0,"operation")
A:{if(s==null||"layout"===s){t=A.kP(a)
break A}if("routing"===s){t=A.kY(a)
break A}if("branch"===s){t=A.kw(a)
break A}t=A.aF(A.cY("Unknown geometry operation "+A.H(s)))}return t},
kP(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!J.a4(a.h(0,"version"),1))throw A.e(A.cY("Unsupported layout protocol"))
t=u.U
s=u.N
r=A.aj(t.a(a.h(0,"nodes")),!0,s)
q=A.h([],u.b)
for(p=J.z(t.a(a.h(0,"edges")));p.k();){o=p.gl()
n=J.J(o)
q.push(new A.F(A.p(n.h(o,0)),A.p(n.h(o,1)),A.p(n.h(o,2)),null,null,null,B.f))}p=A.h([],u.l)
for(n=J.z(t.a(a.h(0,"groups"))),m=u.h;n.k();){l=n.gl()
k=J.J(l)
j=A.p(k.h(l,"id"))
i=A.cM(k.h(l,"parent"))
k=A.aj(t.a(k.h(l,"members")),!0,s)
h=A.cg(s)
h.t(0,k)
p.push(new A.a5(j,"",i,!1,new A.aV(h,m)))}g=A.ca(q,p,r)
t=A.j(s,u.Y)
for(r=u.f,q=r.a(a.h(0,"sizes")).gu(),q=q.gn(q);q.k();){p=q.gl()
n=A.p(p.a)
p=p.b
m=J.J(p)
t.j(0,n,new A.ad(A.D(m.h(p,0)),A.D(m.h(p,1))))}r=r.a(a.h(0,"algorithm"))
r=$.kd().aa(r)
q=A.A(a.h(0,"orientation"))
if(!(q>=0&&q<4))return A.c(B.t,q)
q=B.t[q]
p=A.D(a.h(0,"spacing"))
n=A.D(a.h(0,"runSpacing"))
m=A.cM(a.h(0,"levelAlignment"))
if(m==null)m="center"
f=r.ab(A.cf(g,A.cW(B.ag,m,u.ej),q,n,t,p))
p=A.j(s,u.X)
p.j(0,"version",1)
t=u.r
n=A.j(s,t)
for(r=f.b.gu(),r=r.gn(r),q=u.n;r.k();){m=r.gl()
k=m.a
m=m.b
n.j(0,k,A.h([m.a,m.b],q))}p.j(0,"positions",n)
t=A.j(s,t)
for(s=f.d.gu(),s=s.gn(s);s.k();){r=s.gl()
n=r.a
r=r.b
t.j(0,n,A.h([r.a,r.b,r.c,r.d],q))}p.j(0,"bounds",t)
t=f.e
t=A.r(t,t.$ti.c)
p.j(0,"feedback",t)
p.j(0,"diagnostics",f.f)
return p}},B={}
var w=[A,J,B]
var $={}
A.iL.prototype={}
J.d1.prototype={
N(a,b){return a===b},
gJ(a){return A.di(a)},
q(a){return"Instance of '"+A.dj(a)+"'"},
gK(a){return A.bb(A.j_(this))}}
J.d3.prototype={
q(a){return String(a)},
gJ(a){return a?519018:218159},
gK(a){return A.bb(u.y)},
$iL:1,
$iq:1}
J.cc.prototype={
N(a,b){return null==b},
q(a){return"null"},
gJ(a){return 0},
$iL:1}
J.cd.prototype={$iW:1}
J.bd.prototype={
gJ(a){return 0},
q(a){return String(a)}}
J.dg.prototype={}
J.bV.prototype={}
J.b3.prototype={
q(a){var t=a[$.kc()]
if(t==null)t=a[$.jc()]
if(t==null)return this.bR(a)
return"JavaScript function for "+J.bc(t)},
$ib2:1}
J.bN.prototype={
gJ(a){return 0},
q(a){return String(a)}}
J.bO.prototype={
gJ(a){return 0},
q(a){return String(a)}}
J.y.prototype={
p(a,b){A.t(a).c.a(b)
a.$flags&1&&A.P(a,29)
a.push(b)},
c6(a,b,c){var t,s,r,q,p
A.t(a).i("q(1)").a(b)
t=[]
s=a.length
for(r=0;r<s;++r){q=a[r]
if(!b.$1(q))t.push(q)
if(a.length!==s)throw A.e(A.R(a))}p=t.length
if(p===s)return
this.sm(a,p)
for(r=0;r<t.length;++r)a[r]=t[r]},
t(a,b){var t
A.t(a).i("i<1>").a(b)
a.$flags&1&&A.P(a,"addAll",2)
if(Array.isArray(b)){this.bU(a,b)
return}for(t=J.z(b);t.k();)a.push(t.gl())},
bU(a,b){var t,s
u.gn.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.e(A.R(a))
for(s=0;s<t;++s)a.push(b[s])},
aW(a){a.$flags&1&&A.P(a,"clear","clear")
a.length=0},
M(a,b){var t,s
A.t(a).i("~(1)").a(b)
t=a.length
for(s=0;s<t;++s){b.$1(a[s])
if(a.length!==t)throw A.e(A.R(a))}},
a3(a,b,c){var t=A.t(a)
return new A.M(a,t.C(c).i("1(2)").a(b),t.i("@<1>").C(c).i("M<1,2>"))},
am(a,b){var t,s=A.ao(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.j(s,t,A.H(a[t]))
return s.join(b)},
cI(a,b){return A.iT(a,0,A.j3(b,"count",u.S),A.t(a).c)},
V(a,b){var t,s,r
A.t(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.e(A.av())
if(0>=t)return A.c(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.e(A.R(a))}return s},
O(a,b,c,d){var t,s,r
d.a(b)
A.t(a).C(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.e(A.R(a))}return s},
cu(a,b,c){var t,s,r,q=A.t(a)
q.i("q(1)").a(b)
q.i("1()?").a(c)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.e(A.R(a))}q=c.$0()
return q},
H(a,b){if(!(b>=0&&b<a.length))return A.c(a,b)
return a[b]},
gD(a){if(a.length>0)return a[0]
throw A.e(A.av())},
gU(a){var t=a.length
if(t>0)return a[t-1]
throw A.e(A.av())},
gbQ(a){var t=a.length
if(t===1){if(0>=t)return A.c(a,0)
return a[0]}if(t===0)throw A.e(A.av())
throw A.e(A.kJ())},
a1(a,b,c,d,e){var t,s,r,q
A.t(a).i("i<1>").a(d)
a.$flags&2&&A.P(a,5)
A.dk(b,c,a.length)
t=c-b
if(t===0)return
A.bR(e,"skipCount")
s=d
r=J.J(s)
if(e+t>r.gm(s))throw A.e(A.jl())
if(e<b)for(q=t-1;q>=0;--q)a[b+q]=r.h(s,e+q)
else for(q=0;q<t;++q)a[b+q]=r.h(s,e+q)},
G(a,b){var t,s
A.t(a).i("q(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.e(A.R(a))}return!1},
P(a,b){var t,s
A.t(a).i("q(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.e(A.R(a))}return!0},
L(a,b){var t,s,r,q,p,o=A.t(a)
o.i("b(1,1)?").a(b)
a.$flags&2&&A.P(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.lH()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.a0()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.m2(b,2))
if(q>0)this.c7(a,q)},
Z(a){return this.L(a,null)},
c7(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
cv(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.c(a,t)
if(J.a4(a[t],b))return t}return-1},
B(a,b){var t
for(t=0;t<a.length;++t)if(J.a4(a[t],b))return!0
return!1},
gv(a){return a.length===0},
gal(a){return a.length!==0},
q(a){return A.eJ(a,"[","]")},
gn(a){return new J.bm(a,a.length,A.t(a).i("bm<1>"))},
gJ(a){return A.di(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.P(a,"set length","change the length of")
if(b>a.length)A.t(a).c.a(null)
a.length=b},
h(a,b){A.A(b)
if(!(b>=0&&b<a.length))throw A.e(A.dF(a,b))
return a[b]},
j(a,b,c){A.t(a).c.a(c)
a.$flags&2&&A.P(a)
if(!(b>=0&&b<a.length))throw A.e(A.dF(a,b))
a[b]=c},
$iw:1,
$ii:1,
$ik:1}
J.d2.prototype={
cM(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.dj(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.eK.prototype={}
J.bm.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.u(r)
throw A.e(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iU:1}
J.bM.prototype={
E(a,b){var t
A.D(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gb_(b)
if(this.gb_(a)===t)return 0
if(this.gb_(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gb_(a){return a===0?1/a<0:a<0},
bK(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.e(A.ax(""+a+".toInt()"))},
ci(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.e(A.ax(""+a+".ceil()"))},
aC(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.e(A.ax(""+a+".floor()"))},
ck(a,b,c){if(B.b.E(b,c)>0)throw A.e(A.k0(b))
if(this.E(a,b)<0)return b
if(this.E(a,c)>0)return c
return a},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gJ(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
R(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
ai(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.br(a,b)},
S(a,b){return(a|0)===a?a/b|0:this.br(a,b)},
br(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.e(A.ax("Result of truncating division is "+A.H(t)+": "+A.H(a)+" ~/ "+b))},
aT(a,b){var t
if(a>0)t=this.cb(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cb(a,b){return b>31?0:a>>>b},
gK(a){return A.bb(u.o)},
$iaZ:1,
$if:1,
$iaf:1}
J.cb.prototype={
gK(a){return A.bb(u.S)},
$iL:1,
$ib:1}
J.d4.prototype={
gK(a){return A.bb(u.V)},
$iL:1}
J.bq.prototype={
aw(a,b,c){return a.substring(b,A.dk(b,c,a.length))},
E(a,b){var t
A.p(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
q(a){return a},
gJ(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gK(a){return A.bb(u.N)},
gm(a){return a.length},
h(a,b){A.A(b)
if(b>=a.length)throw A.e(A.dF(a,b))
return a[b]},
$iL:1,
$iaZ:1,
$id:1}
A.bW.prototype={
gn(a){var t=this.a
return new A.c5(t.gn(t),A.m(this).i("c5<1,2>"))},
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gD(a){var t=this.a
return A.m(this).y[1].a(t.gD(t))},
B(a,b){return this.a.B(0,b)},
q(a){return this.a.q(0)}}
A.c5.prototype={
k(){return this.a.k()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iU:1}
A.bn.prototype={}
A.cw.prototype={$iw:1}
A.bo.prototype={
a7(a,b,c){return new A.bo(this.a,this.$ti.i("@<1,2>").C(b).C(c).i("bo<1,2,3,4>"))},
A(a){return this.a.A(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
j(a,b,c){var t=this.$ti
t.y[2].a(b)
t.y[3].a(c)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
M(a,b){this.a.M(0,new A.dY(this,this.$ti.i("~(3,4)").a(b)))},
gF(){var t=this.$ti
return A.ji(this.a.gF(),t.c,t.y[2])},
gI(){var t=this.$ti
return A.ji(this.a.gI(),t.y[1],t.y[3])},
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gu(){return this.a.gu().a3(0,new A.dX(this),this.$ti.i("E<3,4>"))}}
A.dY.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.dX.prototype={
$1(a){var t=this.a.$ti
t.i("E<1,2>").a(a)
return new A.E(t.y[2].a(a.a),t.y[3].a(a.b),t.i("E<3,4>"))},
$S(){return this.a.$ti.i("E<3,4>(E<1,2>)")}}
A.bP.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.hM.prototype={}
A.w.prototype={}
A.v.prototype={
gn(a){var t=this
return new A.Q(t,t.gm(t),A.m(t).i("Q<v.E>"))},
gv(a){return this.gm(this)===0},
gD(a){if(this.gm(this)===0)throw A.e(A.av())
return this.H(0,0)},
B(a,b){var t,s=this,r=s.gm(s)
for(t=0;t<r;++t){if(J.a4(s.H(0,t),b))return!0
if(r!==s.gm(s))throw A.e(A.R(s))}return!1},
am(a,b){var t,s,r,q=this,p=q.gm(q)
if(b.length!==0){if(p===0)return""
t=A.H(q.H(0,0))
if(p!==q.gm(q))throw A.e(A.R(q))
for(s=t,r=1;r<p;++r){s=s+b+A.H(q.H(0,r))
if(p!==q.gm(q))throw A.e(A.R(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.H(q.H(0,r))
if(p!==q.gm(q))throw A.e(A.R(q))}return s.charCodeAt(0)==0?s:s}},
a3(a,b,c){var t=A.m(this)
return new A.M(this,t.C(c).i("1(v.E)").a(b),t.i("@<v.E>").C(c).i("M<1,2>"))},
V(a,b){var t,s,r,q=this
A.m(q).i("v.E(v.E,v.E)").a(b)
t=q.gm(q)
if(t===0)throw A.e(A.av())
s=q.H(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.H(0,r))
if(t!==q.gm(q))throw A.e(A.R(q))}return s},
b1(a){var t,s=this,r=A.cg(A.m(s).i("v.E"))
for(t=0;t<s.gm(s);++t)r.p(0,s.H(0,t))
return r}}
A.a2.prototype={
a9(a,b,c,d){var t,s=this.b
A.bR(s,"start")
t=this.c
if(t!=null){A.bR(t,"end")
if(s>t)throw A.e(A.bh(s,0,t,"start",null))}},
gbZ(){var t=J.at(this.a),s=this.c
if(s==null||s>t)return t
return s},
gcc(){var t=J.at(this.a),s=this.b
if(s>t)return t
return s},
gm(a){var t,s=J.at(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
H(a,b){var t=this,s=t.gcc()+b
if(b<0||s>=t.gbZ())throw A.e(A.eI(b,t.gm(0),t,null,"index"))
return J.jd(t.a,s)},
cJ(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.J(o),m=n.gm(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.jp(0,o):J.jo(0,o)}s=A.ao(t,n.H(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.j(s,r,n.H(o,p+r))
if(n.gm(o)<m)throw A.e(A.R(q))}return s},
aF(a){return this.cJ(0,!0)}}
A.Q.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.J(r),p=q.gm(r)
if(s.b!==p)throw A.e(A.R(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.H(r,t);++s.c
return!0},
$iU:1}
A.al.prototype={
gn(a){return new A.cj(J.z(this.a),this.b,A.m(this).i("cj<1,2>"))},
gm(a){return J.at(this.a)},
gv(a){return J.cO(this.a)},
gD(a){return this.b.$1(J.kr(this.a))}}
A.b_.prototype={$iw:1}
A.cj.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gl())
return!0}t.a=null
return!1},
gl(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iU:1}
A.M.prototype={
gm(a){return J.at(this.a)},
H(a,b){return this.b.$1(J.jd(this.a,b))}}
A.G.prototype={
gn(a){return new A.aa(J.z(this.a),this.b,this.$ti.i("aa<1>"))}}
A.aa.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iU:1}
A.S.prototype={
sm(a,b){throw A.e(A.ax("Cannot change the length of a fixed-length list"))},
p(a,b){A.ae(a).i("S.E").a(b)
throw A.e(A.ax("Cannot add to a fixed-length list"))}}
A.X.prototype={
gm(a){return J.at(this.a)},
H(a,b){var t=this.a,s=J.J(t)
return s.H(t,s.gm(t)-1-b)}}
A.Z.prototype={$r:"+(1,2)",$s:1}
A.cE.prototype={$r:"+(1,2,3)",$s:2}
A.c7.prototype={}
A.c6.prototype={
a7(a,b,c){var t=A.m(this)
return A.ju(this,t.c,t.y[1],b,c)},
gv(a){return this.gm(this)===0},
q(a){return A.iP(this)},
j(a,b,c){var t=A.m(this)
t.c.a(b)
t.y[1].a(c)
A.kD()},
gu(){return new A.aX(this.ct(),A.m(this).i("aX<E<1,2>>"))},
ct(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gu(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gF(),p=p.gn(p),o=A.m(t),n=o.y[1],o=o.i("E<1,2>")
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
A.ac.prototype={
gm(a){return this.b.length},
gbh(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
M(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbh()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gF(){return new A.bC(this.gbh(),this.$ti.i("bC<1>"))},
gI(){return new A.bC(this.b,this.$ti.i("bC<2>"))}}
A.bC.prototype={
gm(a){return this.a.length},
gv(a){return 0===this.a.length},
gn(a){var t=this.a
return new A.bD(t,t.length,this.$ti.i("bD<1>"))}}
A.bD.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iU:1}
A.c8.prototype={
p(a,b){A.m(this).c.a(b)
A.kE()}}
A.c9.prototype={
gm(a){return this.b},
gv(a){return this.b===0},
gn(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bD(t,t.length,s.$ti.i("bD<1>"))},
B(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.d0.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.aO&&this.a.N(0,b.a)&&A.j6(this)===A.j6(b)},
gJ(a){return A.cp(this.a,A.j6(this),B.i,B.i)},
q(a){var t=B.a.am([A.bb(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+t+">")}}
A.aO.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.mi(A.ij(this.a),this.$ti)}}
A.cr.prototype={}
A.hT.prototype={
a4(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.co.prototype={
q(a){return"Null check operator used on a null value"}}
A.d5.prototype={
q(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.dt.prototype={
q(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.fN.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ag.prototype={
q(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.kb(s==null?"unknown":s)+"'"},
$ib2:1,
gcR(){return this},
$C:"$1",
$R:1,
$D:null}
A.cR.prototype={$C:"$0",$R:0}
A.cS.prototype={$C:"$2",$R:2}
A.dr.prototype={}
A.dp.prototype={
q(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.kb(t)+"'"}}
A.bJ.prototype={
N(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bJ))return!1
return this.$_target===b.$_target&&this.a===b.a},
gJ(a){return(A.k7(this.a)^A.di(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dj(this.a)+"'")}}
A.dm.prototype={
q(a){return"RuntimeError: "+this.a}}
A.b4.prototype={
gm(a){return this.a},
gv(a){return this.a===0},
gF(){return new A.K(this,A.m(this).i("K<1>"))},
gI(){return new A.B(this,A.m(this).i("B<2>"))},
gu(){return new A.O(this,A.m(this).i("O<1,2>"))},
A(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.cz(a)},
cz(a){var t=this.d
if(t==null)return!1
return this.aY(this.bf(t,a),a)>=0},
t(a,b){A.m(this).i("o<1,2>").a(b).M(0,new A.eL(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.cA(b)},
cA(a){var t,s,r=this.d
if(r==null)return null
t=this.bf(r,a)
s=this.aY(t,a)
if(s<0)return null
return t[s].b},
j(a,b,c){var t,s,r=this,q=A.m(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.b9(t==null?r.b=r.aR():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.b9(s==null?r.c=r.aR():s,b,c)}else r.cB(b,c)},
cB(a,b){var t,s,r,q,p=this,o=A.m(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aR()
s=p.bF(a)
r=t[s]
if(r==null)t[s]=[p.aS(a,b)]
else{q=p.aY(r,a)
if(q>=0)r[q].b=b
else r.push(p.aS(a,b))}},
ag(a,b){var t,s,r=this,q=A.m(r)
q.c.a(a)
q.i("2()").a(b)
if(r.A(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
aW(a){var t=this
if(t.a>0){t.b=t.c=t.d=t.e=t.f=null
t.a=0
t.bi()}},
M(a,b){var t,s,r=this
A.m(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.e(A.R(r))
t=t.c}},
b9(a,b,c){var t,s=A.m(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aS(b,c)
else t.b=c},
bi(){this.r=this.r+1&1073741823},
aS(a,b){var t=this,s=A.m(t),r=new A.fI(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.bi()
return r},
bF(a){return J.as(a)&1073741823},
bf(a,b){return a[this.bF(b)]},
aY(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a4(a[s].a,b))return s
return-1},
q(a){return A.iP(this)},
aR(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ijr:1}
A.eL.prototype={
$2(a,b){var t=this.a,s=A.m(t)
t.j(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.m(this.a).i("~(1,2)")}}
A.fI.prototype={}
A.K.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.aB(t,t.r,t.e,this.$ti.i("aB<1>"))},
B(a,b){return this.a.A(b)}}
A.aB.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.R(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iU:1}
A.B.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.Y(t,t.r,t.e,this.$ti.i("Y<1>"))}}
A.Y.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.R(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iU:1}
A.O.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.ai(t,t.r,t.e,this.$ti.i("ai<1,2>"))}}
A.ai.prototype={
gl(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.R(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.E(t.a,t.b,s.$ti.i("E<1,2>"))
s.c=t.c
return!0}},
$iU:1}
A.io.prototype={
$1(a){return this.a(a)},
$S:26}
A.ip.prototype={
$2(a,b){return this.a(a,b)},
$S:63}
A.iq.prototype={
$1(a){return this.a(A.p(a))},
$S:29}
A.b9.prototype={
q(a){return this.bs(!1)},
bs(a){var t,s,r,q,p,o=this.c_(),n=this.aO(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.c(n,r)
p=n[r]
m=a?m+A.jx(p):m+A.H(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
c_(){var t,s=this.$s
while($.i5.length<=s)B.a.p($.i5,null)
t=$.i5[s]
if(t==null){t=this.bV()
B.a.j($.i5,s,t)}return t},
bV(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.jn(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.j(k,r,s[t])}}return A.ak(k,l)}}
A.bX.prototype={
aO(){return[this.a,this.b]},
N(a,b){if(b==null)return!1
return b instanceof A.bX&&this.$s===b.$s&&J.a4(this.a,b.a)&&J.a4(this.b,b.b)},
gJ(a){return A.cp(this.$s,this.a,this.b,B.i)}}
A.bY.prototype={
aO(){return[this.a,this.b,this.c]},
N(a,b){var t=this
if(b==null)return!1
return b instanceof A.bY&&t.$s===b.$s&&J.a4(t.a,b.a)&&J.a4(t.b,b.b)&&J.a4(t.c,b.c)},
gJ(a){var t=this
return A.cp(t.$s,t.a,t.b,t.c)}}
A.bv.prototype={
gK(a){return B.ar},
bv(a,b,c){return new Float64Array(a,b,c)},
$iL:1,
$ibv:1}
A.cm.prototype={
gcg(a){if(((a.$flags|0)&2)!==0)return new A.i9(a.buffer)
else return a.buffer},
c1(a,b,c,d){var t=A.bh(b,0,c,d,null)
throw A.e(t)},
bb(a,b,c,d){if(b>>>0!==b||b>c)this.c1(a,b,c,d)}}
A.i9.prototype={
bv(a,b,c){var t=A.kU(this.a,b,c)
t.$flags=3
return t}}
A.d8.prototype={
gK(a){return B.as},
$iL:1}
A.a8.prototype={
gm(a){return a.length},
ca(a,b,c,d,e){var t,s,r
u.gu.a(d)
t=a.length
this.bb(a,b,t,"start")
this.bb(a,c,t,"end")
if(b>c)throw A.e(A.bh(b,0,c,null,null))
s=c-b
r=d.length
if(r-e<s)throw A.e(A.bT("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaq:1}
A.bg.prototype={
h(a,b){A.A(b)
A.ba(b,a,a.length)
return a[b]},
j(a,b,c){A.V(c)
a.$flags&2&&A.P(a)
A.ba(b,a,a.length)
a[b]=c},
a1(a,b,c,d,e){u.bM.a(d)
a.$flags&2&&A.P(a,5)
if(u.d4.b(d)){this.ca(a,b,c,d,e)
return}this.b8(a,b,c,d,e)},
aH(a,b,c,d){return this.a1(a,b,c,d,0)},
$iw:1,
$ii:1,
$ik:1}
A.cl.prototype={
j(a,b,c){A.A(c)
a.$flags&2&&A.P(a)
A.ba(b,a,a.length)
a[b]=c},
a1(a,b,c,d,e){u.hb.a(d)
a.$flags&2&&A.P(a,5)
this.b8(a,b,c,d,e)},
aH(a,b,c,d){return this.a1(a,b,c,d,0)},
$iw:1,
$ii:1,
$ik:1}
A.d9.prototype={
gK(a){return B.at},
$iL:1}
A.ck.prototype={
gK(a){return B.au},
$iL:1,
$ib0:1}
A.da.prototype={
gK(a){return B.av},
h(a,b){A.A(b)
A.ba(b,a,a.length)
return a[b]},
$iL:1}
A.db.prototype={
gK(a){return B.aw},
h(a,b){A.A(b)
A.ba(b,a,a.length)
return a[b]},
$iL:1}
A.dc.prototype={
gK(a){return B.ax},
h(a,b){A.A(b)
A.ba(b,a,a.length)
return a[b]},
$iL:1}
A.dd.prototype={
gK(a){return B.az},
h(a,b){A.A(b)
A.ba(b,a,a.length)
return a[b]},
$iL:1}
A.de.prototype={
gK(a){return B.aA},
h(a,b){A.A(b)
A.ba(b,a,a.length)
return a[b]},
$iL:1}
A.cn.prototype={
gK(a){return B.aB},
gm(a){return a.length},
h(a,b){A.A(b)
A.ba(b,a,a.length)
return a[b]},
$iL:1}
A.df.prototype={
gK(a){return B.aC},
gm(a){return a.length},
h(a,b){A.A(b)
A.ba(b,a,a.length)
return a[b]},
$iL:1,
$iiV:1}
A.cA.prototype={}
A.cB.prototype={}
A.cC.prototype={}
A.cD.prototype={}
A.aD.prototype={
i(a){return A.cJ(v.typeUniverse,this,a)},
C(a){return A.jP(v.typeUniverse,this,a)}}
A.dw.prototype={}
A.i7.prototype={
q(a){return A.am(this.a,null)}}
A.dv.prototype={
q(a){return this.a}}
A.bZ.prototype={}
A.aE.prototype={
gl(){var t=this.b
return t==null?this.$ti.c.a(t):t},
c8(a,b){var t,s,r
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
p.d=null}r=p.c8(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.jJ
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
p.a=A.jJ
throw o
return!1}if(0>=q.length)return A.c(q,-1)
p.a=q.pop()
n=1
continue}throw A.e(A.bT("sync*"))}return!1},
cW(a){var t,s,r=this
if(a instanceof A.aX){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.p(s,r.a)
r.a=t
return 2}else{r.d=J.z(a)
return 2}},
$iU:1}
A.aX.prototype={
gn(a){return new A.aE(this.a(),this.$ti.i("aE<1>"))}}
A.aW.prototype={
gn(a){var t=this,s=new A.a3(t,t.r,A.m(t).i("a3<1>"))
s.c=t.e
return s},
gm(a){return this.a},
gv(a){return this.a===0},
B(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.L.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.L.a(s[b])!=null}else return this.bX(b)},
bX(a){var t=this.d
if(t==null)return!1
return this.be(t[this.bd(a)],a)>=0},
M(a,b){var t,s,r=this,q=A.m(r)
q.i("~(1)").a(b)
t=r.e
s=r.r
for(q=q.c;t!=null;){b.$1(q.a(t.a))
if(s!==r.r)throw A.e(A.R(r))
t=t.b}},
gD(a){var t=this.e
if(t==null)throw A.e(A.bT("No elements"))
return A.m(this).c.a(t.a)},
p(a,b){var t,s,r=this
A.m(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.bc(t==null?r.b=A.iW():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.bc(s==null?r.c=A.iW():s,b)}else return r.aA(b)},
aA(a){var t,s,r,q=this
A.m(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.iW()
s=q.bd(a)
r=t[s]
if(r==null)t[s]=[q.aK(a)]
else{if(q.be(r,a)>=0)return!1
r.push(q.aK(a))}return!0},
bc(a,b){A.m(this).c.a(b)
if(u.L.a(a[b])!=null)return!1
a[b]=this.aK(b)
return!0},
aK(a){var t=this,s=new A.dz(A.m(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
bd(a){return J.as(a)&1073741823},
be(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a4(a[s].a,b))return s
return-1},
$ijt:1}
A.dz.prototype={}
A.a3.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.e(A.R(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iU:1}
A.fJ.prototype={
$2(a,b){this.a.j(0,this.b.a(a),this.c.a(b))},
$S:55}
A.C.prototype={
gn(a){return new A.Q(a,this.gm(a),A.ae(a).i("Q<C.E>"))},
H(a,b){return this.h(a,b)},
M(a,b){var t,s
A.ae(a).i("~(C.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){b.$1(this.h(a,s))
if(t!==this.gm(a))throw A.e(A.R(a))}},
gv(a){return this.gm(a)===0},
gal(a){return this.gm(a)!==0},
gD(a){if(this.gm(a)===0)throw A.e(A.av())
return this.h(a,0)},
G(a,b){var t,s
A.ae(a).i("q(C.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gm(a))throw A.e(A.R(a))}return!1},
a3(a,b,c){var t=A.ae(a)
return new A.M(a,t.C(c).i("1(C.E)").a(b),t.i("@<C.E>").C(c).i("M<1,2>"))},
O(a,b,c,d){var t,s,r
d.a(b)
A.ae(a).C(d).i("1(1,C.E)").a(c)
t=this.gm(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gm(a))throw A.e(A.R(a))}return s},
p(a,b){var t
A.ae(a).i("C.E").a(b)
t=this.gm(a)
this.sm(a,t+1)
this.j(a,t,b)},
L(a,b){var t,s=A.ae(a)
s.i("b(C.E,C.E)?").a(b)
t=b==null?A.m1():b
A.dn(a,0,this.gm(a)-1,t,s.i("C.E"))},
Z(a){return this.L(a,null)},
bD(a,b,c,d){var t
A.ae(a).i("C.E?").a(d)
A.dk(b,c,this.gm(a))
for(t=b;t<c;++t)this.j(a,t,d)},
a1(a,b,c,d,e){var t,s,r
A.ae(a).i("i<C.E>").a(d)
A.dk(b,c,this.gm(a))
t=c-b
if(t===0)return
A.bR(e,"skipCount")
if(e+t>d.length)throw A.e(A.jl())
if(e<b)for(s=t-1;s>=0;--s){r=e+s
if(!(r<d.length))return A.c(d,r)
this.j(a,b+s,d[r])}else for(s=0;s<t;++s){r=e+s
if(!(r<d.length))return A.c(d,r)
this.j(a,b+s,d[r])}},
aH(a,b,c,d){return this.a1(a,b,c,d,0)},
ah(a,b,c){A.ae(a).i("i<C.E>").a(c)
this.aH(a,b,b+c.length,c)},
q(a){return A.eJ(a,"[","]")},
$iw:1,
$ii:1,
$ik:1}
A.I.prototype={
a7(a,b,c){var t=A.m(this)
return A.ju(this,t.i("I.K"),t.i("I.V"),b,c)},
M(a,b){var t,s,r,q=A.m(this)
q.i("~(I.K,I.V)").a(b)
for(t=this.gF(),t=t.gn(t),q=q.i("I.V");t.k();){s=t.gl()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gu(){return this.gF().a3(0,new A.fL(this),A.m(this).i("E<I.K,I.V>"))},
an(a,b,c,d){var t,s,r,q,p,o=A.m(this)
o.C(c).C(d).i("E<1,2>(I.K,I.V)").a(b)
t=A.j(c,d)
for(s=this.gF(),s=s.gn(s),o=o.i("I.V");s.k();){r=s.gl()
q=this.h(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.j(0,p.a,p.b)}return t},
A(a){return this.gF().B(0,a)},
gm(a){var t=this.gF()
return t.gm(t)},
gv(a){var t=this.gF()
return t.gv(t)},
gI(){return new A.cy(this,A.m(this).i("cy<I.K,I.V>"))},
q(a){return A.iP(this)},
$io:1}
A.fL.prototype={
$1(a){var t=this.a,s=A.m(t)
s.i("I.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("I.V").a(t)
return new A.E(a,t,s.i("E<I.K,I.V>"))},
$S(){return A.m(this.a).i("E<I.K,I.V>(I.K)")}}
A.fM.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.H(a)
s.a=(s.a+=t)+": "
t=A.H(b)
s.a+=t},
$S:24}
A.cy.prototype={
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gD(a){var t=this.a,s=t.gF()
s=t.h(0,s.gD(s))
return s==null?this.$ti.y[1].a(s):s},
gn(a){var t=this.a,s=t.gF()
return new A.cz(s.gn(s),t,this.$ti.i("cz<1,2>"))}}
A.cz.prototype={
k(){var t=this,s=t.a
if(s.k()){t.c=t.b.h(0,s.gl())
return!0}t.c=null
return!1},
gl(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iU:1}
A.cK.prototype={
j(a,b,c){var t=A.m(this)
t.c.a(b)
t.y[1].a(c)
throw A.e(A.ax("Cannot modify unmodifiable map"))}}
A.bu.prototype={
a7(a,b,c){return this.a.a7(0,b,c)},
h(a,b){return this.a.h(0,b)},
j(a,b,c){var t=A.m(this)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
A(a){return this.a.A(a)},
M(a,b){this.a.M(0,A.m(this).i("~(1,2)").a(b))},
gv(a){var t=this.a
return t.gv(t)},
gm(a){var t=this.a
return t.gm(t)},
gF(){return this.a.gF()},
q(a){return this.a.q(0)},
gI(){return this.a.gI()},
gu(){return this.a.gu()},
$io:1}
A.bB.prototype={
a7(a,b,c){return new A.bB(this.a.a7(0,b,c),b.i("@<0>").C(c).i("bB<1,2>"))}}
A.ci.prototype={
gn(a){var t=this
return new A.cx(t,t.c,t.d,t.b,t.$ti.i("cx<1>"))},
gv(a){return this.b===this.c},
gm(a){return(this.c-this.b&this.a.length-1)>>>0},
gD(a){var t,s=this,r=s.b
if(r===s.c)throw A.e(A.av())
t=s.a
if(!(r<t.length))return A.c(t,r)
r=t[r]
return r==null?s.$ti.c.a(r):r},
H(a,b){var t,s,r=this,q=r.gm(0)
if(0>b||b>=q)A.aF(A.eI(b,q,r,null,"index"))
q=r.a
t=q.length
s=(r.b+b&t-1)>>>0
if(!(s>=0&&s<t))return A.c(q,s)
s=q[s]
return s==null?r.$ti.c.a(s):s},
t(a,b){var t,s
this.$ti.i("i<1>").a(b)
for(t=J.z(b.a),s=new A.aa(t,b.b,b.$ti.i("aa<1>"));s.k();)this.aA(t.gl())},
q(a){return A.eJ(this,"{","}")},
aA(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.a.j(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.ao(s*2,null,!1,o.i("1?"))
o=p.a
t=p.b
q=o.length-t
B.a.a1(r,0,q,o,t)
B.a.a1(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.cx.prototype={
gl(){var t=this.e
return t==null?this.$ti.c.a(t):t},
k(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.aF(A.R(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.c(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iU:1}
A.b7.prototype={
gv(a){return this.gm(this)===0},
t(a,b){var t
for(t=J.z(A.m(this).i("i<1>").a(b));t.k();)this.p(0,t.gl())},
cm(a){var t,s,r
for(t=a.a,t=A.dA(t,t.r,A.m(t).c),s=t.$ti.c;t.k();){r=t.d
if(!this.B(0,r==null?s.a(r):r))return!1}return!0},
q(a){return A.eJ(this,"{","}")},
O(a,b,c,d){var t,s
d.a(b)
A.m(this).C(d).i("1(1,2)").a(c)
for(t=this.gn(this),s=b;t.k();)s=c.$2(s,t.gl())
return s},
P(a,b){var t
A.m(this).i("q(1)").a(b)
for(t=this.gn(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
G(a,b){var t
A.m(this).i("q(1)").a(b)
for(t=this.gn(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gD(a){var t=this.gn(this)
if(!t.k())throw A.e(A.av())
return t.gl()},
$iw:1,
$ii:1,
$ibz:1}
A.cF.prototype={}
A.dD.prototype={
p(a,b){this.$ti.c.a(b)
return A.lr()}}
A.aV.prototype={
B(a,b){return this.a.B(0,b)},
gm(a){return this.a.a},
gn(a){var t=this.a
return A.dA(t,t.r,A.m(t).c)}}
A.c_.prototype={}
A.cL.prototype={}
A.dx.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.c4(b):t}},
gm(a){return this.b==null?this.c.a:this.ac().length},
gv(a){return this.gm(0)===0},
gF(){if(this.b==null){var t=this.c
return new A.K(t,A.m(t).i("K<1>"))}return new A.dy(this)},
gI(){var t,s=this
if(s.b==null){t=s.c
return new A.B(t,A.m(t).i("B<2>"))}return A.b5(s.ac(),new A.i0(s),u.N,u.A)},
j(a,b,c){var t,s,r=this
A.p(b)
if(r.b==null)r.c.j(0,b,c)
else if(r.A(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.cd().j(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
M(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.M(0,b)
t=p.ac()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.ic(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.e(A.R(p))}},
ac(){var t=u.bE.a(this.c)
if(t==null)t=this.c=A.h(Object.keys(this.a),u.s)
return t},
cd(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.j(u.N,u.A)
s=o.ac()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.j(0,p,o.h(0,p))}if(q===0)B.a.p(s,"")
else B.a.aW(s)
o.a=o.b=null
return o.c=t},
c4(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.ic(this.a[a])
return this.b[a]=t}}
A.i0.prototype={
$1(a){return this.a.h(0,A.p(a))},
$S:29}
A.dy.prototype={
gm(a){return this.a.gm(0)},
H(a,b){var t=this.a
if(t.b==null)t=t.gF().H(0,b)
else{t=t.ac()
if(!(b>=0&&b<t.length))return A.c(t,b)
t=t[b]}return t},
gn(a){var t=this.a
if(t.b==null){t=t.gF()
t=t.gn(t)}else{t=t.ac()
t=new J.bm(t,t.length,A.t(t).i("bm<1>"))}return t},
B(a,b){return this.a.A(b)}}
A.cT.prototype={}
A.cV.prototype={}
A.ce.prototype={
q(a){var t=A.cX(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.d6.prototype={
q(a){return"Cyclic error in JSON stringify"}}
A.eM.prototype={
co(a,b){var t=A.lU(a,this.gcp().a)
return t},
bC(a,b){var t=A.l8(a,this.gcs().b,null)
return t},
gcs(){return B.ab},
gcp(){return B.aa}}
A.eO.prototype={}
A.eN.prototype={}
A.i2.prototype={
bM(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.l.aw(a,s,r)
s=r+1
p=A.a9(92)
t.a+=p
p=A.a9(117)
t.a+=p
p=A.a9(100)
t.a+=p
p=q>>>8&15
p=A.a9(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.a9(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.a9(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.l.aw(a,s,r)
s=r+1
p=A.a9(92)
t.a+=p
switch(q){case 8:p=A.a9(98)
t.a+=p
break
case 9:p=A.a9(116)
t.a+=p
break
case 10:p=A.a9(110)
t.a+=p
break
case 12:p=A.a9(102)
t.a+=p
break
case 13:p=A.a9(114)
t.a+=p
break
default:p=A.a9(117)
t.a+=p
p=A.a9(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.a9(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.a9(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.l.aw(a,s,r)
s=r+1
p=A.a9(92)
t.a+=p
p=A.a9(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.l.aw(a,s,n)},
aJ(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.e(new A.d6(a,null))}B.a.p(t,a)},
aG(a){var t,s,r,q,p=this
if(p.bL(a))return
p.aJ(a)
try{t=p.b.$1(a)
if(!p.bL(t)){r=A.jq(a,null,p.gbm())
throw A.e(r)}r=p.a
if(0>=r.length)return A.c(r,-1)
r.pop()}catch(q){s=A.jb(q)
r=A.jq(a,s,p.gbm())
throw A.e(r)}},
bL(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.d.q(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.bM(a)
t.a+='"'
return!0}else if(u._.b(a)){r.aJ(a)
r.cP(a)
t=r.a
if(0>=t.length)return A.c(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aJ(a)
s=r.cQ(a)
t=r.a
if(0>=t.length)return A.c(t,-1)
t.pop()
return s}else return!1},
cP(a){var t,s,r=this.c
r.a+="["
t=J.a0(a)
if(t.gal(a)){this.aG(t.h(a,0))
for(s=1;s<t.gm(a);++s){r.a+=","
this.aG(t.h(a,s))}}r.a+="]"},
cQ(a){var t,s,r,q,p,o,n=this,m={}
if(a.gv(a)){n.c.a+="{}"
return!0}t=a.gm(a)*2
s=A.ao(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.M(0,new A.i3(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bM(A.p(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.c(s,o)
n.aG(s[o])}q.a+="}"
return!0}}
A.i3.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.j(t,s.a++,a)
B.a.j(t,s.a++,b)},
$S:24}
A.i1.prototype={
gbm(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.du.prototype={
q(a){return this.ad()},
$ibL:1}
A.T.prototype={}
A.cP.prototype={
q(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.cX(t)
return"Assertion failed"}}
A.ct.prototype={}
A.aY.prototype={
gaM(){return"Invalid argument"+(!this.a?"(s)":"")},
gaL(){return""},
q(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.H(q),o=t.gaM()+r+p
if(!t.a)return o
return o+t.gaL()+": "+A.cX(t.gaZ())},
gaZ(){return this.b}}
A.cq.prototype={
gaZ(){return A.ib(this.b)},
gaM(){return"RangeError"},
gaL(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.H(r):""
else if(r==null)t=": Not greater than or equal to "+A.H(s)
else if(r>s)t=": Not in inclusive range "+A.H(s)+".."+A.H(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.H(s)
return t}}
A.d_.prototype={
gaZ(){return A.A(this.b)},
gaM(){return"RangeError"},
gaL(){if(A.A(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gm(a){return this.f}}
A.cu.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.ds.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.bA.prototype={
q(a){return"Bad state: "+this.a}}
A.cU.prototype={
q(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cX(t)+"."}}
A.cs.prototype={
q(a){return"Stack Overflow"},
$iT:1}
A.hZ.prototype={
q(a){return"Exception: "+this.a}}
A.b1.prototype={
q(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.i.prototype={
a3(a,b,c){var t=A.m(this)
return A.b5(this,t.C(c).i("1(i.E)").a(b),t.i("i.E"),c)},
cO(a,b){var t=A.m(this)
return new A.G(this,t.i("q(i.E)").a(b),t.i("G<i.E>"))},
B(a,b){var t
for(t=this.gn(this);t.k();)if(J.a4(t.gl(),b))return!0
return!1},
V(a,b){var t,s
A.m(this).i("i.E(i.E,i.E)").a(b)
t=this.gn(this)
if(!t.k())throw A.e(A.av())
s=t.gl()
while(t.k())s=b.$2(s,t.gl())
return s},
O(a,b,c,d){var t,s
d.a(b)
A.m(this).C(d).i("1(1,i.E)").a(c)
for(t=this.gn(this),s=b;t.k();)s=c.$2(s,t.gl())
return s},
P(a,b){var t
A.m(this).i("q(i.E)").a(b)
for(t=this.gn(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
am(a,b){var t,s,r=this.gn(this)
if(!r.k())return""
t=J.bc(r.gl())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.bc(r.gl())
while(r.k())}else{s=t
do s=s+b+J.bc(r.gl())
while(r.k())}return s.charCodeAt(0)==0?s:s},
G(a,b){var t
A.m(this).i("q(i.E)").a(b)
for(t=this.gn(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gm(a){var t,s=this.gn(this)
for(t=0;s.k();)++t
return t},
gv(a){return!this.gn(this).k()},
gD(a){var t=this.gn(this)
if(!t.k())throw A.e(A.av())
return t.gl()},
H(a,b){var t,s
A.bR(b,"index")
t=this.gn(this)
for(s=b;t.k();){if(s===0)return t.gl();--s}throw A.e(A.eI(b,b-s,this,null,"index"))},
q(a){return A.kK(this,"(",")")}}
A.E.prototype={
q(a){return"MapEntry("+A.H(this.a)+": "+A.H(this.b)+")"}}
A.bw.prototype={
gJ(a){return A.n.prototype.gJ.call(this,0)},
q(a){return"null"}}
A.n.prototype={$in:1,
N(a,b){return this===b},
gJ(a){return A.di(this)},
q(a){return"Instance of '"+A.dj(this)+"'"},
gK(a){return A.mc(this)},
toString(){return this.q(this)}}
A.bU.prototype={
gm(a){return this.a.length},
q(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$il2:1}
A.a.prototype={
gbB(){var t=this.a,s=this.b
return t*t+s*s},
a5(a,b){return new A.a(this.a+b.a,this.b+b.b)},
W(a,b){return new A.a(this.a-b.a,this.b-b.b)},
bO(a,b){return new A.a(this.a*b,this.b*b)},
b3(a,b){return new A.a(this.a/b,this.b/b)},
N(a,b){if(b==null)return!1
return b instanceof A.a&&this.a===b.a&&this.b===b.b},
gJ(a){return A.cp(this.a,this.b,B.i,B.i)}}
A.ad.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.ad&&this.a===b.a&&this.b===b.b},
gJ(a){return A.cp(this.a,this.b,B.i,B.i)}}
A.l.prototype={
gcL(){return new A.a((this.a+this.c)/2,this.b)},
gcf(){return new A.a((this.a+this.c)/2,this.d)},
gcj(){return new A.a(this.a,(this.b+this.d)/2)},
gbw(){return new A.a(this.c,(this.b+this.d)/2)},
gT(){var t=this
return new A.a((t.a+t.c)/2,(t.b+t.d)/2)},
gv(a){var t=this
return t.c-t.a<=0||t.d-t.b<=0},
gbG(a){var t=this
return isFinite(t.a)&&isFinite(t.b)&&isFinite(t.c)&&isFinite(t.d)},
aI(a){var t=this,s=a.a,r=a.b
return new A.l(t.a+s,t.b+r,t.c+s,t.d+r)},
af(a){var t=this
return new A.l(t.a-a,t.b-a,t.c+a,t.d+a)},
ak(a){var t=this
return new A.l(Math.min(t.a,a.a),Math.min(t.b,a.b),Math.max(t.c,a.c),Math.max(t.d,a.d))},
ap(a){var t=this
u.z.a(a)
return t.a<a.c&&t.c>a.a&&t.b<a.d&&t.d>a.b},
N(a,b){var t=this
if(b==null)return!1
return b instanceof A.l&&t.a===b.a&&t.b===b.b&&t.c===b.c&&t.d===b.d},
gJ(a){var t=this
return A.cp(t.a,t.b,t.c,t.d)}}
A.F.prototype={}
A.a5.prototype={}
A.e6.prototype={
b2(){var t,s,r,q,p,o,n,m,l,k,j=A.j(u.N,u.S)
for(t=this.a,s=t.length,r=this.d,q=0;q<s;++q){p=t[q]
o=r.h(0,p)
o.toString
j.j(0,p,J.at(o))}r=A.t(t)
o=r.i("q(1)").a(new A.eh(j))
n=new A.ci(A.ao(A.kT(null),null,!1,u.dk),u.ha)
n.t(0,new A.G(t,o,r.i("G<1>")))
m=A.h([],u.s)
for(t=this.e;!n.gv(0);){r=n.b
if(r===n.c)A.aF(A.av());++n.d
o=n.a
if(!(r<o.length))return A.c(o,r)
l=o[r]
if(l==null)l=A.p(l)
B.a.j(o,r,null)
n.b=(n.b+1&n.a.length-1)>>>0
B.a.p(m,l)
r=t.h(0,l)
r.toString
r=J.z(r)
while(r.k()){o=r.gl().c
k=j.h(0,o)
k.toString
j.j(0,o,k-1)
if(j.h(0,o)===0)n.aA(o)}}if(m.length!==s)throw A.e(A.x("Ancestry contains a cycle involving "+j.gF().cO(0,new A.ei(j)).am(0,", ")+"."))
return m},
b0(){var t,s,r,q,p,o,n,m,l,k=u.N,j=u.S,i=A.j(k,j)
for(t=this.b2(),s=t.length,r=this.d,q=0;q<t.length;t.length===s||(0,A.u)(t),++q){p=t[q]
o=r.h(0,p)
o.toString
o=J.z(o)
n=1
while(o.k()){m=i.h(0,o.gl().b)
m.toString
l=m+1
if(l>n)n=l}i.j(0,p,n)}return A.ab(i,k,j)},
au(a){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=A.j(j,u.R)
for(t=this.c,s=t.length,r=0;r<s;++r){q=t[r]
i.j(0,q.a,q)}if(!i.A(a))throw A.e(A.x("Unknown group "+a))
p=A.bf(j)
o=A.h([a],u.s)
for(s=A.t(t),n=s.i("q(1)"),m=s.i("G<1>"),l=s.i("d(1)"),s=s.i("al<1,d>"),k=0;k<o.length;++k){p.t(0,i.h(0,o[k]).e)
B.a.t(o,new A.al(new A.G(t,n.a(new A.ec(o,k)),m),l.a(new A.ed()),s))}return A.hN(p,j)},
bN(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.C.a(a)
t=this.c
s=A.t(t)
r=s.i("G<1>")
q=A.r(new A.G(t,s.i("q(1)").a(new A.ee(this,a)),r),r.i("i.E"))
t=A.t(q)
p=new A.M(q,t.i("d(1)").a(new A.ef()),t.i("M<1,d>")).b1(0)
t=A.h([],u.l)
for(s=q.length,r=a.ga2(a),o=u.N,n=u.h,m=0;m<q.length;q.length===s||(0,A.u)(q),++m){l=q[m]
k=l.c
k=p.B(0,k)?k:null
j=l.e
i=j.$ti
i.i("q(1)").a(r)
h=A.cg(o)
h.t(0,new A.G(j,r,i.i("G<1>")))
t.push(new A.a5(l.a,l.b,k,!1,new A.aV(h,n)))}return t},
cw(a){var t,s,r,q,p,o
u.C.a(a)
t=this.a
s=A.t(t)
r=s.i("q(1)").a(a.ga2(a))
q=this.bN(a)
p=this.b
o=A.t(p)
return A.ca(new A.G(p,o.i("q(1)").a(new A.eg(a,B.j)),o.i("G<1>")),q,new A.G(t,r,s.i("G<1>")))}}
A.e7.prototype={
$1(a){return A.p(a).length===0},
$S:0}
A.e8.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.e9.prototype={
$1(a){return u.R.a(a).c===this.a.a},
$S:5}
A.ea.prototype={
$2(a,b){return new A.E(A.p(a),A.ak(u.j.a(b),u.p),u.bz)},
$S:22}
A.eb.prototype={
$2(a,b){return new A.E(A.p(a),A.ak(u.j.a(b),u.p),u.bz)},
$S:22}
A.eh.prototype={
$1(a){return this.a.h(0,A.p(a))===0},
$S:0}
A.ei.prototype={
$1(a){var t=this.a.h(0,A.p(a))
t.toString
return t>0},
$S:0}
A.ec.prototype={
$1(a){var t,s
u.R.a(a)
t=this.a
s=this.b
if(!(s<t.length))return A.c(t,s)
return a.c===t[s]},
$S:5}
A.ed.prototype={
$1(a){return u.R.a(a).a},
$S:23}
A.ee.prototype={
$1(a){var t=this.b
return this.a.au(u.R.a(a).a).G(0,t.ga2(t))},
$S:5}
A.ef.prototype={
$1(a){return u.R.a(a).a},
$S:23}
A.eg.prototype={
$1(a){var t,s
u.p.a(a)
t=a.b
s=this.a.a
return s.B(0,t)&&s.B(0,a.c)&&!this.b.B(0,t)},
$S:6}
A.aM.prototype={
ad(){return"GraphOrientation."+this.b}}
A.be.prototype={
ad(){return"LevelAlignment."+this.b}}
A.fG.prototype={
bS(a,b,c,d,e,f){var t,s,r,q,p,o=this.e,n=!0
if(isFinite(o))if(!(o<0)){o=this.f
o=!isFinite(o)||o<0}else o=n
else o=n
if(o)throw A.e(A.x("Layout spacing must be finite and nonnegative."))
for(o=this.a.a,n=o.length,t=0;t<n;++t){s=o[t]
r=e.h(0,s)
q=!0
if(r!=null){p=r.a
if(isFinite(p)){q=r.b
q=!isFinite(q)||p<0||q<0}}if(q)throw A.e(A.x("Missing or invalid size for "+s+"."))}},
bA(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).a:t.h(0,a).b},
bH(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).b:t.h(0,a).a}}
A.bt.prototype={}
A.fH.prototype={
$2(a,b){var t=u.z
return t.a(a).ak(t.a(b))},
$S:25}
A.a6.prototype={
gaj(){return!1},
ab(a){var t,s,r,q,p,o,n,m,l=a.c,k=l===B.e
if(!(k||l===B.G)||this.gaj())return this.X(a)
t=a.b
l=l===B.c||k?B.c:B.F
s=this.X(A.cf(a.a,a.d,l,a.f,t,a.e))
r=new A.ej(a,s)
l=u.N
k=A.j(l,u.H)
for(q=s.b.gu(),q=q.gn(q);q.k();){p=q.gl()
o=p.a
p=p.b
n=t.h(0,o)
m=p.a
p=p.b
n=r.$1(new A.l(m,p,m+n.a,p+n.b))
k.j(0,o,new A.a(n.a,n.b))}l=A.j(l,u.z)
for(q=s.d.gu(),q=q.gn(q);q.k();){p=q.gl()
l.j(0,p.a,r.$1(p.b))}return A.aw(s.f,s.e,null,l,k,t)}}
A.ej.prototype={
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
n=new A.l(t,m,t+o,m+n)
m=n}else{m=p.a+p.c-r
n=new A.l(m,q,m+o,q+n)
m=n}return m},
$S:3}
A.aI.prototype={
X(a){var t,s,r,q,p=a.a.a,o=a.b,n=o.gI().O(0,0,new A.dZ(),u.V),m=p.length,l=m<2?0:(n+a.e)/(2*Math.sin(3.141592653589793/m)),k=A.j(u.N,u.H)
for(t=l+n/2,s=0;s<m;++s){r=6.283185307179586*s/m-1.5707963267948966
q=o.h(0,p[s])
q.toString
k.j(0,p[s],new A.a(t+l*Math.cos(r)-q.a/2,t+l*Math.sin(r)-q.b/2))}return A.aw(B.m,B.j,null,B.k,k,o)}}
A.dZ.prototype={
$2(a,b){var t,s
A.V(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:14}
A.bK.prototype={
ad(){return"ConstraintAxis."+this.b}}
A.au.prototype={}
A.ff.prototype={}
A.aJ.prototype={
gaj(){return!0},
X(d0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=null,c3="Cyclic ordering constraints",c4=this.a.ab(d0),c5=c4.b,c6=u.N,c7=A.d7(c5,c6,u.H),c8=A.m(c7).i("K<1>"),c9=A.ch(new A.K(c7,c8),c8.i("i.E"))
c8=this.b
t=c8.a
s=A.r(t.gF(),c6)
r=c8.b
q=A.r(r,u.v)
p=c8.c
B.a.t(q,p)
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.u)(q),++n)B.a.t(s,q[n].b)
if(B.a.P(s,c9.ga2(c9))){s=c8.d
s=!isFinite(s)||s<0||t.gI().G(0,new A.e_())}else s=!0
if(s)throw A.e(A.x("Invalid layout constraints"))
for(s=A.m(c9),q=s.i("a3<1>"),s=s.c,o=u.V,m=A.t(p),l=m.i("q(1)"),m=m.i("aa<1>"),c8=c8.d,k=u.cb,j=A.t(r),i=j.i("q(1)"),j=j.i("aa<1>"),n=0;n<2;++n){h=B.x[n]
g=A.j(c6,c6)
for(f=new A.a3(c9,c9.r,q),f.c=c9.e;f.k();){e=f.d
if(e==null)e=s.a(e)
g.j(0,e,e)}d=new A.e5(g)
for(f=i.a(new A.e0(h)),e=B.a.gn(r),f=new A.aa(e,f,j);f.k();){c=e.gl().b
if(c.length===0)continue
for(b=A.t(c),a=b.i("a2<1>"),a0=new A.a2(c,1,c2,a),a0.a9(c,1,c2,b.c),a0=new A.Q(a0,a0.gm(0),a.i("Q<v.E>")),a=a.i("v.E");a0.k();){b=a0.d
g.j(0,d.$1(b==null?a.a(b):b),d.$1(B.a.gD(c)))}}a1=new A.e3(h)
a2=new A.e4(h,d0)
a3=A.j(c6,o)
a4=A.j(c6,o)
for(g=new A.a3(c9,c9.r,q),g.c=c9.e;g.k();){f=g.d
if(f==null)f=s.a(f)
a5=d.$1(f)
a4.ag(a5,new A.e1(a1,c7,f))
a6=t.h(0,f)
if(a6 instanceof A.a){a7=a1.$1(a6)
if(a3.A(a5)){f=a3.h(0,a5)
f.toString
f=Math.abs(f-a7)>1e-7}else f=!1
if(f)throw A.e(A.x("Conflicting pinned alignment"))
a3.j(0,a5,a7)
a4.j(0,a5,a7)}}a8=A.h([],k)
for(g=l.a(new A.e2(h)),f=B.a.gn(p),g=new A.aa(f,g,m);g.k();)for(e=f.gl().b,c=e.length,a9=1;a9<c;++a9){b=a9-1
a=d.$1(e[b])
a0=d.$1(e[a9])
b=a2.$1(e[b])
if(typeof b!=="number")return b.a5()
B.a.p(a8,new A.cE(a,a0,b+c8))}g=A.j(c6,o)
for(f=a4.$ti.i("aB<1>"),e=new A.aB(a4,a4.r,a4.e,f);e.k();){c=e.d
b=a3.h(0,c)
g.j(0,c,b==null?1/0:b)}for(b0=0;b0<=a4.a;++b0){for(e=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===e||(0,A.u)(a8),++b2){c=a8[b2]
b3=c.a
b=g.h(0,c.b)
b.toString
b4=b-c.c
c=g.h(0,b3)
c.toString
if(b4<c-1e-7){g.j(0,b3,b4)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.e(A.x(c3))}for(f=new A.aB(a4,a4.r,a4.e,f);f.k();){e=f.d
c=g.h(0,e)
c.toString
if(!(c<0))if(a3.A(e)){c=a3.h(0,e)
c.toString
b=g.h(0,e)
b.toString
b=c>b+1e-7
c=b}else c=!1
else c=!0
if(c)throw A.e(A.x("Conflicting pinned ordering"))
c=a4.h(0,e)
c.toString
b=g.h(0,e)
b.toString
a4.j(0,e,B.d.ck(c,0,b))}for(b0=0;b0<=a4.a;++b0){for(f=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===f||(0,A.u)(a8),++b2){e=a8[b2]
b5=e.b
c=a4.h(0,e.a)
c.toString
b6=c+e.c
e=a4.h(0,b5)
e.toString
if(e<b6-1e-7){e=g.h(0,b5)
e.toString
if(b6>e+1e-7)throw A.e(A.x("Conflicting ordering constraints"))
a4.j(0,b5,b6)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.e(A.x(c3))}for(g=new A.a3(c9,c9.r,q),g.c=c9.e,f=h===B.q;g.k();){e=g.d
if(e==null)e=s.a(e)
c=c7.h(0,e)
c.toString
b=a4.h(0,d.$1(e))
b.toString
c7.j(0,e,f?new A.a(b,c.b):new A.a(c.a,b))}}b7=A.j(c6,u.z)
for(c6=c4.d.gu(),c6=c6.gn(c6),c8=d0.a,t=d0.b;c6.k();){s=c6.gl()
for(r=s.a,q=c8.au(r).a,p=A.m(q),o=new A.a3(q,q.r,p.i("a3<1>")),o.c=q.e,p=p.c,b8=c2,b9=b8;o.k();){q=o.d
if(q==null)q=p.a(q)
m=c5.h(0,q)
m.toString
l=t.h(0,q)
k=m.a
m=m.b
c0=new A.l(k,m,k+l.a,m+l.b)
l=c7.h(0,q)
l.toString
q=t.h(0,q)
m=l.a
l=l.b
c1=new A.l(m,l,m+q.a,l+q.b)
b9=b9==null?c2:b9.ak(c0)
if(b9==null)b9=c0
b8=b8==null?c2:b8.ak(c1)
if(b8==null)b8=c1}if(b9!=null&&b8!=null){q=b8.a
p=b9.a
s=s.b
b7.j(0,r,new A.l(q-(p-s.a),b8.b-(b9.b-s.b),b8.c+(s.c-b9.c),b8.d+(s.d-b9.d)))}}return A.aw(c4.f,c4.e,c2,b7,c7,t)}}
A.e_.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
if(isFinite(t)){s=a.b
t=!isFinite(s)||t<0||s<0}else t=!0
return t},
$S:1}
A.e5.prototype={
$1(a){var t,s
for(t=this.a;t.h(0,a)!==a;a=s){s=t.h(0,a)
s.toString}return a},
$S:28}
A.e0.prototype={
$1(a){return u.v.a(a).a===this.a},
$S:30}
A.e3.prototype={
$1(a){return this.a===B.q?a.a:a.b},
$S:7}
A.e4.prototype={
$1(a){var t=this.b.b
return this.a===B.q?t.h(0,a).a:t.h(0,a).b},
$S:4}
A.e1.prototype={
$0(){var t=this.b.h(0,this.c)
t.toString
return this.a.$1(t)},
$S:54}
A.e2.prototype={
$1(a){return u.v.a(a).a===this.a},
$S:30}
A.aK.prototype={
X(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c0.c,c2=!0
if(isFinite(c1))if(!(c1<0))if(!(c1>2)){t=c0.a
if(t>=0)if(t<=1e4){c2=c0.b
c2=!isFinite(c2)||c2<=0}}if(c2)throw A.e(A.x("Invalid force-layout settings"))
c2=c3.a
t=c2.a
s=A.h(t.slice(0),A.t(t))
B.a.Z(s)
r=s.length
t=u.N
q=u.H
p=A.j(t,q)
for(o=c0.b,n=0;n<r;n=l){m=n*3.141592653589793*(3-Math.sqrt(5))
l=n+1
k=o*Math.sqrt(l)
if(!(n<s.length))return A.c(s,n)
p.j(0,s[n],new A.a(k*Math.cos(m),k*Math.sin(m)))}c2=c2.b
j=A.h(c2.slice(0),A.t(c2))
B.a.L(j,new A.ek())
for(c2=c0.a,i=o*0.15,h=o*o,g=p.$ti.i("O<1,2>"),f=g.i("i.E"),e=0;e<c2;++e){d=A.j(t,q)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.u)(s),++b){a=s[b]
a0=p.h(0,a)
d.j(0,a,new A.a(-a0.a*0.015,-a0.b*0.015))}if(p.a===0)c=null
else{c=A.r(new A.O(p,g),f)
c=A.jC(c,0)}a1=new A.ep(c)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.u)(s),++b){a=s[b]
a0=d.h(0,a)
a0.toString
a2=p.h(0,a)
a2.toString
a2=a1.cG(a,a2,h,c1)
d.j(0,a,new A.a(a0.a+a2.a,a0.b+a2.b))}for(c=j.length,b=0;b<j.length;j.length===c||(0,A.u)(j),++b){a3=j[b]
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
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.u)(s),++b){a=s[b]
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
b0=new A.h7(o,A.j(u.dL,u.q),A.h([],c1),A.h([],c1))
for(c1=s.length,c2=c3.e,i=c2/2,h=c3.b,b1=0,b2=0,b=0;b<s.length;s.length===c1||(0,A.u)(s),++b){a=s[b]
g=h.h(0,a)
g.toString
f=p.h(0,a)
d=g.a
c=g.b
a0=f.a-d/2
f=f.b-c/2
b3=new A.a(a0,f)
b4=new A.eo(b0,g,c3)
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
b0.p(0,new A.l(g-i,f-i,d,f+c+i))
b1=Math.max(b1,d)}c1=a9.$ti.i("B<2>")
c2=u.V
q=a9.an(0,new A.el(new A.B(a9,c1).O(0,0,new A.em(),c2),new A.B(a9,c1).O(0,0,new A.en(),c2)),t,q)
return A.aw(b2===0?B.m:A.h([""+b2+" nodes adjusted to prevent rectangle overlap"],u.s),B.j,null,B.k,q,h)}}
A.ek.prototype={
$2(a,b){var t=u.p
return B.l.E(t.a(a).a,t.a(b).a)},
$S:19}
A.eo.prototype={
$1(a){var t=this.b,s=a.a,r=a.b
return!this.a.ap(new A.l(s,r,s+t.a,r+t.b).af(this.c.e/2))},
$S:1}
A.em.prototype={
$2(a,b){return Math.min(A.V(a),u.H.a(b).a)},
$S:20}
A.en.prototype={
$2(a,b){return Math.min(A.V(a),u.H.a(b).b)},
$S:20}
A.el.prototype={
$2(a,b){return new A.E(A.p(a),u.H.a(b).W(0,new A.a(this.a,this.b)),u.au)},
$S:21}
A.ep.prototype={
cG(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=A.h([],u.gf),i=this.a
if(i!=null)j.push(i)
for(i=b.a,t=b.b,s=d*d,r=B.z;q=j.length,q!==0;){if(0>=q)return A.c(j,-1)
p=j.pop()
q=p.d
if(q!=null)for(q=J.z(q);q.k();){o=q.gl()
n=o.a
if(n===a)continue
o=o.b
m=i-o.a
o=t-o.b
l=new A.a(m,o)
if(m*m+o*o<0.000001){if(a===n)o=0
else o=a<n?-1:1
l=new A.a(o<0?-0.001:0.001,0)}o=l.a
n=l.b
m=c/(o*o+n*n)
r=new A.a(r.a+o*m,r.b+n*m);++this.b}else{q=p.b
o=i-q.a
q=t-q.b
k=o*o+q*q
n=p.a
m=n.a
if(!(i>=m&&i<=n.c&&t>=n.b&&t<=n.d)){n=Math.max(n.c-m,n.d-n.b)
n=n*n<s*k}else n=!1
if(n){n=c*p.c/k
r=new A.a(r.a+o*n,r.b+q*n);++this.b}else{q=p.e
q.toString
B.a.t(j,q)}}}return r}}
A.cv.prototype={}
A.h7.prototype={
aN(a){return new A.aX(this.c2(a),u.bn)},
c2(a){var t=this
return function(){var s=a
var r=0,q=1,p=[],o,n,m,l,k
return function $async$aN(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=t.a,n=B.d.aC(s.a/o),m=s.c/o,l=s.b/o,o=s.d/o
case 2:if(!(n<=B.d.aC(m))){r=4
break}k=B.d.aC(l)
case 5:if(!(k<=B.d.aC(o))){r=7
break}r=8
return b.b=new A.Z(n,k),1
case 8:case 6:++k
r=5
break
case 7:case 3:++n
r=2
break
case 4:return 0
case 1:return b.c=p.at(-1),3}}}},
bk(a){var t=this.a
return((a.c-a.a)/t+2)*((a.d-a.b)/t+2)>64},
ap(a){var t=this
if(t.bk(a))return B.a.G(t.d,a.gao())
return B.a.G(t.c,a.gao())||t.aN(a).G(0,new A.h8(t,a))},
p(a,b){var t,s,r,q,p,o,n=this
B.a.p(n.d,b)
if(n.bk(b)){B.a.p(n.c,b)
return}for(t=n.aN(b),s=t.$ti,t=new A.aE(t.a(),s.i("aE<1>")),r=n.b,s=s.c,q=u.T;t.k();){p=t.b
if(p==null)p=s.a(p)
o=r.h(0,p)
if(o==null){o=A.h([],q)
r.j(0,p,o)}B.a.p(o,b)}}}
A.h8.prototype={
$1(a){var t=this.a.b.h(0,u.dL.a(a))
if(t==null)t=B.y
return B.a.G(t,this.b.gao())},
$S:51}
A.aL.prototype={
X(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=this.b
if(!isFinite(b0)||b0<0)throw A.e(A.c4(b0,"spouseSpacing",a9))
t=u.N
s=A.j(t,t)
for(r=b1.a,q=r.a,p=q.length,o=0;o<p;++o){n=q[o]
s.j(0,n,n)}m=new A.et(s)
for(l=this.a,k=l.length,o=0;o<l.length;l.length===k||(0,A.u)(l),++o){j=l[o]
i=j.a
h=j.b
if(s.A(i)&&s.A(h))s.j(0,m.$1(h),m.$1(i))}g=A.j(t,u.a)
for(o=0;o<p;++o){n=q[o]
J.c3(g.ag(m.$1(n),new A.eq()),n)}f=A.j(t,u.Y)
for(s=g.$ti,q=s.i("O<1,2>"),p=new A.O(g,q).gn(0),l=b1.c,k=u.V,j=l===B.e;p.k();){e=p.d
d=e.b
c=J.a0(d)
b=c.O(d,0,new A.er(b1),k)
a=c.gm(d)
if(typeof b!=="number")return b.a5()
a0=b+b0*(a-1)
a1=c.O(d,0,new A.es(b1),k)
d=e.a
f.j(0,d,l===B.c||j?new A.ad(a0,a1):new A.ad(a1,a0))}a2=A.h([],u.b)
a3=A.bf(u.fz)
for(r=r.b,p=r.length,o=0;o<p;++o){a4=r[o]
i=m.$1(a4.b)
h=m.$1(a4.c)
if(i!==h&&a3.p(0,new A.Z(i,h)))B.a.p(a2,new A.F(a4.a,i,h,a9,a9,a9,B.f))}r=b1.d
a5=B.ac.ab(A.cf(A.ca(a2,B.r,new A.K(g,s.i("K<1>"))),r,l,b1.f,f,b1.e))
a6=A.j(t,u.H)
for(t=new A.O(g,q).gn(0),s=b1.b,q=a5.b;t.k();){e=t.d
for(p=J.z(e.b),k=e.a,a7=0;p.k();){d=p.gl()
c=f.h(0,k)
c.toString
b=l!==B.c
a8=!b||j?c.b:c.a
c=q.h(0,k)
c.toString
a=(a8-(!b||j?s.h(0,d).b:s.h(0,d).a))*r.c
a=!b||j?new A.a(a7,a):new A.a(a,a7)
a6.j(0,d,new A.a(c.a+a.a,c.b+a.b))
a7+=(!b||j?s.h(0,d).a:s.h(0,d).b)+b0}}return A.aw(a5.e.gm(0)===0?B.m:B.ai,B.j,a9,B.k,a6,s)}}
A.et.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.h(0,s)!==s;s=r){r=t.h(0,s)
r.toString}return s},
$S:28}
A.eq.prototype={
$0(){return A.h([],u.s)},
$S:15}
A.er.prototype={
$2(a,b){return A.V(a)+this.a.bA(A.p(b))},
$S:8}
A.es.prototype={
$2(a,b){return Math.max(A.V(a),this.a.bH(A.p(b)))},
$S:8}
A.aN.prototype={
X(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c
if(!isFinite(g)||g<0)throw A.e(A.c4(g,"padding",null))
g=u.N
t=A.j(g,u.R)
for(s=a.a.c,r=s.length,q=0;q<r;++q){p=s[q]
t.j(0,p.a,p)}s=A.j(g,g)
for(r=t.$ti,o=new A.Y(t,t.r,t.e,r.i("Y<2>"));o.k();){n=o.d
for(m=n.e.a,l=A.m(m),k=new A.a3(m,m.r,l.i("a3<1>")),k.c=m.e,n=n.a,l=l.c;k.k();){m=k.d
s.j(0,m==null?l.a(m):m,n)}}r=r.i("B<2>")
j=A.r(new A.B(t,r),r.i("i.E"))
B.a.L(j,new A.eB(new A.eC(t)))
i=A.j(g,u.e2)
h=new A.eD(this,a,s,t,i)
for(g=j.length,q=0;q<j.length;j.length===g||(0,A.u)(j),++q){t=j[q].a
i.j(0,t,h.$1(t))}return h.$1(null)}}
A.eC.prototype={
$1(a){var t,s,r
for(t=this.a,s=0;r=a.c,r!=null;a=r){++s
r=t.h(0,r)
r.toString}return s},
$S:103}
A.eB.prototype={
$2(a,b){var t,s=u.R
s.a(a)
s.a(b)
s=this.a
t=J.iG(s.$1(b),s.$1(a))
return t===0?B.l.E(a.a,b.a):t},
$S:44}
A.eD.prototype={
$1(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=u.N,a8=A.j(a7,u.C)
for(t=a6.b,s=t.a,r=s.a,q=A.t(r),p=q.i("q(1)").a(new A.eE(a6.c,a9)),r=B.a.gn(r),q=new A.aa(r,p,q.i("aa<1>"));q.k();){p=r.gl()
a8.j(0,p,A.aC([p],a7))}for(r=a6.d,q=A.m(r).i("B<2>"),p=q.i("q(i.E)").a(new A.eF(a9)),r=new A.B(r,q).gn(0),q=new A.aa(r,p,q.i("aa<i.E>"));q.k();){p=r.gl().a
a8.j(0,p,s.au(p))}r=A.j(a7,a7)
for(q=a8.$ti,p=new A.O(a8,q.i("O<1,2>")).gn(0);p.k();){o=p.d
for(n=o.b,n=n.gn(n),m=o.a;n.k();)r.j(0,n.gl(),m)}p=A.j(a7,u.Y)
for(n=q.i("aB<1>"),m=new A.aB(a8,a8.r,a8.e,n),l=t.b,k=a6.e;m.k();){j=m.d
if(k.A(j)){i=k.h(0,j).c
i=new A.ad(i.c-i.a,i.d-i.b)}else{i=l.h(0,j)
i.toString}p.j(0,j,i)}s=s.b
m=A.t(s)
h=A.ca(new A.al(new A.G(s,m.i("q(1)").a(new A.eG(r)),m.i("G<1>")),m.i("F(1)").a(new A.eH(r)),m.i("al<1,F>")),B.r,new A.K(a8,q.i("K<1>")))
s=a9==null
r=a6.a
q=s?r.b:r.a
g=q.ab(A.cf(h,t.d,t.c,t.f,p,t.e))
if(s)f=B.z
else{t=r.c
f=new A.a(t,t)}e=A.j(a7,u.H)
d=A.j(a7,u.z)
t=A.ch(g.e,a7)
a7=A.r(g.f,a7)
for(q=new A.aB(a8,a8.r,a8.e,n),p=g.b,n=g.c,m=n.a,j=n.b,i=f.a,c=f.b;q.k();){b=q.d
a=p.h(0,b)
a0=a.a-m+i
a=a.b-j+c
a1=k.h(0,b)
if(a1 instanceof A.bt){for(b=a1.b.gu(),b=b.gn(b),a2=a1.c,a3=a2.a,a2=a2.b;b.k();){a4=b.gl()
a5=a4.a
a4=a4.b
e.j(0,a5,new A.a(a0+a4.a-a3,a+a4.b-a2))}for(b=a1.d.gu(),b=b.gn(b),a3=a0-a3,a2=a-a2;b.k();){a=b.gl()
d.j(0,a.a,a.b.aI(new A.a(a3,a2)))}t.t(0,a1.e)
B.a.t(a7,a1.f)}else e.j(0,b,new A.a(a0,a))}if(!s){s=2*r.c
d.j(0,a9,new A.l(0,0,0+(n.c-m+s),0+(n.d-j+s)))}return A.aw(a7,t,null,d,e,l)},
$S:47}
A.eE.prototype={
$1(a){return this.a.h(0,A.p(a))==this.b},
$S:0}
A.eF.prototype={
$1(a){return u.R.a(a).c==this.a},
$S:5}
A.eG.prototype={
$1(a){var t,s,r
u.p.a(a)
t=this.a
s=a.b
if(t.A(s)){r=a.c
t=t.A(r)&&t.h(0,s)!=t.h(0,r)}else t=!1
return t},
$S:6}
A.eH.prototype={
$1(a){var t,s
u.p.a(a)
t=this.a
s=t.h(0,a.b)
s.toString
t=t.h(0,a.c)
t.toString
return new A.F(a.a,s,t,null,null,null,B.f)},
$S:48}
A.bs.prototype={
ad(){return"LayerRanking."+this.b}}
A.aA.prototype={
c5(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=u.N,a9=u.S,b0=A.d7(b2.b0(),a8,a9),b1=this.d
if(b1===B.H||b0.a===0)return b0
t=b2.a
s=A.h(t.slice(0),A.t(t))
B.a.L(s,new A.eR(b0))
r=A.j(a8,a9)
for(q=t.length,p=b2.e,o=b2.d,n=u.s,m=0;m<q;++m){l=t[m]
if(r.A(l))continue
k=A.aC([l],a8)
j=A.h([l],n)
i=b0.h(0,l)
i.toString
for(h=i,g=0;g<j.length;++g){f=j[g]
i=b0.h(0,f)
i.toString
h=Math.max(h,i)
i=o.h(0,f)
i.toString
i=A.r(J.aH(i,new A.eS(),a8),a8)
e=p.h(0,f)
e.toString
B.a.t(i,J.aH(e,new A.eT(),a8))
e=i.length
d=0
for(;d<i.length;i.length===e||(0,A.u)(i),++d){c=i[d]
if(k.p(0,c))B.a.p(j,c)}}for(i=k.$ti,e=new A.a3(k,k.r,i.i("a3<1>")),e.c=k.e,i=i.c;e.k();){b=e.d
r.j(0,b==null?i.a(b):b,h)}}a=A.j(a8,a9)
for(a8=A.t(s).i("X<1>"),t=new A.X(s,a8),t=new A.Q(t,t.gm(0),a8.i("Q<v.E>")),q=a8.i("v.E");t.k();){n=t.d
if(n==null)n=q.a(n)
i=p.h(0,n)
i.toString
if(J.cO(i)){i=r.h(0,n)
i.toString}else{i=p.h(0,n)
i.toString
i=J.aH(i,new A.eU(a),a9).V(0,B.C)}a.j(0,n,i)}if(b1===B.I)return a
a0=new A.eX(b2)
b1=a0.$1(a)
t=a0.$1(b0)
if(typeof b1!=="number")return b1.av()
if(typeof t!=="number")return A.bl(t)
a1=b1<t?a:b0
for(a2=0;a2<8;++a2){b1=J.z((a2&1)===0?new A.X(s,a8):s)
a3=!1
while(b1.k()){t=b1.gl()
q=o.h(0,t)
q.toString
n=p.h(0,t)
n.toString
i=J.J(q)
e=J.J(n)
a4=i.gm(q)-e.gm(n)
if(a4===0)continue
a5=i.gv(q)?1:i.a3(q,new A.eV(a1),a9).V(0,B.T)
if(e.gv(n)){q=r.h(0,t)
q.toString
a6=q}else a6=e.a3(n,new A.eW(a1),a9).V(0,B.C)
a7=a4<0?a6:a5
q=a1.h(0,t)
q.toString
if(a4*(a7-q)<0){a1.j(0,t,a7)
a3=!0}}if(!a3)break}return a1},
bW(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="Fixed ranks conflict at ",a2=this.c5(a4),a3=this.e
if(a3.gv(a3))return a2
for(t=a3.gu(),t=t.gn(t);t.k();){s=t.gl()
r=s.a
if(!a2.A(r)||s.b<1)throw A.e(A.x("Invalid fixed rank for "+r))}q=a4.b0()
t=a4.a
p=A.h(t.slice(0),A.t(t))
B.a.L(p,new A.eQ(q))
t=u.N
s=u.S
o=A.j(t,s)
for(r=p.length,n=a4.d,m=0;m<p.length;p.length===r||(0,A.u)(p),++m){l=p[m]
k=n.h(0,l)
k.toString
k=J.z(k)
j=1
while(k.k()){i=o.h(0,k.gl().b)
i.toString
j=Math.max(j,i+1)}h=a3.h(0,l)
k=h==null
if(!k&&h<j)throw A.e(A.x(a1+l))
o.j(0,l,k?j:h)}g=A.j(t,s)
for(r=A.t(p).i("X<1>"),k=new A.X(p,r),k=new A.Q(k,k.gm(0),r.i("Q<v.E>")),i=a4.e,r=r.i("v.E");k.k();){f=k.d
if(f==null)f=r.a(f)
e=a3.h(0,f)
d=i.h(0,f)
d.toString
d=J.z(d)
while(d.k()){c=g.h(0,d.gl().c)
if(c!=null){b=c-1
e=e==null?b:Math.min(e,b)}}if(e!=null){d=o.h(0,f)
d.toString
if(e<d)throw A.e(A.x(a1+f))
g.j(0,f,e)}}a=A.j(t,s)
for(t=p.length,m=0;m<p.length;p.length===t||(0,A.u)(p),++m){l=p[m]
s=o.h(0,l)
s.toString
r=n.h(0,l)
r.toString
r=J.z(r)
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
X(g0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8=this,f9=null
for(t=f8.a,s=f8.b,r=f8.c,q=u.N,p=u.S,o=A.an(["crossingSweeps",t,"maxDummyNodes",s,"crossingRefinementBudget",r],q,p),o=new A.O(o,A.m(o).i("O<1,2>")).gn(0);o.k();){n=o.d
m=n.b
if(m<0)throw A.e(A.c4(m,n.a,"Must be nonnegative"))}l=g0.a
k=A.bf(q)
o=u.s
j=A.h([],o)
for(m=l.a,i=m.length,h=l.e,g=u.aK,f=0;f<i;++f){e=m[f]
if(!k.p(0,e))continue
d=A.h([new A.Z(e,0)],g)
while(d.length!==0){c=B.a.gU(d)
b=c.a
a=c.b
a0=h.h(0,b)
a0.toString
a1=J.J(a0)
if(a===a1.gm(a0)){B.a.p(j,b)
if(0>=d.length)return A.c(d,-1)
d.pop()
continue}B.a.j(d,d.length-1,new A.Z(b,a+1))
if(k.p(0,a1.h(a0,a).c))B.a.p(d,new A.Z(a1.h(a0,a).c,0))}}a2=A.j(q,p)
for(g=u.bJ,a0=new A.X(j,g),a0=new A.Q(a0,a0.gm(0),g.i("Q<v.E>")),a1=l.d,g=g.i("v.E"),a3=0;a0.k();){a4=a0.d
if(a4==null)a4=g.a(a4)
if(a2.A(a4))continue
d=A.h([a4],o)
a2.j(0,a4,a3)
while(a4=d.length,a4!==0){if(0>=a4)return A.c(d,-1)
a4=a1.h(0,d.pop())
a4.toString
a4=J.z(a4)
while(a4.k()){a5=a4.gl().b
if(!a2.A(a5)){a2.j(0,a5,a3)
B.a.p(d,a5)}}}++a3}g=A.j(q,p)
for(a6=0;a6<i;++a6)g.j(0,m[a6],a6)
a0=A.j(q,p)
for(a6=0;a1=j.length,a6<a1;++a6){a4=a1-1-a6
if(!(a4>=0))return A.c(j,a4)
a0.j(0,j[a4],a6)}a7=A.ao(a3,0,!1,p)
a8=A.ao(a3,0,!1,p)
for(a1=l.b,a4=a1.length,f=0;f<a4;++f){a9=a1[f]
a5=a9.b
b0=a2.h(0,a5)
b0.toString
b1=a9.c
if(b0!==a2.h(0,b1))continue
b2=g.h(0,a5)
b2.toString
b3=g.h(0,b1)
b3.toString
if(b2>=b3){if(!(b0<a3))return A.c(a7,b0)
B.a.j(a7,b0,a7[b0]+1)}a5=a0.h(0,a5)
a5.toString
b1=a0.h(0,b1)
b1.toString
if(a5>=b1){if(!(b0<a3))return A.c(a8,b0)
B.a.j(a8,b0,a8[b0]+1)}}a4=A.j(q,p)
for(f=0;f<i;++f){b=m[f]
a5=a2.h(0,b)
a5.toString
if(!(a5<a3))return A.c(a8,a5)
a5=a8[a5]
b0=a2.h(0,b)
b0.toString
if(!(b0<a3))return A.c(a7,b0)
if(a5<a7[b0]){a5=a0.h(0,b)
a5.toString}else{a5=g.h(0,b)
a5.toString}a4.j(0,b,a5)}i=A.t(a1)
g=i.i("q(1)")
a0=i.i("G<1>")
a5=i.i("al<1,d>")
b4=A.ch(new A.al(new A.G(a1,g.a(new A.eZ(a2,a4)),a0),i.i("d(1)").a(new A.f_()),a5),a5.i("i.E"))
b5=A.ca(new A.G(a1,g.a(new A.f0(b4)),a0),B.r,m)
b6=f8.bW(b5)
i=A.r(m,q)
g=u.b
b7=A.h([],g)
b8=A.fK(m,A.t(m).c)
b9=A.h([],o)
for(o=b5.b,m=o.length,c0=0,f=0;f<m;++f){a9=o[f]
a0=a9.c
a1=b6.h(0,a0)
a1.toString
c1=a9.b
a4=b6.h(0,c1)
a4.toString
c2=a1-a4
if(c2<=1||c0+c2-1>s){B.a.p(b7,a9)
if(c2>1)B.a.p(b9,"Long-edge normalization budget reached: "+a9.a)
continue}a1=b6.h(0,c1)
a1.toString
c3=a1+1
for(;;){a1=b6.h(0,a0)
a1.toString
if(!(c3<a1))break
c4=c0+1
b="__rank:"+c0
while(b8.B(0,b))b="_"+b
b8.p(0,b)
B.a.p(i,b)
b6.j(0,b,c3)
B.a.p(b7,new A.F("normalized:"+b7.length,c1,b,f9,f9,f9,B.f));++c3
c1=b
c0=c4}B.a.p(b7,new A.F("normalized:"+b7.length,c1,a0,f9,f9,f9,B.f))}s=A.h([],g)
for(a6=0;a6<b7.length;++a6){o=b7[a6]
s.push(new A.F(""+a6,o.b,o.c,f9,f9,f9,B.f))}c5=A.ca(s,B.r,i)
c6=new A.f6(g0)
c7=new A.fb(g0)
s=u.a
c8=A.j(p,s)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.u)(i),++f){b=i[f]
m=b6.h(0,b)
m.toString
J.c3(c8.ag(m,new A.f1()),b)}o=c8.$ti
m=o.i("K<1>")
c9=A.r(new A.K(c8,m),m.i("i.E"))
B.a.Z(c9)
d0=A.j(p,u.j)
for(m=c5.b,i=m.length,f=0;f<i;++f){a9=m[f]
g=b6.h(0,a9.b)
g.toString
if(b6.h(0,a9.c)===g+1)J.c3(d0.ag(g,new A.f2()),a9)}d1=new A.f7(c8,d0)
d2=d1.$0()
m=A.j(p,s)
for(i=new A.O(c8,o.i("O<1,2>")).gn(0);i.k();){d3=i.d
g=d3.a
a0=A.r(d3.b,q)
m.j(0,g,a0)}for(i=u.V,g=A.t(c9).i("X<1>"),a0=o.i("Y<2>"),o=o.i("ai<1,2>"),d4=m,d5=0;d5<t;++d5){d6=(d5&1)===0
m=A.j(q,p)
for(a1=new A.Y(c8,c8.r,c8.e,a0);a1.k();){a4=a1.d
for(a5=J.J(a4),a6=0;a6<a5.gm(a4);++a6)m.j(0,a5.h(a4,a6),a6)}a1=J.z(d6?c9:new A.X(c9,g))
while(a1.k()){a4=c8.h(0,a1.gl())
a4.toString
d7=new A.fc(d6,c5,m)
a5=A.j(q,i)
for(b0=J.a0(a4),b1=b0.gn(a4);b1.k();){b2=b1.gl()
a5.j(0,b2,d7.$1(b2))}b0.L(a4,new A.f3(a5,m))
for(a6=0;a6<b0.gm(a4);++a6)m.j(0,b0.h(a4,a6),a6)}d8=d1.$0()
if(d8<d2){m=A.j(p,s)
for(a1=new A.ai(c8,c8.r,c8.e,o);a1.k();){d3=a1.d
a4=d3.a
a5=A.r(d3.b,q)
m.j(0,a4,a5)}d4=m
d2=d8}}c8.aW(0)
c8.t(0,d4)
t=A.j(q,p)
for(s=new A.Y(c8,c8.r,c8.e,a0);s.k();){o=s.d
for(m=J.J(o),a6=0;a6<m.gm(o);++a6)t.j(0,m.h(o,a6),a6)}s=c5.e
o=c5.d
d9=r
d5=0
for(;;){if(!(d5<2&&d9>0))break
for(m=c9.length,e0=!1,f=0;f<c9.length;c9.length===m||(0,A.u)(c9),++f){c3=c9[f]
g=c8.h(0,c3)
g.toString
for(a0=J.J(g),a6=0;e1=a6+1,e1<a0.gm(g);a6=e1){e2=a0.h(g,a6)
e3=a0.h(g,e1)
for(a1=[!0,!1],e4=0,e5=!0,e6=0;e6<2;++e6){e7=a1[e6]
if(e7){a4=o.h(0,e2)
a4.toString
e8=a4}else{a4=s.h(0,e2)
a4.toString
e8=a4}if(e7){a4=o.h(0,e3)
a4.toString
e9=a4}else{a4=s.h(0,e3)
a4.toString
e9=a4}for(a4=J.z(e8),a5=J.a0(e9);a4.k();){b0=a4.gl()
f0=e7?b0.b:b0.c
b0=b6.h(0,f0)
b0.toString
if(Math.abs(b0-c3)!==1)continue
for(b0=a5.gn(e9);b0.k();){b1=b0.gl()
f1=e7?b1.b:b1.c
b1=b6.h(0,f1)
b1.toString
if(Math.abs(b1-c3)!==1)continue
if(d9===0){e5=!1
break}--d9
b1=t.h(0,f1)
b1.toString
b2=t.h(0,f0)
b2.toString
e4+=B.b.E(b1,b2)}if(!e5)break}if(!e5)break}if(!e5)break
if(e4<0){a0.j(g,a6,e3)
a0.j(g,e1,e2)
t.j(0,e3,a6)
t.j(0,e2,e1)
d2+=e4
e0=!0}}if(d9===0)break}if(!e0)break;++d5}if(d9===0&&r>0)B.a.p(b9,"Crossing refinement budget reached")
t=A.j(p,i)
for(s=c9.length,p=g0.e,f=0;f<c9.length;c9.length===s||(0,A.u)(c9),++f){c3=c9[f]
o=c8.h(0,c3)
o.toString
o=J.dH(o,0,new A.f4(c6),i)
m=c8.h(0,c3)
m.toString
m=Math.max(0,J.at(m)-1)
if(typeof o!=="number")return o.a5()
t.j(0,c3,o+m*p)}f2=new A.B(t,t.$ti.i("B<2>")).O(0,0,B.v,i)
f3=A.j(q,u.H)
for(s=c9.length,o=g0.f,m=g0.c,g=g0.d.c,a0=m===B.e,f4=0,f5=0,f=0;f<c9.length;c9.length===s||(0,A.u)(c9),++f,f5=c3){c3=c9[f]
f4+=Math.max(0,c3-f5-1)*o
a1=t.h(0,c3)
a1.toString
f6=(f2-a1)/2
a1=c8.h(0,c3)
a1.toString
f7=J.dH(a1,0,new A.f5(c7),i)
a1=c8.h(0,c3)
a1.toString
a1=J.z(a1)
while(a1.k()){a4=a1.gl()
if(h.A(a4)){a5=f4+(f7-A.V(c7.$1(a4)))*g
f3.j(0,a4,m===B.c||a0?new A.a(f6,a5):new A.a(a5,f6))}a4=c6.$1(a4)
if(typeof a4!=="number")return a4.a5()
f6+=a4+p}f4+=f7+o}t=A.r(b9,q)
t.push("Layer crossings: "+d2)
return A.aw(t,b4,f9,B.k,f3,g0.b)}}
A.eR.prototype={
$2(a,b){var t,s
A.p(a)
A.p(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.E(s,t)},
$S:9}
A.eS.prototype={
$1(a){return u.p.a(a).b},
$S:2}
A.eT.prototype={
$1(a){return u.p.a(a).c},
$S:2}
A.eU.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:16}
A.eX.prototype={
$1(a){return B.a.O(this.a.b,0,new A.eY(u.g6.a(a)),u.S)},
$S:62}
A.eY.prototype={
$2(a,b){var t,s
A.A(a)
u.p.a(b)
t=this.a
s=t.h(0,b.c)
s.toString
t=t.h(0,b.b)
t.toString
return a+s-t},
$S:17}
A.eV.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).b)
t.toString
return t+1},
$S:16}
A.eW.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:16}
A.eQ.prototype={
$2(a,b){var t,s
A.p(a)
A.p(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.E(s,t)},
$S:9}
A.eZ.prototype={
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
A.f_.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.f0.prototype={
$1(a){return!this.a.B(0,u.p.a(a).a)},
$S:6}
A.f6.prototype={
$1(a){var t=this.a
return t.a.e.A(a)?t.bA(a):0},
$S:4}
A.fb.prototype={
$1(a){var t=this.a
return t.a.e.A(a)?t.bH(a):0},
$S:4}
A.f1.prototype={
$0(){return A.h([],u.s)},
$S:15}
A.f2.prototype={
$0(){return A.h([],u.b)},
$S:66}
A.f7.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=u.S,d=A.j(u.N,e)
for(t=this.a,s=new A.Y(t,t.r,t.e,A.m(t).i("Y<2>"));s.k();){r=s.d
for(q=J.J(r),p=0;p<q.gm(r);++p)d.j(0,q.h(r,p),p)}for(s=this.b,s=new A.O(s,A.m(s).i("O<1,2>")).gn(0),o=0;s.k();){n=s.d
m=n.a
l=n.b
r=J.a0(l)
r.L(l,new A.f8(d))
q=t.h(0,m+1)
q=q==null?null:J.at(q)
k=A.ao((q==null?0:q)+1,0,!1,e)
j=new A.fa(k)
i=new A.f9(k)
for(h=0,g=0;g<r.gm(l);g=f){f=g+1
for(;;){if(!(f<r.gm(l)&&r.h(l,f).b===r.h(l,g).b))break;++f}for(p=g;p<f;++p){q=d.h(0,r.h(l,p).c)
q.toString
q=j.$1(q)
if(typeof q!=="number")return A.bl(q)
o+=h-q}for(p=g;p<f;++p){q=d.h(0,r.h(l,p).c)
q.toString
i.$1(q)}h+=f-g}}return o},
$S:69}
A.f8.prototype={
$2(a,b){var t,s=u.p
s.a(a)
s.a(b)
s=this.a
t=s.h(0,a.b)
t.toString
s=s.h(0,b.b)
s.toString
return B.b.E(t,s)},
$S:19}
A.fa.prototype={
$1(a){var t,s,r,q
for(t=a+1,s=this.a,r=s.length,q=0;t>0;t-=(t&-t)>>>0){if(!(t<r))return A.c(s,t)
q+=s[t]}return q},
$S:70}
A.f9.prototype={
$1(a){var t,s,r
for(t=a+1,s=this.a,r=s.length;t<r;t+=(t&-t)>>>0){if(!(t>=0))return A.c(s,t)
B.a.j(s,t,s[t]+1)}},
$S:75}
A.fc.prototype={
$1(a){var t,s=this,r=s.a,q=s.b
if(r){q=q.d.h(0,a)
q.toString}else{q=q.e.h(0,a)
q.toString}t=J.aH(q,new A.fd(r),u.N).b1(0)
if(t.a===0){r=s.c.h(0,a)
r.toString
return r}return t.O(0,0,new A.fe(s.c),u.V)/t.a},
$S:4}
A.fd.prototype={
$1(a){u.p.a(a)
return this.a?a.b:a.c},
$S:2}
A.fe.prototype={
$2(a,b){var t
A.V(a)
t=this.a.h(0,A.p(b))
t.toString
return a+t},
$S:8}
A.f3.prototype={
$2(a,b){var t,s,r
A.p(a)
A.p(b)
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
$S:9}
A.f4.prototype={
$2(a,b){var t
A.V(a)
t=this.a.$1(A.p(b))
if(typeof t!=="number")return A.bl(t)
return a+t},
$S:8}
A.f5.prototype={
$2(a,b){return Math.max(A.V(a),A.ii(this.a.$1(A.p(b))))},
$S:8}
A.aQ.prototype={
X(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this.a
if(!isFinite(b3))throw A.e(A.c4(b3,"startAngle",null))
t=b4.a
if(t.d.gI().G(0,new A.hc()))throw A.e(A.x("RadialTreeLayout requires a forest."))
s=t.b2()
if(s.length===0)return A.aw(B.m,B.j,null,B.k,B.aj,b4.b)
r=u.N
q=u.S
p=A.j(r,q)
for(o=A.t(s),n=o.i("X<1>"),m=new A.X(s,n),m=new A.Q(m,m.gm(0),n.i("Q<v.E>")),l=t.e,n=n.i("v.E");m.k();){k=m.d
if(k==null)k=n.a(k)
j=l.h(0,k)
j.toString
p.j(0,k,Math.max(1,A.ii(J.dH(j,0,new A.hd(p),q))))}n=o.i("G<1>")
i=A.r(new A.G(s,o.i("q(1)").a(new A.he(b4)),n),n.i("i.E"))
h=B.a.O(i,0,new A.hf(p),q)
g=A.j(r,u.a6)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.u)(i),++f){e=i[f]
n=p.h(0,e)
n.toString
d=6.283185307179586*n/h
g.j(0,e,new A.Z(b3,d))
b3+=d}c=t.b0()
b=A.j(q,u.a)
for(t=s.length,f=0;f<s.length;s.length===t||(0,A.u)(s),++f){e=s[f]
a=g.h(0,e)
a0=a.a
q=l.h(0,e)
q.toString
q=J.z(q)
o=a.b
while(q.k()){n=q.gl().c
m=p.h(0,n)
m.toString
k=p.h(0,e)
k.toString
d=o*m/k
g.j(0,n,new A.Z(a0,d))
a0+=d}q=c.h(0,e)
q.toString
J.c3(b.ag(q,new A.hg()),e)}a0=new A.hb(g)
t=b4.b
q=u.V
a1=t.gI().O(0,0,new A.hh(),q)
o=u.H
a2=A.j(r,o)
n=b.$ti.i("K<1>")
m=A.r(new A.K(b,n),n.i("i.E"))
B.a.Z(m)
l=m.length
k=a1+b4.f
j=a1+b4.e
a3=0
f=0
for(;f<m.length;m.length===l||(0,A.u)(m),++f){a4=m[f]
a5=b.h(0,a4)
a5.toString
a6=J.a0(a5)
a6.L(a5,new A.hi(a0))
a7=new A.K(b,n).gn(0)
if(!a7.k())A.aF(A.av())
if(a4!==a7.gl())a3+=k
if(a6.gm(a5)>1){for(a8=6.283185307179586,a9=0;a9<a6.gm(a5);a9=b0){b0=a9+1
if(b0<a6.gm(a5))b1=a0.$1(a6.h(a5,b0))
else{b2=a0.$1(a6.gD(a5))
if(typeof b2!=="number")return b2.a5()
b1=b2+6.283185307179586}b2=a0.$1(a6.h(a5,a9))
if(typeof b2!=="number")return A.bl(b2)
a8=Math.min(a8,b1-b2)}a3=Math.max(a3,j/(2*Math.sin(a8/2)))}for(a5=a6.gn(a5);a5.k();){a6=a5.gl()
b2=t.h(0,a6)
b2.toString
a2.j(0,a6,new A.a(a3*Math.cos(a0.$1(a6))-b2.a/2,a3*Math.sin(a0.$1(a6))-b2.b/2))}}n=a2.$ti.i("B<2>")
m=n.i("f(i.E)")
l=n.i("i.E")
return A.aw(B.m,B.j,null,B.k,a2.an(0,new A.hj(A.b5(new A.B(a2,n),m.a(new A.hk()),l,q).V(0,B.o),A.b5(new A.B(a2,n),m.a(new A.hl()),l,q).V(0,B.o)),r,o),t)}}
A.hc.prototype={
$1(a){return J.at(u.j.a(a))>1},
$S:27}
A.hd.prototype={
$2(a,b){var t
A.A(a)
t=this.a.h(0,u.p.a(b).c)
t.toString
return a+t},
$S:17}
A.he.prototype={
$1(a){var t=this.a.a.d.h(0,A.p(a))
t.toString
return J.cO(t)},
$S:0}
A.hf.prototype={
$2(a,b){var t
A.A(a)
t=this.a.h(0,A.p(b))
t.toString
return a+t},
$S:41}
A.hg.prototype={
$0(){return A.h([],u.s)},
$S:15}
A.hb.prototype={
$1(a){var t=this.a
return t.h(0,a).a+t.h(0,a).b/2},
$S:4}
A.hh.prototype={
$2(a,b){var t,s
A.V(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:14}
A.hi.prototype={
$2(a,b){var t
A.p(a)
A.p(b)
t=this.a
return J.iG(t.$1(a),t.$1(b))},
$S:9}
A.hk.prototype={
$1(a){return u.H.a(a).a},
$S:7}
A.hl.prototype={
$1(a){return u.H.a(a).b},
$S:7}
A.hj.prototype={
$2(a,b){return new A.E(A.p(a),u.H.a(b).W(0,new A.a(this.a,this.b)),u.au)},
$S:21}
A.aR.prototype={
gaj(){return!0},
X(a){var t,s,r,q,p,o,n,m=this.a.ab(a),l=a.c,k=new A.hn(this,l===B.c||l===B.e,m)
l=u.N
t=A.j(l,u.H)
for(s=m.b.gu(),s=s.gn(s),r=a.b;s.k();){q=s.gl()
p=q.a
q=q.b
o=r.h(0,p)
n=q.a
q=q.b
o=k.$1(new A.l(n,q,n+o.a,q+o.b))
t.j(0,p,new A.a(o.a,o.b))}l=A.j(l,u.z)
for(s=m.d.gu(),s=s.gn(s);s.k();){q=s.gl()
l.j(0,q.a,k.$1(q.b))}return A.aw(m.f,m.e,null,l,t,r)}}
A.hn.prototype={
$1(a){var t=this,s=t.b,r=t.a,q=s?r.c:r.b,p=s?r.b:r.c
if(q){s=t.c.c
s=s.a+s.c-a.c}else s=a.a
if(p){r=t.c.c
r=r.b+r.d-a.d}else r=a.b
return new A.l(s,r,s+(a.c-a.a),r+(a.d-a.b))},
$S:3}
A.aS.prototype={
gaj(){return!0},
X(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6={},a7=a5.b,a8=!0
if(a7.gm(0)!==0){t=a9.a.a
if(a7.P(0,B.a.ga2(t)))if(B.a.P(t,a5.c.gbx())){a8=a5.d
a8=a8!=null&&!a7.a.B(0,a8)}}if(a8)throw A.e(A.x("Invalid regional layout selection or positions"))
a8=a5.c
if(a8.gI().G(0,new A.hs()))throw A.e(A.x("Invalid fixed positions"))
for(t=a9.a,s=t.c,r=s.length,q=a7.ga2(a7),p=0;p<r;++p){o=s[p].a
n=t.au(o)
if(n.G(0,q)&&!a7.cm(n))throw A.e(A.x("Region splits container "+o))}s=a9.b
r=a9.e
m=a5.a.ab(A.cf(t.cw(a7),a9.d,a9.c,a9.f,s,r))
l=new A.hp(a5,a9)
k=l.$1(a8)
q=m.b
j=l.$1(q)
o=a5.d
i=o==null
if(i)h=new A.a(k.a,k.b).W(0,new A.a(j.a,j.b))
else{g=a8.h(0,o)
g.toString
o=q.h(0,o)
o.toString
h=g.W(0,o)}a6.a=h
o=A.h([],u.T)
for(t=t.a,g=t.length,a7=a7.a,p=0;p<g;++p){f=t[p]
if(!a7.B(0,f)){e=a8.h(0,f)
e.toString
d=s.h(0,f)
c=e.a
e=e.b
o.push(new A.l(c-r,e-r,c+d.a+r,e+d.b+r))}}b=new A.hz(a5,m,a9,o)
if(!b.$1(a6.a)){if(!i)throw A.e(A.bT("Anchored region conflicts with fixed nodes"))
a7=u.V
a=A.aC([a6.a.a],a7)
a0=A.aC([a6.a.b],a7)
for(t=o.length,i=j.c,g=j.a,e=u.n,d=j.d,c=j.b,p=0;p<o.length;o.length===t||(0,A.u)(o),++p){a1=o[p]
a.t(0,A.h([a1.a-i,a1.c-g],e))
a0.t(0,A.h([a1.b-d,a1.d-c],e))}a2=A.r(a,a.$ti.c)
B.a.L(a2,new A.ht(a6))
a3=A.r(a0,a0.$ti.c)
B.a.L(a3,new A.hu(a6))
a7=A.h([new A.a(B.a.O(o,k.c,new A.hv(),a7)-g+r,k.b-c)],u.g)
for(t=A.iT(a2,0,A.j3(32,"count",u.S),A.t(a2).c),r=t.$ti,t=new A.Q(t,t.gm(0),r.i("Q<v.E>")),o=A.t(a3),i=o.c,o=o.i("a2<1>"),g=o.i("Q<v.E>"),e=o.i("v.E"),r=r.i("v.E");t.k();){d=t.d
if(d==null)d=r.a(d)
c=new A.a2(a3,0,32,o)
c.a9(a3,0,32,i)
c=new A.Q(c,c.gm(0),g)
while(c.k()){a4=c.d
a7.push(new A.a(d,a4==null?e.a(a4):a4))}}B.a.L(a7,new A.hw(a6))
a6.a=B.a.cu(a7,b,new A.hx())}a7=u.N
a8=A.d7(a8,a7,u.H)
for(t=q.gu(),t=t.gn(t);t.k();){r=t.gl()
q=r.a
r=r.b
o=a6.a
a8.j(0,q,new A.a(r.a+o.a,r.b+o.b))}t=A.ch(m.e,a7)
r=a5.f
q=r.$ti
t.t(0,new A.G(r,q.i("q(1)").a(new A.hy(a5,a9)),q.i("G<1>")))
a7=A.d7(a5.e,a7,u.z)
for(r=m.d.gu(),r=r.gn(r);r.k();){q=r.gl()
a7.j(0,q.a,q.b.aI(a6.a))}return A.aw(m.f,t,null,a7,a8,s)}}
A.hs.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.hp.prototype={
$1(a){var t=this.a.b,s=t.$ti
return new A.b_(t,s.i("l(1)").a(new A.hq(u.fK.a(a),this.b)),s.i("b_<1,l>")).V(0,new A.hr())},
$S:42}
A.hq.prototype={
$1(a){var t,s,r
A.p(a)
t=this.a.h(0,a)
t.toString
s=this.b.b.h(0,a)
r=t.a
t=t.b
return new A.l(r,t,r+s.a,t+s.b)},
$S:43}
A.hr.prototype={
$2(a,b){var t=u.z
return t.a(a).ak(t.a(b))},
$S:25}
A.hz.prototype={
$1(a){var t=this
return t.a.b.P(0,new A.hA(t.b,t.c,u.H.a(a),t.d))},
$S:1}
A.hA.prototype={
$1(a){var t,s,r,q=this
A.p(a)
t=q.a.b.h(0,a)
t.toString
s=q.b.b.h(0,a)
r=t.a
t=t.b
return!B.a.G(q.d,new A.l(r,t,r+s.a,t+s.b).aI(q.c).gao())},
$S:0}
A.ht.prototype={
$2(a,b){var t
A.V(a)
A.V(b)
t=this.a.a.a
return B.d.E(Math.abs(a-t),Math.abs(b-t))},
$S:12}
A.hu.prototype={
$2(a,b){var t
A.V(a)
A.V(b)
t=this.a.a.b
return B.d.E(Math.abs(a-t),Math.abs(b-t))},
$S:12}
A.hv.prototype={
$2(a,b){return Math.max(A.V(a),u.z.a(b).c)},
$S:45}
A.hw.prototype={
$2(a,b){var t=u.H
t.a(a)
t.a(b)
t=this.a.a
return B.d.E(a.W(0,t).gbB(),b.W(0,t).gbB())},
$S:46}
A.hx.prototype={
$0(){return A.aF(A.bT("No free regional placement"))},
$S:40}
A.hy.prototype={
$1(a){return B.a.G(this.b.a.b,new A.ho(this.a,A.p(a)))},
$S:0}
A.ho.prototype={
$1(a){var t
u.p.a(a)
if(a.a===this.b){t=this.a.b.a
t=!t.B(0,a.b)||!t.B(0,a.c)}else t=!1
return t},
$S:6}
A.bx.prototype={
cN(){var t=this
if(B.a.G(A.h([t.a,t.b,t.c,t.d],u.n),new A.hL()))throw A.e(A.x("Reservations must be finite and nonnegative"))}}
A.hL.prototype={
$1(a){A.V(a)
return!isFinite(a)||a<0},
$S:13}
A.bS.prototype={
ad(){return"RoutingSpaceConflict."+this.b}}
A.aT.prototype={
gaj(){return!0},
X(b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=b4.b,b6=!0
if(isFinite(b5))if(!(b5<0)){b5=b4.c
b5=!isFinite(b5)||b5<0}else b5=b6
else b5=b6
if(b5)throw A.e(A.x("Invalid routing space settings"))
b5=b7.a
b6=b5.a
t=A.fK(b6,A.t(b6).c)
s=b5.b
r=A.t(s)
q=new A.M(s,r.i("d(1)").a(new A.hC()),r.i("M<1,d>")).b1(0)
s=b4.d
if(!s.gF().P(0,t.ga2(t))||!b4.e.gF().P(0,q.ga2(q)))throw A.e(A.x("Unknown routing reservation owner"))
for(r=s.gI(),r=r.gn(r);r.k();)r.gl().cN()
for(r=b4.e.gI(),r=r.gn(r);r.k();)for(p=J.z(r.gl());p.k();){o=p.gl()
n=o.a
if(isFinite(n)){o=o.b
o=!isFinite(o)||n<0||o<0}else o=!0
if(o)throw A.e(A.x("Invalid reserved label size"))}r=b7.c
p=r!==B.c
m=!p||r===B.e
o=u.N
l=A.j(o,u.W)
k=A.j(o,u.Y)
for(n=b6.length,j=b7.b,i=b5.d,h=b5.e,g=b4.c,f=r===B.e,e=0;e<n;++e){d=b6[e]
c=s.h(0,d)
if(c==null)c=B.ap
b=new A.hH(b4,m)
a=i.h(0,d)
a.toString
a0=h.h(0,d)
a0.toString
a1=J.a0(a)
a2=b.$1(a1.a3(a,new A.hD(),o))
a3=J.a0(a0)
a4=b.$1(a3.a3(a0,new A.hE(),o))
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
l.j(0,d,new A.bx(b,a0,a,a1))
a6=j.h(0,d)
k.j(0,d,new A.ad(a6.a+b+a,a6.b+a0+a1))}a7=b4.a.ab(A.cf(b5,b7.d,r,b7.f,k,b7.e))
b5=A.j(o,u.H)
for(b6=a7.b,s=b6.gu(),s=s.gn(s);s.k();){r=s.gl()
p=r.a
r=r.b
b5.j(0,p,new A.a(r.a+l.h(0,p).a,r.b+l.h(0,p).b))}s=u.s
a8=A.h([],s)
r=b6.gF()
a9=A.r(r,A.m(r).i("i.E"))
B.a.L(a9,new A.hF(a7))
b0=A.h([],s)
for(s=a9.length,r=u.bB,e=0;e<a9.length;a9.length===s||(0,A.u)(a9),++e){d=a9[e]
p=b6.h(0,d)
p.toString
n=k.h(0,d)
i=p.a
p=p.b
b1=new A.l(i,p,i+n.a,p+n.b)
n=r.a(new A.hG(a7,k,b1))
b0.$flags&1&&A.P(b0,16)
B.a.c6(b0,n,!0)
for(p=b0.length,b2=0;b2<b0.length;b0.length===p||(0,A.u)(b0),++b2){b3=b0[b2]
n=b6.h(0,b3)
n.toString
i=k.h(0,b3)
h=n.a
n=n.b
if(b1.ap(new A.l(h,n,h+i.a,n+i.b)))B.a.p(a8,b3+"/"+d)}B.a.p(b0,d)}if(a8.length!==0&&b4.f===B.S)throw A.e(A.bT("Placement violates reserved routing space: "+B.a.cI(a8,8).am(0,", ")))
b6=A.r(a7.f,o)
s=a8.length
if(s!==0)b6.push(""+s+" routing envelopes overlap")
return A.aw(b6,a7.e,null,a7.d,b5,j)}}
A.hC.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hH.prototype={
$1(a){var t,s,r,q,p,o,n,m,l
u.cs.a(a)
for(t=a.$ti,s=new A.Q(a,a.gm(0),t.i("Q<v.E>")),r=this.a,q=this.b,p=u.V,o=r.e,t=t.i("v.E"),n=0;s.k();){m=s.d
l=o.h(0,m==null?t.a(m):m)
if(l==null)l=B.ah
n=Math.max(n,J.dH(l,0,new A.hI(r,q),p))}return r.b+n/2},
$S:49}
A.hI.prototype={
$2(a,b){A.V(a)
u.Y.a(b)
return a+(this.b?b.b:b.a)+this.a.c},
$S:14}
A.hD.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hE.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hF.prototype={
$2(a,b){var t
A.p(a)
A.p(b)
t=this.a.b
return B.d.E(t.h(0,a).a,t.h(0,b).a)},
$S:9}
A.hG.prototype={
$1(a){var t
A.p(a)
t=this.a.b.h(0,a)
t.toString
return t.a+this.b.h(0,a).a<=this.c.a},
$S:0}
A.aU.prototype={
X(c6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this.a
if(c5<1)throw A.e(A.c4(c5,"leafColumns","Must be positive"))
t=c6.a
s=t.d
if(s.gI().G(0,new A.hO()))throw A.e(A.x("TreeLayout requires at most one parent per node."))
r=t.b2()
q=u.N
p=u.S
o=A.j(q,p)
n=u.V
m=A.j(q,n)
l=A.j(q,u.a0)
for(k=A.t(r),j=k.i("X<1>"),i=new A.X(r,j),i=new A.Q(i,i.gm(0),j.i("Q<v.E>")),h=c6.b,g=c6.c,f=c6.e,e=t.e,j=j.i("v.E"),d=g===B.e;i.k();){c=i.d
if(c==null)c=j.a(c)
b=e.h(0,c)
b.toString
b=J.aH(b,new A.hP(),q)
a=A.r(b,b.$ti.i("v.E"))
a0=A.j(q,n)
if(a.length!==0&&B.a.P(a,new A.hQ(t))){b=a.length
a1=Math.min(c5,b)
a2=B.d.ci(b/a1)
a3=A.ao(a1,0,!1,n)
for(a4=0;a4<a.length;++a4){b=B.b.R(a4,a1)
if(!(b>=0&&b<a1))return A.c(a3,b)
a5=a3[b]
a6=a[a4]
a6=g===B.c||d?h.h(0,a6).a:h.h(0,a6).b
B.a.j(a3,b,Math.max(a5,a6))}for(a7=0,a8=0;a8<a2;){for(b=a8*a1,++a8,a9=0,b0=0;b0<a1;++b0){a4=b+b0
a5=a.length
if(a4<a5){if(!(a4>=0))return A.c(a,a4)
a0.j(0,a[a4],a9)
if(!(a4<a.length))return A.c(a,a4)
o.j(0,a[a4],a8)}a9+=a3[b0]+f}a7=a9-f}}else{for(b=a.length,a7=0,b1=0;a5=a.length,b1<a5;a.length===b||(0,A.u)(a),++b1){b2=a[b1]
a0.j(0,b2,a7)
o.j(0,b2,1)
a5=m.h(0,b2)
a5.toString
a7+=a5+f}if(a5!==0)a7-=f}b=g===B.c||d?h.h(0,c).a:h.h(0,c).b
b3=Math.max(b,a7)
l.j(0,c,a0.an(0,new A.hR((b3-a7)/2),q,n))
m.j(0,c,b3)}b4=A.j(q,n)
for(c5=k.i("q(1)").a(new A.hS(t)),j=B.a.gn(r),k=new A.aa(j,c5,k.i("aa<1>")),b5=0;k.k();){c5=j.gl()
b4.j(0,c5,b5)
c5=m.h(0,c5)
c5.toString
b5+=c5+f}b6=A.j(q,p)
b7=A.j(p,n)
for(c5=r.length,k=u.p,b1=0;b1<r.length;r.length===c5||(0,A.u)(r),++b1){b8=r[b1]
j=s.h(0,b8)
j.toString
j=A.jm(j,k)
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
c5=b7.$ti.i("K<1>")
c5=A.r(new A.K(b7,c5),c5.i("i.E"))
B.a.Z(c5)
s=c5.length
p=c6.f
c2=0
b1=0
for(;b1<c5.length;c5.length===s||(0,A.u)(c5),++b1){c0=c5[b1]
c1.j(0,c0,c2)
n=b7.h(0,c0)
n.toString
c2+=n+p}c3=A.j(q,u.H)
for(c5=r.length,s=c6.d,b1=0;b1<r.length;r.length===c5||(0,A.u)(r),++b1){b8=r[b1]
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
for(p=l.h(0,b8),p=new A.ai(p,p.r,p.e,A.m(p).i("ai<1,2>"));p.k();){c4=p.d
b4.j(0,c4.a,q+c4.b)}}return A.aw(B.m,B.j,null,B.k,c3,h)}}
A.hO.prototype={
$1(a){return J.at(u.j.a(a))>1},
$S:27}
A.hP.prototype={
$1(a){return u.p.a(a).c},
$S:2}
A.hQ.prototype={
$1(a){var t=this.a.e.h(0,A.p(a))
t.toString
return J.cO(t)},
$S:0}
A.hR.prototype={
$2(a,b){return new A.E(A.p(a),A.V(b)+this.a,u.fm)},
$S:50}
A.hS.prototype={
$1(a){var t=this.a.d.h(0,A.p(a))
t.toString
return J.cO(t)},
$S:0}
A.iA.prototype={
$1(a){var t,s
A.p(a)
t=this.a
s=this.b
if(t.h(0,a).length>s){t=t.h(0,a)
if(!(s<t.length))return A.c(t,s)
s=t[s].N(0,this.c)
t=s}else t=!1
return t},
$S:0}
A.iB.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gT().b<t.b:a.gT().a<t.a},
$S:11}
A.iC.prototype={
$1(a){var t,s,r=this
A.p(a)
t=A.h([r.a,r.b],u.g)
s=A.r(r.c,u.z)
B.a.t(s,r.d.h(0,a).c)
return A.az(t,s)},
$S:0}
A.iD.prototype={
$1(a){var t,s,r=this
A.p(a)
if(r.a.h(0,a).b){t=r.b.h(0,a)
t.toString
s=A.r(r.c,u.z)
B.a.t(s,r.d.h(0,a).c)
t=A.az(t,s)}else t=!1
return t},
$S:0}
A.iI.prototype={}
A.dJ.prototype={}
A.dK.prototype={
bJ(d1,d2,d3,d4,d5,d6,d7,d8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0=this
u.fv.a(d8)
u.fK.a(d7)
u.q.a(d1)
u.w.a(d2)
t=d0.a
s=!0
if(isFinite(t))if(!(t<0)){s=d0.b
if(s!=null)s=!isFinite(s)||s<0||s>1
else s=!1
s=s||d8.gv(d8)}if(s)throw A.e(A.x("Invalid branch routing request"))
r=d3===B.c||d3===B.e
if(d8.gI().P(0,new A.dM(r,d5))){q=new A.dR(r)
p=new A.dW(q)
t=q.$1(d4)
s=p.$1(d5)
o=u.N
n=A.j(o,u.z)
for(m=d8.gu(),m=m.gn(m);m.k();){l=m.gl()
n.j(0,l.a,p.$1(l.b))}m=u.H
l=A.j(o,m)
for(k=d7.gu(),k=k.gn(k);k.k();){j=k.gl()
l.j(0,j.a,q.$1(j.b))}k=A.t(d1)
j=k.i("M<1,l>")
k=A.r(new A.M(d1,k.i("l(1)").a(p),j),j.i("v.E"))
j=A.t(d2)
i=j.i("M<1,k<a>>")
j=A.r(new A.M(d2,j.i("k<a>(1)").a(new A.dN(q)),i),i.i("v.E"))
h=d0.bJ(k,j,d3,t,s,d6,l,n)
t=h.a
s=A.t(t)
n=s.i("M<1,a>")
t=A.r(new A.M(t,s.i("a(1)").a(q),n),n.i("v.E"))
s=h.b
n=A.t(s)
l=n.i("M<1,a>")
s=A.r(new A.M(s,n.i("a(1)").a(q),l),l.i("v.E"))
n=u.i
l=A.j(o,n)
for(k=h.c.gu(),k=k.gn(k);k.k();){j=k.gl()
i=j.a
j=J.aH(j.b,q,m)
j=A.r(j,j.$ti.i("v.E"))
l.j(0,i,j)}o=A.j(o,n)
for(n=h.d.gu(),n=n.gn(n);n.k();){k=n.gl()
j=k.a
k=J.aH(k.b,q,m)
k=A.r(k,k.$ti.i("v.E"))
o.j(0,j,k)}return A.iJ(h.e,l,s,o,t)}g=new A.dP(r)
f=new A.dS(r)
e=new A.dV(r)
d=new A.dT(r)
c=new A.dQ(r)
s=u.N
o=u.H
n=A.j(s,o)
for(m=d8.gu(),m=m.gn(m);m.k();){l=m.gl()
k=l.a
j=d7.h(0,k)
if(j==null){l=l.b
j=l.a
i=l.b
l=r?new A.a((j+l.c)/2,i):new A.a(j,(i+l.d)/2)}else l=j
n.j(0,k,l)}m=f.$1(d4)
l=c.$1(d5)
b=Math.max(A.ii(m),A.ii(l))
l=n.$ti.i("B<2>")
m=u.V
k=l.i("f(i.E)")
j=l.i("i.E")
a=A.b5(new A.B(n,l),k.a(f),j,m).V(0,B.o)
a0=Math.min(t,Math.max(0,a-b)/2)
a1=b+a0
a2=a-a0
i=a2>=a1
if(i&&d0.b!=null){a3=d0.b
a3.toString
a4=a1+(a2-a1)*a3}else a4=a1
a3=u.n
a5=A.h([g.$1(d4)],a3)
k.a(g)
B.a.t(a5,A.b5(new A.B(n,l),g,j,m))
a6=B.a.V(a5,B.o)
a5=A.h([g.$1(d4)],a3)
B.a.t(a5,A.b5(new A.B(n,l),g,j,m))
a7=B.a.V(a5,B.v)
a8=new A.dL(d1)
a9=new A.dU(a8,d4,e,g,a6,a7)
b0=A.aC([a4],m)
if(i&&!a9.$1(a4)){b0.t(0,A.h([a1,a2],a3))
for(m=d1.length,b1=0;b1<d1.length;d1.length===m||(0,A.u)(d1),++b1){p=d1[b1]
l=d.$1(p)
if(typeof l!=="number")return l.W()
k=c.$1(p)
if(typeof k!=="number")return k.a5()
k=[l-t,k+t]
b2=0
for(;b2<2;++b2){b3=k[b2]
if(b3>=a1&&b3<=a2)b0.p(0,b3)}}}b4=A.r(b0,b0.$ti.c)
B.a.L(b4,new A.dO(a4))
t=b4.length
b1=0
for(;;){if(!(b1<b4.length)){b5=a4
b6=!1
break}b7=b4[b1]
if(a9.$1(b7)){b5=b7
b6=!0
break}b4.length===t||(0,A.u)(b4);++b1}b8=null
if(!b6){t=b4.length
m=d4.a
l=d4.b
k=m+0
j=l+0
i=u.g
b1=0
for(;;){if(!(b1<b4.length)){b6=!1
break}A:{b7=b4[b1]
b9=e.$2(g.$1(d4),b7)
if(!a8.$1(A.h([e.$2(a6,b7),e.$2(a7,b7)],i)))break A
a3=b9.a
a5=b9.b
c0=d6.a6(new A.ah(new A.l(m,l,k,j),new A.l(a3,a5,a3+0,a5+0),d3,!1,!1,0,0,1,0,1,d4,b9,d1,d2,B.f)).a
if(a8.$1(c0)){b8=c0
b5=b7
b6=!0
break}}b4.length===t||(0,A.u)(b4);++b1}}c1=e.$2(g.$1(d4),b5)
c2=b8==null?A.h([d4,c1],u.g):b8
c3=A.h([e.$2(a6,b5),e.$2(a7,b5)],u.g)
t=u.i
c4=A.j(s,t)
c5=A.j(s,t)
c6=A.j(s,u.k)
for(t=d8.gu(),t=t.gn(t);t.k();){s=t.gl()
m=s.a
l=n.h(0,m)
l.toString
c7=e.$2(g.$1(l),b5)
l=c7.a
k=c7.b
c6.j(0,m,new A.ah(new A.l(l,k,l+0,k+0),s.b,d3,!1,!1,0,0,1,0,1,c7,n.h(0,m),d1,d2,B.f))}c8=d6.aq(c6)
for(t=d8.gu(),t=t.gn(t),s=c1.a,m=c1.b,c9=b6;t.k();){l=t.gl().a
k=n.h(0,l)
k.toString
c7=e.$2(g.$1(k),b5)
k=c8.h(0,l).a
c4.j(0,l,k)
j=A.r(c2,o)
if(!(s===c7.a&&m===c7.b))j.push(c7)
i=A.t(k)
a3=new A.a2(k,1,null,i.i("a2<1>"))
a3.a9(k,1,null,i.c)
B.a.t(j,a3)
c5.j(0,l,j)
c9=c9&&a8.$1(k)}return A.iJ(c9,c4,c3,c5,c2)}}
A.dM.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gT().b<t.gT().b:a.gT().a<t.gT().a},
$S:11}
A.dR.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
s=a.b
return this.a?new A.a(t,-s):new A.a(-t,s)},
$S:31}
A.dW.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return A.dl(t.$1(new A.a(a.a,a.b)),t.$1(new A.a(a.c,a.d)))},
$S:3}
A.dN.prototype={
$1(a){var t=J.aH(u.i.a(a),this.a,u.H)
t=A.r(t,t.$ti.i("v.E"))
return t},
$S:52}
A.dP.prototype={
$1(a){u.H.a(a)
return this.a?a.a:a.b},
$S:7}
A.dS.prototype={
$1(a){u.H.a(a)
return this.a?a.b:a.a},
$S:7}
A.dV.prototype={
$2(a,b){return this.a?new A.a(a,b):new A.a(b,a)},
$S:53}
A.dT.prototype={
$1(a){return this.a?a.b:a.a},
$S:32}
A.dQ.prototype={
$1(a){return this.a?a.d:a.c},
$S:32}
A.dL.prototype={
$1(a){return A.az(u.i.a(a),this.a)},
$S:33}
A.dU.prototype={
$1(a){var t=this,s=t.a,r=t.b,q=t.c,p=u.g
return s.$1(A.h([r,q.$2(t.d.$1(r),a)],p))&&s.$1(A.h([q.$2(t.e,a),q.$2(t.f,a)],p))},
$S:13}
A.dO.prototype={
$2(a,b){var t,s
A.V(a)
A.V(b)
t=this.a
s=B.d.E(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.d.E(a,b)},
$S:12}
A.b6.prototype={
ad(){return"PortSide."+this.b}}
A.ah.prototype={
ar(a){var t=this
return new A.ah(t.a,t.b,t.c,t.d,t.e,t.f,t.r,t.w,t.x,t.y,t.z,t.Q,t.as,u.w.a(a),t.ax)}}
A.a7.prototype={}
A.bp.prototype={
gaE(){return 12},
aq(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.D.a(a)
t=A.j(u.N,u.M)
s=A.m(a)
r=A.j1(new A.B(a,s.i("B<2>")))
q=r==null
p=q?A.br(B.p):A.iN(r)
s=s.i("K<1>")
s=A.r(new A.K(a,s),s.i("i.E"))
B.a.Z(s)
o=s.length
n=u.w
m=u.i
l=0
for(;l<s.length;s.length===o||(0,A.u)(s),++l){k=s[l]
j=a.h(0,k)
j.toString
if(q){n.a(p)
i=A.r(j.at,m)
B.a.t(i,p)
j=j.ar(i)}else j=j.ar(p)
h=this.a6(j)
t.j(0,k,h)
p.p(0,h.a)}return t}}
A.dq.prototype={
a8(a){var t,s
if(a.d)return B.O.a8(a)
t=a.z
if(t==null)t=A.id(a,a.a,!0,this.a)
s=a.Q
return new A.Z(t,s==null?A.id(a,a.b,!1,this.a):s)},
a6(a){var t,s
if(a.d)return B.O.a6(a)
t=this.a8(a)
s=A.h([t.a],u.g)
B.a.t(s,a.ax)
s.push(t.b)
return new A.a7(A.ak(s,u.H),!1)}}
A.bQ.prototype={
gaE(){return this.a},
bt(){var t,s=this,r=!0
if(s.at>=0)if(s.ax>=0)if(s.ay>=0)if(s.ch>=0){t=s.a
if(isFinite(t))if(!(t<0))if(s.b>=1){t=s.c
if(isFinite(t))if(!(t<0)){t=s.r
if(isFinite(t))if(!(t<0)){t=s.d
if(isFinite(t))if(!(t<0)){t=s.e
if(isFinite(t))if(!(t<0)){t=s.f
if(isFinite(t))if(!(t<=0)){t=s.w
if(isFinite(t))if(!(t<0)){r=s.x
r=!isFinite(r)||r<=0}}}}}}}}if(r)throw A.e(A.x("Invalid routing settings"))},
aq(b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=u.D
b8.a(b9)
b7.bt()
if(b7.Q||!b7.as)return b7.c0(b9,b7.b7(b9))
t=A.j(u.d6,u.S)
for(s=A.m(b9),r=new A.Y(b9,b9.r,b9.e,s.i("Y<2>"));r.k();){q=r.d
p=new A.Z(q.a,q.b)
q=t.h(0,p)
t.j(0,p,(q==null?0:q)+1)}r=u.N
q=u.M
o=A.j(r,q)
for(n=[!0,!1],m=b7.a,l=u.T,k=u.z,j=u.E,i=u.H,h=s.i("K<1>"),g=h.i("i.E"),f=u.b7,e=0;e<2;++e){d=n[e]
c=A.j(f,b8)
b=A.r(new A.K(b9,h),g)
B.a.Z(b)
a=b.length
a0=0
for(;a0<b.length;b.length===a||(0,A.u)(b),++a0){a1=b[a0]
a2=b9.h(0,a1)
a2.toString
a3=!0
if(!o.A(a1)){a4=a2.a
a5=a2.b
a6=t.h(0,new A.Z(a4,a5))
a6.toString
if(a6<=1)if(a2.ax.length===0)if(!a2.d)if(!a2.e){a3=a2.c
a3=(a3===B.c||a3===B.e?(a5.b+a5.d)/2<(a4.b+a4.d)/2:(a5.a+a5.c)/2<(a4.a+a4.c)/2)||a2.z!=null||a2.Q!=null}}if(a3)continue
a3=d?a2.b:a2.a
c.ag(new A.Z(a3,a2.c),new A.h1()).j(0,a1,a2)}for(b=new A.Y(c,c.r,c.e,c.$ti.i("Y<2>"));b.k();){a=b.d
if(a.gm(a)<2)continue
a2=a.gI()
a2=a2.gD(a2).c
a7=a2===B.c||a2===B.e
a8=new A.h3(a7)
a2=A.j(r,j)
for(a3=a.gu(),a3=a3.gn(a3);a3.k();){a4=a3.gl()
a5=a4.a
a4=a4.b
a6=a4.a
a6=a8.$1(a7?new A.a((a6.a+a6.c)/2,a6.d):new A.a(a6.c,(a6.b+a6.d)/2))
a4=a4.b
a2.j(0,a5,new A.Z(a6,a8.$1(a7?new A.a((a4.a+a4.c)/2,a4.b):new A.a(a4.a,(a4.b+a4.d)/2))))}a3=A.bf(k)
for(a=a.gI(),a=a.gn(a);a.k();){a4=a.gl()
for(a5=A.h([a4.a,a4.b],l),B.a.t(a5,a4.as),a4=a5.length,a0=0;a0<a5.length;a5.length===a4||(0,A.u)(a5),++a0)a3.p(0,a5[a0])}a=a3.$ti
a4=a.i("b_<1,l>")
a=A.r(new A.b_(a3,a.i("l(1)").a(new A.h4(a7)),a4),a4.i("i.E"))
a9=A.mm(m,a2,a)
if(a9!=null)for(a=new A.ai(a9,a9.r,a9.e,A.m(a9).i("ai<1,2>"));a.k();){b0=a.d
a2=b0.a
a3=J.aH(b0.b,a8,i)
a3=A.r(a3,a3.$ti.i("v.E"))
b1=A.aj(b7.aB(a3),!1,i)
b1.$flags=3
o.j(0,a2,new A.a7(b1,!0))}}}b2=A.j1(new A.B(b9,s.i("B<2>")))
b8=o.$ti
n=b8.i("B<2>")
m=u.i
n=A.b5(new A.B(o,n),n.i("k<a>(i.E)").a(new A.h2()),n.i("i.E"),m)
b3=A.r(n,A.m(n).i("i.E"))
if(b2==null)b4=null
else{b4=A.iN(b2)
B.a.M(u.x.a(b3),b4.gaU(b4))}n=A.j(r,u.k)
for(s=new A.O(b9,s.i("O<1,2>")).gn(0),l=b4==null,k=u.w;s.k();){b0=s.d
j=b0.a
if(!o.A(j)){i=b0.b
if(l){k.a(b3)
f=A.r(i.at,m)
B.a.t(f,b3)
i=i.ar(f)}else i=i.ar(b4)
n.j(0,j,i)}}b8=b8.i("K<1>")
b5=A.ch(new A.K(o,b8),b8.i("i.E"))
o.t(0,b7.b7(n))
b6=b7.bg(b9,o,b5)
q=A.j(r,q)
b8=A.r(new A.K(b9,h),g)
B.a.Z(b8)
s=b8.length
e=0
for(;e<b8.length;b8.length===s||(0,A.u)(b8),++e){a1=b8[e]
r=b6.h(0,a1)
r.toString
q.j(0,a1,r)}return q},
bg(b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this
u.D.a(b7)
u.aB.a(b8)
u.C.a(b9)
if(b7.a>b6.ay||b6.at===0||b6.ax===0)return b8
t=A.m(b7)
s=A.j1(new A.B(b7,t.i("B<2>")))
if(s==null){r=u.i
q=A.bf(r)
for(p=new A.Y(b7,b7.r,b7.e,t.i("Y<2>"));p.k();)for(o=J.z(p.d.at);o.k();)q.p(0,r.a(o.gl()))
s=A.br(q)}n=s.d+s.x
m=new A.fP()
r=m.$1(new A.B(b8,A.m(b8).i("B<2>")))
if(typeof r!=="number")return A.bl(r)
q=b6.ch
if(n+r>q)return b8
r=u.N
l=A.d7(b8,r,u.M)
p=A.m(l)
o=p.i("K<1>")
k=A.r(new A.K(l,o),o.i("i.E"))
r=A.j(r,u.S)
for(o=s.b,j=s.e,i=0;i<k.length;++i)r.j(0,k[i],o+j.length+i)
h=A.h([],u.B)
for(i=0;i<o+j.length;++i)h.push(s.b4(i))
for(o=new A.Y(l,l.r,l.e,p.i("Y<2>"));o.k();){j=o.d.a
g=new A.by(A.ie(j))
g.az(j)
h.push(g)}f=new A.hB(b6.f,b6.c,b6.d,b6.e,b6.r,h)
o=m.$1(new A.B(l,p.i("B<2>")))
if(typeof o!=="number")return A.bl(o)
e=n+o
t=t.i("K<1>")
d=A.r(new A.K(b7,t),t.i("i.E"))
B.a.Z(d)
for(t=b6.at,o=u.x,p=p.i("ai<1,2>"),j=u.t,g=b6.ax,c=u.i,b=A.t(d).i("X<1>"),a=0,a0=0;a0<t;++a0){a1=J.z((a0&1)===0?new A.X(d,b):d)
a2=!1
while(a1.k()){a3=a1.gl()
if(b9.B(0,a3))continue
a4=a+1
if(a>=g)return l
a5=l.h(0,a3)
a5.toString
a6=r.h(0,a3)
a6.toString
a7=a5.a
a8=f.bI(a6,a7)
a5=a5.b
if(a5){a9=b7.h(0,a3)
a9.toString
a9=a8<=b6.bY(a9)+1e-7}else a9=!1
if(a9){a=a4
continue}a9=b7.h(0,a3)
a9.toString
b0=b7.h(0,a3).at
b0=A.iN(b0 instanceof A.aP?b0:A.br(b0))
b1=A.h([],j)
for(b2=new A.ai(l,l.r,l.e,p);b2.k();){b3=b2.d
if(b3.a!==a3)b1.push(b3.b.a)}B.a.M(o.a(b1),b0.gaU(b0))
b4=b6.a6(a9.ar(b0))
if(!b4.b){a=a4
continue}a9=b4.a
b5=e+Math.max(0,a9.length-1)-Math.max(0,a7.length-1)
if(b5>q){a=a4
continue}if(!a5||f.bI(a6,a9)<a8-1e-7){l.j(0,a3,b4)
c.a(a9)
a3=new A.by(A.ie(a9))
a3.az(a9)
B.a.j(h,a6,a3)
e=b5
a2=!0}a=a4}if(!a2)break}return l},
c0(a,b){return this.bg(a,b,B.j)},
bY(a){var t,s,r,q,p,o,n
if(a.d||a.ax.length!==0)return-1/0
t=this.a8(a)
s=t.a
r=t.b
q=r.W(0,s)
p=q.a
o=q.b
n=Math.abs(p)+Math.abs(o)
if(p===0||o===0)return n
p=a.c
p=A.cN(s,a.a,p,!0).a===0===(A.cN(r,a.b,p,!1).a===0)?2:1
return n+p*this.c},
a8(a){var t,s,r,q,p=this,o=a.ax
if(o.length!==0){t=B.a.gD(o)
s=B.a.gU(o)
o=a.c
return new A.Z(p.a8(new A.ah(a.a,A.hm(t,0,0),o,!1,!1,0,a.r,a.w,0,1,a.z,t,B.y,B.p,B.f)).a,p.a8(new A.ah(A.hm(s,0,0),a.b,o,!1,!1,0,0,1,a.x,a.y,s,a.Q,B.y,B.p,B.f)).b)}if(a.d){o=a.z
if(o==null)o=A.ig(a.a,p.z)
r=a.Q
if(r==null){switch(p.z.a){case 1:r=B.A
break
case 3:r=B.Q
break
case 0:r=B.R
break
case 2:r=B.u
break
default:r=null}r=A.ig(a.a,r)}return new A.Z(o,r)}q=p.y
if(q==null){o=a.c
q=o===B.c||o===B.e?B.u:B.A}o=a.z
if(o==null){o=a.a
o=a.e?A.ig(o,q):A.id(a,o,!0,p.Q)}r=a.Q
if(r==null){r=a.b
r=a.e?A.ig(r,q):A.id(a,r,!1,p.Q)}return new A.Z(o,r)},
a6(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null
b0.bt()
t=b2.ax
if(t.length!==0){if(B.a.G(t,new A.h5()))throw A.e(A.x("Invalid waypoints"))
s=A.h([],u.g)
for(r=b2.c,q=b2.r,p=b2.w,o=b2.x,n=b2.y,m=b2.a,l=b2.b,k=u.T,j=b2.as,i=b2.at,h=b2.z,g=b2.Q,f=!0,e=0;d=t.length,e<=d;++e){if(e===0)c=b1
else{b=e-1
if(!(b>=0))return A.c(t,b)
c=t[b]}if(e===d)a=b1
else{if(!(e<d))return A.c(t,e)
a=t[e]}d=c==null
if(d)b=m
else{b=c.a
a0=c.b
a0=new A.l(b,a0,b+0,a0+0)
b=a0}a0=a==null
if(a0)a1=l
else{a1=a.a
a2=a.b
a2=new A.l(a1,a2,a1+0,a2+0)
a1=a2}d=d?h:c
a0=a0?g:a
a2=A.h([m,l],k)
B.a.t(a2,j)
a3=b0.a6(new A.ah(b,a1,r,!1,!1,0,q,p,o,n,d,a0,a2,i,B.f))
f=f&&a3.b
d=a3.a
if(!(s.length===0)){b=A.t(d)
a0=new A.a2(d,1,b1,b.i("a2<1>"))
a0.a9(d,1,b1,b.c)
d=a0}B.a.t(s,d)}return new A.a7(A.ak(s,u.H),f)}t=b2.f*b0.w
if(b2.d){a4=b0.x+t
a5=b2.a
a6=b0.a8(b2)
c=a6.a
a=a6.b
switch(b0.z.a){case 1:t=a5.c+a4
r=a5.d+a4
r=A.h([new A.a(t,c.b),new A.a(t,r),new A.a(a.a,r)],u.g)
t=r
break
case 3:t=a5.d+a4
r=a5.a-a4
r=A.h([new A.a(c.a,t),new A.a(r,t),new A.a(r,a.b)],u.g)
t=r
break
case 0:t=a5.a-a4
r=a5.b-a4
r=A.h([new A.a(t,c.b),new A.a(t,r),new A.a(a.a,r)],u.g)
t=r
break
case 2:t=a5.b-a4
r=a5.c+a4
r=A.h([new A.a(c.a,t),new A.a(r,t),new A.a(r,a.b)],u.g)
t=r
break
default:t=b1}r=A.h([c],u.g)
B.a.t(r,t)
r.push(a)
q=b2.c
a7=A.cN(c,a5,q,!0)
a8=A.cN(a,a5,q,!1)
q=new A.h6()
p=!1
if(q.$2(B.a.gD(t).W(0,c),a7))if(q.$2(B.a.gU(t).W(0,a),a8)){t=A.h([a5],u.T)
B.a.t(t,b2.as)
t=A.az(r,t)}else t=p
else t=p
if(t)return new A.a7(A.ak(r,u.H),!0)
t=A.h([a5],u.T)
r=b2.at
r=r instanceof A.aP?r:A.br(r)
return b0.bo(c,a,a7,a8,a4,t,b2.as,r)}a9=b0.a8(b2)
c=a9.a
a=a9.b
r=b2.a
q=b2.c
a7=A.cN(c,r,q,!0)
p=b2.b
a8=A.cN(a,p,q,!1)
q=A.h([],u.T)
if(!r.gv(0))q.push(r)
if(!p.gv(0))q.push(p)
r=b2.at
r=r instanceof A.aP?r:A.br(r)
return b0.bo(c,a,a7,a8,b0.a+t,q,b2.as,r)},
bo(b4,b5,b6,b7,b8,b9,c0,c1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=u.q
b3.a(b9)
b3.a(c0)
b3=b2.a
t=A.dl(b4,b5).af(b2.gbq()*4+b3*2+2)
s=A.r(b9,u.z)
for(r=c0.length,q=0;q<c0.length;c0.length===r||(0,A.u)(c0),++q){p=c0[q]
if(!p.ap(t))o=!(isFinite(p.a)&&isFinite(p.b)&&isFinite(p.c)&&isFinite(p.d))
else o=!0
if(o)s.push(p)}n=new A.fW(b9,c0)
for(b3=A.aC([b3,b3/2,b3/4,Math.min(2,b3),0],u.V),b3=A.dA(b3,b3.r,b3.$ti.c),r=u.g,o=b2.b,m=b7.a,l=-m,k=b7.b,j=-k,i=A.t(s),h=i.i("l(1)"),i=i.i("M<1,l>"),g=i.i("v.E"),f=b5.a,e=b4.a,d=f-e,c=b5.b,b=b4.b,a=c-b,a=d*d+a*a,d=b6.a,a0=b6.b,a1=b3.$ti.c;b3.k();){a2=b3.d
if(a2==null)a2=a1.a(a2)
a3=Math.min(Math.sqrt(a)/3,Math.min(b8,Math.max(1,a2+1)))
a4=new A.a(e+d*a3,b+a0*a3)
a5=new A.a(f+m*a3,c+k*a3)
if(!A.az(A.h([b4,a4],r),s)||!A.az(A.h([a5,b5],r),s))continue
a6=A.r(new A.M(s,h.a(new A.fS(a2)),i),g)
a7=new A.dB(o)
a8=b2.bp(a4,a5,a6,new A.fT(n,a2),c1,a7,new A.a(l,j),b6)
if(a8==null)a8=c1.gm(0)===0||!a7.b?null:b2.bp(a4,a5,a6,new A.fU(n,a2),A.br(B.p),new A.dB(o),new A.a(l,j),b6)
if(a8==null)continue
a2=A.h([b4],r)
B.a.t(a2,a8)
a2.push(b5)
a9=b2.aB(a2)
b0=B.a.P(a9,new A.fV(t))
if(A.az(a9,s))a2=b0||A.az(a9,c0)
else a2=!1
if(a2){b1=A.aj(a9,!1,u.H)
b1.$flags=3
return new A.a7(b1,!0)}}return new A.a7(A.ak(A.h([b4,b5],r),u.H),!1)},
aB(a){var t,s,r,q,p,o,n,m,l,k
u.i.a(a)
t=A.h([],u.g)
for(s=J.z(a);s.k();){r=s.gl()
if(t.length!==0){q=B.a.gU(t)
q=q.a===r.a&&q.b===r.b}else q=!1
if(q)continue
for(q=r.a,p=r.b;o=t.length,o>1;){n=t[o-2]
m=B.a.gU(t)
o=n.a
l=m.a
if(!(o===l&&l===q)){k=m.b
k=n.b===k&&k===p}else k=!0
if(k){k=m.b
k=(l-o)*(q-l)+(k-n.b)*(p-k)>=0
o=k}else o=!1
if(o){if(0>=t.length)return A.c(t,-1)
t.pop()}else break}B.a.p(t,r)}return t},
gbq(){return Math.max(32,Math.max(this.a*2,this.f*3))},
gbn(){var t=this
return new A.eP(t.f,t.e,t.d,t.r)},
bp(b3,b4,b5,b6,b7,b8,b9,c0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null
u.q.a(b5)
u.cm.a(b6)
for(t=b5.length,s=0;s<b5.length;b5.length===t||(0,A.u)(b5),++s){r=new A.h0(b5[s])
if(r.$1(b3)||r.$1(b4))return b2}t=A.h([],u.t)
r=b3.a
q=b4.a
if(r===q||b3.b===b4.b)t.push(A.h([b3,b4],u.g))
p=b3.b
o=u.g
t.push(A.h([b3,new A.a(q,p),b4],o))
n=b4.b
t.push(A.h([b3,new A.a(r,n),b4],o))
m=b1.gbn()
for(l=t.length,k=b1.c,j=b2,i=1/0,s=0;s<t.length;t.length===l||(0,A.u)(t),++s){h=b1.aB(t[s])
if(h.length<2||!A.az(h,b5))continue
g=new A.fZ()
if(1>=h.length)return A.c(h,1)
f=h[1]
e=h[0]
e=g.$2(new A.a(f.a-e.a,f.b-e.b),c0)
if(typeof e!=="number")return e.av()
if(!(e<0)){f=B.a.gU(h)
e=h.length
d=e-2
if(!(d>=0))return A.c(h,d)
d=h[d]
d=g.$2(new A.a(f.a-d.a,f.b-d.b),b9)
if(typeof d!=="number")return d.av()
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
if(!(e<d))return A.c(h,e)
e=h[e]
if(!(a<d))return A.c(h,a)
c+=b7.bz(e,h[a],b3,b4,m)}if(c===0)return h
a1=b+c+(f-2)*k
if(a1<i){i=a1
j=h}}a2=r/2+q/2
a3=p/2+n/2
for(t=[A.h([b3,new A.a(r,a3),new A.a(q,a3),b4],o),A.h([b3,new A.a(a2,p),new A.a(a2,n),b4],o)],k=Math.abs(r-q)+Math.abs(p-n)+2*k,a4=i,s=0;s<2;++s){h=b1.aB(t[s])
if(h.length!==4||!A.az(h,b5))continue
g=new A.h_()
if(1>=h.length)return A.c(h,1)
o=h[1]
o=g.$2(new A.a(o.a-r,o.b-p),c0)
if(typeof o!=="number")return o.av()
if(!(o<0)){if(2>=h.length)return A.c(h,2)
o=h[2]
o=g.$2(new A.a(q-o.a,n-o.b),b9)
if(typeof o!=="number")return o.av()
o=o<0}else o=!0
if(o)continue
for(c=0,a=1;a<h.length;++a)c+=b7.bz(h[a-1],h[a],b3,b4,m)
a1=k+c
if(c===0&&a1<=i)return h
if(a1<a4){a4=a1
j=h}}a5=b1.gbq()
a6=A.dl(b3,b4)
for(t=[a6.af(a5),a6.af(a5*4),null],r=b1.b,q=b1.f,p=A.t(b5),o=p.i("q(1)"),p=p.i("G<1>"),n=p.i("i.E"),s=0;s<3;++s){a7=t[s]
if(b8.a<=0){b8.b=!0
return b2}l=a7==null
if(l)a8=b6.$0()
else a8=A.r(new A.G(b5,o.a(a7.gao()),p),n)
a9=b7.bP(a7,q)
b0=b1.c9(b3,b4,a8,a9,b8,b9,j,l?b8.a:Math.max(1,B.b.S(r,4)),a7,c0,a4)
if(b0!=null)return b0}return b2},
c9(d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=this
u.q.a(d6)
u.f_.a(e0)
t=d4.a
s=d5.a
r=d3.ba(t,s,d6,d7,e2,!0)
q=d4.b
p=d5.b
o=d3.ba(q,p,d6,d7,e2,!1)
n=r.length
m=o.length
l=A.fR(o,q)*n+A.fR(r,t)
k=A.fR(o,p)*n+A.fR(r,s)
j=new A.fY(d3,s,p)
i=A.l6(d7,d3.gbn())
p=u.gs
h=A.ao(n,null,!1,p)
g=new A.fX(n,o,r,A.ao(m,null,!1,p),d6,h,i,d4,d5)
p=B.b.S(n*m,64)+1
s=A.ao(p,null,!1,u.ca)
f=new A.i6(s)
e=l*3
d=j.$3(t,q,0)
t=new Float64Array(128)
q=new Float64Array(128)
c=new A.i4(t,q,new Float64Array(128))
c.bu(0,d,d,e)
f.b6(e,0,e)
t=d3.c
b=0
for(;;){q=c.d>0
if(q){a=b+1
a0=b<e1&&d8.a>0
b=a}else a0=!1
if(!a0)break
A:{--d8.a
a1=c.cF(0)
if(!f.cl(a1))break A
a2=B.b.S(a1,3)
a3=B.b.R(a1,3)
if(a2===k){a4=A.h([d5],u.g)
for(a5=a1;a5!==e;){t=B.b.S(a5,192)
if(!(t>=0&&t<p))return A.c(s,t)
a5=B.d.bK(s[t].b[B.b.R(a5,192)])
a6=B.b.S(a5,3)
t=r[B.b.R(a6,n)]
q=B.b.ai(a6,n)
if(!(q>=0&&q<m))return A.c(o,q)
B.a.p(a4,new A.a(t,o[q]))}t=u.gx
t=A.r(new A.X(a4,t),t.i("v.E"))
return t}a7=B.b.ai(a2,n)
a8=B.b.R(a2,n)
a9=f.by(a1)
B:for(q=a3!==0,a0=a2===l,b0=a2+n,b1=a7+1>=m,b2=a2-n,b3=a7===0,b4=a2+1,b5=a8+1>=n,b6=a2-1,b7=a8===0,b8=0;b8<4;++b8){b9=b8<2
switch(b8){case 0:if(b7)continue B
c0=b6
c1=c0
break
case 1:if(b5)continue B
c0=a2
c1=b4
break
case 2:if(b3)continue B
c0=b2
c1=c0
break
default:if(b1)continue B
c0=a2
c1=b0}c2=b9?r[B.b.R(c1,n)]:r[a8]
if(b9){if(!(a7>=0&&a7<m))return A.c(o,a7)
c3=o[a7]}else{c4=B.b.ai(c1,n)
if(!(c4>=0&&c4<m))return A.c(o,c4)
c3=o[c4]}c4=!1
if(a0)if(e3!=null){c4=r[a8]
c5=e3.a
if(!(a7>=0&&a7<m))return A.c(o,a7)
c5=(c2-c4)*c5+(c3-o[a7])*e3.b<0
c4=c5}if(c4)continue B
c4=!1
if(c1===k)if(d9!=null){c4=r[a8]
c5=d9.a
if(!(a7>=0&&a7<m))return A.c(o,a7)
c5=(c2-c4)*c5+(c3-o[a7])*d9.b<0
c4=c5}if(c4)continue B
c6=b9?1:2
c7=c1*3+c6
c4=B.b.S(c7,192)
if(!(c4>=0&&c4<p))return A.c(s,c4)
c8=s[c4]
if(c8!=null&&c8.c[B.b.R(c7,192)]!==0)continue B
c9=f.cD(c0,b9)
if(isNaN(c9)){c9=g.$2(c0,b9)
c4=B.b.S(c0,64)
if(!(c4>=0&&c4<p))return A.c(s,c4)
c8=s[c4]
if(c8==null){c8=A.jI()
B.a.j(s,c4,c8)}c4=c8.d
c5=B.b.R(c0,64)
d0=b9?0:1
d0=c5*2+d0
c4.$flags&2&&A.P(c4)
if(!(d0>=0&&d0<128))return A.c(c4,d0)
c4[d0]=c9}if(c9===1/0)continue B
c4=q&&a3!==c6?t:0
d1=a9+c9+c4
if(d1<f.by(c7)){d2=j.$3(c2,c3,c6)
c4=d1+d2
if(c4>=e4)continue B
f.b6(c7,d1,a1)
c.bu(0,c4,d2,c7)}}}}if(q)d8.b=!0
return e0},
ba(a,b,c,d,e,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f={}
u.q.a(c)
t=e==null
if(t)s=-1/0
else s=a0?e.a:e.b
if(t)r=1/0
else r=a0?e.c:e.d
q=J.J(c)
p=q.gm(c)
o=d.length
n=new Float64Array(4+p*2+(o/2|0)*3)
f.a=0
m=new A.fO(f,s,r,n)
m.$1(a)
m.$1(b)
if(!t){m.$1(s)
m.$1(r)}for(t=q.gn(c);t.k();){q=t.gl()
m.$1(a0?q.a:q.b)
m.$1(a0?q.c:q.d)}l=a0?0:1
t=this.f
for(;l<o;l+=2){k=d[l]
m.$1(k-t)
m.$1(k)
m.$1(k+t)}j=A.iK(n,0,f.a)
B.h.Z(j)
for(t=f.a,q=j.length,p=j.$flags|0,i=0,l=0;l<t;++l){if(i!==0){if(!(l<q))return A.c(j,l)
o=j[l]
h=i-1
if(!(h>=0&&h<q))return A.c(j,h)
h=o!==j[h]
o=h}else o=!0
if(o){g=i+1
if(!(l<q))return A.c(j,l)
o=j[l]
p&2&&A.P(j)
if(!(i<q))return A.c(j,i)
j[i]=o
i=g}}return A.iK(n,0,i)}}
A.h1.prototype={
$0(){return A.j(u.N,u.k)},
$S:56}
A.h3.prototype={
$1(a){u.H.a(a)
return this.a?new A.a(a.b,a.a):a},
$S:31}
A.h4.prototype={
$1(a){u.z.a(a)
return this.a?new A.l(a.b,a.a,a.d,a.c):a},
$S:3}
A.h2.prototype={
$1(a){return u.M.a(a).a},
$S:57}
A.fP.prototype={
$1(a){return u.cS.a(a).O(0,0,new A.fQ(),u.S)},
$S:58}
A.fQ.prototype={
$2(a,b){return A.A(a)+Math.max(0,u.M.a(b).a.length-1)},
$S:59}
A.h5.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.h6.prototype={
$2(a,b){var t=a.a,s=b.b,r=a.b,q=b.a
return t*s===r*q&&t*q+r*s>0},
$S:60}
A.fW.prototype={
$1(a){var t,s,r,q,p=A.h([],u.T)
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.u)(t),++r){q=t[r]
p.push(new A.l(q.a-a,q.b-a,q.c+a,q.d+a))}for(t=this.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.u)(t),++r){q=t[r]
p.push(new A.l(q.a-a,q.b-a,q.c+a,q.d+a))}return p},
$S:61}
A.fS.prototype={
$1(a){return u.z.a(a).af(this.a)},
$S:3}
A.fT.prototype={
$0(){return this.a.$1(this.b)},
$S:34}
A.fU.prototype={
$0(){return this.a.$1(this.b)},
$S:34}
A.fV.prototype={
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
A.h0.prototype={
$1(a){var t=a.a,s=this.a,r=!1
if(t>s.a)if(t<s.c){t=a.b
t=t>s.b&&t<s.d}else t=r
else t=r
return t},
$S:1}
A.fZ.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:35}
A.h_.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:35}
A.fY.prototype={
$3(a,b,c){var t=Math.abs(a-this.b),s=Math.abs(b-this.c),r=t>0,q=!0
if(!(r&&s>0))if(!(r&&c===2)){r=s>0&&c===1
q=r}r=q?this.a.c:0
return t+s+r},
$S:64}
A.fX.prototype={
$2(a,b){var t,s,r,q,p,o,n=this,m=n.a,l=B.b.R(a,m),k=B.b.ai(a,m)
if(b){m=n.b
if(!(k>=0&&k<m.length))return A.c(m,k)
t=m[k]}else{m=n.c
if(!(l<m.length))return A.c(m,l)
t=m[l]}if(b){m=n.c
if(!(l<m.length))return A.c(m,l)
s=m[l]}else{m=n.b
if(!(k>=0&&k<m.length))return A.c(m,k)
s=m[k]}if(b){m=n.c
r=l+1
if(!(r<m.length))return A.c(m,r)
q=m[r]}else{m=n.b
r=k+1
if(!(r>=0&&r<m.length))return A.c(m,r)
q=m[r]}if(b){m=n.d
if(!(k>=0&&k<m.length))return A.c(m,k)
r=m[k]
if(r==null){r=A.jv(n.e,t,!0)
B.a.j(m,k,r)
p=r}else p=r}else{m=n.f
if(!(l<m.length))return A.c(m,l)
r=m[l]
if(r==null){r=A.jv(n.e,t,!1)
B.a.j(m,l,r)
p=r}else p=r}for(m=p.length,o=0;o<m;o+=2){if(q>p[o]){r=o+1
if(!(r<m))return A.c(p,r)
r=s<p[r]}else r=!1
if(r)return 1/0}return q-s+n.r.cn(b,s,q,t,n.w,n.x)},
$S:65}
A.fO.prototype={
$1(a){var t,s,r=this
if(a>=r.b&&a<=r.c){t=r.d
s=r.a.a++
t.$flags&2&&A.P(t)
if(!(s<t.length))return A.c(t,s)
t[s]=a}},
$S:36}
A.i6.prototype={
by(a){var t,s=this.a,r=B.b.S(a,192)
if(!(r>=0&&r<s.length))return A.c(s,r)
t=s[r]
if(t==null)return 1/0
return t.a[B.b.R(a,192)]},
cl(a){var t,s=this.a,r=B.b.S(a,192)
if(!(r>=0&&r<s.length))return A.c(s,r)
r=s[r]
r.toString
t=B.b.R(a,192)
s=r.c
if(s[t]!==0)return!1
s.$flags&2&&A.P(s)
s[t]=1
return!0},
b6(a,b,c){var t,s,r=this.a,q=B.b.S(a,192)
if(!(q>=0&&q<r.length))return A.c(r,q)
t=r[q]
if(t==null){t=A.jI()
B.a.j(r,q,t)}s=B.b.R(a,192)
r=t.a
r.$flags&2&&A.P(r)
r[s]=b
r=t.b
r.$flags&2&&A.P(r)
r[s]=c},
cD(a,b){var t,s,r=this.a,q=B.b.S(a,64)
if(!(q>=0&&q<r.length))return A.c(r,q)
t=r[q]
if(t==null)return 0/0
r=t.d
q=B.b.R(a,64)
s=b?0:1
s=q*2+s
if(!(s>=0&&s<128))return A.c(r,s)
return r[s]}}
A.dC.prototype={}
A.i4.prototype={
bu(a,b,c,d){var t,s,r,q=this,p=q.d,o=q.a
if(p===o.length){t=p*2
p=new Float64Array(t)
B.h.ah(p,0,o)
q.a=p
p=new Float64Array(t)
B.h.ah(p,0,q.b)
q.b=p
p=new Float64Array(t)
B.h.ah(p,0,q.c)
q.c=p}s=q.d++
for(;s>0;s=r){r=B.b.aT(s-1,1)
if(!q.aQ(b,c,d,r))break
q.bj(r,s)}p=q.a
p.$flags&2&&A.P(p)
if(!(s>=0&&s<p.length))return A.c(p,s)
p[s]=b
p=q.b
p.$flags&2&&A.P(p)
if(!(s<p.length))return A.c(p,s)
p[s]=c
p=q.c
p.$flags&2&&A.P(p)
if(!(s<p.length))return A.c(p,s)
p[s]=d},
aQ(a,b,c,d){var t,s,r=this.a
if(!(d<r.length))return A.c(r,d)
t=r[d]
if(a!==t)return a<t
r=this.b
if(!(d<r.length))return A.c(r,d)
s=r[d]
if(b!==s)return b<s
r=this.c
if(!(d<r.length))return A.c(r,d)
return c<r[d]},
bj(a,b){var t,s=this.a,r=s.length
if(!(a<r))return A.c(s,a)
t=s[a]
s.$flags&2&&A.P(s)
if(!(b>=0&&b<r))return A.c(s,b)
s[b]=t
t=this.b
s=t.length
if(!(a<s))return A.c(t,a)
r=t[a]
t.$flags&2&&A.P(t)
if(!(b<s))return A.c(t,b)
t[b]=r
r=this.c
t=r.length
if(!(a<t))return A.c(r,a)
s=r[a]
r.$flags&2&&A.P(r)
if(!(b<t))return A.c(r,b)
r[b]=s},
cF(a){var t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=j.length
if(0>=i)return A.c(j,0)
t=B.d.bK(j[0])
s=--k.d
if(s===0)return t
r=k.a
if(!(s>=0&&s<r.length))return A.c(r,s)
q=r[s]
r=k.b
if(!(s<r.length))return A.c(r,s)
p=r[s]
if(!(s<i))return A.c(j,s)
o=j[s]
for(n=0;m=n*2+1,m<s;n=m){l=m+1
if(l<s){j=k.a
if(!(l<j.length))return A.c(j,l)
j=j[l]
i=k.b
if(!(l<i.length))return A.c(i,l)
i=i[l]
r=k.c
if(!(l<r.length))return A.c(r,l)
r=k.aQ(j,i,r[l],m)
j=r}else j=!1
if(j)m=l
if(k.aQ(q,p,o,m))break
k.bj(m,n)}j=k.a
j.$flags&2&&A.P(j)
if(!(n>=0&&n<j.length))return A.c(j,n)
j[n]=q
j=k.b
j.$flags&2&&A.P(j)
if(!(n<j.length))return A.c(j,n)
j[n]=p
j=k.c
j.$flags&2&&A.P(j)
if(!(n<j.length))return A.c(j,n)
j[n]=o
return t}}
A.dB.prototype={}
A.hV.prototype={
bT(a,b){var t,s,r,q=this,p=u.dC,o=A.h([],p),n=A.h([],p),m=A.h([],p)
for(p=a.length,t=0;t<p;t+=4){s=t+1
if(!(s<p))return A.c(a,s)
s=a[s]
r=t+3
if(!(r<p))return A.c(a,r)
if(s===a[r])B.a.p(o,t)
else{s=a[t]
r=t+2
if(!(r<p))return A.c(a,r)
if(s===a[r])B.a.p(n,t)
else B.a.p(m,t)}}p=new A.hX(a)
s=u.gN
r=s.a(p.$2(o,1))
q.b!==$&&A.ja()
q.b=r
r=s.a(p.$2(n,0))
q.c!==$&&A.ja()
q.c=r
p=s.a(p.$2(m,-1))
q.d!==$&&A.ja()
q.d=p},
cn(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k=this,j=new A.hW(k,a,b,c,d,e,f)
if(a){t=k.b
t===$&&A.dG()
s=t}else{t=k.c
t===$&&A.dG()
s=t}r=a?1:0
t=k.a.a
q=d+t
p=A.jD(s,r,d-t)
t=s.length
o=0
for(;;){if(p<t){n=p+r
if(!(n<t))return A.c(s,n)
n=s[n]<=q}else n=!1
if(!n)break
n=j.$2(s,p)
if(typeof n!=="number")return A.bl(n)
o+=n
p+=4}if(a){t=k.c
t===$&&A.dG()
m=t}else{t=k.b
t===$&&A.dG()
m=t}l=a?0:1
p=A.jD(m,l,b)
t=m.length
for(;;){if(p<t){n=p+l
if(!(n<t))return A.c(m,n)
n=m[n]<c}else n=!1
if(!n)break
n=j.$2(m,p)
if(typeof n!=="number")return A.bl(n)
o+=n
p+=4}p=0
for(;;){t=k.d
t===$&&A.dG()
if(!(p<t.length))break
t=j.$2(t,p)
if(typeof t!=="number")return A.bl(t)
o+=t
p+=4}return o}}
A.hX.prototype={
$2(a,b){var t,s,r,q
u.bW.a(a)
if(b>=0)B.a.L(a,new A.hY(this.a,b))
t=a.length
s=new Float64Array(t*4)
for(t=this.a,r=0;r<a.length;++r){q=r*4
B.h.a1(s,q,q+4,t,a[r])}return s},
$S:67}
A.hY.prototype={
$2(a,b){var t,s,r,q,p
A.A(a)
A.A(b)
t=this.a
s=this.b
r=a+s
q=t.length
if(!(r>=0&&r<q))return A.c(t,r)
r=t[r]
s=b+s
if(!(s>=0&&s<q))return A.c(t,s)
p=B.d.E(r,t[s])
return p===0?a-b:p},
$S:68}
A.hW.prototype={
$2(a,b){var t,s,r,q,p=this,o=a.length
if(!(b<o))return A.c(a,b)
t=a[b]
s=b+1
if(!(s<o))return A.c(a,s)
s=a[s]
r=b+2
if(!(r<o))return A.c(a,r)
r=a[r]
q=b+3
if(!(q<o))return A.c(a,q)
return p.a.a.b5(p.b,p.c,p.d,p.e,t,s,r,a[q],p.f,p.r)},
$S:105}
A.iv.prototype={
$1(a){return u.E.a(a).a.a},
$S:38}
A.iw.prototype={
$1(a){return u.E.a(a).b.a},
$S:38}
A.ix.prototype={
$1(a){A.V(a)
return a>=this.a&&a<=this.b},
$S:13}
A.iy.prototype={
$2(a,b){var t,s
A.V(a)
A.V(b)
t=this.a
s=B.d.E(Math.abs(a-t),Math.abs(b-t))
return s===0?B.d.E(a,b):s},
$S:12}
A.iz.prototype={
$1(a){return A.az(u.i.a(a),this.a)},
$S:33}
A.cZ.prototype={}
A.eu.prototype={
cE(a1,a2,a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
u.a1.a(a3)
u.fv.a(a1)
t=a0.a
s=!0
if(isFinite(t))if(!(t<=0)){s=a0.b
s=!isFinite(s)||s<=0||!isFinite(a2)||a2<0}if(s)throw A.e(A.x("Invalid group boundary routing settings"))
s=u.N
r=A.j(s,u.R)
for(q=a3.length,p=0;p<q;++p){o=a3[p]
r.j(0,o.a,o)}n=new A.ev(a3,r)
m=n.$1(a4)
l=n.$1(a6)
k=A.j(s,u.i)
j=new A.ex(a1,k)
s=u.g
r=A.h([],s)
for(i=m.length,h=J.a0(l),p=0;p<m.length;m.length===i||(0,A.u)(m),++p){g=m[p]
if(!h.B(l,g))r.push(j.$2(g,a7))}s=A.h([],s)
for(i=A.t(l).i("X<1>"),h=new A.X(l,i),h=new A.Q(h,h.gm(0),i.i("Q<v.E>")),f=J.a0(m),i=i.i("v.E");h.k();){e=h.d
if(e==null)e=i.a(e)
if(!f.B(m,e))s.push(j.$2(e,a5))}d=A.h([],u.T)
c=Math.max(a0.b/2,a2+t+1)
for(p=0;p<q;++p){b=a3[p]
a=a1.h(0,b.a)
if(a==null||a.c-a.a<=0||a.d-a.b<=0)continue
t=new A.ey(a0,k,b,c,d)
i=a.b
h=a.a
f=a.c
t.$4(!0,i,h,f)
e=a.d
t.$4(!0,e,h,f)
t.$4(!1,h,i,e)
t.$4(!1,f,i,e)}return new A.cZ(r,s,d)}}
A.ev.prototype={
$1(a){var t,s,r=this.a,q=A.t(r),p=q.i("G<1>"),o=A.r(new A.G(r,q.i("q(1)").a(new A.ew(a)),p),p.i("i.E"))
if(o.length>1)throw A.e(A.x("Node belongs to multiple direct containers"))
t=A.h([],u.s)
r=A.jm(o,u.R)
s=r==null?null:r.a
for(r=this.b;s!=null;){if(B.a.B(t,s)||!r.A(s))throw A.e(A.x("Invalid group hierarchy"))
B.a.p(t,s)
s=r.h(0,s).c}return t},
$S:71}
A.ew.prototype={
$1(a){return u.R.a(a).e.a.B(0,this.a)},
$S:5}
A.ex.prototype={
$2(a,b){var t,s,r,q,p,o=this.a.h(0,a)
if(o==null||o.gv(0))throw A.e(A.x("Missing container bounds for "+a))
t=b.W(0,o.gT())
s=Math.max(Math.abs(t.a)/((o.c-o.a)/2),Math.abs(t.b)/((o.d-o.b)/2))
r=s===0?o.gbw():o.gT().a5(0,t.b3(0,s))
q=this.b
p=q.h(0,a)
if(p==null){p=A.h([],u.g)
q.j(0,a,p)
q=p}else q=p
B.a.p(q,r)
return r},
$S:72}
A.ey.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m=this,l={},k=A.h([],u.fD),j=m.b.h(0,m.c.a)
if(j==null)j=B.f
t=j.length
s=m.d
r=0
for(;r<j.length;j.length===t||(0,A.u)(j),++r){q=j[r]
if(Math.abs((a?q.b:q.a)-b)<0.000001){p=a?q.a:q.b
B.a.p(k,new A.Z(Math.max(c,p-s),Math.min(d,p+s)))}}B.a.L(k,new A.eA())
l.a=c
o=new A.ez(l,m.a,m.e,a,b)
for(j=k.length,r=0;r<k.length;k.length===j||(0,A.u)(k),++r){n=k[r]
o.$1(n.a)
l.a=Math.max(l.a,n.b)}o.$1(d)},
$S:73}
A.eA.prototype={
$2(a,b){var t=u.a6
return B.d.E(t.a(a).a,t.a(b).a)},
$S:74}
A.ez.prototype={
$1(a){var t,s,r=this,q=r.a.a
if(a<=q)return
t=r.e
s=r.b.a
if(r.d){s/=2
s=new A.l(q,t-s,a,t+s)
q=s}else{s/=2
s=new A.l(t-s,q,t+s,a)
q=s}B.a.p(r.c,q)},
$S:36}
A.aP.prototype={
gm(a){return this.b+this.e.length},
sm(a,b){A.aF(A.ax("Lanes are append-only"))},
h(a,b){var t,s
A.A(b)
t=this.b
if(b<t)t=this.a.h(0,b)
else{s=this.e
t=b-t
if(!(t>=0&&t<s.length))return A.c(s,t)
t=s[t]}return t},
j(a,b,c){u.i.a(c)
return A.aF(A.ax("Lanes are append-only"))},
p(a,b){var t,s,r,q,p,o,n,m,l=this
u.i.a(b)
B.a.p(l.e,b)
t=J.J(b)
l.x=l.x+Math.max(0,t.gm(b)-1)
for(s=1;s<t.gm(b);++s){r=t.h(b,s-1)
q=t.h(b,s)
if(r.a===q.a&&r.b===q.b)continue
p=l.w
o=l.r
n=o.length
if(p*4===n){p=new Float64Array(n*2)
B.h.ah(p,0,o)
l.r=p}else p=o
m=l.w++*4
p.$flags&2&&A.P(p)
o=p.length
if(!(m<o))return A.c(p,m)
p[m]=r.a
n=m+1
if(!(n<o))return A.c(p,n)
p[n]=r.b
n=m+2
if(!(n<o))return A.c(p,n)
p[n]=q.a
n=m+3
if(!(n<o))return A.c(p,n)
p[n]=q.b}},
b4(a){var t,s,r,q,p=this,o=p.b
if(a<o)return p.a.b4(a)
t=a-o
for(o=p.f,s=p.e;r=o.length,r<=t;){if(!(r<s.length))return A.c(s,r)
r=s[r]
q=new A.by(A.ie(r))
q.az(r)
B.a.p(o,q)}if(!(t>=0))return A.c(o,t)
return o[t]},
gaP(){return new A.aX(this.c3(),u.d9)},
c3(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m
return function $async$gaP(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:m=t.c+t.w
p=t
case 2:if(!(p!=null)){s=4
break}o=p.r
n=p.c
s=5
return a.b=new A.Z(o,m-n),1
case 5:p=p.a
case 3:m=n
s=2
break
case 4:return 0
case 1:return a.c=q.at(-1),3}}}},
bP(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=new Float64Array(64),f=a==null,e=f?-1/0:a.a-a0,d=f?-1/0:a.b-a0,c=f?1/0:a.c+a0,b=f?1/0:a.d+a0
for(f=this.gaP(),t=f.$ti,f=new A.aE(f.a(),t.i("aE<1>")),t=t.c,s=0;f.k();){r=f.b
if(r==null)r=t.a(r)
q=r.a
for(p=r.b*4,r=q.length,o=0;o<p;o+=4){if(!(o<r))return A.c(q,o)
n=q[o]
m=o+1
if(!(m<r))return A.c(q,m)
l=q[m]
m=o+2
if(!(m<r))return A.c(q,m)
k=q[m]
m=o+3
if(!(m<r))return A.c(q,m)
j=q[m]
m=!0
if(!(n<=e&&k<=e))if(!(n>=c&&k>=c))if(!(l<=d&&j<=d))m=l>=b&&j>=b
if(m)continue
if(s===g.length){i=new Float64Array(s*2)
B.h.ah(i,0,g)
g=i}g.$flags&2&&A.P(g)
m=g.length
if(!(s>=0&&s<m))return A.c(g,s)
g[s]=n
h=s+1
if(!(h<m))return A.c(g,h)
g[h]=l
h=s+2
if(!(h<m))return A.c(g,h)
g[h]=k
h=s+3
if(!(h<m))return A.c(g,h)
g[h]=j
s+=4}}return A.iK(g,0,s)},
bz(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j=a.b,i=b.b,h=j===i,g=h?Math.min(a.a,b.a):Math.min(j,i),f=h?Math.max(a.a,b.a):Math.max(j,i)
j=h?j:a.a
for(i=this.gaP(),t=i.$ti,i=new A.aE(i.a(),t.i("aE<1>")),t=t.c,s=0;i.k();){r=i.b
if(r==null)r=t.a(r)
q=r.a
for(p=r.b*4,r=q.length,o=0;o<p;o+=4){if(!(o<r))return A.c(q,o)
n=q[o]
m=o+1
if(!(m<r))return A.c(q,m)
m=q[m]
l=o+2
if(!(l<r))return A.c(q,l)
l=q[l]
k=o+3
if(!(k<r))return A.c(q,k)
s+=e.b5(h,g,f,j,n,m,l,q[k],c,d)}}return s}}
A.eP.prototype={
b5(a,b,c,d,a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a?a0:a1,g=a?a1:a0,f=a?a2:a3,e=a?a3:a2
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
l=new A.a(a0,a1)
k=l.a5(0,new A.a(a2,a3).W(0,l).bO(0,m))
j=a?k.a:k.b
if(j<b||j>=c)return 0
if(m>0&&m<1)return i.c
return k.N(0,a4)||k.N(0,a5)?0:i.d}}
A.dh.prototype={
gaE(){return this.a},
a6(c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=this,c8=c7.a
if(!isFinite(c8)||c8<0||c7.b<2||c7.c<1)throw A.e(A.x("Invalid visibility routing limits"))
t=c7.d.a6(c9)
if(c9.d||c9.e||t.a.length<2)return t
s=t.a
r=u.g
q=A.h([B.a.gD(s)],r)
B.a.t(q,c9.ax)
q.push(B.a.gU(s))
s=c9.a
p=c9.b
o=A.aC([s,p],u.z)
n=c9.as
o.t(0,n)
m=A.r(o,o.$ti.c)
l=c7.c
for(o=u.V,c8=A.aC([c8,c8/2,0],o),c8=A.dA(c8,c8.r,c8.$ti.c),k=u.gx,j=u.S,i=u.y,h=c7.b,g=u.H,f=u.T,e=A.t(n),d=e.i("q(1)"),c=e.i("G<1>"),b=e.i("l(1)"),e=e.i("al<1,l>"),a=c8.$ti.c;c8.k();){a0=c8.d
if(a0==null)a0=a.a(a0)
a1=A.h([s,p],f)
B.a.t(a1,new A.al(new A.G(n,d.a(new A.h9(c9)),c),b.a(new A.ha(a0)),e))
a2=A.h([],r)
a4=1
for(;;){a3=!1
if(!(a4<q.length)){a3=!0
break}a5=q[a4-1]
a6=q[a4]
a0=A.aC([a5,a6],g)
for(a7=a1.length,a8=0;a8<a1.length;a1.length===a7||(0,A.u)(a1),++a8){a9=a1[a8]
b0=a9.a
b1=a9.b
b2=a9.c
b3=a9.d
a0.t(0,A.h([new A.a(b0,b1),new A.a(b2,b1),new A.a(b0,b3),new A.a(b2,b3)],r))}b4=A.r(a0,a0.$ti.c)
a0=b4.length
if(a0>h||l<=0)break
b5=A.ao(a0,1/0,!1,o)
a7=b4.length
b6=A.ao(a7,-1,!1,j)
b0=b4.length
b7=A.ao(b0,!1,!1,i)
B.a.j(b5,0,0)
b8=B.a.cv(b4,a6)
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
if(A.az(A.h([b2,b4[c2]],r),a1)){B.a.j(b5,c2,c4)
B.a.j(b6,c2,c0)}}if(l<0)break}if(!(b8>=0&&b8<a0))return A.c(b5,b8)
if(!isFinite(b5[b8])||l<0)break
c5=A.h([],r)
c1=b8
while(c1>=0){if(!(c1<b4.length))return A.c(b4,c1)
B.a.p(c5,b4[c1])
if(!(c1<a7))return A.c(b6,c1)
c1=b6[c1]}a0=new A.X(c5,k)
a7=a2.length===0?0:1
b0=new A.a2(a0,a7,null,k.i("a2<v.E>"))
b0.a9(a0,a7,null,k.i("v.E"))
B.a.t(a2,b0);++a4}if(a3&&A.az(a2,m)){c6=A.aj(a2,!1,g)
c6.$flags=3
return new A.a7(c6,!0)}if(l<=0)break}return t}}
A.h9.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return!a.N(0,t.a)&&!a.N(0,t.b)},
$S:11}
A.ha.prototype={
$1(a){return u.z.a(a).af(this.a)},
$S:3}
A.it.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.iu.prototype={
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
$S:76}
A.hB.prototype={
bI(a,b){var t,s,r=this,q=A.l_(u.i.a(b)),p=q.f,o=p+q.r*r.b,n=r.a*2+p*2e-7,m=q.b-n,l=q.d+n,k=q.c-n,j=q.e+n
for(p=r.f,t=0;t<p.length;++t){if(t===a)continue
s=p[t]
if(s.b>l||s.d<m||s.c>j||s.e<k)continue
o+=t<a?r.bl(s,q):r.bl(q,s)}return o},
bl(b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this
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
a2=B.a.gD(t)
if(!(a===a2.a&&a0===a2.b)){a2=B.a.gU(t)
b0=a===a2.a&&a0===a2.b}else b0=!0
a2=B.a.gD(s)
if(!(a===a2.a&&a0===a2.b)){a2=B.a.gU(s)
b1=a===a2.a&&a0===a2.b}else b1=!0
if(!(b0&&b1)){if(m==null){m=A.bf(q)
a2=m}else a2=m
a2.p(0,new A.a(a,a0))}}}else{b2=Math.sqrt(e)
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
A.by.prototype={
az(a){var t,s,r,q,p,o,n,m,l,k=this
for(t=k.a,s=null,r=0;q=t.length,r<q;++r){p=t[r]
o=p.a
k.b=Math.min(k.b,o)
k.d=Math.max(k.d,o)
n=p.b
k.c=Math.min(k.c,n)
k.e=Math.max(k.e,n)
if(r===0)continue
m=r-1
if(!(m>=0))return A.c(t,m)
m=t[m]
o-=m.a
m=n-m.b
l=new A.a(o,m)
q=o*o+m*m
if(q===0)continue
k.f=k.f+Math.sqrt(q)
if(s!=null&&Math.abs(s.a*m-s.b*o)>1e-7)++k.r
s=l}},
gm(a){return this.f}}
A.iE.prototype={
$1(a){var t,s,r
A.dE(a)
try{A.dE(v.G.self).postMessage(B.w.bC(A.m7(u.f.a(B.w.co(A.p(a.data),null))),null))}catch(s){t=A.jb(s)
r=u.N
A.dE(v.G.self).postMessage(B.w.bC(A.an(["error",J.bc(t)],r,r),null))}},
$S:77}
A.N.prototype={}
A.fg.prototype={
a_(a,b){var t
A.j4(b,u.bj,"T","register")
b.i("N<0>").a(a)
t=a.a
if(t.length===0||this.a.A(t))throw A.e(A.x("Duplicate or empty layout codec ID: "+t))
this.a.j(0,t,a)},
ae(a){var t,s=this.a,r=A.m(s).i("B<2>"),q=r.i("G<i.E>"),p=A.r(new A.G(new A.B(s,r),r.i("q(i.E)").a(new A.fF(a)),q),q.i("i.E"))
if(p.length!==1)throw A.e(A.ax("Expected exactly one layout codec for "+A.H(a.gK(a))+"; found "+p.length))
t=B.a.gbQ(p)
s=t.b.$1(t.$ti.c.a(a))
if(s.A("type"))throw A.e(A.x("Layout configuration reserves type"))
r=A.j(u.N,u.X)
r.j(0,"type",t.a)
r.t(0,s)
return r},
aa(a){var t,s=this.a.h(0,a.h(0,"type"))
if(s==null)throw A.e(A.cY("Unknown layout algorithm: "+A.H(a.h(0,"type"))))
t=A.iO(a,u.N,u.X)
return s.c.$1(t)}}
A.fF.prototype={
$1(a){u.h1.a(a)
return!1},
$S:78}
A.fi.prototype={
$1(a){return A.an(["base",this.a.ae(a.gaV()),"main",a.gdd(),"cross",a.gd1()],u.N,u.X)},
$S:79}
A.fj.prototype={
$1(a){u.G.a(a)
return new A.aR(this.a.aa(u.f.a(a.h(0,"base")).a7(0,u.N,u.X)),A.bF(a.h(0,"main")),A.bF(a.h(0,"cross")))},
$S:80}
A.fk.prototype={
$1(a){return A.an(["columns",a.gdc()],u.N,u.X)},
$S:81}
A.fv.prototype={
$1(a){return new A.aU(A.A(u.G.a(a).h(0,"columns")))},
$S:82}
A.fx.prototype={
$1(a){return A.an(["sweeps",a.gd3(),"refinementBudget",a.gd2(),"dummies",a.gde(),"ranking",a.gdm().gbE(),"fixedRanks",a.gd5()],u.N,u.X)},
$S:83}
A.fy.prototype={
$1(a){var t,s,r,q,p
u.G.a(a)
t=A.A(a.h(0,"sweeps"))
s=A.iZ(a.h(0,"refinementBudget"))
if(s==null)s=2e4
r=A.A(a.h(0,"dummies"))
q=A.iZ(a.h(0,"ranking"))
if(q==null)q=0
if(!(q>=0&&q<3))return A.c(B.L,q)
q=B.L[q]
p=u.fF.a(a.h(0,"fixedRanks"))
p=p==null?null:p.a7(0,u.N,u.S)
return new A.aA(t,r,s,q,p==null?B.N:p)},
$S:84}
A.fz.prototype={
$1(a){return A.j(u.N,u.X)},
$S:85}
A.fA.prototype={
$1(a){u.G.a(a)
return B.U},
$S:86}
A.fB.prototype={
$1(a){return A.an(["angle",a.gcV()],u.N,u.X)},
$S:87}
A.fC.prototype={
$1(a){return new A.aQ(A.D(u.G.a(a).h(0,"angle")))},
$S:88}
A.fD.prototype={
$1(a){return A.an(["iterations",a.gd9(),"length",a.gd7(),"theta",a.gdr()],u.N,u.X)},
$S:89}
A.fl.prototype={
$1(a){var t,s,r
u.G.a(a)
t=A.A(a.h(0,"iterations"))
s=A.D(a.h(0,"length"))
r=A.ib(a.h(0,"theta"))
if(r==null)r=null
return new A.aK(t,s,r==null?0.7:r)},
$S:90}
A.fm.prototype={
$1(a){var t,s,r,q,p,o=A.h([],u.gE)
for(t=a.gdt(),s=t.length,r=u.s,q=0;q<s;++q){p=t[q]
o.push(A.h([p.a,p.b],r))}return A.an(["unions",o,"spacing",a.gcU()],u.N,u.X)},
$S:91}
A.fn.prototype={
$1(a){var t,s,r,q
u.G.a(a)
t=A.h([],u.eZ)
for(s=J.z(u._.a(a.h(0,"unions")));s.k();){r=s.gl()
q=J.J(r)
t.push(new A.Z(A.p(q.h(r,0)),A.p(q.h(r,1))))}return new A.aL(t,A.D(a.h(0,"spacing")))},
$S:92}
A.fo.prototype={
$1(a){var t=this.a
return A.an(["inner",t.ae(a.gd8()),"outer",t.ae(a.gdh()),"padding",a.gdi()],u.N,u.X)},
$S:93}
A.fp.prototype={
$1(a){var t,s
u.G.a(a)
t=this.a
s=u.f
return new A.aN(t.aa(s.a(a.h(0,"inner"))),t.aa(s.a(a.h(0,"outer"))),A.D(a.h(0,"padding")))},
$S:94}
A.fh.prototype={
$1(a){var t,s,r,q,p
u.et.a(a)
t=u.d
s=A.h([],t)
for(r=a.length,q=0;q<r;++q){p=a[q]
s.push(A.h([p.gcZ().gbE(),p.gdf()],t))}return s},
$S:95}
A.fE.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.h([],u.fW)
for(t=J.z(u._.a(a)),s=u.U,r=u.N;t.k();){q=t.gl()
p=J.J(q)
o=A.A(p.h(q,0))
if(!(o>=0&&o<2))return A.c(B.x,o)
o=B.x[o]
n=A.aj(A.aj(s.a(p.h(q,1)),!0,r),!1,r)
n.$flags=3
m.push(new A.au(o,n))}return m},
$S:96}
A.fq.prototype={
$1(a){var t,s,r,q,p,o=this.a.ae(a.gaV()),n=u.N,m=A.j(n,u.r)
for(t=a.gaX().gdj().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
m.j(0,p.gaD(),A.h([p.gY().gcq(),p.gY().gcr()],r))}t=this.b
return A.an(["base",o,"pins",m,"align",t.$1(a.gaX().gcX()),"order",t.$1(a.gaX().gdg()),"gap",a.gaX().gcS()],n,u.X)},
$S:97}
A.fr.prototype={
$1(a){var t,s,r,q,p,o,n,m
u.G.a(a)
t=u.f
s=this.a.aa(t.a(a.h(0,"base")))
r=u.N
q=u.H
p=A.j(r,q)
for(t=t.a(a.h(0,"pins")).gu(),t=t.gn(t);t.k();){o=t.gl()
n=A.p(o.a)
o=o.b
m=J.J(o)
p.j(0,n,new A.a(A.D(m.h(o,0)),A.D(m.h(o,1))))}t=this.b
o=t.$1(a.h(0,"align"))
t=t.$1(a.h(0,"order"))
n=A.D(a.h(0,"gap"))
m=u.v
return new A.aJ(s,new A.ff(A.ab(p,r,q),A.ak(o,m),A.ak(t,m),n))},
$S:98}
A.fs.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.a.ae(a.gaV()),f=a.gd_(),e=a.gdk(),d=a.gd0().gbE(),c=u.N,b=A.j(c,u.r)
for(t=a.gdq().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
b.j(0,p.gaD(),A.h([p.gY().gcC(),p.gY().gcK(),p.gY().gcH(),p.gY().gce()],r))}t=A.j(c,u.I)
for(s=a.gda().gu(),o=s.length,n=u.gy,q=0;q<o;++q){p=s[q]
m=p.gaD()
l=A.h([],n)
for(k=p.gY(),j=k.length,i=0;i<j;++i){h=k[i]
l.push(A.h([h.gdu(),h.gd6()],r))}t.j(0,m,l)}return A.an(["base",g,"clearance",f,"ports",e,"conflict",d,"reservations",b,"labels",t],c,u.X)},
$S:99}
A.ft.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
u.G.a(a)
t=u.f
s=this.a.aa(t.a(a.h(0,"base")))
r=A.D(a.h(0,"clearance"))
q=A.D(a.h(0,"ports"))
p=A.A(a.h(0,"conflict"))
if(!(p>=0&&p<2))return A.c(B.M,p)
p=B.M[p]
o=u.N
n=A.j(o,u.W)
for(m=t.a(a.h(0,"reservations")).gu(),m=m.gn(m);m.k();){l=m.gl()
k=A.p(l.a)
l=l.b
j=J.J(l)
n.j(0,k,new A.bx(A.D(j.h(l,0)),A.D(j.h(l,1)),A.D(j.h(l,2)),A.D(j.h(l,3))))}o=A.j(o,u.dx)
for(t=t.a(a.h(0,"labels")).gu(),t=t.gn(t),m=u.U,l=u.e;t.k();){k=t.gl()
j=A.p(k.a)
i=A.h([],l)
for(k=J.z(m.a(k.b));k.k();){h=k.gl()
g=J.J(h)
i.push(new A.ad(A.D(g.h(h,0)),A.D(g.h(h,1))))}o.j(0,j,i)}return A.kW(s,r,p,o,q,n)},
$S:100}
A.fu.prototype={
$1(a){var t,s,r,q,p,o=this.a.ae(a.gaV()),n=a.gdn().aF(0),m=a.gcY(),l=u.N,k=u.r,j=A.j(l,k)
for(t=a.gdl().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
j.j(0,p.gaD(),A.h([p.gY().gcq(),p.gY().gcr()],r))}k=A.j(l,k)
for(t=a.gcT().gu(),s=t.length,q=0;q<s;++q){p=t[q]
k.j(0,p.gaD(),A.h([p.gY().gcC(),p.gY().gcK(),p.gY().gcH(),p.gY().gce()],r))}return A.an(["base",o,"region",n,"anchor",m,"positions",j,"bounds",k,"feedback",a.gd4().aF(0)],l,u.X)},
$S:101}
A.fw.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.G.a(a)
t=u.f
s=this.a.aa(t.a(a.h(0,"base")))
r=u._
q=u.N
p=A.aj(r.a(a.h(0,"region")),!0,q)
o=A.cM(a.h(0,"anchor"))
n=u.H
m=A.j(q,n)
for(l=t.a(a.h(0,"positions")).gu(),l=l.gn(l);l.k();){k=l.gl()
j=A.p(k.a)
k=k.b
i=J.J(k)
m.j(0,j,new A.a(A.D(i.h(k,0)),A.D(i.h(k,1))))}l=u.z
k=A.j(q,l)
for(t=t.a(a.h(0,"bounds")).gu(),t=t.gn(t);t.k();){j=t.gl()
i=A.p(j.a)
j=j.b
h=J.J(j)
k.j(0,i,new A.l(A.D(h.h(j,0)),A.D(h.h(j,1)),A.D(h.h(j,2)),A.D(h.h(j,3))))}t=A.fK(r.a(a.h(0,"feedback")),q)
l=A.ab(k,q,l)
t=A.hN(t,q)
return new A.aS(s,A.hN(p,q),A.ab(m,q,n),o,l,t)},
$S:102}
A.hK.prototype={
$1(a){return A.D(this.a.h(0,a))},
$S:4};(function aliases(){var t=J.bd.prototype
t.bR=t.q
t=A.C.prototype
t.b8=t.a1
t=A.bp.prototype
t.b7=t.aq})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1,p=hunkHelpers.installStaticTearOff
t(J,"lH","kM",18)
s(J.y.prototype,"ga2","B",10)
r(A.ac.prototype,"gbx","A",10)
t(A,"m1","kS",18)
s(A.aW.prototype,"ga2","B",10)
r(A.bu.prototype,"gbx","A",10)
s(A.aV.prototype,"ga2","B",10)
q(A,"m4","lx",26)
r(A.l.prototype,"gao","ap",11)
s(A.aP.prototype,"gaU","p",104)
q(A,"mp","kX",39)
p(A,"k4",2,null,["$1$2","$2"],["k6",function(a,b){return A.k6(a,b,u.o)}],37,0)
p(A,"k3",2,null,["$1$2","$2"],["k5",function(a,b){return A.k5(a,b,u.o)}],37,0)
q(A,"ih","kx",39)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.n,null)
r(A.n,[A.iL,J.d1,A.cr,J.bm,A.i,A.c5,A.I,A.ag,A.T,A.hM,A.Q,A.cj,A.aa,A.S,A.b9,A.bu,A.c6,A.bD,A.b7,A.hT,A.fN,A.fI,A.aB,A.Y,A.ai,A.i9,A.aD,A.dw,A.i7,A.aE,A.dz,A.a3,A.C,A.cz,A.cK,A.cx,A.dD,A.cT,A.cV,A.i2,A.du,A.cs,A.hZ,A.b1,A.E,A.bw,A.bU,A.a,A.ad,A.l,A.F,A.a5,A.e6,A.fG,A.bt,A.a6,A.au,A.ff,A.ep,A.cv,A.h7,A.bx,A.iI,A.dJ,A.dK,A.ah,A.a7,A.bp,A.i6,A.dC,A.i4,A.dB,A.hV,A.cZ,A.eu,A.eP,A.hB,A.by,A.N,A.fg])
r(J.d1,[J.d3,J.cc,J.cd,J.bN,J.bO,J.bM,J.bq])
r(J.cd,[J.bd,J.y,A.bv,A.cm])
r(J.bd,[J.dg,J.bV,J.b3])
s(J.d2,A.cr)
s(J.eK,J.y)
r(J.bM,[J.cb,J.d4])
r(A.i,[A.bW,A.w,A.al,A.G,A.bC,A.aX])
s(A.bn,A.bW)
s(A.cw,A.bn)
r(A.I,[A.bo,A.b4,A.dx])
r(A.ag,[A.cS,A.dX,A.d0,A.cR,A.dr,A.io,A.iq,A.fL,A.i0,A.e7,A.e8,A.e9,A.eh,A.ei,A.ec,A.ed,A.ee,A.ef,A.eg,A.ej,A.e_,A.e5,A.e0,A.e3,A.e4,A.e2,A.eo,A.h8,A.et,A.eC,A.eD,A.eE,A.eF,A.eG,A.eH,A.eS,A.eT,A.eU,A.eX,A.eV,A.eW,A.eZ,A.f_,A.f0,A.f6,A.fb,A.fa,A.f9,A.fc,A.fd,A.hc,A.he,A.hb,A.hk,A.hl,A.hn,A.hs,A.hp,A.hq,A.hz,A.hA,A.hy,A.ho,A.hL,A.hC,A.hH,A.hD,A.hE,A.hG,A.hO,A.hP,A.hQ,A.hS,A.iA,A.iB,A.iC,A.iD,A.dM,A.dR,A.dW,A.dN,A.dP,A.dS,A.dT,A.dQ,A.dL,A.dU,A.h3,A.h4,A.h2,A.fP,A.h5,A.fW,A.fS,A.fV,A.h0,A.fY,A.fO,A.iv,A.iw,A.ix,A.iz,A.ev,A.ew,A.ey,A.ez,A.h9,A.ha,A.it,A.iu,A.iE,A.fF,A.fi,A.fj,A.fk,A.fv,A.fx,A.fy,A.fz,A.fA,A.fB,A.fC,A.fD,A.fl,A.fm,A.fn,A.fo,A.fp,A.fh,A.fE,A.fq,A.fr,A.fs,A.ft,A.fu,A.fw,A.hK])
r(A.cS,[A.dY,A.eL,A.ip,A.fJ,A.fM,A.i3,A.ea,A.eb,A.fH,A.dZ,A.ek,A.em,A.en,A.el,A.er,A.es,A.eB,A.eR,A.eY,A.eQ,A.f8,A.fe,A.f3,A.f4,A.f5,A.hd,A.hf,A.hh,A.hi,A.hj,A.hr,A.ht,A.hu,A.hv,A.hw,A.hI,A.hF,A.hR,A.dV,A.dO,A.fQ,A.h6,A.fZ,A.h_,A.fX,A.hX,A.hY,A.hW,A.iy,A.ex,A.eA])
r(A.T,[A.bP,A.ct,A.d5,A.dt,A.dm,A.dv,A.ce,A.cP,A.aY,A.cu,A.ds,A.bA,A.cU])
r(A.w,[A.v,A.K,A.B,A.O,A.cy])
r(A.v,[A.a2,A.M,A.X,A.ci,A.dy])
s(A.b_,A.al)
r(A.b9,[A.bX,A.bY])
s(A.Z,A.bX)
s(A.cE,A.bY)
s(A.c_,A.bu)
s(A.bB,A.c_)
s(A.c7,A.bB)
s(A.ac,A.c6)
r(A.b7,[A.c8,A.cF,A.cL])
s(A.c9,A.c8)
s(A.aO,A.d0)
s(A.co,A.ct)
r(A.dr,[A.dp,A.bJ])
r(A.cm,[A.d8,A.a8])
r(A.a8,[A.cA,A.cC])
s(A.cB,A.cA)
s(A.bg,A.cB)
s(A.cD,A.cC)
s(A.cl,A.cD)
r(A.bg,[A.d9,A.ck])
r(A.cl,[A.da,A.db,A.dc,A.dd,A.de,A.cn,A.df])
s(A.bZ,A.dv)
s(A.aW,A.cF)
s(A.aV,A.cL)
s(A.d6,A.ce)
s(A.eM,A.cT)
r(A.cV,[A.eO,A.eN])
s(A.i1,A.i2)
r(A.aY,[A.cq,A.d_])
r(A.du,[A.aM,A.be,A.bK,A.bs,A.bS,A.b6])
r(A.a6,[A.aI,A.aJ,A.aK,A.aL,A.aN,A.aA,A.aQ,A.aR,A.aS,A.aT,A.aU])
r(A.cR,[A.e1,A.eq,A.f1,A.f2,A.f7,A.hg,A.hx,A.h1,A.fT,A.fU])
r(A.bp,[A.dq,A.bQ,A.dh])
s(A.aP,A.C)
t(A.cA,A.C)
t(A.cB,A.S)
t(A.cC,A.C)
t(A.cD,A.S)
t(A.c_,A.cK)
t(A.cL,A.dD)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",f:"double",af:"num",d:"String",q:"bool",bw:"Null",k:"List",n:"Object",o:"Map",W:"JSObject"},mangledNames:{},types:["q(d)","q(a)","d(F)","l(l)","f(d)","q(a5)","q(F)","f(a)","f(f,d)","b(d,d)","q(n?)","q(l)","b(f,f)","q(f)","f(f,ad)","k<d>()","b(F)","b(b,F)","b(@,@)","b(F,F)","f(f,a)","E<d,a>(d,a)","E<@,@>(d,k<F>)","d(a5)","~(n?,n?)","l(l,l)","@(@)","q(k<F>)","d(d)","@(d)","q(au)","a(a)","f(l)","q(k<a>)","k<l>()","f(a,a)","~(f)","0^(0^,0^)<af>","f(+(a,a))","k<f>(a)","0&()","b(b,d)","l(o<d,a>)","l(d)","b(a5,a5)","f(f,l)","b(a,a)","bt(d?)","F(F)","f(i<d>)","E<d,f>(d,f)","q(+(b,b))","k<a>(k<a>)","a(f,f)","f()","~(@,@)","o<d,ah>()","k<a>(a7)","b(i<a7>)","b(b,a7)","q(a,a)","k<l>(f)","b(o<d,b>)","@(@,d)","f(f,f,b)","f(b,q)","k<F>()","b0(k<b>,b)","b(b,b)","b()","b(b)","k<d>(d)","a(d,a)","~(q,f,f,f)","b(+(f,f),+(f,f))","~(b)","q(f,f,f,f)","bw(W)","q(N<a6>)","o<d,n?>(aR)","aR(o<d,n?>)","o<d,n?>(aU)","aU(o<d,n?>)","o<d,n?>(aA)","aA(o<d,n?>)","o<d,n?>(aI)","aI(o<d,n?>)","o<d,n?>(aQ)","aQ(o<d,n?>)","o<d,n?>(aK)","aK(o<d,n?>)","o<d,n?>(aL)","aL(o<d,n?>)","o<d,n?>(aN)","aN(o<d,n?>)","k<n>(k<au>)","k<au>(n?)","o<d,n?>(aJ)","aJ(o<d,n?>)","o<d,n?>(aT)","aT(o<d,n?>)","o<d,n?>(aS)","aS(o<d,n?>)","b(a5)","~(n?)","f(b0,b)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.Z&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cE&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.lo(v.typeUniverse,JSON.parse('{"b3":"bd","dg":"bd","bV":"bd","my":"bv","d3":{"q":[],"L":[]},"cc":{"L":[]},"cd":{"W":[]},"bd":{"W":[]},"y":{"k":["1"],"w":["1"],"W":[],"i":["1"]},"d2":{"cr":[]},"eK":{"y":["1"],"k":["1"],"w":["1"],"W":[],"i":["1"]},"bm":{"U":["1"]},"bM":{"f":[],"af":[],"aZ":["af"]},"cb":{"f":[],"b":[],"af":[],"aZ":["af"],"L":[]},"d4":{"f":[],"af":[],"aZ":["af"],"L":[]},"bq":{"d":[],"aZ":["d"],"L":[]},"bW":{"i":["2"]},"c5":{"U":["2"]},"bn":{"bW":["1","2"],"i":["2"],"i.E":"2"},"cw":{"bn":["1","2"],"bW":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"bo":{"I":["3","4"],"o":["3","4"],"I.K":"3","I.V":"4"},"bP":{"T":[]},"w":{"i":["1"]},"v":{"w":["1"],"i":["1"]},"a2":{"v":["1"],"w":["1"],"i":["1"],"v.E":"1","i.E":"1"},"Q":{"U":["1"]},"al":{"i":["2"],"i.E":"2"},"b_":{"al":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"cj":{"U":["2"]},"M":{"v":["2"],"w":["2"],"i":["2"],"v.E":"2","i.E":"2"},"G":{"i":["1"],"i.E":"1"},"aa":{"U":["1"]},"X":{"v":["1"],"w":["1"],"i":["1"],"v.E":"1","i.E":"1"},"Z":{"bX":[],"b9":[]},"cE":{"bY":[],"b9":[]},"c7":{"bB":["1","2"],"c_":["1","2"],"bu":["1","2"],"cK":["1","2"],"o":["1","2"]},"c6":{"o":["1","2"]},"ac":{"c6":["1","2"],"o":["1","2"]},"bC":{"i":["1"],"i.E":"1"},"bD":{"U":["1"]},"c8":{"b7":["1"],"bz":["1"],"w":["1"],"i":["1"]},"c9":{"c8":["1"],"b7":["1"],"bz":["1"],"w":["1"],"i":["1"]},"d0":{"ag":[],"b2":[]},"aO":{"ag":[],"b2":[]},"co":{"T":[]},"d5":{"T":[]},"dt":{"T":[]},"ag":{"b2":[]},"cR":{"ag":[],"b2":[]},"cS":{"ag":[],"b2":[]},"dr":{"ag":[],"b2":[]},"dp":{"ag":[],"b2":[]},"bJ":{"ag":[],"b2":[]},"dm":{"T":[]},"b4":{"I":["1","2"],"jr":["1","2"],"o":["1","2"],"I.K":"1","I.V":"2"},"K":{"w":["1"],"i":["1"],"i.E":"1"},"aB":{"U":["1"]},"B":{"w":["1"],"i":["1"],"i.E":"1"},"Y":{"U":["1"]},"O":{"w":["E<1,2>"],"i":["E<1,2>"],"i.E":"E<1,2>"},"ai":{"U":["E<1,2>"]},"bX":{"b9":[]},"bY":{"b9":[]},"bv":{"W":[],"L":[]},"cm":{"W":[]},"d8":{"W":[],"L":[]},"a8":{"aq":["1"],"W":[]},"bg":{"C":["f"],"a8":["f"],"k":["f"],"aq":["f"],"w":["f"],"W":[],"i":["f"],"S":["f"]},"cl":{"C":["b"],"a8":["b"],"k":["b"],"aq":["b"],"w":["b"],"W":[],"i":["b"],"S":["b"]},"d9":{"bg":[],"C":["f"],"a8":["f"],"k":["f"],"aq":["f"],"w":["f"],"W":[],"i":["f"],"S":["f"],"L":[],"C.E":"f","S.E":"f"},"ck":{"bg":[],"b0":[],"C":["f"],"a8":["f"],"k":["f"],"aq":["f"],"w":["f"],"W":[],"i":["f"],"S":["f"],"L":[],"C.E":"f","S.E":"f"},"da":{"C":["b"],"a8":["b"],"k":["b"],"aq":["b"],"w":["b"],"W":[],"i":["b"],"S":["b"],"L":[],"C.E":"b","S.E":"b"},"db":{"C":["b"],"a8":["b"],"k":["b"],"aq":["b"],"w":["b"],"W":[],"i":["b"],"S":["b"],"L":[],"C.E":"b","S.E":"b"},"dc":{"C":["b"],"a8":["b"],"k":["b"],"aq":["b"],"w":["b"],"W":[],"i":["b"],"S":["b"],"L":[],"C.E":"b","S.E":"b"},"dd":{"C":["b"],"a8":["b"],"k":["b"],"aq":["b"],"w":["b"],"W":[],"i":["b"],"S":["b"],"L":[],"C.E":"b","S.E":"b"},"de":{"C":["b"],"a8":["b"],"k":["b"],"aq":["b"],"w":["b"],"W":[],"i":["b"],"S":["b"],"L":[],"C.E":"b","S.E":"b"},"cn":{"C":["b"],"a8":["b"],"k":["b"],"aq":["b"],"w":["b"],"W":[],"i":["b"],"S":["b"],"L":[],"C.E":"b","S.E":"b"},"df":{"iV":[],"C":["b"],"a8":["b"],"k":["b"],"aq":["b"],"w":["b"],"W":[],"i":["b"],"S":["b"],"L":[],"C.E":"b","S.E":"b"},"dv":{"T":[]},"bZ":{"T":[]},"aE":{"U":["1"]},"aX":{"i":["1"],"i.E":"1"},"aW":{"b7":["1"],"jt":["1"],"bz":["1"],"w":["1"],"i":["1"]},"a3":{"U":["1"]},"C":{"k":["1"],"w":["1"],"i":["1"]},"I":{"o":["1","2"]},"cy":{"w":["2"],"i":["2"],"i.E":"2"},"cz":{"U":["2"]},"bu":{"o":["1","2"]},"bB":{"c_":["1","2"],"bu":["1","2"],"cK":["1","2"],"o":["1","2"]},"ci":{"v":["1"],"w":["1"],"i":["1"],"v.E":"1","i.E":"1"},"cx":{"U":["1"]},"b7":{"bz":["1"],"w":["1"],"i":["1"]},"cF":{"b7":["1"],"bz":["1"],"w":["1"],"i":["1"]},"aV":{"b7":["1"],"dD":["1"],"bz":["1"],"w":["1"],"i":["1"]},"dx":{"I":["d","@"],"o":["d","@"],"I.K":"d","I.V":"@"},"dy":{"v":["d"],"w":["d"],"i":["d"],"v.E":"d","i.E":"d"},"ce":{"T":[]},"d6":{"T":[]},"f":{"af":[],"aZ":["af"]},"b":{"af":[],"aZ":["af"]},"k":{"w":["1"],"i":["1"]},"af":{"aZ":["af"]},"bz":{"w":["1"],"i":["1"]},"d":{"aZ":["d"]},"du":{"bL":[]},"cP":{"T":[]},"ct":{"T":[]},"aY":{"T":[]},"cq":{"T":[]},"d_":{"T":[]},"cu":{"T":[]},"ds":{"T":[]},"bA":{"T":[]},"cU":{"T":[]},"cs":{"T":[]},"bU":{"l2":[]},"aM":{"bL":[]},"be":{"bL":[]},"aI":{"a6":[]},"bK":{"bL":[]},"aJ":{"a6":[]},"aK":{"a6":[]},"aL":{"a6":[]},"aN":{"a6":[]},"bs":{"bL":[]},"aA":{"a6":[]},"aQ":{"a6":[]},"aR":{"a6":[]},"aS":{"a6":[]},"bS":{"bL":[]},"aT":{"a6":[]},"aU":{"a6":[]},"b6":{"bL":[]},"dq":{"bp":[]},"bQ":{"bp":[]},"aP":{"C":["k<a>"],"k":["k<a>"],"w":["k<a>"],"i":["k<a>"],"C.E":"k<a>"},"dh":{"bp":[]},"kI":{"k":["b"],"w":["b"],"i":["b"]},"iV":{"k":["b"],"w":["b"],"i":["b"]},"l5":{"k":["b"],"w":["b"],"i":["b"]},"kG":{"k":["b"],"w":["b"],"i":["b"]},"l3":{"k":["b"],"w":["b"],"i":["b"]},"kH":{"k":["b"],"w":["b"],"i":["b"]},"l4":{"k":["b"],"w":["b"],"i":["b"]},"kF":{"k":["f"],"w":["f"],"i":["f"]},"b0":{"k":["f"],"w":["f"],"i":["f"]}}'))
A.ln(v.typeUniverse,JSON.parse('{"a8":1,"cF":1,"cL":1,"cT":2,"cV":2}'))
var u=(function rtii(){var t=A.ap
return{v:t("au"),bA:t("aI"),c:t("aZ<@>"),fS:t("aJ"),p:t("F"),R:t("a5"),bj:t("a6"),M:t("a7"),k:t("ah"),O:t("w<@>"),bU:t("T"),gN:t("b0"),cz:t("aK"),Z:t("b2"),gV:t("aL"),Q:t("aM"),cC:t("cZ"),aH:t("aN"),F:t("aO<f>"),J:t("aO<b>"),cS:t("i<a7>"),x:t("i<k<a>>"),cs:t("i<d>"),bM:t("i<f>"),U:t("i<@>"),hb:t("i<b>"),fW:t("y<au>"),b:t("y<F>"),l:t("y<a5>"),t:t("y<k<a>>"),fn:t("y<k<l>>"),gE:t("y<k<d>>"),gy:t("y<k<f>>"),d2:t("y<E<d,a>>"),d:t("y<n>"),g:t("y<a>"),eZ:t("y<+(d,d)>"),aK:t("y<+(d,b)>"),fD:t("y<+(f,f)>"),cb:t("y<+(d,d,f)>"),T:t("y<l>"),B:t("y<by>"),e:t("y<ad>"),s:t("y<d>"),gf:t("y<cv>"),n:t("y<f>"),gn:t("y<@>"),dC:t("y<b>"),u:t("cc"),m:t("W"),cj:t("b3"),aU:t("aq<@>"),dU:t("aA"),aP:t("N<aI>"),fb:t("N<aJ>"),h1:t("N<a6>"),bd:t("N<aK>"),cy:t("N<aL>"),ar:t("N<aN>"),g9:t("N<aA>"),h8:t("N<aQ>"),gF:t("N<aR>"),fT:t("N<aS>"),bq:t("N<aT>"),gD:t("N<aU>"),e2:t("bt"),ej:t("be"),ha:t("ci<d>"),et:t("k<au>"),j:t("k<F>"),a1:t("k<a5>"),w:t("k<k<a>>"),I:t("k<k<f>>"),e3:t("k<E<d,a>>"),i:t("k<a>"),q:t("k<l>"),cm:t("k<l>()"),dx:t("k<ad>"),a:t("k<d>"),r:t("k<f>"),_:t("k<@>"),bW:t("k<b>"),au:t("E<d,a>"),fm:t("E<d,f>"),bz:t("E<@,@>"),aB:t("o<d,a7>"),D:t("o<d,ah>"),h6:t("o<d,n>"),fK:t("o<d,a>"),fv:t("o<d,l>"),a0:t("o<d,f>"),g6:t("o<d,b>"),f:t("o<@,@>"),G:t("o<d,n?>"),d4:t("bg"),gu:t("a8<@>"),P:t("bw"),K:t("n"),H:t("a"),fu:t("bQ"),f0:t("b6"),c5:t("aQ"),gT:t("mz"),bQ:t("+()"),E:t("+(a,a)"),b7:t("+(l,aM)"),d6:t("+(l,l)"),fz:t("+(d,d)"),a6:t("+(f,f)"),dL:t("+(b,b)"),z:t("l"),aA:t("aR"),bf:t("aS"),gx:t("X<a>"),bJ:t("X<d>"),bk:t("aT"),W:t("bx"),C:t("bz<d>"),Y:t("ad"),N:t("d"),g2:t("aU"),dm:t("L"),ak:t("bV"),h:t("aV<d>"),d9:t("aX<+(b0,b)>"),bn:t("aX<+(b,b)>"),y:t("q"),bB:t("q(d)"),V:t("f"),A:t("@"),S:t("b"),gs:t("b0?"),eH:t("jk<bw>?"),an:t("W?"),f_:t("k<a>?"),bE:t("k<@>?"),fF:t("o<@,@>?"),X:t("n?"),dk:t("d?"),L:t("dz?"),ca:t("dC?"),fQ:t("q?"),cD:t("f?"),gt:t("b?"),cg:t("af?"),o:t("af"),cA:t("~(d,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a7=J.d1.prototype
B.a=J.y.prototype
B.b=J.cb.prototype
B.d=J.bM.prototype
B.l=J.bq.prototype
B.a8=J.b3.prototype
B.a9=J.cd.prototype
B.h=A.ck.prototype
B.P=J.dg.prototype
B.B=J.bV.prototype
B.v=new A.aO(A.k3(),u.F)
B.T=new A.aO(A.k3(),u.J)
B.o=new A.aO(A.k4(),u.F)
B.C=new A.aO(A.k4(),u.J)
B.U=new A.aI()
B.D=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.V=function() {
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
B.a_=function(getTagFallback) {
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
B.W=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.Z=function(hooks) {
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
B.Y=function(hooks) {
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
B.X=function(hooks) {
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
B.E=function(hooks) { return hooks; }

B.w=new A.eM()
B.i=new A.hM()
B.q=new A.bK(0,"horizontal")
B.a1=new A.b1("Non-finite branch point")
B.a2=new A.b1("Invalid branch rectangle")
B.a3=new A.b1("Unsupported routing protocol")
B.a4=new A.b1("Unsupported branch protocol")
B.a5=new A.b1("Invalid route rectangle")
B.a6=new A.b1("Non-finite route point")
B.c=new A.aM(0,"topToBottom")
B.F=new A.aM(1,"leftToRight")
B.e=new A.aM(2,"bottomToTop")
B.G=new A.aM(3,"rightToLeft")
B.aa=new A.eN(null)
B.ab=new A.eO(null)
B.H=new A.bs(0,"sources")
B.I=new A.bs(1,"sinks")
B.J=new A.bs(2,"compact")
B.n={}
B.N=new A.ac(B.n,[],A.ap("ac<d,b>"))
B.ac=new A.aA(4,1e4,2e4,B.J,B.N)
B.af=new A.be(0.5,1,"center")
B.ad=new A.be(0,0,"start")
B.ae=new A.be(1,2,"end")
B.ag=t([B.ad,B.af,B.ae],A.ap("y<be>"))
B.a0=new A.bK(1,"vertical")
B.x=t([B.q,B.a0],A.ap("y<bK>"))
B.Q=new A.b6(0,"left")
B.u=new A.b6(1,"right")
B.R=new A.b6(2,"top")
B.A=new A.b6(3,"bottom")
B.K=t([B.Q,B.u,B.R,B.A],A.ap("y<b6>"))
B.L=t([B.H,B.I,B.J],A.ap("y<bs>"))
B.aD=t([],u.b)
B.r=t([],u.l)
B.p=t([],u.t)
B.f=t([],u.g)
B.y=t([],u.T)
B.ah=t([],u.e)
B.m=t([],u.s)
B.ai=t(["Spouse groups introduce feedback ancestry between groups."],u.s)
B.t=t([B.c,B.F,B.e,B.G],A.ap("y<aM>"))
B.aq=new A.bS(0,"report")
B.S=new A.bS(1,"reject")
B.M=t([B.aq,B.S],A.ap("y<bS>"))
B.aE=new A.ac(B.n,[],A.ap("ac<d,k<ad>>"))
B.aj=new A.ac(B.n,[],A.ap("ac<d,a>"))
B.k=new A.ac(B.n,[],A.ap("ac<d,l>"))
B.aF=new A.ac(B.n,[],A.ap("ac<d,bx>"))
B.z=new A.a(0,0)
B.ak=new A.a(0,1)
B.al=new A.a(0,-1)
B.am=new A.a(1,0)
B.an=new A.a(-1,0)
B.O=new A.bQ(16,12e3,24,80,8,12,120,12,32,null,B.u,!0,!0,2,32,64,1024)
B.ao=new A.l(0,0,0,0)
B.ap=new A.bx(0,0,0,0)
B.j=new A.c9(B.n,0,A.ap("c9<d>"))
B.ar=A.aG("mt")
B.as=A.aG("mu")
B.at=A.aG("kF")
B.au=A.aG("b0")
B.av=A.aG("kG")
B.aw=A.aG("kH")
B.ax=A.aG("kI")
B.ay=A.aG("n")
B.az=A.aG("l3")
B.aA=A.aG("l4")
B.aB=A.aG("l5")
B.aC=A.aG("iV")})();(function staticFields(){$.i_=null
$.ar=A.h([],u.d)
$.jw=null
$.jg=null
$.jf=null
$.k1=null
$.k_=null
$.k9=null
$.ik=null
$.ir=null
$.j7=null
$.i5=A.h([],A.ap("y<k<n>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"mw","kc",()=>A.il("_$dart_dartClosure"))
t($,"mv","jc",()=>A.il("_$dart_dartClosure_dartJSInterop"))
t($,"mL","ko",()=>A.h([new J.d2()],A.ap("y<cr>")))
t($,"mA","ke",()=>A.b8(A.hU({
toString:function(){return"$receiver$"}})))
t($,"mB","kf",()=>A.b8(A.hU({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"mC","kg",()=>A.b8(A.hU(null)))
t($,"mD","kh",()=>A.b8(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"mG","kk",()=>A.b8(A.hU(void 0)))
t($,"mH","kl",()=>A.b8(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"mF","kj",()=>A.b8(A.jA(null)))
t($,"mE","ki",()=>A.b8(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"mJ","kn",()=>A.b8(A.jA(void 0)))
t($,"mI","km",()=>A.b8(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"mK","iF",()=>A.k7(B.ay))
t($,"mx","kd",()=>A.kQ())})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bv,SharedArrayBuffer:A.bv,ArrayBufferView:A.cm,DataView:A.d8,Float32Array:A.d9,Float64Array:A.ck,Int16Array:A.da,Int32Array:A.db,Int8Array:A.dc,Uint16Array:A.dd,Uint32Array:A.de,Uint8ClampedArray:A.cn,CanvasPixelArray:A.cn,Uint8Array:A.df})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.a8.$nativeSuperclassTag="ArrayBufferView"
A.cA.$nativeSuperclassTag="ArrayBufferView"
A.cB.$nativeSuperclassTag="ArrayBufferView"
A.bg.$nativeSuperclassTag="ArrayBufferView"
A.cC.$nativeSuperclassTag="ArrayBufferView"
A.cD.$nativeSuperclassTag="ArrayBufferView"
A.cl.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$2=function(a,b){return this(a,b)}
Function.prototype.$2$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.mk
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=diagram_worker.js.map

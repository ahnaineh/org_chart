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
if(a[b]!==t){A.mX(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.jm(b)
return new t(c,this)}:function(){if(t===null)t=A.jm(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.jm(a).prototype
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
jq(a,b,c,d){return{i:a,p:b,e:c,x:d}},
iA(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.jo==null){A.mL()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.d(A.jT("Return interceptor for "+A.J(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.ig
if(p==null)p=$.ig=A.iz(o)
q=r[p]}if(q!=null)return q
q=A.mP(a)
if(q!=null)return q
if(typeof a=="function")return B.ab
t=Object.getPrototypeOf(a)
if(t==null)return B.Q
if(t===Object.prototype)return B.Q
if(typeof r=="function"){p=$.ig
if(p==null)p=$.ig=A.iz(o)
Object.defineProperty(r,p,{value:B.B,enumerable:false,writable:true,configurable:true})
return B.B}return B.B},
jH(a,b){if(a<0||a>4294967295)throw A.d(A.aA(a,0,4294967295,"length",null))
return J.l8(new Array(a),b)},
iY(a,b){if(a<0)throw A.d(A.z("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.i("y<0>"))},
dm(a,b){if(a<0)throw A.d(A.z("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.i("y<0>"))},
l8(a,b){var t=A.f(a,b.i("y<0>"))
t.$flags=1
return t},
l9(a,b){var t=u.c
return J.iT(t.a(a),t.a(b))},
bO(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bU.prototype
return J.cl.prototype}if(typeof a=="string")return J.bv.prototype
if(a==null)return J.ck.prototype
if(typeof a=="boolean")return J.dn.prototype
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b7.prototype
if(typeof a=="symbol")return J.bW.prototype
if(typeof a=="bigint")return J.bV.prototype
return a}if(a instanceof A.n)return a
return J.iA(a)},
K(a){if(typeof a=="string")return J.bv.prototype
if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b7.prototype
if(typeof a=="symbol")return J.bW.prototype
if(typeof a=="bigint")return J.bV.prototype
return a}if(a instanceof A.n)return a
return J.iA(a)},
a5(a){if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b7.prototype
if(typeof a=="symbol")return J.bW.prototype
if(typeof a=="bigint")return J.bV.prototype
return a}if(a instanceof A.n)return a
return J.iA(a)},
mE(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bU.prototype
return J.cl.prototype}if(a==null)return a
if(!(a instanceof A.n))return J.bm.prototype
return a},
mF(a){if(typeof a=="number")return J.bu.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bm.prototype
return a},
mG(a){if(typeof a=="number")return J.bu.prototype
if(typeof a=="string")return J.bv.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bm.prototype
return a},
mH(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.b7.prototype
if(typeof a=="symbol")return J.bW.prototype
if(typeof a=="bigint")return J.bV.prototype
return a}if(a instanceof A.n)return a
return J.iA(a)},
a2(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bO(a).N(a,b)},
kK(a,b){if(typeof a=="number"&&typeof b=="number")return a-b
return J.mF(a).P(a,b)},
cb(a,b){return J.a5(a).p(a,b)},
kL(a,b,c){return J.mH(a).bN(a,b,c)},
iT(a,b){return J.mG(a).F(a,b)},
ju(a,b){return J.a5(a).G(a,b)},
jv(a,b,c,d){return J.a5(a).U(a,b,c,d)},
kM(a,b){return J.a5(a).K(a,b)},
kN(a){return J.a5(a).gC(a)},
at(a){return J.bO(a).gL(a)},
d4(a){return J.K(a).gv(a)},
kO(a){return J.a5(a).gau(a)},
x(a){return J.a5(a).gn(a)},
al(a){return J.K(a).gm(a)},
jw(a){return J.a5(a).gbY(a)},
kP(a){return J.bO(a).gM(a)},
dV(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.mE(a).gbi(a)},
b2(a,b,c){return J.a5(a).a4(a,b,c)},
bg(a){return J.bO(a).q(a)},
dk:function dk(){},
dn:function dn(){},
ck:function ck(){},
cm:function cm(){},
bh:function bh(){},
dz:function dz(){},
bm:function bm(){},
b7:function b7(){},
bV:function bV(){},
bW:function bW(){},
y:function y(a){this.$ti=a},
dl:function dl(){},
eY:function eY(a){this.$ti=a},
bq:function bq(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bu:function bu(){},
bU:function bU(){},
cl:function cl(){},
bv:function bv(){}},A={iZ:function iZ(){},
jB(a,b,c){if(u.d.b(a))return new A.cH(a,b.i("@<0>").D(c).i("cH<1,2>"))
return new A.br(a,b.i("@<0>").D(c).i("br<1,2>"))},
lb(a){return new A.bx("Field '"+a+"' has not been initialized.")},
la(a){return new A.bx("Field '"+a+"' has already been initialized.")},
bl(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
j7(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
jj(a,b,c){return a},
jp(a){var t,s
for(t=$.aw.length,s=0;s<t;++s)if(a===$.aw[s])return!0
return!1},
i1(a,b,c,d){A.bZ(b,"start")
if(c!=null){A.bZ(c,"end")
if(b>c)A.b1(A.aA(b,0,c,"start",null))}return new A.Y(a,b,c,d.i("Y<0>"))},
aU(a,b,c,d){if(u.d.b(a))return new A.b4(a,b,c.i("@<0>").D(d).i("b4<1,2>"))
return new A.aq(a,b,c.i("@<0>").D(d).i("aq<1,2>"))},
ao(){return new A.bF("No element")},
l5(){return new A.bF("Too many elements")},
jF(){return new A.bF("Too few elements")},
dE(a,b,c,d,e){if(c-b<=32)A.ls(a,b,c,d,e)
else A.lr(a,b,c,d,e)},
ls(a,b,c,d,e){var t,s,r,q,p,o
for(t=b+1,s=J.K(a);t<=c;++t){r=s.h(a,t)
q=t
for(;;){if(q>b){p=d.$2(s.h(a,q-1),r)
if(typeof p!=="number")return p.a1()
p=p>0}else p=!1
if(!p)break
o=q-1
s.j(a,q,s.h(a,o))
q=o}s.j(a,q,r)}},
lr(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k=B.b.T(a4-a3+1,6),j=a3+k,i=a4-k,h=B.b.T(a3+a4,2),g=h-k,f=h+k,e=J.K(a2),d=e.h(a2,j),c=e.h(a2,g),b=e.h(a2,h),a=e.h(a2,f),a0=e.h(a2,i),a1=a5.$2(d,c)
if(typeof a1!=="number")return a1.a1()
if(a1>0){t=c
c=d
d=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.a1()
if(a1>0){t=a0
a0=a
a=t}a1=a5.$2(d,b)
if(typeof a1!=="number")return a1.a1()
if(a1>0){t=b
b=d
d=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.a1()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(d,a)
if(typeof a1!=="number")return a1.a1()
if(a1>0){t=a
a=d
d=t}a1=a5.$2(b,a)
if(typeof a1!=="number")return a1.a1()
if(a1>0){t=a
a=b
b=t}a1=a5.$2(c,a0)
if(typeof a1!=="number")return a1.a1()
if(a1>0){t=a0
a0=c
c=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.a1()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.a1()
if(a1>0){t=a0
a0=a
a=t}e.j(a2,j,d)
e.j(a2,h,b)
e.j(a2,i,a0)
e.j(a2,g,e.h(a2,a3))
e.j(a2,f,e.h(a2,a4))
s=a3+1
r=a4-1
q=J.a2(a5.$2(c,a),0)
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
A.dE(a2,a3,s-2,a5,a6)
A.dE(a2,r+2,a4,a5,a6)
if(q)return
if(s<j&&r>i){while(J.a2(a5.$2(e.h(a2,s),c),0))++s
while(J.a2(a5.$2(e.h(a2,r),a),0))--r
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
break}}A.dE(a2,s,r,a5,a6)}else A.dE(a2,s,r,a5,a6)},
c3:function c3(){},
cd:function cd(a,b){this.a=a
this.$ti=b},
br:function br(a,b){this.a=a
this.$ti=b},
cH:function cH(a,b){this.a=a
this.$ti=b},
bs:function bs(a,b){this.a=a
this.$ti=b},
eb:function eb(a,b){this.a=a
this.b=b},
ea:function ea(a){this.a=a},
bx:function bx(a){this.a=a},
i_:function i_(){},
w:function w(){},
q:function q(){},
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
aq:function aq(a,b,c){this.a=a
this.b=b
this.$ti=c},
b4:function b4(a,b,c){this.a=a
this.b=b
this.$ti=c},
cr:function cr(a,b,c){var _=this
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
ac:function ac(a,b,c){this.a=a
this.b=b
this.$ti=c},
ci:function ci(a){this.$ti=a},
cj:function cj(a){this.$ti=a},
T:function T(){},
X:function X(a,b){this.a=a
this.$ti=b},
ad(a,b,c){var t,s,r,q,p,o,n,m=A.ag(a.gE(),!0,b),l=m.length,k=0
for(;;){if(!(k<l)){t=!0
break}s=m[k]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++k}if(t){r={}
for(q=0,k=0;k<m.length;m.length===l||(0,A.u)(m),++k,q=p){s=m[k]
c.a(a.h(0,s))
p=q+1
r[s]=q}o=A.ag(a.gI(),!0,c)
n=new A.ae(r,o,b.i("@<0>").D(c).i("ae<1,2>"))
n.$keys=m
return n}return new A.cf(A.j1(a,b,c),b.i("@<0>").D(c).i("cf<1,2>"))},
kZ(){throw A.d(A.aB("Cannot modify unmodifiable Map"))},
l_(){throw A.d(A.aB("Cannot modify constant Set"))},
kw(a){var t=A.kv(a)
if(t!=null)return t
return"minified:"+a},
ni(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
J(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.bg(a)
return t},
dB(a){var t,s=$.jO
if(s==null)s=$.jO=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
dC(a){var t,s,r,q
if(a instanceof A.n)return A.ar(A.a1(a),null)
t=J.bO(a)
if(t===B.aa||t===B.ac||u.ak.b(a)){s=B.E(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.ar(A.a1(a),null)},
jP(a){var t,s,r
if(a==null||typeof a=="number"||A.jg(a))return J.bg(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.am)return a.q(0)
if(a instanceof A.bd)return a.bK(!0)
t=$.kJ()
for(s=0;s<1;++s){r=t[s].df(a)
if(r!=null)return r}return"Instance of '"+A.dC(a)+"'"},
ab(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.b3(t,10)|55296)>>>0,t&1023|56320)}throw A.d(A.aA(a,0,1114111,null,null))},
aE(a){throw A.d(A.kk(a))},
a(a,b){if(a==null)J.al(a)
throw A.d(A.dT(a,b))},
dT(a,b){var t,s="index"
if(!A.kf(b))return new A.aM(!0,b,s,null)
t=A.A(J.al(a))
if(b<0||b>=t)return A.eW(b,t,a,null,s)
return A.lk(b,s)},
my(a,b,c){if(a<0||a>c)return A.aA(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.aA(b,a,c,"end",null)
return new A.aM(!0,b,"end",null)},
kk(a){return new A.aM(!0,a,null,null)},
jk(a){return a},
d(a){return A.a0(a,new Error())},
a0(a,b){var t
if(a==null)a=new A.cD()
b.dartException=a
t=A.mY
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
mY(){return J.bg(this.dartException)},
b1(a,b){throw A.a0(a,b==null?new Error():b)},
H(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.b1(A.m0(a,b,c),t)},
m0(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.cE("'"+t+"': Cannot "+p+" "+m+l+o)},
u(a){throw A.d(A.P(a))},
bc(a){var t,s,r,q,p,o
a=A.mT(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.f([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.i7(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
i8(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
jS(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
j_(a,b){var t=b==null,s=t?null:b.method
return new A.dp(a,s,t?null:b.receiver)},
js(a){if(a==null)return new A.fQ(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bQ(a,a.dartException)
return A.ms(a)},
bQ(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
ms(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.b3(s,16)&8191)===10)switch(r){case 438:return A.bQ(a,A.j_(A.J(t)+" (Error "+r+")",null))
case 445:case 5007:A.J(t)
return A.bQ(a,new A.cx())}}if(a instanceof TypeError){q=$.kz()
p=$.kA()
o=$.kB()
n=$.kC()
m=$.kF()
l=$.kG()
k=$.kE()
$.kD()
j=$.kI()
i=$.kH()
h=q.a5(t)
if(h!=null)return A.bQ(a,A.j_(A.t(t),h))
else{h=p.a5(t)
if(h!=null){h.method="call"
return A.bQ(a,A.j_(A.t(t),h))}else if(o.a5(t)!=null||n.a5(t)!=null||m.a5(t)!=null||l.a5(t)!=null||k.a5(t)!=null||n.a5(t)!=null||j.a5(t)!=null||i.a5(t)!=null){A.t(t)
return A.bQ(a,new A.cx())}}return A.bQ(a,new A.dJ(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.cC()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.bQ(a,new A.aM(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.cC()
return a},
ks(a){if(a==null)return J.at(a)
if(typeof a=="object")return A.dB(a)
return J.at(a)},
mC(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.j(0,a[t],a[s])}return b},
mD(a,b){var t,s=a.length
for(t=0;t<s;++t)b.p(0,a[t])
return b},
m9(a,b,c,d,e,f){u.a.a(a)
switch(A.A(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.ic("Unsupported number of arguments for wrapped closure"))},
mu(a,b){var t=a.$identity
if(!!t)return t
t=A.mv(a,b)
a.$identity=t
return t},
mv(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.m9)},
kY(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.dF().constructor.prototype):Object.create(new A.bR(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.jC(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.kU(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.jC(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
kU(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.kQ)}throw A.d("Error in functionType of tearoff")},
kV(a,b,c,d){var t=A.jA
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
jC(a,b,c,d){if(c)return A.kX(a,b,d)
return A.kV(b.length,d,a,b)},
kW(a,b,c,d){var t=A.jA,s=A.kR
switch(b?-1:a){case 0:throw A.d(new A.dD("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
kX(a,b,c){var t,s
if($.jy==null)$.jy=A.jx("interceptor")
if($.jz==null)$.jz=A.jx("receiver")
t=b.length
s=A.kW(t,c,a,b)
return s},
jm(a){return A.kY(a)},
kQ(a,b){return A.cY(v.typeUniverse,A.a1(a.a),b)},
jA(a){return a.a},
kR(a){return a.b},
jx(a){var t,s,r,q=new A.bR("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.d(A.z("Field name "+a+" not found.",null))},
iz(a){return v.getIsolateTag(a)},
nh(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
mP(a){var t,s,r,q,p,o=A.t($.km.$1(a)),n=$.iy[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.iE[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.d0($.kj.$2(a,o))
if(r!=null){n=$.iy[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.iE[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.iF(t)
$.iy[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.iE[o]=t
return t}if(q==="-"){p=A.iF(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.kt(a,t)
if(q==="*")throw A.d(A.jT(o))
if(v.leafTags[o]===true){p=A.iF(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.kt(a,t)},
kt(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.jq(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
iF(a){return J.jq(a,!1,null,!!a.$iau)},
mR(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.iF(t)
else return J.jq(t,c,null,null)},
mL(){if(!0===$.jo)return
$.jo=!0
A.mM()},
mM(){var t,s,r,q,p,o,n,m
$.iy=Object.create(null)
$.iE=Object.create(null)
A.mK()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.ku.$1(p)
if(o!=null){n=A.mR(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
mK(){var t,s,r,q,p,o,n=B.Y()
n=A.c9(B.Z,A.c9(B.a_,A.c9(B.F,A.c9(B.F,A.c9(B.a0,A.c9(B.a1,A.c9(B.a2(B.E),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.km=new A.iB(q)
$.kj=new A.iC(p)
$.ku=new A.iD(o)},
c9(a,b){return a(b)||b},
mx(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
mT(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
S:function S(a,b){this.a=a
this.b=b},
cT:function cT(a,b,c){this.a=a
this.b=b
this.c=c},
cf:function cf(a,b){this.a=a
this.$ti=b},
ce:function ce(){},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
bI:function bI(a,b){this.a=a
this.$ti=b},
bJ:function bJ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cg:function cg(){},
ch:function ch(a,b,c){this.a=a
this.b=b
this.$ti=c},
di:function di(){},
aT:function aT(a,b){this.a=a
this.$ti=b},
cB:function cB(){},
i7:function i7(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cx:function cx(){},
dp:function dp(a,b,c){this.a=a
this.b=b
this.c=c},
dJ:function dJ(a){this.a=a},
fQ:function fQ(a){this.a=a},
am:function am(){},
d7:function d7(){},
d8:function d8(){},
dH:function dH(){},
dF:function dF(){},
bR:function bR(a,b){this.a=a
this.b=b},
dD:function dD(a){this.a=a},
b8:function b8(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eZ:function eZ(a){this.a=a},
fM:function fM(a,b){this.a=a
this.b=b
this.c=null},
I:function I(a,b){this.a=a
this.$ti=b},
aH:function aH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
C:function C(a,b){this.a=a
this.$ti=b},
a9:function a9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
V:function V(a,b){this.a=a
this.$ti=b},
av:function av(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
iB:function iB(a){this.a=a},
iC:function iC(a){this.a=a},
iD:function iD(a){this.a=a},
bd:function bd(){},
c4:function c4(){},
c5:function c5(){},
mX(a){throw A.a0(new A.bx("Field '"+a+"' has been assigned during initialization."),new Error())},
dU(){throw A.a0(A.lb(""),new Error())},
jr(){throw A.a0(A.la(""),new Error())},
ly(a){var t=new A.ie(a)
return t.b=t},
ie:function ie(a){this.b=null
this.c=a},
d1(a){var t,s,r
if(u.aP.b(a))return a
t=J.K(a)
s=A.af(t.gm(a),null,!1,u.A)
for(r=0;r<t.gm(a);++r)B.a.j(s,r,t.h(a,r))
return s},
li(a,b,c){return new Float64Array(a,b,c)},
be(a,b,c){if(a>>>0!==a||a>=c)throw A.d(A.dT(b,a))},
bo(a,b,c){var t
if(!(a>>>0!==a))t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.d(A.my(a,b,c))
return b},
bB:function bB(){},
cv:function cv(){},
ir:function ir(a){this.a=a},
ds:function ds(){},
aa:function aa(){},
bj:function bj(){},
cu:function cu(){},
dt:function dt(){},
cs:function cs(){},
du:function du(){},
ct:function ct(){},
dv:function dv(){},
dw:function dw(){},
dx:function dx(){},
cw:function cw(){},
dy:function dy(){},
cP:function cP(){},
cQ:function cQ(){},
cR:function cR(){},
cS:function cS(){},
j6(a,b){var t=b.c
return t==null?b.c=A.cW(a,"jD",[b.x]):t},
jQ(a){var t=a.w
if(t===6||t===7)return A.jQ(a.x)
return t===11||t===12},
lo(a){return a.as},
ai(a){return A.iq(v.typeUniverse,a,!1)},
mO(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.bp(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
bp(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bp(a0,t,a2,a3)
if(s===t)return a1
return A.k5(a0,s,!0)
case 7:t=a1.x
s=A.bp(a0,t,a2,a3)
if(s===t)return a1
return A.k4(a0,s,!0)
case 8:r=a1.y
q=A.c8(a0,r,a2,a3)
if(q===r)return a1
return A.cW(a0,a1.x,q)
case 9:p=a1.x
o=A.bp(a0,p,a2,a3)
n=a1.y
m=A.c8(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.jc(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.c8(a0,k,a2,a3)
if(j===k)return a1
return A.k6(a0,l,j)
case 11:i=a1.x
h=A.bp(a0,i,a2,a3)
g=a1.y
f=A.mp(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.k3(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.c8(a0,e,a2,a3)
p=a1.x
o=A.bp(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.jd(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.d(A.d6("Attempted to substitute unexpected RTI kind "+a))}},
c8(a,b,c,d){var t,s,r,q,p=b.length,o=A.is(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bp(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
mq(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.is(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bp(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
mp(a,b,c,d){var t,s=b.a,r=A.c8(a,s,c,d),q=b.b,p=A.c8(a,q,c,d),o=b.c,n=A.mq(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.dM()
t.a=r
t.b=p
t.c=n
return t},
f(a,b){a[v.arrayRti]=b
return a},
ix(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.mJ(t)
return a.$S()}return null},
mN(a,b){var t
if(A.jQ(b))if(a instanceof A.am){t=A.ix(a)
if(t!=null)return t}return A.a1(a)},
a1(a){if(a instanceof A.n)return A.l(a)
if(Array.isArray(a))return A.v(a)
return A.jf(J.bO(a))},
v(a){var t=a[v.arrayRti],s=u.gn
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
l(a){var t=a.$ti
return t!=null?t:A.jf(a)},
jf(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.m7(a,t)},
m7(a,b){var t=a instanceof A.am?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.lS(v.typeUniverse,t.name)
b.$ccache=s
return s},
mJ(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.iq(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
mI(a){return A.bf(A.l(a))},
jn(a){var t=A.ix(a)
return A.bf(t==null?A.a1(a):t)},
ji(a){var t
if(a instanceof A.bd)return A.mA(a.$r,a.aZ())
t=a instanceof A.am?A.ix(a):null
if(t!=null)return t
if(u.dm.b(a))return J.kP(a).a
if(Array.isArray(a))return A.v(a)
return A.a1(a)},
bf(a){var t=a.r
return t==null?a.r=new A.ip(a):t},
mA(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.a(r,0)
t=A.cY(v.typeUniverse,A.ji(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.k8(v.typeUniverse,t,A.ji(r[s]))}return A.cY(v.typeUniverse,t,a)},
aL(a){return A.bf(A.iq(v.typeUniverse,a,!1))},
m6(a){var t=this
t.b=A.mo(t)
return t.b(a)},
mo(a){var t,s,r,q,p
if(a===u.K)return A.mf
if(A.bP(a))return A.mj
t=a.w
if(t===6)return A.m4
if(t===1)return A.kh
if(t===7)return A.ma
s=A.mn(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.bP)){a.f="$i"+r
if(r==="k")return A.md
if(a===u.m)return A.mc
return A.mi}}else if(t===10){q=A.mx(a.x,a.y)
p=q==null?A.kh:q
return p==null?A.kb(p):p}return A.m2},
mn(a){if(a.w===8){if(a===u.S)return A.kf
if(a===u.V||a===u.o)return A.me
if(a===u.N)return A.mh
if(a===u.y)return A.jg}return null},
m5(a){var t=this,s=A.m1
if(A.bP(t))s=A.lY
else if(t===u.K)s=A.kb
else if(A.ca(t)){s=A.m3
if(t===u.gt)s=A.je
else if(t===u.dk)s=A.d0
else if(t===u.fQ)s=A.lV
else if(t===u.cg)s=A.it
else if(t===u.cD)s=A.lW
else if(t===u.an)s=A.lX}else if(t===u.S)s=A.A
else if(t===u.N)s=A.t
else if(t===u.y)s=A.bN
else if(t===u.o)s=A.D
else if(t===u.V)s=A.Z
else if(t===u.m)s=A.dR
t.a=s
return t.a(a)},
m2(a){var t=this
if(a==null)return A.ca(t)
return A.kn(v.typeUniverse,A.mN(a,t),t)},
m4(a){if(a==null)return!0
return this.x.b(a)},
mi(a){var t,s=this
if(a==null)return A.ca(s)
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.bO(a)[t]},
md(a){var t,s=this
if(a==null)return A.ca(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.bO(a)[t]},
mc(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
kg(a){if(typeof a=="object"){if(a instanceof A.n)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
m1(a){var t=this
if(a==null){if(A.ca(t))return a}else if(t.b(a))return a
throw A.a0(A.kc(a,t),new Error())},
m3(a){var t=this
if(a==null||t.b(a))return a
throw A.a0(A.kc(a,t),new Error())},
kc(a,b){return new A.c6("TypeError: "+A.jX(a,A.ar(b,null)))},
jl(a,b,c,d){if(A.kn(v.typeUniverse,a,b))return a
throw A.a0(A.lK("The type argument '"+A.ar(a,null)+"' is not a subtype of the type variable bound '"+A.ar(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
jX(a,b){return A.de(a)+": type '"+A.ar(A.ji(a),null)+"' is not a subtype of type '"+b+"'"},
lK(a){return new A.c6("TypeError: "+a)},
aD(a,b){return new A.c6("TypeError: "+A.jX(a,b))},
ma(a){var t=this
return t.x.b(a)||A.j6(v.typeUniverse,t).b(a)},
mf(a){return a!=null},
kb(a){if(a!=null)return a
throw A.a0(A.aD(a,"Object"),new Error())},
mj(a){return!0},
lY(a){return a},
kh(a){return!1},
jg(a){return!0===a||!1===a},
bN(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a0(A.aD(a,"bool"),new Error())},
lV(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a0(A.aD(a,"bool?"),new Error())},
Z(a){if(typeof a=="number")return a
throw A.a0(A.aD(a,"double"),new Error())},
lW(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a0(A.aD(a,"double?"),new Error())},
kf(a){return typeof a=="number"&&Math.floor(a)===a},
A(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a0(A.aD(a,"int"),new Error())},
je(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a0(A.aD(a,"int?"),new Error())},
me(a){return typeof a=="number"},
D(a){if(typeof a=="number")return a
throw A.a0(A.aD(a,"num"),new Error())},
it(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a0(A.aD(a,"num?"),new Error())},
mh(a){return typeof a=="string"},
t(a){if(typeof a=="string")return a
throw A.a0(A.aD(a,"String"),new Error())},
d0(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a0(A.aD(a,"String?"),new Error())},
dR(a){if(A.kg(a))return a
throw A.a0(A.aD(a,"JSObject"),new Error())},
lX(a){if(a==null)return a
if(A.kg(a))return a
throw A.a0(A.aD(a,"JSObject?"),new Error())},
ki(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.ar(a[r],b)
return t},
mm(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.ki(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.ar(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
kd(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.f([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.p(a3,"T"+(s+r))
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
if(m===8){q=A.mr(a.x)
p=a.y
return p.length>0?q+("<"+A.ki(p,b)+">"):q}if(m===10)return A.mm(a,b)
if(m===11)return A.kd(a,b,null)
if(m===12)return A.kd(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
mr(a){var t=A.kv(a)
if(t!=null)return t
return"minified:"+a},
lT(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
lS(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.iq(a,b,!1)
else if(typeof n=="number"){t=n
s=A.cX(a,5,"#")
r=A.is(t)
for(q=0;q<t;++q)r[q]=s
p=A.cW(a,b,r)
o[b]=p
return p}else return n},
lR(a,b){return A.k9(a.tR,b)},
lQ(a,b){return A.k9(a.eT,b)},
iq(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.k7(a,null,b,!1)
s.set(b,t)
return t},
cY(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.k7(a,b,c,!0)
r.set(c,s)
return s},
k8(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.jc(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
k7(a,b,c,d){return A.lH(A.lB(a,b,c,d))},
bn(a,b){b.a=A.m5
b.b=A.m6
return b},
cX(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aJ(null,null)
t.w=b
t.as=c
s=A.bn(a,t)
a.eC.set(c,s)
return s},
k5(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.lO(a,b,s,c)
a.eC.set(s,t)
return t},
lO(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.bP(b))if(!(b===u.P||b===u.u))if(t!==6)s=t===7&&A.ca(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.aJ(null,null)
r.w=6
r.x=b
r.as=c
return A.bn(a,r)},
k4(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.lM(a,b,s,c)
a.eC.set(s,t)
return t},
lM(a,b,c,d){var t,s
if(d){t=b.w
if(A.bP(b)||b===u.K)return b
else if(t===1)return A.cW(a,"jD",[b])
else if(b===u.P||b===u.u)return u.eH}s=new A.aJ(null,null)
s.w=7
s.x=b
s.as=c
return A.bn(a,s)},
lP(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aJ(null,null)
t.w=13
t.x=b
t.as=r
s=A.bn(a,t)
a.eC.set(r,s)
return s},
cV(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
lL(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
cW(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.cV(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aJ(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bn(a,s)
a.eC.set(q,r)
return r},
jc(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.cV(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aJ(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bn(a,p)
a.eC.set(r,o)
return o},
k6(a,b,c){var t,s,r="+"+(b+"("+A.cV(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aJ(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bn(a,t)
a.eC.set(r,s)
return s},
k3(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.cV(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.cV(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.lL(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aJ(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bn(a,q)
a.eC.set(s,p)
return p},
jd(a,b,c,d){var t,s=b.as+("<"+A.cV(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.lN(a,b,c,s,d)
a.eC.set(s,t)
return t},
lN(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.is(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bp(a,b,s,0)
n=A.c8(a,c,s,0)
return A.jd(a,o,n,c!==n)}}m=new A.aJ(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bn(a,m)},
lB(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
lH(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.lD(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.k_(a,s,m,l,!1)
else if(r===46)s=A.k_(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bK(a.u,a.e,l.pop()))
break
case 94:l.push(A.lP(a.u,l.pop()))
break
case 35:l.push(A.cX(a.u,5,"#"))
break
case 64:l.push(A.cX(a.u,2,"@"))
break
case 126:l.push(A.cX(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.lF(a,l)
break
case 38:A.lE(a,l)
break
case 63:q=a.u
l.push(A.k5(q,A.bK(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.k4(q,A.bK(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.lC(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.k0(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.lI(a.u,a.e,p)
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
return A.bK(a.u,a.e,n)},
lD(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
k_(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.lT(t,p.x)[q]
if(o==null)A.b1('No "'+q+'" in "'+A.lo(p)+'"')
d.push(A.cY(t,p,o))}else d.push(q)
return n},
lF(a,b){var t,s=a.u,r=A.jZ(a,b),q=b.pop()
if(typeof q=="string")b.push(A.cW(s,q,r))
else{t=A.bK(s,a.e,q)
switch(t.w){case 11:b.push(A.jd(s,t,r,a.n))
break
default:b.push(A.jc(s,t,r))
break}}},
lC(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.jZ(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bK(q,a.e,p)
r=new A.dM()
r.a=t
r.b=o
r.c=n
b.push(A.k3(q,s,r))
return
case-4:b.push(A.k6(q,b.pop(),t))
return
default:throw A.d(A.d6("Unexpected state under `()`: "+A.J(p)))}},
lE(a,b){var t=b.pop()
if(0===t){b.push(A.cX(a.u,1,"0&"))
return}if(1===t){b.push(A.cX(a.u,4,"1&"))
return}throw A.d(A.d6("Unexpected extended operation "+A.J(t)))},
jZ(a,b){var t=b.splice(a.p)
A.k0(a.u,a.e,t)
a.p=b.pop()
return t},
bK(a,b,c){if(typeof c=="string")return A.cW(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.lG(a,b,c)}else return c},
k0(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bK(a,b,c[t])},
lI(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bK(a,b,c[t])},
lG(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.d(A.d6("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.d(A.d6("Bad index "+c+" for "+b.q(0)))},
kn(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.a_(a,b,null,c,null)
s.set(c,t)}return t},
a_(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.bP(d))return!0
t=b.w
if(t===4)return!0
if(A.bP(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.a_(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.u){if(r===7)return A.a_(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.K){if(t===7)return A.a_(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.a_(a,b.x,c,d,e))return!1
return A.a_(a,A.j6(a,b),c,d,e)}if(t===6)return A.a_(a,q,c,d,e)&&A.a_(a,b.x,c,d,e)
if(r===7){if(A.a_(a,b,c,d.x,e))return!0
return A.a_(a,b,c,A.j6(a,d),e)}if(r===6)return A.a_(a,b,c,q,e)||A.a_(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.a)return!0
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
if(!A.a_(a,k,c,j,e)||!A.a_(a,j,e,k,c))return!1}return A.ke(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.ke(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.mb(a,b,c,d,e)}if(p&&r===10)return A.mg(a,b,c,d,e)
return!1},
ke(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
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
mb(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.cY(a,b,s[p])
return A.ka(a,q,null,c,d.y,e)}return A.ka(a,b.y,null,c,d.y,e)},
ka(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.a_(a,b[t],d,e[t],f))return!1
return!0},
mg(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.a_(a,s[t],c,r[t],e))return!1
return!0},
ca(a){var t=a.w,s=!0
if(!(a===u.P||a===u.u))if(!A.bP(a))if(t!==6)s=t===7&&A.ca(a.x)
return s},
bP(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
k9(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
is(a){return a>0?new Array(a):v.typeUniverse.sEA},
aJ:function aJ(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dM:function dM(){this.c=this.b=this.a=null},
ip:function ip(a){this.a=a},
dL:function dL(){},
c6:function c6(a){this.a=a},
k2(a,b,c){return 0},
aK:function aK(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aC:function aC(a,b){this.a=a
this.$ti=b},
l2(a,b){return new A.cJ(a.i("@<0>").D(b).i("cJ<1,2>"))},
jY(a,b){var t=a[b]
return t===a?null:t},
ja(a,b,c){if(c==null)a[b]=a
else a[b]=c},
j9(){var t=Object.create(null)
A.ja(t,"<non-identifier-key>",t)
delete t["<non-identifier-key>"]
return t},
jK(a,b){return new A.b8(a.i("@<0>").D(b).i("b8<1,2>"))},
as(a,b,c){return b.i("@<0>").D(c).i("jJ<1,2>").a(A.mC(a,new A.b8(b.i("@<0>").D(c).i("b8<1,2>"))))},
j(a,b){return new A.b8(a.i("@<0>").D(b).i("b8<1,2>"))},
cp(a){return new A.b0(a.i("b0<0>"))},
b9(a){return new A.b0(a.i("b0<0>"))},
aI(a,b){return b.i("jL<0>").a(A.mD(a,new A.b0(b.i("b0<0>"))))},
jb(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
cL(a,b,c){var t=new A.a4(a,b,c.i("a4<0>"))
t.c=a.e
return t},
jG(a,b){var t=J.x(a)
if(t.k())return t.gl()
return null},
j1(a,b,c){var t=A.jK(b,c)
a.K(0,new A.fN(t,b,c))
return t},
dr(a,b,c){var t=A.jK(b,c)
t.t(0,a)
return t},
j2(a,b){var t,s=A.cp(b)
for(t=J.x(a);t.k();)s.p(0,b.a(t.gl()))
return s},
bX(a,b){var t=A.cp(b)
t.t(0,a)
return t},
lg(a,b){var t=u.c
return B.d.F(t.a(a),t.a(b))},
j3(a){var t,s
if(A.jp(a))return"{...}"
t=new A.c2("")
try{s={}
B.a.p($.aw,a)
t.a+="{"
s.a=!0
a.K(0,new A.fP(s,t))
t.a+="}"}finally{if(0>=$.aw.length)return A.a($.aw,-1)
$.aw.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
lh(a){return 8},
lU(){throw A.d(A.aB("Cannot change an unmodifiable set"))},
cJ:function cJ(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
id:function id(a){this.a=a},
bH:function bH(a,b){this.a=a
this.$ti=b},
cK:function cK(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b0:function b0(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dP:function dP(a){this.a=a
this.b=null},
a4:function a4(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
fN:function fN(a,b,c){this.a=a
this.b=b
this.c=c},
B:function B(){},
G:function G(){},
fO:function fO(a){this.a=a},
fP:function fP(a,b){this.a=a
this.b=b},
cN:function cN(a,b){this.a=a
this.$ti=b},
cO:function cO(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cZ:function cZ(){},
bA:function bA(){},
bG:function bG(a,b){this.a=a
this.$ti=b},
cq:function cq(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
cM:function cM(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
bb:function bb(){},
cU:function cU(){},
dQ:function dQ(){},
b_:function b_(a,b){this.a=a
this.$ti=b},
c7:function c7(){},
d_:function d_(){},
ml(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.js(s)
r=A.df(String(t))
throw A.d(r)}r=A.iu(q)
return r},
iu(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dN(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.iu(a[t])
return a},
jI(a,b,c){return new A.cn(a,b)},
m_(a){return a.dX()},
lz(a,b){return new A.ii(a,[],A.mw())},
lA(a,b,c){var t,s=new A.c2(""),r=A.lz(s,b)
r.aN(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dN:function dN(a,b){this.a=a
this.b=b
this.c=null},
ih:function ih(a){this.a=a},
dO:function dO(a){this.a=a},
d9:function d9(){},
db:function db(){},
cn:function cn(a,b){this.a=a
this.b=b},
dq:function dq(a,b){this.a=a
this.b=b},
f_:function f_(){},
f1:function f1(a){this.b=a},
f0:function f0(a){this.a=a},
ij:function ij(){},
ik:function ik(a,b){this.a=a
this.b=b},
ii:function ii(a,b,c){this.c=a
this.a=b
this.b=c},
af(a,b,c,d){var t,s=c?J.iY(a,d):J.jH(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
ag(a,b,c){var t,s=A.f([],c.i("y<0>"))
for(t=J.x(a);t.k();)B.a.p(s,c.a(t.gl()))
if(b)return s
s.$flags=1
return s},
r(a,b){var t,s
if(Array.isArray(a))return A.f(a.slice(0),b.i("y<0>"))
t=A.f([],b.i("y<0>"))
for(s=J.x(a);s.k();)B.a.p(t,s.gl())
return t},
ap(a,b){var t=A.ag(a,!1,b)
t.$flags=3
return t},
jR(a,b,c){var t=J.x(b)
if(!t.k())return a
if(c.length===0){do a+=A.J(t.gl())
while(t.k())}else{a+=A.J(t.gl())
while(t.k())a=a+c+A.J(t.gl())}return a},
dd(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.d(A.cc(b,"name","No enum value with that name"))},
de(a){if(typeof a=="number"||A.jg(a)||a==null)return J.bg(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jP(a)},
d6(a){return new A.d5(a)},
z(a,b){return new A.aM(!1,null,b,a)},
cc(a,b,c){return new A.aM(!0,a,b,c)},
lk(a,b){return new A.cz(null,null,!0,a,b,"Value not in range")},
aA(a,b,c,d,e){return new A.cz(b,c,!0,a,d,"Invalid value")},
c_(a,b,c){if(0>a||a>c)throw A.d(A.aA(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.aA(b,a,c,"end",null))
return b}return c},
bZ(a,b){if(a<0)throw A.d(A.aA(a,0,null,b,null))
return a},
eW(a,b,c,d,e){return new A.dh(b,!0,a,e,"Index out of range")},
jE(a,b,c){if(0>a||a>=b)throw A.d(A.eW(a,b,c,null,"index"))
return a},
aB(a){return new A.cE(a)},
jT(a){return new A.dI(a)},
c1(a){return new A.bF(a)},
P(a){return new A.da(a)},
df(a){return new A.b5(a)},
l6(a,b){if(a<=0)return new A.ci(b.i("ci<0>"))
if(!b.i("0(c)").b(A.kl()))throw A.d(A.z("Generator must be supplied or element type must allow integers","generator"))
return new A.cI(a,A.kl(),b.i("cI<0>"))},
l7(a,b,c){var t,s
if(A.jp(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.f([],u.s)
B.a.p($.aw,a)
try{A.mk(a,t)}finally{if(0>=$.aw.length)return A.a($.aw,-1)
$.aw.pop()}s=A.jR(b,u.U.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
eX(a,b,c){var t,s
if(A.jp(a))return b+"..."+c
t=new A.c2(b)
B.a.p($.aw,a)
try{s=t
s.a=A.jR(s.a,a,", ")}finally{if(0>=$.aw.length)return A.a($.aw,-1)
$.aw.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
lx(a){return A.A(a)},
mk(a,b){var t,s,r,q,p,o,n,m=a.gn(a),l=0,k=0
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
jM(a,b,c,d,e){return new A.bs(a,b.i("@<0>").D(c).D(d).D(e).i("bs<1,2,3,4>"))},
cy(a,b,c,d){var t
if(B.i===c){t=J.at(a)
b=J.at(b)
return A.j7(A.bl(A.bl($.iS(),t),b))}if(B.i===d){t=J.at(a)
b=J.at(b)
c=J.at(c)
return A.j7(A.bl(A.bl(A.bl($.iS(),t),b),c))}t=J.at(a)
b=J.at(b)
c=J.at(c)
d=J.at(d)
d=A.j7(A.bl(A.bl(A.bl(A.bl($.iS(),t),b),c),d))
return d},
i0(a,b){return new A.b_(A.bX(a,b),b.i("b_<0>"))},
dK:function dK(){},
U:function U(){},
d5:function d5(a){this.a=a},
cD:function cD(){},
aM:function aM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cz:function cz(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dh:function dh(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cE:function cE(a){this.a=a},
dI:function dI(a){this.a=a},
bF:function bF(a){this.a=a},
da:function da(a){this.a=a},
cC:function cC(){},
ic:function ic(a){this.a=a},
b5:function b5(a){this.a=a},
i:function i(){},
cI:function cI(a,b,c){this.a=a
this.b=b
this.$ti=c},
E:function E(a,b,c){this.a=a
this.b=b
this.$ti=c},
bC:function bC(){},
n:function n(){},
c2:function c2(a){this.a=a},
cA(a,b){var t=a.a,s=b.a,r=a.b,q=b.b
return new A.m(Math.min(t,s),Math.min(r,q),Math.max(t,s),Math.max(r,q))},
hA(a,b,c){var t=a.a-c/2,s=a.b-b/2
return new A.m(t,s,t+c,s+b)},
b:function b(a,b){this.a=a
this.b=b},
ah:function ah(a,b){this.a=a
this.b=b},
m:function m(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dc(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=u.N,a4=A.r(a8,a3),a5=A.j2(a4,A.v(a4).c)
if(a5.a!==a4.length||B.a.J(a4,new A.el()))throw A.d(A.z("Node IDs must be nonempty and unique.",a2))
t=u.b
s=A.f([],t)
for(r=J.x(a6),q=u.H;r.k();){p=r.gl()
o=p.a
n=p.b
m=p.c
l=p.d
k=p.e
j=p.f
i=A.ag(p.r,!1,q)
i.$flags=3
s.push(new A.L(o,n,m,l,k,j,i))}h=A.b9(a3)
r=u.j
q=A.j(a3,r)
for(p=a4.length,g=0;o=a4.length,g<o;a4.length===p||(0,A.u)(a4),++g)q.j(0,a4[g],A.f([],t))
p=A.j(a3,r)
for(g=0;g<a4.length;a4.length===o||(0,A.u)(a4),++g)p.j(0,a4[g],A.f([],t))
for(t=s.length,g=0;g<s.length;s.length===t||(0,A.u)(s),++g){f=s[g]
if(B.a.J(f.r,new A.em()))throw A.d(A.z("Invalid edge waypoint",a2))
o=f.a
if(o.length===0||!h.p(0,o))throw A.d(A.z("Edge IDs must be nonempty and unique: "+o,a2))
n=f.b
if(!a5.A(0,n)||!a5.A(0,f.c))throw A.d(A.z("Edge "+o+" refers to an unknown endpoint.",a2))
o=p.h(0,n)
o.toString
J.cb(o,f)
o=q.h(0,f.c)
o.toString
J.cb(o,f)}t=u.R
e=A.r(a7,t)
d=A.b9(a3)
c=A.b9(a3)
for(o=e.length,g=0;n=e.length,g<n;e.length===o||(0,A.u)(e),++g){b=e[g]
n=b.a
if(n.length===0||!d.p(0,n)||a5.A(0,n))throw A.d(A.z("Groups require unique IDs distinct from node IDs.",a2))
for(n=b.e.a,m=A.l(n),l=new A.a4(n,n.r,m.i("a4<1>")),l.c=n.e,m=m.c;l.k();){n=l.d
if(n==null)n=m.a(n)
if(!a5.A(0,n)||!c.p(0,n))throw A.d(A.z("Group membership must reference existing nodes in only one group.",a2))}}o=A.j(a3,t)
for(g=0;m=e.length,g<m;e.length===n||(0,A.u)(e),++g){a=e[g]
o.j(0,a.a,a)}for(g=0;g<e.length;e.length===m||(0,A.u)(e),++g){b=e[g]
a0=b.c
if(a0!=null&&!o.B(a0))throw A.d(A.z("Unknown parent group",a2))
a1=A.aI([b.a],a3)
while(a0!=null){if(!a1.p(0,a0))throw A.d(A.z("Cyclic group hierarchy",a2))
a0=o.h(0,a0).c}if(b.e.gm(0)===0&&!B.a.J(e,new A.en(b)))throw A.d(A.z("Empty group",a2))}t=A.ap(e,t)
o=u.A
return new A.ek(A.ap(a4,a3),A.ap(s,u.p),t,A.ad(q.aw(0,new A.eo(),o,o),a3,r),A.ad(p.aw(0,new A.ep(),o,o),a3,r))},
L:function L(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
a6:function a6(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ek:function ek(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
el:function el(){},
em:function em(){},
en:function en(a){this.a=a},
eo:function eo(){},
ep:function ep(){},
ev:function ev(a){this.a=a},
ew:function ew(a){this.a=a},
eq:function eq(a,b){this.a=a
this.b=b},
er:function er(){},
es:function es(a,b){this.a=a
this.b=b},
et:function et(){},
eu:function eu(a,b){this.a=a
this.b=b},
co(a,b,c,d,e,f){var t,s,r,q=u.A
q=A.j(q,q)
for(t=e.gu(),t=t.gn(t);t.k();){s=t.gl()
r=s.a
s=s.b
q.j(0,r,new A.ah(s.a,s.b))}q=new A.fK(a,A.ad(q,u.N,u.Y),c,b,f,d)
q.c9(a,b,c,d,e,f)
return q},
az(a,b,c,d,e,f){var t,s=u.N,r=u.z,q=A.ad(d,s,r),p=A.ad(e,s,u.H),o=A.i0(b,s)
s=A.ap(a,s)
t=A.r(d.gI(),r)
return new A.bz(c,p,B.a.U(t,A.lf(e,f),new A.fL(),r),q,o,s)},
lf(a,b){var t,s,r,q,p,o,n,m,l
if(a.gv(a))return B.T
for(t=a.gu(),t=t.gn(t),s=0,r=0,q=0,p=0;t.k();){o=t.gl()
n=o.b
o=b.h(0,o.a)
o.toString
m=n.a
if(!isFinite(m)||!isFinite(n.b))throw A.d(A.c1("Layout produced non-finite coordinates."))
s=Math.min(s,m)
l=n.b
r=Math.min(r,l)
q=Math.max(q,m+o.a)
p=Math.max(p,l+o.b)}return new A.m(s,r,q,p)},
aR:function aR(a,b){this.a=a
this.b=b},
bi:function bi(a,b,c){this.c=a
this.a=b
this.b=c},
fK:function fK(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bz:function bz(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fL:function fL(){},
a7:function a7(){},
ex:function ex(a,b){this.a=a
this.b=b},
aN:function aN(){},
ec:function ec(){},
bS:function bS(a,b){this.a=a
this.b=b},
ax:function ax(a,b){this.a=a
this.b=b},
fj:function fj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aO:function aO(a,b){this.a=a
this.b=b},
ed:function ed(){},
ej:function ej(a){this.a=a},
ee:function ee(a){this.a=a},
eh:function eh(a){this.a=a},
ei:function ei(a,b){this.a=a
this.b=b},
ef:function ef(a,b,c){this.a=a
this.b=b
this.c=c},
eg:function eg(a){this.a=a},
aP:function aP(a,b,c){this.a=a
this.b=b
this.c=c},
ey:function ey(){},
eC:function eC(a,b,c){this.a=a
this.b=b
this.c=c},
eA:function eA(){},
eB:function eB(){},
ez:function ez(a,b){this.a=a
this.b=b},
jU(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=J.a5(a),f=A.cA(g.gC(a).b,g.gC(a).b)
for(t=g.gn(a),s=B.z;t.k();){r=t.gl().b
f=f.ar(A.cA(r,r))
s=new A.b(s.a+r.a,s.b+r.b)}q=s.be(0,g.gm(a))
if(g.gm(a)<=8||b>=40||Math.max(f.c-f.a,f.d-f.b)<0.000001)return new A.cF(f,q,g.gm(a),a,null)
p=f.gV()
o=J.dm(4,u.fN)
for(t=u.d2,n=0;n<4;++n)o[n]=A.f([],t)
for(t=g.gn(a),r=p.b,m=p.a;t.k();){l=t.gl()
k=l.b
j=k.a>=m?1:0
B.a.p(o[j+(k.b>=r?2:0)],l)}g=g.gm(a)
t=A.f([],u.gf)
for(r=b+1,i=0;i<4;++i){h=o[i]
if(B.a.gau(h))t.push(A.jU(h,r))}return new A.cF(f,q,g,null,t)},
eD:function eD(a){this.a=a
this.b=0},
cF:function cF(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hl:function hl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hm:function hm(a,b){this.a=a
this.b=b},
aQ:function aQ(a,b){this.a=a
this.b=b},
eH:function eH(a){this.a=a},
eE:function eE(){},
eF:function eF(a){this.a=a},
eG:function eG(a){this.a=a},
aS:function aS(a,b,c){this.a=a
this.b=b
this.c=c},
eQ:function eQ(a){this.a=a},
eP:function eP(a){this.a=a},
eR:function eR(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eS:function eS(a,b){this.a=a
this.b=b},
eT:function eT(a){this.a=a},
eU:function eU(a){this.a=a},
eV:function eV(a){this.a=a},
lc(a,b,c,d,e,f){var t,s,r,q,p=c.length,o=u.L,n=J.dm(p,o)
for(t=u.Z,s=0;s<p;++s)n[s]=A.f([],t)
r=J.dm(p,o)
for(q=0;q<p;++q)r[q]=A.f([],t)
o=new A.f3(e,c,a,f,n,r,B.am,new Int32Array(p))
o.c8(a,b,c,d,e,f)
return o},
f3:function f3(a,b,c,d,e,f,g,h){var _=this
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
f5:function f5(a,b){this.a=a
this.b=b},
f4:function f4(a,b,c){this.a=a
this.b=b
this.c=c},
by:function by(a,b){this.a=a
this.b=b},
aG:function aG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
f7:function f7(a){this.a=a},
f8:function f8(){},
f9:function f9(){},
fa:function fa(a){this.a=a},
fd:function fd(a){this.a=a},
fe:function fe(a){this.a=a},
fb:function fb(a){this.a=a},
fc:function fc(a){this.a=a},
f6:function f6(a){this.a=a},
ff:function ff(a,b){this.a=a
this.b=b},
fg:function fg(){},
fh:function fh(a){this.a=a},
fi:function fi(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aV:function aV(a){this.a=a},
hq:function hq(){},
hr:function hr(a){this.a=a},
hs:function hs(a){this.a=a},
ht:function ht(a){this.a=a},
hu:function hu(){},
hp:function hp(a){this.a=a},
hv:function hv(){},
hw:function hw(a){this.a=a},
hy:function hy(){},
hz:function hz(){},
hx:function hx(a,b){this.a=a
this.b=b},
aW:function aW(a,b,c){this.a=a
this.b=b
this.c=c},
hB:function hB(a,b,c){this.a=a
this.b=b
this.c=c},
aX:function aX(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hG:function hG(){},
hD:function hD(a,b){this.a=a
this.b=b},
hE:function hE(a,b){this.a=a
this.b=b},
hF:function hF(){},
hN:function hN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hO:function hO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hH:function hH(a){this.a=a},
hI:function hI(a){this.a=a},
hJ:function hJ(){},
hK:function hK(a){this.a=a},
hL:function hL(){},
hM:function hM(a,b){this.a=a
this.b=b},
hC:function hC(a,b){this.a=a
this.b=b},
ll(a,b,c,d,e,f){var t,s,r,q,p,o=u.N,n=A.ad(f,o,u.W),m=u.A
m=A.j(m,m)
for(t=new A.V(d,A.l(d).i("V<1,2>")).gn(0),s=u.Y;t.k();){r=t.d
q=r.a
p=A.ag(r.b,!1,s)
p.$flags=3
m.j(0,q,p)}return new A.aY(a,b,e,n,A.ad(m,o,u.dx),c)},
bD:function bD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hZ:function hZ(){},
c0:function c0(a,b){this.a=a
this.b=b},
aY:function aY(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hQ:function hQ(){},
hV:function hV(a,b){this.a=a
this.b=b},
hW:function hW(a,b){this.a=a
this.b=b},
hR:function hR(){},
hS:function hS(){},
hT:function hT(a){this.a=a},
hU:function hU(a,b,c){this.a=a
this.b=b
this.c=c},
aZ:function aZ(a){this.a=a},
i2:function i2(){},
i3:function i3(){},
i4:function i4(a){this.a=a},
i5:function i5(a){this.a=a},
i6:function i6(a){this.a=a},
mU(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c8.gE(),b5=A.r(b4,A.l(b4).i("i.E"))
B.a.X(b5)
b4=u.N
t=A.j(b4,u.cC)
for(s=b5.length,r=0;q=b5.length,r<q;b5.length===s||(0,A.u)(b5),++r){p=b5[r]
q=c6.h(0,p)
q.toString
o=c7.h(0,p)
o.toString
t.j(0,p,b6.d7(b7,c4.gaM(),b8,c5,c2,q,o))}s=u.i
o=A.j(b4,s)
for(n=u.H,r=0;r<b5.length;b5.length===q||(0,A.u)(b5),++r){p=b5[r]
m=A.r(t.h(0,p).a,n)
B.a.t(m,t.h(0,p).b)
o.j(0,p,m)}q=u.g
l=A.f([],q)
for(k=0;k<o.h(0,B.a.gC(b5)).length;++k){m=o.h(0,B.a.gC(b5))
if(!(k<m.length))return A.a(m,k)
j=m[k]
if(!B.a.R(b5,new A.iN(o,k,j)))break
B.a.p(l,j)}i=c1===B.c||c1===B.e
if(l.length!==0)h=B.a.gH(l)
else{g=c8.gI().R(0,new A.iO(i,c2))
m=c4.gaM()
f=m*(g?-1:1)
e=c2.ab(0,i?new A.b(0,f):new A.b(f,0))
m=c2.a
d=e.a-m
c=c2.b
b=e.b-c
a=1
for(;;){if(!(a>=0.00390625)){h=c2
break}j=new A.b(m+d*a,c+b*a)
if(B.a.R(b5,new A.iP(c2,j,b9,t))){h=j
break}a/=2}}m=A.hA(c2,0,0)
d=A.hA(h,0,0)
c=u.z
b=A.r(b9,c)
B.a.t(b,t.h(0,B.a.gC(b5)).c)
a0=l.length
a0=a0===0?B.h:A.i1(l,0,A.jj(a0-1,"count",u.S),n).al(0)
a1=c2.N(0,h)?A.f([c2,h],q):c4.a7(new A.an(m,d,c1,!1,!1,0,0,1,0,1,c2,h,b,c0,a0)).a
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
a9=A.v(a7)
b0=new A.Y(a7,a8,b3,a9.i("Y<1>"))
b0.a6(a7,a8,b3,a9.c)
b0=b0.al(0)
a7=A.r(c0,s)
a7.push(a1)
m.j(0,p,new A.an(new A.m(b,a0,a2,a3),a4,c1,!1,!1,0,0,1,0,1,h,a5,a6,a7,b0))}b1=c4.aB(m)
o=A.j(b4,s)
for(m=b5.length,r=0;r<b5.length;b5.length===m||(0,A.u)(b5),++r){p=b5[r]
d=A.r(a1,n)
c=b1.h(0,p).a
b=A.v(c)
a0=new A.Y(c,1,b3,b.i("Y<1>"))
a0.a6(c,1,b3,b.c)
B.a.t(d,a0)
o.j(0,p,d)}b2=B.a.R(b5,new A.iQ(b1,o,b9,t))
t=A.f([h,h],q)
s=A.j(b4,s)
for(b4=b5.length,r=0;r<b5.length;b5.length===b4||(0,A.u)(b5),++r){p=b5[r]
s.j(0,p,b1.h(0,p).a)}return A.iW(b2,s,t,o,a1)},
iN:function iN(a,b,c){this.a=a
this.b=b
this.c=c},
iO:function iO(a,b){this.a=a
this.b=b},
iP:function iP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iQ:function iQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iV:function iV(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
iW(a,b,c,d,e){var t,s,r,q,p,o,n=u.H,m=A.ap(e,n),l=A.ap(c,n),k=u.A,j=A.j(k,k)
for(t=new A.V(b,A.l(b).i("V<1,2>")).gn(0);t.k();){s=t.d
r=s.a
q=A.ag(s.b,!1,n)
q.$flags=3
j.j(0,r,q)}t=u.N
r=u.i
j=A.ad(j,t,r)
k=A.j(k,k)
for(p=new A.V(d,A.l(d).i("V<1,2>")).gn(0);p.k();){s=p.d
o=s.a
q=A.ag(s.b,!1,n)
q.$flags=3
k.j(0,o,q)}return new A.dX(m,l,j,A.ad(k,t,r),a)},
dX:function dX(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dY:function dY(a,b){this.a=a
this.b=b},
e_:function e_(a,b){this.a=a
this.b=b},
e4:function e4(a){this.a=a},
e9:function e9(a){this.a=a},
e0:function e0(a){this.a=a},
e2:function e2(a){this.a=a},
e5:function e5(a){this.a=a},
e8:function e8(a){this.a=a},
e6:function e6(a){this.a=a},
e3:function e3(a){this.a=a},
dZ:function dZ(a){this.a=a},
e7:function e7(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
e1:function e1(a){this.a=a},
jh(a){var t,s,r,q=a.a
if(q.a===0)return A.bw(B.p)
t=a.gC(0).at
for(q=new A.a9(q,q.r,q.e,a.$ti.i("a9<1>")),s=J.a5(t);q.k();){r=q.d.at
if(r!==t)r=J.kO(r)||s.gau(t)
else r=!1
if(r)return null}return t instanceof A.ay?t:A.bw(t)},
lj(a,b,c){var t,s,r,q,p=a.c,o=p===B.c||p===B.e,n=o?c.a-b.a:c.b-b.b
if(n===0)return new A.S(b,c)
p=new A.fS(o)
t=new A.fT(o)
s=new A.fR(a)
if(a.w===1){r=p.$1(a.a)
if(typeof r!=="number")return A.aE(r)
r=Math.abs(n)<=r}else r=!1
if(r){q=t.$2(b,c)
if(s.$2(q,c))return new A.S(q,c)}if(a.y===1){p=p.$1(a.b)
if(typeof p!=="number")return A.aE(p)
p=Math.abs(n)<=p}else p=!1
if(p){q=t.$2(c,b)
if(s.$2(b,q))return new A.S(b,q)}return new A.S(b,c)},
fZ(a,b){var t,s,r,q=a.length
for(t=q,s=0;s<t;){r=s+t>>>1
if(!(r<q))return A.a(a,r)
if(a[r]<b)s=r+1
else t=r}return s},
jN(a,b,c){var t,s,r=A.f([],u.n)
for(t=J.x(a);t.k();){s=t.gl()
if(c){if(b>s.b&&b<s.d){B.a.p(r,s.a)
B.a.p(r,s.c)}}else if(b>s.a&&b<s.c){B.a.p(r,s.b)
B.a.p(r,s.d)}}return new Float64Array(A.d1(r))},
k1(){var t,s,r,q=new Float64Array(192)
B.f.bU(q,0,192,1/0)
t=new Float64Array(192)
s=new Uint8Array(192)
r=new Float64Array(128)
B.f.bU(r,0,128,0/0)
return new A.bM(q,t,s,r)},
lJ(){return A.k1()},
jV(a,b){var t=new A.cG(b)
t.ca(a,b)
return t},
jW(a,b,c){var t,s,r,q=a.length,p=q>>>2
for(t=0;t<p;){s=t+p>>>1
r=s*4+b
if(!(r<q))return A.a(a,r)
if(a[r]<c)t=s+1
else p=s}return t*4},
iv(a,b){var t
switch(b.a){case 0:t=a.gcN()
break
case 1:t=a.gbO()
break
case 2:t=a.gde()
break
case 3:t=a.gcK()
break
default:t=null}return t},
d2(a,b,c,d){var t,s,r=c?a.r:a.x,q=c?a.w:a.y,p=d?(r+1)/(q+1):0.5,o=a.c,n=o===B.c||o===B.e
o=a.b
t=a.a
s=c!==(n?o.gV().b<t.gV().b:o.gV().a<t.gV().a)
if(n){o=b.a
t=s?b.d:b.b
t=new A.b(o+(b.c-o)*p,t)
o=t}else{o=s?b.c:b.a
t=b.b
t=new A.b(o,t+(b.d-t)*p)
o=t}return o},
d3(a,b,c,d){var t,s,r,q,p,o
if(b.gv(0)){t=d?1:-1
return c===B.c||c===B.e?new A.b(0,t):new A.b(t,0)}s=a.a
r=a.b
q=[Math.abs(s-b.a),Math.abs(s-b.c),Math.abs(r-b.b),Math.abs(r-b.d)]
for(p=0,o=1;o<4;++o){s=q[o]
if(!(p>=0&&p<4))return A.a(q,p)
if(s<q[p])p=o}s=[B.au,B.at,B.as,B.ar]
if(!(p>=0&&p<4))return A.a(s,p)
return s[p]},
ba:function ba(a,b){this.a=a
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
a3:function a3(a,b){this.a=a
this.b=b},
bt:function bt(){},
dG:function dG(a){this.a=a},
bY:function bY(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
hf:function hf(){},
hh:function hh(a){this.a=a},
hi:function hi(a){this.a=a},
hg:function hg(){},
fX:function fX(){},
fY:function fY(){},
fW:function fW(a){this.a=a},
hc:function hc(a){this.a=a},
hd:function hd(a){this.a=a},
he:function he(a,b){this.a=a
this.b=b},
fV:function fV(){},
hb:function hb(a){this.a=a},
fS:function fS(a){this.a=a},
fT:function fT(a){this.a=a},
fR:function fR(a){this.a=a},
hj:function hj(){},
hk:function hk(){},
h3:function h3(a,b){this.a=a
this.b=b},
h1:function h1(a){this.a=a},
h_:function h_(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
h0:function h0(a,b){this.a=a
this.b=b},
h2:function h2(a){this.a=a},
ha:function ha(a){this.a=a},
h6:function h6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h7:function h7(a,b,c){this.a=a
this.b=b
this.c=c},
h8:function h8(){},
h9:function h9(){},
h5:function h5(a,b,c){this.a=a
this.b=b
this.c=c},
h4:function h4(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
fU:function fU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
io:function io(a,b){this.a=a
this.b=b},
bM:function bM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
il:function il(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
bL:function bL(a){this.a=a
this.b=!1},
cG:function cG(a){var _=this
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
mS(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a7.a<2)return null
t=A.l(a7)
s=t.i("C<2>")
r=u.V
q=s.i("h(i.E)")
p=s.i("i.E")
o=A.aU(new A.C(a7,s),q.a(new A.iI()),p,r).W(0,B.C)
n=A.aU(new A.C(a7,s),q.a(new A.iJ()),p,r).W(0,B.o)
if(n<=o)return null
m=Math.min(a6,(n-o)/2)
l=(o+n)/2
for(s=A.aI([m,m/2,0],r),s=A.cL(s,s.r,s.$ti.c),t=t.i("av<1,2>"),q=u.g,p=u.N,k=u.i,j=u.n,i=s.$ti.c;s.k();){h=s.d
if(h==null)h=i.a(h)
g=o+h
f=n-h
e=A.aI([l,g,f],r)
for(d=a8.length,c=0;c<a8.length;a8.length===d||(0,A.u)(a8),++c){b=a8[c]
e.t(0,A.f([b.a-h,b.c+h],j))}h=e.$ti
d=h.i("F<1>")
a=A.r(new A.F(e,h.i("p(1)").a(new A.iK(g,f)),d),d.i("i.E"))
B.a.O(a,new A.iL(l))
for(h=a.length,c=0;c<a.length;a.length===h||(0,A.u)(a),++c){a0=a[c]
d=A.j(p,k)
for(a1=new A.av(a7,a7.r,a7.e,t);a1.k();){a2=a1.d
a3=a2.a
a4=a2.b
a5=a4.a
a4=a4.b
d.j(0,a3,A.f([a5,new A.b(a0,a5.b),new A.b(a0,a4.b),a4],q))}if(new A.C(d,d.$ti.i("C<2>")).R(0,new A.iM(a8)))return d}}return null},
iI:function iI(){},
iJ:function iJ(){},
iK:function iK(a,b){this.a=a
this.b=b},
iL:function iL(a){this.a=a},
iM:function iM(a){this.a=a},
dg:function dg(a,b,c){this.a=a
this.b=b
this.c=c},
eI:function eI(a,b){this.a=a
this.b=b},
eJ:function eJ(a,b){this.a=a
this.b=b},
eK:function eK(a){this.a=a},
eL:function eL(a,b){this.a=a
this.b=b},
eM:function eM(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eO:function eO(){},
eN:function eN(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bw(a){var t=A.f([],u.t),s=A.f([],u.D)
t=new A.ay(null,0,0,0,t,s,new Float64Array(32))
J.kM(u.B.a(a),t.gb4(t))
return t},
j0(a){var t=A.f([],u.t),s=A.f([],u.D),r=new Float64Array(32)
return new A.ay(a,a.b+a.e.length,a.c+a.w,a.d+a.x,t,s,r)},
ay:function ay(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.x=_.w=0},
f2:function f2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dA:function dA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hn:function hn(a){this.a=a},
ho:function ho(a){this.a=a},
ak(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=J.a5(a0)
if(a.J(a0,new A.iG()))return!1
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
d=new A.iH(f)
if(d.$4(q,p,g.a,e)&&d.$4(m,l,g.b,g.d)&&f.a<f.b)return!1}}return!0},
iG:function iG(){},
iH:function iH(a){this.a=a},
dS(a){var t,s,r,q,p,o,n,m,l=A.f([],u.g)
for(t=J.x(a);t.k();){s=t.gl()
if(l.length!==0){r=B.a.gH(l)
r=r.a===s.a&&r.b===s.b}else r=!1
if(r)continue
for(r=s.a,q=s.b;l.length>1;){p=B.a.gH(l)
o=l.length
n=o-2
if(!(n>=0))return A.a(l,n)
n=l[n]
o=p.a-n.a
n=p.b-n.b
p=B.a.gH(l)
m=r-p.a
p=q-p.b
if(Math.abs(o*p-n*m)>1e-7||o*m+n*p<=0)break
if(0>=l.length)return A.a(l,-1)
l.pop()}B.a.p(l,s)}return l},
lq(a){var t=new A.bk(A.dS(a))
t.an(a)
return t},
hP:function hP(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bk:function bk(a){var _=this
_.a=a
_.c=_.b=1/0
_.e=_.d=-1/0
_.r=_.f=0},
mQ(){return A.mW()},
mW(){var t,s=A.dR(v.G.self),r=new A.iR()
if(typeof r=="function")A.b1(A.z("Attempting to rewrap a JS function.",null))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.lZ,r)
t[$.jt()]=r
s.onmessage=t},
iR:function iR(){},
le(){var t=new A.fk(A.j(u.N,u.h1))
t.a0(new A.R("reflected",new A.fm(t),new A.fn(t),u.gF),u.aA)
t.a0(new A.R("tree",new A.fo(),new A.fz(),u.gD),u.g2)
t.a0(new A.R("layered",new A.fB(),new A.fC(),u.g9),u.dU)
t.a0(new A.R("circular",new A.fD(),new A.fE(),u.ea),u.bA)
t.a0(new A.R("radial",new A.fF(),new A.fG(),u.h8),u.c5)
t.a0(new A.R("force",new A.fH(),new A.fp(),u.bd),u.cz)
t.a0(new A.R("family",new A.fq(),new A.fr(),u.cy),u.gV)
t.a0(new A.R("grouped",new A.fs(t),new A.ft(t),u.ar),u.aH)
t.a0(new A.R("constrained",new A.fu(t,new A.fl()),new A.fv(t,new A.fI()),u.fb),u.fS)
t.a0(new A.R("routing",new A.fw(t),new A.fx(t),u.bq),u.bk)
t.a0(new A.R("regional",new A.fy(t),new A.fA(t),u.fT),u.bf)
return t},
R:function R(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
fk:function fk(a){this.a=a},
fJ:function fJ(a){this.a=a},
fm:function fm(a){this.a=a},
fn:function fn(a){this.a=a},
fo:function fo(){},
fz:function fz(){},
fB:function fB(){},
fC:function fC(){},
fD:function fD(){},
fE:function fE(){},
fF:function fF(){},
fG:function fG(){},
fH:function fH(){},
fp:function fp(){},
fq:function fq(){},
fr:function fr(){},
fs:function fs(a){this.a=a},
ft:function ft(a){this.a=a},
fl:function fl(){},
fI:function fI(){},
fu:function fu(a,b){this.a=a
this.b=b},
fv:function fv(a,b){this.a=a
this.b=b},
fw:function fw(a){this.a=a},
fx:function fx(a){this.a=a},
fy:function fy(a){this.a=a},
fA:function fA(a){this.a=a},
lm(a){u.H.a(a)
return A.f([a.a,a.b],u.n)},
hX(a){var t=J.K(a),s=A.D(t.h(a,0))
t=A.D(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.d(B.a9)
return new A.b(s,t)},
j4(a){var t,s=J.K(a),r=A.D(s.h(a,0)),q=A.D(s.h(a,1)),p=A.D(s.h(a,2))
s=A.D(s.h(a,3))
t=new A.m(r,q,p,s)
if(!t.gbX(0)||p-r<0||s-q<0)throw A.d(B.a8)
return t},
j5(a){var t,s,r,q,p,o,n,m,l,k="distributePorts",j="clearance",i="feedbackSide",h=new A.hY(a)
switch(a.h(0,"type")){case"straight":return new A.dG(A.bN(a.h(0,k)))
case"polyline":return new A.dA(h.$1(j),A.A(a.h(0,"maxVertices")),A.A(a.h(0,"maxVisibilityTests")),u.fu.a(A.j5(u.f.a(a.h(0,"fallback")))))
case"orthogonal":t=h.$1(j)
s=A.A(a.h(0,"searchLimit"))
r=h.$1("bendPenalty")
q=h.$1("crossingPenalty")
p=h.$1("contactPenalty")
o=h.$1("overlapPenalty")
n=h.$1("edgeSeparation")
m=h.$1("parallelSpacing")
h=h.$1("loopExtent")
l=a.h(0,i)==null?null:A.dd(B.L,A.t(a.h(0,i)),u.f0)
return new A.bY(t,s,r,q,o,n,p,m,h,l,A.dd(B.L,A.t(a.h(0,"selfLoopSide")),u.f0),A.bN(a.h(0,k)),A.bN(a.h(0,"coordinateSharedPorts")),A.A(a.h(0,"optimizationPasses")),A.A(a.h(0,"optimizationBudget")),A.A(a.h(0,"optimizationEdgeLimit")),A.A(a.h(0,"optimizationSegmentLimit")))
default:throw A.d(A.df("Unknown worker router "+A.J(a.h(0,"type"))))}},
ln(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2="sourcePort",b3="targetPort"
if(!J.a2(b4.h(0,"version"),1)||!J.a2(b4.h(0,"operation"),"routing"))throw A.d(B.a6)
t=A.f([],u.fn)
for(s=u.U,r=J.x(s.a(b4.h(0,"obstacleSets"))),q=u.T;r.k();){p=r.gl()
o=A.f([],q)
for(n=J.x(s.a(p));n.k();)o.push(A.j4(n.gl()))
t.push(o)}r=u.N
m=A.j(r,u.k)
for(q=u.f,o=q.a(b4.h(0,"requests")).gu(),o=o.gn(o),n=u.g,l=u.t,k=u.e;o.k();){j=o.gl()
i=q.a(j.b)
j=A.t(j.a)
h=A.j4(i.h(0,"source"))
g=A.j4(i.h(0,"target"))
f=A.dd(B.r,A.t(i.h(0,"orientation")),k)
e=A.bN(i.h(0,"selfLoop"))
d=A.bN(i.h(0,"feedback"))
c=A.A(i.h(0,"parallelIndex"))
b=A.A(i.h(0,"sourceIndex"))
a=A.A(i.h(0,"sourceCount"))
a0=A.A(i.h(0,"targetIndex"))
a1=A.A(i.h(0,"targetCount"))
a2=i.h(0,b2)==null?null:A.hX(i.h(0,b2))
a3=i.h(0,b3)==null?null:A.hX(i.h(0,b3))
a4=A.A(i.h(0,"obstacles"))
if(!(a4>=0&&a4<t.length))return A.a(t,a4)
a4=t[a4]
a5=A.f([],l)
for(a6=J.x(s.a(i.h(0,"occupiedRoutes")));a6.k();){a7=a6.gl()
a8=A.f([],n)
for(a9=J.x(s.a(a7));a9.k();)a8.push(A.hX(a9.gl()))
a5.push(a8)}a6=A.f([],n)
for(a8=J.x(s.a(i.h(0,"waypoints")));a8.k();)a6.push(A.hX(a8.gl()))
m.j(0,j,new A.an(h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6))}b0=A.j5(q.a(b4.h(0,"router"))).aB(m)
t=A.j(r,u.h6)
for(s=new A.V(b0,A.l(b0).i("V<1,2>")).gn(0),q=u.K;s.k();){b1=s.d
o=b1.a
n=b1.b
l=n.a
k=A.v(l)
j=k.i("O<1,k<h>>")
l=A.r(new A.O(l,k.i("k<h>(1)").a(A.mV()),j),j.i("q.E"))
t.j(0,o,A.as(["points",l,"avoidedObstacles",n.b],r,q))}return A.as(["version",1,"operation","routing","routes",t],r,u.X)},
hY:function hY(a){this.a=a},
iX(a,b,c){var t=a.BYTES_PER_ELEMENT,s=(A.c_(b,c,B.b.am(a.byteLength,t))-b)*t
if(B.b.S(s,8)!==0)throw A.d(A.z("The number of bytes to view must be a multiple of 8",null))
return J.kL(B.f.gcL(a),a.byteOffset+b*t,B.b.T(s,8))},
kv(a){return v.mangledGlobalNames[a]},
lZ(a,b,c){u.a.a(a)
if(A.A(c)>=1)return a.$1(b)
return a.$0()},
kr(a,b,c){A.jl(c,u.o,"T","min")
return Math.min(c.a(a),c.a(b))},
kq(a,b,c){A.jl(c,u.o,"T","max")
return Math.max(c.a(a),c.a(b))},
lp(a,b){var t,s,r,q,p,o,n,m=J.K(a)
if(m.gv(a))return B.T
t=m.gC(a).a
s=m.gC(a).b
for(m=a.length,r=s,q=t,p=1;p<m;++p){o=a[p]
n=o.a
t=Math.min(t,n)
q=Math.max(q,n)
n=o.b
s=Math.min(s,n)
r=Math.max(r,n)}return new A.m(t-b,s-b,q+b,r+b)},
kT(a){u.H.a(a)
return A.f([a.a,a.b],u.n)},
iU(a){var t=J.K(a),s=A.D(t.h(a,0))
t=A.D(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.d(B.a4)
return new A.b(s,t)},
dW(a){var t,s=J.K(a),r=A.D(s.h(a,0)),q=A.D(s.h(a,1)),p=A.D(s.h(a,2))
s=A.D(s.h(a,3))
t=new A.m(r,q,p,s)
if(!t.gbX(0)||p-r<0||s-q<0)throw A.d(B.a5)
return t},
kS(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(!J.a2(a6.h(0,"version"),1)||!J.a2(a6.h(0,"operation"),"branch"))throw A.d(B.a7)
t=a6.h(0,"boundary")
s=A.t(a6.h(0,"source"))
r=u.f
q=u.N
p=A.j1(r.a(a6.h(0,"targetIds")),q,q)
o=A.iU(a6.h(0,"origin"))
n=A.dW(a6.h(0,"parent"))
m=u.z
l=A.j(q,m)
for(k=r.a(a6.h(0,"targets")).gu(),k=k.gn(k);k.k();){j=k.gl()
l.j(0,A.t(j.a),A.dW(j.b))}k=u.H
j=A.j(q,k)
for(i=r.a(a6.h(0,"ports")).gu(),i=i.gn(i);i.k();){h=i.gl()
j.j(0,A.t(h.a),A.iU(h.b))}i=A.f([],u.T)
for(h=u.U,g=J.x(h.a(a6.h(0,"obstacles")));g.k();)i.push(A.dW(g.gl()))
g=A.f([],u.t)
for(f=J.x(h.a(a6.h(0,"occupied"))),e=u.g;f.k();){d=f.gl()
c=A.f([],e)
for(b=J.x(h.a(d));b.k();)c.push(A.iU(b.gl()))
g.push(c)}f=A.dd(B.r,A.t(a6.h(0,"orientation")),u.e)
if(t==null)e=null
else{e=J.K(t)
e=new A.eI(A.D(e.h(t,0)),A.D(e.h(t,1)))}c=A.f([],u.l)
for(b=J.x(h.a(a6.h(0,"groups"))),a=u.h;b.k();){a0=b.gl()
a1=J.K(a0)
a2=A.t(a1.h(a0,"id"))
a3=A.d0(a1.h(a0,"parent"))
a1=A.ag(h.a(a1.h(a0,"members")),!0,q)
a4=A.cp(q)
a4.t(0,a1)
c.push(new A.a6(a2,"",a3,!1,new A.b_(a4,a)))}h=A.j(q,m)
for(b=r.a(a6.h(0,"bounds")).gu(),b=b.gn(b);b.k();){a=b.gl()
h.j(0,A.t(a.a),A.dW(a.b))}p=A.ad(p,q,q)
l=A.ad(l,q,m)
k=A.ad(j,q,k)
c=A.ap(c,u.R)
m=A.ad(h,q,m)
r=A.j5(r.a(a6.h(0,"router")))
h=A.D(a6.h(0,"clearance"))
j=A.it(a6.h(0,"fraction"))
if(j==null)j=null
a5=e!=null&&c.length!==0?A.mU(e,m,c,i,g,f,o,n,r,s,p,k,l):new A.dY(h,j).bZ(i,g,f,o,n,r,k,l)
s=a5.a
r=A.v(s)
p=r.i("O<1,k<h>>")
s=A.r(new A.O(s,r.i("k<h>(1)").a(A.iw()),p),p.i("q.E"))
r=a5.b
p=A.v(r)
o=p.i("O<1,k<h>>")
r=A.r(new A.O(r,p.i("k<h>(1)").a(A.iw()),o),o.i("q.E"))
p=u.I
o=A.j(q,p)
for(n=a5.c.gu(),n=n.gn(n),m=u.r;n.k();){l=n.gl()
k=l.a
l=J.b2(l.b,A.iw(),m)
l=A.r(l,l.$ti.i("q.E"))
o.j(0,k,l)}p=A.j(q,p)
for(n=a5.d.gu(),n=n.gn(n);n.k();){l=n.gl()
k=l.a
l=J.b2(l.b,A.iw(),m)
l=A.r(l,l.$ti.i("q.E"))
p.j(0,k,l)}return A.as(["version",1,"stem",s,"bus",r,"branches",o,"paths",p,"avoided",a5.e],q,u.X)},
mB(a){var t,s=a.h(0,"operation")
A:{if(s==null||"layout"===s){t=A.ld(a)
break A}if("routing"===s){t=A.ln(a)
break A}if("branch"===s){t=A.kS(a)
break A}t=A.b1(A.df("Unknown geometry operation "+A.J(s)))}return t},
ld(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!J.a2(a.h(0,"version"),1))throw A.d(A.df("Unsupported layout protocol"))
t=u.U
s=u.N
r=A.ag(t.a(a.h(0,"nodes")),!0,s)
q=A.f([],u.b)
for(p=J.x(t.a(a.h(0,"edges")));p.k();){o=p.gl()
n=J.K(o)
q.push(new A.L(A.t(n.h(o,0)),A.t(n.h(o,1)),A.t(n.h(o,2)),null,null,null,B.h))}p=A.f([],u.l)
for(n=J.x(t.a(a.h(0,"groups"))),m=u.h;n.k();){l=n.gl()
k=J.K(l)
j=A.t(k.h(l,"id"))
i=A.d0(k.h(l,"parent"))
k=A.ag(t.a(k.h(l,"members")),!0,s)
h=A.cp(s)
h.t(0,k)
p.push(new A.a6(j,"",i,!1,new A.b_(h,m)))}g=A.dc(q,p,r)
t=A.j(s,u.Y)
for(r=u.f,q=r.a(a.h(0,"sizes")).gu(),q=q.gn(q);q.k();){p=q.gl()
n=A.t(p.a)
p=p.b
m=J.K(p)
t.j(0,n,new A.ah(A.D(m.h(p,0)),A.D(m.h(p,1))))}r=r.a(a.h(0,"algorithm"))
r=$.ky().ac(r)
q=A.A(a.h(0,"orientation"))
if(!(q>=0&&q<4))return A.a(B.r,q)
q=B.r[q]
p=A.D(a.h(0,"spacing"))
n=A.D(a.h(0,"runSpacing"))
m=A.d0(a.h(0,"levelAlignment"))
if(m==null)m="center"
f=r.ad(A.co(g,A.dd(B.aj,m,u.ej),q,n,t,p))
p=A.j(s,u.X)
p.j(0,"version",1)
t=u.r
n=A.j(s,t)
for(r=f.b.gu(),r=r.gn(r),q=u.n;r.k();){m=r.gl()
k=m.a
m=m.b
n.j(0,k,A.f([m.a,m.b],q))}p.j(0,"positions",n)
t=A.j(s,t)
for(s=f.d.gu(),s=s.gn(s);s.k();){r=s.gl()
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
A.iZ.prototype={}
J.dk.prototype={
N(a,b){return a===b},
gL(a){return A.dB(a)},
q(a){return"Instance of '"+A.dC(a)+"'"},
gM(a){return A.bf(A.jf(this))}}
J.dn.prototype={
q(a){return String(a)},
gL(a){return a?519018:218159},
gM(a){return A.bf(u.y)},
$iN:1,
$ip:1}
J.ck.prototype={
N(a,b){return null==b},
q(a){return"null"},
gL(a){return 0},
$iN:1}
J.cm.prototype={$iW:1}
J.bh.prototype={
gL(a){return 0},
q(a){return String(a)}}
J.dz.prototype={}
J.bm.prototype={}
J.b7.prototype={
q(a){var t=a[$.kx()]
if(t==null)t=a[$.jt()]
if(t==null)return this.c7(a)
return"JavaScript function for "+J.bg(t)},
$ib6:1}
J.bV.prototype={
gL(a){return 0},
q(a){return String(a)}}
J.bW.prototype={
gL(a){return 0},
q(a){return String(a)}}
J.y.prototype={
p(a,b){A.v(a).c.a(b)
a.$flags&1&&A.H(a,29)
a.push(b)},
ct(a,b,c){var t,s,r,q,p
A.v(a).i("p(1)").a(b)
t=[]
s=a.length
for(r=0;r<s;++r){q=a[r]
if(!b.$1(q))t.push(q)
if(a.length!==s)throw A.d(A.P(a))}p=t.length
if(p===s)return
this.sm(a,p)
for(r=0;r<t.length;++r)a[r]=t[r]},
t(a,b){var t
A.v(a).i("i<1>").a(b)
a.$flags&1&&A.H(a,"addAll",2)
if(Array.isArray(b)){this.cb(a,b)
return}for(t=J.x(b);t.k();)a.push(t.gl())},
cb(a,b){var t,s
u.gn.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.d(A.P(a))
for(s=0;s<t;++s)a.push(b[s])},
cO(a){a.$flags&1&&A.H(a,"clear","clear")
a.length=0},
K(a,b){var t,s
A.v(a).i("~(1)").a(b)
t=a.length
for(s=0;s<t;++s){b.$1(a[s])
if(a.length!==t)throw A.d(A.P(a))}},
a4(a,b,c){var t=A.v(a)
return new A.O(a,t.D(c).i("1(2)").a(b),t.i("@<1>").D(c).i("O<1,2>"))},
av(a,b){var t,s=A.af(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.j(s,t,A.J(a[t]))
return s.join(b)},
dc(a,b){return A.i1(a,0,A.jj(b,"count",u.S),A.v(a).c)},
W(a,b){var t,s,r
A.v(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.d(A.ao())
if(0>=t)return A.a(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.d(A.P(a))}return s},
U(a,b,c,d){var t,s,r
d.a(b)
A.v(a).D(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.d(A.P(a))}return s},
cY(a,b,c){var t,s,r,q=A.v(a)
q.i("p(1)").a(b)
q.i("1()?").a(c)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.d(A.P(a))}q=c.$0()
return q},
G(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
a_(a,b,c){if(b<0||b>a.length)throw A.d(A.aA(b,0,a.length,"start",null))
if(c<b||c>a.length)throw A.d(A.aA(c,b,a.length,"end",null))
if(b===c)return A.f([],A.v(a))
return A.f(a.slice(b,c),A.v(a))},
gC(a){if(a.length>0)return a[0]
throw A.d(A.ao())},
gH(a){var t=a.length
if(t>0)return a[t-1]
throw A.d(A.ao())},
gc6(a){var t=a.length
if(t===1){if(0>=t)return A.a(a,0)
return a[0]}if(t===0)throw A.d(A.ao())
throw A.d(A.l5())},
a2(a,b,c,d,e){var t,s,r,q
A.v(a).i("i<1>").a(d)
a.$flags&2&&A.H(a,5)
A.c_(b,c,a.length)
t=c-b
if(t===0)return
A.bZ(e,"skipCount")
s=d
r=J.K(s)
if(e+t>r.gm(s))throw A.d(A.jF())
if(e<b)for(q=t-1;q>=0;--q)a[b+q]=r.h(s,e+q)
else for(q=0;q<t;++q)a[b+q]=r.h(s,e+q)},
J(a,b){var t,s
A.v(a).i("p(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.d(A.P(a))}return!1},
R(a,b){var t,s
A.v(a).i("p(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.d(A.P(a))}return!0},
gbY(a){return new A.X(a,A.v(a).i("X<1>"))},
O(a,b){var t,s,r,q,p,o=A.v(a)
o.i("c(1,1)?").a(b)
a.$flags&2&&A.H(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.m8()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.a1()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.mu(b,2))
if(q>0)this.cu(a,q)},
X(a){return this.O(a,null)},
cu(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
cZ(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.a(a,t)
if(J.a2(a[t],b))return t}return-1},
A(a,b){var t
for(t=0;t<a.length;++t)if(J.a2(a[t],b))return!0
return!1},
gv(a){return a.length===0},
gau(a){return a.length!==0},
q(a){return A.eX(a,"[","]")},
gn(a){return new J.bq(a,a.length,A.v(a).i("bq<1>"))},
gL(a){return A.dB(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.H(a,"set length","change the length of")
if(b>a.length)A.v(a).c.a(null)
a.length=b},
h(a,b){A.A(b)
if(!(b>=0&&b<a.length))throw A.d(A.dT(a,b))
return a[b]},
j(a,b,c){A.v(a).c.a(c)
a.$flags&2&&A.H(a)
if(!(b>=0&&b<a.length))throw A.d(A.dT(a,b))
a[b]=c},
$ia8:1,
$iw:1,
$ii:1,
$ik:1}
J.dl.prototype={
df(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.dC(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.eY.prototype={}
J.bq.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.u(r)
throw A.d(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iQ:1}
J.bu.prototype={
F(a,b){var t
A.D(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gba(b)
if(this.gba(a)===t)return 0
if(this.gba(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gba(a){return a===0?1/a<0:a<0},
gbi(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
c_(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.d(A.aB(""+a+".toInt()"))},
cM(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.d(A.aB(""+a+".ceil()"))},
aK(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.d(A.aB(""+a+".floor()"))},
bP(a,b,c){if(this.F(b,c)>0)throw A.d(A.kk(b))
if(this.F(a,b)<0)return b
if(this.F(a,c)>0)return c
return a},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gL(a){var t,s,r,q,p=a|0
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
am(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bJ(a,b)},
T(a,b){return(a|0)===a?a/b|0:this.bJ(a,b)},
bJ(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.d(A.aB("Result of truncating division is "+A.J(t)+": "+A.J(a)+" ~/ "+b))},
b3(a,b){var t
if(a>0)t=this.cC(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cC(a,b){return b>31?0:a>>>b},
gM(a){return A.bf(u.o)},
$ib3:1,
$ih:1,
$iaj:1}
J.bU.prototype={
gbi(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
gM(a){return A.bf(u.S)},
$iN:1,
$ic:1}
J.cl.prototype={
gM(a){return A.bf(u.V)},
$iN:1}
J.bv.prototype={
aF(a,b,c){return a.substring(b,A.c_(b,c,a.length))},
F(a,b){var t
A.t(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
q(a){return a},
gL(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gM(a){return A.bf(u.N)},
gm(a){return a.length},
h(a,b){A.A(b)
if(b>=a.length)throw A.d(A.dT(a,b))
return a[b]},
$ia8:1,
$iN:1,
$ib3:1,
$ie:1}
A.c3.prototype={
gn(a){var t=this.a
return new A.cd(t.gn(t),A.l(this).i("cd<1,2>"))},
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gC(a){var t=this.a
return A.l(this).y[1].a(t.gC(t))},
A(a,b){return this.a.A(0,b)},
q(a){return this.a.q(0)}}
A.cd.prototype={
k(){return this.a.k()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iQ:1}
A.br.prototype={}
A.cH.prototype={$iw:1}
A.bs.prototype={
a8(a,b,c){return new A.bs(this.a,this.$ti.i("@<1,2>").D(b).D(c).i("bs<1,2,3,4>"))},
B(a){return this.a.B(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
j(a,b,c){var t=this.$ti
t.y[2].a(b)
t.y[3].a(c)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
K(a,b){this.a.K(0,new A.eb(this,this.$ti.i("~(3,4)").a(b)))},
gE(){var t=this.$ti
return A.jB(this.a.gE(),t.c,t.y[2])},
gI(){var t=this.$ti
return A.jB(this.a.gI(),t.y[1],t.y[3])},
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gu(){return this.a.gu().a4(0,new A.ea(this),this.$ti.i("E<3,4>"))}}
A.eb.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.ea.prototype={
$1(a){var t=this.a.$ti
t.i("E<1,2>").a(a)
return new A.E(t.y[2].a(a.a),t.y[3].a(a.b),t.i("E<3,4>"))},
$S(){return this.a.$ti.i("E<3,4>(E<1,2>)")}}
A.bx.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.i_.prototype={}
A.w.prototype={}
A.q.prototype={
gn(a){var t=this
return new A.M(t,t.gm(t),A.l(t).i("M<q.E>"))},
gv(a){return this.gm(this)===0},
gC(a){if(this.gm(this)===0)throw A.d(A.ao())
return this.G(0,0)},
A(a,b){var t,s=this,r=s.gm(s)
for(t=0;t<r;++t){if(J.a2(s.G(0,t),b))return!0
if(r!==s.gm(s))throw A.d(A.P(s))}return!1},
av(a,b){var t,s,r,q=this,p=q.gm(q)
if(b.length!==0){if(p===0)return""
t=A.J(q.G(0,0))
if(p!==q.gm(q))throw A.d(A.P(q))
for(s=t,r=1;r<p;++r){s=s+b+A.J(q.G(0,r))
if(p!==q.gm(q))throw A.d(A.P(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.J(q.G(0,r))
if(p!==q.gm(q))throw A.d(A.P(q))}return s.charCodeAt(0)==0?s:s}},
a4(a,b,c){var t=A.l(this)
return new A.O(this,t.D(c).i("1(q.E)").a(b),t.i("@<q.E>").D(c).i("O<1,2>"))},
W(a,b){var t,s,r,q=this
A.l(q).i("q.E(q.E,q.E)").a(b)
t=q.gm(q)
if(t===0)throw A.d(A.ao())
s=q.G(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.G(0,r))
if(t!==q.gm(q))throw A.d(A.P(q))}return s},
c0(a){var t,s=this,r=A.cp(A.l(s).i("q.E"))
for(t=0;t<s.gm(s);++t)r.p(0,s.G(0,t))
return r}}
A.Y.prototype={
a6(a,b,c,d){var t,s=this.b
A.bZ(s,"start")
t=this.c
if(t!=null){A.bZ(t,"end")
if(s>t)throw A.d(A.aA(s,0,t,"start",null))}},
gcj(){var t=J.al(this.a),s=this.c
if(s==null||s>t)return t
return s},
gcF(){var t=J.al(this.a),s=this.b
if(s>t)return t
return s},
gm(a){var t,s=J.al(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
G(a,b){var t=this,s=t.gcF()+b
if(b<0||s>=t.gcj())throw A.d(A.eW(b,t.gm(0),t,null,"index"))
return J.ju(t.a,s)},
bc(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.K(o),m=n.gm(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.iY(0,o):J.jH(0,o)}s=A.af(t,n.G(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.j(s,r,n.G(o,p+r))
if(n.gm(o)<m)throw A.d(A.P(q))}return s},
al(a){return this.bc(0,!0)}}
A.M.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.K(r),p=q.gm(r)
if(s.b!==p)throw A.d(A.P(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.G(r,t);++s.c
return!0},
$iQ:1}
A.aq.prototype={
gn(a){return new A.cr(J.x(this.a),this.b,A.l(this).i("cr<1,2>"))},
gm(a){return J.al(this.a)},
gv(a){return J.d4(this.a)},
gC(a){return this.b.$1(J.kN(this.a))}}
A.b4.prototype={$iw:1}
A.cr.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gl())
return!0}t.a=null
return!1},
gl(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iQ:1}
A.O.prototype={
gm(a){return J.al(this.a)},
G(a,b){return this.b.$1(J.ju(this.a,b))}}
A.F.prototype={
gn(a){return new A.ac(J.x(this.a),this.b,this.$ti.i("ac<1>"))}}
A.ac.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iQ:1}
A.ci.prototype={
gn(a){return B.X},
gv(a){return!0},
gm(a){return 0},
gC(a){throw A.d(A.ao())},
A(a,b){return!1}}
A.cj.prototype={
k(){return!1},
gl(){throw A.d(A.ao())},
$iQ:1}
A.T.prototype={
sm(a,b){throw A.d(A.aB("Cannot change the length of a fixed-length list"))},
p(a,b){A.a1(a).i("T.E").a(b)
throw A.d(A.aB("Cannot add to a fixed-length list"))}}
A.X.prototype={
gm(a){return J.al(this.a)},
G(a,b){var t=this.a,s=J.K(t)
return s.G(t,s.gm(t)-1-b)}}
A.S.prototype={$r:"+(1,2)",$s:1}
A.cT.prototype={$r:"+(1,2,3)",$s:2}
A.cf.prototype={}
A.ce.prototype={
a8(a,b,c){var t=A.l(this)
return A.jM(this,t.c,t.y[1],b,c)},
gv(a){return this.gm(this)===0},
q(a){return A.j3(this)},
j(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
A.kZ()},
gu(){return new A.aC(this.cX(),A.l(this).i("aC<E<1,2>>"))},
cX(){var t=this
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
A.ae.prototype={
gm(a){return this.b.length},
gbv(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
B(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.B(b))return null
return this.b[this.a[b]]},
K(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbv()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gE(){return new A.bI(this.gbv(),this.$ti.i("bI<1>"))},
gI(){return new A.bI(this.b,this.$ti.i("bI<2>"))}}
A.bI.prototype={
gm(a){return this.a.length},
gv(a){return 0===this.a.length},
gn(a){var t=this.a
return new A.bJ(t,t.length,this.$ti.i("bJ<1>"))}}
A.bJ.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iQ:1}
A.cg.prototype={
p(a,b){A.l(this).c.a(b)
A.l_()}}
A.ch.prototype={
gm(a){return this.b},
gv(a){return this.b===0},
gn(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bJ(t,t.length,s.$ti.i("bJ<1>"))},
A(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.di.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.aT&&this.a.N(0,b.a)&&A.jn(this)===A.jn(b)},
gL(a){return A.cy(this.a,A.jn(this),B.i,B.i)},
q(a){var t=B.a.av([A.bf(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+t+">")}}
A.aT.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.mO(A.ix(this.a),this.$ti)}}
A.cB.prototype={}
A.i7.prototype={
a5(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.cx.prototype={
q(a){return"Null check operator used on a null value"}}
A.dp.prototype={
q(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.dJ.prototype={
q(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.fQ.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.am.prototype={
q(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.kw(s==null?"unknown":s)+"'"},
$ib6:1,
gdk(){return this},
$C:"$1",
$R:1,
$D:null}
A.d7.prototype={$C:"$0",$R:0}
A.d8.prototype={$C:"$2",$R:2}
A.dH.prototype={}
A.dF.prototype={
q(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.kw(t)+"'"}}
A.bR.prototype={
N(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bR))return!1
return this.$_target===b.$_target&&this.a===b.a},
gL(a){return(A.ks(this.a)^A.dB(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dC(this.a)+"'")}}
A.dD.prototype={
q(a){return"RuntimeError: "+this.a}}
A.b8.prototype={
gm(a){return this.a},
gv(a){return this.a===0},
gE(){return new A.I(this,A.l(this).i("I<1>"))},
gI(){return new A.C(this,A.l(this).i("C<2>"))},
gu(){return new A.V(this,A.l(this).i("V<1,2>"))},
B(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.d0(a)},
d0(a){var t=this.d
if(t==null)return!1
return this.b8(this.bs(t,a),a)>=0},
t(a,b){A.l(this).i("o<1,2>").a(b).K(0,new A.eZ(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.d1(b)},
d1(a){var t,s,r=this.d
if(r==null)return null
t=this.bs(r,a)
s=this.b8(t,a)
if(s<0)return null
return t[s].b},
j(a,b,c){var t,s,r=this,q=A.l(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.bl(t==null?r.b=r.b0():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.bl(s==null?r.c=r.b0():s,b,c)}else r.d2(b,c)},
d2(a,b){var t,s,r,q,p=this,o=A.l(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.b0()
s=p.bW(a)
r=t[s]
if(r==null)t[s]=[p.b1(a,b)]
else{q=p.b8(r,a)
if(q>=0)r[q].b=b
else r.push(p.b1(a,b))}},
ak(a,b){var t,s,r=this,q=A.l(r)
q.c.a(a)
q.i("2()").a(b)
if(r.B(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
K(a,b){var t,s,r=this
A.l(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.d(A.P(r))
t=t.c}},
bl(a,b,c){var t,s=A.l(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.b1(b,c)
else t.b=c},
b1(a,b){var t=this,s=A.l(t),r=new A.fM(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
bW(a){return J.at(a)&1073741823},
bs(a,b){return a[this.bW(b)]},
b8(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a2(a[s].a,b))return s
return-1},
q(a){return A.j3(this)},
b0(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ijJ:1}
A.eZ.prototype={
$2(a,b){var t=this.a,s=A.l(t)
t.j(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.l(this.a).i("~(1,2)")}}
A.fM.prototype={}
A.I.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.aH(t,t.r,t.e,this.$ti.i("aH<1>"))},
A(a,b){return this.a.B(b)}}
A.aH.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.P(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iQ:1}
A.C.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.a9(t,t.r,t.e,this.$ti.i("a9<1>"))}}
A.a9.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.P(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iQ:1}
A.V.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.av(t,t.r,t.e,this.$ti.i("av<1,2>"))}}
A.av.prototype={
gl(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.d(A.P(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.E(t.a,t.b,s.$ti.i("E<1,2>"))
s.c=t.c
return!0}},
$iQ:1}
A.iB.prototype={
$1(a){return this.a(a)},
$S:31}
A.iC.prototype={
$2(a,b){return this.a(a,b)},
$S:47}
A.iD.prototype={
$1(a){return this.a(A.t(a))},
$S:36}
A.bd.prototype={
q(a){return this.bK(!1)},
bK(a){var t,s,r,q,p,o=this.ck(),n=this.aZ(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.jP(p):m+A.J(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
ck(){var t,s=this.$s
while($.im.length<=s)B.a.p($.im,null)
t=$.im[s]
if(t==null){t=this.ce()
B.a.j($.im,s,t)}return t},
ce(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.dm(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.j(k,r,s[t])}}return A.ap(k,l)}}
A.c4.prototype={
aZ(){return[this.a,this.b]},
N(a,b){if(b==null)return!1
return b instanceof A.c4&&this.$s===b.$s&&J.a2(this.a,b.a)&&J.a2(this.b,b.b)},
gL(a){return A.cy(this.$s,this.a,this.b,B.i)}}
A.c5.prototype={
aZ(){return[this.a,this.b,this.c]},
N(a,b){var t=this
if(b==null)return!1
return b instanceof A.c5&&t.$s===b.$s&&J.a2(t.a,b.a)&&J.a2(t.b,b.b)&&J.a2(t.c,b.c)},
gL(a){var t=this
return A.cy(t.$s,t.a,t.b,t.c)}}
A.ie.prototype={
bE(){var t,s=this,r=s.b
if(r===s){t=s.c.$0()
if(s.b!==s)throw A.d(new A.bx("Local '' has been assigned during initialization."))
s.b=t
r=t}return r}}
A.bB.prototype={
gM(a){return B.ax},
bN(a,b,c){return new Float64Array(a,b,c)},
$iN:1,
$ibB:1}
A.cv.prototype={
gcL(a){if(((a.$flags|0)&2)!==0)return new A.ir(a.buffer)
else return a.buffer},
cn(a,b,c,d){var t=A.aA(b,0,c,d,null)
throw A.d(t)},
bn(a,b,c,d){if(b>>>0!==b||b>c)this.cn(a,b,c,d)}}
A.ir.prototype={
bN(a,b,c){var t=A.li(this.a,b,c)
t.$flags=3
return t}}
A.ds.prototype={
gM(a){return B.ay},
$iN:1}
A.aa.prototype={
gm(a){return a.length},
cB(a,b,c,d,e){var t,s,r=a.length
this.bn(a,b,r,"start")
this.bn(a,c,r,"end")
if(b>c)throw A.d(A.aA(b,0,c,null,null))
t=c-b
s=d.length
if(s-e<t)throw A.d(A.c1("Not enough elements"))
if(e!==0||s!==t)d=d.subarray(e,e+t)
a.set(d,b)},
$ia8:1,
$iau:1}
A.bj.prototype={
h(a,b){A.A(b)
A.be(b,a,a.length)
return a[b]},
j(a,b,c){A.Z(c)
a.$flags&2&&A.H(a)
A.be(b,a,a.length)
a[b]=c},
a2(a,b,c,d,e){u.bM.a(d)
a.$flags&2&&A.H(a,5)
if(u.d4.b(d)){this.cB(a,b,c,d,e)
return}this.bk(a,b,c,d,e)},
aO(a,b,c,d){return this.a2(a,b,c,d,0)},
$iw:1,
$ii:1,
$ik:1}
A.cu.prototype={
j(a,b,c){A.A(c)
a.$flags&2&&A.H(a)
A.be(b,a,a.length)
a[b]=c},
a2(a,b,c,d,e){u.hb.a(d)
a.$flags&2&&A.H(a,5)
this.bk(a,b,c,d,e)},
aO(a,b,c,d){return this.a2(a,b,c,d,0)},
$iw:1,
$ii:1,
$ik:1}
A.dt.prototype={
gM(a){return B.az},
a_(a,b,c){return new Float32Array(a.subarray(b,A.bo(b,c,a.length)))},
$iN:1}
A.cs.prototype={
gM(a){return B.aA},
a_(a,b,c){return new Float64Array(a.subarray(b,A.bo(b,c,a.length)))},
$iN:1,
$iaF:1}
A.du.prototype={
gM(a){return B.aB},
h(a,b){A.A(b)
A.be(b,a,a.length)
return a[b]},
a_(a,b,c){return new Int16Array(a.subarray(b,A.bo(b,c,a.length)))},
$iN:1}
A.ct.prototype={
gM(a){return B.aC},
h(a,b){A.A(b)
A.be(b,a,a.length)
return a[b]},
a_(a,b,c){return new Int32Array(a.subarray(b,A.bo(b,c,a.length)))},
$iN:1,
$idj:1}
A.dv.prototype={
gM(a){return B.aD},
h(a,b){A.A(b)
A.be(b,a,a.length)
return a[b]},
a_(a,b,c){return new Int8Array(a.subarray(b,A.bo(b,c,a.length)))},
$iN:1}
A.dw.prototype={
gM(a){return B.aF},
h(a,b){A.A(b)
A.be(b,a,a.length)
return a[b]},
a_(a,b,c){return new Uint16Array(a.subarray(b,A.bo(b,c,a.length)))},
$iN:1}
A.dx.prototype={
gM(a){return B.aG},
h(a,b){A.A(b)
A.be(b,a,a.length)
return a[b]},
a_(a,b,c){return new Uint32Array(a.subarray(b,A.bo(b,c,a.length)))},
$iN:1}
A.cw.prototype={
gM(a){return B.aH},
gm(a){return a.length},
h(a,b){A.A(b)
A.be(b,a,a.length)
return a[b]},
a_(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.bo(b,c,a.length)))},
$iN:1}
A.dy.prototype={
gM(a){return B.aI},
gm(a){return a.length},
h(a,b){A.A(b)
A.be(b,a,a.length)
return a[b]},
a_(a,b,c){return new Uint8Array(a.subarray(b,A.bo(b,c,a.length)))},
$iN:1,
$ij8:1}
A.cP.prototype={}
A.cQ.prototype={}
A.cR.prototype={}
A.cS.prototype={}
A.aJ.prototype={
i(a){return A.cY(v.typeUniverse,this,a)},
D(a){return A.k8(v.typeUniverse,this,a)}}
A.dM.prototype={}
A.ip.prototype={
q(a){return A.ar(this.a,null)}}
A.dL.prototype={
q(a){return this.a}}
A.c6.prototype={}
A.aK.prototype={
gl(){var t=this.b
return t==null?this.$ti.c.a(t):t},
cv(a,b){var t,s,r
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
p.d=null}r=p.cv(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.k2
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
p.a=A.k2
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.d(A.c1("sync*"))}return!1},
dr(a){var t,s,r=this
if(a instanceof A.aC){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.p(s,r.a)
r.a=t
return 2}else{r.d=J.x(a)
return 2}},
$iQ:1}
A.aC.prototype={
gn(a){return new A.aK(this.a(),this.$ti.i("aK<1>"))}}
A.cJ.prototype={
gm(a){return this.a},
gv(a){return this.a===0},
gE(){return new A.bH(this,A.l(this).i("bH<1>"))},
gI(){var t=A.l(this)
return A.aU(new A.bH(this,t.i("bH<1>")),new A.id(this),t.c,t.y[1])},
B(a){var t,s
if(typeof a=="string"&&a!=="__proto__"){t=this.b
return t==null?!1:t[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){s=this.c
return s==null?!1:s[a]!=null}else return this.ci(a)},
ci(a){var t=this.d
if(t==null)return!1
return this.ah(this.bq(t,a),a)>=0},
h(a,b){var t,s,r
if(typeof b=="string"&&b!=="__proto__"){t=this.b
s=t==null?null:A.jY(t,b)
return s}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
s=r==null?null:A.jY(r,b)
return s}else return this.cl(b)},
cl(a){var t,s,r=this.d
if(r==null)return null
t=this.bq(r,a)
s=this.ah(t,a)
return s<0?null:t[s+1]},
j(a,b,c){var t,s,r=this,q=A.l(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
r.bp(t==null?r.b=A.j9():t,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
r.bp(s==null?r.c=A.j9():s,b,c)}else r.cA(b,c)},
cA(a,b){var t,s,r,q,p=this,o=A.l(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=A.j9()
s=p.ao(a)
r=t[s]
if(r==null){A.ja(t,s,[a,b]);++p.a
p.e=null}else{q=p.ah(r,a)
if(q>=0)r[q+1]=b
else{r.push(a,b);++p.a
p.e=null}}},
ak(a,b){var t,s,r=this,q=A.l(r)
q.c.a(a)
q.i("2()").a(b)
if(r.B(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
K(a,b){var t,s,r,q,p,o,n=this,m=A.l(n)
m.i("~(1,2)").a(b)
t=n.br()
for(s=t.length,r=m.c,m=m.y[1],q=0;q<s;++q){p=t[q]
r.a(p)
o=n.h(0,p)
b.$2(p,o==null?m.a(o):o)
if(t!==n.e)throw A.d(A.P(n))}},
br(){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.e
if(i!=null)return i
i=A.af(j.a,null,!1,u.A)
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
bp(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.ja(a,b,c)},
ao(a){return J.at(a)&1073741823},
bq(a,b){return a[this.ao(b)]},
ah(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;s+=2)if(J.a2(a[s],b))return s
return-1},
$il1:1}
A.id.prototype={
$1(a){var t=this.a,s=A.l(t)
t=t.h(0,s.c.a(a))
return t==null?s.y[1].a(t):t},
$S(){return A.l(this.a).i("2(1)")}}
A.bH.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.cK(t,t.br(),this.$ti.i("cK<1>"))},
A(a,b){return this.a.B(b)}}
A.cK.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.b,r=t.c,q=t.a
if(s!==q.e)throw A.d(A.P(q))
else if(r>=s.length){t.d=null
return!1}else{t.d=s[r]
t.c=r+1
return!0}},
$iQ:1}
A.b0.prototype={
gn(a){var t=this,s=new A.a4(t,t.r,A.l(t).i("a4<1>"))
s.c=t.e
return s},
gm(a){return this.a},
gv(a){return this.a===0},
A(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.Q.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.Q.a(s[b])!=null}else return this.cg(b)},
cg(a){var t=this.d
if(t==null)return!1
return this.ah(t[this.ao(a)],a)>=0},
K(a,b){var t,s,r=this,q=A.l(r)
q.i("~(1)").a(b)
t=r.e
s=r.r
for(q=q.c;t!=null;){b.$1(q.a(t.a))
if(s!==r.r)throw A.d(A.P(r))
t=t.b}},
gC(a){var t=this.e
if(t==null)throw A.d(A.c1("No elements"))
return A.l(this).c.a(t.a)},
p(a,b){var t,s,r=this
A.l(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.bo(t==null?r.b=A.jb():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.bo(s==null?r.c=A.jb():s,b)}else return r.aG(b)},
aG(a){var t,s,r,q=this
A.l(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.jb()
s=q.ao(a)
r=t[s]
if(r==null)t[s]=[q.aR(a)]
else{if(q.ah(r,a)>=0)return!1
r.push(q.aR(a))}return!0},
bo(a,b){A.l(this).c.a(b)
if(u.Q.a(a[b])!=null)return!1
a[b]=this.aR(b)
return!0},
aR(a){var t=this,s=new A.dP(A.l(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
ao(a){return J.at(a)&1073741823},
ah(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a2(a[s].a,b))return s
return-1},
$ijL:1}
A.dP.prototype={}
A.a4.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.d(A.P(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iQ:1}
A.fN.prototype={
$2(a,b){this.a.j(0,this.b.a(a),this.c.a(b))},
$S:67}
A.B.prototype={
gn(a){return new A.M(a,this.gm(a),A.a1(a).i("M<B.E>"))},
G(a,b){return this.h(a,b)},
K(a,b){var t,s
A.a1(a).i("~(B.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){b.$1(this.h(a,s))
if(t!==this.gm(a))throw A.d(A.P(a))}},
gv(a){return this.gm(a)===0},
gau(a){return this.gm(a)!==0},
gC(a){if(this.gm(a)===0)throw A.d(A.ao())
return this.h(a,0)},
gH(a){if(this.gm(a)===0)throw A.d(A.ao())
return this.h(a,this.gm(a)-1)},
J(a,b){var t,s
A.a1(a).i("p(B.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gm(a))throw A.d(A.P(a))}return!1},
a4(a,b,c){var t=A.a1(a)
return new A.O(a,t.D(c).i("1(B.E)").a(b),t.i("@<B.E>").D(c).i("O<1,2>"))},
U(a,b,c,d){var t,s,r
d.a(b)
A.a1(a).D(d).i("1(1,B.E)").a(c)
t=this.gm(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gm(a))throw A.d(A.P(a))}return s},
bc(a,b){var t,s,r,q,p=this
if(p.gm(a)===0){t=J.iY(0,A.a1(a).i("B.E"))
return t}s=p.h(a,0)
r=A.af(p.gm(a),s,!0,A.a1(a).i("B.E"))
for(q=1;q<p.gm(a);++q)B.a.j(r,q,p.h(a,q))
return r},
al(a){return this.bc(a,!0)},
p(a,b){var t
A.a1(a).i("B.E").a(b)
t=this.gm(a)
this.sm(a,t+1)
this.j(a,t,b)},
O(a,b){var t,s=A.a1(a)
s.i("c(B.E,B.E)?").a(b)
t=b==null?A.mt():b
A.dE(a,0,this.gm(a)-1,t,s.i("B.E"))},
X(a){return this.O(a,null)},
a_(a,b,c){var t,s=this.gm(a)
A.c_(b,c,s)
A.c_(b,c,this.gm(a))
t=A.a1(a).i("B.E")
t=A.r(A.i1(a,b,c,t),t)
return t},
bU(a,b,c,d){var t
A.a1(a).i("B.E?").a(d)
A.c_(b,c,this.gm(a))
for(t=b;t<c;++t)this.j(a,t,d)},
a2(a,b,c,d,e){var t,s,r
A.a1(a).i("i<B.E>").a(d)
A.c_(b,c,this.gm(a))
t=c-b
if(t===0)return
A.bZ(e,"skipCount")
if(e+t>d.length)throw A.d(A.jF())
if(e<b)for(s=t-1;s>=0;--s){r=e+s
if(!(r<d.length))return A.a(d,r)
this.j(a,b+s,d[r])}else for(s=0;s<t;++s){r=e+s
if(!(r<d.length))return A.a(d,r)
this.j(a,b+s,d[r])}},
aO(a,b,c,d){return this.a2(a,b,c,d,0)},
ae(a,b,c){A.a1(a).i("i<B.E>").a(c)
this.aO(a,b,b+c.length,c)},
gbY(a){return new A.X(a,A.a1(a).i("X<B.E>"))},
q(a){return A.eX(a,"[","]")},
$iw:1,
$ii:1,
$ik:1}
A.G.prototype={
a8(a,b,c){var t=A.l(this)
return A.jM(this,t.i("G.K"),t.i("G.V"),b,c)},
K(a,b){var t,s,r,q=A.l(this)
q.i("~(G.K,G.V)").a(b)
for(t=this.gE(),t=t.gn(t),q=q.i("G.V");t.k();){s=t.gl()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gu(){return this.gE().a4(0,new A.fO(this),A.l(this).i("E<G.K,G.V>"))},
aw(a,b,c,d){var t,s,r,q,p,o=A.l(this)
o.D(c).D(d).i("E<1,2>(G.K,G.V)").a(b)
t=A.j(c,d)
for(s=this.gE(),s=s.gn(s),o=o.i("G.V");s.k();){r=s.gl()
q=this.h(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.j(0,p.a,p.b)}return t},
B(a){return this.gE().A(0,a)},
gm(a){var t=this.gE()
return t.gm(t)},
gv(a){var t=this.gE()
return t.gv(t)},
gI(){return new A.cN(this,A.l(this).i("cN<G.K,G.V>"))},
q(a){return A.j3(this)},
$io:1}
A.fO.prototype={
$1(a){var t=this.a,s=A.l(t)
s.i("G.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("G.V").a(t)
return new A.E(a,t,s.i("E<G.K,G.V>"))},
$S(){return A.l(this.a).i("E<G.K,G.V>(G.K)")}}
A.fP.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.J(a)
s.a=(s.a+=t)+": "
t=A.J(b)
s.a+=t},
$S:28}
A.cN.prototype={
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gC(a){var t=this.a,s=t.gE()
s=t.h(0,s.gC(s))
return s==null?this.$ti.y[1].a(s):s},
gn(a){var t=this.a,s=t.gE()
return new A.cO(s.gn(s),t,this.$ti.i("cO<1,2>"))}}
A.cO.prototype={
k(){var t=this,s=t.a
if(s.k()){t.c=t.b.h(0,s.gl())
return!0}t.c=null
return!1},
gl(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iQ:1}
A.cZ.prototype={
j(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
throw A.d(A.aB("Cannot modify unmodifiable map"))}}
A.bA.prototype={
a8(a,b,c){return this.a.a8(0,b,c)},
h(a,b){return this.a.h(0,b)},
j(a,b,c){var t=A.l(this)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
B(a){return this.a.B(a)},
K(a,b){this.a.K(0,A.l(this).i("~(1,2)").a(b))},
gv(a){var t=this.a
return t.gv(t)},
gm(a){var t=this.a
return t.gm(t)},
gE(){return this.a.gE()},
q(a){return this.a.q(0)},
gI(){return this.a.gI()},
gu(){return this.a.gu()},
$io:1}
A.bG.prototype={
a8(a,b,c){return new A.bG(this.a.a8(0,b,c),b.i("@<0>").D(c).i("bG<1,2>"))}}
A.cq.prototype={
gn(a){var t=this
return new A.cM(t,t.c,t.d,t.b,t.$ti.i("cM<1>"))},
gv(a){return this.b===this.c},
gm(a){return(this.c-this.b&this.a.length-1)>>>0},
gC(a){var t,s=this,r=s.b
if(r===s.c)throw A.d(A.ao())
t=s.a
if(!(r<t.length))return A.a(t,r)
r=t[r]
return r==null?s.$ti.c.a(r):r},
G(a,b){var t,s,r,q=this
A.jE(b,q.gm(0),q)
t=q.a
s=t.length
r=(q.b+b&s-1)>>>0
if(!(r>=0&&r<s))return A.a(t,r)
r=t[r]
return r==null?q.$ti.c.a(r):r},
t(a,b){var t,s
this.$ti.i("i<1>").a(b)
for(t=J.x(b.a),s=new A.ac(t,b.b,b.$ti.i("ac<1>"));s.k();)this.aG(t.gl())},
q(a){return A.eX(this,"{","}")},
aG(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.a.j(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.af(s*2,null,!1,o.i("1?"))
o=p.a
t=p.b
q=o.length-t
B.a.a2(r,0,q,o,t)
B.a.a2(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.cM.prototype={
gl(){var t=this.e
return t==null?this.$ti.c.a(t):t},
k(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.b1(A.P(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.a(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iQ:1}
A.bb.prototype={
gv(a){return this.gm(this)===0},
t(a,b){var t
for(t=J.x(A.l(this).i("i<1>").a(b));t.k();)this.p(0,t.gl())},
cQ(a){var t,s,r
for(t=a.a,t=A.cL(t,t.r,A.l(t).c),s=t.$ti.c;t.k();){r=t.d
if(!this.A(0,r==null?s.a(r):r))return!1}return!0},
q(a){return A.eX(this,"{","}")},
R(a,b){var t
A.l(this).i("p(1)").a(b)
for(t=this.gn(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
J(a,b){var t
A.l(this).i("p(1)").a(b)
for(t=this.gn(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gC(a){var t=this.gn(this)
if(!t.k())throw A.d(A.ao())
return t.gl()},
$iw:1,
$ii:1,
$ibE:1}
A.cU.prototype={}
A.dQ.prototype={
p(a,b){this.$ti.c.a(b)
return A.lU()}}
A.b_.prototype={
A(a,b){return this.a.A(0,b)},
gm(a){return this.a.a},
gn(a){var t=this.a
return A.cL(t,t.r,A.l(t).c)}}
A.c7.prototype={}
A.d_.prototype={}
A.dN.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.cr(b):t}},
gm(a){return this.b==null?this.c.a:this.af().length},
gv(a){return this.gm(0)===0},
gE(){if(this.b==null){var t=this.c
return new A.I(t,A.l(t).i("I<1>"))}return new A.dO(this)},
gI(){var t,s=this
if(s.b==null){t=s.c
return new A.C(t,A.l(t).i("C<2>"))}return A.aU(s.af(),new A.ih(s),u.N,u.A)},
j(a,b,c){var t,s,r=this
A.t(b)
if(r.b==null)r.c.j(0,b,c)
else if(r.B(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.cH().j(0,b,c)},
B(a){if(this.b==null)return this.c.B(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
K(a,b){var t,s,r,q,p=this
u.fH.a(b)
if(p.b==null)return p.c.K(0,b)
t=p.af()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.iu(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.d(A.P(p))}},
af(){var t=u.bE.a(this.c)
if(t==null)t=this.c=A.f(Object.keys(this.a),u.s)
return t},
cH(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.j(u.N,u.A)
s=o.af()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.j(0,p,o.h(0,p))}if(q===0)B.a.p(s,"")
else B.a.cO(s)
o.a=o.b=null
return o.c=t},
cr(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.iu(this.a[a])
return this.b[a]=t}}
A.ih.prototype={
$1(a){return this.a.h(0,A.t(a))},
$S:36}
A.dO.prototype={
gm(a){return this.a.gm(0)},
G(a,b){var t=this.a
if(t.b==null)t=t.gE().G(0,b)
else{t=t.af()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gn(a){var t=this.a
if(t.b==null){t=t.gE()
t=t.gn(t)}else{t=t.af()
t=new J.bq(t,t.length,A.v(t).i("bq<1>"))}return t},
A(a,b){return this.a.B(b)}}
A.d9.prototype={}
A.db.prototype={}
A.cn.prototype={
q(a){var t=A.de(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.dq.prototype={
q(a){return"Cyclic error in JSON stringify"}}
A.f_.prototype={
cS(a,b){var t=A.ml(a,this.gcT().a)
return t},
bT(a,b){var t=A.lA(a,this.gcW().b,null)
return t},
gcW(){return B.ae},
gcT(){return B.ad}}
A.f1.prototype={}
A.f0.prototype={}
A.ij.prototype={
c2(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.k.aF(a,s,r)
s=r+1
p=A.ab(92)
t.a+=p
p=A.ab(117)
t.a+=p
p=A.ab(100)
t.a+=p
p=q>>>8&15
p=A.ab(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.ab(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ab(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.k.aF(a,s,r)
s=r+1
p=A.ab(92)
t.a+=p
switch(q){case 8:p=A.ab(98)
t.a+=p
break
case 9:p=A.ab(116)
t.a+=p
break
case 10:p=A.ab(110)
t.a+=p
break
case 12:p=A.ab(102)
t.a+=p
break
case 13:p=A.ab(114)
t.a+=p
break
default:p=A.ab(117)
t.a+=p
p=A.ab(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.ab(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ab(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.k.aF(a,s,r)
s=r+1
p=A.ab(92)
t.a+=p
p=A.ab(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.k.aF(a,s,n)},
aQ(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.d(new A.dq(a,null))}B.a.p(t,a)},
aN(a){var t,s,r,q,p=this
if(p.c1(a))return
p.aQ(a)
try{t=p.b.$1(a)
if(!p.c1(t)){r=A.jI(a,null,p.gbC())
throw A.d(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.js(q)
r=A.jI(a,s,p.gbC())
throw A.d(r)}},
c1(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.d.q(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.c2(a)
t.a+='"'
return!0}else if(u._.b(a)){r.aQ(a)
r.di(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aQ(a)
s=r.dj(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
di(a){var t,s,r=this.c
r.a+="["
t=J.a5(a)
if(t.gau(a)){this.aN(t.h(a,0))
for(s=1;s<t.gm(a);++s){r.a+=","
this.aN(t.h(a,s))}}r.a+="]"},
dj(a){var t,s,r,q,p,o,n=this,m={}
if(a.gv(a)){n.c.a+="{}"
return!0}t=a.gm(a)*2
s=A.af(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.K(0,new A.ik(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.c2(A.t(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.aN(s[o])}q.a+="}"
return!0}}
A.ik.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.j(t,s.a++,a)
B.a.j(t,s.a++,b)},
$S:28}
A.ii.prototype={
gbC(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.dK.prototype={
q(a){return this.ag()},
$ibT:1}
A.U.prototype={}
A.d5.prototype={
q(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.de(t)
return"Assertion failed"}}
A.cD.prototype={}
A.aM.prototype={
gaW(){return"Invalid argument"+(!this.a?"(s)":"")},
gaV(){return""},
q(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.J(q),o=t.gaW()+r+p
if(!t.a)return o
return o+t.gaV()+": "+A.de(t.gb9())},
gb9(){return this.b}}
A.cz.prototype={
gb9(){return A.it(this.b)},
gaW(){return"RangeError"},
gaV(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.J(r):""
else if(r==null)t=": Not greater than or equal to "+A.J(s)
else if(r>s)t=": Not in inclusive range "+A.J(s)+".."+A.J(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.J(s)
return t}}
A.dh.prototype={
gb9(){return A.A(this.b)},
gaW(){return"RangeError"},
gaV(){if(A.A(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gm(a){return this.f}}
A.cE.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.dI.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.bF.prototype={
q(a){return"Bad state: "+this.a}}
A.da.prototype={
q(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.de(t)+"."}}
A.cC.prototype={
q(a){return"Stack Overflow"},
$iU:1}
A.ic.prototype={
q(a){return"Exception: "+this.a}}
A.b5.prototype={
q(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.i.prototype={
a4(a,b,c){var t=A.l(this)
return A.aU(this,t.D(c).i("1(i.E)").a(b),t.i("i.E"),c)},
dh(a,b){var t=A.l(this)
return new A.F(this,t.i("p(i.E)").a(b),t.i("F<i.E>"))},
A(a,b){var t
for(t=this.gn(this);t.k();)if(J.a2(t.gl(),b))return!0
return!1},
W(a,b){var t,s
A.l(this).i("i.E(i.E,i.E)").a(b)
t=this.gn(this)
if(!t.k())throw A.d(A.ao())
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
av(a,b){var t,s,r=this.gn(this)
if(!r.k())return""
t=J.bg(r.gl())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.bg(r.gl())
while(r.k())}else{s=t
do s=s+b+J.bg(r.gl())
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
if(!t.k())throw A.d(A.ao())
return t.gl()},
G(a,b){var t,s
A.bZ(b,"index")
t=this.gn(this)
for(s=b;t.k();){if(s===0)return t.gl();--s}throw A.d(A.eW(b,b-s,this,null,"index"))},
q(a){return A.l7(this,"(",")")}}
A.cI.prototype={
G(a,b){A.jE(b,this.a,this)
return this.b.$1(b)},
gm(a){return this.a}}
A.E.prototype={
q(a){return"MapEntry("+A.J(this.a)+": "+A.J(this.b)+")"}}
A.bC.prototype={
gL(a){return A.n.prototype.gL.call(this,0)},
q(a){return"null"}}
A.n.prototype={$in:1,
N(a,b){return this===b},
gL(a){return A.dB(this)},
q(a){return"Instance of '"+A.dC(this)+"'"},
gM(a){return A.mI(this)},
toString(){return this.q(this)}}
A.c2.prototype={
gm(a){return this.a.length},
q(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ilt:1}
A.b.prototype={
gbS(){var t=this.a,s=this.b
return t*t+s*s},
ab(a,b){return new A.b(this.a+b.a,this.b+b.b)},
P(a,b){return new A.b(this.a-b.a,this.b-b.b)},
c4(a,b){return new A.b(this.a*b,this.b*b)},
be(a,b){return new A.b(this.a/b,this.b/b)},
N(a,b){if(b==null)return!1
return b instanceof A.b&&this.a===b.a&&this.b===b.b},
gL(a){return A.cy(this.a,this.b,B.i,B.i)}}
A.ah.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.ah&&this.a===b.a&&this.b===b.b},
gL(a){return A.cy(this.a,this.b,B.i,B.i)}}
A.m.prototype={
gde(){return new A.b((this.a+this.c)/2,this.b)},
gcK(){return new A.b((this.a+this.c)/2,this.d)},
gcN(){return new A.b(this.a,(this.b+this.d)/2)},
gbO(){return new A.b(this.c,(this.b+this.d)/2)},
gV(){var t=this
return new A.b((t.a+t.c)/2,(t.b+t.d)/2)},
gv(a){var t=this
return t.c-t.a<=0||t.d-t.b<=0},
gbX(a){var t=this
return isFinite(t.a)&&isFinite(t.b)&&isFinite(t.c)&&isFinite(t.d)},
aP(a){var t=this,s=a.a,r=a.b
return new A.m(t.a+s,t.b+r,t.c+s,t.d+r)},
a9(a){var t=this
return new A.m(t.a-a,t.b-a,t.c+a,t.d+a)},
ar(a){var t=this
return new A.m(Math.min(t.a,a.a),Math.min(t.b,a.b),Math.max(t.c,a.c),Math.max(t.d,a.d))},
aj(a){var t=this
u.z.a(a)
return t.a<a.c&&t.c>a.a&&t.b<a.d&&t.d>a.b},
N(a,b){var t=this
if(b==null)return!1
return b instanceof A.m&&t.a===b.a&&t.b===b.b&&t.c===b.c&&t.d===b.d},
gL(a){var t=this
return A.cy(t.a,t.b,t.c,t.d)}}
A.L.prototype={}
A.a6.prototype={}
A.ek.prototype={
bd(){var t,s,r,q,p,o,n,m,l,k,j=null,i=A.j(u.N,u.S)
for(t=this.a,s=t.length,r=this.d,q=0;q<s;++q){p=t[q]
o=r.h(0,p)
o.toString
i.j(0,p,J.al(o))}r=A.v(t)
o=r.i("p(1)").a(new A.ev(i))
n=new A.cq(A.af(A.lh(j),j,!1,u.dk),u.ha)
n.t(0,new A.F(t,o,r.i("F<1>")))
m=A.f([],u.s)
for(t=this.e;!n.gv(0);){r=n.b
if(r===n.c)A.b1(A.ao());++n.d
o=n.a
if(!(r<o.length))return A.a(o,r)
l=o[r]
if(l==null)l=A.t(l)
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
if(i.h(0,o)===0)n.aG(o)}}if(m.length!==s)throw A.d(A.z("Ancestry contains a cycle involving "+i.gE().dh(0,new A.ew(i)).av(0,", ")+".",j))
return m},
bb(){var t,s,r,q,p,o,n,m,l,k=u.N,j=u.S,i=A.j(k,j)
for(t=this.bd(),s=t.length,r=this.d,q=0;q<t.length;t.length===s||(0,A.u)(t),++q){p=t[q]
o=r.h(0,p)
o.toString
o=J.x(o)
n=1
while(o.k()){m=i.h(0,o.gl().b)
m.toString
l=m+1
if(l>n)n=l}i.j(0,p,n)}return A.ad(i,k,j)},
aD(a){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=A.j(j,u.R)
for(t=this.c,s=t.length,r=0;r<s;++r){q=t[r]
i.j(0,q.a,q)}if(!i.B(a))throw A.d(A.z("Unknown group "+a,null))
p=A.b9(j)
o=A.f([a],u.s)
for(s=A.v(t),n=s.i("p(1)"),m=s.i("F<1>"),l=s.i("e(1)"),s=s.i("aq<1,e>"),k=0;k<o.length;++k){p.t(0,i.h(0,o[k]).e)
B.a.t(o,new A.aq(new A.F(t,n.a(new A.eq(o,k)),m),l.a(new A.er()),s))}return A.i0(p,j)},
c3(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.C.a(a)
t=this.c
s=A.v(t)
r=s.i("F<1>")
q=A.r(new A.F(t,s.i("p(1)").a(new A.es(this,a)),r),r.i("i.E"))
t=A.v(q)
p=new A.O(q,t.i("e(1)").a(new A.et()),t.i("O<1,e>")).c0(0)
t=A.f([],u.l)
for(s=q.length,r=a.ga3(a),o=u.N,n=u.h,m=0;m<q.length;q.length===s||(0,A.u)(q),++m){l=q[m]
k=l.c
k=p.A(0,k)?k:null
j=l.e
i=j.$ti
i.i("p(1)").a(r)
h=A.cp(o)
h.t(0,new A.F(j,r,i.i("F<1>")))
t.push(new A.a6(l.a,l.b,k,!1,new A.b_(h,n)))}return t},
d_(a){var t,s,r,q,p,o
u.C.a(a)
t=this.a
s=A.v(t)
r=s.i("p(1)").a(a.ga3(a))
q=this.c3(a)
p=this.b
o=A.v(p)
return A.dc(new A.F(p,o.i("p(1)").a(new A.eu(a,B.j)),o.i("F<1>")),q,new A.F(t,r,s.i("F<1>")))}}
A.el.prototype={
$1(a){return A.t(a).length===0},
$S:0}
A.em.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.en.prototype={
$1(a){return u.R.a(a).c===this.a.a},
$S:5}
A.eo.prototype={
$2(a,b){return new A.E(A.t(a),A.ap(u.j.a(b),u.p),u.bz)},
$S:26}
A.ep.prototype={
$2(a,b){return new A.E(A.t(a),A.ap(u.j.a(b),u.p),u.bz)},
$S:26}
A.ev.prototype={
$1(a){return this.a.h(0,A.t(a))===0},
$S:0}
A.ew.prototype={
$1(a){var t=this.a.h(0,A.t(a))
t.toString
return t>0},
$S:0}
A.eq.prototype={
$1(a){var t,s
u.R.a(a)
t=this.a
s=this.b
if(!(s<t.length))return A.a(t,s)
return a.c===t[s]},
$S:5}
A.er.prototype={
$1(a){return u.R.a(a).a},
$S:27}
A.es.prototype={
$1(a){var t=this.b
return this.a.aD(u.R.a(a).a).J(0,t.ga3(t))},
$S:5}
A.et.prototype={
$1(a){return u.R.a(a).a},
$S:27}
A.eu.prototype={
$1(a){var t,s
u.p.a(a)
t=a.b
s=this.a.a
return s.A(0,t)&&s.A(0,a.c)&&!this.b.A(0,t)},
$S:6}
A.aR.prototype={
ag(){return"GraphOrientation."+this.b}}
A.bi.prototype={
ag(){return"LevelAlignment."+this.b}}
A.fK.prototype={
c9(a,b,c,d,e,f){var t,s,r,q,p,o=this.e,n=!0
if(isFinite(o))if(!(o<0)){o=this.f
o=!isFinite(o)||o<0}else o=n
else o=n
if(o)throw A.d(A.z("Layout spacing must be finite and nonnegative.",null))
for(o=this.a.a,n=o.length,t=0;t<n;++t){s=o[t]
r=e.h(0,s)
q=!0
if(r!=null){p=r.a
if(isFinite(p)){q=r.b
q=!isFinite(q)||p<0||q<0}}if(q)throw A.d(A.z("Missing or invalid size for "+s+".",null))}},
cR(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).a:t.h(0,a).b},
d5(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).b:t.h(0,a).a}}
A.bz.prototype={}
A.fL.prototype={
$2(a,b){var t=u.z
return t.a(a).ar(t.a(b))},
$S:29}
A.a7.prototype={
gaq(){return!1},
ad(a){var t,s,r,q,p,o,n,m,l=a.c,k=l===B.e
if(!(k||l===B.H)||this.gaq())return this.Y(a)
t=a.b
l=l===B.c||k?B.c:B.G
s=this.Y(A.co(a.a,a.d,l,a.f,t,a.e))
r=new A.ex(a,s)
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
l.j(0,p.a,r.$1(p.b))}return A.az(s.f,s.e,null,l,k,t)}}
A.ex.prototype={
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
A.aN.prototype={
Y(a){var t,s,r,q,p=a.a.a,o=a.b,n=o.gI().U(0,0,new A.ec(),u.V),m=p.length,l=m<2?0:(n+a.e)/(2*Math.sin(3.141592653589793/m)),k=A.j(u.N,u.H)
for(t=l+n/2,s=0;s<m;++s){r=6.283185307179586*s/m-1.5707963267948966
q=o.h(0,p[s])
q.toString
k.j(0,p[s],new A.b(t+l*Math.cos(r)-q.a/2,t+l*Math.sin(r)-q.b/2))}return A.az(B.m,B.j,null,B.l,k,o)}}
A.ec.prototype={
$2(a,b){var t,s
A.Z(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:12}
A.bS.prototype={
ag(){return"ConstraintAxis."+this.b}}
A.ax.prototype={}
A.fj.prototype={}
A.aO.prototype={
gaq(){return!0},
Y(d0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=null,c3="Cyclic ordering constraints",c4=this.a.ad(d0),c5=c4.b,c6=u.N,c7=A.dr(c5,c6,u.H),c8=A.l(c7).i("I<1>"),c9=A.bX(new A.I(c7,c8),c8.i("i.E"))
c8=this.b
t=c8.a
s=A.r(t.gE(),c6)
r=c8.b
q=A.r(r,u.v)
p=c8.c
B.a.t(q,p)
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.u)(q),++n)B.a.t(s,q[n].b)
if(B.a.R(s,c9.ga3(c9))){s=c8.d
s=!isFinite(s)||s<0||t.gI().J(0,new A.ed())}else s=!0
if(s)throw A.d(A.z("Invalid layout constraints",c2))
for(s=A.l(c9),q=s.i("a4<1>"),s=s.c,o=u.V,m=A.v(p),l=m.i("p(1)"),m=m.i("ac<1>"),c8=c8.d,k=u.cb,j=A.v(r),i=j.i("p(1)"),j=j.i("ac<1>"),n=0;n<2;++n){h=B.v[n]
g=A.j(c6,c6)
for(f=new A.a4(c9,c9.r,q),f.c=c9.e;f.k();){e=f.d
if(e==null)e=s.a(e)
g.j(0,e,e)}d=new A.ej(g)
for(f=i.a(new A.ee(h)),e=B.a.gn(r),f=new A.ac(e,f,j);f.k();){c=e.gl().b
if(c.length===0)continue
for(b=A.v(c),a=b.i("Y<1>"),a0=new A.Y(c,1,c2,a),a0.a6(c,1,c2,b.c),a0=new A.M(a0,a0.gm(0),a.i("M<q.E>")),a=a.i("q.E");a0.k();){b=a0.d
g.j(0,d.$1(b==null?a.a(b):b),d.$1(B.a.gC(c)))}}a1=new A.eh(h)
a2=new A.ei(h,d0)
a3=A.j(c6,o)
a4=A.j(c6,o)
for(g=new A.a4(c9,c9.r,q),g.c=c9.e;g.k();){f=g.d
if(f==null)f=s.a(f)
a5=d.$1(f)
a4.ak(a5,new A.ef(a1,c7,f))
a6=t.h(0,f)
if(a6 instanceof A.b){a7=a1.$1(a6)
if(a3.B(a5)){f=a3.h(0,a5)
f.toString
f=Math.abs(f-a7)>1e-7}else f=!1
if(f)throw A.d(A.z("Conflicting pinned alignment",c2))
a3.j(0,a5,a7)
a4.j(0,a5,a7)}}a8=A.f([],k)
for(g=l.a(new A.eg(h)),f=B.a.gn(p),g=new A.ac(f,g,m);g.k();)for(e=f.gl().b,c=e.length,a9=1;a9<c;++a9){b=a9-1
a=d.$1(e[b])
a0=d.$1(e[a9])
b=a2.$1(e[b])
if(typeof b!=="number")return b.ab()
B.a.p(a8,new A.cT(a,a0,b+c8))}g=A.j(c6,o)
for(f=a4.$ti.i("aH<1>"),e=new A.aH(a4,a4.r,a4.e,f);e.k();){c=e.d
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
if(b0===a4.a)throw A.d(A.z(c3,c2))}for(f=new A.aH(a4,a4.r,a4.e,f);f.k();){e=f.d
c=g.h(0,e)
c.toString
if(!(c<0))if(a3.B(e)){c=a3.h(0,e)
c.toString
b=g.h(0,e)
b.toString
b=c>b+1e-7
c=b}else c=!1
else c=!0
if(c)throw A.d(A.z("Conflicting pinned ordering",c2))
c=a4.h(0,e)
c.toString
b=g.h(0,e)
b.toString
a4.j(0,e,B.d.bP(c,0,b))}for(b0=0;b0<=a4.a;++b0){for(f=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===f||(0,A.u)(a8),++b2){e=a8[b2]
b5=e.b
c=a4.h(0,e.a)
c.toString
b6=c+e.c
e=a4.h(0,b5)
e.toString
if(e<b6-1e-7){e=g.h(0,b5)
e.toString
if(b6>e+1e-7)throw A.d(A.z("Conflicting ordering constraints",c2))
a4.j(0,b5,b6)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.d(A.z(c3,c2))}for(g=new A.a4(c9,c9.r,q),g.c=c9.e,f=h===B.q;g.k();){e=g.d
if(e==null)e=s.a(e)
c=c7.h(0,e)
c.toString
b=a4.h(0,d.$1(e))
b.toString
c7.j(0,e,f?new A.b(b,c.b):new A.b(c.a,b))}}b7=A.j(c6,u.z)
for(c6=c4.d.gu(),c6=c6.gn(c6),c8=d0.a,t=d0.b;c6.k();){s=c6.gl()
for(r=s.a,q=c8.aD(r).a,p=A.l(q),o=new A.a4(q,q.r,p.i("a4<1>")),o.c=q.e,p=p.c,b8=c2,b9=b8;o.k();){q=o.d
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
b9=b9==null?c2:b9.ar(c0)
if(b9==null)b9=c0
b8=b8==null?c2:b8.ar(c1)
if(b8==null)b8=c1}if(b9!=null&&b8!=null){q=b8.a
p=b9.a
s=s.b
b7.j(0,r,new A.m(q-(p-s.a),b8.b-(b9.b-s.b),b8.c+(s.c-b9.c),b8.d+(s.d-b9.d)))}}return A.az(c4.f,c4.e,c2,b7,c7,t)}}
A.ed.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
if(isFinite(t)){s=a.b
t=!isFinite(s)||t<0||s<0}else t=!0
return t},
$S:1}
A.ej.prototype={
$1(a){var t,s
for(t=this.a;t.h(0,a)!==a;a=s){s=t.h(0,a)
s.toString}return a},
$S:32}
A.ee.prototype={
$1(a){return u.v.a(a).a===this.a},
$S:33}
A.eh.prototype={
$1(a){return this.a===B.q?a.a:a.b},
$S:4}
A.ei.prototype={
$1(a){var t=this.b.b
return this.a===B.q?t.h(0,a).a:t.h(0,a).b},
$S:13}
A.ef.prototype={
$0(){var t=this.b.h(0,this.c)
t.toString
return this.a.$1(t)},
$S:49}
A.eg.prototype={
$1(a){return u.v.a(a).a===this.a},
$S:33}
A.aP.prototype={
Y(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c0.c,c2=!0
if(isFinite(c1))if(!(c1<0))if(!(c1>2)){t=c0.a
if(t>=0)if(t<=1e4){c2=c0.b
c2=!isFinite(c2)||c2<=0}}if(c2)throw A.d(A.z("Invalid force-layout settings",null))
c2=c3.a
t=c2.a
s=A.f(t.slice(0),A.v(t))
B.a.X(s)
r=s.length
t=u.N
q=u.H
p=A.j(t,q)
for(o=c0.b,n=0;n<r;n=l){m=n*3.141592653589793*(3-Math.sqrt(5))
l=n+1
k=o*Math.sqrt(l)
if(!(n<s.length))return A.a(s,n)
p.j(0,s[n],new A.b(k*Math.cos(m),k*Math.sin(m)))}c2=c2.b
j=A.f(c2.slice(0),A.v(c2))
B.a.O(j,new A.ey())
for(c2=c0.a,i=o*0.15,h=o*o,g=p.$ti.i("V<1,2>"),f=g.i("i.E"),e=0;e<c2;++e){d=A.j(t,q)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.u)(s),++b){a=s[b]
a0=p.h(0,a)
d.j(0,a,new A.b(-a0.a*0.015,-a0.b*0.015))}if(p.a===0)c=null
else{c=A.r(new A.V(p,g),f)
c=A.jU(c,0)}a1=new A.eD(c)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.u)(s),++b){a=s[b]
a0=d.h(0,a)
a0.toString
a2=p.h(0,a)
a2.toString
a2=a1.d9(a,a2,h,c1)
d.j(0,a,new A.b(a0.a+a2.a,a0.b+a2.b))}for(c=j.length,b=0;b<j.length;j.length===c||(0,A.u)(j),++b){a3=j[b]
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
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.u)(s),++b){a=s[b]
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
b0=new A.hl(o,A.j(u.dL,u.q),A.f([],c1),A.f([],c1))
for(c1=s.length,c2=c3.e,i=c2/2,h=c3.b,b1=0,b2=0,b=0;b<s.length;s.length===c1||(0,A.u)(s),++b){a=s[b]
g=h.h(0,a)
g.toString
f=p.h(0,a)
d=g.a
c=g.b
a0=f.a-d/2
f=f.b-c/2
b3=new A.b(a0,f)
b4=new A.eC(b0,g,c3)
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
q=a9.aw(0,new A.ez(new A.C(a9,c1).U(0,0,new A.eA(),c2),new A.C(a9,c1).U(0,0,new A.eB(),c2)),t,q)
return A.az(b2===0?B.m:A.f([""+b2+" nodes adjusted to prevent rectangle overlap"],u.s),B.j,null,B.l,q,h)}}
A.ey.prototype={
$2(a,b){var t=u.p
return B.k.F(t.a(a).a,t.a(b).a)},
$S:43}
A.eC.prototype={
$1(a){var t=this.b,s=a.a,r=a.b
return!this.a.aj(new A.m(s,r,s+t.a,r+t.b).a9(this.c.e/2))},
$S:1}
A.eA.prototype={
$2(a,b){return Math.min(A.Z(a),u.H.a(b).a)},
$S:21}
A.eB.prototype={
$2(a,b){return Math.min(A.Z(a),u.H.a(b).b)},
$S:21}
A.ez.prototype={
$2(a,b){return new A.E(A.t(a),u.H.a(b).P(0,new A.b(this.a,this.b)),u.au)},
$S:22}
A.eD.prototype={
d9(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=A.f([],u.gf),i=this.a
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
A.cF.prototype={}
A.hl.prototype={
aY(a){return new A.aC(this.co(a),u.bn)},
co(a){var t=this
return function(){var s=a
var r=0,q=1,p=[],o,n,m,l,k
return function $async$aY(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=t.a,n=B.d.aK(s.a/o),m=s.c/o,l=s.b/o,o=s.d/o
case 2:if(!(n<=B.d.aK(m))){r=4
break}k=B.d.aK(l)
case 5:if(!(k<=B.d.aK(o))){r=7
break}r=8
return b.b=new A.S(n,k),1
case 8:case 6:++k
r=5
break
case 7:case 3:++n
r=2
break
case 4:return 0
case 1:return b.c=p.at(-1),3}}}},
by(a){var t=this.a
return((a.c-a.a)/t+2)*((a.d-a.b)/t+2)>64},
aj(a){var t=this
if(t.by(a))return B.a.J(t.d,a.gaA())
return B.a.J(t.c,a.gaA())||t.aY(a).J(0,new A.hm(t,a))},
p(a,b){var t,s,r,q,p,o,n=this
B.a.p(n.d,b)
if(n.by(b)){B.a.p(n.c,b)
return}for(t=n.aY(b),s=t.$ti,t=new A.aK(t.a(),s.i("aK<1>")),r=n.b,s=s.c,q=u.T;t.k();){p=t.b
if(p==null)p=s.a(p)
o=r.h(0,p)
if(o==null){o=A.f([],q)
r.j(0,p,o)}B.a.p(o,b)}}}
A.hm.prototype={
$1(a){var t=this.a.b.h(0,u.dL.a(a))
if(t==null)t=B.w
return B.a.J(t,this.b.gaA())},
$S:53}
A.aQ.prototype={
Y(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=this.b
if(!isFinite(b0)||b0<0)throw A.d(A.cc(b0,"spouseSpacing",a9))
t=u.N
s=A.j(t,t)
for(r=b1.a,q=r.a,p=q.length,o=0;o<p;++o){n=q[o]
s.j(0,n,n)}m=new A.eH(s)
for(l=this.a,k=l.length,o=0;o<l.length;l.length===k||(0,A.u)(l),++o){j=l[o]
i=j.a
h=j.b
if(s.B(i)&&s.B(h))s.j(0,m.$1(h),m.$1(i))}g=A.j(t,u.dy)
for(o=0;o<p;++o){n=q[o]
J.cb(g.ak(m.$1(n),new A.eE()),n)}f=A.j(t,u.Y)
for(s=g.$ti,q=s.i("V<1,2>"),p=new A.V(g,q).gn(0),l=b1.c,k=u.V,j=l===B.e;p.k();){e=p.d
d=e.b
c=J.a5(d)
b=c.U(d,0,new A.eF(b1),k)
a=c.gm(d)
if(typeof b!=="number")return b.ab()
a0=b+b0*(a-1)
a1=c.U(d,0,new A.eG(b1),k)
d=e.a
f.j(0,d,l===B.c||j?new A.ah(a0,a1):new A.ah(a1,a0))}a2=A.f([],u.b)
a3=A.b9(u.fz)
for(r=r.b,p=r.length,o=0;o<p;++o){a4=r[o]
i=m.$1(a4.b)
h=m.$1(a4.c)
if(i!==h&&a3.p(0,new A.S(i,h)))B.a.p(a2,new A.L(a4.a,i,h,a9,a9,a9,B.h))}r=b1.d
a5=B.af.ad(A.co(A.dc(a2,B.x,new A.I(g,s.i("I<1>"))),r,l,b1.f,f,b1.e))
a6=A.j(t,u.H)
for(t=new A.V(g,q).gn(0),s=b1.b,q=a5.b;t.k();){e=t.d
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
a7+=(!b||j?s.h(0,d).a:s.h(0,d).b)+b0}}return A.az(a5.e.gm(0)===0?B.m:B.an,B.j,a9,B.l,a6,s)}}
A.eH.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.h(0,s)!==s;s=r){r=t.h(0,s)
r.toString}return s},
$S:32}
A.eE.prototype={
$0(){return A.f([],u.s)},
$S:23}
A.eF.prototype={
$2(a,b){return A.Z(a)+this.a.cR(A.t(b))},
$S:24}
A.eG.prototype={
$2(a,b){return Math.max(A.Z(a),this.a.d5(A.t(b)))},
$S:24}
A.aS.prototype={
Y(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c
if(!isFinite(g)||g<0)throw A.d(A.cc(g,"padding",null))
g=u.N
t=A.j(g,u.R)
for(s=a.a.c,r=s.length,q=0;q<r;++q){p=s[q]
t.j(0,p.a,p)}s=A.j(g,g)
for(r=t.$ti,o=new A.a9(t,t.r,t.e,r.i("a9<2>"));o.k();){n=o.d
for(m=n.e.a,l=A.l(m),k=new A.a4(m,m.r,l.i("a4<1>")),k.c=m.e,n=n.a,l=l.c;k.k();){m=k.d
s.j(0,m==null?l.a(m):m,n)}}r=r.i("C<2>")
j=A.r(new A.C(t,r),r.i("i.E"))
B.a.O(j,new A.eP(new A.eQ(t)))
i=A.j(g,u.e2)
h=new A.eR(this,a,s,t,i)
for(g=j.length,q=0;q<j.length;j.length===g||(0,A.u)(j),++q){t=j[q].a
i.j(0,t,h.$1(t))}return h.$1(null)}}
A.eQ.prototype={
$1(a){var t,s,r
for(t=this.a,s=0;r=a.c,r!=null;a=r){++s
r=t.h(0,r)
r.toString}return s},
$S:54}
A.eP.prototype={
$2(a,b){var t,s=u.R
s.a(a)
s.a(b)
s=this.a
t=J.iT(s.$1(b),s.$1(a))
return t===0?B.k.F(a.a,b.a):t},
$S:55}
A.eR.prototype={
$1(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=u.N,a8=A.j(a7,u.C)
for(t=a6.b,s=t.a,r=s.a,q=A.v(r),p=q.i("p(1)").a(new A.eS(a6.c,a9)),r=B.a.gn(r),q=new A.ac(r,p,q.i("ac<1>"));q.k();){p=r.gl()
a8.j(0,p,A.aI([p],a7))}for(r=a6.d,q=A.l(r).i("C<2>"),p=q.i("p(i.E)").a(new A.eT(a9)),r=new A.C(r,q).gn(0),q=new A.ac(r,p,q.i("ac<i.E>"));q.k();){p=r.gl().a
a8.j(0,p,s.aD(p))}r=A.j(a7,a7)
for(q=a8.$ti,p=new A.V(a8,q.i("V<1,2>")).gn(0);p.k();){o=p.d
for(n=o.b,n=n.gn(n),m=o.a;n.k();)r.j(0,n.gl(),m)}p=A.j(a7,u.Y)
for(n=q.i("aH<1>"),m=new A.aH(a8,a8.r,a8.e,n),l=t.b,k=a6.e;m.k();){j=m.d
if(k.B(j)){i=k.h(0,j).c
i=new A.ah(i.c-i.a,i.d-i.b)}else{i=l.h(0,j)
i.toString}p.j(0,j,i)}s=s.b
m=A.v(s)
h=A.dc(new A.aq(new A.F(s,m.i("p(1)").a(new A.eU(r)),m.i("F<1>")),m.i("L(1)").a(new A.eV(r)),m.i("aq<1,L>")),B.x,new A.I(a8,q.i("I<1>")))
s=a9==null
r=a6.a
q=s?r.b:r.a
g=q.ad(A.co(h,t.d,t.c,t.f,p,t.e))
if(s)f=B.z
else{t=r.c
f=new A.b(t,t)}e=A.j(a7,u.H)
d=A.j(a7,u.z)
t=A.bX(g.e,a7)
a7=A.r(g.f,a7)
for(q=new A.aH(a8,a8.r,a8.e,n),p=g.b,n=g.c,m=n.a,j=n.b,i=f.a,c=f.b;q.k();){b=q.d
a=p.h(0,b)
a0=a.a-m+i
a=a.b-j+c
a1=k.h(0,b)
if(a1 instanceof A.bz){for(b=a1.b.gu(),b=b.gn(b),a2=a1.c,a3=a2.a,a2=a2.b;b.k();){a4=b.gl()
a5=a4.a
a4=a4.b
e.j(0,a5,new A.b(a0+a4.a-a3,a+a4.b-a2))}for(b=a1.d.gu(),b=b.gn(b),a3=a0-a3,a2=a-a2;b.k();){a=b.gl()
d.j(0,a.a,a.b.aP(new A.b(a3,a2)))}t.t(0,a1.e)
B.a.t(a7,a1.f)}else e.j(0,b,new A.b(a0,a))}if(!s){s=2*r.c
d.j(0,a9,new A.m(0,0,0+(n.c-m+s),0+(n.d-j+s)))}return A.az(a7,t,null,d,e,l)},
$S:70}
A.eS.prototype={
$1(a){return this.a.h(0,A.t(a))==this.b},
$S:0}
A.eT.prototype={
$1(a){return u.R.a(a).c==this.a},
$S:5}
A.eU.prototype={
$1(a){var t,s,r
u.p.a(a)
t=this.a
s=a.b
if(t.B(s)){r=a.c
t=t.B(r)&&t.h(0,s)!=t.h(0,r)}else t=!1
return t},
$S:6}
A.eV.prototype={
$1(a){var t,s
u.p.a(a)
t=this.a
s=t.h(0,a.b)
s.toString
t=t.h(0,a.c)
t.toString
return new A.L(a.a,s,t,null,null,null,B.h)},
$S:79}
A.f3.prototype={
c8(a,b,c,d,e,f){var t,s,r,q,p,o,n,m=this
for(t=d.length,s=m.f,r=m.e,q=0;q<d.length;d.length===t||(0,A.u)(d),++q){p=d[q]
o=p.a
n=p.b
if(!(o>=0&&o<s.length))return A.a(s,o)
J.cb(s[o],n)
if(!(n>=0&&n<r.length))return A.a(r,n)
J.cb(r[n],o)}m.r=m.bt(b,A.l6(m.b.length,u.S))
m.aI()},
bt(a,b){var t,s,r,q,p,o,n,m
u.hb.a(b)
t=J.dm(a,u.L)
for(s=u.Z,r=0;r<a;++r)t[r]=A.f([],s)
for(s=J.x(b),q=this.b,p=q.length;s.k();){o=s.gl()
if(o>>>0!==o||o>=p)return A.a(q,o)
n=q[o]
if(!(n>=0&&n<t.length))return A.a(t,n)
B.a.p(t[n],o)}s=A.f([],u.O)
for(q=t.length,m=0;m<q;++m)s.push(new Int32Array(A.d1(t[m])))
return s},
aI(){var t,s,r,q,p,o,n,m,l
for(t=this.r,s=t.length,r=this.w,q=r.$flags|0,p=0;p<s;++p){o=t[p]
for(n=o.length,m=0;m<n;++m){l=o[m]
q&2&&A.H(r)
if(!(l>=0&&l<r.length))return A.a(r,l)
r[l]=m}}},
aH(){var t,s,r,q=A.f([],u.O)
for(t=this.r,s=t.length,r=0;r<t.length;t.length===s||(0,A.u)(t),++r)q.push(new Int32Array(A.d1(t[r])))
return q},
d6(a,b){var t,s,r,q,p=this
p.x=p.aU()
if(b===0){p.b2(a)
return}t=p.aH()
p.bI(b)
p.b2(a)
if(p.x===0)return
s=p.aH()
r=p.x
q=p.y
p.y=!1
p.r=p.cG(t)
p.aI()
p.x=p.aU()
p.bI(b)
p.b2(a)
if(p.x>=r){p.r=s
p.x=r
p.y=q
p.aI()}},
cG(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
u.dg.a(a)
t=c.b.length
s=new Uint8Array(t)
r=u.Z
q=A.f([],r)
for(p=a.length,o=c.f,n=c.e,m=0;l=a.length,m<l;a.length===p||(0,A.u)(a),++m){k=a[m]
for(l=k.length,j=0;j<l;++j){i=k[j]
if(!(i>=0&&i<t))return A.a(s,i)
if(s[i]!==0)continue
h=A.f([i],r)
while(g=h.length,g!==0){if(0>=g)return A.a(h,-1)
f=h.pop()
if(!(f>=0&&f<t))return A.a(s,f)
if(s[f]!==0)continue
if(!(f<t))return A.a(s,f)
s[f]=1
B.a.p(q,f)
if(!(f<n.length))return A.a(n,f)
g=J.jw(n[f])
e=g.$ti
g=new A.M(g,g.gm(0),e.i("M<q.E>"))
e=e.i("q.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.p(h,d)}if(!(f<o.length))return A.a(o,f)
g=J.jw(o[f])
e=g.$ti
g=new A.M(g,g.gm(0),e.i("M<q.E>"))
e=e.i("q.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.p(h,d)}}}}return c.bt(l,q)},
bI(a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.aH(),d=f.x,c=f.b.length,b=new Float64Array(c),a=f.w,a0=a.$flags|0,a1=a.length,a2=f.f,a3=f.e,a4=0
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
b[m]=k/q}i=B.y.al(o)
B.a.O(i,new A.f5(f,b))
for(q=i.length,p=o.$flags|0,h=0;h<q;++h){j=i[h]
p&2&&A.H(o)
if(!(h<r))return A.a(o,h)
o[h]=j
a0&2&&A.H(a)
if(!(j>=0&&j<a1))return A.a(a,j)
a[j]=h}}g=f.aU()
if(g<d){e=f.aH()
d=g}++a4}f.r=e
f.x=d
f.aI()},
aU(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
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
b2(a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a0.w,a2=a1.$flags|0,a3=a0.e,a4=a0.f,a5=a1.length,a6=a8,a7=0
for(;;){if(!(a7<4&&a6>0&&a0.x>0))break
for(t=a0.r,s=t.length,r=!1,q=0;q<t.length;t.length===s||(0,A.u)(t),++q){p=t[q]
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
n&2&&A.H(p)
p[m]=j
p[l]=k
a2&2&&A.H(a1)
if(!(j<a5))return A.a(a1,j)
a1[j]=m
if(!(k<a5))return A.a(a1,k)
a1[k]=l
a0.x+=e
r=!0}}if(!r)break;++a7}},
cI(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
for(t=d.f,s=d.a,r=0,q=0;q<t.length;++q)for(p=J.x(t[q]),o=q<s;p.k();){n=p.gl()
r+=o&&n<s?2:1}for(t=r*a,p=d.c,o=p.length,m=null,l=1/0,k=0;k<4;++k){j=d.cc(B.ap[k],24)
for(n=j.length,i=1/0,h=-1/0,q=0;q<s;++q){if(!(q<n))return A.a(j,q)
g=j[q]
if(!(q<o))return A.a(p,q)
f=p[q]/2
i=Math.min(i,g-f)
h=Math.max(h,g+f)}e=(d.aS(j)+t)*Math.max(1,h-i)
if(e<l*0.98){l=e
m=j}}return m==null?d.bz():m},
cc(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b={}
c.z=-1/0
c.Q=1/0
t=c.bz()
if(c.r.length<2)return t
b.a=new Float64Array(A.d1(t))
b.b=c.aS(t)
b.c=0
s=new A.f4(b,c,t)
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
s.$0();++d}B.f.ae(t,0,b.a)
c.as=!0
b.c=0
d=0
for(;;){if(!(d<a0&&b.c<6))break
for(r=(d&1)===0,l=0;q=c.r.length,l<q;++l)c.ap(r?l:q-1-l,t,!0,!0)
s.$0();++d}c.as=!1
return b.a},
bz(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b.length,c=new Float64Array(d)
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
aS(a){var t,s,r,q,p,o,n,m,l,k
for(t=this.f,s=a.length,r=this.a,q=0,p=0;p<t.length;++p)for(o=J.x(t[p]),n=p<r;o.k();){m=o.gl()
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
m=B.y.gH(t)
if(!(m>=0&&m<n))return A.a(b3,m)
m=b3[m]
b3=s-1
if(!(b3>=0))return A.a(o,b3)
a8=Math.max(a7,l-m/2-o[b3])
for(a9=0;a9<h;a9=b0){if(!(a9<s))return A.a(r,a9)
a3=B.d.bP(r[a9],a7,a8)
b0=a9+1
if(b0<h){if(!(b0<s))return A.a(p,b0)
b1=p[b0]}else b1=s
for(g=p[a9],b3=b5.$flags|0;g<b1;++g){if(!(g>=0&&g<s))return A.a(t,g)
n=t[g]
m=o[g]
b3&2&&A.H(b5)
if(!(n>=0&&n<k))return A.a(b5,n)
b5[n]=a3+m}}}}
A.f5.prototype={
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
$S:25}
A.f4.prototype={
$0(){var t=this.c,s=this.b.aS(t),r=this.a,q=r.b
if(s<q*0.9999-0.000001)r.c=0
else ++r.c
if(s<q){r.b=s
r.a=new Float64Array(A.d1(t))}},
$S:50}
A.by.prototype={
ag(){return"LayerRanking."+this.b}}
A.aG.prototype={
cs(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=u.N,a9=u.S,b0=A.dr(b2.bb(),a8,a9),b1=this.d
if(b1===B.I||b0.a===0)return b0
t=b2.a
s=A.f(t.slice(0),A.v(t))
B.a.O(s,new A.f7(b0))
r=A.j(a8,a9)
for(q=t.length,p=b2.e,o=b2.d,n=u.s,m=0;m<q;++m){l=t[m]
if(r.B(l))continue
k=A.aI([l],a8)
j=A.f([l],n)
i=b0.h(0,l)
i.toString
for(h=i,g=0;g<j.length;++g){f=j[g]
i=b0.h(0,f)
i.toString
h=Math.max(h,i)
i=o.h(0,f)
i.toString
i=A.r(J.b2(i,new A.f8(),a8),a8)
e=p.h(0,f)
e.toString
B.a.t(i,J.b2(e,new A.f9(),a8))
e=i.length
d=0
for(;d<i.length;i.length===e||(0,A.u)(i),++d){c=i[d]
if(k.p(0,c))B.a.p(j,c)}}for(i=k.$ti,e=new A.a4(k,k.r,i.i("a4<1>")),e.c=k.e,i=i.c;e.k();){b=e.d
r.j(0,b==null?i.a(b):b,h)}}a=A.j(a8,a9)
for(a8=A.v(s).i("X<1>"),t=new A.X(s,a8),t=new A.M(t,t.gm(0),a8.i("M<q.E>")),q=a8.i("q.E");t.k();){n=t.d
if(n==null)n=q.a(n)
i=p.h(0,n)
i.toString
if(J.d4(i)){i=r.h(0,n)
i.toString}else{i=p.h(0,n)
i.toString
i=J.b2(i,new A.fa(a),a9).W(0,B.D)}a.j(0,n,i)}if(b1===B.J)return a
a0=new A.fd(b2)
b1=a0.$1(a)
t=a0.$1(b0)
if(typeof b1!=="number")return b1.aE()
if(typeof t!=="number")return A.aE(t)
a1=b1<t?a:b0
for(a2=0;a2<8;++a2){b1=J.x((a2&1)===0?new A.X(s,a8):s)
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
a5=i.gv(q)?1:i.a4(q,new A.fb(a1),a9).W(0,B.V)
if(e.gv(n)){q=r.h(0,t)
q.toString
a6=q}else a6=e.a4(n,new A.fc(a1),a9).W(0,B.D)
a7=a4<0?a6:a5
q=a1.h(0,t)
q.toString
if(a4*(a7-q)<0){a1.j(0,t,a7)
a3=!0}}if(!a3)break}return a1},
cf(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="Fixed ranks conflict at ",a2=this.cs(a4),a3=this.e
if(a3.gv(a3))return a2
for(t=a3.gu(),t=t.gn(t);t.k();){s=t.gl()
r=s.a
if(!a2.B(r)||s.b<1)throw A.d(A.z("Invalid fixed rank for "+r,null))}q=a4.bb()
t=a4.a
p=A.f(t.slice(0),A.v(t))
B.a.O(p,new A.f6(q))
t=u.N
s=u.S
o=A.j(t,s)
for(r=p.length,n=a4.d,m=0;m<p.length;p.length===r||(0,A.u)(p),++m){l=p[m]
k=n.h(0,l)
k.toString
k=J.x(k)
j=1
while(k.k()){i=o.h(0,k.gl().b)
i.toString
j=Math.max(j,i+1)}h=a3.h(0,l)
k=h==null
if(!k&&h<j)throw A.d(A.z(a1+l,null))
o.j(0,l,k?j:h)}g=A.j(t,s)
for(r=A.v(p).i("X<1>"),k=new A.X(p,r),k=new A.M(k,k.gm(0),r.i("M<q.E>")),i=a4.e,r=r.i("q.E");k.k();){f=k.d
if(f==null)f=r.a(f)
e=a3.h(0,f)
d=i.h(0,f)
d.toString
d=J.x(d)
while(d.k()){c=g.h(0,d.gl().c)
if(c!=null){b=c-1
e=e==null?b:Math.min(e,b)}}if(e!=null){d=o.h(0,f)
d.toString
if(e<d)throw A.d(A.z(a1+f,null))
g.j(0,f,e)}}a=A.j(t,s)
for(t=p.length,m=0;m<p.length;p.length===t||(0,A.u)(p),++m){l=p[m]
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
Y(d3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=this
for(t=d2.a,s=d2.b,r=d2.c,q=u.N,p=u.S,o=A.as(["crossingSweeps",t,"maxDummyNodes",s,"crossingRefinementBudget",r],q,p),o=new A.V(o,A.l(o).i("V<1,2>")).gn(0);o.k();){n=o.d
m=n.b
if(m<0)throw A.d(A.cc(m,n.a,"Must be nonnegative"))}l=d3.a
k=A.b9(q)
o=u.s
j=A.f([],o)
for(m=l.a,i=m.length,h=l.e,g=u.aK,f=0;f<i;++f){e=m[f]
if(!k.p(0,e))continue
d=A.f([new A.S(e,0)],g)
while(d.length!==0){c=B.a.gH(d)
b=c.a
a=c.b
a0=h.h(0,b)
a0.toString
a1=J.K(a0)
if(a===a1.gm(a0)){B.a.p(j,b)
if(0>=d.length)return A.a(d,-1)
d.pop()
continue}B.a.j(d,d.length-1,new A.S(b,a+1))
if(k.p(0,a1.h(a0,a).c))B.a.p(d,new A.S(a1.h(a0,a).c,0))}}a2=A.j(q,p)
for(h=u.bJ,g=new A.X(j,h),g=new A.M(g,g.gm(0),h.i("M<q.E>")),a0=l.d,h=h.i("q.E"),a3=0;g.k();){a1=g.d
if(a1==null)a1=h.a(a1)
if(a2.B(a1))continue
d=A.f([a1],o)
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
g.j(0,j[a1],a5)}a6=A.af(a3,0,!1,p)
a7=A.af(a3,0,!1,p)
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
a4.toString}a1.j(0,b,a4)}h=A.v(a0)
g=h.i("p(1)")
a4=h.i("F<1>")
a9=h.i("aq<1,e>")
b3=A.bX(new A.aq(new A.F(a0,g.a(new A.ff(a2,a1)),a4),h.i("e(1)").a(new A.fg()),a9),a9.i("i.E"))
b4=A.dc(new A.F(a0,g.a(new A.fh(b3)),a4),B.x,m)
b5=d2.cf(b4)
b6=A.f([],o)
p=A.j(q,p)
for(a5=0;a5<i;++a5)p.j(0,m[a5],a5)
o=A.l(b5).i("C<2>")
o=A.bX(new A.C(b5,o),o.i("i.E"))
b7=A.r(o,A.l(o).c)
B.a.X(b7)
b8=b7.length===0?0:B.a.gH(b7)
o=A.f([],u.Z)
for(f=0;f<i;++f){h=b5.h(0,m[f])
h.toString
o.push(h-1)}b9=A.f([],u.ce)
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
B.a.p(b9,new A.S(c3,c4))}a0=p.h(0,a4)
a0.toString
B.a.p(b9,new A.S(c3,a0))}s=o.length
c5=new Float64Array(s)
for(p=d3.b,h=d3.c,g=h===B.e,a5=0;a5<i;++a5){a0=m[a5]
a0=h===B.c||g?p.h(0,a0).a:p.h(0,a0).b
if(!(a5<s))return A.a(c5,a5)
c5[a5]=a0}s=d3.e
c6=A.lc(c5,b8,new Int32Array(A.d1(o)),b9,i,s)
c6.d6(r,t)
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
d0+=c7[c9]+t}d1=new A.fi(l,c5,d3,c8,o,c7).$1(c6.cI(s+t))
t=A.r(b6,q)
t.push("Layer crossings: "+c6.x)
return A.az(t,b3,null,B.l,d1,p)}}
A.f7.prototype={
$2(a,b){var t,s
A.t(a)
A.t(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.F(s,t)},
$S:7}
A.f8.prototype={
$1(a){return u.p.a(a).b},
$S:2}
A.f9.prototype={
$1(a){return u.p.a(a).c},
$S:2}
A.fa.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:14}
A.fd.prototype={
$1(a){return B.a.U(this.a.b,0,new A.fe(u.g6.a(a)),u.S)},
$S:60}
A.fe.prototype={
$2(a,b){var t,s
A.A(a)
u.p.a(b)
t=this.a
s=t.h(0,b.c)
s.toString
t=t.h(0,b.b)
t.toString
return a+s-t},
$S:19}
A.fb.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).b)
t.toString
return t+1},
$S:14}
A.fc.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:14}
A.f6.prototype={
$2(a,b){var t,s
A.t(a)
A.t(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.F(s,t)},
$S:7}
A.ff.prototype={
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
A.fg.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.fh.prototype={
$1(a){return!this.a.A(0,u.p.a(a).a)},
$S:6}
A.fi.prototype={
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
$S:73}
A.aV.prototype={
Y(b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=this.a
if(!isFinite(b4))throw A.d(A.cc(b4,"startAngle",b3))
t=b5.a
if(t.d.gI().J(0,new A.hq()))throw A.d(A.z("RadialTreeLayout requires a forest.",b3))
s=t.bd()
if(s.length===0)return A.az(B.m,B.j,b3,B.l,B.aq,b5.b)
r=u.N
q=u.S
p=A.j(r,q)
for(o=A.v(s),n=o.i("X<1>"),m=new A.X(s,n),m=new A.M(m,m.gm(0),n.i("M<q.E>")),l=t.e,n=n.i("q.E");m.k();){k=m.d
if(k==null)k=n.a(k)
j=l.h(0,k)
j.toString
p.j(0,k,Math.max(1,A.jk(J.jv(j,0,new A.hr(p),q))))}n=o.i("F<1>")
i=A.r(new A.F(s,o.i("p(1)").a(new A.hs(b5)),n),n.i("i.E"))
h=B.a.U(i,0,new A.ht(p),q)
g=A.j(r,u.a6)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.u)(i),++f){e=i[f]
n=p.h(0,e)
n.toString
d=6.283185307179586*n/h
g.j(0,e,new A.S(b4,d))
b4+=d}c=t.bb()
b=A.j(q,u.dy)
for(t=s.length,f=0;f<s.length;s.length===t||(0,A.u)(s),++f){e=s[f]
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
g.j(0,n,new A.S(a0,d))
a0+=d}q=c.h(0,e)
q.toString
J.cb(b.ak(q,new A.hu()),e)}a0=new A.hp(g)
t=b5.b
q=u.V
a1=t.gI().U(0,0,new A.hv(),q)
o=u.H
a2=A.j(r,o)
n=b.$ti.i("I<1>")
m=A.r(new A.I(b,n),n.i("i.E"))
B.a.X(m)
l=m.length
k=a1+b5.f
j=a1+b5.e
a3=0
f=0
for(;f<m.length;m.length===l||(0,A.u)(m),++f){a4=m[f]
a5=b.h(0,a4)
a5.toString
a6=J.a5(a5)
a6.O(a5,new A.hw(a0))
a7=new A.I(b,n).gn(0)
if(!a7.k())A.b1(A.ao())
if(a4!==a7.gl())a3+=k
if(a6.gm(a5)>1){for(a8=6.283185307179586,a9=0;a9<a6.gm(a5);a9=b0){b0=a9+1
if(b0<a6.gm(a5))b1=a0.$1(a6.h(a5,b0))
else{b2=a0.$1(a6.gC(a5))
if(typeof b2!=="number")return b2.ab()
b1=b2+6.283185307179586}b2=a0.$1(a6.h(a5,a9))
if(typeof b2!=="number")return A.aE(b2)
a8=Math.min(a8,b1-b2)}a3=Math.max(a3,j/(2*Math.sin(a8/2)))}for(a5=a6.gn(a5);a5.k();){a6=a5.gl()
b2=t.h(0,a6)
b2.toString
a2.j(0,a6,new A.b(a3*Math.cos(a0.$1(a6))-b2.a/2,a3*Math.sin(a0.$1(a6))-b2.b/2))}}n=a2.$ti.i("C<2>")
m=n.i("h(i.E)")
l=n.i("i.E")
return A.az(B.m,B.j,b3,B.l,a2.aw(0,new A.hx(A.aU(new A.C(a2,n),m.a(new A.hy()),l,q).W(0,B.o),A.aU(new A.C(a2,n),m.a(new A.hz()),l,q).W(0,B.o)),r,o),t)}}
A.hq.prototype={
$1(a){return J.al(u.j.a(a))>1},
$S:30}
A.hr.prototype={
$2(a,b){var t
A.A(a)
t=this.a.h(0,u.p.a(b).c)
t.toString
return a+t},
$S:19}
A.hs.prototype={
$1(a){var t=this.a.a.d.h(0,A.t(a))
t.toString
return J.d4(t)},
$S:0}
A.ht.prototype={
$2(a,b){var t
A.A(a)
t=this.a.h(0,A.t(b))
t.toString
return a+t},
$S:106}
A.hu.prototype={
$0(){return A.f([],u.s)},
$S:23}
A.hp.prototype={
$1(a){var t=this.a
return t.h(0,a).a+t.h(0,a).b/2},
$S:13}
A.hv.prototype={
$2(a,b){var t,s
A.Z(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:12}
A.hw.prototype={
$2(a,b){var t
A.t(a)
A.t(b)
t=this.a
return J.iT(t.$1(a),t.$1(b))},
$S:7}
A.hy.prototype={
$1(a){return u.H.a(a).a},
$S:4}
A.hz.prototype={
$1(a){return u.H.a(a).b},
$S:4}
A.hx.prototype={
$2(a,b){return new A.E(A.t(a),u.H.a(b).P(0,new A.b(this.a,this.b)),u.au)},
$S:22}
A.aW.prototype={
gaq(){return!0},
Y(a){var t,s,r,q,p,o,n,m=this.a.ad(a),l=a.c,k=new A.hB(this,l===B.c||l===B.e,m)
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
l.j(0,q.a,k.$1(q.b))}return A.az(m.f,m.e,null,l,t,r)}}
A.hB.prototype={
$1(a){var t=this,s=t.b,r=t.a,q=s?r.c:r.b,p=s?r.b:r.c
if(q){s=t.c.c
s=s.a+s.c-a.c}else s=a.a
if(p){r=t.c.c
r=r.b+r.d-a.d}else r=a.b
return new A.m(s,r,s+(a.c-a.a),r+(a.d-a.b))},
$S:3}
A.aX.prototype={
gaq(){return!0},
Y(b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=null,a7={},a8=a5.b,a9=!0
if(a8.gm(0)!==0){t=b0.a.a
if(a8.R(0,B.a.ga3(t)))if(B.a.R(t,a5.c.gbQ())){a9=a5.d
a9=a9!=null&&!a8.a.A(0,a9)}}if(a9)throw A.d(A.z("Invalid regional layout selection or positions",a6))
a9=a5.c
if(a9.gI().J(0,new A.hG()))throw A.d(A.z("Invalid fixed positions",a6))
for(t=b0.a,s=t.c,r=s.length,q=a8.ga3(a8),p=0;p<r;++p){o=s[p].a
n=t.aD(o)
if(n.J(0,q)&&!a8.cQ(n))throw A.d(A.z("Region splits container "+o,a6))}s=b0.b
r=b0.e
m=a5.a.ad(A.co(t.d_(a8),b0.d,b0.c,b0.f,s,r))
l=new A.hD(a5,b0)
k=l.$1(a9)
q=m.b
j=l.$1(q)
o=a5.d
i=o==null
if(i)h=new A.b(k.a,k.b).P(0,new A.b(j.a,j.b))
else{g=a9.h(0,o)
g.toString
o=q.h(0,o)
o.toString
h=g.P(0,o)}a7.a=h
o=A.f([],u.T)
for(t=t.a,g=t.length,a8=a8.a,p=0;p<g;++p){f=t[p]
if(!a8.A(0,f)){e=a9.h(0,f)
e.toString
d=s.h(0,f)
c=e.a
e=e.b
o.push(new A.m(c-r,e-r,c+d.a+r,e+d.b+r))}}b=new A.hN(a5,m,b0,o)
if(!b.$1(a7.a)){if(!i)throw A.d(A.c1("Anchored region conflicts with fixed nodes"))
a8=u.V
a=A.aI([a7.a.a],a8)
a0=A.aI([a7.a.b],a8)
for(t=o.length,i=j.c,g=j.a,e=u.n,d=j.d,c=j.b,p=0;p<o.length;o.length===t||(0,A.u)(o),++p){a1=o[p]
a.t(0,A.f([a1.a-i,a1.c-g],e))
a0.t(0,A.f([a1.b-d,a1.d-c],e))}a2=A.r(a,a.$ti.c)
B.a.O(a2,new A.hH(a7))
a3=A.r(a0,a0.$ti.c)
B.a.O(a3,new A.hI(a7))
a8=A.f([new A.b(B.a.U(o,k.c,new A.hJ(),a8)-g+r,k.b-c)],u.g)
for(t=A.i1(a2,0,A.jj(32,"count",u.S),A.v(a2).c),r=t.$ti,t=new A.M(t,t.gm(0),r.i("M<q.E>")),o=A.v(a3),i=o.c,o=o.i("Y<1>"),g=o.i("M<q.E>"),e=o.i("q.E"),r=r.i("q.E");t.k();){d=t.d
if(d==null)d=r.a(d)
c=new A.Y(a3,0,32,o)
c.a6(a3,0,32,i)
c=new A.M(c,c.gm(0),g)
while(c.k()){a4=c.d
a8.push(new A.b(d,a4==null?e.a(a4):a4))}}B.a.O(a8,new A.hK(a7))
a7.a=B.a.cY(a8,b,new A.hL())}a8=u.N
a9=A.dr(a9,a8,u.H)
for(t=q.gu(),t=t.gn(t);t.k();){r=t.gl()
q=r.a
r=r.b
o=a7.a
a9.j(0,q,new A.b(r.a+o.a,r.b+o.b))}t=A.bX(m.e,a8)
r=a5.f
q=r.$ti
t.t(0,new A.F(r,q.i("p(1)").a(new A.hM(a5,b0)),q.i("F<1>")))
a8=A.dr(a5.e,a8,u.z)
for(r=m.d.gu(),r=r.gn(r);r.k();){q=r.gl()
a8.j(0,q.a,q.b.aP(a7.a))}return A.az(m.f,t,a6,a8,a9,s)}}
A.hG.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.hD.prototype={
$1(a){var t=this.a.b,s=t.$ti
return new A.b4(t,s.i("m(1)").a(new A.hE(u.fK.a(a),this.b)),s.i("b4<1,m>")).W(0,new A.hF())},
$S:41}
A.hE.prototype={
$1(a){var t,s,r
A.t(a)
t=this.a.h(0,a)
t.toString
s=this.b.b.h(0,a)
r=t.a
t=t.b
return new A.m(r,t,r+s.a,t+s.b)},
$S:42}
A.hF.prototype={
$2(a,b){var t=u.z
return t.a(a).ar(t.a(b))},
$S:29}
A.hN.prototype={
$1(a){var t=this
return t.a.b.R(0,new A.hO(t.b,t.c,u.H.a(a),t.d))},
$S:1}
A.hO.prototype={
$1(a){var t,s,r,q=this
A.t(a)
t=q.a.b.h(0,a)
t.toString
s=q.b.b.h(0,a)
r=t.a
t=t.b
return!B.a.J(q.d,new A.m(r,t,r+s.a,t+s.b).aP(q.c).gaA())},
$S:0}
A.hH.prototype={
$2(a,b){var t
A.Z(a)
A.Z(b)
t=this.a.a.a
return B.d.F(Math.abs(a-t),Math.abs(b-t))},
$S:10}
A.hI.prototype={
$2(a,b){var t
A.Z(a)
A.Z(b)
t=this.a.a.b
return B.d.F(Math.abs(a-t),Math.abs(b-t))},
$S:10}
A.hJ.prototype={
$2(a,b){return Math.max(A.Z(a),u.z.a(b).c)},
$S:44}
A.hK.prototype={
$2(a,b){var t=u.H
t.a(a)
t.a(b)
t=this.a.a
return B.d.F(a.P(0,t).gbS(),b.P(0,t).gbS())},
$S:45}
A.hL.prototype={
$0(){return A.b1(A.c1("No free regional placement"))},
$S:46}
A.hM.prototype={
$1(a){return B.a.J(this.b.a.b,new A.hC(this.a,A.t(a)))},
$S:0}
A.hC.prototype={
$1(a){var t
u.p.a(a)
if(a.a===this.b){t=this.a.b.a
t=!t.A(0,a.b)||!t.A(0,a.c)}else t=!1
return t},
$S:6}
A.bD.prototype={
dg(){var t=this
if(B.a.J(A.f([t.a,t.b,t.c,t.d],u.n),new A.hZ()))throw A.d(A.z("Reservations must be finite and nonnegative",null))}}
A.hZ.prototype={
$1(a){A.Z(a)
return!isFinite(a)||a<0},
$S:15}
A.c0.prototype={
ag(){return"RoutingSpaceConflict."+this.b}}
A.aY.prototype={
gaq(){return!0},
Y(b8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6=b4.b,b7=!0
if(isFinite(b6))if(!(b6<0)){b6=b4.c
b6=!isFinite(b6)||b6<0}else b6=b7
else b6=b7
if(b6)throw A.d(A.z("Invalid routing space settings",b5))
b6=b8.a
b7=b6.a
t=A.j2(b7,A.v(b7).c)
s=b6.b
r=A.v(s)
q=new A.O(s,r.i("e(1)").a(new A.hQ()),r.i("O<1,e>")).c0(0)
s=b4.d
if(!s.gE().R(0,t.ga3(t))||!b4.e.gE().R(0,q.ga3(q)))throw A.d(A.z("Unknown routing reservation owner",b5))
for(r=s.gI(),r=r.gn(r);r.k();)r.gl().dg()
for(r=b4.e.gI(),r=r.gn(r);r.k();)for(p=J.x(r.gl());p.k();){o=p.gl()
n=o.a
if(isFinite(n)){o=o.b
o=!isFinite(o)||n<0||o<0}else o=!0
if(o)throw A.d(A.z("Invalid reserved label size",b5))}r=b8.c
p=r!==B.c
m=!p||r===B.e
o=u.N
l=A.j(o,u.W)
k=A.j(o,u.Y)
for(n=b7.length,j=b8.b,i=b6.d,h=b6.e,g=b4.c,f=r===B.e,e=0;e<n;++e){d=b7[e]
c=s.h(0,d)
if(c==null)c=B.av
b=new A.hV(b4,m)
a=i.h(0,d)
a.toString
a0=h.h(0,d)
a0.toString
a1=J.a5(a)
a2=b.$1(a1.a4(a,new A.hR(),o))
a3=J.a5(a0)
a4=b.$1(a3.a4(a0,new A.hS(),o))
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
l.j(0,d,new A.bD(b,a0,a,a1))
a6=j.h(0,d)
k.j(0,d,new A.ah(a6.a+b+a,a6.b+a0+a1))}a7=b4.a.ad(A.co(b6,b8.d,r,b8.f,k,b8.e))
b6=A.j(o,u.H)
for(b7=a7.b,s=b7.gu(),s=s.gn(s);s.k();){r=s.gl()
p=r.a
r=r.b
b6.j(0,p,new A.b(r.a+l.h(0,p).a,r.b+l.h(0,p).b))}s=u.s
a8=A.f([],s)
r=b7.gE()
a9=A.r(r,A.l(r).i("i.E"))
B.a.O(a9,new A.hT(a7))
b0=A.f([],s)
for(s=a9.length,r=u.bB,e=0;e<a9.length;a9.length===s||(0,A.u)(a9),++e){d=a9[e]
p=b7.h(0,d)
p.toString
n=k.h(0,d)
i=p.a
p=p.b
b1=new A.m(i,p,i+n.a,p+n.b)
n=r.a(new A.hU(a7,k,b1))
b0.$flags&1&&A.H(b0,16)
B.a.ct(b0,n,!0)
for(p=b0.length,b2=0;b2<b0.length;b0.length===p||(0,A.u)(b0),++b2){b3=b0[b2]
n=b7.h(0,b3)
n.toString
i=k.h(0,b3)
h=n.a
n=n.b
if(b1.aj(new A.m(h,n,h+i.a,n+i.b)))B.a.p(a8,b3+"/"+d)}B.a.p(b0,d)}if(a8.length!==0&&b4.f===B.U)throw A.d(A.c1("Placement violates reserved routing space: "+B.a.dc(a8,8).av(0,", ")))
b7=A.r(a7.f,o)
s=a8.length
if(s!==0)b7.push(""+s+" routing envelopes overlap")
return A.az(b7,a7.e,b5,a7.d,b6,j)}}
A.hQ.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hV.prototype={
$1(a){var t,s,r,q,p,o,n,m,l
u.cs.a(a)
for(t=a.$ti,s=new A.M(a,a.gm(0),t.i("M<q.E>")),r=this.a,q=this.b,p=u.V,o=r.e,t=t.i("q.E"),n=0;s.k();){m=s.d
l=o.h(0,m==null?t.a(m):m)
if(l==null)l=B.al
n=Math.max(n,J.jv(l,0,new A.hW(r,q),p))}return r.b+n/2},
$S:48}
A.hW.prototype={
$2(a,b){A.Z(a)
u.Y.a(b)
return a+(this.b?b.b:b.a)+this.a.c},
$S:12}
A.hR.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hS.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hT.prototype={
$2(a,b){var t
A.t(a)
A.t(b)
t=this.a.b
return B.d.F(t.h(0,a).a,t.h(0,b).a)},
$S:7}
A.hU.prototype={
$1(a){var t
A.t(a)
t=this.a.b.h(0,a)
t.toString
return t.a+this.b.h(0,a).a<=this.c.a},
$S:0}
A.aZ.prototype={
Y(c6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this.a
if(c5<1)throw A.d(A.cc(c5,"leafColumns","Must be positive"))
t=c6.a
s=t.d
if(s.gI().J(0,new A.i2()))throw A.d(A.z("TreeLayout requires at most one parent per node.",null))
r=t.bd()
q=u.N
p=u.S
o=A.j(q,p)
n=u.V
m=A.j(q,n)
l=A.j(q,u.a0)
for(k=A.v(r),j=k.i("X<1>"),i=new A.X(r,j),i=new A.M(i,i.gm(0),j.i("M<q.E>")),h=c6.b,g=c6.c,f=c6.e,e=t.e,j=j.i("q.E"),d=g===B.e;i.k();){c=i.d
if(c==null)c=j.a(c)
b=e.h(0,c)
b.toString
b=J.b2(b,new A.i3(),q)
a=A.r(b,b.$ti.i("q.E"))
a0=A.j(q,n)
if(a.length!==0&&B.a.R(a,new A.i4(t))){b=a.length
a1=Math.min(c5,b)
a2=B.d.cM(b/a1)
a3=A.af(a1,0,!1,n)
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
o.j(0,a[a4],a8)}a9+=a3[b0]+f}a7=a9-f}}else{for(b=a.length,a7=0,b1=0;a5=a.length,b1<a5;a.length===b||(0,A.u)(a),++b1){b2=a[b1]
a0.j(0,b2,a7)
o.j(0,b2,1)
a5=m.h(0,b2)
a5.toString
a7+=a5+f}if(a5!==0)a7-=f}b=g===B.c||d?h.h(0,c).a:h.h(0,c).b
b3=Math.max(b,a7)
l.j(0,c,a0.aw(0,new A.i5((b3-a7)/2),q,n))
m.j(0,c,b3)}b4=A.j(q,n)
for(c5=k.i("p(1)").a(new A.i6(t)),j=B.a.gn(r),k=new A.ac(j,c5,k.i("ac<1>")),b5=0;k.k();){c5=j.gl()
b4.j(0,c5,b5)
c5=m.h(0,c5)
c5.toString
b5+=c5+f}b6=A.j(q,p)
b7=A.j(p,n)
for(c5=r.length,k=u.p,b1=0;b1<r.length;r.length===c5||(0,A.u)(r),++b1){b8=r[b1]
j=s.h(0,b8)
j.toString
j=A.jG(j,k)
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
c5=b7.$ti.i("I<1>")
c5=A.r(new A.I(b7,c5),c5.i("i.E"))
B.a.X(c5)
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
c3.j(0,b8,!n||d?new A.b(p,k):new A.b(k,p))
for(p=l.h(0,b8),p=new A.av(p,p.r,p.e,A.l(p).i("av<1,2>"));p.k();){c4=p.d
b4.j(0,c4.a,q+c4.b)}}return A.az(B.m,B.j,null,B.l,c3,h)}}
A.i2.prototype={
$1(a){return J.al(u.j.a(a))>1},
$S:30}
A.i3.prototype={
$1(a){return u.p.a(a).c},
$S:2}
A.i4.prototype={
$1(a){var t=this.a.e.h(0,A.t(a))
t.toString
return J.d4(t)},
$S:0}
A.i5.prototype={
$2(a,b){return new A.E(A.t(a),A.Z(b)+this.a,u.fm)},
$S:40}
A.i6.prototype={
$1(a){var t=this.a.d.h(0,A.t(a))
t.toString
return J.d4(t)},
$S:0}
A.iN.prototype={
$1(a){var t,s
A.t(a)
t=this.a
s=this.b
if(t.h(0,a).length>s){t=t.h(0,a)
if(!(s<t.length))return A.a(t,s)
s=t[s].N(0,this.c)
t=s}else t=!1
return t},
$S:0}
A.iO.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gV().b<t.b:a.gV().a<t.a},
$S:9}
A.iP.prototype={
$1(a){var t,s,r=this
A.t(a)
t=A.f([r.a,r.b],u.g)
s=A.r(r.c,u.z)
B.a.t(s,r.d.h(0,a).c)
return A.ak(t,s)},
$S:0}
A.iQ.prototype={
$1(a){var t,s,r=this
A.t(a)
if(r.a.h(0,a).b){t=r.b.h(0,a)
t.toString
s=A.r(r.c,u.z)
B.a.t(s,r.d.h(0,a).c)
t=A.ak(t,s)}else t=!1
return t},
$S:0}
A.iV.prototype={}
A.dX.prototype={}
A.dY.prototype={
bZ(d2,d3,d4,d5,d6,d7,d8,d9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0=this,d1=null
u.fv.a(d9)
u.fK.a(d8)
u.q.a(d2)
u.w.a(d3)
t=d0.a
s=!0
if(isFinite(t))if(!(t<0)){s=d0.b
if(s!=null)s=!isFinite(s)||s<0||s>1
else s=!1
s=s||d9.gv(d9)}if(s)throw A.d(A.z("Invalid branch routing request",d1))
r=d4===B.c||d4===B.e
if(d9.gI().R(0,new A.e_(r,d6))){q=new A.e4(r)
p=new A.e9(q)
t=q.$1(d5)
s=p.$1(d6)
o=u.N
n=A.j(o,u.z)
for(m=d9.gu(),m=m.gn(m);m.k();){l=m.gl()
n.j(0,l.a,p.$1(l.b))}m=u.H
l=A.j(o,m)
for(k=d8.gu(),k=k.gn(k);k.k();){j=k.gl()
l.j(0,j.a,q.$1(j.b))}k=A.v(d2)
j=k.i("O<1,m>")
k=A.r(new A.O(d2,k.i("m(1)").a(p),j),j.i("q.E"))
j=A.v(d3)
i=j.i("O<1,k<b>>")
j=A.r(new A.O(d3,j.i("k<b>(1)").a(new A.e0(q)),i),i.i("q.E"))
h=d0.bZ(k,j,d4,t,s,d7,l,n)
t=h.a
s=A.v(t)
n=s.i("O<1,b>")
t=A.r(new A.O(t,s.i("b(1)").a(q),n),n.i("q.E"))
s=h.b
n=A.v(s)
l=n.i("O<1,b>")
s=A.r(new A.O(s,n.i("b(1)").a(q),l),l.i("q.E"))
n=u.i
l=A.j(o,n)
for(k=h.c.gu(),k=k.gn(k);k.k();){j=k.gl()
i=j.a
j=J.b2(j.b,q,m)
j=A.r(j,j.$ti.i("q.E"))
l.j(0,i,j)}o=A.j(o,n)
for(n=h.d.gu(),n=n.gn(n);n.k();){k=n.gl()
j=k.a
k=J.b2(k.b,q,m)
k=A.r(k,k.$ti.i("q.E"))
o.j(0,j,k)}return A.iW(h.e,l,s,o,t)}g=new A.e2(r)
f=new A.e5(r)
e=new A.e8(r)
d=new A.e6(r)
c=new A.e3(r)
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
b=Math.max(A.jk(m),A.jk(l))
l=n.$ti.i("C<2>")
m=u.V
k=l.i("h(i.E)")
j=l.i("i.E")
a=A.aU(new A.C(n,l),k.a(f),j,m).W(0,B.o)
a0=Math.min(t,Math.max(0,a-b)/2)
a1=b+a0
a2=a-a0
i=a2>=a1
if(i&&d0.b!=null){a3=d0.b
a3.toString
a4=a1+(a2-a1)*a3}else a4=a1
a3=u.n
a5=A.f([g.$1(d5)],a3)
k.a(g)
B.a.t(a5,A.aU(new A.C(n,l),g,j,m))
a6=B.a.W(a5,B.o)
a5=A.f([g.$1(d5)],a3)
B.a.t(a5,A.aU(new A.C(n,l),g,j,m))
a7=B.a.W(a5,B.C)
a8=new A.dZ(d2)
a9=new A.e7(a8,d5,e,g,a6,a7)
b0=A.aI([a4],m)
if(i&&!a9.$1(a4)){b0.t(0,A.f([a1,a2],a3))
for(m=d2.length,b1=0;b1<d2.length;d2.length===m||(0,A.u)(d2),++b1){p=d2[b1]
l=d.$1(p)
if(typeof l!=="number")return l.P()
k=c.$1(p)
if(typeof k!=="number")return k.ab()
k=[l-t,k+t]
b2=0
for(;b2<2;++b2){b3=k[b2]
if(b3>=a1&&b3<=a2)b0.p(0,b3)}}}b4=A.r(b0,b0.$ti.c)
B.a.O(b4,new A.e1(a4))
t=b4.length
b1=0
for(;;){if(!(b1<b4.length)){b5=a4
b6=!1
break}b7=b4[b1]
if(a9.$1(b7)){b5=b7
b6=!0
break}b4.length===t||(0,A.u)(b4);++b1}b8=d1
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
if(!a8.$1(A.f([e.$2(a6,b7),e.$2(a7,b7)],i)))break A
a3=b9.a
a5=b9.b
c0=d7.a7(new A.an(new A.m(m,l,k,j),new A.m(a3,a5,a3+0,a5+0),d4,!1,!1,0,0,1,0,1,d5,b9,d2,d3,B.h)).a
if(a8.$1(c0)){b8=c0
b5=b7
b6=!0
break}}b4.length===t||(0,A.u)(b4);++b1}}c1=e.$2(g.$1(d5),b5)
c2=b8==null?A.f([d5,c1],u.g):b8
c3=A.f([e.$2(a6,b5),e.$2(a7,b5)],u.g)
t=u.i
c4=A.j(s,t)
c5=A.j(s,t)
c6=A.j(s,u.k)
for(t=d9.gu(),t=t.gn(t);t.k();){s=t.gl()
m=s.a
l=n.h(0,m)
l.toString
c7=e.$2(g.$1(l),b5)
l=c7.a
k=c7.b
c6.j(0,m,new A.an(new A.m(l,k,l+0,k+0),s.b,d4,!1,!1,0,0,1,0,1,c7,n.h(0,m),d2,d3,B.h))}c8=d7.aB(c6)
for(t=d9.gu(),t=t.gn(t),s=c1.a,m=c1.b,c9=b6;t.k();){l=t.gl().a
k=n.h(0,l)
k.toString
c7=e.$2(g.$1(k),b5)
k=c8.h(0,l).a
c4.j(0,l,k)
j=A.r(c2,o)
if(!(s===c7.a&&m===c7.b))j.push(c7)
i=A.v(k)
a3=new A.Y(k,1,d1,i.i("Y<1>"))
a3.a6(k,1,d1,i.c)
B.a.t(j,a3)
c5.j(0,l,j)
c9=c9&&a8.$1(k)}return A.iW(c9,c4,c3,c5,c2)}}
A.e_.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gV().b<t.gV().b:a.gV().a<t.gV().a},
$S:9}
A.e4.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
s=a.b
return this.a?new A.b(t,-s):new A.b(-t,s)},
$S:16}
A.e9.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return A.cA(t.$1(new A.b(a.a,a.b)),t.$1(new A.b(a.c,a.d)))},
$S:3}
A.e0.prototype={
$1(a){var t=J.b2(u.i.a(a),this.a,u.H)
t=A.r(t,t.$ti.i("q.E"))
return t},
$S:51}
A.e2.prototype={
$1(a){u.H.a(a)
return this.a?a.a:a.b},
$S:4}
A.e5.prototype={
$1(a){u.H.a(a)
return this.a?a.b:a.a},
$S:4}
A.e8.prototype={
$2(a,b){return this.a?new A.b(a,b):new A.b(b,a)},
$S:52}
A.e6.prototype={
$1(a){return this.a?a.b:a.a},
$S:17}
A.e3.prototype={
$1(a){return this.a?a.d:a.c},
$S:17}
A.dZ.prototype={
$1(a){return A.ak(u.i.a(a),this.a)},
$S:34}
A.e7.prototype={
$1(a){var t=this,s=t.a,r=t.b,q=t.c,p=u.g
return s.$1(A.f([r,q.$2(t.d.$1(r),a)],p))&&s.$1(A.f([q.$2(t.e,a),q.$2(t.f,a)],p))},
$S:15}
A.e1.prototype={
$2(a,b){var t,s
A.Z(a)
A.Z(b)
t=this.a
s=B.d.F(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.d.F(a,b)},
$S:10}
A.ba.prototype={
ag(){return"PortSide."+this.b}}
A.an.prototype={
aC(a){var t=this
return new A.an(t.a,t.b,t.c,t.d,t.e,t.f,t.r,t.w,t.x,t.y,t.z,t.Q,t.as,u.w.a(a),t.ax)}}
A.a3.prototype={}
A.bt.prototype={
gaM(){return 12},
aB(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.x.a(a)
t=A.j(u.N,u.M)
s=A.l(a)
r=A.jh(new A.C(a,s.i("C<2>")))
q=r==null
p=q?A.bw(B.p):A.j0(r)
s=s.i("I<1>")
s=A.r(new A.I(a,s),s.i("i.E"))
B.a.X(s)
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
j=j.aC(i)}else j=j.aC(p)
h=this.a7(j)
t.j(0,k,h)
p.p(0,h.a)}return t}}
A.dG.prototype={
aa(a){var t,s
if(a.d)return B.P.aa(a)
t=a.z
if(t==null)t=A.d2(a,a.a,!0,this.a)
s=a.Q
return new A.S(t,s==null?A.d2(a,a.b,!1,this.a):s)},
a7(a){var t,s
if(a.d)return B.P.a7(a)
t=this.aa(a)
s=A.f([t.a],u.g)
B.a.t(s,a.ax)
s.push(t.b)
return new A.a3(A.ap(s,u.H),!1)}}
A.bY.prototype={
gaM(){return this.a},
bL(){var t,s=this,r=!0
if(s.at>=0)if(s.ax>=0)if(s.ay>=0)if(s.ch>=0){t=s.a
if(isFinite(t))if(!(t<0))if(s.b>=1){t=s.c
if(isFinite(t))if(!(t<0)){t=s.r
if(isFinite(t))if(!(t<0)){t=s.d
if(isFinite(t))if(!(t<0)){t=s.e
if(isFinite(t))if(!(t<0)){t=s.f
if(isFinite(t))if(!(t<=0)){t=s.w
if(isFinite(t))if(!(t<0)){r=s.x
r=!isFinite(r)||r<=0}}}}}}}}if(r)throw A.d(A.z("Invalid routing settings",null))},
aB(b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=u.x
b8.a(b9)
b7.bL()
if(b7.Q||!b7.as)return b7.cm(b9,b7.bj(b9))
t=A.j(u.d6,u.S)
for(s=A.l(b9),r=new A.a9(b9,b9.r,b9.e,s.i("a9<2>"));r.k();){q=r.d
p=new A.S(q.a,q.b)
q=t.h(0,p)
t.j(0,p,(q==null?0:q)+1)}r=u.N
q=u.M
o=A.j(r,q)
for(n=[!0,!1],m=b7.a,l=u.T,k=u.z,j=u.E,i=u.H,h=s.i("I<1>"),g=h.i("i.E"),f=u.b7,e=0;e<2;++e){d=n[e]
c=A.j(f,b8)
b=A.r(new A.I(b9,h),g)
B.a.X(b)
a=b.length
a0=0
for(;a0<b.length;b.length===a||(0,A.u)(b),++a0){a1=b[a0]
a2=b9.h(0,a1)
a2.toString
a3=!0
if(!o.B(a1)){a4=a2.a
a5=a2.b
a6=t.h(0,new A.S(a4,a5))
a6.toString
if(a6<=1)if(a2.ax.length===0)if(!a2.d)if(!a2.e){a3=a2.c
a3=(a3===B.c||a3===B.e?(a5.b+a5.d)/2<(a4.b+a4.d)/2:(a5.a+a5.c)/2<(a4.a+a4.c)/2)||a2.z!=null||a2.Q!=null}}if(a3)continue
a3=d?a2.b:a2.a
c.ak(new A.S(a3,a2.c),new A.hf()).j(0,a1,a2)}for(b=new A.a9(c,c.r,c.e,c.$ti.i("a9<2>"));b.k();){a=b.d
if(a.gm(a)<2)continue
a2=a.gI()
a2=a2.gC(a2).c
a7=a2===B.c||a2===B.e
a8=new A.hh(a7)
a2=A.j(r,j)
for(a3=a.gu(),a3=a3.gn(a3);a3.k();){a4=a3.gl()
a5=a4.a
a4=a4.b
a6=a4.a
a6=a8.$1(a7?new A.b((a6.a+a6.c)/2,a6.d):new A.b(a6.c,(a6.b+a6.d)/2))
a4=a4.b
a2.j(0,a5,new A.S(a6,a8.$1(a7?new A.b((a4.a+a4.c)/2,a4.b):new A.b(a4.a,(a4.b+a4.d)/2))))}a3=A.b9(k)
for(a=a.gI(),a=a.gn(a);a.k();){a4=a.gl()
for(a5=A.f([a4.a,a4.b],l),B.a.t(a5,a4.as),a4=a5.length,a0=0;a0<a5.length;a5.length===a4||(0,A.u)(a5),++a0)a3.p(0,a5[a0])}a=a3.$ti
a4=a.i("b4<1,m>")
a=A.r(new A.b4(a3,a.i("m(1)").a(new A.hi(a7)),a4),a4.i("i.E"))
a9=A.mS(m,a2,a)
if(a9!=null)for(a=new A.av(a9,a9.r,a9.e,A.l(a9).i("av<1,2>"));a.k();){b0=a.d
a2=b0.a
a3=J.b2(b0.b,a8,i)
a3=A.r(a3,a3.$ti.i("q.E"))
b1=A.ag(b7.aJ(a3),!1,i)
b1.$flags=3
o.j(0,a2,new A.a3(b1,!0))}}}b2=A.jh(new A.C(b9,s.i("C<2>")))
b8=o.$ti
n=b8.i("C<2>")
m=u.i
n=A.aU(new A.C(o,n),n.i("k<b>(i.E)").a(new A.hg()),n.i("i.E"),m)
b3=A.r(n,A.l(n).i("i.E"))
if(b2==null)b4=null
else{b4=A.j0(b2)
B.a.K(u.B.a(b3),b4.gb4(b4))}n=A.j(r,u.k)
for(s=new A.V(b9,s.i("V<1,2>")).gn(0),l=b4==null,k=u.w;s.k();){b0=s.d
j=b0.a
if(!o.B(j)){i=b0.b
if(l){k.a(b3)
f=A.r(i.at,m)
B.a.t(f,b3)
i=i.aC(f)}else i=i.aC(b4)
n.j(0,j,i)}}b8=b8.i("I<1>")
b5=A.bX(new A.I(o,b8),b8.i("i.E"))
o.t(0,b7.bj(n))
b6=b7.bu(b9,o,b5)
q=A.j(r,q)
b8=A.r(new A.I(b9,h),g)
B.a.X(b8)
s=b8.length
e=0
for(;e<b8.length;b8.length===s||(0,A.u)(b8),++e){a1=b8[e]
r=b6.h(0,a1)
r.toString
q.j(0,a1,r)}return q},
bu(c3,c4,c5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=this
u.x.a(c3)
u.aB.a(c4)
u.C.a(c5)
if(c3.a>c2.ay||c2.at===0||c2.ax===0)return c4
t=A.l(c3)
s=A.jh(new A.C(c3,t.i("C<2>")))
if(s==null){r=u.i
q=A.b9(r)
for(p=new A.a9(c3,c3.r,c3.e,t.i("a9<2>"));p.k();)for(o=J.x(p.d.at);o.k();)q.p(0,r.a(o.gl()))
s=A.bw(q)}n=s.d+s.x
m=new A.fX()
r=m.$1(new A.C(c4,A.l(c4).i("C<2>")))
if(typeof r!=="number")return A.aE(r)
q=c2.ch
if(n+r>q)return c4
r=u.N
l=A.dr(c4,r,u.M)
p=A.l(l)
o=p.i("I<1>")
k=A.r(new A.I(l,o),o.i("i.E"))
o=A.j(r,u.S)
for(j=s.b,i=s.e,h=0;h<k.length;++h)o.j(0,k[h],j+i.length+h)
g=A.f([],u.D)
for(h=0;h<j+i.length;++h)g.push(s.bf(h))
for(j=new A.a9(l,l.r,l.e,p.i("a9<2>"));j.k();){i=j.d.a
f=new A.bk(A.dS(i))
f.an(i)
g.push(f)}e=new A.hP(c2.f,c2.c,c2.d,c2.e,c2.r,g)
j=m.$1(new A.C(l,p.i("C<2>")))
if(typeof j!=="number")return A.aE(j)
d=n+j
t=t.i("I<1>")
c=A.r(new A.I(c3,t),t.i("i.E"))
B.a.X(c)
for(t=c2.at,j=u.B,p=p.i("av<1,2>"),i=u.t,f=c2.ax,b=u.i,a=u.V,a0=0,a1=0;a1<t;++a1){a2=A.j(r,a)
for(a3=c.length,a4=0;a4<c.length;c.length===a3||(0,A.u)(c),++a4){a5=c[a4]
if(c5.A(0,a5))continue
a6=l.h(0,a5)
if(a6.b){a7=o.h(0,a5)
a7.toString
a7=e.az(a7,a6.a)
a8=c3.h(0,a5)
a8.toString
a9=a7-c2.aT(a8)}else a9=1/0
if(a9>1e-7)a2.j(0,a5,a9)}a3=a2.$ti.i("I<1>")
b0=A.r(new A.I(a2,a3),a3.i("i.E"))
B.a.O(b0,new A.fW(a2))
for(a3=b0.length,b1=!1,a4=0;a4<b0.length;b0.length===a3||(0,A.u)(b0),++a4,a0=b2){a5=b0[a4]
b2=a0+1
if(a0>=f){a0=b2
break}a7=l.h(0,a5)
a7.toString
a8=o.h(0,a5)
a8.toString
b3=a7.a
b4=e.az(a8,b3)
a7=a7.b
if(a7){b5=c3.h(0,a5)
b5.toString
b5=b4<=c2.aT(b5)+1e-7}else b5=!1
if(b5)continue
b5=c3.h(0,a5)
b5.toString
b6=c3.h(0,a5).at
b6=A.j0(b6 instanceof A.ay?b6:A.bw(b6))
b7=A.f([],i)
for(b8=new A.av(l,l.r,l.e,p);b8.k();){b9=b8.d
if(b9.a!==a5)b7.push(b9.b.a)}B.a.K(j.a(b7),b6.gb4(b6))
c0=c2.a7(b5.aC(b6))
if(!c0.b)continue
b5=c0.a
c1=d+Math.max(0,b5.length-1)-Math.max(0,b3.length-1)
if(c1>q)continue
if(!a7||e.az(a8,b5)<b4-1e-7){l.j(0,a5,c0)
b.a(b5)
a7=new A.bk(A.dS(b5))
a7.an(b5)
B.a.j(g,a8,a7)
d=c1
b1=!0}}if(!b1)break}c2.cq(c3,l,e,o,c5)
return l},
cm(a,b){return this.bu(a,b,B.j)},
cq(a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this
u.x.a(a3)
u.aB.a(a4)
u.g6.a(a6)
u.C.a(a7)
t=A.l(a3).i("I<1>")
s=A.r(new A.I(a3,t),t.i("i.E"))
B.a.X(s)
for(t=u.H,r=u.i,q=a5.f,p=0;p<3;++p){for(o=s.length,n=!1,m=0;m<s.length;s.length===o||(0,A.u)(s),++m){l=s[m]
k=a3.h(0,l)
k.toString
j=a4.h(0,l)
j.toString
i=a6.h(0,l)
i.toString
if(a7.A(0,l)||!j.b||k.ax.length!==0||j.a.length<4)continue
h=j.a
g=a5.az(i,h)
if(g<=a2.aT(k)+1e-7)continue
for(f=!1,e=1;e<h.length-2;++e){for(j=a2.bH(h,e),d=j.$ti,j=new A.aK(j.a(),d.i("aK<1>")),d=d.c,c=null;j.k();){b=j.b
if(b==null)b=d.a(b)
a=a2.cd(b)
if(a==null)continue
a0=a5.az(i,a)
if(a0<g-0.000001&&a2.cD(b,h,e,k)){c=a
g=a0}}if(c==null)continue
if(c.length<4){h=c
f=!0
break}h=c
f=!0
e=0}if(!f)continue
a1=A.ag(h,!1,t)
a1.$flags=3
a4.j(0,l,new A.a3(a1,!0))
r.a(h)
k=new A.bk(A.dS(h))
k.an(h)
B.a.j(q,i,k)
n=!0}if(!n)break}},
bH(a,b){return new A.aC(this.cE(u.i.a(a),b),u.cA)},
cE(a,b){var t=this
return function(){var s=a,r=b
var q=0,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,a0,a1,a2,a3,a4,a5
return function $async$bH(a6,a7,a8){if(a7===1){o.push(a8)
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
break}e=new A.hc(j)
d=e.$1(n)
a5=A.b9(u.V)
if(r>=2){if(!(i<s.length)){A.a(s,i)
q=1
break}a5.p(0,e.$1(s[i]))}m=s.length
if(r+3<m){if(!(g<m)){A.a(s,g)
q=1
break}a5.p(0,e.$1(s[g]))}for(m=t.f,k=u.n,c=0;c<6;++c){i=B.ak[c]*m
a5.t(0,A.f([d-i,d+i],k))}a0=new A.hd(e)
a5=A.cL(a5,a5.r,a5.$ti.c),m=A.v(s),k=m.c,m=m.i("Y<1>"),i=u.H,a1=a5.$ti.c,a2=r===1
case 3:if(!a5.k()){q=4
break}a3=a5.d
if(a3==null)a3=a1.a(a3)
a4=!0
if(a3!==d)if(!(a2&&!a0.$3(B.a.gC(s),n,a3)))a4=r===s.length-3&&!a0.$3(B.a.gH(s),l,a3)
if(a4){q=3
break}a3=new A.he(j,a3)
a4=new A.Y(s,0,r,m)
a4.a6(s,0,r,k)
a4=A.r(a4,i)
a4.push(a3.$1(n))
a4.push(a3.$1(l))
a3=new A.Y(s,g,null,m)
a3.a6(s,g,null,k)
B.a.t(a4,a3)
q=5
return a6.b=a4,1
case 5:q=3
break
case 4:case 1:return 0
case 2:return a6.c=o.at(-1),3}}}},
cd(a){var t,s,r,q,p,o,n,m,l
u.i.a(a)
t=A.f([],u.g)
for(s=J.a5(a),r=s.gn(a);r.k();){q=r.gl()
if(t.length!==0){p=B.a.gH(t)
p=p.a===q.a&&p.b===q.b}else p=!1
if(p)continue
for(p=q.a,o=q.b;n=t.length,n>1;){m=t[n-2]
l=B.a.gH(t)
n=l.a
if(!(m.a===n&&n===p)){n=l.b
n=m.b===n&&n===o}else n=!0
if(n){if(0>=t.length)return A.a(t,-1)
t.pop()}else break}if(t.length!==0&&B.a.gH(t).N(0,q))continue
B.a.p(t,q)}if(t.length<2)return null
r=new A.fV()
if(r.$2(t[1].P(0,t[0]),s.h(a,1).P(0,s.h(a,0)))){q=B.a.gH(t)
p=t.length
o=p-2
if(!(o>=0))return A.a(t,o)
s=r.$2(q.P(0,t[o]),J.kK(s.gH(a),s.h(a,s.gm(a)-2)))}else s=!1
return s?t:null},
cD(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.i
g.a(a)
g.a(b)
g=A.f([],u.T)
t=d.a
if(!t.gv(0))g.push(t)
t=d.b
if(!t.gv(0))g.push(t)
if(!A.ak(a,g)||!A.ak(a,d.as))return!1
s=Math.min(this.a/2,8)
r=new A.hb(s)
t=J.K(a)
q=c+1
p=u.g
o=A.f([t.h(a,c),t.h(a,q)],p)
for(n=g.length,m=0;m<g.length;g.length===n||(0,A.u)(g),++m){l=g[m]
if(!r.$2(o,l)){k=b.length
if(!(c<k))return A.a(b,c)
j=b[c]
if(!(q<k))return A.a(b,q)
j=r.$2(A.f([j,b[q]],p),l)
k=j}else k=!1
if(k)return!1}i=t.a_(a,c-1,c+3)
h=A.lp(i,s)
for(g=d.as,t=g.length,m=0;m<g.length;g.length===t||(0,A.u)(g),++m){l=g[m]
if(l.aj(h)&&!r.$2(i,l)&&r.$2(b,l))return!1}return!0},
aT(a){var t,s,r,q,p,o,n
if(a.d||a.ax.length!==0)return-1/0
t=this.aa(a)
s=t.a
r=t.b
q=r.P(0,s)
p=q.a
o=q.b
n=Math.abs(p)+Math.abs(o)
if(p===0||o===0)return n
p=a.c
p=A.d3(s,a.a,p,!0).a===0===(A.d3(r,a.b,p,!1).a===0)?2:1
return n+p*this.c},
aa(a){var t,s,r,q,p,o=this,n=a.ax
if(n.length!==0){t=B.a.gC(n)
s=B.a.gH(n)
n=a.c
return new A.S(o.aa(new A.an(a.a,A.hA(t,0,0),n,!1,!1,0,a.r,a.w,0,1,a.z,t,B.w,B.p,B.h)).a,o.aa(new A.an(A.hA(s,0,0),a.b,n,!1,!1,0,0,1,a.x,a.y,s,a.Q,B.w,B.p,B.h)).b)}if(a.d){n=a.z
if(n==null)n=A.iv(a.a,o.z)
r=a.Q
if(r==null){switch(o.z.a){case 1:r=B.A
break
case 3:r=B.R
break
case 0:r=B.S
break
case 2:r=B.t
break
default:r=null}r=A.iv(a.a,r)}return new A.S(n,r)}q=o.y
if(q==null){n=a.c
q=n===B.c||n===B.e?B.t:B.A}n=o.Q
if(n&&!a.e&&a.z==null&&a.Q==null)return A.lj(a,A.d2(a,a.a,!0,!0),A.d2(a,a.b,!1,!0))
r=a.z
if(r==null){r=a.a
r=a.e?A.iv(r,q):A.d2(a,r,!0,n)}p=a.Q
if(p==null){p=a.b
n=a.e?A.iv(p,q):A.d2(a,p,!1,n)}else n=p
return new A.S(r,n)},
a7(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null
b0.bL()
t=b2.ax
if(t.length!==0){if(B.a.J(t,new A.hj()))throw A.d(A.z("Invalid waypoints",b1))
s=A.f([],u.g)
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
a2=A.f([m,l],k)
B.a.t(a2,j)
a3=b0.a7(new A.an(b,a1,r,!1,!1,0,q,p,o,n,d,a0,a2,i,B.h))
f=f&&a3.b
d=a3.a
if(!(s.length===0)){b=A.v(d)
a0=new A.Y(d,1,b1,b.i("Y<1>"))
a0.a6(d,1,b1,b.c)
d=a0}B.a.t(s,d)}return new A.a3(A.ap(s,u.H),f)}t=b2.f*b0.w
if(b2.d){a4=b0.x+t
a5=b2.a
a6=b0.aa(b2)
c=a6.a
a=a6.b
switch(b0.z.a){case 1:t=a5.c+a4
r=a5.d+a4
r=A.f([new A.b(t,c.b),new A.b(t,r),new A.b(a.a,r)],u.g)
t=r
break
case 3:t=a5.d+a4
r=a5.a-a4
r=A.f([new A.b(c.a,t),new A.b(r,t),new A.b(r,a.b)],u.g)
t=r
break
case 0:t=a5.a-a4
r=a5.b-a4
r=A.f([new A.b(t,c.b),new A.b(t,r),new A.b(a.a,r)],u.g)
t=r
break
case 2:t=a5.b-a4
r=a5.c+a4
r=A.f([new A.b(c.a,t),new A.b(r,t),new A.b(r,a.b)],u.g)
t=r
break
default:t=b1}r=A.f([c],u.g)
B.a.t(r,t)
r.push(a)
q=b2.c
a7=A.d3(c,a5,q,!0)
a8=A.d3(a,a5,q,!1)
q=new A.hk()
p=!1
if(q.$2(B.a.gC(t).P(0,c),a7))if(q.$2(B.a.gH(t).P(0,a),a8)){t=A.f([a5],u.T)
B.a.t(t,b2.as)
t=A.ak(r,t)}else t=p
else t=p
if(t)return new A.a3(A.ap(r,u.H),!0)
t=A.f([a5],u.T)
r=b2.at
r=r instanceof A.ay?r:A.bw(r)
return b0.bF(c,a,a7,a8,a4,t,b2.as,r)}a9=b0.aa(b2)
c=a9.a
a=a9.b
r=b2.a
q=b2.c
a7=A.d3(c,r,q,!0)
p=b2.b
a8=A.d3(a,p,q,!1)
q=A.f([],u.T)
if(!r.gv(0))q.push(r)
if(!p.gv(0))q.push(p)
r=b2.at
r=r instanceof A.ay?r:A.bw(r)
return b0.bF(c,a,a7,a8,b0.a+t,q,b2.as,r)},
bF(b2,b3,b4,b5,b6,b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=u.q
b1.a(b7)
b1.a(b8)
b1=b0.a
t=A.cA(b2,b3).a9(b0.gbG()*4+b1*2+2)
s=A.r(b7,u.z)
for(r=b8.length,q=0;q<b8.length;b8.length===r||(0,A.u)(b8),++q){p=b8[q]
if(!p.aj(t))o=!(isFinite(p.a)&&isFinite(p.b)&&isFinite(p.c)&&isFinite(p.d))
else o=!0
if(o)s.push(p)}n=new A.h3(b7,b8)
for(b1=A.aI([b1,b1/2,b1/4,Math.min(2,b1),0],u.V),b1=A.cL(b1,b1.r,b1.$ti.c),r=u.g,o=b0.b,m=A.v(s),l=m.i("m(1)"),m=m.i("O<1,m>"),k=m.i("q.E"),j=b3.a,i=b2.a,h=j-i,g=b3.b,f=b2.b,e=g-f,e=h*h+e*e,h=b4.a,d=b4.b,c=b5.a,b=b5.b,a=b1.$ti.c;b1.k();){a0=b1.d
if(a0==null)a0=a.a(a0)
a1=Math.min(Math.sqrt(e)/3,Math.min(b6,Math.max(1,a0+1)))
a2=new A.b(i+h*a1,f+d*a1)
a3=new A.b(j+c*a1,g+b*a1)
if(!A.ak(A.f([b2,a2],r),s)||!A.ak(A.f([a3,b3],r),s))continue
a4=A.r(new A.O(s,l.a(new A.h1(a0)),m),k)
a0=new A.h_(b0,a2,a3,a4,n,a0,b4,b5)
a5=new A.bL(o)
a6=a0.$3(b9,a5,!0)
if(a6==null&&b9.gm(0)!==0&&a5.b){a6=a0.$3(b9,new A.bL(o),!1)
if(a6==null)a6=a0.$3(A.bw(B.p),new A.bL(o),!0)}if(a6==null)continue
a0=A.f([b2],r)
B.a.t(a0,a6)
a0.push(b3)
a7=b0.aJ(a0)
a8=B.a.R(a7,new A.h2(t))
if(A.ak(a7,s))a0=a8||A.ak(a7,b8)
else a0=!1
if(a0){a9=A.ag(a7,!1,u.H)
a9.$flags=3
return new A.a3(a9,!0)}}return new A.a3(A.ap(A.f([b2,b3],r),u.H),!1)},
aJ(a){var t,s,r,q,p,o,n,m,l,k
u.i.a(a)
t=A.f([],u.g)
for(s=J.x(a);s.k();){r=s.gl()
if(t.length!==0){q=B.a.gH(t)
q=q.a===r.a&&q.b===r.b}else q=!1
if(q)continue
for(q=r.a,p=r.b;o=t.length,o>1;){n=t[o-2]
m=B.a.gH(t)
o=n.a
l=m.a
if(!(o===l&&l===q)){k=m.b
k=n.b===k&&k===p}else k=!0
if(k){k=m.b
k=(l-o)*(q-l)+(k-n.b)*(p-k)>=0
o=k}else o=!1
if(o){if(0>=t.length)return A.a(t,-1)
t.pop()}else break}B.a.p(t,r)}return t},
gbG(){return Math.max(32,Math.max(this.a*2,this.f*3))},
gbD(){var t=this
return new A.f2(t.f,t.e,t.d,t.r)},
cw(c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=null
u.q.a(c2)
u.cm.a(c3)
for(t=c2.length,s=0;s<c2.length;c2.length===t||(0,A.u)(c2),++s){r=new A.ha(c2[s])
if(r.$1(c0)||r.$1(c1))return b9}q=new A.h7(A.ly(new A.h6(b8,c4,c0,c1)),c0,c1)
t=A.f([],u.t)
r=c0.a
p=c1.a
if(r===p||c0.b===c1.b)t.push(A.f([c0,c1],u.g))
o=c0.b
n=u.g
t.push(A.f([c0,new A.b(p,o),c1],n))
m=c1.b
t.push(A.f([c0,new A.b(r,m),c1],n))
for(l=t.length,k=b8.c,j=b9,i=1/0,s=0;s<t.length;t.length===l||(0,A.u)(t),++s){h=b8.aJ(t[s])
if(h.length<2||!A.ak(h,c2))continue
g=new A.h8()
if(1>=h.length)return A.a(h,1)
f=h[1]
e=h[0]
e=g.$2(new A.b(f.a-e.a,f.b-e.b),c8)
if(typeof e!=="number")return e.aE()
if(!(e<0)){f=B.a.gH(h)
e=h.length
d=e-2
if(!(d>=0))return A.a(h,d)
d=h[d]
d=g.$2(new A.b(f.a-d.a,f.b-d.b),c6)
if(typeof d!=="number")return d.aE()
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
if(typeof e!=="number")return A.aE(e)
c+=e}if(c===0)return h
a1=b+c+(f-2)*k
if(a1<i){i=a1
j=h}}g=new A.h9()
for(a2=Math.abs(r-p)+Math.abs(o-m)+2*k,t=b8.f,a3=p-r,a4=m-o,a5=i,a6=0;a6<=24;a6=a7)for(l=(a6&1)===1,a7=a6+1,k=(a7>>>1)*t,f=a6>0,s=0;s<2;++s){a8=B.ao[s]
a9=a8?a4:a3
b0=k*(l?1:-1)
if(Math.abs(b0)>=Math.abs(a9)/2&&f)continue
e=a8?o:r
b1=e+a9/2+b0
h=b8.aJ(a8?A.f([c0,new A.b(r,b1),new A.b(p,b1),c1],n):A.f([c0,new A.b(b1,o),new A.b(b1,m),c1],n))
e=h.length
d=!0
if(e===4){if(1>=e)return A.a(h,1)
e=h[1]
e=g.$2(new A.b(e.a-r,e.b-o),c8)
if(typeof e!=="number")return e.aE()
if(!(e<0)){if(2>=h.length)return A.a(h,2)
e=h[2]
e=g.$2(new A.b(p-e.a,m-e.b),c6)
if(typeof e!=="number")return e.aE()
e=e<0||!A.ak(h,c2)}else e=d}else e=d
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
if(typeof d!=="number")return A.aE(d)
c+=d;++a}a1=a2+c
if(c===0&&a1<=i)return h
if(a1<a5){a5=a1
j=h}}b2=b8.gbG()
b3=A.cA(c0,c1)
for(r=[b3.a9(b2),b3.a9(b2*4),null],p=b8.b,o=A.v(c2),n=o.i("p(1)"),o=o.i("F<1>"),m=o.i("i.E"),s=0;s<3;++s){b4=r[s]
if(c5.a<=0){c5.b=!0
return b9}l=b4==null
if(l)b5=c3.$0()
else b5=A.r(new A.F(c2,n.a(b4.gaA()),o),m)
b6=c4.bg(b4,t)
b7=b8.cz(c0,c1,b5,b6,c5,c6,j,l?c5.a:Math.max(1,B.b.T(p,4)),c7,b4,c8,a5)
if(b7!=null)return b7}return b9},
cz(d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=null
u.q.a(d8)
u.f_.a(e2)
t=d6.a
s=d7.a
r=d4.bm(t,s,d8,e4?d9:d5,e5,!0)
q=d6.b
p=d7.b
o=d4.bm(q,p,d8,e4?d9:d5,e5,!1)
n=r.length
m=o.length
l=A.fZ(o,q)*n+A.fZ(r,t)
k=A.fZ(o,p)*n+A.fZ(r,s)
j=new A.h5(d4,s,p)
i=A.jV(d9,d4.gbD())
s=u.gs
h=A.af(n,d5,!1,s)
g=new A.h4(n,o,r,A.af(m,d5,!1,s),d8,h,i,d6,d7)
s=n*m
p=s<=1048576
s=p?A.af(B.b.T(s,64)+1,d5,!1,u.ca):d5
p=p?d5:A.l2(u.S,u.fZ)
f=new A.io(s,p)
e=l*3
d=j.$3(t,q,0)
t=new Float64Array(128)
q=new Float64Array(128)
c=new A.il(t,q,new Float64Array(128))
c.bM(0,d,d,e)
f.bh(e,0,e)
t=s!=null
q=d4.c
b=0
for(;;){a=c.d>0
if(a){a0=b+1
a1=b<e3&&e0.a>0
b=a0}else a1=!1
if(!a1)break
A:{--e0.a
a2=c.d8(0)
if(!f.cP(a2))break A
a3=B.b.T(a2,3)
a4=B.b.S(a2,3)
if(a3===k){a5=A.f([d7],u.g)
for(a6=a2;a6!==e;){q=B.b.T(a6,192)
if(t){if(!(q>=0&&q<s.length))return A.a(s,q)
q=s[q]}else q=p.h(0,q)
a6=B.d.c_(q.b[B.b.S(a6,192)])
a7=B.b.T(a6,3)
q=r[B.b.S(a7,n)]
a=B.b.am(a7,n)
if(!(a>=0&&a<m))return A.a(o,a)
B.a.p(a5,new A.b(q,o[a]))}t=u.gx
t=A.r(new A.X(a5,t),t.i("q.E"))
return t}a8=B.b.am(a3,n)
a9=B.b.S(a3,n)
b0=f.bR(a2)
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
c4=o[a8]}else{c5=B.b.am(c2,n)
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
d0=f.d4(c1,c0)
if(isNaN(d0)){d0=g.$2(c1,c0)
c5=f.bA(B.b.T(c1,64)).d
c6=B.b.S(c1,64)
d1=c0?0:1
d1=c6*2+d1
c5.$flags&2&&A.H(c5)
if(!(d1>=0&&d1<128))return A.a(c5,d1)
c5[d1]=d0}if(d0===1/0)continue B
c5=a&&a4!==c7?q:0
d2=b0+d0+c5
if(d2<f.bR(c8)){d3=j.$3(c3,c4,c7)
c5=d2+d3
if(c5>=e7)continue B
f.bh(c8,d2,a2)
c.bM(0,c5,d3,c8)}}}}if(a)e0.b=!0
return e2},
bm(a,a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={}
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
l=new A.fU(b,s,r,m)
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
g+=2}e=A.iX(m,0,b.a)
B.f.X(e)
for(t=b.a,q=e.length,p=e.$flags|0,d=0,g=0;g<t;++g){if(d!==0){if(!(g<q))return A.a(e,g)
o=e[g]
n=d-1
if(!(n>=0&&n<q))return A.a(e,n)
n=o!==e[n]
o=n}else o=!0
if(o){c=d+1
if(!(g<q))return A.a(e,g)
o=e[g]
p&2&&A.H(e)
if(!(d<q))return A.a(e,d)
e[d]=o
d=c}}return A.iX(m,0,d)}}
A.hf.prototype={
$0(){return A.j(u.N,u.k)},
$S:110}
A.hh.prototype={
$1(a){u.H.a(a)
return this.a?new A.b(a.b,a.a):a},
$S:16}
A.hi.prototype={
$1(a){u.z.a(a)
return this.a?new A.m(a.b,a.a,a.d,a.c):a},
$S:3}
A.hg.prototype={
$1(a){return u.M.a(a).a},
$S:56}
A.fX.prototype={
$1(a){return u.cS.a(a).U(0,0,new A.fY(),u.S)},
$S:57}
A.fY.prototype={
$2(a,b){return A.A(a)+Math.max(0,u.M.a(b).a.length-1)},
$S:58}
A.fW.prototype={
$2(a,b){var t,s,r
A.t(a)
A.t(b)
t=this.a
s=t.h(0,b)
s.toString
t=t.h(0,a)
t.toString
r=B.d.F(s,t)
return r===0?B.k.F(a,b):r},
$S:7}
A.hc.prototype={
$1(a){return this.a?a.b:a.a},
$S:4}
A.hd.prototype={
$3(a,b,c){var t,s,r=this.a,q=r.$1(b),p=r.$1(a)
if(typeof q!=="number")return q.P()
if(typeof p!=="number")return A.aE(p)
t=q-p
r=r.$1(a)
if(typeof r!=="number")return A.aE(r)
s=c-r
return t*s>0&&Math.abs(s)>=Math.min(Math.abs(t),8)},
$S:59}
A.he.prototype={
$1(a){var t=this.b
return this.a?new A.b(a.a,t):new A.b(t,a.b)},
$S:16}
A.fV.prototype={
$2(a,b){return J.dV(a.a)===J.dV(b.a)&&J.dV(a.b)===J.dV(b.b)},
$S:18}
A.hb.prototype={
$2(a,b){return A.ak(u.i.a(a),A.f([b.a9(this.a)],u.T))},
$S:61}
A.fS.prototype={
$1(a){return(this.a?a.c-a.a:a.d-a.b)/4},
$S:17}
A.fT.prototype={
$2(a,b){return this.a?new A.b(b.a,a.b):new A.b(a.a,b.b)},
$S:62}
A.fR.prototype={
$2(a,b){return A.ak(A.f([a,b],u.g),this.a.as)},
$S:18}
A.hj.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.hk.prototype={
$2(a,b){var t=a.a,s=b.b,r=a.b,q=b.a
return t*s===r*q&&t*q+r*s>0},
$S:18}
A.h3.prototype={
$1(a){var t,s,r,q,p=A.f([],u.T)
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.u)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}for(t=this.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.u)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}return p},
$S:63}
A.h1.prototype={
$1(a){return u.z.a(a).a9(this.a)},
$S:3}
A.h_.prototype={
$3(a,b,c){var t=this,s=t.w
return t.a.cw(t.b,t.c,t.d,new A.h0(t.e,t.f),a,b,new A.b(-s.a,-s.b),c,t.r)},
$S:64}
A.h0.prototype={
$0(){return this.a.$1(this.b)},
$S:65}
A.h2.prototype={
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
A.ha.prototype={
$1(a){var t=a.a,s=this.a,r=!1
if(t>s.a)if(t<s.c){t=a.b
t=t>s.b&&t<s.d}else t=r
else t=r
return t},
$S:1}
A.h6.prototype={
$0(){var t=this,s=t.a
return A.jV(t.b.bg(A.cA(t.c,t.d).a9(1),s.f),s.gbD())},
$S:66}
A.h7.prototype={
$2(a,b){var t=a.b,s=b.b,r=this.a,q=this.b,p=this.c,o=a.a
if(t===s){s=b.a
p=r.bE().b7(!0,Math.min(o,s),Math.max(o,s),t,q,p)
t=p}else t=r.bE().b7(!1,Math.min(t,s),Math.max(t,s),o,q,p)
return t},
$S:11}
A.h8.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:11}
A.h9.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:11}
A.h5.prototype={
$3(a,b,c){var t=Math.abs(a-this.b),s=Math.abs(b-this.c),r=t>0,q=!0
if(!(r&&s>0))if(!(r&&c===2)){r=s>0&&c===1
q=r}r=q?this.a.c:0
return t+s+r},
$S:68}
A.h4.prototype={
$2(a,b){var t,s,r,q,p,o,n=this,m=n.a,l=B.b.S(a,m),k=B.b.am(a,m)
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
if(r==null){r=A.jN(n.e,t,!0)
B.a.j(m,k,r)
p=r}else p=r}else{m=n.f
if(!(l<m.length))return A.a(m,l)
r=m[l]
if(r==null){r=A.jN(n.e,t,!1)
B.a.j(m,l,r)
p=r}else p=r}for(m=p.length,o=0;o<m;o+=2){if(q>p[o]){r=o+1
if(!(r<m))return A.a(p,r)
r=s<p[r]}else r=!1
if(r)return 1/0}return q-s+n.r.b7(b,s,q,t,n.w,n.x)},
$S:69}
A.fU.prototype={
$1(a){var t,s,r=this
if(a>=r.b&&a<=r.c){t=r.d
s=r.a.a++
t.$flags&2&&A.H(t)
if(!(s<t.length))return A.a(t,s)
t[s]=a}},
$S:37}
A.io.prototype={
aX(a){var t=this.a
if(t!=null){if(!(a>=0&&a<t.length))return A.a(t,a)
t=t[a]}else t=this.b.h(0,a)
return t},
bA(a){var t,s=this.a
if(s!=null){if(!(a>=0&&a<s.length))return A.a(s,a)
t=s[a]
if(t==null){t=A.k1()
B.a.j(s,a,t)
s=t}else s=t}else s=this.b.ak(a,A.mz())
return s},
bR(a){var t=this.aX(B.b.T(a,192))
if(t==null)return 1/0
return t.a[B.b.S(a,192)]},
cP(a){var t,s=this.aX(B.b.T(a,192))
s.toString
t=B.b.S(a,192)
s=s.c
if(s[t]!==0)return!1
s.$flags&2&&A.H(s)
s[t]=1
return!0},
bh(a,b,c){var t=this.bA(B.b.T(a,192)),s=B.b.S(a,192),r=t.a
r.$flags&2&&A.H(r)
r[s]=b
r=t.b
r.$flags&2&&A.H(r)
r[s]=c},
d4(a,b){var t,s,r,q=this.aX(B.b.T(a,64))
if(q==null)return 0/0
t=q.d
s=B.b.S(a,64)
r=b?0:1
r=s*2+r
if(!(r>=0&&r<128))return A.a(t,r)
return t[r]}}
A.bM.prototype={}
A.il.prototype={
bM(a,b,c,d){var t,s,r,q=this,p=q.d,o=q.a
if(p===o.length){t=p*2
p=new Float64Array(t)
B.f.ae(p,0,o)
q.a=p
p=new Float64Array(t)
B.f.ae(p,0,q.b)
q.b=p
p=new Float64Array(t)
B.f.ae(p,0,q.c)
q.c=p}s=q.d++
for(;s>0;s=r){r=B.b.b3(s-1,1)
if(!q.b_(b,c,d,r))break
q.bx(r,s)}p=q.a
p.$flags&2&&A.H(p)
if(!(s>=0&&s<p.length))return A.a(p,s)
p[s]=b
p=q.b
p.$flags&2&&A.H(p)
if(!(s<p.length))return A.a(p,s)
p[s]=c
p=q.c
p.$flags&2&&A.H(p)
if(!(s<p.length))return A.a(p,s)
p[s]=d},
b_(a,b,c,d){var t,s,r=this.a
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
bx(a,b){var t,s=this.a,r=s.length
if(!(a<r))return A.a(s,a)
t=s[a]
s.$flags&2&&A.H(s)
if(!(b>=0&&b<r))return A.a(s,b)
s[b]=t
t=this.b
s=t.length
if(!(a<s))return A.a(t,a)
r=t[a]
t.$flags&2&&A.H(t)
if(!(b<s))return A.a(t,b)
t[b]=r
r=this.c
t=r.length
if(!(a<t))return A.a(r,a)
s=r[a]
r.$flags&2&&A.H(r)
if(!(b<t))return A.a(r,b)
r[b]=s},
d8(a){var t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=j.length
if(0>=i)return A.a(j,0)
t=B.d.c_(j[0])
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
r=k.b_(j,i,r[l],m)
j=r}else j=!1
if(j)m=l
if(k.b_(q,p,o,m))break
k.bx(m,n)}j=k.a
j.$flags&2&&A.H(j)
if(!(n>=0&&n<j.length))return A.a(j,n)
j[n]=q
j=k.b
j.$flags&2&&A.H(j)
if(!(n<j.length))return A.a(j,n)
j[n]=p
j=k.c
j.$flags&2&&A.H(j)
if(!(n<j.length))return A.a(j,n)
j[n]=o
return t}}
A.bL.prototype={}
A.cG.prototype={
ca(a,b){var t,s,r,q=this,p=u.Z,o=A.f([],p),n=A.f([],p),m=A.f([],p)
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
else B.a.p(m,t)}}p=new A.ia(a)
s=u.gN
r=s.a(p.$2(o,1))
q.b!==$&&A.jr()
q.b=r
r=s.a(p.$2(n,0))
q.c!==$&&A.jr()
q.c=r
p=s.a(p.$2(m,-1))
q.d!==$&&A.jr()
q.d=p},
b7(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k=this,j=new A.i9(k,a,b,c,d,e,f)
if(a){t=k.b
t===$&&A.dU()
s=t}else{t=k.c
t===$&&A.dU()
s=t}r=a?1:0
t=k.a.a
q=d+t
p=A.jW(s,r,d-t)
t=s.length
o=0
for(;;){if(p<t){n=p+r
if(!(n<t))return A.a(s,n)
n=s[n]<=q}else n=!1
if(!n)break
n=j.$2(s,p)
if(typeof n!=="number")return A.aE(n)
o+=n
p+=4}if(a){t=k.c
t===$&&A.dU()
m=t}else{t=k.b
t===$&&A.dU()
m=t}l=a?0:1
p=A.jW(m,l,b)
t=m.length
for(;;){if(p<t){n=p+l
if(!(n<t))return A.a(m,n)
n=m[n]<c}else n=!1
if(!n)break
n=j.$2(m,p)
if(typeof n!=="number")return A.aE(n)
o+=n
p+=4}p=0
for(;;){t=k.d
t===$&&A.dU()
if(!(p<t.length))break
t=j.$2(t,p)
if(typeof t!=="number")return A.aE(t)
o+=t
p+=4}return o}}
A.ia.prototype={
$2(a,b){var t,s,r,q
u.L.a(a)
if(b>=0)B.a.O(a,new A.ib(this.a,b))
t=a.length
s=new Float64Array(t*4)
for(t=this.a,r=0;r<a.length;++r){q=r*4
B.f.a2(s,q,q+4,t,a[r])}return s},
$S:71}
A.ib.prototype={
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
$S:25}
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
return p.a.a.c5(p.b,p.c,p.d,p.e,t,s,r,a[q],p.f,p.r)},
$S:72}
A.iI.prototype={
$1(a){return u.E.a(a).a.a},
$S:35}
A.iJ.prototype={
$1(a){return u.E.a(a).b.a},
$S:35}
A.iK.prototype={
$1(a){A.Z(a)
return a>=this.a&&a<=this.b},
$S:15}
A.iL.prototype={
$2(a,b){var t,s
A.Z(a)
A.Z(b)
t=this.a
s=B.d.F(Math.abs(a-t),Math.abs(b-t))
return s===0?B.d.F(a,b):s},
$S:10}
A.iM.prototype={
$1(a){return A.ak(u.i.a(a),this.a)},
$S:34}
A.dg.prototype={}
A.eI.prototype={
d7(a1,a2,a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
u.a1.a(a3)
u.fv.a(a1)
t=a0.a
s=!0
if(isFinite(t))if(!(t<=0)){s=a0.b
s=!isFinite(s)||s<=0||!isFinite(a2)||a2<0}if(s)throw A.d(A.z("Invalid group boundary routing settings",null))
s=u.N
r=A.j(s,u.R)
for(q=a3.length,p=0;p<q;++p){o=a3[p]
r.j(0,o.a,o)}n=new A.eJ(a3,r)
m=n.$1(a4)
l=n.$1(a6)
k=A.j(s,u.i)
j=new A.eL(a1,k)
s=u.g
r=A.f([],s)
for(i=m.length,h=J.a5(l),p=0;p<m.length;m.length===i||(0,A.u)(m),++p){g=m[p]
if(!h.A(l,g))r.push(j.$2(g,a7))}s=A.f([],s)
for(i=A.v(l).i("X<1>"),h=new A.X(l,i),h=new A.M(h,h.gm(0),i.i("M<q.E>")),f=J.a5(m),i=i.i("q.E");h.k();){e=h.d
if(e==null)e=i.a(e)
if(!f.A(m,e))s.push(j.$2(e,a5))}d=A.f([],u.T)
c=Math.max(a0.b/2,a2+t+1)
for(p=0;p<q;++p){b=a3[p]
a=a1.h(0,b.a)
if(a==null||a.c-a.a<=0||a.d-a.b<=0)continue
t=new A.eM(a0,k,b,c,d)
i=a.b
h=a.a
f=a.c
t.$4(!0,i,h,f)
e=a.d
t.$4(!0,e,h,f)
t.$4(!1,h,i,e)
t.$4(!1,f,i,e)}return new A.dg(r,s,d)}}
A.eJ.prototype={
$1(a){var t,s,r=this.a,q=A.v(r),p=q.i("F<1>"),o=A.r(new A.F(r,q.i("p(1)").a(new A.eK(a)),p),p.i("i.E"))
if(o.length>1)throw A.d(A.z("Node belongs to multiple direct containers",null))
t=A.f([],u.s)
r=A.jG(o,u.R)
s=r==null?null:r.a
for(r=this.b;s!=null;){if(B.a.A(t,s)||!r.B(s))throw A.d(A.z("Invalid group hierarchy",null))
B.a.p(t,s)
s=r.h(0,s).c}return t},
$S:74}
A.eK.prototype={
$1(a){return u.R.a(a).e.a.A(0,this.a)},
$S:5}
A.eL.prototype={
$2(a,b){var t,s,r,q,p,o=this.a.h(0,a)
if(o==null||o.gv(0))throw A.d(A.z("Missing container bounds for "+a,null))
t=b.P(0,o.gV())
s=Math.max(Math.abs(t.a)/((o.c-o.a)/2),Math.abs(t.b)/((o.d-o.b)/2))
r=s===0?o.gbO():o.gV().ab(0,t.be(0,s))
q=this.b
p=q.h(0,a)
if(p==null){p=A.f([],u.g)
q.j(0,a,p)
q=p}else q=p
B.a.p(q,r)
return r},
$S:75}
A.eM.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m=this,l={},k=A.f([],u.fD),j=m.b.h(0,m.c.a)
if(j==null)j=B.h
t=j.length
s=m.d
r=0
for(;r<j.length;j.length===t||(0,A.u)(j),++r){q=j[r]
if(Math.abs((a?q.b:q.a)-b)<0.000001){p=a?q.a:q.b
B.a.p(k,new A.S(Math.max(c,p-s),Math.min(d,p+s)))}}B.a.O(k,new A.eO())
l.a=c
o=new A.eN(l,m.a,m.e,a,b)
for(j=k.length,r=0;r<k.length;k.length===j||(0,A.u)(k),++r){n=k[r]
o.$1(n.a)
l.a=Math.max(l.a,n.b)}o.$1(d)},
$S:76}
A.eO.prototype={
$2(a,b){var t=u.a6
return B.d.F(t.a(a).a,t.a(b).a)},
$S:77}
A.eN.prototype={
$1(a){var t,s,r=this,q=r.a.a
if(a<=q)return
t=r.e
s=r.b.a
if(r.d){s/=2
s=new A.m(q,t-s,a,t+s)
q=s}else{s/=2
s=new A.m(t-s,q,t+s,a)
q=s}B.a.p(r.c,q)},
$S:37}
A.ay.prototype={
gm(a){return this.b+this.e.length},
sm(a,b){A.b1(A.aB("Lanes are append-only"))},
h(a,b){var t,s
A.A(b)
t=this.b
if(b<t)t=this.a.h(0,b)
else{s=this.e
t=b-t
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]}return t},
j(a,b,c){u.i.a(c)
return A.b1(A.aB("Lanes are append-only"))},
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
B.f.ae(p,0,o)
l.r=p}else p=o
m=l.w++*4
p.$flags&2&&A.H(p)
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
bf(a){var t,s,r,q,p=this,o=p.b
if(a<o)return p.a.bf(a)
t=a-o
for(o=p.f,s=p.e;r=o.length,r<=t;){if(!(r<s.length))return A.a(s,r)
r=s[r]
q=new A.bk(A.dS(r))
q.an(r)
B.a.p(o,q)}if(!(t>=0))return A.a(o,t)
return o[t]},
gbw(){return new A.aC(this.cp(),u.d9)},
cp(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m
return function $async$gbw(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:m=t.c+t.w
p=t
case 2:if(!(p!=null)){s=4
break}o=p.r
n=p.c
s=5
return a.b=new A.S(o,m-n),1
case 5:p=p.a
case 3:m=n
s=2
break
case 4:return 0
case 1:return a.c=q.at(-1),3}}}},
bg(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=new Float64Array(64),f=a==null,e=f?-1/0:a.a-a0,d=f?-1/0:a.b-a0,c=f?1/0:a.c+a0,b=f?1/0:a.d+a0
for(f=this.gbw(),t=f.$ti,f=new A.aK(f.a(),t.i("aK<1>")),t=t.c,s=0;f.k();){r=f.b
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
B.f.ae(i,0,g)
g=i}g.$flags&2&&A.H(g)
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
s+=4}}return A.iX(g,0,s)}}
A.f2.prototype={
c5(a,b,c,d,a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a?a0:a1,g=a?a1:a0,f=a?a2:a3,e=a?a3:a2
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
k=l.ab(0,new A.b(a2,a3).P(0,l).c4(0,m))
j=a?k.a:k.b
if(j<b||j>=c)return 0
if(m>0&&m<1)return i.c
return k.N(0,a4)||k.N(0,a5)?0:i.d}}
A.dA.prototype={
gaM(){return this.a},
a7(c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=this,c8=c7.a
if(!isFinite(c8)||c8<0||c7.b<2||c7.c<1)throw A.d(A.z("Invalid visibility routing limits",null))
t=c7.d.a7(c9)
if(c9.d||c9.e||t.a.length<2)return t
s=t.a
r=u.g
q=A.f([B.a.gC(s)],r)
B.a.t(q,c9.ax)
q.push(B.a.gH(s))
s=c9.a
p=c9.b
o=A.aI([s,p],u.z)
n=c9.as
o.t(0,n)
m=A.r(o,o.$ti.c)
l=c7.c
for(o=u.V,c8=A.aI([c8,c8/2,0],o),c8=A.cL(c8,c8.r,c8.$ti.c),k=u.gx,j=u.S,i=u.y,h=c7.b,g=u.H,f=u.T,e=A.v(n),d=e.i("p(1)"),c=e.i("F<1>"),b=e.i("m(1)"),e=e.i("aq<1,m>"),a=c8.$ti.c;c8.k();){a0=c8.d
if(a0==null)a0=a.a(a0)
a1=A.f([s,p],f)
B.a.t(a1,new A.aq(new A.F(n,d.a(new A.hn(c9)),c),b.a(new A.ho(a0)),e))
a2=A.f([],r)
a4=1
for(;;){a3=!1
if(!(a4<q.length)){a3=!0
break}a5=q[a4-1]
a6=q[a4]
a0=A.aI([a5,a6],g)
for(a7=a1.length,a8=0;a8<a1.length;a1.length===a7||(0,A.u)(a1),++a8){a9=a1[a8]
b0=a9.a
b1=a9.b
b2=a9.c
b3=a9.d
a0.t(0,A.f([new A.b(b0,b1),new A.b(b2,b1),new A.b(b0,b3),new A.b(b2,b3)],r))}b4=A.r(a0,a0.$ti.c)
a0=b4.length
if(a0>h||l<=0)break
b5=A.af(a0,1/0,!1,o)
a7=b4.length
b6=A.af(a7,-1,!1,j)
b0=b4.length
b7=A.af(b0,!1,!1,i)
B.a.j(b5,0,0)
b8=B.a.cZ(b4,a6)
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
if(A.ak(A.f([b2,b4[c2]],r),a1)){B.a.j(b5,c2,c4)
B.a.j(b6,c2,c0)}}if(l<0)break}if(!(b8>=0&&b8<a0))return A.a(b5,b8)
if(!isFinite(b5[b8])||l<0)break
c5=A.f([],r)
c1=b8
while(c1>=0){if(!(c1<b4.length))return A.a(b4,c1)
B.a.p(c5,b4[c1])
if(!(c1<a7))return A.a(b6,c1)
c1=b6[c1]}a0=new A.X(c5,k)
a7=a2.length===0?0:1
b0=new A.Y(a0,a7,null,k.i("Y<q.E>"))
b0.a6(a0,a7,null,k.i("q.E"))
B.a.t(a2,b0);++a4}if(a3&&A.ak(a2,m)){c6=A.ag(a2,!1,g)
c6.$flags=3
return new A.a3(c6,!0)}if(l<=0)break}return t}}
A.hn.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return!a.N(0,t.a)&&!a.N(0,t.b)},
$S:9}
A.ho.prototype={
$1(a){return u.z.a(a).a9(this.a)},
$S:3}
A.iG.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.iH.prototype={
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
$S:109}
A.hP.prototype={
az(a,b){var t,s,r=this,q=A.lq(u.i.a(b)),p=q.f,o=p+q.r*r.b,n=r.a*2+p*2e-7,m=q.b-n,l=q.d+n,k=q.c-n,j=q.e+n
for(p=r.f,t=0;t<p.length;++t){if(t===a)continue
s=p[t]
if(s.b>l||s.d<m||s.c>j||s.e<k)continue
o+=t<a?r.bB(s,q):r.bB(q,s)}return o},
bB(b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this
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
if(!(a===a2.a&&a0===a2.b)){a2=B.a.gH(t)
b0=a===a2.a&&a0===a2.b}else b0=!0
a2=B.a.gC(s)
if(!(a===a2.a&&a0===a2.b)){a2=B.a.gH(s)
b1=a===a2.a&&a0===a2.b}else b1=!0
if(!(b0&&b1)){if(m==null){m=A.b9(q)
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
A.bk.prototype={
an(a){var t,s,r,q,p,o,n,m,l,k=this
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
A.iR.prototype={
$1(a){var t,s,r
A.dR(a)
try{A.dR(v.G.self).postMessage(B.u.bT(A.mB(u.f.a(B.u.cS(A.t(a.data),null))),null))}catch(s){t=A.js(s)
r=u.N
A.dR(v.G.self).postMessage(B.u.bT(A.as(["error",J.bg(t)],r,r),null))}},
$S:80}
A.R.prototype={}
A.fk.prototype={
a0(a,b){var t
A.jl(b,u.bj,"T","register")
b.i("R<0>").a(a)
t=a.a
if(t.length===0||this.a.B(t))throw A.d(A.z("Duplicate or empty layout codec ID: "+t,null))
this.a.j(0,t,a)},
ai(a){var t,s=this.a,r=A.l(s).i("C<2>"),q=r.i("F<i.E>"),p=A.r(new A.F(new A.C(s,r),r.i("p(i.E)").a(new A.fJ(a)),q),q.i("i.E"))
if(p.length!==1)throw A.d(A.aB("Expected exactly one layout codec for "+A.J(a.gM(a))+"; found "+p.length))
t=B.a.gc6(p)
s=t.b.$1(t.$ti.c.a(a))
if(s.B("type"))throw A.d(A.z("Layout configuration reserves type",null))
r=A.j(u.N,u.X)
r.j(0,"type",t.a)
r.t(0,s)
return r},
ac(a){var t,s=this.a.h(0,a.h(0,"type"))
if(s==null)throw A.d(A.df("Unknown layout algorithm: "+A.J(a.h(0,"type"))))
t=A.j1(a,u.N,u.X)
return s.c.$1(t)}}
A.fJ.prototype={
$1(a){u.h1.a(a)
return!1},
$S:81}
A.fm.prototype={
$1(a){return A.as(["base",this.a.ai(a.gb5()),"main",a.gdK(),"cross",a.gdz()],u.N,u.X)},
$S:82}
A.fn.prototype={
$1(a){u.G.a(a)
return new A.aW(this.a.ac(u.f.a(a.h(0,"base")).a8(0,u.N,u.X)),A.bN(a.h(0,"main")),A.bN(a.h(0,"cross")))},
$S:83}
A.fo.prototype={
$1(a){return A.as(["columns",a.gdJ()],u.N,u.X)},
$S:84}
A.fz.prototype={
$1(a){return new A.aZ(A.A(u.G.a(a).h(0,"columns")))},
$S:85}
A.fB.prototype={
$1(a){return A.as(["sweeps",a.gdB(),"refinementBudget",a.gdA(),"dummies",a.gdL(),"ranking",a.gdT().gbV(),"fixedRanks",a.gdD()],u.N,u.X)},
$S:86}
A.fC.prototype={
$1(a){var t,s,r,q,p
u.G.a(a)
t=A.A(a.h(0,"sweeps"))
s=A.je(a.h(0,"refinementBudget"))
if(s==null)s=2e4
r=A.A(a.h(0,"dummies"))
q=A.je(a.h(0,"ranking"))
if(q==null)q=0
if(!(q>=0&&q<3))return A.a(B.M,q)
q=B.M[q]
p=u.fF.a(a.h(0,"fixedRanks"))
p=p==null?null:p.a8(0,u.N,u.S)
return new A.aG(t,r,s,q,p==null?B.O:p)},
$S:87}
A.fD.prototype={
$1(a){return A.j(u.N,u.X)},
$S:88}
A.fE.prototype={
$1(a){u.G.a(a)
return B.W},
$S:89}
A.fF.prototype={
$1(a){return A.as(["angle",a.gdq()],u.N,u.X)},
$S:90}
A.fG.prototype={
$1(a){return new A.aV(A.D(u.G.a(a).h(0,"angle")))},
$S:91}
A.fH.prototype={
$1(a){return A.as(["iterations",a.gdH(),"length",a.gdF(),"theta",a.gdW()],u.N,u.X)},
$S:92}
A.fp.prototype={
$1(a){var t,s,r
u.G.a(a)
t=A.A(a.h(0,"iterations"))
s=A.D(a.h(0,"length"))
r=A.it(a.h(0,"theta"))
if(r==null)r=null
return new A.aP(t,s,r==null?0.7:r)},
$S:93}
A.fq.prototype={
$1(a){var t,s,r,q,p,o=A.f([],u.gE)
for(t=a.gdY(),s=t.length,r=u.s,q=0;q<s;++q){p=t[q]
o.push(A.f([p.a,p.b],r))}return A.as(["unions",o,"spacing",a.gdn()],u.N,u.X)},
$S:94}
A.fr.prototype={
$1(a){var t,s,r,q
u.G.a(a)
t=A.f([],u.eZ)
for(s=J.x(u._.a(a.h(0,"unions")));s.k();){r=s.gl()
q=J.K(r)
t.push(new A.S(A.t(q.h(r,0)),A.t(q.h(r,1))))}return new A.aQ(t,A.D(a.h(0,"spacing")))},
$S:95}
A.fs.prototype={
$1(a){var t=this.a
return A.as(["inner",t.ai(a.gdG()),"outer",t.ai(a.gdO()),"padding",a.gdP()],u.N,u.X)},
$S:96}
A.ft.prototype={
$1(a){var t,s
u.G.a(a)
t=this.a
s=u.f
return new A.aS(t.ac(s.a(a.h(0,"inner"))),t.ac(s.a(a.h(0,"outer"))),A.D(a.h(0,"padding")))},
$S:97}
A.fl.prototype={
$1(a){var t,s,r,q,p
u.et.a(a)
t=u.e3
s=A.f([],t)
for(r=a.length,q=0;q<r;++q){p=a[q]
s.push(A.f([p.gdu().gbV(),p.gdM()],t))}return s},
$S:98}
A.fI.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.f([],u.fW)
for(t=J.x(u._.a(a)),s=u.U,r=u.N;t.k();){q=t.gl()
p=J.K(q)
o=A.A(p.h(q,0))
if(!(o>=0&&o<2))return A.a(B.v,o)
o=B.v[o]
n=A.ag(A.ag(s.a(p.h(q,1)),!0,r),!1,r)
n.$flags=3
m.push(new A.ax(o,n))}return m},
$S:99}
A.fu.prototype={
$1(a){var t,s,r,q,p,o=this.a.ai(a.gb5()),n=u.N,m=A.j(n,u.r)
for(t=a.gb6().gdQ().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
m.j(0,p.gaL(),A.f([p.gZ().gcU(),p.gZ().gcV()],r))}t=this.b
return A.as(["base",o,"pins",m,"align",t.$1(a.gb6().gds()),"order",t.$1(a.gb6().gdN()),"gap",a.gb6().gdl()],n,u.X)},
$S:100}
A.fv.prototype={
$1(a){var t,s,r,q,p,o,n,m
u.G.a(a)
t=u.f
s=this.a.ac(t.a(a.h(0,"base")))
r=u.N
q=u.H
p=A.j(r,q)
for(t=t.a(a.h(0,"pins")).gu(),t=t.gn(t);t.k();){o=t.gl()
n=A.t(o.a)
o=o.b
m=J.K(o)
p.j(0,n,new A.b(A.D(m.h(o,0)),A.D(m.h(o,1))))}t=this.b
o=t.$1(a.h(0,"align"))
t=t.$1(a.h(0,"order"))
n=A.D(a.h(0,"gap"))
m=u.v
return new A.aO(s,new A.fj(A.ad(p,r,q),A.ap(o,m),A.ap(t,m),n))},
$S:101}
A.fw.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.a.ai(a.gb5()),f=a.gdv(),e=a.gdR(),d=a.gdw().gbV(),c=u.N,b=A.j(c,u.r)
for(t=a.gdV().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
b.j(0,p.gaL(),A.f([p.gZ().gd3(),p.gZ().gdd(),p.gZ().gda(),p.gZ().gcJ()],r))}t=A.j(c,u.I)
for(s=a.gdI().gu(),o=s.length,n=u.gy,q=0;q<o;++q){p=s[q]
m=p.gaL()
l=A.f([],n)
for(k=p.gZ(),j=k.length,i=0;i<j;++i){h=k[i]
l.push(A.f([h.gdZ(),h.gdE()],r))}t.j(0,m,l)}return A.as(["base",g,"clearance",f,"ports",e,"conflict",d,"reservations",b,"labels",t],c,u.X)},
$S:102}
A.fx.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
u.G.a(a)
t=u.f
s=this.a.ac(t.a(a.h(0,"base")))
r=A.D(a.h(0,"clearance"))
q=A.D(a.h(0,"ports"))
p=A.A(a.h(0,"conflict"))
if(!(p>=0&&p<2))return A.a(B.N,p)
p=B.N[p]
o=u.N
n=A.j(o,u.W)
for(m=t.a(a.h(0,"reservations")).gu(),m=m.gn(m);m.k();){l=m.gl()
k=A.t(l.a)
l=l.b
j=J.K(l)
n.j(0,k,new A.bD(A.D(j.h(l,0)),A.D(j.h(l,1)),A.D(j.h(l,2)),A.D(j.h(l,3))))}o=A.j(o,u.dx)
for(t=t.a(a.h(0,"labels")).gu(),t=t.gn(t),m=u.U,l=u.dN;t.k();){k=t.gl()
j=A.t(k.a)
i=A.f([],l)
for(k=J.x(m.a(k.b));k.k();){h=k.gl()
g=J.K(h)
i.push(new A.ah(A.D(g.h(h,0)),A.D(g.h(h,1))))}o.j(0,j,i)}return A.ll(s,r,p,o,q,n)},
$S:103}
A.fy.prototype={
$1(a){var t,s,r,q,p,o=this.a.ai(a.gb5()),n=a.gdU().al(0),m=a.gdt(),l=u.N,k=u.r,j=A.j(l,k)
for(t=a.gdS().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
j.j(0,p.gaL(),A.f([p.gZ().gcU(),p.gZ().gcV()],r))}k=A.j(l,k)
for(t=a.gdm().gu(),s=t.length,q=0;q<s;++q){p=t[q]
k.j(0,p.gaL(),A.f([p.gZ().gd3(),p.gZ().gdd(),p.gZ().gda(),p.gZ().gcJ()],r))}return A.as(["base",o,"region",n,"anchor",m,"positions",j,"bounds",k,"feedback",a.gdC().al(0)],l,u.X)},
$S:104}
A.fA.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.G.a(a)
t=u.f
s=this.a.ac(t.a(a.h(0,"base")))
r=u._
q=u.N
p=A.ag(r.a(a.h(0,"region")),!0,q)
o=A.d0(a.h(0,"anchor"))
n=u.H
m=A.j(q,n)
for(l=t.a(a.h(0,"positions")).gu(),l=l.gn(l);l.k();){k=l.gl()
j=A.t(k.a)
k=k.b
i=J.K(k)
m.j(0,j,new A.b(A.D(i.h(k,0)),A.D(i.h(k,1))))}l=u.z
k=A.j(q,l)
for(t=t.a(a.h(0,"bounds")).gu(),t=t.gn(t);t.k();){j=t.gl()
i=A.t(j.a)
j=j.b
h=J.K(j)
k.j(0,i,new A.m(A.D(h.h(j,0)),A.D(h.h(j,1)),A.D(h.h(j,2)),A.D(h.h(j,3))))}t=A.j2(r.a(a.h(0,"feedback")),q)
l=A.ad(k,q,l)
t=A.i0(t,q)
return new A.aX(s,A.i0(p,q),A.ad(m,q,n),o,l,t)},
$S:105}
A.hY.prototype={
$1(a){return A.D(this.a.h(0,a))},
$S:13};(function aliases(){var t=J.bh.prototype
t.c7=t.q
t=A.B.prototype
t.bk=t.a2
t=A.bt.prototype
t.bj=t.aB})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1,p=hunkHelpers._static_0,o=hunkHelpers.installStaticTearOff
t(J,"m8","l9",20)
s(J.y.prototype,"ga3","A",8)
r(A.ae.prototype,"gbQ","B",8)
t(A,"mt","lg",20)
s(A.b0.prototype,"ga3","A",8)
r(A.bA.prototype,"gbQ","B",8)
s(A.b_.prototype,"ga3","A",8)
q(A,"mw","m_",31)
q(A,"kl","lx",107)
r(A.m.prototype,"gaA","aj",9)
p(A,"mz","lJ",108)
s(A.ay.prototype,"gb4","p",78)
q(A,"mV","lm",39)
o(A,"kp",2,null,["$1$2","$2"],["kr",function(a,b){return A.kr(a,b,u.o)}],38,0)
o(A,"ko",2,null,["$1$2","$2"],["kq",function(a,b){return A.kq(a,b,u.o)}],38,0)
q(A,"iw","kT",39)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.n,null)
r(A.n,[A.iZ,J.dk,A.cB,J.bq,A.i,A.cd,A.G,A.am,A.U,A.i_,A.M,A.cr,A.ac,A.cj,A.T,A.bd,A.bA,A.ce,A.bJ,A.bb,A.i7,A.fQ,A.fM,A.aH,A.a9,A.av,A.ie,A.ir,A.aJ,A.dM,A.ip,A.aK,A.cK,A.dP,A.a4,A.B,A.cO,A.cZ,A.cM,A.dQ,A.d9,A.db,A.ij,A.dK,A.cC,A.ic,A.b5,A.E,A.bC,A.c2,A.b,A.ah,A.m,A.L,A.a6,A.ek,A.fK,A.bz,A.a7,A.ax,A.fj,A.eD,A.cF,A.hl,A.f3,A.bD,A.iV,A.dX,A.dY,A.an,A.a3,A.bt,A.io,A.bM,A.il,A.bL,A.cG,A.dg,A.eI,A.f2,A.hP,A.bk,A.R,A.fk])
r(J.dk,[J.dn,J.ck,J.cm,J.bV,J.bW,J.bu,J.bv])
r(J.cm,[J.bh,J.y,A.bB,A.cv])
r(J.bh,[J.dz,J.bm,J.b7])
s(J.dl,A.cB)
s(J.eY,J.y)
r(J.bu,[J.bU,J.cl])
r(A.i,[A.c3,A.w,A.aq,A.F,A.bI,A.aC])
s(A.br,A.c3)
s(A.cH,A.br)
r(A.G,[A.bs,A.b8,A.cJ,A.dN])
r(A.am,[A.d8,A.ea,A.di,A.d7,A.dH,A.iB,A.iD,A.id,A.fO,A.ih,A.el,A.em,A.en,A.ev,A.ew,A.eq,A.er,A.es,A.et,A.eu,A.ex,A.ed,A.ej,A.ee,A.eh,A.ei,A.eg,A.eC,A.hm,A.eH,A.eQ,A.eR,A.eS,A.eT,A.eU,A.eV,A.f8,A.f9,A.fa,A.fd,A.fb,A.fc,A.ff,A.fg,A.fh,A.fi,A.hq,A.hs,A.hp,A.hy,A.hz,A.hB,A.hG,A.hD,A.hE,A.hN,A.hO,A.hM,A.hC,A.hZ,A.hQ,A.hV,A.hR,A.hS,A.hU,A.i2,A.i3,A.i4,A.i6,A.iN,A.iO,A.iP,A.iQ,A.e_,A.e4,A.e9,A.e0,A.e2,A.e5,A.e6,A.e3,A.dZ,A.e7,A.hh,A.hi,A.hg,A.fX,A.hc,A.hd,A.he,A.fS,A.hj,A.h3,A.h1,A.h_,A.h2,A.ha,A.h5,A.fU,A.iI,A.iJ,A.iK,A.iM,A.eJ,A.eK,A.eM,A.eN,A.hn,A.ho,A.iG,A.iH,A.iR,A.fJ,A.fm,A.fn,A.fo,A.fz,A.fB,A.fC,A.fD,A.fE,A.fF,A.fG,A.fH,A.fp,A.fq,A.fr,A.fs,A.ft,A.fl,A.fI,A.fu,A.fv,A.fw,A.fx,A.fy,A.fA,A.hY])
r(A.d8,[A.eb,A.eZ,A.iC,A.fN,A.fP,A.ik,A.eo,A.ep,A.fL,A.ec,A.ey,A.eA,A.eB,A.ez,A.eF,A.eG,A.eP,A.f5,A.f7,A.fe,A.f6,A.hr,A.ht,A.hv,A.hw,A.hx,A.hF,A.hH,A.hI,A.hJ,A.hK,A.hW,A.hT,A.i5,A.e8,A.e1,A.fY,A.fW,A.fV,A.hb,A.fT,A.fR,A.hk,A.h7,A.h8,A.h9,A.h4,A.ia,A.ib,A.i9,A.iL,A.eL,A.eO])
r(A.U,[A.bx,A.cD,A.dp,A.dJ,A.dD,A.dL,A.cn,A.d5,A.aM,A.cE,A.dI,A.bF,A.da])
r(A.w,[A.q,A.ci,A.I,A.C,A.V,A.bH,A.cN])
r(A.q,[A.Y,A.O,A.X,A.cq,A.dO,A.cI])
s(A.b4,A.aq)
r(A.bd,[A.c4,A.c5])
s(A.S,A.c4)
s(A.cT,A.c5)
s(A.c7,A.bA)
s(A.bG,A.c7)
s(A.cf,A.bG)
s(A.ae,A.ce)
r(A.bb,[A.cg,A.cU,A.d_])
s(A.ch,A.cg)
s(A.aT,A.di)
s(A.cx,A.cD)
r(A.dH,[A.dF,A.bR])
r(A.cv,[A.ds,A.aa])
r(A.aa,[A.cP,A.cR])
s(A.cQ,A.cP)
s(A.bj,A.cQ)
s(A.cS,A.cR)
s(A.cu,A.cS)
r(A.bj,[A.dt,A.cs])
r(A.cu,[A.du,A.ct,A.dv,A.dw,A.dx,A.cw,A.dy])
s(A.c6,A.dL)
s(A.b0,A.cU)
s(A.b_,A.d_)
s(A.dq,A.cn)
s(A.f_,A.d9)
r(A.db,[A.f1,A.f0])
s(A.ii,A.ij)
r(A.aM,[A.cz,A.dh])
r(A.dK,[A.aR,A.bi,A.bS,A.by,A.c0,A.ba])
r(A.a7,[A.aN,A.aO,A.aP,A.aQ,A.aS,A.aG,A.aV,A.aW,A.aX,A.aY,A.aZ])
r(A.d7,[A.ef,A.eE,A.f4,A.hu,A.hL,A.hf,A.h0,A.h6])
r(A.bt,[A.dG,A.bY,A.dA])
s(A.ay,A.B)
t(A.cP,A.B)
t(A.cQ,A.T)
t(A.cR,A.B)
t(A.cS,A.T)
t(A.c7,A.cZ)
t(A.d_,A.dQ)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",h:"double",aj:"num",e:"String",p:"bool",bC:"Null",k:"List",n:"Object",o:"Map",W:"JSObject"},mangledNames:{},types:["p(e)","p(b)","e(L)","m(m)","h(b)","p(a6)","p(L)","c(e,e)","p(n?)","p(m)","c(h,h)","h(b,b)","h(h,ah)","h(e)","c(L)","p(h)","b(b)","h(m)","p(b,b)","c(c,L)","c(@,@)","h(h,b)","E<e,b>(e,b)","k<e>()","h(h,e)","c(c,c)","E<@,@>(e,k<L>)","e(a6)","~(n?,n?)","m(m,m)","p(k<L>)","@(@)","e(e)","p(ax)","p(k<b>)","h(+(b,b))","@(e)","~(h)","0^(0^,0^)<aj>","k<h>(b)","E<e,h>(e,h)","m(o<e,b>)","m(e)","c(L,L)","h(h,m)","c(b,b)","0&()","@(@,e)","h(i<e>)","h()","~()","k<b>(k<b>)","b(h,h)","p(+(c,c))","c(a6)","c(a6,a6)","k<b>(a3)","c(i<a3>)","c(c,a3)","p(b,b,h)","c(o<e,c>)","p(k<b>,m)","b(b,b)","k<m>(h)","k<b>?(ay,bL,p)","k<m>()","cG()","~(@,@)","h(h,h,c)","h(c,p)","bz(e?)","aF(k<c>,c)","h(aF,c)","o<e,b>(aF)","k<e>(e)","b(e,b)","~(p,h,h,h)","c(+(h,h),+(h,h))","~(n?)","L(L)","bC(W)","p(R<a7>)","o<e,n?>(aW)","aW(o<e,n?>)","o<e,n?>(aZ)","aZ(o<e,n?>)","o<e,n?>(aG)","aG(o<e,n?>)","o<e,n?>(aN)","aN(o<e,n?>)","o<e,n?>(aV)","aV(o<e,n?>)","o<e,n?>(aP)","aP(o<e,n?>)","o<e,n?>(aQ)","aQ(o<e,n?>)","o<e,n?>(aS)","aS(o<e,n?>)","k<n>(k<ax>)","k<ax>(n?)","o<e,n?>(aO)","aO(o<e,n?>)","o<e,n?>(aY)","aY(o<e,n?>)","o<e,n?>(aX)","aX(o<e,n?>)","c(c,e)","c(c)","bM()","p(h,h,h,h)","o<e,an>()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.S&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cT&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.lR(v.typeUniverse,JSON.parse('{"b7":"bh","dz":"bh","bm":"bh","n3":"bB","dn":{"p":[],"N":[]},"ck":{"N":[]},"cm":{"W":[]},"bh":{"W":[]},"y":{"k":["1"],"w":["1"],"W":[],"i":["1"],"a8":["1"]},"dl":{"cB":[]},"eY":{"y":["1"],"k":["1"],"w":["1"],"W":[],"i":["1"],"a8":["1"]},"bq":{"Q":["1"]},"bu":{"h":[],"aj":[],"b3":["aj"]},"bU":{"h":[],"c":[],"aj":[],"b3":["aj"],"N":[]},"cl":{"h":[],"aj":[],"b3":["aj"],"N":[]},"bv":{"e":[],"b3":["e"],"a8":["@"],"N":[]},"c3":{"i":["2"]},"cd":{"Q":["2"]},"br":{"c3":["1","2"],"i":["2"],"i.E":"2"},"cH":{"br":["1","2"],"c3":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"bs":{"G":["3","4"],"o":["3","4"],"G.K":"3","G.V":"4"},"bx":{"U":[]},"w":{"i":["1"]},"q":{"w":["1"],"i":["1"]},"Y":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"M":{"Q":["1"]},"aq":{"i":["2"],"i.E":"2"},"b4":{"aq":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"cr":{"Q":["2"]},"O":{"q":["2"],"w":["2"],"i":["2"],"q.E":"2","i.E":"2"},"F":{"i":["1"],"i.E":"1"},"ac":{"Q":["1"]},"ci":{"w":["1"],"i":["1"],"i.E":"1"},"cj":{"Q":["1"]},"X":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"S":{"c4":[],"bd":[]},"cT":{"c5":[],"bd":[]},"cf":{"bG":["1","2"],"c7":["1","2"],"bA":["1","2"],"cZ":["1","2"],"o":["1","2"]},"ce":{"o":["1","2"]},"ae":{"ce":["1","2"],"o":["1","2"]},"bI":{"i":["1"],"i.E":"1"},"bJ":{"Q":["1"]},"cg":{"bb":["1"],"bE":["1"],"w":["1"],"i":["1"]},"ch":{"cg":["1"],"bb":["1"],"bE":["1"],"w":["1"],"i":["1"]},"di":{"am":[],"b6":[]},"aT":{"am":[],"b6":[]},"cx":{"U":[]},"dp":{"U":[]},"dJ":{"U":[]},"am":{"b6":[]},"d7":{"am":[],"b6":[]},"d8":{"am":[],"b6":[]},"dH":{"am":[],"b6":[]},"dF":{"am":[],"b6":[]},"bR":{"am":[],"b6":[]},"dD":{"U":[]},"b8":{"G":["1","2"],"jJ":["1","2"],"o":["1","2"],"G.K":"1","G.V":"2"},"I":{"w":["1"],"i":["1"],"i.E":"1"},"aH":{"Q":["1"]},"C":{"w":["1"],"i":["1"],"i.E":"1"},"a9":{"Q":["1"]},"V":{"w":["E<1,2>"],"i":["E<1,2>"],"i.E":"E<1,2>"},"av":{"Q":["E<1,2>"]},"c4":{"bd":[]},"c5":{"bd":[]},"bB":{"W":[],"N":[]},"cv":{"W":[]},"ds":{"W":[],"N":[]},"aa":{"au":["1"],"W":[],"a8":["1"]},"bj":{"B":["h"],"aa":["h"],"k":["h"],"au":["h"],"w":["h"],"W":[],"a8":["h"],"i":["h"],"T":["h"]},"cu":{"B":["c"],"aa":["c"],"k":["c"],"au":["c"],"w":["c"],"W":[],"a8":["c"],"i":["c"],"T":["c"]},"dt":{"bj":[],"B":["h"],"aa":["h"],"k":["h"],"au":["h"],"w":["h"],"W":[],"a8":["h"],"i":["h"],"T":["h"],"N":[],"B.E":"h","T.E":"h"},"cs":{"bj":[],"aF":[],"B":["h"],"aa":["h"],"k":["h"],"au":["h"],"w":["h"],"W":[],"a8":["h"],"i":["h"],"T":["h"],"N":[],"B.E":"h","T.E":"h"},"du":{"B":["c"],"aa":["c"],"k":["c"],"au":["c"],"w":["c"],"W":[],"a8":["c"],"i":["c"],"T":["c"],"N":[],"B.E":"c","T.E":"c"},"ct":{"dj":[],"B":["c"],"aa":["c"],"k":["c"],"au":["c"],"w":["c"],"W":[],"a8":["c"],"i":["c"],"T":["c"],"N":[],"B.E":"c","T.E":"c"},"dv":{"B":["c"],"aa":["c"],"k":["c"],"au":["c"],"w":["c"],"W":[],"a8":["c"],"i":["c"],"T":["c"],"N":[],"B.E":"c","T.E":"c"},"dw":{"B":["c"],"aa":["c"],"k":["c"],"au":["c"],"w":["c"],"W":[],"a8":["c"],"i":["c"],"T":["c"],"N":[],"B.E":"c","T.E":"c"},"dx":{"B":["c"],"aa":["c"],"k":["c"],"au":["c"],"w":["c"],"W":[],"a8":["c"],"i":["c"],"T":["c"],"N":[],"B.E":"c","T.E":"c"},"cw":{"B":["c"],"aa":["c"],"k":["c"],"au":["c"],"w":["c"],"W":[],"a8":["c"],"i":["c"],"T":["c"],"N":[],"B.E":"c","T.E":"c"},"dy":{"j8":[],"B":["c"],"aa":["c"],"k":["c"],"au":["c"],"w":["c"],"W":[],"a8":["c"],"i":["c"],"T":["c"],"N":[],"B.E":"c","T.E":"c"},"dL":{"U":[]},"c6":{"U":[]},"aK":{"Q":["1"]},"aC":{"i":["1"],"i.E":"1"},"cJ":{"G":["1","2"],"l1":["1","2"],"o":["1","2"],"G.K":"1","G.V":"2"},"bH":{"w":["1"],"i":["1"],"i.E":"1"},"cK":{"Q":["1"]},"b0":{"bb":["1"],"jL":["1"],"bE":["1"],"w":["1"],"i":["1"]},"a4":{"Q":["1"]},"B":{"k":["1"],"w":["1"],"i":["1"]},"G":{"o":["1","2"]},"cN":{"w":["2"],"i":["2"],"i.E":"2"},"cO":{"Q":["2"]},"bA":{"o":["1","2"]},"bG":{"c7":["1","2"],"bA":["1","2"],"cZ":["1","2"],"o":["1","2"]},"cq":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"cM":{"Q":["1"]},"bb":{"bE":["1"],"w":["1"],"i":["1"]},"cU":{"bb":["1"],"bE":["1"],"w":["1"],"i":["1"]},"b_":{"bb":["1"],"dQ":["1"],"bE":["1"],"w":["1"],"i":["1"]},"dN":{"G":["e","@"],"o":["e","@"],"G.K":"e","G.V":"@"},"dO":{"q":["e"],"w":["e"],"i":["e"],"q.E":"e","i.E":"e"},"cn":{"U":[]},"dq":{"U":[]},"h":{"aj":[],"b3":["aj"]},"c":{"aj":[],"b3":["aj"]},"k":{"w":["1"],"i":["1"]},"aj":{"b3":["aj"]},"bE":{"w":["1"],"i":["1"]},"e":{"b3":["e"]},"dK":{"bT":[]},"d5":{"U":[]},"cD":{"U":[]},"aM":{"U":[]},"cz":{"U":[]},"dh":{"U":[]},"cE":{"U":[]},"dI":{"U":[]},"bF":{"U":[]},"da":{"U":[]},"cC":{"U":[]},"cI":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"c2":{"lt":[]},"aR":{"bT":[]},"bi":{"bT":[]},"aN":{"a7":[]},"bS":{"bT":[]},"aO":{"a7":[]},"aP":{"a7":[]},"aQ":{"a7":[]},"aS":{"a7":[]},"by":{"bT":[]},"aG":{"a7":[]},"aV":{"a7":[]},"aW":{"a7":[]},"aX":{"a7":[]},"c0":{"bT":[]},"aY":{"a7":[]},"aZ":{"a7":[]},"ba":{"bT":[]},"dG":{"bt":[]},"bY":{"bt":[]},"ay":{"B":["k<b>"],"k":["k<b>"],"w":["k<b>"],"i":["k<b>"],"B.E":"k<b>"},"dA":{"bt":[]},"l4":{"k":["c"],"w":["c"],"i":["c"]},"j8":{"k":["c"],"w":["c"],"i":["c"]},"lw":{"k":["c"],"w":["c"],"i":["c"]},"l3":{"k":["c"],"w":["c"],"i":["c"]},"lu":{"k":["c"],"w":["c"],"i":["c"]},"dj":{"k":["c"],"w":["c"],"i":["c"]},"lv":{"k":["c"],"w":["c"],"i":["c"]},"l0":{"k":["h"],"w":["h"],"i":["h"]},"aF":{"k":["h"],"w":["h"],"i":["h"]}}'))
A.lQ(v.typeUniverse,JSON.parse('{"aa":1,"cU":1,"d_":1,"d9":2,"db":2}'))
var u=(function rtii(){var t=A.ai
return{v:t("ax"),bA:t("aN"),c:t("b3<@>"),fS:t("aO"),p:t("L"),R:t("a6"),bj:t("a7"),M:t("a3"),k:t("an"),d:t("w<@>"),bU:t("U"),gN:t("aF"),cz:t("aP"),a:t("b6"),gV:t("aQ"),e:t("aR"),cC:t("dg"),aH:t("aS"),F:t("aT<h>"),J:t("aT<c>"),cS:t("i<a3>"),B:t("i<k<b>>"),cs:t("i<e>"),bM:t("i<h>"),U:t("i<@>"),hb:t("i<c>"),fW:t("y<ax>"),b:t("y<L>"),l:t("y<a6>"),O:t("y<dj>"),t:t("y<k<b>>"),fn:t("y<k<m>>"),gE:t("y<k<e>>"),gy:t("y<k<h>>"),d2:t("y<E<e,b>>"),e3:t("y<n>"),g:t("y<b>"),eZ:t("y<+(e,e)>"),aK:t("y<+(e,c)>"),fD:t("y<+(h,h)>"),ce:t("y<+(c,c)>"),cb:t("y<+(e,e,h)>"),T:t("y<m>"),D:t("y<bk>"),dN:t("y<ah>"),s:t("y<e>"),gf:t("y<cF>"),n:t("y<h>"),gn:t("y<@>"),Z:t("y<c>"),aP:t("a8<@>"),u:t("ck"),m:t("W"),cj:t("b7"),aU:t("au<@>"),dU:t("aG"),ea:t("R<aN>"),fb:t("R<aO>"),h1:t("R<a7>"),bd:t("R<aP>"),cy:t("R<aQ>"),ar:t("R<aS>"),g9:t("R<aG>"),h8:t("R<aV>"),gF:t("R<aW>"),fT:t("R<aX>"),bq:t("R<aY>"),gD:t("R<aZ>"),e2:t("bz"),ej:t("bi"),ha:t("cq<e>"),et:t("k<ax>"),j:t("k<L>"),a1:t("k<a6>"),dg:t("k<dj>"),w:t("k<k<b>>"),I:t("k<k<h>>"),fN:t("k<E<e,b>>"),i:t("k<b>"),q:t("k<m>"),cm:t("k<m>()"),dx:t("k<ah>"),dy:t("k<e>"),r:t("k<h>"),_:t("k<@>"),L:t("k<c>"),au:t("E<e,b>"),fm:t("E<e,h>"),bz:t("E<@,@>"),aB:t("o<e,a3>"),x:t("o<e,an>"),h6:t("o<e,n>"),fK:t("o<e,b>"),fv:t("o<e,m>"),a0:t("o<e,h>"),g6:t("o<e,c>"),f:t("o<@,@>"),G:t("o<e,n?>"),d4:t("bj"),P:t("bC"),K:t("n"),H:t("b"),fu:t("bY"),f0:t("ba"),c5:t("aV"),gT:t("n4"),bQ:t("+()"),E:t("+(b,b)"),b7:t("+(m,aR)"),d6:t("+(m,m)"),fz:t("+(e,e)"),a6:t("+(h,h)"),dL:t("+(c,c)"),z:t("m"),aA:t("aW"),bf:t("aX"),gx:t("X<b>"),bJ:t("X<e>"),bk:t("aY"),W:t("bD"),C:t("bE<e>"),Y:t("ah"),N:t("e"),g2:t("aZ"),dm:t("N"),ak:t("bm"),h:t("b_<e>"),fZ:t("bM"),cA:t("aC<k<b>>"),d9:t("aC<+(aF,c)>"),bn:t("aC<+(c,c)>"),y:t("p"),bB:t("p(e)"),V:t("h"),A:t("@"),S:t("c"),gs:t("aF?"),eH:t("jD<bC>?"),an:t("W?"),f_:t("k<b>?"),bE:t("k<@>?"),fF:t("o<@,@>?"),X:t("n?"),dk:t("e?"),Q:t("dP?"),ca:t("bM?"),fQ:t("p?"),cD:t("h?"),gt:t("c?"),cg:t("aj?"),o:t("aj"),fH:t("~(e,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.aa=J.dk.prototype
B.a=J.y.prototype
B.b=J.bU.prototype
B.d=J.bu.prototype
B.k=J.bv.prototype
B.ab=J.b7.prototype
B.ac=J.cm.prototype
B.f=A.cs.prototype
B.y=A.ct.prototype
B.Q=J.dz.prototype
B.B=J.bm.prototype
B.C=new A.aT(A.ko(),u.F)
B.V=new A.aT(A.ko(),u.J)
B.o=new A.aT(A.kp(),u.F)
B.D=new A.aT(A.kp(),u.J)
B.W=new A.aN()
B.X=new A.cj(A.ai("cj<0&>"))
B.E=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.Y=function() {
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
B.a2=function(getTagFallback) {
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
B.Z=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.a1=function(hooks) {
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
B.a0=function(hooks) {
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
B.a_=function(hooks) {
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

B.u=new A.f_()
B.i=new A.i_()
B.q=new A.bS(0,"horizontal")
B.a4=new A.b5("Non-finite branch point")
B.a5=new A.b5("Invalid branch rectangle")
B.a6=new A.b5("Unsupported routing protocol")
B.a7=new A.b5("Unsupported branch protocol")
B.a8=new A.b5("Invalid route rectangle")
B.a9=new A.b5("Non-finite route point")
B.c=new A.aR(0,"topToBottom")
B.G=new A.aR(1,"leftToRight")
B.e=new A.aR(2,"bottomToTop")
B.H=new A.aR(3,"rightToLeft")
B.ad=new A.f0(null)
B.ae=new A.f1(null)
B.I=new A.by(0,"sources")
B.J=new A.by(1,"sinks")
B.K=new A.by(2,"compact")
B.n={}
B.O=new A.ae(B.n,[],A.ai("ae<e,c>"))
B.af=new A.aG(4,1e4,2e4,B.K,B.O)
B.ai=new A.bi(0.5,1,"center")
B.ag=new A.bi(0,0,"start")
B.ah=new A.bi(1,2,"end")
B.aj=t([B.ag,B.ai,B.ah],A.ai("y<bi>"))
B.a3=new A.bS(1,"vertical")
B.v=t([B.q,B.a3],A.ai("y<bS>"))
B.ak=t([0.5,1,1.5,2,3,4],u.n)
B.R=new A.ba(0,"left")
B.t=new A.ba(1,"right")
B.S=new A.ba(2,"top")
B.A=new A.ba(3,"bottom")
B.L=t([B.R,B.t,B.S,B.A],A.ai("y<ba>"))
B.M=t([B.I,B.J,B.K],A.ai("y<by>"))
B.aJ=t([],u.b)
B.x=t([],u.l)
B.am=t([],u.O)
B.p=t([],u.t)
B.h=t([],u.g)
B.w=t([],u.T)
B.al=t([],u.dN)
B.m=t([],u.s)
B.an=t(["Spouse groups introduce feedback ancestry between groups."],u.s)
B.ao=t([!0,!1],A.ai("y<p>"))
B.r=t([B.c,B.G,B.e,B.H],A.ai("y<aR>"))
B.aw=new A.c0(0,"report")
B.U=new A.c0(1,"reject")
B.N=t([B.aw,B.U],A.ai("y<c0>"))
B.ap=t([1,1.15,1.35,1/0],u.n)
B.aK=new A.ae(B.n,[],A.ai("ae<e,k<ah>>"))
B.aq=new A.ae(B.n,[],A.ai("ae<e,b>"))
B.l=new A.ae(B.n,[],A.ai("ae<e,m>"))
B.aL=new A.ae(B.n,[],A.ai("ae<e,bD>"))
B.z=new A.b(0,0)
B.ar=new A.b(0,1)
B.as=new A.b(0,-1)
B.at=new A.b(1,0)
B.au=new A.b(-1,0)
B.P=new A.bY(16,12e3,24,80,8,12,120,12,32,null,B.t,!0,!0,2,32,400,4096)
B.T=new A.m(0,0,0,0)
B.av=new A.bD(0,0,0,0)
B.j=new A.ch(B.n,0,A.ai("ch<e>"))
B.ax=A.aL("mZ")
B.ay=A.aL("n_")
B.az=A.aL("l0")
B.aA=A.aL("aF")
B.aB=A.aL("l3")
B.aC=A.aL("dj")
B.aD=A.aL("l4")
B.aE=A.aL("n")
B.aF=A.aL("lu")
B.aG=A.aL("lv")
B.aH=A.aL("lw")
B.aI=A.aL("j8")})();(function staticFields(){$.ig=null
$.aw=A.f([],u.e3)
$.jO=null
$.jz=null
$.jy=null
$.km=null
$.kj=null
$.ku=null
$.iy=null
$.iE=null
$.jo=null
$.im=A.f([],A.ai("y<k<n>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"n1","kx",()=>A.iz("_$dart_dartClosure"))
t($,"n0","jt",()=>A.iz("_$dart_dartClosure_dartJSInterop"))
t($,"ng","kJ",()=>A.f([new J.dl()],A.ai("y<cB>")))
t($,"n5","kz",()=>A.bc(A.i8({
toString:function(){return"$receiver$"}})))
t($,"n6","kA",()=>A.bc(A.i8({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"n7","kB",()=>A.bc(A.i8(null)))
t($,"n8","kC",()=>A.bc(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"nb","kF",()=>A.bc(A.i8(void 0)))
t($,"nc","kG",()=>A.bc(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"na","kE",()=>A.bc(A.jS(null)))
t($,"n9","kD",()=>A.bc(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"ne","kI",()=>A.bc(A.jS(void 0)))
t($,"nd","kH",()=>A.bc(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"nf","iS",()=>A.ks(B.aE))
t($,"n2","ky",()=>A.le())})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bB,SharedArrayBuffer:A.bB,ArrayBufferView:A.cv,DataView:A.ds,Float32Array:A.dt,Float64Array:A.cs,Int16Array:A.du,Int32Array:A.ct,Int8Array:A.dv,Uint16Array:A.dw,Uint32Array:A.dx,Uint8ClampedArray:A.cw,CanvasPixelArray:A.cw,Uint8Array:A.dy})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aa.$nativeSuperclassTag="ArrayBufferView"
A.cP.$nativeSuperclassTag="ArrayBufferView"
A.cQ.$nativeSuperclassTag="ArrayBufferView"
A.bj.$nativeSuperclassTag="ArrayBufferView"
A.cR.$nativeSuperclassTag="ArrayBufferView"
A.cS.$nativeSuperclassTag="ArrayBufferView"
A.cu.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.mQ
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=diagram_worker.js.map

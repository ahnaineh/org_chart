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
if(a[b]!==t){A.mt(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.j3(b)
return new t(c,this)}:function(){if(t===null)t=A.j3(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.j3(a).prototype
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
j7(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ih(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.j5==null){A.mh()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.e(A.jA("Return interceptor for "+A.H(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.hX
if(p==null)p=$.hX=A.ig(o)
q=r[p]}if(q!=null)return q
q=A.ml(a)
if(q!=null)return q
if(typeof a=="function")return B.aa
t=Object.getPrototypeOf(a)
if(t==null)return B.Q
if(t===Object.prototype)return B.Q
if(typeof r=="function"){p=$.hX
if(p==null)p=$.hX=A.ig(o)
Object.defineProperty(r,p,{value:B.B,enumerable:false,writable:true,configurable:true})
return B.B}return B.B},
jo(a,b){if(a<0||a>4294967295)throw A.e(A.bi(a,0,4294967295,"length",null))
return J.kL(new Array(a),b)},
iG(a,b){if(a<0)throw A.e(A.z("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.i("y<0>"))},
db(a,b){if(a<0)throw A.e(A.z("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.i("y<0>"))},
kL(a,b){var t=A.f(a,b.i("y<0>"))
t.$flags=1
return t},
kM(a,b){var t=u.c
return J.iB(t.a(a),t.a(b))},
bH(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.ce.prototype
return J.dd.prototype}if(typeof a=="string")return J.br.prototype
if(a==null)return J.cf.prototype
if(typeof a=="boolean")return J.dc.prototype
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b4.prototype
if(typeof a=="symbol")return J.bP.prototype
if(typeof a=="bigint")return J.bO.prototype
return a}if(a instanceof A.m)return a
return J.ih(a)},
M(a){if(typeof a=="string")return J.br.prototype
if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b4.prototype
if(typeof a=="symbol")return J.bP.prototype
if(typeof a=="bigint")return J.bO.prototype
return a}if(a instanceof A.m)return a
return J.ih(a)},
a8(a){if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b4.prototype
if(typeof a=="symbol")return J.bP.prototype
if(typeof a=="bigint")return J.bO.prototype
return a}if(a instanceof A.m)return a
return J.ih(a)},
mc(a){if(typeof a=="number")return J.bN.prototype
if(typeof a=="string")return J.br.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.bX.prototype
return a},
md(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.b4.prototype
if(typeof a=="symbol")return J.bP.prototype
if(typeof a=="bigint")return J.bO.prototype
return a}if(a instanceof A.m)return a
return J.ih(a)},
a3(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bH(a).M(a,b)},
c5(a,b){return J.a8(a).p(a,b)},
kp(a,b,c){return J.md(a).bD(a,b,c)},
iB(a,b){return J.mc(a).H(a,b)},
jb(a,b){return J.a8(a).F(a,b)},
jc(a,b,c,d){return J.a8(a).T(a,b,c,d)},
kq(a,b){return J.a8(a).L(a,b)},
kr(a){return J.a8(a).gD(a)},
av(a){return J.bH(a).gJ(a)},
cU(a){return J.M(a).gv(a)},
ks(a){return J.a8(a).gal(a)},
x(a){return J.a8(a).gn(a)},
ah(a){return J.M(a).gm(a)},
jd(a){return J.a8(a).gbQ(a)},
kt(a){return J.bH(a).gK(a)},
aY(a,b,c){return J.a8(a).a3(a,b,c)},
bd(a){return J.bH(a).q(a)},
d9:function d9(){},
dc:function dc(){},
cf:function cf(){},
cg:function cg(){},
be:function be(){},
dp:function dp(){},
bX:function bX(){},
b4:function b4(){},
bO:function bO(){},
bP:function bP(){},
y:function y(a){this.$ti=a},
da:function da(){},
eR:function eR(a){this.$ti=a},
bn:function bn(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bN:function bN(){},
ce:function ce(){},
dd:function dd(){},
br:function br(){}},A={iH:function iH(){},
ji(a,b,c){if(u.d.b(a))return new A.cz(a,b.i("@<0>").C(c).i("cz<1,2>"))
return new A.bo(a,b.i("@<0>").C(c).i("bo<1,2>"))},
kO(a){return new A.bQ("Field '"+a+"' has not been initialized.")},
kN(a){return new A.bQ("Field '"+a+"' has already been initialized.")},
bj(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
iR(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
j0(a,b,c){return a},
j6(a){var t,s
for(t=$.au.length,s=0;s<t;++s)if(a===$.au[s])return!0
return!1},
iQ(a,b,c,d){A.bT(b,"start")
if(c!=null){A.bT(c,"end")
if(b>c)A.aX(A.bi(b,0,c,"start",null))}return new A.a0(a,b,c,d.i("a0<0>"))},
b6(a,b,c,d){if(u.d.b(a))return new A.b0(a,b,c.i("@<0>").C(d).i("b0<1,2>"))
return new A.ao(a,b,c.i("@<0>").C(d).i("ao<1,2>"))},
ak(){return new A.bB("No element")},
kI(){return new A.bB("Too many elements")},
jm(){return new A.bB("Too few elements")},
dw(a,b,c,d,e){if(c-b<=32)A.l3(a,b,c,d,e)
else A.l2(a,b,c,d,e)},
l3(a,b,c,d,e){var t,s,r,q,p,o
for(t=b+1,s=J.M(a);t<=c;++t){r=s.h(a,t)
q=t
for(;;){if(q>b){p=d.$2(s.h(a,q-1),r)
if(typeof p!=="number")return p.a0()
p=p>0}else p=!1
if(!p)break
o=q-1
s.j(a,q,s.h(a,o))
q=o}s.j(a,q,r)}},
l2(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k=B.b.S(a4-a3+1,6),j=a3+k,i=a4-k,h=B.b.S(a3+a4,2),g=h-k,f=h+k,e=J.M(a2),d=e.h(a2,j),c=e.h(a2,g),b=e.h(a2,h),a=e.h(a2,f),a0=e.h(a2,i),a1=a5.$2(d,c)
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
q=J.a3(a5.$2(c,a),0)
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
A.dw(a2,a3,s-2,a5,a6)
A.dw(a2,r+2,a4,a5,a6)
if(q)return
if(s<j&&r>i){while(J.a3(a5.$2(e.h(a2,s),c),0))++s
while(J.a3(a5.$2(e.h(a2,r),a),0))--r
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
break}}A.dw(a2,s,r,a5,a6)}else A.dw(a2,s,r,a5,a6)},
bY:function bY(){},
c7:function c7(a,b){this.a=a
this.$ti=b},
bo:function bo(a,b){this.a=a
this.$ti=b},
cz:function cz(a,b){this.a=a
this.$ti=b},
bp:function bp(a,b){this.a=a
this.$ti=b},
e4:function e4(a,b){this.a=a
this.b=b},
e3:function e3(a){this.a=a},
bQ:function bQ(a){this.a=a},
hJ:function hJ(){},
w:function w(){},
q:function q(){},
a0:function a0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
K:function K(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ao:function ao(a,b,c){this.a=a
this.b=b
this.$ti=c},
b0:function b0(a,b,c){this.a=a
this.b=b
this.$ti=c},
cl:function cl(a,b,c){var _=this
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
cc:function cc(a){this.$ti=a},
cd:function cd(a){this.$ti=a},
T:function T(){},
U:function U(a,b){this.a=a
this.$ti=b},
ad(a,b,c){var t,s,r,q,p,o,n,m=A.am(a.gE(),!0,b),l=m.length,k=0
for(;;){if(!(k<l)){t=!0
break}s=m[k]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++k}if(t){r={}
for(q=0,k=0;k<m.length;m.length===l||(0,A.v)(m),++k,q=p){s=m[k]
c.a(a.h(0,s))
p=q+1
r[s]=q}o=A.am(a.gI(),!0,c)
n=new A.ae(r,o,b.i("@<0>").C(c).i("ae<1,2>"))
n.$keys=m
return n}return new A.c9(A.iK(a,b,c),b.i("@<0>").C(c).i("c9<1,2>"))},
kD(){throw A.e(A.ay("Cannot modify unmodifiable Map"))},
kE(){throw A.e(A.ay("Cannot modify constant Set"))},
kb(a){var t=A.ka(a)
if(t!=null)return t
return"minified:"+a},
mP(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
H(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.bd(a)
return t},
dr(a){var t,s=$.jv
if(s==null)s=$.jv=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
ds(a){var t,s,r,q
if(a instanceof A.m)return A.ap(A.a2(a),null)
t=J.bH(a)
if(t===B.a9||t===B.ab||u.ak.b(a)){s=B.E(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.ap(A.a2(a),null)},
jw(a){var t,s,r
if(a==null||typeof a=="number"||A.iY(a))return J.bd(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ai)return a.q(0)
if(a instanceof A.ba)return a.bA(!0)
t=$.ko()
for(s=0;s<1;++s){r=t[s].d0(a)
if(r!=null)return r}return"Instance of '"+A.ds(a)+"'"},
ab(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.aZ(t,10)|55296)>>>0,t&1023|56320)}throw A.e(A.bi(a,0,1114111,null,null))},
bm(a){throw A.e(A.k_(a))},
a(a,b){if(a==null)J.ah(a)
throw A.e(A.dN(a,b))},
dN(a,b){var t,s="index"
if(!A.jV(b))return new A.aZ(!0,b,s,null)
t=A.A(J.ah(a))
if(b<0||b>=t)return A.eP(b,t,a,null,s)
return A.kX(b,s)},
k_(a){return new A.aZ(!0,a,null,null)},
j1(a){return a},
e(a){return A.a_(a,new Error())},
a_(a,b){var t
if(a==null)a=new A.cw()
b.dartException=a
t=A.mu
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
mu(){return J.bd(this.dartException)},
aX(a,b){throw A.a_(a,b==null?new Error():b)},
G(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.aX(A.lB(a,b,c),t)},
lB(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.cx("'"+t+"': Cannot "+p+" "+m+l+o)},
v(a){throw A.e(A.R(a))},
b9(a){var t,s,r,q,p,o
a=A.mp(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.f([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.hQ(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
hR(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
jz(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
iI(a,b){var t=b==null,s=t?null:b.method
return new A.de(a,s,t?null:b.receiver)},
j9(a){if(a==null)return new A.fI(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bJ(a,a.dartException)
return A.m2(a)},
bJ(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
m2(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.aZ(s,16)&8191)===10)switch(r){case 438:return A.bJ(a,A.iI(A.H(t)+" (Error "+r+")",null))
case 445:case 5007:A.H(t)
return A.bJ(a,new A.cr())}}if(a instanceof TypeError){q=$.ke()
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
if(h!=null)return A.bJ(a,A.iI(A.r(t),h))
else{h=p.a4(t)
if(h!=null){h.method="call"
return A.bJ(a,A.iI(A.r(t),h))}else if(o.a4(t)!=null||n.a4(t)!=null||m.a4(t)!=null||l.a4(t)!=null||k.a4(t)!=null||n.a4(t)!=null||j.a4(t)!=null||i.a4(t)!=null){A.r(t)
return A.bJ(a,new A.cr())}}return A.bJ(a,new A.dB(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.cv()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.bJ(a,new A.aZ(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.cv()
return a},
k7(a){if(a==null)return J.av(a)
if(typeof a=="object")return A.dr(a)
return J.av(a)},
ma(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.j(0,a[t],a[s])}return b},
mb(a,b){var t,s=a.length
for(t=0;t<s;++t)b.p(0,a[t])
return b},
lK(a,b,c,d,e,f){u.a.a(a)
switch(A.A(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.hW("Unsupported number of arguments for wrapped closure"))},
m4(a,b){var t=a.$identity
if(!!t)return t
t=A.m5(a,b)
a.$identity=t
return t},
m5(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.lK)},
kC(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.dx().constructor.prototype):Object.create(new A.bK(null,null).constructor.prototype)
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
switch(b?-1:a){case 0:throw A.e(new A.dv("Intercepted function with no arguments."))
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
j3(a){return A.kC(a)},
ku(a,b){return A.cN(v.typeUniverse,A.a2(a.a),b)},
jh(a){return a.a},
kv(a){return a.b},
je(a){var t,s,r,q=new A.bK("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.e(A.z("Field name "+a+" not found.",null))},
ig(a){return v.getIsolateTag(a)},
mO(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
ml(a){var t,s,r,q,p,o=A.r($.k1.$1(a)),n=$.ie[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.il[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.cQ($.jZ.$2(a,o))
if(r!=null){n=$.ie[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.il[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.im(t)
$.ie[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.il[o]=t
return t}if(q==="-"){p=A.im(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.k8(a,t)
if(q==="*")throw A.e(A.jA(o))
if(v.leafTags[o]===true){p=A.im(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.k8(a,t)},
k8(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.j7(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
im(a){return J.j7(a,!1,null,!!a.$ias)},
mn(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.im(t)
else return J.j7(t,c,null,null)},
mh(){if(!0===$.j5)return
$.j5=!0
A.mi()},
mi(){var t,s,r,q,p,o,n,m
$.ie=Object.create(null)
$.il=Object.create(null)
A.mg()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.k9.$1(p)
if(o!=null){n=A.mn(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
mg(){var t,s,r,q,p,o,n=B.X()
n=A.c3(B.Y,A.c3(B.Z,A.c3(B.F,A.c3(B.F,A.c3(B.a_,A.c3(B.a0,A.c3(B.a1(B.E),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.k1=new A.ii(q)
$.jZ=new A.ij(p)
$.k9=new A.ik(o)},
c3(a,b){return a(b)||b},
m7(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
mp(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
Q:function Q(a,b){this.a=a
this.b=b},
cI:function cI(a,b,c){this.a=a
this.b=b
this.c=c},
c9:function c9(a,b){this.a=a
this.$ti=b},
c8:function c8(){},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
bD:function bD(a,b){this.a=a
this.$ti=b},
bE:function bE(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ca:function ca(){},
cb:function cb(a,b,c){this.a=a
this.b=b
this.$ti=c},
d7:function d7(){},
aN:function aN(a,b){this.a=a
this.$ti=b},
cu:function cu(){},
hQ:function hQ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cr:function cr(){},
de:function de(a,b,c){this.a=a
this.b=b
this.c=c},
dB:function dB(a){this.a=a},
fI:function fI(a){this.a=a},
ai:function ai(){},
cX:function cX(){},
cY:function cY(){},
dz:function dz(){},
dx:function dx(){},
bK:function bK(a,b){this.a=a
this.b=b},
dv:function dv(a){this.a=a},
b5:function b5(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eS:function eS(a){this.a=a},
fE:function fE(a,b){this.a=a
this.b=b
this.c=null},
N:function N(a,b){this.a=a
this.$ti=b},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
C:function C(a,b){this.a=a
this.$ti=b},
aa:function aa(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
W:function W(a,b){this.a=a
this.$ti=b},
at:function at(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ii:function ii(a){this.a=a},
ij:function ij(a){this.a=a},
ik:function ik(a){this.a=a},
ba:function ba(){},
bZ:function bZ(){},
c_:function c_(){},
cR(a){var t,s,r
if(u.aP.b(a))return a
t=J.M(a)
s=A.al(t.gm(a),null,!1,u.A)
for(r=0;r<t.gm(a);++r)B.a.j(s,r,t.h(a,r))
return s},
kV(a,b,c){return new Float64Array(a,b,c)},
bb(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.dN(b,a))},
bw:function bw(){},
cp:function cp(){},
i6:function i6(a){this.a=a},
dh:function dh(){},
a7:function a7(){},
bh:function bh(){},
co:function co(){},
di:function di(){},
cm:function cm(){},
dj:function dj(){},
cn:function cn(){},
dk:function dk(){},
dl:function dl(){},
dm:function dm(){},
cq:function cq(){},
dn:function dn(){},
cE:function cE(){},
cF:function cF(){},
cG:function cG(){},
cH:function cH(){},
iP(a,b){var t=b.c
return t==null?b.c=A.cL(a,"jk",[b.x]):t},
jx(a){var t=a.w
if(t===6||t===7)return A.jx(a.x)
return t===11||t===12},
l0(a){return a.as},
aq(a){return A.i5(v.typeUniverse,a,!1)},
mk(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.bl(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
bl(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bl(a0,t,a2,a3)
if(s===t)return a1
return A.jL(a0,s,!0)
case 7:t=a1.x
s=A.bl(a0,t,a2,a3)
if(s===t)return a1
return A.jK(a0,s,!0)
case 8:r=a1.y
q=A.c2(a0,r,a2,a3)
if(q===r)return a1
return A.cL(a0,a1.x,q)
case 9:p=a1.x
o=A.bl(a0,p,a2,a3)
n=a1.y
m=A.c2(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.iU(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.c2(a0,k,a2,a3)
if(j===k)return a1
return A.jM(a0,l,j)
case 11:i=a1.x
h=A.bl(a0,i,a2,a3)
g=a1.y
f=A.m_(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.jJ(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.c2(a0,e,a2,a3)
p=a1.x
o=A.bl(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.iV(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.e(A.cW("Attempted to substitute unexpected RTI kind "+a))}},
c2(a,b,c,d){var t,s,r,q,p=b.length,o=A.i7(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bl(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
m0(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.i7(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bl(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
m_(a,b,c,d){var t,s=b.a,r=A.c2(a,s,c,d),q=b.b,p=A.c2(a,q,c,d),o=b.c,n=A.m0(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.dE()
t.a=r
t.b=p
t.c=n
return t},
f(a,b){a[v.arrayRti]=b
return a},
id(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.mf(t)
return a.$S()}return null},
mj(a,b){var t
if(A.jx(b))if(a instanceof A.ai){t=A.id(a)
if(t!=null)return t}return A.a2(a)},
a2(a){if(a instanceof A.m)return A.n(a)
if(Array.isArray(a))return A.u(a)
return A.iX(J.bH(a))},
u(a){var t=a[v.arrayRti],s=u.gn
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
n(a){var t=a.$ti
return t!=null?t:A.iX(a)},
iX(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.lI(a,t)},
lI(a,b){var t=a instanceof A.ai?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.ls(v.typeUniverse,t.name)
b.$ccache=s
return s},
mf(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.i5(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
me(a){return A.bc(A.n(a))},
j4(a){var t=A.id(a)
return A.bc(t==null?A.a2(a):t)},
j_(a){var t
if(a instanceof A.ba)return A.m8(a.$r,a.aT())
t=a instanceof A.ai?A.id(a):null
if(t!=null)return t
if(u.dm.b(a))return J.kt(a).a
if(Array.isArray(a))return A.u(a)
return A.a2(a)},
bc(a){var t=a.r
return t==null?a.r=new A.i4(a):t},
m8(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.a(r,0)
t=A.cN(v.typeUniverse,A.j_(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.jO(v.typeUniverse,t,A.j_(r[s]))}return A.cN(v.typeUniverse,t,a)},
aG(a){return A.bc(A.i5(v.typeUniverse,a,!1))},
lH(a){var t=this
t.b=A.lZ(t)
return t.b(a)},
lZ(a){var t,s,r,q,p
if(a===u.K)return A.lQ
if(A.bI(a))return A.lU
t=a.w
if(t===6)return A.lF
if(t===1)return A.jX
if(t===7)return A.lL
s=A.lY(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.bI)){a.f="$i"+r
if(r==="k")return A.lO
if(a===u.m)return A.lN
return A.lT}}else if(t===10){q=A.m7(a.x,a.y)
p=q==null?A.jX:q
return p==null?A.jR(p):p}return A.lD},
lY(a){if(a.w===8){if(a===u.S)return A.jV
if(a===u.V||a===u.o)return A.lP
if(a===u.N)return A.lS
if(a===u.y)return A.iY}return null},
lG(a){var t=this,s=A.lC
if(A.bI(t))s=A.ly
else if(t===u.K)s=A.jR
else if(A.c4(t)){s=A.lE
if(t===u.gt)s=A.iW
else if(t===u.dk)s=A.cQ
else if(t===u.fQ)s=A.lv
else if(t===u.cg)s=A.i8
else if(t===u.cD)s=A.lw
else if(t===u.an)s=A.lx}else if(t===u.S)s=A.A
else if(t===u.N)s=A.r
else if(t===u.y)s=A.bG
else if(t===u.o)s=A.D
else if(t===u.V)s=A.Y
else if(t===u.m)s=A.dM
t.a=s
return t.a(a)},
lD(a){var t=this
if(a==null)return A.c4(t)
return A.k2(v.typeUniverse,A.mj(a,t),t)},
lF(a){if(a==null)return!0
return this.x.b(a)},
lT(a){var t,s=this
if(a==null)return A.c4(s)
t=s.f
if(a instanceof A.m)return!!a[t]
return!!J.bH(a)[t]},
lO(a){var t,s=this
if(a==null)return A.c4(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.m)return!!a[t]
return!!J.bH(a)[t]},
lN(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.m)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
jW(a){if(typeof a=="object"){if(a instanceof A.m)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
lC(a){var t=this
if(a==null){if(A.c4(t))return a}else if(t.b(a))return a
throw A.a_(A.jS(a,t),new Error())},
lE(a){var t=this
if(a==null||t.b(a))return a
throw A.a_(A.jS(a,t),new Error())},
jS(a,b){return new A.c0("TypeError: "+A.jD(a,A.ap(b,null)))},
j2(a,b,c,d){if(A.k2(v.typeUniverse,a,b))return a
throw A.a_(A.lk("The type argument '"+A.ap(a,null)+"' is not a subtype of the type variable bound '"+A.ap(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
jD(a,b){return A.d3(a)+": type '"+A.ap(A.j_(a),null)+"' is not a subtype of type '"+b+"'"},
lk(a){return new A.c0("TypeError: "+a)},
az(a,b){return new A.c0("TypeError: "+A.jD(a,b))},
lL(a){var t=this
return t.x.b(a)||A.iP(v.typeUniverse,t).b(a)},
lQ(a){return a!=null},
jR(a){if(a!=null)return a
throw A.a_(A.az(a,"Object"),new Error())},
lU(a){return!0},
ly(a){return a},
jX(a){return!1},
iY(a){return!0===a||!1===a},
bG(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a_(A.az(a,"bool"),new Error())},
lv(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a_(A.az(a,"bool?"),new Error())},
Y(a){if(typeof a=="number")return a
throw A.a_(A.az(a,"double"),new Error())},
lw(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a_(A.az(a,"double?"),new Error())},
jV(a){return typeof a=="number"&&Math.floor(a)===a},
A(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a_(A.az(a,"int"),new Error())},
iW(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a_(A.az(a,"int?"),new Error())},
lP(a){return typeof a=="number"},
D(a){if(typeof a=="number")return a
throw A.a_(A.az(a,"num"),new Error())},
i8(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a_(A.az(a,"num?"),new Error())},
lS(a){return typeof a=="string"},
r(a){if(typeof a=="string")return a
throw A.a_(A.az(a,"String"),new Error())},
cQ(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a_(A.az(a,"String?"),new Error())},
dM(a){if(A.jW(a))return a
throw A.a_(A.az(a,"JSObject"),new Error())},
lx(a){if(a==null)return a
if(A.jW(a))return a
throw A.a_(A.az(a,"JSObject?"),new Error())},
jY(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.ap(a[r],b)
return t},
lX(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.jY(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.ap(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
jT(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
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
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.ap(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.ap(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.ap(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.ap(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.ap(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
ap(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.ap(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.ap(a.x,b)+">"
if(m===8){q=A.m1(a.x)
p=a.y
return p.length>0?q+("<"+A.jY(p,b)+">"):q}if(m===10)return A.lX(a,b)
if(m===11)return A.jT(a,b,null)
if(m===12)return A.jT(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
m1(a){var t=A.ka(a)
if(t!=null)return t
return"minified:"+a},
lt(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
ls(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.i5(a,b,!1)
else if(typeof n=="number"){t=n
s=A.cM(a,5,"#")
r=A.i7(t)
for(q=0;q<t;++q)r[q]=s
p=A.cL(a,b,r)
o[b]=p
return p}else return n},
lr(a,b){return A.jP(a.tR,b)},
lq(a,b){return A.jP(a.eT,b)},
i5(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.jN(a,null,b,!1)
s.set(b,t)
return t},
cN(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.jN(a,b,c,!0)
r.set(c,s)
return s},
jO(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.iU(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
jN(a,b,c,d){return A.li(A.lc(a,b,c,d))},
bk(a,b){b.a=A.lG
b.b=A.lH
return b},
cM(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aE(null,null)
t.w=b
t.as=c
s=A.bk(a,t)
a.eC.set(c,s)
return s},
jL(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.lo(a,b,s,c)
a.eC.set(s,t)
return t},
lo(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.bI(b))if(!(b===u.P||b===u.u))if(t!==6)s=t===7&&A.c4(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.aE(null,null)
r.w=6
r.x=b
r.as=c
return A.bk(a,r)},
jK(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.lm(a,b,s,c)
a.eC.set(s,t)
return t},
lm(a,b,c,d){var t,s
if(d){t=b.w
if(A.bI(b)||b===u.K)return b
else if(t===1)return A.cL(a,"jk",[b])
else if(b===u.P||b===u.u)return u.eH}s=new A.aE(null,null)
s.w=7
s.x=b
s.as=c
return A.bk(a,s)},
lp(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aE(null,null)
t.w=13
t.x=b
t.as=r
s=A.bk(a,t)
a.eC.set(r,s)
return s},
cK(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
ll(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
cL(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.cK(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aE(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bk(a,s)
a.eC.set(q,r)
return r},
iU(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.cK(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aE(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bk(a,p)
a.eC.set(r,o)
return o},
jM(a,b,c){var t,s,r="+"+(b+"("+A.cK(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aE(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bk(a,t)
a.eC.set(r,s)
return s},
jJ(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.cK(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.cK(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.ll(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aE(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bk(a,q)
a.eC.set(s,p)
return p},
iV(a,b,c,d){var t,s=b.as+("<"+A.cK(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.ln(a,b,c,s,d)
a.eC.set(s,t)
return t},
ln(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.i7(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bl(a,b,s,0)
n=A.c2(a,c,s,0)
return A.iV(a,o,n,c!==n)}}m=new A.aE(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bk(a,m)},
lc(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
li(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.le(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.jF(a,s,m,l,!1)
else if(r===46)s=A.jF(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bF(a.u,a.e,l.pop()))
break
case 94:l.push(A.lp(a.u,l.pop()))
break
case 35:l.push(A.cM(a.u,5,"#"))
break
case 64:l.push(A.cM(a.u,2,"@"))
break
case 126:l.push(A.cM(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.lg(a,l)
break
case 38:A.lf(a,l)
break
case 63:q=a.u
l.push(A.jL(q,A.bF(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.jK(q,A.bF(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.ld(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.jG(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.lj(a.u,a.e,p)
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
return A.bF(a.u,a.e,n)},
le(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
jF(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.lt(t,p.x)[q]
if(o==null)A.aX('No "'+q+'" in "'+A.l0(p)+'"')
d.push(A.cN(t,p,o))}else d.push(q)
return n},
lg(a,b){var t,s=a.u,r=A.jE(a,b),q=b.pop()
if(typeof q=="string")b.push(A.cL(s,q,r))
else{t=A.bF(s,a.e,q)
switch(t.w){case 11:b.push(A.iV(s,t,r,a.n))
break
default:b.push(A.iU(s,t,r))
break}}},
ld(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.jE(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bF(q,a.e,p)
r=new A.dE()
r.a=t
r.b=o
r.c=n
b.push(A.jJ(q,s,r))
return
case-4:b.push(A.jM(q,b.pop(),t))
return
default:throw A.e(A.cW("Unexpected state under `()`: "+A.H(p)))}},
lf(a,b){var t=b.pop()
if(0===t){b.push(A.cM(a.u,1,"0&"))
return}if(1===t){b.push(A.cM(a.u,4,"1&"))
return}throw A.e(A.cW("Unexpected extended operation "+A.H(t)))},
jE(a,b){var t=b.splice(a.p)
A.jG(a.u,a.e,t)
a.p=b.pop()
return t},
bF(a,b,c){if(typeof c=="string")return A.cL(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.lh(a,b,c)}else return c},
jG(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bF(a,b,c[t])},
lj(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bF(a,b,c[t])},
lh(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.e(A.cW("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.e(A.cW("Bad index "+c+" for "+b.q(0)))},
k2(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.Z(a,b,null,c,null)
s.set(c,t)}return t},
Z(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.bI(d))return!0
t=b.w
if(t===4)return!0
if(A.bI(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.Z(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.u){if(r===7)return A.Z(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.K){if(t===7)return A.Z(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.Z(a,b.x,c,d,e))return!1
return A.Z(a,A.iP(a,b),c,d,e)}if(t===6)return A.Z(a,q,c,d,e)&&A.Z(a,b.x,c,d,e)
if(r===7){if(A.Z(a,b,c,d.x,e))return!0
return A.Z(a,b,c,A.iP(a,d),e)}if(r===6)return A.Z(a,b,c,q,e)||A.Z(a,b,c,d.x,e)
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
if(!A.Z(a,k,c,j,e)||!A.Z(a,j,e,k,c))return!1}return A.jU(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.jU(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.lM(a,b,c,d,e)}if(p&&r===10)return A.lR(a,b,c,d,e)
return!1},
jU(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.Z(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.Z(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.Z(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.Z(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.Z(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
lM(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.cN(a,b,s[p])
return A.jQ(a,q,null,c,d.y,e)}return A.jQ(a,b.y,null,c,d.y,e)},
jQ(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.Z(a,b[t],d,e[t],f))return!1
return!0},
lR(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.Z(a,s[t],c,r[t],e))return!1
return!0},
c4(a){var t=a.w,s=!0
if(!(a===u.P||a===u.u))if(!A.bI(a))if(t!==6)s=t===7&&A.c4(a.x)
return s},
bI(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
jP(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
i7(a){return a>0?new Array(a):v.typeUniverse.sEA},
aE:function aE(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dE:function dE(){this.c=this.b=this.a=null},
i4:function i4(a){this.a=a},
dD:function dD(){},
c0:function c0(a){this.a=a},
jI(a,b,c){return 0},
aF:function aF(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aW:function aW(a,b){this.a=a
this.$ti=b},
jr(a,b){return new A.b5(a.i("@<0>").C(b).i("b5<1,2>"))},
ar(a,b,c){return b.i("@<0>").C(c).i("jq<1,2>").a(A.ma(a,new A.b5(b.i("@<0>").C(c).i("b5<1,2>"))))},
j(a,b){return new A.b5(a.i("@<0>").C(b).i("b5<1,2>"))},
cj(a){return new A.aV(a.i("aV<0>"))},
bg(a){return new A.aV(a.i("aV<0>"))},
aD(a,b){return b.i("js<0>").a(A.mb(a,new A.aV(b.i("aV<0>"))))},
iT(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
dI(a,b,c){var t=new A.a1(a,b,c.i("a1<0>"))
t.c=a.e
return t},
jn(a,b){var t=J.x(a)
if(t.k())return t.gl()
return null},
iK(a,b,c){var t=A.jr(b,c)
a.L(0,new A.fF(t,b,c))
return t},
dg(a,b,c){var t=A.jr(b,c)
t.t(0,a)
return t},
iL(a,b){var t,s=A.cj(b)
for(t=J.x(a);t.k();)s.p(0,b.a(t.gl()))
return s},
bR(a,b){var t=A.cj(b)
t.t(0,a)
return t},
kT(a,b){var t=u.c
return B.d.H(t.a(a),t.a(b))},
iM(a){var t,s
if(A.j6(a))return"{...}"
t=new A.bW("")
try{s={}
B.a.p($.au,a)
t.a+="{"
s.a=!0
a.L(0,new A.fH(s,t))
t.a+="}"}finally{if(0>=$.au.length)return A.a($.au,-1)
$.au.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
kU(a){return 8},
lu(){throw A.e(A.ay("Cannot change an unmodifiable set"))},
aV:function aV(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dH:function dH(a){this.a=a
this.b=null},
a1:function a1(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
fF:function fF(a,b,c){this.a=a
this.b=b
this.c=c},
B:function B(){},
I:function I(){},
fG:function fG(a){this.a=a},
fH:function fH(a,b){this.a=a
this.b=b},
cC:function cC(a,b){this.a=a
this.$ti=b},
cD:function cD(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cO:function cO(){},
bv:function bv(){},
bC:function bC(a,b){this.a=a
this.$ti=b},
ck:function ck(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
cB:function cB(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
b8:function b8(){},
cJ:function cJ(){},
dL:function dL(){},
aU:function aU(a,b){this.a=a
this.$ti=b},
c1:function c1(){},
cP:function cP(){},
lW(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.j9(s)
r=A.d4(String(t))
throw A.e(r)}r=A.i9(q)
return r},
i9(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dF(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.i9(a[t])
return a},
jp(a,b,c){return new A.ch(a,b)},
lA(a){return a.dJ()},
la(a,b){return new A.hZ(a,[],A.m6())},
lb(a,b,c){var t,s=new A.bW(""),r=A.la(s,b)
r.aJ(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dF:function dF(a,b){this.a=a
this.b=b
this.c=null},
hY:function hY(a){this.a=a},
dG:function dG(a){this.a=a},
cZ:function cZ(){},
d0:function d0(){},
ch:function ch(a,b){this.a=a
this.b=b},
df:function df(a,b){this.a=a
this.b=b},
eT:function eT(){},
eV:function eV(a){this.b=a},
eU:function eU(a){this.a=a},
i_:function i_(){},
i0:function i0(a,b){this.a=a
this.b=b},
hZ:function hZ(a,b,c){this.c=a
this.a=b
this.b=c},
al(a,b,c,d){var t,s=c?J.iG(a,d):J.jo(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
am(a,b,c){var t,s=A.f([],c.i("y<0>"))
for(t=J.x(a);t.k();)B.a.p(s,c.a(t.gl()))
if(b)return s
s.$flags=1
return s},
t(a,b){var t,s
if(Array.isArray(a))return A.f(a.slice(0),b.i("y<0>"))
t=A.f([],b.i("y<0>"))
for(s=J.x(a);s.k();)B.a.p(t,s.gl())
return t},
an(a,b){var t=A.am(a,!1,b)
t.$flags=3
return t},
jy(a,b,c){var t=J.x(b)
if(!t.k())return a
if(c.length===0){do a+=A.H(t.gl())
while(t.k())}else{a+=A.H(t.gl())
while(t.k())a=a+c+A.H(t.gl())}return a},
d2(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.e(A.c6(b,"name","No enum value with that name"))},
d3(a){if(typeof a=="number"||A.iY(a)||a==null)return J.bd(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jw(a)},
cW(a){return new A.cV(a)},
z(a,b){return new A.aZ(!1,null,b,a)},
c6(a,b,c){return new A.aZ(!0,a,b,c)},
kX(a,b){return new A.ct(null,null,!0,a,b,"Value not in range")},
bi(a,b,c,d,e){return new A.ct(b,c,!0,a,d,"Invalid value")},
dt(a,b,c){if(0>a||a>c)throw A.e(A.bi(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.bi(b,a,c,"end",null))
return b}return c},
bT(a,b){if(a<0)throw A.e(A.bi(a,0,null,b,null))
return a},
eP(a,b,c,d,e){return new A.d6(b,!0,a,e,"Index out of range")},
jl(a,b,c){if(0>a||a>=b)throw A.e(A.eP(a,b,c,null,"index"))
return a},
ay(a){return new A.cx(a)},
jA(a){return new A.dA(a)},
bV(a){return new A.bB(a)},
R(a){return new A.d_(a)},
d4(a){return new A.b2(a)},
kJ(a,b){if(a<=0)return new A.cc(b.i("cc<0>"))
if(!b.i("0(c)").b(A.k0()))throw A.e(A.z("Generator must be supplied or element type must allow integers","generator"))
return new A.cA(a,A.k0(),b.i("cA<0>"))},
kK(a,b,c){var t,s
if(A.j6(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.f([],u.s)
B.a.p($.au,a)
try{A.lV(a,t)}finally{if(0>=$.au.length)return A.a($.au,-1)
$.au.pop()}s=A.jy(b,u.U.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
eQ(a,b,c){var t,s
if(A.j6(a))return b+"..."+c
t=new A.bW(b)
B.a.p($.au,a)
try{s=t
s.a=A.jy(s.a,a,", ")}finally{if(0>=$.au.length)return A.a($.au,-1)
$.au.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
l9(a){return A.A(a)},
lV(a,b){var t,s,r,q,p,o,n,m=a.gn(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.H(m.gl())
B.a.p(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gl();++k
if(!m.k()){if(k<=4){B.a.p(b,A.H(q))
return}s=A.H(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gl();++k
for(;m.k();q=p,p=o){o=m.gl();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.p(b,"...")
return}}r=A.H(q)
s=A.H(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.p(b,n)
B.a.p(b,r)
B.a.p(b,s)},
jt(a,b,c,d,e){return new A.bp(a,b.i("@<0>").C(c).C(d).C(e).i("bp<1,2,3,4>"))},
cs(a,b,c,d){var t
if(B.i===c){t=J.av(a)
b=J.av(b)
return A.iR(A.bj(A.bj($.iA(),t),b))}if(B.i===d){t=J.av(a)
b=J.av(b)
c=J.av(c)
return A.iR(A.bj(A.bj(A.bj($.iA(),t),b),c))}t=J.av(a)
b=J.av(b)
c=J.av(c)
d=J.av(d)
d=A.iR(A.bj(A.bj(A.bj(A.bj($.iA(),t),b),c),d))
return d},
hK(a,b){return new A.aU(A.bR(a,b),b.i("aU<0>"))},
dC:function dC(){},
V:function V(){},
cV:function cV(a){this.a=a},
cw:function cw(){},
aZ:function aZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ct:function ct(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d6:function d6(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cx:function cx(a){this.a=a},
dA:function dA(a){this.a=a},
bB:function bB(a){this.a=a},
d_:function d_(a){this.a=a},
cv:function cv(){},
hW:function hW(a){this.a=a},
b2:function b2(a){this.a=a},
i:function i(){},
cA:function cA(a,b,c){this.a=a
this.b=b
this.$ti=c},
E:function E(a,b,c){this.a=a
this.b=b
this.$ti=c},
bx:function bx(){},
m:function m(){},
bW:function bW(a){this.a=a},
du(a,b){var t=a.a,s=b.a,r=a.b,q=b.b
return new A.l(Math.min(t,s),Math.min(r,q),Math.max(t,s),Math.max(r,q))},
hj(a,b,c){var t=a.a-c/2,s=a.b-b/2
return new A.l(t,s,t+c,s+b)},
b:function b(a,b){this.a=a
this.b=b},
af:function af(a,b){this.a=a
this.b=b},
l:function l(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d1(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=u.N,a4=A.t(a8,a3),a5=A.iL(a4,A.u(a4).c)
if(a5.a!==a4.length||B.a.G(a4,new A.ee()))throw A.e(A.z("Node IDs must be nonempty and unique.",a2))
t=u.b
s=A.f([],t)
for(r=J.x(a6),q=u.H;r.k();){p=r.gl()
o=p.a
n=p.b
m=p.c
l=p.d
k=p.e
j=p.f
i=A.am(p.r,!1,q)
i.$flags=3
s.push(new A.J(o,n,m,l,k,j,i))}h=A.bg(a3)
r=u.j
q=A.j(a3,r)
for(p=a4.length,g=0;o=a4.length,g<o;a4.length===p||(0,A.v)(a4),++g)q.j(0,a4[g],A.f([],t))
p=A.j(a3,r)
for(g=0;g<a4.length;a4.length===o||(0,A.v)(a4),++g)p.j(0,a4[g],A.f([],t))
for(t=s.length,g=0;g<s.length;s.length===t||(0,A.v)(s),++g){f=s[g]
if(B.a.G(f.r,new A.ef()))throw A.e(A.z("Invalid edge waypoint",a2))
o=f.a
if(o.length===0||!h.p(0,o))throw A.e(A.z("Edge IDs must be nonempty and unique: "+o,a2))
n=f.b
if(!a5.A(0,n)||!a5.A(0,f.c))throw A.e(A.z("Edge "+o+" refers to an unknown endpoint.",a2))
o=p.h(0,n)
o.toString
J.c5(o,f)
o=q.h(0,f.c)
o.toString
J.c5(o,f)}t=u.R
e=A.t(a7,t)
d=A.bg(a3)
c=A.bg(a3)
for(o=e.length,g=0;n=e.length,g<n;e.length===o||(0,A.v)(e),++g){b=e[g]
n=b.a
if(n.length===0||!d.p(0,n)||a5.A(0,n))throw A.e(A.z("Groups require unique IDs distinct from node IDs.",a2))
for(n=b.e.a,m=A.n(n),l=new A.a1(n,n.r,m.i("a1<1>")),l.c=n.e,m=m.c;l.k();){n=l.d
if(n==null)n=m.a(n)
if(!a5.A(0,n)||!c.p(0,n))throw A.e(A.z("Group membership must reference existing nodes in only one group.",a2))}}o=A.j(a3,t)
for(g=0;m=e.length,g<m;e.length===n||(0,A.v)(e),++g){a=e[g]
o.j(0,a.a,a)}for(g=0;g<e.length;e.length===m||(0,A.v)(e),++g){b=e[g]
a0=b.c
if(a0!=null&&!o.B(a0))throw A.e(A.z("Unknown parent group",a2))
a1=A.aD([b.a],a3)
while(a0!=null){if(!a1.p(0,a0))throw A.e(A.z("Cyclic group hierarchy",a2))
a0=o.h(0,a0).c}if(b.e.gm(0)===0&&!B.a.G(e,new A.eg(b)))throw A.e(A.z("Empty group",a2))}t=A.an(e,t)
o=u.A
return new A.ed(A.an(a4,a3),A.an(s,u.p),t,A.ad(q.an(0,new A.eh(),o,o),a3,r),A.ad(p.an(0,new A.ei(),o,o),a3,r))},
J:function J(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
a4:function a4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ed:function ed(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ee:function ee(){},
ef:function ef(){},
eg:function eg(a){this.a=a},
eh:function eh(){},
ei:function ei(){},
eo:function eo(a){this.a=a},
ep:function ep(a){this.a=a},
ej:function ej(a,b){this.a=a
this.b=b},
ek:function ek(){},
el:function el(a,b){this.a=a
this.b=b},
em:function em(){},
en:function en(a,b){this.a=a
this.b=b},
ci(a,b,c,d,e,f){var t,s,r,q=u.A
q=A.j(q,q)
for(t=e.gu(),t=t.gn(t);t.k();){s=t.gl()
r=s.a
s=s.b
q.j(0,r,new A.af(s.a,s.b))}q=new A.fC(a,A.ad(q,u.N,u.Y),c,b,f,d)
q.c1(a,b,c,d,e,f)
return q},
ax(a,b,c,d,e,f){var t,s=u.N,r=u.z,q=A.ad(d,s,r),p=A.ad(e,s,u.H),o=A.hK(b,s)
s=A.an(a,s)
t=A.t(d.gI(),r)
return new A.bu(c,p,B.a.T(t,A.kS(e,f),new A.fD(),r),q,o,s)},
kS(a,b){var t,s,r,q,p,o,n,m,l
if(a.gv(a))return B.as
for(t=a.gu(),t=t.gn(t),s=0,r=0,q=0,p=0;t.k();){o=t.gl()
n=o.b
o=b.h(0,o.a)
o.toString
m=n.a
if(!isFinite(m)||!isFinite(n.b))throw A.e(A.bV("Layout produced non-finite coordinates."))
s=Math.min(s,m)
l=n.b
r=Math.min(r,l)
q=Math.max(q,m+o.a)
p=Math.max(p,l+o.b)}return new A.l(s,r,q,p)},
aL:function aL(a,b){this.a=a
this.b=b},
bf:function bf(a,b,c){this.c=a
this.a=b
this.b=c},
fC:function fC(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bu:function bu(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fD:function fD(){},
a5:function a5(){},
eq:function eq(a,b){this.a=a
this.b=b},
aH:function aH(){},
e5:function e5(){},
bL:function bL(a,b){this.a=a
this.b=b},
aw:function aw(a,b){this.a=a
this.b=b},
fb:function fb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aI:function aI(a,b){this.a=a
this.b=b},
e6:function e6(){},
ec:function ec(a){this.a=a},
e7:function e7(a){this.a=a},
ea:function ea(a){this.a=a},
eb:function eb(a,b){this.a=a
this.b=b},
e8:function e8(a,b,c){this.a=a
this.b=b
this.c=c},
e9:function e9(a){this.a=a},
aJ:function aJ(a,b,c){this.a=a
this.b=b
this.c=c},
er:function er(){},
ev:function ev(a,b,c){this.a=a
this.b=b
this.c=c},
et:function et(){},
eu:function eu(){},
es:function es(a,b){this.a=a
this.b=b},
jB(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=J.a8(a),f=A.du(g.gD(a).b,g.gD(a).b)
for(t=g.gn(a),s=B.z;t.k();){r=t.gl().b
f=f.ak(A.du(r,r))
s=new A.b(s.a+r.a,s.b+r.b)}q=s.b8(0,g.gm(a))
if(g.gm(a)<=8||b>=40||Math.max(f.c-f.a,f.d-f.b)<0.000001)return new A.cy(f,q,g.gm(a),a,null)
p=f.gU()
o=J.db(4,u.fN)
for(t=u.d2,n=0;n<4;++n)o[n]=A.f([],t)
for(t=g.gn(a),r=p.b,m=p.a;t.k();){l=t.gl()
k=l.b
j=k.a>=m?1:0
B.a.p(o[j+(k.b>=r?2:0)],l)}g=g.gm(a)
t=A.f([],u.gf)
for(r=b+1,i=0;i<4;++i){h=o[i]
if(B.a.gal(h))t.push(A.jB(h,r))}return new A.cy(f,q,g,null,t)},
ew:function ew(a){this.a=a
this.b=0},
cy:function cy(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
h4:function h4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h5:function h5(a,b){this.a=a
this.b=b},
aK:function aK(a,b){this.a=a
this.b=b},
eA:function eA(a){this.a=a},
ex:function ex(){},
ey:function ey(a){this.a=a},
ez:function ez(a){this.a=a},
aM:function aM(a,b,c){this.a=a
this.b=b
this.c=c},
eJ:function eJ(a){this.a=a},
eI:function eI(a){this.a=a},
eK:function eK(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eL:function eL(a,b){this.a=a
this.b=b},
eM:function eM(a){this.a=a},
eN:function eN(a){this.a=a},
eO:function eO(a){this.a=a},
kP(a,b,c,d,e,f){var t,s,r,q,p=c.length,o=u.L,n=J.db(p,o)
for(t=u.Z,s=0;s<p;++s)n[s]=A.f([],t)
r=J.db(p,o)
for(q=0;q<p;++q)r[q]=A.f([],t)
o=new A.eX(e,c,a,f,n,r,B.ak,new Int32Array(p))
o.c0(a,b,c,d,e,f)
return o},
eX:function eX(a,b,c,d,e,f,g,h){var _=this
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
_.Q=1/0},
eZ:function eZ(a,b){this.a=a
this.b=b},
eY:function eY(a,b,c){this.a=a
this.b=b
this.c=c},
bt:function bt(a,b){this.a=a
this.b=b},
aB:function aB(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
f0:function f0(a){this.a=a},
f1:function f1(){},
f2:function f2(){},
f3:function f3(a){this.a=a},
f6:function f6(a){this.a=a},
f7:function f7(a){this.a=a},
f4:function f4(a){this.a=a},
f5:function f5(a){this.a=a},
f_:function f_(a){this.a=a},
f8:function f8(a,b){this.a=a
this.b=b},
f9:function f9(){},
fa:function fa(a){this.a=a},
aP:function aP(a){this.a=a},
h9:function h9(){},
ha:function ha(a){this.a=a},
hb:function hb(a){this.a=a},
hc:function hc(a){this.a=a},
hd:function hd(){},
h8:function h8(a){this.a=a},
he:function he(){},
hf:function hf(a){this.a=a},
hh:function hh(){},
hi:function hi(){},
hg:function hg(a,b){this.a=a
this.b=b},
aQ:function aQ(a,b,c){this.a=a
this.b=b
this.c=c},
hk:function hk(a,b,c){this.a=a
this.b=b
this.c=c},
aR:function aR(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hp:function hp(){},
hm:function hm(a,b){this.a=a
this.b=b},
hn:function hn(a,b){this.a=a
this.b=b},
ho:function ho(){},
hw:function hw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hx:function hx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hq:function hq(a){this.a=a},
hr:function hr(a){this.a=a},
hs:function hs(){},
ht:function ht(a){this.a=a},
hu:function hu(){},
hv:function hv(a,b){this.a=a
this.b=b},
hl:function hl(a,b){this.a=a
this.b=b},
kY(a,b,c,d,e,f){var t,s,r,q,p,o=u.N,n=A.ad(f,o,u.W),m=u.A
m=A.j(m,m)
for(t=new A.W(d,A.n(d).i("W<1,2>")).gn(0),s=u.Y;t.k();){r=t.d
q=r.a
p=A.am(r.b,!1,s)
p.$flags=3
m.j(0,q,p)}return new A.aS(a,b,e,n,A.ad(m,o,u.dx),c)},
by:function by(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hI:function hI(){},
bU:function bU(a,b){this.a=a
this.b=b},
aS:function aS(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hz:function hz(){},
hE:function hE(a,b){this.a=a
this.b=b},
hF:function hF(a,b){this.a=a
this.b=b},
hA:function hA(){},
hB:function hB(){},
hC:function hC(a){this.a=a},
hD:function hD(a,b,c){this.a=a
this.b=b
this.c=c},
aT:function aT(a){this.a=a},
hL:function hL(){},
hM:function hM(){},
hN:function hN(a){this.a=a},
hO:function hO(a){this.a=a},
hP:function hP(a){this.a=a},
mq(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c8.gE(),b5=A.t(b4,A.n(b4).i("i.E"))
B.a.Z(b5)
b4=u.N
t=A.j(b4,u.cC)
for(s=b5.length,r=0;q=b5.length,r<q;b5.length===s||(0,A.v)(b5),++r){p=b5[r]
q=c6.h(0,p)
q.toString
o=c7.h(0,p)
o.toString
t.j(0,p,b6.cU(b7,c4.gaH(),b8,c5,c2,q,o))}s=u.i
o=A.j(b4,s)
for(n=u.H,r=0;r<b5.length;b5.length===q||(0,A.v)(b5),++r){p=b5[r]
m=A.t(t.h(0,p).a,n)
B.a.t(m,t.h(0,p).b)
o.j(0,p,m)}q=u.g
l=A.f([],q)
for(k=0;k<o.h(0,B.a.gD(b5)).length;++k){m=o.h(0,B.a.gD(b5))
if(!(k<m.length))return A.a(m,k)
j=m[k]
if(!B.a.O(b5,new A.iv(o,k,j)))break
B.a.p(l,j)}i=c1===B.c||c1===B.e
if(l.length!==0)h=B.a.gP(l)
else{g=c8.gI().O(0,new A.iw(i,c2))
m=c4.gaH()
f=m*(g?-1:1)
e=c2.a8(0,i?new A.b(0,f):new A.b(f,0))
m=c2.a
d=e.a-m
c=c2.b
b=e.b-c
a=1
for(;;){if(!(a>=0.00390625)){h=c2
break}j=new A.b(m+d*a,c+b*a)
if(B.a.O(b5,new A.ix(c2,j,b9,t))){h=j
break}a/=2}}m=A.hj(c2,0,0)
d=A.hj(h,0,0)
c=u.z
b=A.t(b9,c)
B.a.t(b,t.h(0,B.a.gD(b5)).c)
a0=l.length
a0=a0===0?B.f:A.iQ(l,0,A.j0(a0-1,"count",u.S),n).ag(0)
a1=c2.M(0,h)?A.f([c2,h],q):c4.a5(new A.aj(m,d,c1,!1,!1,0,0,1,0,1,c2,h,b,c0,a0)).a
m=A.j(b4,u.k)
for(d=b5.length,b=h.a,a0=h.b,a2=b+0,a3=a0+0,r=0;r<b5.length;b5.length===d||(0,A.v)(b5),++r){p=b5[r]
a4=c8.h(0,p)
a4.toString
a5=c7.h(0,p)
a6=A.t(b9,c)
B.a.t(a6,t.h(0,p).c)
a7=o.h(0,p)
a7.toString
a8=l.length
a9=A.u(a7)
b0=new A.a0(a7,a8,b3,a9.i("a0<1>"))
b0.a9(a7,a8,b3,a9.c)
b0=b0.ag(0)
a7=A.t(c0,s)
a7.push(a1)
m.j(0,p,new A.aj(new A.l(b,a0,a2,a3),a4,c1,!1,!1,0,0,1,0,1,h,a5,a6,a7,b0))}b1=c4.aq(m)
o=A.j(b4,s)
for(m=b5.length,r=0;r<b5.length;b5.length===m||(0,A.v)(b5),++r){p=b5[r]
d=A.t(a1,n)
c=b1.h(0,p).a
b=A.u(c)
a0=new A.a0(c,1,b3,b.i("a0<1>"))
a0.a9(c,1,b3,b.c)
B.a.t(d,a0)
o.j(0,p,d)}b2=B.a.O(b5,new A.iy(b1,o,b9,t))
t=A.f([h,h],q)
s=A.j(b4,s)
for(b4=b5.length,r=0;r<b5.length;b5.length===b4||(0,A.v)(b5),++r){p=b5[r]
s.j(0,p,b1.h(0,p).a)}return A.iE(b2,s,t,o,a1)},
iv:function iv(a,b,c){this.a=a
this.b=b
this.c=c},
iw:function iw(a,b){this.a=a
this.b=b},
ix:function ix(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iy:function iy(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iD:function iD(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
iE(a,b,c,d,e){var t,s,r,q,p,o,n=u.H,m=A.an(e,n),l=A.an(c,n),k=u.A,j=A.j(k,k)
for(t=new A.W(b,A.n(b).i("W<1,2>")).gn(0);t.k();){s=t.d
r=s.a
q=A.am(s.b,!1,n)
q.$flags=3
j.j(0,r,q)}t=u.N
r=u.i
j=A.ad(j,t,r)
k=A.j(k,k)
for(p=new A.W(d,A.n(d).i("W<1,2>")).gn(0);p.k();){s=p.d
o=s.a
q=A.am(s.b,!1,n)
q.$flags=3
k.j(0,o,q)}return new A.dQ(m,l,j,A.ad(k,t,r),a)},
dQ:function dQ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dR:function dR(a,b){this.a=a
this.b=b},
dT:function dT(a,b){this.a=a
this.b=b},
dY:function dY(a){this.a=a},
e2:function e2(a){this.a=a},
dU:function dU(a){this.a=a},
dW:function dW(a){this.a=a},
dZ:function dZ(a){this.a=a},
e1:function e1(a){this.a=a},
e_:function e_(a){this.a=a},
dX:function dX(a){this.a=a},
dS:function dS(a){this.a=a},
e0:function e0(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dV:function dV(a){this.a=a},
iZ(a){var t,s,r,q=a.a
if(q.a===0)return A.bs(B.p)
t=a.gD(0).at
for(q=new A.aa(q,q.r,q.e,a.$ti.i("aa<1>")),s=J.a8(t);q.k();){r=q.d.at
if(r!==t)r=J.ks(r)||s.gal(t)
else r=!1
if(r)return null}return t instanceof A.aO?t:A.bs(t)},
kW(a,b,c){var t,s,r=a.c,q=r===B.c||r===B.e,p=q?c.a-b.a:c.b-b.b
if(p===0)return new A.Q(b,c)
r=new A.fJ(q)
t=new A.fK(q)
if(a.w===1){s=r.$1(a.a)
if(typeof s!=="number")return A.bm(s)
s=Math.abs(p)<=s}else s=!1
if(s)return new A.Q(t.$2(b,c),c)
if(a.y===1){r=r.$1(a.b)
if(typeof r!=="number")return A.bm(r)
r=Math.abs(p)<=r}else r=!1
if(r)return new A.Q(b,t.$2(c,b))
return new A.Q(b,c)},
fO(a,b){var t,s,r,q=a.length
for(t=q,s=0;s<t;){r=s+t>>>1
if(!(r<q))return A.a(a,r)
if(a[r]<b)s=r+1
else t=r}return s},
ju(a,b,c){var t,s,r=A.f([],u.n)
for(t=J.x(a);t.k();){s=t.gl()
if(c){if(b>s.b&&b<s.d){B.a.p(r,s.a)
B.a.p(r,s.c)}}else if(b>s.a&&b<s.c){B.a.p(r,s.b)
B.a.p(r,s.d)}}return new Float64Array(A.cR(r))},
jH(){var t,s,r,q=new Float64Array(192)
B.h.bL(q,0,192,1/0)
t=new Float64Array(192)
s=new Uint8Array(192)
r=new Float64Array(128)
B.h.bL(r,0,128,0/0)
return new A.dK(q,t,s,r)},
l8(a,b){var t=new A.hS(b)
t.c2(a,b)
return t},
jC(a,b,c){var t,s,r,q=a.length,p=q>>>2
for(t=0;t<p;){s=t+p>>>1
r=s*4+b
if(!(r<q))return A.a(a,r)
if(a[r]<c)t=s+1
else p=s}return t*4},
ib(a,b){var t
switch(b.a){case 0:t=a.gcw()
break
case 1:t=a.gbE()
break
case 2:t=a.gd_()
break
case 3:t=a.gct()
break
default:t=null}return t},
cS(a,b,c,d){var t,s,r=c?a.r:a.x,q=c?a.w:a.y,p=d?(r+1)/(q+1):0.5,o=a.c,n=o===B.c||o===B.e
o=a.b
t=a.a
s=c!==(n?o.gU().b<t.gU().b:o.gU().a<t.gU().a)
if(n){o=b.a
t=s?b.d:b.b
t=new A.b(o+(b.c-o)*p,t)
o=t}else{o=s?b.c:b.a
t=b.b
t=new A.b(o,t+(b.d-t)*p)
o=t}return o},
cT(a,b,c,d){var t,s,r,q,p,o
if(b.gv(0)){t=d?1:-1
return c===B.c||c===B.e?new A.b(0,t):new A.b(t,0)}s=a.a
r=a.b
q=[Math.abs(s-b.a),Math.abs(s-b.c),Math.abs(r-b.b),Math.abs(r-b.d)]
for(p=0,o=1;o<4;++o){s=q[o]
if(!(p>=0&&p<4))return A.a(q,p)
if(s<q[p])p=o}s=[B.ar,B.aq,B.ap,B.ao]
if(!(p>=0&&p<4))return A.a(s,p)
return s[p]},
b7:function b7(a,b){this.a=a
this.b=b},
aj:function aj(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a6:function a6(a,b){this.a=a
this.b=b},
bq:function bq(){},
dy:function dy(a){this.a=a},
bS:function bS(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
fZ:function fZ(){},
h0:function h0(a){this.a=a},
h1:function h1(a){this.a=a},
h_:function h_(){},
fM:function fM(){},
fN:function fN(){},
fJ:function fJ(a){this.a=a},
fK:function fK(a){this.a=a},
h2:function h2(){},
h3:function h3(){},
fT:function fT(a,b){this.a=a
this.b=b},
fP:function fP(a){this.a=a},
fQ:function fQ(a,b){this.a=a
this.b=b},
fR:function fR(a,b){this.a=a
this.b=b},
fS:function fS(a){this.a=a},
fY:function fY(a){this.a=a},
fW:function fW(){},
fX:function fX(){},
fV:function fV(a,b,c){this.a=a
this.b=b
this.c=c},
fU:function fU(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
fL:function fL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i3:function i3(a){this.a=a},
dK:function dK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i1:function i1(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
dJ:function dJ(a){this.a=a
this.b=!1},
hS:function hS(a){var _=this
_.a=a
_.d=_.c=_.b=$},
hU:function hU(a){this.a=a},
hV:function hV(a,b){this.a=a
this.b=b},
hT:function hT(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
mo(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a7.a<2)return null
t=A.n(a7)
s=t.i("C<2>")
r=u.V
q=s.i("h(i.E)")
p=s.i("i.E")
o=A.b6(new A.C(a7,s),q.a(new A.iq()),p,r).V(0,B.C)
n=A.b6(new A.C(a7,s),q.a(new A.ir()),p,r).V(0,B.o)
if(n<=o)return null
m=Math.min(a6,(n-o)/2)
l=(o+n)/2
for(s=A.aD([m,m/2,0],r),s=A.dI(s,s.r,s.$ti.c),t=t.i("at<1,2>"),q=u.g,p=u.N,k=u.i,j=u.n,i=s.$ti.c;s.k();){h=s.d
if(h==null)h=i.a(h)
g=o+h
f=n-h
e=A.aD([l,g,f],r)
for(d=a8.length,c=0;c<a8.length;a8.length===d||(0,A.v)(a8),++c){b=a8[c]
e.t(0,A.f([b.a-h,b.c+h],j))}h=e.$ti
d=h.i("F<1>")
a=A.t(new A.F(e,h.i("p(1)").a(new A.is(g,f)),d),d.i("i.E"))
B.a.N(a,new A.it(l))
for(h=a.length,c=0;c<a.length;a.length===h||(0,A.v)(a),++c){a0=a[c]
d=A.j(p,k)
for(a1=new A.at(a7,a7.r,a7.e,t);a1.k();){a2=a1.d
a3=a2.a
a4=a2.b
a5=a4.a
a4=a4.b
d.j(0,a3,A.f([a5,new A.b(a0,a5.b),new A.b(a0,a4.b),a4],q))}if(new A.C(d,d.$ti.i("C<2>")).O(0,new A.iu(a8)))return d}}return null},
iq:function iq(){},
ir:function ir(){},
is:function is(a,b){this.a=a
this.b=b},
it:function it(a){this.a=a},
iu:function iu(a){this.a=a},
d5:function d5(a,b,c){this.a=a
this.b=b
this.c=c},
eB:function eB(a,b){this.a=a
this.b=b},
eC:function eC(a,b){this.a=a
this.b=b},
eD:function eD(a){this.a=a},
eE:function eE(a,b){this.a=a
this.b=b},
eF:function eF(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eH:function eH(){},
eG:function eG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bs(a){var t=A.f([],u.t),s=A.f([],u.B)
t=new A.aO(null,0,0,0,t,s,new Float64Array(32))
J.kq(u.x.a(a),t.gb_(t))
return t},
iJ(a){var t=A.f([],u.t),s=A.f([],u.B),r=new Float64Array(32)
return new A.aO(a,a.b+a.e.length,a.c+a.w,a.d+a.x,t,s,r)},
aO:function aO(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.x=_.w=0},
eW:function eW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dq:function dq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h6:function h6(a){this.a=a},
h7:function h7(a){this.a=a},
aA(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=J.a8(a0)
if(a.G(a0,new A.io()))return!1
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
for(i=a1.length,p-=q,l-=m,h=0;h<a1.length;a1.length===i||(0,A.v)(a1),++h){g=a1[h]
f={}
e=g.c
d=!0
if(!(e<=o)){c=g.a
if(!(c>=n)){b=g.d
if(!(b<=k)){d=g.b
d=d>=j||e-c<=0||b-d<=0}}}if(d)continue
f.a=0
f.b=1
d=new A.ip(f)
if(d.$4(q,p,g.a,e)&&d.$4(m,l,g.b,g.d)&&f.a<f.b)return!1}}return!0},
io:function io(){},
ip:function ip(a){this.a=a},
ia(a){var t,s,r,q,p,o,n,m,l=A.f([],u.g)
for(t=J.x(a);t.k();){s=t.gl()
if(l.length!==0){r=B.a.gP(l)
r=r.a===s.a&&r.b===s.b}else r=!1
if(r)continue
for(r=s.a,q=s.b;l.length>1;){p=B.a.gP(l)
o=l.length
n=o-2
if(!(n>=0))return A.a(l,n)
n=l[n]
o=p.a-n.a
n=p.b-n.b
p=B.a.gP(l)
m=r-p.a
p=q-p.b
if(Math.abs(o*p-n*m)>1e-7||o*m+n*p<=0)break
if(0>=l.length)return A.a(l,-1)
l.pop()}B.a.p(l,s)}return l},
l1(a){var t=new A.bz(A.ia(a))
t.az(a)
return t},
hy:function hy(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bz:function bz(a){var _=this
_.a=a
_.c=_.b=1/0
_.e=_.d=-1/0
_.r=_.f=0},
mm(){return A.ms()},
ms(){var t,s=A.dM(v.G.self),r=new A.iz()
if(typeof r=="function")A.aX(A.z("Attempting to rewrap a JS function.",null))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.lz,r)
t[$.ja()]=r
s.onmessage=t},
iz:function iz(){},
kR(){var t=new A.fc(A.j(u.N,u.h1))
t.a_(new A.P("reflected",new A.fe(t),new A.ff(t),u.gF),u.aA)
t.a_(new A.P("tree",new A.fg(),new A.fr(),u.gD),u.g2)
t.a_(new A.P("layered",new A.ft(),new A.fu(),u.g9),u.dU)
t.a_(new A.P("circular",new A.fv(),new A.fw(),u.ea),u.bA)
t.a_(new A.P("radial",new A.fx(),new A.fy(),u.h8),u.c5)
t.a_(new A.P("force",new A.fz(),new A.fh(),u.bd),u.cz)
t.a_(new A.P("family",new A.fi(),new A.fj(),u.cy),u.gV)
t.a_(new A.P("grouped",new A.fk(t),new A.fl(t),u.ar),u.aH)
t.a_(new A.P("constrained",new A.fm(t,new A.fd()),new A.fn(t,new A.fA()),u.fb),u.fS)
t.a_(new A.P("routing",new A.fo(t),new A.fp(t),u.bq),u.bk)
t.a_(new A.P("regional",new A.fq(t),new A.fs(t),u.fT),u.bf)
return t},
P:function P(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
fc:function fc(a){this.a=a},
fB:function fB(a){this.a=a},
fe:function fe(a){this.a=a},
ff:function ff(a){this.a=a},
fg:function fg(){},
fr:function fr(){},
ft:function ft(){},
fu:function fu(){},
fv:function fv(){},
fw:function fw(){},
fx:function fx(){},
fy:function fy(){},
fz:function fz(){},
fh:function fh(){},
fi:function fi(){},
fj:function fj(){},
fk:function fk(a){this.a=a},
fl:function fl(a){this.a=a},
fd:function fd(){},
fA:function fA(){},
fm:function fm(a,b){this.a=a
this.b=b},
fn:function fn(a,b){this.a=a
this.b=b},
fo:function fo(a){this.a=a},
fp:function fp(a){this.a=a},
fq:function fq(a){this.a=a},
fs:function fs(a){this.a=a},
kZ(a){u.H.a(a)
return A.f([a.a,a.b],u.n)},
hG(a){var t=J.M(a),s=A.D(t.h(a,0))
t=A.D(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.e(B.a8)
return new A.b(s,t)},
iN(a){var t,s=J.M(a),r=A.D(s.h(a,0)),q=A.D(s.h(a,1)),p=A.D(s.h(a,2))
s=A.D(s.h(a,3))
t=new A.l(r,q,p,s)
if(!t.gbO(0)||p-r<0||s-q<0)throw A.e(B.a7)
return t},
iO(a){var t,s,r,q,p,o,n,m,l,k="distributePorts",j="clearance",i="feedbackSide",h=new A.hH(a)
switch(a.h(0,"type")){case"straight":return new A.dy(A.bG(a.h(0,k)))
case"polyline":return new A.dq(h.$1(j),A.A(a.h(0,"maxVertices")),A.A(a.h(0,"maxVisibilityTests")),u.fu.a(A.iO(u.f.a(a.h(0,"fallback")))))
case"orthogonal":t=h.$1(j)
s=A.A(a.h(0,"searchLimit"))
r=h.$1("bendPenalty")
q=h.$1("crossingPenalty")
p=h.$1("contactPenalty")
o=h.$1("overlapPenalty")
n=h.$1("edgeSeparation")
m=h.$1("parallelSpacing")
h=h.$1("loopExtent")
l=a.h(0,i)==null?null:A.d2(B.L,A.r(a.h(0,i)),u.f0)
return new A.bS(t,s,r,q,o,n,p,m,h,l,A.d2(B.L,A.r(a.h(0,"selfLoopSide")),u.f0),A.bG(a.h(0,k)),A.bG(a.h(0,"coordinateSharedPorts")),A.A(a.h(0,"optimizationPasses")),A.A(a.h(0,"optimizationBudget")),A.A(a.h(0,"optimizationEdgeLimit")),A.A(a.h(0,"optimizationSegmentLimit")))
default:throw A.e(A.d4("Unknown worker router "+A.H(a.h(0,"type"))))}},
l_(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2="sourcePort",b3="targetPort"
if(!J.a3(b4.h(0,"version"),1)||!J.a3(b4.h(0,"operation"),"routing"))throw A.e(B.a5)
t=A.f([],u.fn)
for(s=u.U,r=J.x(s.a(b4.h(0,"obstacleSets"))),q=u.T;r.k();){p=r.gl()
o=A.f([],q)
for(n=J.x(s.a(p));n.k();)o.push(A.iN(n.gl()))
t.push(o)}r=u.N
m=A.j(r,u.k)
for(q=u.f,o=q.a(b4.h(0,"requests")).gu(),o=o.gn(o),n=u.g,l=u.t,k=u.e;o.k();){j=o.gl()
i=q.a(j.b)
j=A.r(j.a)
h=A.iN(i.h(0,"source"))
g=A.iN(i.h(0,"target"))
f=A.d2(B.r,A.r(i.h(0,"orientation")),k)
e=A.bG(i.h(0,"selfLoop"))
d=A.bG(i.h(0,"feedback"))
c=A.A(i.h(0,"parallelIndex"))
b=A.A(i.h(0,"sourceIndex"))
a=A.A(i.h(0,"sourceCount"))
a0=A.A(i.h(0,"targetIndex"))
a1=A.A(i.h(0,"targetCount"))
a2=i.h(0,b2)==null?null:A.hG(i.h(0,b2))
a3=i.h(0,b3)==null?null:A.hG(i.h(0,b3))
a4=A.A(i.h(0,"obstacles"))
if(!(a4>=0&&a4<t.length))return A.a(t,a4)
a4=t[a4]
a5=A.f([],l)
for(a6=J.x(s.a(i.h(0,"occupiedRoutes")));a6.k();){a7=a6.gl()
a8=A.f([],n)
for(a9=J.x(s.a(a7));a9.k();)a8.push(A.hG(a9.gl()))
a5.push(a8)}a6=A.f([],n)
for(a8=J.x(s.a(i.h(0,"waypoints")));a8.k();)a6.push(A.hG(a8.gl()))
m.j(0,j,new A.aj(h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6))}b0=A.iO(q.a(b4.h(0,"router"))).aq(m)
t=A.j(r,u.h6)
for(s=new A.W(b0,A.n(b0).i("W<1,2>")).gn(0),q=u.K;s.k();){b1=s.d
o=b1.a
n=b1.b
l=n.a
k=A.u(l)
j=k.i("O<1,k<h>>")
l=A.t(new A.O(l,k.i("k<h>(1)").a(A.mr()),j),j.i("q.E"))
t.j(0,o,A.ar(["points",l,"avoidedObstacles",n.b],r,q))}return A.ar(["version",1,"operation","routing","routes",t],r,u.X)},
hH:function hH(a){this.a=a},
iF(a,b,c){var t=a.BYTES_PER_ELEMENT,s=(A.dt(b,c,B.b.ai(a.byteLength,t))-b)*t
if(B.b.R(s,8)!==0)throw A.e(A.z("The number of bytes to view must be a multiple of 8",null))
return J.kp(B.h.gcu(a),a.byteOffset+b*t,B.b.S(s,8))},
ka(a){return v.mangledGlobalNames[a]},
mt(a){throw A.a_(new A.bQ("Field '"+a+"' has been assigned during initialization."),new Error())},
dO(){throw A.a_(A.kO(""),new Error())},
j8(){throw A.a_(A.kN(""),new Error())},
lz(a,b,c){u.a.a(a)
if(A.A(c)>=1)return a.$1(b)
return a.$0()},
k6(a,b,c){A.j2(c,u.o,"T","min")
return Math.min(c.a(a),c.a(b))},
k5(a,b,c){A.j2(c,u.o,"T","max")
return Math.max(c.a(a),c.a(b))},
kx(a){u.H.a(a)
return A.f([a.a,a.b],u.n)},
iC(a){var t=J.M(a),s=A.D(t.h(a,0))
t=A.D(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.e(B.a3)
return new A.b(s,t)},
dP(a){var t,s=J.M(a),r=A.D(s.h(a,0)),q=A.D(s.h(a,1)),p=A.D(s.h(a,2))
s=A.D(s.h(a,3))
t=new A.l(r,q,p,s)
if(!t.gbO(0)||p-r<0||s-q<0)throw A.e(B.a4)
return t},
kw(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(!J.a3(a6.h(0,"version"),1)||!J.a3(a6.h(0,"operation"),"branch"))throw A.e(B.a6)
t=a6.h(0,"boundary")
s=A.r(a6.h(0,"source"))
r=u.f
q=u.N
p=A.iK(r.a(a6.h(0,"targetIds")),q,q)
o=A.iC(a6.h(0,"origin"))
n=A.dP(a6.h(0,"parent"))
m=u.z
l=A.j(q,m)
for(k=r.a(a6.h(0,"targets")).gu(),k=k.gn(k);k.k();){j=k.gl()
l.j(0,A.r(j.a),A.dP(j.b))}k=u.H
j=A.j(q,k)
for(i=r.a(a6.h(0,"ports")).gu(),i=i.gn(i);i.k();){h=i.gl()
j.j(0,A.r(h.a),A.iC(h.b))}i=A.f([],u.T)
for(h=u.U,g=J.x(h.a(a6.h(0,"obstacles")));g.k();)i.push(A.dP(g.gl()))
g=A.f([],u.t)
for(f=J.x(h.a(a6.h(0,"occupied"))),e=u.g;f.k();){d=f.gl()
c=A.f([],e)
for(b=J.x(h.a(d));b.k();)c.push(A.iC(b.gl()))
g.push(c)}f=A.d2(B.r,A.r(a6.h(0,"orientation")),u.e)
if(t==null)e=null
else{e=J.M(t)
e=new A.eB(A.D(e.h(t,0)),A.D(e.h(t,1)))}c=A.f([],u.l)
for(b=J.x(h.a(a6.h(0,"groups"))),a=u.h;b.k();){a0=b.gl()
a1=J.M(a0)
a2=A.r(a1.h(a0,"id"))
a3=A.cQ(a1.h(a0,"parent"))
a1=A.am(h.a(a1.h(a0,"members")),!0,q)
a4=A.cj(q)
a4.t(0,a1)
c.push(new A.a4(a2,"",a3,!1,new A.aU(a4,a)))}h=A.j(q,m)
for(b=r.a(a6.h(0,"bounds")).gu(),b=b.gn(b);b.k();){a=b.gl()
h.j(0,A.r(a.a),A.dP(a.b))}p=A.ad(p,q,q)
l=A.ad(l,q,m)
k=A.ad(j,q,k)
c=A.an(c,u.R)
m=A.ad(h,q,m)
r=A.iO(r.a(a6.h(0,"router")))
h=A.D(a6.h(0,"clearance"))
j=A.i8(a6.h(0,"fraction"))
if(j==null)j=null
a5=e!=null&&c.length!==0?A.mq(e,m,c,i,g,f,o,n,r,s,p,k,l):new A.dR(h,j).bR(i,g,f,o,n,r,k,l)
s=a5.a
r=A.u(s)
p=r.i("O<1,k<h>>")
s=A.t(new A.O(s,r.i("k<h>(1)").a(A.ic()),p),p.i("q.E"))
r=a5.b
p=A.u(r)
o=p.i("O<1,k<h>>")
r=A.t(new A.O(r,p.i("k<h>(1)").a(A.ic()),o),o.i("q.E"))
p=u.I
o=A.j(q,p)
for(n=a5.c.gu(),n=n.gn(n),m=u.r;n.k();){l=n.gl()
k=l.a
l=J.aY(l.b,A.ic(),m)
l=A.t(l,l.$ti.i("q.E"))
o.j(0,k,l)}p=A.j(q,p)
for(n=a5.d.gu(),n=n.gn(n);n.k();){l=n.gl()
k=l.a
l=J.aY(l.b,A.ic(),m)
l=A.t(l,l.$ti.i("q.E"))
p.j(0,k,l)}return A.ar(["version",1,"stem",s,"bus",r,"branches",o,"paths",p,"avoided",a5.e],q,u.X)},
m9(a){var t,s=a.h(0,"operation")
A:{if(s==null||"layout"===s){t=A.kQ(a)
break A}if("routing"===s){t=A.l_(a)
break A}if("branch"===s){t=A.kw(a)
break A}t=A.aX(A.d4("Unknown geometry operation "+A.H(s)))}return t},
kQ(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!J.a3(a.h(0,"version"),1))throw A.e(A.d4("Unsupported layout protocol"))
t=u.U
s=u.N
r=A.am(t.a(a.h(0,"nodes")),!0,s)
q=A.f([],u.b)
for(p=J.x(t.a(a.h(0,"edges")));p.k();){o=p.gl()
n=J.M(o)
q.push(new A.J(A.r(n.h(o,0)),A.r(n.h(o,1)),A.r(n.h(o,2)),null,null,null,B.f))}p=A.f([],u.l)
for(n=J.x(t.a(a.h(0,"groups"))),m=u.h;n.k();){l=n.gl()
k=J.M(l)
j=A.r(k.h(l,"id"))
i=A.cQ(k.h(l,"parent"))
k=A.am(t.a(k.h(l,"members")),!0,s)
h=A.cj(s)
h.t(0,k)
p.push(new A.a4(j,"",i,!1,new A.aU(h,m)))}g=A.d1(q,p,r)
t=A.j(s,u.Y)
for(r=u.f,q=r.a(a.h(0,"sizes")).gu(),q=q.gn(q);q.k();){p=q.gl()
n=A.r(p.a)
p=p.b
m=J.M(p)
t.j(0,n,new A.af(A.D(m.h(p,0)),A.D(m.h(p,1))))}r=r.a(a.h(0,"algorithm"))
r=$.kd().aa(r)
q=A.A(a.h(0,"orientation"))
if(!(q>=0&&q<4))return A.a(B.r,q)
q=B.r[q]
p=A.D(a.h(0,"spacing"))
n=A.D(a.h(0,"runSpacing"))
m=A.cQ(a.h(0,"levelAlignment"))
if(m==null)m="center"
f=r.ab(A.ci(g,A.d2(B.ai,m,u.ej),q,n,t,p))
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
t=A.t(t,t.$ti.c)
p.j(0,"feedback",t)
p.j(0,"diagnostics",f.f)
return p}},B={}
var w=[A,J,B]
var $={}
A.iH.prototype={}
J.d9.prototype={
M(a,b){return a===b},
gJ(a){return A.dr(a)},
q(a){return"Instance of '"+A.ds(a)+"'"},
gK(a){return A.bc(A.iX(this))}}
J.dc.prototype={
q(a){return String(a)},
gJ(a){return a?519018:218159},
gK(a){return A.bc(u.y)},
$iL:1,
$ip:1}
J.cf.prototype={
M(a,b){return null==b},
q(a){return"null"},
gJ(a){return 0},
$iL:1}
J.cg.prototype={$iX:1}
J.be.prototype={
gJ(a){return 0},
q(a){return String(a)}}
J.dp.prototype={}
J.bX.prototype={}
J.b4.prototype={
q(a){var t=a[$.kc()]
if(t==null)t=a[$.ja()]
if(t==null)return this.c_(a)
return"JavaScript function for "+J.bd(t)},
$ib3:1}
J.bO.prototype={
gJ(a){return 0},
q(a){return String(a)}}
J.bP.prototype={
gJ(a){return 0},
q(a){return String(a)}}
J.y.prototype={
p(a,b){A.u(a).c.a(b)
a.$flags&1&&A.G(a,29)
a.push(b)},
ci(a,b,c){var t,s,r,q,p
A.u(a).i("p(1)").a(b)
t=[]
s=a.length
for(r=0;r<s;++r){q=a[r]
if(!b.$1(q))t.push(q)
if(a.length!==s)throw A.e(A.R(a))}p=t.length
if(p===s)return
this.sm(a,p)
for(r=0;r<t.length;++r)a[r]=t[r]},
t(a,b){var t
A.u(a).i("i<1>").a(b)
a.$flags&1&&A.G(a,"addAll",2)
if(Array.isArray(b)){this.c3(a,b)
return}for(t=J.x(b);t.k();)a.push(t.gl())},
c3(a,b){var t,s
u.gn.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.e(A.R(a))
for(s=0;s<t;++s)a.push(b[s])},
cz(a){a.$flags&1&&A.G(a,"clear","clear")
a.length=0},
L(a,b){var t,s
A.u(a).i("~(1)").a(b)
t=a.length
for(s=0;s<t;++s){b.$1(a[s])
if(a.length!==t)throw A.e(A.R(a))}},
a3(a,b,c){var t=A.u(a)
return new A.O(a,t.C(c).i("1(2)").a(b),t.i("@<1>").C(c).i("O<1,2>"))},
am(a,b){var t,s=A.al(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.j(s,t,A.H(a[t]))
return s.join(b)},
cY(a,b){return A.iQ(a,0,A.j0(b,"count",u.S),A.u(a).c)},
V(a,b){var t,s,r
A.u(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.e(A.ak())
if(0>=t)return A.a(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.e(A.R(a))}return s},
T(a,b,c,d){var t,s,r
d.a(b)
A.u(a).C(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.e(A.R(a))}return s},
cK(a,b,c){var t,s,r,q=A.u(a)
q.i("p(1)").a(b)
q.i("1()?").a(c)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.e(A.R(a))}q=c.$0()
return q},
F(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gD(a){if(a.length>0)return a[0]
throw A.e(A.ak())},
gP(a){var t=a.length
if(t>0)return a[t-1]
throw A.e(A.ak())},
gbZ(a){var t=a.length
if(t===1){if(0>=t)return A.a(a,0)
return a[0]}if(t===0)throw A.e(A.ak())
throw A.e(A.kI())},
a1(a,b,c,d,e){var t,s,r,q
A.u(a).i("i<1>").a(d)
a.$flags&2&&A.G(a,5)
A.dt(b,c,a.length)
t=c-b
if(t===0)return
A.bT(e,"skipCount")
s=d
r=J.M(s)
if(e+t>r.gm(s))throw A.e(A.jm())
if(e<b)for(q=t-1;q>=0;--q)a[b+q]=r.h(s,e+q)
else for(q=0;q<t;++q)a[b+q]=r.h(s,e+q)},
G(a,b){var t,s
A.u(a).i("p(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.e(A.R(a))}return!1},
O(a,b){var t,s
A.u(a).i("p(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.e(A.R(a))}return!0},
gbQ(a){return new A.U(a,A.u(a).i("U<1>"))},
N(a,b){var t,s,r,q,p,o=A.u(a)
o.i("c(1,1)?").a(b)
a.$flags&2&&A.G(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.lJ()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.a0()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.m4(b,2))
if(q>0)this.cj(a,q)},
Z(a){return this.N(a,null)},
cj(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
cL(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.a(a,t)
if(J.a3(a[t],b))return t}return-1},
A(a,b){var t
for(t=0;t<a.length;++t)if(J.a3(a[t],b))return!0
return!1},
gv(a){return a.length===0},
gal(a){return a.length!==0},
q(a){return A.eQ(a,"[","]")},
gn(a){return new J.bn(a,a.length,A.u(a).i("bn<1>"))},
gJ(a){return A.dr(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.G(a,"set length","change the length of")
if(b>a.length)A.u(a).c.a(null)
a.length=b},
h(a,b){A.A(b)
if(!(b>=0&&b<a.length))throw A.e(A.dN(a,b))
return a[b]},
j(a,b,c){A.u(a).c.a(c)
a.$flags&2&&A.G(a)
if(!(b>=0&&b<a.length))throw A.e(A.dN(a,b))
a[b]=c},
$ia9:1,
$iw:1,
$ii:1,
$ik:1}
J.da.prototype={
d0(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.ds(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.eR.prototype={}
J.bn.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.v(r)
throw A.e(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iS:1}
J.bN.prototype={
H(a,b){var t
A.D(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gb4(b)
if(this.gb4(a)===t)return 0
if(this.gb4(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gb4(a){return a===0?1/a<0:a<0},
bS(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.e(A.ay(""+a+".toInt()"))},
cv(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.e(A.ay(""+a+".ceil()"))},
aF(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.e(A.ay(""+a+".floor()"))},
bF(a,b,c){if(this.H(b,c)>0)throw A.e(A.k_(b))
if(this.H(a,b)<0)return b
if(this.H(a,c)>0)return c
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
return this.bz(a,b)},
S(a,b){return(a|0)===a?a/b|0:this.bz(a,b)},
bz(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.e(A.ay("Result of truncating division is "+A.H(t)+": "+A.H(a)+" ~/ "+b))},
aZ(a,b){var t
if(a>0)t=this.cn(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cn(a,b){return b>31?0:a>>>b},
gK(a){return A.bc(u.o)},
$ib_:1,
$ih:1,
$iag:1}
J.ce.prototype={
gK(a){return A.bc(u.S)},
$iL:1,
$ic:1}
J.dd.prototype={
gK(a){return A.bc(u.V)},
$iL:1}
J.br.prototype={
aw(a,b,c){return a.substring(b,A.dt(b,c,a.length))},
H(a,b){var t
A.r(b)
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
gK(a){return A.bc(u.N)},
gm(a){return a.length},
h(a,b){A.A(b)
if(b>=a.length)throw A.e(A.dN(a,b))
return a[b]},
$ia9:1,
$iL:1,
$ib_:1,
$id:1}
A.bY.prototype={
gn(a){var t=this.a
return new A.c7(t.gn(t),A.n(this).i("c7<1,2>"))},
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gD(a){var t=this.a
return A.n(this).y[1].a(t.gD(t))},
A(a,b){return this.a.A(0,b)},
q(a){return this.a.q(0)}}
A.c7.prototype={
k(){return this.a.k()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iS:1}
A.bo.prototype={}
A.cz.prototype={$iw:1}
A.bp.prototype={
a6(a,b,c){return new A.bp(this.a,this.$ti.i("@<1,2>").C(b).C(c).i("bp<1,2,3,4>"))},
B(a){return this.a.B(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
j(a,b,c){var t=this.$ti
t.y[2].a(b)
t.y[3].a(c)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
L(a,b){this.a.L(0,new A.e4(this,this.$ti.i("~(3,4)").a(b)))},
gE(){var t=this.$ti
return A.ji(this.a.gE(),t.c,t.y[2])},
gI(){var t=this.$ti
return A.ji(this.a.gI(),t.y[1],t.y[3])},
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gu(){return this.a.gu().a3(0,new A.e3(this),this.$ti.i("E<3,4>"))}}
A.e4.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.e3.prototype={
$1(a){var t=this.a.$ti
t.i("E<1,2>").a(a)
return new A.E(t.y[2].a(a.a),t.y[3].a(a.b),t.i("E<3,4>"))},
$S(){return this.a.$ti.i("E<3,4>(E<1,2>)")}}
A.bQ.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.hJ.prototype={}
A.w.prototype={}
A.q.prototype={
gn(a){var t=this
return new A.K(t,t.gm(t),A.n(t).i("K<q.E>"))},
gv(a){return this.gm(this)===0},
gD(a){if(this.gm(this)===0)throw A.e(A.ak())
return this.F(0,0)},
A(a,b){var t,s=this,r=s.gm(s)
for(t=0;t<r;++t){if(J.a3(s.F(0,t),b))return!0
if(r!==s.gm(s))throw A.e(A.R(s))}return!1},
am(a,b){var t,s,r,q=this,p=q.gm(q)
if(b.length!==0){if(p===0)return""
t=A.H(q.F(0,0))
if(p!==q.gm(q))throw A.e(A.R(q))
for(s=t,r=1;r<p;++r){s=s+b+A.H(q.F(0,r))
if(p!==q.gm(q))throw A.e(A.R(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.H(q.F(0,r))
if(p!==q.gm(q))throw A.e(A.R(q))}return s.charCodeAt(0)==0?s:s}},
a3(a,b,c){var t=A.n(this)
return new A.O(this,t.C(c).i("1(q.E)").a(b),t.i("@<q.E>").C(c).i("O<1,2>"))},
V(a,b){var t,s,r,q=this
A.n(q).i("q.E(q.E,q.E)").a(b)
t=q.gm(q)
if(t===0)throw A.e(A.ak())
s=q.F(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.F(0,r))
if(t!==q.gm(q))throw A.e(A.R(q))}return s},
bT(a){var t,s=this,r=A.cj(A.n(s).i("q.E"))
for(t=0;t<s.gm(s);++t)r.p(0,s.F(0,t))
return r}}
A.a0.prototype={
a9(a,b,c,d){var t,s=this.b
A.bT(s,"start")
t=this.c
if(t!=null){A.bT(t,"end")
if(s>t)throw A.e(A.bi(s,0,t,"start",null))}},
gc9(){var t=J.ah(this.a),s=this.c
if(s==null||s>t)return t
return s},
gco(){var t=J.ah(this.a),s=this.b
if(s>t)return t
return s},
gm(a){var t,s=J.ah(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
F(a,b){var t=this,s=t.gco()+b
if(b<0||s>=t.gc9())throw A.e(A.eP(b,t.gm(0),t,null,"index"))
return J.jb(t.a,s)},
b6(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.M(o),m=n.gm(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.iG(0,o):J.jo(0,o)}s=A.al(t,n.F(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.j(s,r,n.F(o,p+r))
if(n.gm(o)<m)throw A.e(A.R(q))}return s},
ag(a){return this.b6(0,!0)}}
A.K.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.M(r),p=q.gm(r)
if(s.b!==p)throw A.e(A.R(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.F(r,t);++s.c
return!0},
$iS:1}
A.ao.prototype={
gn(a){return new A.cl(J.x(this.a),this.b,A.n(this).i("cl<1,2>"))},
gm(a){return J.ah(this.a)},
gv(a){return J.cU(this.a)},
gD(a){return this.b.$1(J.kr(this.a))}}
A.b0.prototype={$iw:1}
A.cl.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gl())
return!0}t.a=null
return!1},
gl(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iS:1}
A.O.prototype={
gm(a){return J.ah(this.a)},
F(a,b){return this.b.$1(J.jb(this.a,b))}}
A.F.prototype={
gn(a){return new A.ac(J.x(this.a),this.b,this.$ti.i("ac<1>"))}}
A.ac.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iS:1}
A.cc.prototype={
gn(a){return B.W},
gv(a){return!0},
gm(a){return 0},
gD(a){throw A.e(A.ak())},
A(a,b){return!1}}
A.cd.prototype={
k(){return!1},
gl(){throw A.e(A.ak())},
$iS:1}
A.T.prototype={
sm(a,b){throw A.e(A.ay("Cannot change the length of a fixed-length list"))},
p(a,b){A.a2(a).i("T.E").a(b)
throw A.e(A.ay("Cannot add to a fixed-length list"))}}
A.U.prototype={
gm(a){return J.ah(this.a)},
F(a,b){var t=this.a,s=J.M(t)
return s.F(t,s.gm(t)-1-b)}}
A.Q.prototype={$r:"+(1,2)",$s:1}
A.cI.prototype={$r:"+(1,2,3)",$s:2}
A.c9.prototype={}
A.c8.prototype={
a6(a,b,c){var t=A.n(this)
return A.jt(this,t.c,t.y[1],b,c)},
gv(a){return this.gm(this)===0},
q(a){return A.iM(this)},
j(a,b,c){var t=A.n(this)
t.c.a(b)
t.y[1].a(c)
A.kD()},
gu(){return new A.aW(this.cJ(),A.n(this).i("aW<E<1,2>>"))},
cJ(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gu(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gE(),p=p.gn(p),o=A.n(t),n=o.y[1],o=o.i("E<1,2>")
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
gbo(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
B(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.B(b))return null
return this.b[this.a[b]]},
L(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbo()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gE(){return new A.bD(this.gbo(),this.$ti.i("bD<1>"))},
gI(){return new A.bD(this.b,this.$ti.i("bD<2>"))}}
A.bD.prototype={
gm(a){return this.a.length},
gv(a){return 0===this.a.length},
gn(a){var t=this.a
return new A.bE(t,t.length,this.$ti.i("bE<1>"))}}
A.bE.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iS:1}
A.ca.prototype={
p(a,b){A.n(this).c.a(b)
A.kE()}}
A.cb.prototype={
gm(a){return this.b},
gv(a){return this.b===0},
gn(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bE(t,t.length,s.$ti.i("bE<1>"))},
A(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.d7.prototype={
M(a,b){if(b==null)return!1
return b instanceof A.aN&&this.a.M(0,b.a)&&A.j4(this)===A.j4(b)},
gJ(a){return A.cs(this.a,A.j4(this),B.i,B.i)},
q(a){var t=B.a.am([A.bc(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+t+">")}}
A.aN.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.mk(A.id(this.a),this.$ti)}}
A.cu.prototype={}
A.hQ.prototype={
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
A.cr.prototype={
q(a){return"Null check operator used on a null value"}}
A.de.prototype={
q(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.dB.prototype={
q(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.fI.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ai.prototype={
q(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.kb(s==null?"unknown":s)+"'"},
$ib3:1,
gd5(){return this},
$C:"$1",
$R:1,
$D:null}
A.cX.prototype={$C:"$0",$R:0}
A.cY.prototype={$C:"$2",$R:2}
A.dz.prototype={}
A.dx.prototype={
q(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.kb(t)+"'"}}
A.bK.prototype={
M(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bK))return!1
return this.$_target===b.$_target&&this.a===b.a},
gJ(a){return(A.k7(this.a)^A.dr(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.ds(this.a)+"'")}}
A.dv.prototype={
q(a){return"RuntimeError: "+this.a}}
A.b5.prototype={
gm(a){return this.a},
gv(a){return this.a===0},
gE(){return new A.N(this,A.n(this).i("N<1>"))},
gI(){return new A.C(this,A.n(this).i("C<2>"))},
gu(){return new A.W(this,A.n(this).i("W<1,2>"))},
B(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.cN(a)},
cN(a){var t=this.d
if(t==null)return!1
return this.b2(this.bl(t,a),a)>=0},
t(a,b){A.n(this).i("o<1,2>").a(b).L(0,new A.eS(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.cO(b)},
cO(a){var t,s,r=this.d
if(r==null)return null
t=this.bl(r,a)
s=this.b2(t,a)
if(s<0)return null
return t[s].b},
j(a,b,c){var t,s,r=this,q=A.n(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.be(t==null?r.b=r.aW():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.be(s==null?r.c=r.aW():s,b,c)}else r.cP(b,c)},
cP(a,b){var t,s,r,q,p=this,o=A.n(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aW()
s=p.bN(a)
r=t[s]
if(r==null)t[s]=[p.aX(a,b)]
else{q=p.b2(r,a)
if(q>=0)r[q].b=b
else r.push(p.aX(a,b))}},
aI(a,b){var t,s,r=this,q=A.n(r)
q.c.a(a)
q.i("2()").a(b)
if(r.B(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
L(a,b){var t,s,r=this
A.n(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.e(A.R(r))
t=t.c}},
be(a,b,c){var t,s=A.n(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aX(b,c)
else t.b=c},
aX(a,b){var t=this,s=A.n(t),r=new A.fE(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
bN(a){return J.av(a)&1073741823},
bl(a,b){return a[this.bN(b)]},
b2(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a3(a[s].a,b))return s
return-1},
q(a){return A.iM(this)},
aW(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ijq:1}
A.eS.prototype={
$2(a,b){var t=this.a,s=A.n(t)
t.j(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.n(this.a).i("~(1,2)")}}
A.fE.prototype={}
A.N.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.aC(t,t.r,t.e,this.$ti.i("aC<1>"))},
A(a,b){return this.a.B(b)}}
A.aC.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.R(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iS:1}
A.C.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.aa(t,t.r,t.e,this.$ti.i("aa<1>"))}}
A.aa.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.e(A.R(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iS:1}
A.W.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.at(t,t.r,t.e,this.$ti.i("at<1,2>"))}}
A.at.prototype={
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
$iS:1}
A.ii.prototype={
$1(a){return this.a(a)},
$S:20}
A.ij.prototype={
$2(a,b){return this.a(a,b)},
$S:103}
A.ik.prototype={
$1(a){return this.a(A.r(a))},
$S:34}
A.ba.prototype={
q(a){return this.bA(!1)},
bA(a){var t,s,r,q,p,o=this.ca(),n=this.aT(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.jw(p):m+A.H(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
ca(){var t,s=this.$s
while($.i2.length<=s)B.a.p($.i2,null)
t=$.i2[s]
if(t==null){t=this.c5()
B.a.j($.i2,s,t)}return t},
c5(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.db(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.j(k,r,s[t])}}return A.an(k,l)}}
A.bZ.prototype={
aT(){return[this.a,this.b]},
M(a,b){if(b==null)return!1
return b instanceof A.bZ&&this.$s===b.$s&&J.a3(this.a,b.a)&&J.a3(this.b,b.b)},
gJ(a){return A.cs(this.$s,this.a,this.b,B.i)}}
A.c_.prototype={
aT(){return[this.a,this.b,this.c]},
M(a,b){var t=this
if(b==null)return!1
return b instanceof A.c_&&t.$s===b.$s&&J.a3(t.a,b.a)&&J.a3(t.b,b.b)&&J.a3(t.c,b.c)},
gJ(a){var t=this
return A.cs(t.$s,t.a,t.b,t.c)}}
A.bw.prototype={
gK(a){return B.av},
bD(a,b,c){return new Float64Array(a,b,c)},
$iL:1,
$ibw:1}
A.cp.prototype={
gcu(a){if(((a.$flags|0)&2)!==0)return new A.i6(a.buffer)
else return a.buffer},
cc(a,b,c,d){var t=A.bi(b,0,c,d,null)
throw A.e(t)},
bg(a,b,c,d){if(b>>>0!==b||b>c)this.cc(a,b,c,d)}}
A.i6.prototype={
bD(a,b,c){var t=A.kV(this.a,b,c)
t.$flags=3
return t}}
A.dh.prototype={
gK(a){return B.aw},
$iL:1}
A.a7.prototype={
gm(a){return a.length},
cm(a,b,c,d,e){var t,s,r
u.gu.a(d)
t=a.length
this.bg(a,b,t,"start")
this.bg(a,c,t,"end")
if(b>c)throw A.e(A.bi(b,0,c,null,null))
s=c-b
r=d.length
if(r-e<s)throw A.e(A.bV("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$ia9:1,
$ias:1}
A.bh.prototype={
h(a,b){A.A(b)
A.bb(b,a,a.length)
return a[b]},
j(a,b,c){A.Y(c)
a.$flags&2&&A.G(a)
A.bb(b,a,a.length)
a[b]=c},
a1(a,b,c,d,e){u.bM.a(d)
a.$flags&2&&A.G(a,5)
if(u.d4.b(d)){this.cm(a,b,c,d,e)
return}this.bd(a,b,c,d,e)},
aK(a,b,c,d){return this.a1(a,b,c,d,0)},
$iw:1,
$ii:1,
$ik:1}
A.co.prototype={
j(a,b,c){A.A(c)
a.$flags&2&&A.G(a)
A.bb(b,a,a.length)
a[b]=c},
a1(a,b,c,d,e){u.hb.a(d)
a.$flags&2&&A.G(a,5)
this.bd(a,b,c,d,e)},
aK(a,b,c,d){return this.a1(a,b,c,d,0)},
$iw:1,
$ii:1,
$ik:1}
A.di.prototype={
gK(a){return B.ax},
$iL:1}
A.cm.prototype={
gK(a){return B.ay},
$iL:1,
$ib1:1}
A.dj.prototype={
gK(a){return B.az},
h(a,b){A.A(b)
A.bb(b,a,a.length)
return a[b]},
$iL:1}
A.cn.prototype={
gK(a){return B.aA},
h(a,b){A.A(b)
A.bb(b,a,a.length)
return a[b]},
$iL:1,
$id8:1}
A.dk.prototype={
gK(a){return B.aB},
h(a,b){A.A(b)
A.bb(b,a,a.length)
return a[b]},
$iL:1}
A.dl.prototype={
gK(a){return B.aD},
h(a,b){A.A(b)
A.bb(b,a,a.length)
return a[b]},
$iL:1}
A.dm.prototype={
gK(a){return B.aE},
h(a,b){A.A(b)
A.bb(b,a,a.length)
return a[b]},
$iL:1}
A.cq.prototype={
gK(a){return B.aF},
gm(a){return a.length},
h(a,b){A.A(b)
A.bb(b,a,a.length)
return a[b]},
$iL:1}
A.dn.prototype={
gK(a){return B.aG},
gm(a){return a.length},
h(a,b){A.A(b)
A.bb(b,a,a.length)
return a[b]},
$iL:1,
$iiS:1}
A.cE.prototype={}
A.cF.prototype={}
A.cG.prototype={}
A.cH.prototype={}
A.aE.prototype={
i(a){return A.cN(v.typeUniverse,this,a)},
C(a){return A.jO(v.typeUniverse,this,a)}}
A.dE.prototype={}
A.i4.prototype={
q(a){return A.ap(this.a,null)}}
A.dD.prototype={
q(a){return this.a}}
A.c0.prototype={}
A.aF.prototype={
gl(){var t=this.b
return t==null?this.$ti.c.a(t):t},
ck(a,b){var t,s,r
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
p.d=null}r=p.ck(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.jI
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
p.a=A.jI
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.e(A.bV("sync*"))}return!1},
da(a){var t,s,r=this
if(a instanceof A.aW){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.p(s,r.a)
r.a=t
return 2}else{r.d=J.x(a)
return 2}},
$iS:1}
A.aW.prototype={
gn(a){return new A.aF(this.a(),this.$ti.i("aF<1>"))}}
A.aV.prototype={
gn(a){var t=this,s=new A.a1(t,t.r,A.n(t).i("a1<1>"))
s.c=t.e
return s},
gm(a){return this.a},
gv(a){return this.a===0},
A(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.Q.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.Q.a(s[b])!=null}else return this.c7(b)},
c7(a){var t=this.d
if(t==null)return!1
return this.bj(t[this.bi(a)],a)>=0},
L(a,b){var t,s,r=this,q=A.n(r)
q.i("~(1)").a(b)
t=r.e
s=r.r
for(q=q.c;t!=null;){b.$1(q.a(t.a))
if(s!==r.r)throw A.e(A.R(r))
t=t.b}},
gD(a){var t=this.e
if(t==null)throw A.e(A.bV("No elements"))
return A.n(this).c.a(t.a)},
p(a,b){var t,s,r=this
A.n(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.bh(t==null?r.b=A.iT():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.bh(s==null?r.c=A.iT():s,b)}else return r.aA(b)},
aA(a){var t,s,r,q=this
A.n(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.iT()
s=q.bi(a)
r=t[s]
if(r==null)t[s]=[q.aN(a)]
else{if(q.bj(r,a)>=0)return!1
r.push(q.aN(a))}return!0},
bh(a,b){A.n(this).c.a(b)
if(u.Q.a(a[b])!=null)return!1
a[b]=this.aN(b)
return!0},
aN(a){var t=this,s=new A.dH(A.n(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
bi(a){return J.av(a)&1073741823},
bj(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a3(a[s].a,b))return s
return-1},
$ijs:1}
A.dH.prototype={}
A.a1.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.e(A.R(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iS:1}
A.fF.prototype={
$2(a,b){this.a.j(0,this.b.a(a),this.c.a(b))},
$S:49}
A.B.prototype={
gn(a){return new A.K(a,this.gm(a),A.a2(a).i("K<B.E>"))},
F(a,b){return this.h(a,b)},
L(a,b){var t,s
A.a2(a).i("~(B.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){b.$1(this.h(a,s))
if(t!==this.gm(a))throw A.e(A.R(a))}},
gv(a){return this.gm(a)===0},
gal(a){return this.gm(a)!==0},
gD(a){if(this.gm(a)===0)throw A.e(A.ak())
return this.h(a,0)},
gP(a){if(this.gm(a)===0)throw A.e(A.ak())
return this.h(a,this.gm(a)-1)},
G(a,b){var t,s
A.a2(a).i("p(B.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gm(a))throw A.e(A.R(a))}return!1},
a3(a,b,c){var t=A.a2(a)
return new A.O(a,t.C(c).i("1(B.E)").a(b),t.i("@<B.E>").C(c).i("O<1,2>"))},
T(a,b,c,d){var t,s,r
d.a(b)
A.a2(a).C(d).i("1(1,B.E)").a(c)
t=this.gm(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gm(a))throw A.e(A.R(a))}return s},
b6(a,b){var t,s,r,q,p=this
if(p.gm(a)===0){t=J.iG(0,A.a2(a).i("B.E"))
return t}s=p.h(a,0)
r=A.al(p.gm(a),s,!0,A.a2(a).i("B.E"))
for(q=1;q<p.gm(a);++q)B.a.j(r,q,p.h(a,q))
return r},
ag(a){return this.b6(a,!0)},
p(a,b){var t
A.a2(a).i("B.E").a(b)
t=this.gm(a)
this.sm(a,t+1)
this.j(a,t,b)},
N(a,b){var t,s=A.a2(a)
s.i("c(B.E,B.E)?").a(b)
t=b==null?A.m3():b
A.dw(a,0,this.gm(a)-1,t,s.i("B.E"))},
Z(a){return this.N(a,null)},
bL(a,b,c,d){var t
A.a2(a).i("B.E?").a(d)
A.dt(b,c,this.gm(a))
for(t=b;t<c;++t)this.j(a,t,d)},
a1(a,b,c,d,e){var t,s,r
A.a2(a).i("i<B.E>").a(d)
A.dt(b,c,this.gm(a))
t=c-b
if(t===0)return
A.bT(e,"skipCount")
if(e+t>d.length)throw A.e(A.jm())
if(e<b)for(s=t-1;s>=0;--s){r=e+s
if(!(r<d.length))return A.a(d,r)
this.j(a,b+s,d[r])}else for(s=0;s<t;++s){r=e+s
if(!(r<d.length))return A.a(d,r)
this.j(a,b+s,d[r])}},
aK(a,b,c,d){return this.a1(a,b,c,d,0)},
ah(a,b,c){A.a2(a).i("i<B.E>").a(c)
this.aK(a,b,b+c.length,c)},
gbQ(a){return new A.U(a,A.a2(a).i("U<B.E>"))},
q(a){return A.eQ(a,"[","]")},
$iw:1,
$ii:1,
$ik:1}
A.I.prototype={
a6(a,b,c){var t=A.n(this)
return A.jt(this,t.i("I.K"),t.i("I.V"),b,c)},
L(a,b){var t,s,r,q=A.n(this)
q.i("~(I.K,I.V)").a(b)
for(t=this.gE(),t=t.gn(t),q=q.i("I.V");t.k();){s=t.gl()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gu(){return this.gE().a3(0,new A.fG(this),A.n(this).i("E<I.K,I.V>"))},
an(a,b,c,d){var t,s,r,q,p,o=A.n(this)
o.C(c).C(d).i("E<1,2>(I.K,I.V)").a(b)
t=A.j(c,d)
for(s=this.gE(),s=s.gn(s),o=o.i("I.V");s.k();){r=s.gl()
q=this.h(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.j(0,p.a,p.b)}return t},
B(a){return this.gE().A(0,a)},
gm(a){var t=this.gE()
return t.gm(t)},
gv(a){var t=this.gE()
return t.gv(t)},
gI(){return new A.cC(this,A.n(this).i("cC<I.K,I.V>"))},
q(a){return A.iM(this)},
$io:1}
A.fG.prototype={
$1(a){var t=this.a,s=A.n(t)
s.i("I.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("I.V").a(t)
return new A.E(a,t,s.i("E<I.K,I.V>"))},
$S(){return A.n(this.a).i("E<I.K,I.V>(I.K)")}}
A.fH.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.H(a)
s.a=(s.a+=t)+": "
t=A.H(b)
s.a+=t},
$S:16}
A.cC.prototype={
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gD(a){var t=this.a,s=t.gE()
s=t.h(0,s.gD(s))
return s==null?this.$ti.y[1].a(s):s},
gn(a){var t=this.a,s=t.gE()
return new A.cD(s.gn(s),t,this.$ti.i("cD<1,2>"))}}
A.cD.prototype={
k(){var t=this,s=t.a
if(s.k()){t.c=t.b.h(0,s.gl())
return!0}t.c=null
return!1},
gl(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iS:1}
A.cO.prototype={
j(a,b,c){var t=A.n(this)
t.c.a(b)
t.y[1].a(c)
throw A.e(A.ay("Cannot modify unmodifiable map"))}}
A.bv.prototype={
a6(a,b,c){return this.a.a6(0,b,c)},
h(a,b){return this.a.h(0,b)},
j(a,b,c){var t=A.n(this)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
B(a){return this.a.B(a)},
L(a,b){this.a.L(0,A.n(this).i("~(1,2)").a(b))},
gv(a){var t=this.a
return t.gv(t)},
gm(a){var t=this.a
return t.gm(t)},
gE(){return this.a.gE()},
q(a){return this.a.q(0)},
gI(){return this.a.gI()},
gu(){return this.a.gu()},
$io:1}
A.bC.prototype={
a6(a,b,c){return new A.bC(this.a.a6(0,b,c),b.i("@<0>").C(c).i("bC<1,2>"))}}
A.ck.prototype={
gn(a){var t=this
return new A.cB(t,t.c,t.d,t.b,t.$ti.i("cB<1>"))},
gv(a){return this.b===this.c},
gm(a){return(this.c-this.b&this.a.length-1)>>>0},
gD(a){var t,s=this,r=s.b
if(r===s.c)throw A.e(A.ak())
t=s.a
if(!(r<t.length))return A.a(t,r)
r=t[r]
return r==null?s.$ti.c.a(r):r},
F(a,b){var t,s,r,q=this
A.jl(b,q.gm(0),q)
t=q.a
s=t.length
r=(q.b+b&s-1)>>>0
if(!(r>=0&&r<s))return A.a(t,r)
r=t[r]
return r==null?q.$ti.c.a(r):r},
t(a,b){var t,s
this.$ti.i("i<1>").a(b)
for(t=J.x(b.a),s=new A.ac(t,b.b,b.$ti.i("ac<1>"));s.k();)this.aA(t.gl())},
q(a){return A.eQ(this,"{","}")},
aA(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.a.j(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.al(s*2,null,!1,o.i("1?"))
o=p.a
t=p.b
q=o.length-t
B.a.a1(r,0,q,o,t)
B.a.a1(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.cB.prototype={
gl(){var t=this.e
return t==null?this.$ti.c.a(t):t},
k(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.aX(A.R(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.a(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iS:1}
A.b8.prototype={
gv(a){return this.gm(this)===0},
t(a,b){var t
for(t=J.x(A.n(this).i("i<1>").a(b));t.k();)this.p(0,t.gl())},
cB(a){var t,s,r
for(t=a.a,t=A.dI(t,t.r,A.n(t).c),s=t.$ti.c;t.k();){r=t.d
if(!this.A(0,r==null?s.a(r):r))return!1}return!0},
q(a){return A.eQ(this,"{","}")},
O(a,b){var t
A.n(this).i("p(1)").a(b)
for(t=this.gn(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
G(a,b){var t
A.n(this).i("p(1)").a(b)
for(t=this.gn(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gD(a){var t=this.gn(this)
if(!t.k())throw A.e(A.ak())
return t.gl()},
$iw:1,
$ii:1,
$ibA:1}
A.cJ.prototype={}
A.dL.prototype={
p(a,b){this.$ti.c.a(b)
return A.lu()}}
A.aU.prototype={
A(a,b){return this.a.A(0,b)},
gm(a){return this.a.a},
gn(a){var t=this.a
return A.dI(t,t.r,A.n(t).c)}}
A.c1.prototype={}
A.cP.prototype={}
A.dF.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.cf(b):t}},
gm(a){return this.b==null?this.c.a:this.ac().length},
gv(a){return this.gm(0)===0},
gE(){if(this.b==null){var t=this.c
return new A.N(t,A.n(t).i("N<1>"))}return new A.dG(this)},
gI(){var t,s=this
if(s.b==null){t=s.c
return new A.C(t,A.n(t).i("C<2>"))}return A.b6(s.ac(),new A.hY(s),u.N,u.A)},
j(a,b,c){var t,s,r=this
A.r(b)
if(r.b==null)r.c.j(0,b,c)
else if(r.B(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.cq().j(0,b,c)},
B(a){if(this.b==null)return this.c.B(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
L(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.L(0,b)
t=p.ac()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.i9(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.e(A.R(p))}},
ac(){var t=u.bE.a(this.c)
if(t==null)t=this.c=A.f(Object.keys(this.a),u.s)
return t},
cq(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.j(u.N,u.A)
s=o.ac()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.j(0,p,o.h(0,p))}if(q===0)B.a.p(s,"")
else B.a.cz(s)
o.a=o.b=null
return o.c=t},
cf(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.i9(this.a[a])
return this.b[a]=t}}
A.hY.prototype={
$1(a){return this.a.h(0,A.r(a))},
$S:34}
A.dG.prototype={
gm(a){return this.a.gm(0)},
F(a,b){var t=this.a
if(t.b==null)t=t.gE().F(0,b)
else{t=t.ac()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gn(a){var t=this.a
if(t.b==null){t=t.gE()
t=t.gn(t)}else{t=t.ac()
t=new J.bn(t,t.length,A.u(t).i("bn<1>"))}return t},
A(a,b){return this.a.B(b)}}
A.cZ.prototype={}
A.d0.prototype={}
A.ch.prototype={
q(a){var t=A.d3(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.df.prototype={
q(a){return"Cyclic error in JSON stringify"}}
A.eT.prototype={
cE(a,b){var t=A.lW(a,this.gcF().a)
return t},
bK(a,b){var t=A.lb(a,this.gcI().b,null)
return t},
gcI(){return B.ad},
gcF(){return B.ac}}
A.eV.prototype={}
A.eU.prototype={}
A.i_.prototype={
bV(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.l.aw(a,s,r)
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
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.l.aw(a,s,r)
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
break}}else if(q===34||q===92){if(r>s)t.a+=B.l.aw(a,s,r)
s=r+1
p=A.ab(92)
t.a+=p
p=A.ab(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.l.aw(a,s,n)},
aM(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.e(new A.df(a,null))}B.a.p(t,a)},
aJ(a){var t,s,r,q,p=this
if(p.bU(a))return
p.aM(a)
try{t=p.b.$1(a)
if(!p.bU(t)){r=A.jp(a,null,p.gbt())
throw A.e(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.j9(q)
r=A.jp(a,s,p.gbt())
throw A.e(r)}},
bU(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.d.q(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.bV(a)
t.a+='"'
return!0}else if(u._.b(a)){r.aM(a)
r.d3(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aM(a)
s=r.d4(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
d3(a){var t,s,r=this.c
r.a+="["
t=J.a8(a)
if(t.gal(a)){this.aJ(t.h(a,0))
for(s=1;s<t.gm(a);++s){r.a+=","
this.aJ(t.h(a,s))}}r.a+="]"},
d4(a){var t,s,r,q,p,o,n=this,m={}
if(a.gv(a)){n.c.a+="{}"
return!0}t=a.gm(a)*2
s=A.al(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.L(0,new A.i0(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bV(A.r(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.aJ(s[o])}q.a+="}"
return!0}}
A.i0.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.j(t,s.a++,a)
B.a.j(t,s.a++,b)},
$S:16}
A.hZ.prototype={
gbt(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.dC.prototype={
q(a){return this.ad()},
$ibM:1}
A.V.prototype={}
A.cV.prototype={
q(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.d3(t)
return"Assertion failed"}}
A.cw.prototype={}
A.aZ.prototype={
gaR(){return"Invalid argument"+(!this.a?"(s)":"")},
gaQ(){return""},
q(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.H(q),o=t.gaR()+r+p
if(!t.a)return o
return o+t.gaQ()+": "+A.d3(t.gb3())},
gb3(){return this.b}}
A.ct.prototype={
gb3(){return A.i8(this.b)},
gaR(){return"RangeError"},
gaQ(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.H(r):""
else if(r==null)t=": Not greater than or equal to "+A.H(s)
else if(r>s)t=": Not in inclusive range "+A.H(s)+".."+A.H(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.H(s)
return t}}
A.d6.prototype={
gb3(){return A.A(this.b)},
gaR(){return"RangeError"},
gaQ(){if(A.A(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gm(a){return this.f}}
A.cx.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.dA.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.bB.prototype={
q(a){return"Bad state: "+this.a}}
A.d_.prototype={
q(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.d3(t)+"."}}
A.cv.prototype={
q(a){return"Stack Overflow"},
$iV:1}
A.hW.prototype={
q(a){return"Exception: "+this.a}}
A.b2.prototype={
q(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.i.prototype={
a3(a,b,c){var t=A.n(this)
return A.b6(this,t.C(c).i("1(i.E)").a(b),t.i("i.E"),c)},
d2(a,b){var t=A.n(this)
return new A.F(this,t.i("p(i.E)").a(b),t.i("F<i.E>"))},
A(a,b){var t
for(t=this.gn(this);t.k();)if(J.a3(t.gl(),b))return!0
return!1},
V(a,b){var t,s
A.n(this).i("i.E(i.E,i.E)").a(b)
t=this.gn(this)
if(!t.k())throw A.e(A.ak())
s=t.gl()
while(t.k())s=b.$2(s,t.gl())
return s},
T(a,b,c,d){var t,s
d.a(b)
A.n(this).C(d).i("1(1,i.E)").a(c)
for(t=this.gn(this),s=b;t.k();)s=c.$2(s,t.gl())
return s},
O(a,b){var t
A.n(this).i("p(i.E)").a(b)
for(t=this.gn(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
am(a,b){var t,s,r=this.gn(this)
if(!r.k())return""
t=J.bd(r.gl())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.bd(r.gl())
while(r.k())}else{s=t
do s=s+b+J.bd(r.gl())
while(r.k())}return s.charCodeAt(0)==0?s:s},
G(a,b){var t
A.n(this).i("p(i.E)").a(b)
for(t=this.gn(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gm(a){var t,s=this.gn(this)
for(t=0;s.k();)++t
return t},
gv(a){return!this.gn(this).k()},
gD(a){var t=this.gn(this)
if(!t.k())throw A.e(A.ak())
return t.gl()},
F(a,b){var t,s
A.bT(b,"index")
t=this.gn(this)
for(s=b;t.k();){if(s===0)return t.gl();--s}throw A.e(A.eP(b,b-s,this,null,"index"))},
q(a){return A.kK(this,"(",")")}}
A.cA.prototype={
F(a,b){A.jl(b,this.a,this)
return this.b.$1(b)},
gm(a){return this.a}}
A.E.prototype={
q(a){return"MapEntry("+A.H(this.a)+": "+A.H(this.b)+")"}}
A.bx.prototype={
gJ(a){return A.m.prototype.gJ.call(this,0)},
q(a){return"null"}}
A.m.prototype={$im:1,
M(a,b){return this===b},
gJ(a){return A.dr(this)},
q(a){return"Instance of '"+A.ds(this)+"'"},
gK(a){return A.me(this)},
toString(){return this.q(this)}}
A.bW.prototype={
gm(a){return this.a.length},
q(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$il4:1}
A.b.prototype={
gbJ(){var t=this.a,s=this.b
return t*t+s*s},
a8(a,b){return new A.b(this.a+b.a,this.b+b.b)},
W(a,b){return new A.b(this.a-b.a,this.b-b.b)},
bX(a,b){return new A.b(this.a*b,this.b*b)},
b8(a,b){return new A.b(this.a/b,this.b/b)},
M(a,b){if(b==null)return!1
return b instanceof A.b&&this.a===b.a&&this.b===b.b},
gJ(a){return A.cs(this.a,this.b,B.i,B.i)}}
A.af.prototype={
M(a,b){if(b==null)return!1
return b instanceof A.af&&this.a===b.a&&this.b===b.b},
gJ(a){return A.cs(this.a,this.b,B.i,B.i)}}
A.l.prototype={
gd_(){return new A.b((this.a+this.c)/2,this.b)},
gct(){return new A.b((this.a+this.c)/2,this.d)},
gcw(){return new A.b(this.a,(this.b+this.d)/2)},
gbE(){return new A.b(this.c,(this.b+this.d)/2)},
gU(){var t=this
return new A.b((t.a+t.c)/2,(t.b+t.d)/2)},
gv(a){var t=this
return t.c-t.a<=0||t.d-t.b<=0},
gbO(a){var t=this
return isFinite(t.a)&&isFinite(t.b)&&isFinite(t.c)&&isFinite(t.d)},
aL(a){var t=this,s=a.a,r=a.b
return new A.l(t.a+s,t.b+r,t.c+s,t.d+r)},
af(a){var t=this
return new A.l(t.a-a,t.b-a,t.c+a,t.d+a)},
ak(a){var t=this
return new A.l(Math.min(t.a,a.a),Math.min(t.b,a.b),Math.max(t.c,a.c),Math.max(t.d,a.d))},
ap(a){var t=this
u.z.a(a)
return t.a<a.c&&t.c>a.a&&t.b<a.d&&t.d>a.b},
M(a,b){var t=this
if(b==null)return!1
return b instanceof A.l&&t.a===b.a&&t.b===b.b&&t.c===b.c&&t.d===b.d},
gJ(a){var t=this
return A.cs(t.a,t.b,t.c,t.d)}}
A.J.prototype={}
A.a4.prototype={}
A.ed.prototype={
b7(){var t,s,r,q,p,o,n,m,l,k,j=null,i=A.j(u.N,u.S)
for(t=this.a,s=t.length,r=this.d,q=0;q<s;++q){p=t[q]
o=r.h(0,p)
o.toString
i.j(0,p,J.ah(o))}r=A.u(t)
o=r.i("p(1)").a(new A.eo(i))
n=new A.ck(A.al(A.kU(j),j,!1,u.dk),u.ha)
n.t(0,new A.F(t,o,r.i("F<1>")))
m=A.f([],u.s)
for(t=this.e;!n.gv(0);){r=n.b
if(r===n.c)A.aX(A.ak());++n.d
o=n.a
if(!(r<o.length))return A.a(o,r)
l=o[r]
if(l==null)l=A.r(l)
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
if(i.h(0,o)===0)n.aA(o)}}if(m.length!==s)throw A.e(A.z("Ancestry contains a cycle involving "+i.gE().d2(0,new A.ep(i)).am(0,", ")+".",j))
return m},
b5(){var t,s,r,q,p,o,n,m,l,k=u.N,j=u.S,i=A.j(k,j)
for(t=this.b7(),s=t.length,r=this.d,q=0;q<t.length;t.length===s||(0,A.v)(t),++q){p=t[q]
o=r.h(0,p)
o.toString
o=J.x(o)
n=1
while(o.k()){m=i.h(0,o.gl().b)
m.toString
l=m+1
if(l>n)n=l}i.j(0,p,n)}return A.ad(i,k,j)},
au(a){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=A.j(j,u.R)
for(t=this.c,s=t.length,r=0;r<s;++r){q=t[r]
i.j(0,q.a,q)}if(!i.B(a))throw A.e(A.z("Unknown group "+a,null))
p=A.bg(j)
o=A.f([a],u.s)
for(s=A.u(t),n=s.i("p(1)"),m=s.i("F<1>"),l=s.i("d(1)"),s=s.i("ao<1,d>"),k=0;k<o.length;++k){p.t(0,i.h(0,o[k]).e)
B.a.t(o,new A.ao(new A.F(t,n.a(new A.ej(o,k)),m),l.a(new A.ek()),s))}return A.hK(p,j)},
bW(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.C.a(a)
t=this.c
s=A.u(t)
r=s.i("F<1>")
q=A.t(new A.F(t,s.i("p(1)").a(new A.el(this,a)),r),r.i("i.E"))
t=A.u(q)
p=new A.O(q,t.i("d(1)").a(new A.em()),t.i("O<1,d>")).bT(0)
t=A.f([],u.l)
for(s=q.length,r=a.ga2(a),o=u.N,n=u.h,m=0;m<q.length;q.length===s||(0,A.v)(q),++m){l=q[m]
k=l.c
k=p.A(0,k)?k:null
j=l.e
i=j.$ti
i.i("p(1)").a(r)
h=A.cj(o)
h.t(0,new A.F(j,r,i.i("F<1>")))
t.push(new A.a4(l.a,l.b,k,!1,new A.aU(h,n)))}return t},
cM(a){var t,s,r,q,p,o
u.C.a(a)
t=this.a
s=A.u(t)
r=s.i("p(1)").a(a.ga2(a))
q=this.bW(a)
p=this.b
o=A.u(p)
return A.d1(new A.F(p,o.i("p(1)").a(new A.en(a,B.j)),o.i("F<1>")),q,new A.F(t,r,s.i("F<1>")))}}
A.ee.prototype={
$1(a){return A.r(a).length===0},
$S:0}
A.ef.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.eg.prototype={
$1(a){return u.R.a(a).c===this.a.a},
$S:4}
A.eh.prototype={
$2(a,b){return new A.E(A.r(a),A.an(u.j.a(b),u.p),u.bz)},
$S:36}
A.ei.prototype={
$2(a,b){return new A.E(A.r(a),A.an(u.j.a(b),u.p),u.bz)},
$S:36}
A.eo.prototype={
$1(a){return this.a.h(0,A.r(a))===0},
$S:0}
A.ep.prototype={
$1(a){var t=this.a.h(0,A.r(a))
t.toString
return t>0},
$S:0}
A.ej.prototype={
$1(a){var t,s
u.R.a(a)
t=this.a
s=this.b
if(!(s<t.length))return A.a(t,s)
return a.c===t[s]},
$S:4}
A.ek.prototype={
$1(a){return u.R.a(a).a},
$S:39}
A.el.prototype={
$1(a){var t=this.b
return this.a.au(u.R.a(a).a).G(0,t.ga2(t))},
$S:4}
A.em.prototype={
$1(a){return u.R.a(a).a},
$S:39}
A.en.prototype={
$1(a){var t,s
u.p.a(a)
t=a.b
s=this.a.a
return s.A(0,t)&&s.A(0,a.c)&&!this.b.A(0,t)},
$S:5}
A.aL.prototype={
ad(){return"GraphOrientation."+this.b}}
A.bf.prototype={
ad(){return"LevelAlignment."+this.b}}
A.fC.prototype={
c1(a,b,c,d,e,f){var t,s,r,q,p,o=this.e,n=!0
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
cD(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).a:t.h(0,a).b},
cS(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).b:t.h(0,a).a}}
A.bu.prototype={}
A.fD.prototype={
$2(a,b){var t=u.z
return t.a(a).ak(t.a(b))},
$S:18}
A.a5.prototype={
gaj(){return!1},
ab(a){var t,s,r,q,p,o,n,m,l=a.c,k=l===B.e
if(!(k||l===B.H)||this.gaj())return this.X(a)
t=a.b
l=l===B.c||k?B.c:B.G
s=this.X(A.ci(a.a,a.d,l,a.f,t,a.e))
r=new A.eq(a,s)
l=u.N
k=A.j(l,u.H)
for(q=s.b.gu(),q=q.gn(q);q.k();){p=q.gl()
o=p.a
p=p.b
n=t.h(0,o)
m=p.a
p=p.b
n=r.$1(new A.l(m,p,m+n.a,p+n.b))
k.j(0,o,new A.b(n.a,n.b))}l=A.j(l,u.z)
for(q=s.d.gu(),q=q.gn(q);q.k();){p=q.gl()
l.j(0,p.a,r.$1(p.b))}return A.ax(s.f,s.e,null,l,k,t)}}
A.eq.prototype={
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
A.aH.prototype={
X(a){var t,s,r,q,p=a.a.a,o=a.b,n=o.gI().T(0,0,new A.e5(),u.V),m=p.length,l=m<2?0:(n+a.e)/(2*Math.sin(3.141592653589793/m)),k=A.j(u.N,u.H)
for(t=l+n/2,s=0;s<m;++s){r=6.283185307179586*s/m-1.5707963267948966
q=o.h(0,p[s])
q.toString
k.j(0,p[s],new A.b(t+l*Math.cos(r)-q.a/2,t+l*Math.sin(r)-q.b/2))}return A.ax(B.m,B.j,null,B.k,k,o)}}
A.e5.prototype={
$2(a,b){var t,s
A.Y(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:12}
A.bL.prototype={
ad(){return"ConstraintAxis."+this.b}}
A.aw.prototype={}
A.fb.prototype={}
A.aI.prototype={
gaj(){return!0},
X(d0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=null,c3="Cyclic ordering constraints",c4=this.a.ab(d0),c5=c4.b,c6=u.N,c7=A.dg(c5,c6,u.H),c8=A.n(c7).i("N<1>"),c9=A.bR(new A.N(c7,c8),c8.i("i.E"))
c8=this.b
t=c8.a
s=A.t(t.gE(),c6)
r=c8.b
q=A.t(r,u.v)
p=c8.c
B.a.t(q,p)
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.v)(q),++n)B.a.t(s,q[n].b)
if(B.a.O(s,c9.ga2(c9))){s=c8.d
s=!isFinite(s)||s<0||t.gI().G(0,new A.e6())}else s=!0
if(s)throw A.e(A.z("Invalid layout constraints",c2))
for(s=A.n(c9),q=s.i("a1<1>"),s=s.c,o=u.V,m=A.u(p),l=m.i("p(1)"),m=m.i("ac<1>"),c8=c8.d,k=u.cb,j=A.u(r),i=j.i("p(1)"),j=j.i("ac<1>"),n=0;n<2;++n){h=B.v[n]
g=A.j(c6,c6)
for(f=new A.a1(c9,c9.r,q),f.c=c9.e;f.k();){e=f.d
if(e==null)e=s.a(e)
g.j(0,e,e)}d=new A.ec(g)
for(f=i.a(new A.e7(h)),e=B.a.gn(r),f=new A.ac(e,f,j);f.k();){c=e.gl().b
if(c.length===0)continue
for(b=A.u(c),a=b.i("a0<1>"),a0=new A.a0(c,1,c2,a),a0.a9(c,1,c2,b.c),a0=new A.K(a0,a0.gm(0),a.i("K<q.E>")),a=a.i("q.E");a0.k();){b=a0.d
g.j(0,d.$1(b==null?a.a(b):b),d.$1(B.a.gD(c)))}}a1=new A.ea(h)
a2=new A.eb(h,d0)
a3=A.j(c6,o)
a4=A.j(c6,o)
for(g=new A.a1(c9,c9.r,q),g.c=c9.e;g.k();){f=g.d
if(f==null)f=s.a(f)
a5=d.$1(f)
a4.aI(a5,new A.e8(a1,c7,f))
a6=t.h(0,f)
if(a6 instanceof A.b){a7=a1.$1(a6)
if(a3.B(a5)){f=a3.h(0,a5)
f.toString
f=Math.abs(f-a7)>1e-7}else f=!1
if(f)throw A.e(A.z("Conflicting pinned alignment",c2))
a3.j(0,a5,a7)
a4.j(0,a5,a7)}}a8=A.f([],k)
for(g=l.a(new A.e9(h)),f=B.a.gn(p),g=new A.ac(f,g,m);g.k();)for(e=f.gl().b,c=e.length,a9=1;a9<c;++a9){b=a9-1
a=d.$1(e[b])
a0=d.$1(e[a9])
b=a2.$1(e[b])
if(typeof b!=="number")return b.a8()
B.a.p(a8,new A.cI(a,a0,b+c8))}g=A.j(c6,o)
for(f=a4.$ti.i("aC<1>"),e=new A.aC(a4,a4.r,a4.e,f);e.k();){c=e.d
b=a3.h(0,c)
g.j(0,c,b==null?1/0:b)}for(b0=0;b0<=a4.a;++b0){for(e=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===e||(0,A.v)(a8),++b2){c=a8[b2]
b3=c.a
b=g.h(0,c.b)
b.toString
b4=b-c.c
c=g.h(0,b3)
c.toString
if(b4<c-1e-7){g.j(0,b3,b4)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.e(A.z(c3,c2))}for(f=new A.aC(a4,a4.r,a4.e,f);f.k();){e=f.d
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
a4.j(0,e,B.d.bF(c,0,b))}for(b0=0;b0<=a4.a;++b0){for(f=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===f||(0,A.v)(a8),++b2){e=a8[b2]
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
if(b0===a4.a)throw A.e(A.z(c3,c2))}for(g=new A.a1(c9,c9.r,q),g.c=c9.e,f=h===B.q;g.k();){e=g.d
if(e==null)e=s.a(e)
c=c7.h(0,e)
c.toString
b=a4.h(0,d.$1(e))
b.toString
c7.j(0,e,f?new A.b(b,c.b):new A.b(c.a,b))}}b7=A.j(c6,u.z)
for(c6=c4.d.gu(),c6=c6.gn(c6),c8=d0.a,t=d0.b;c6.k();){s=c6.gl()
for(r=s.a,q=c8.au(r).a,p=A.n(q),o=new A.a1(q,q.r,p.i("a1<1>")),o.c=q.e,p=p.c,b8=c2,b9=b8;o.k();){q=o.d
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
b7.j(0,r,new A.l(q-(p-s.a),b8.b-(b9.b-s.b),b8.c+(s.c-b9.c),b8.d+(s.d-b9.d)))}}return A.ax(c4.f,c4.e,c2,b7,c7,t)}}
A.e6.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
if(isFinite(t)){s=a.b
t=!isFinite(s)||t<0||s<0}else t=!0
return t},
$S:1}
A.ec.prototype={
$1(a){var t,s
for(t=this.a;t.h(0,a)!==a;a=s){s=t.h(0,a)
s.toString}return a},
$S:17}
A.e7.prototype={
$1(a){return u.v.a(a).a===this.a},
$S:33}
A.ea.prototype={
$1(a){return this.a===B.q?a.a:a.b},
$S:6}
A.eb.prototype={
$1(a){var t=this.b.b
return this.a===B.q?t.h(0,a).a:t.h(0,a).b},
$S:14}
A.e8.prototype={
$0(){var t=this.b.h(0,this.c)
t.toString
return this.a.$1(t)},
$S:101}
A.e9.prototype={
$1(a){return u.v.a(a).a===this.a},
$S:33}
A.aJ.prototype={
X(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c0.c,c2=!0
if(isFinite(c1))if(!(c1<0))if(!(c1>2)){t=c0.a
if(t>=0)if(t<=1e4){c2=c0.b
c2=!isFinite(c2)||c2<=0}}if(c2)throw A.e(A.z("Invalid force-layout settings",null))
c2=c3.a
t=c2.a
s=A.f(t.slice(0),A.u(t))
B.a.Z(s)
r=s.length
t=u.N
q=u.H
p=A.j(t,q)
for(o=c0.b,n=0;n<r;n=l){m=n*3.141592653589793*(3-Math.sqrt(5))
l=n+1
k=o*Math.sqrt(l)
if(!(n<s.length))return A.a(s,n)
p.j(0,s[n],new A.b(k*Math.cos(m),k*Math.sin(m)))}c2=c2.b
j=A.f(c2.slice(0),A.u(c2))
B.a.N(j,new A.er())
for(c2=c0.a,i=o*0.15,h=o*o,g=p.$ti.i("W<1,2>"),f=g.i("i.E"),e=0;e<c2;++e){d=A.j(t,q)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.v)(s),++b){a=s[b]
a0=p.h(0,a)
d.j(0,a,new A.b(-a0.a*0.015,-a0.b*0.015))}if(p.a===0)c=null
else{c=A.t(new A.W(p,g),f)
c=A.jB(c,0)}a1=new A.ew(c)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.v)(s),++b){a=s[b]
a0=d.h(0,a)
a0.toString
a2=p.h(0,a)
a2.toString
a2=a1.cW(a,a2,h,c1)
d.j(0,a,new A.b(a0.a+a2.a,a0.b+a2.b))}for(c=j.length,b=0;b<j.length;j.length===c||(0,A.v)(j),++b){a3=j[b]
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
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.v)(s),++b){a=s[b]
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
b0=new A.h4(o,A.j(u.dL,u.q),A.f([],c1),A.f([],c1))
for(c1=s.length,c2=c3.e,i=c2/2,h=c3.b,b1=0,b2=0,b=0;b<s.length;s.length===c1||(0,A.v)(s),++b){a=s[b]
g=h.h(0,a)
g.toString
f=p.h(0,a)
d=g.a
c=g.b
a0=f.a-d/2
f=f.b-c/2
b3=new A.b(a0,f)
b4=new A.ev(b0,g,c3)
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
b0.p(0,new A.l(g-i,f-i,d,f+c+i))
b1=Math.max(b1,d)}c1=a9.$ti.i("C<2>")
c2=u.V
q=a9.an(0,new A.es(new A.C(a9,c1).T(0,0,new A.et(),c2),new A.C(a9,c1).T(0,0,new A.eu(),c2)),t,q)
return A.ax(b2===0?B.m:A.f([""+b2+" nodes adjusted to prevent rectangle overlap"],u.s),B.j,null,B.k,q,h)}}
A.er.prototype={
$2(a,b){var t=u.p
return B.l.H(t.a(a).a,t.a(b).a)},
$S:69}
A.ev.prototype={
$1(a){var t=this.b,s=a.a,r=a.b
return!this.a.ap(new A.l(s,r,s+t.a,r+t.b).af(this.c.e/2))},
$S:1}
A.et.prototype={
$2(a,b){return Math.min(A.Y(a),u.H.a(b).a)},
$S:23}
A.eu.prototype={
$2(a,b){return Math.min(A.Y(a),u.H.a(b).b)},
$S:23}
A.es.prototype={
$2(a,b){return new A.E(A.r(a),u.H.a(b).W(0,new A.b(this.a,this.b)),u.au)},
$S:24}
A.ew.prototype={
cW(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=A.f([],u.gf),i=this.a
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
A.cy.prototype={}
A.h4.prototype={
aS(a){return new A.aW(this.cd(a),u.bn)},
cd(a){var t=this
return function(){var s=a
var r=0,q=1,p=[],o,n,m,l,k
return function $async$aS(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=t.a,n=B.d.aF(s.a/o),m=s.c/o,l=s.b/o,o=s.d/o
case 2:if(!(n<=B.d.aF(m))){r=4
break}k=B.d.aF(l)
case 5:if(!(k<=B.d.aF(o))){r=7
break}r=8
return b.b=new A.Q(n,k),1
case 8:case 6:++k
r=5
break
case 7:case 3:++n
r=2
break
case 4:return 0
case 1:return b.c=p.at(-1),3}}}},
bq(a){var t=this.a
return((a.c-a.a)/t+2)*((a.d-a.b)/t+2)>64},
ap(a){var t=this
if(t.bq(a))return B.a.G(t.d,a.gao())
return B.a.G(t.c,a.gao())||t.aS(a).G(0,new A.h5(t,a))},
p(a,b){var t,s,r,q,p,o,n=this
B.a.p(n.d,b)
if(n.bq(b)){B.a.p(n.c,b)
return}for(t=n.aS(b),s=t.$ti,t=new A.aF(t.a(),s.i("aF<1>")),r=n.b,s=s.c,q=u.T;t.k();){p=t.b
if(p==null)p=s.a(p)
o=r.h(0,p)
if(o==null){o=A.f([],q)
r.j(0,p,o)}B.a.p(o,b)}}}
A.h5.prototype={
$1(a){var t=this.a.b.h(0,u.dL.a(a))
if(t==null)t=B.w
return B.a.G(t,this.b.gao())},
$S:68}
A.aK.prototype={
X(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=this.b
if(!isFinite(b0)||b0<0)throw A.e(A.c6(b0,"spouseSpacing",a9))
t=u.N
s=A.j(t,t)
for(r=b1.a,q=r.a,p=q.length,o=0;o<p;++o){n=q[o]
s.j(0,n,n)}m=new A.eA(s)
for(l=this.a,k=l.length,o=0;o<l.length;l.length===k||(0,A.v)(l),++o){j=l[o]
i=j.a
h=j.b
if(s.B(i)&&s.B(h))s.j(0,m.$1(h),m.$1(i))}g=A.j(t,u.dy)
for(o=0;o<p;++o){n=q[o]
J.c5(g.aI(m.$1(n),new A.ex()),n)}f=A.j(t,u.Y)
for(s=g.$ti,q=s.i("W<1,2>"),p=new A.W(g,q).gn(0),l=b1.c,k=u.V,j=l===B.e;p.k();){e=p.d
d=e.b
c=J.a8(d)
b=c.T(d,0,new A.ey(b1),k)
a=c.gm(d)
if(typeof b!=="number")return b.a8()
a0=b+b0*(a-1)
a1=c.T(d,0,new A.ez(b1),k)
d=e.a
f.j(0,d,l===B.c||j?new A.af(a0,a1):new A.af(a1,a0))}a2=A.f([],u.b)
a3=A.bg(u.fz)
for(r=r.b,p=r.length,o=0;o<p;++o){a4=r[o]
i=m.$1(a4.b)
h=m.$1(a4.c)
if(i!==h&&a3.p(0,new A.Q(i,h)))B.a.p(a2,new A.J(a4.a,i,h,a9,a9,a9,B.f))}r=b1.d
a5=B.ae.ab(A.ci(A.d1(a2,B.x,new A.N(g,s.i("N<1>"))),r,l,b1.f,f,b1.e))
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
a7+=(!b||j?s.h(0,d).a:s.h(0,d).b)+b0}}return A.ax(a5.e.gm(0)===0?B.m:B.al,B.j,a9,B.k,a6,s)}}
A.eA.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.h(0,s)!==s;s=r){r=t.h(0,s)
r.toString}return s},
$S:17}
A.ex.prototype={
$0(){return A.f([],u.s)},
$S:26}
A.ey.prototype={
$2(a,b){return A.Y(a)+this.a.cD(A.r(b))},
$S:27}
A.ez.prototype={
$2(a,b){return Math.max(A.Y(a),this.a.cS(A.r(b)))},
$S:27}
A.aM.prototype={
X(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c
if(!isFinite(g)||g<0)throw A.e(A.c6(g,"padding",null))
g=u.N
t=A.j(g,u.R)
for(s=a.a.c,r=s.length,q=0;q<r;++q){p=s[q]
t.j(0,p.a,p)}s=A.j(g,g)
for(r=t.$ti,o=new A.aa(t,t.r,t.e,r.i("aa<2>"));o.k();){n=o.d
for(m=n.e.a,l=A.n(m),k=new A.a1(m,m.r,l.i("a1<1>")),k.c=m.e,n=n.a,l=l.c;k.k();){m=k.d
s.j(0,m==null?l.a(m):m,n)}}r=r.i("C<2>")
j=A.t(new A.C(t,r),r.i("i.E"))
B.a.N(j,new A.eI(new A.eJ(t)))
i=A.j(g,u.e2)
h=new A.eK(this,a,s,t,i)
for(g=j.length,q=0;q<j.length;j.length===g||(0,A.v)(j),++q){t=j[q].a
i.j(0,t,h.$1(t))}return h.$1(null)}}
A.eJ.prototype={
$1(a){var t,s,r
for(t=this.a,s=0;r=a.c,r!=null;a=r){++s
r=t.h(0,r)
r.toString}return s},
$S:65}
A.eI.prototype={
$2(a,b){var t,s=u.R
s.a(a)
s.a(b)
s=this.a
t=J.iB(s.$1(b),s.$1(a))
return t===0?B.l.H(a.a,b.a):t},
$S:62}
A.eK.prototype={
$1(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=u.N,a8=A.j(a7,u.C)
for(t=a6.b,s=t.a,r=s.a,q=A.u(r),p=q.i("p(1)").a(new A.eL(a6.c,a9)),r=B.a.gn(r),q=new A.ac(r,p,q.i("ac<1>"));q.k();){p=r.gl()
a8.j(0,p,A.aD([p],a7))}for(r=a6.d,q=A.n(r).i("C<2>"),p=q.i("p(i.E)").a(new A.eM(a9)),r=new A.C(r,q).gn(0),q=new A.ac(r,p,q.i("ac<i.E>"));q.k();){p=r.gl().a
a8.j(0,p,s.au(p))}r=A.j(a7,a7)
for(q=a8.$ti,p=new A.W(a8,q.i("W<1,2>")).gn(0);p.k();){o=p.d
for(n=o.b,n=n.gn(n),m=o.a;n.k();)r.j(0,n.gl(),m)}p=A.j(a7,u.Y)
for(n=q.i("aC<1>"),m=new A.aC(a8,a8.r,a8.e,n),l=t.b,k=a6.e;m.k();){j=m.d
if(k.B(j)){i=k.h(0,j).c
i=new A.af(i.c-i.a,i.d-i.b)}else{i=l.h(0,j)
i.toString}p.j(0,j,i)}s=s.b
m=A.u(s)
h=A.d1(new A.ao(new A.F(s,m.i("p(1)").a(new A.eN(r)),m.i("F<1>")),m.i("J(1)").a(new A.eO(r)),m.i("ao<1,J>")),B.x,new A.N(a8,q.i("N<1>")))
s=a9==null
r=a6.a
q=s?r.b:r.a
g=q.ab(A.ci(h,t.d,t.c,t.f,p,t.e))
if(s)f=B.z
else{t=r.c
f=new A.b(t,t)}e=A.j(a7,u.H)
d=A.j(a7,u.z)
t=A.bR(g.e,a7)
a7=A.t(g.f,a7)
for(q=new A.aC(a8,a8.r,a8.e,n),p=g.b,n=g.c,m=n.a,j=n.b,i=f.a,c=f.b;q.k();){b=q.d
a=p.h(0,b)
a0=a.a-m+i
a=a.b-j+c
a1=k.h(0,b)
if(a1 instanceof A.bu){for(b=a1.b.gu(),b=b.gn(b),a2=a1.c,a3=a2.a,a2=a2.b;b.k();){a4=b.gl()
a5=a4.a
a4=a4.b
e.j(0,a5,new A.b(a0+a4.a-a3,a+a4.b-a2))}for(b=a1.d.gu(),b=b.gn(b),a3=a0-a3,a2=a-a2;b.k();){a=b.gl()
d.j(0,a.a,a.b.aL(new A.b(a3,a2)))}t.t(0,a1.e)
B.a.t(a7,a1.f)}else e.j(0,b,new A.b(a0,a))}if(!s){s=2*r.c
d.j(0,a9,new A.l(0,0,0+(n.c-m+s),0+(n.d-j+s)))}return A.ax(a7,t,null,d,e,l)},
$S:61}
A.eL.prototype={
$1(a){return this.a.h(0,A.r(a))==this.b},
$S:0}
A.eM.prototype={
$1(a){return u.R.a(a).c==this.a},
$S:4}
A.eN.prototype={
$1(a){var t,s,r
u.p.a(a)
t=this.a
s=a.b
if(t.B(s)){r=a.c
t=t.B(r)&&t.h(0,s)!=t.h(0,r)}else t=!1
return t},
$S:5}
A.eO.prototype={
$1(a){var t,s
u.p.a(a)
t=this.a
s=t.h(0,a.b)
s.toString
t=t.h(0,a.c)
t.toString
return new A.J(a.a,s,t,null,null,null,B.f)},
$S:53}
A.eX.prototype={
c0(a,b,c,d,e,f){var t,s,r,q,p,o,n,m=this
for(t=d.length,s=m.f,r=m.e,q=0;q<d.length;d.length===t||(0,A.v)(d),++q){p=d[q]
o=p.a
n=p.b
if(!(o>=0&&o<s.length))return A.a(s,o)
J.c5(s[o],n)
if(!(n>=0&&n<r.length))return A.a(r,n)
J.c5(r[n],o)}m.r=m.bm(b,A.kJ(m.b.length,u.S))
m.aD()},
bm(a,b){var t,s,r,q,p,o,n,m
u.hb.a(b)
t=J.db(a,u.L)
for(s=u.Z,r=0;r<a;++r)t[r]=A.f([],s)
for(s=J.x(b),q=this.b,p=q.length;s.k();){o=s.gl()
if(o>>>0!==o||o>=p)return A.a(q,o)
n=q[o]
if(!(n>=0&&n<t.length))return A.a(t,n)
B.a.p(t[n],o)}s=A.f([],u.O)
for(q=t.length,m=0;m<q;++m)s.push(new Int32Array(A.cR(t[m])))
return s},
aD(){var t,s,r,q,p,o,n,m,l
for(t=this.r,s=t.length,r=this.w,q=r.$flags|0,p=0;p<s;++p){o=t[p]
for(n=o.length,m=0;m<n;++m){l=o[m]
q&2&&A.G(r)
if(!(l>=0&&l<r.length))return A.a(r,l)
r[l]=m}}},
aB(){var t,s,r,q=A.f([],u.O)
for(t=this.r,s=t.length,r=0;r<t.length;t.length===s||(0,A.v)(t),++r)q.push(new Int32Array(A.cR(t[r])))
return q},
cT(a,b){var t,s,r,q,p=this
p.x=p.aP()
if(b===0){p.aY(a)
return}t=p.aB()
p.by(b)
p.aY(a)
if(p.x===0)return
s=p.aB()
r=p.x
q=p.y
p.y=!1
p.r=p.cp(t)
p.aD()
p.x=p.aP()
p.by(b)
p.aY(a)
if(p.x>=r){p.r=s
p.x=r
p.y=q
p.aD()}},
cp(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
u.dg.a(a)
t=c.b.length
s=new Uint8Array(t)
r=u.Z
q=A.f([],r)
for(p=a.length,o=c.f,n=c.e,m=0;l=a.length,m<l;a.length===p||(0,A.v)(a),++m){k=a[m]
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
g=J.jd(n[f])
e=g.$ti
g=new A.K(g,g.gm(0),e.i("K<q.E>"))
e=e.i("q.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.p(h,d)}if(!(f<o.length))return A.a(o,f)
g=J.jd(o[f])
e=g.$ti
g=new A.K(g,g.gm(0),e.i("K<q.E>"))
e=e.i("q.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.p(h,d)}}}}return c.bm(l,q)},
by(a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.aB(),d=f.x,c=f.b.length,b=new Float64Array(c),a=f.w,a0=a.$flags|0,a1=a.length,a2=f.f,a3=f.e,a4=0
for(;;){if(!(a4<a5&&d>0))break
t=(a4&1)===0
for(s=0;r=f.r,q=r.length,s<q;++s){p=t?s:q-1-s
if(!(p>=0))return A.a(r,p)
o=r[p]
for(r=o.length,n=0;n<r;++n){m=o[n]
if(t){if(!(m>=0&&m<a3.length))return A.a(a3,m)
l=a3[m]}else{if(!(m>=0&&m<a2.length))return A.a(a2,m)
l=a2[m]}q=J.M(l)
if(q.gv(l)){if(!(m>=0&&m<a1))return A.a(a,m)
q=a[m]
if(!(m<c))return A.a(b,m)
b[m]=q
continue}for(p=q.gn(l),k=0;p.k();){j=p.gl()
if(j>>>0!==j||j>=a1)return A.a(a,j)
k+=a[j]}q=q.gm(l)
if(!(m>=0&&m<c))return A.a(b,m)
b[m]=k/q}i=B.y.ag(o)
B.a.N(i,new A.eZ(f,b))
for(q=i.length,p=o.$flags|0,h=0;h<q;++h){j=i[h]
p&2&&A.G(o)
if(!(h<r))return A.a(o,h)
o[h]=j
a0&2&&A.G(a)
if(!(j>=0&&j<a1))return A.a(a,j)
a[j]=h}}g=f.aP()
if(g<d){e=f.aB()
d=g}++a4}f.r=e
f.x=d
f.aD()},
aP(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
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
j+=J.ah(t[h])}}return q},
aY(a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a0.w,a2=a1.$flags|0,a3=a0.e,a4=a0.f,a5=a1.length,a6=a8,a7=0
for(;;){if(!(a7<4&&a6>0&&a0.x>0))break
for(t=a0.r,s=t.length,r=!1,q=0;q<t.length;t.length===s||(0,A.v)(t),++q){p=t[q]
for(o=p.length,n=p.$flags|0,m=0;l=m+1,l<o;m=l){if(!(m<o))return A.a(p,m)
k=p[m]
j=p[l]
if(!(k>=0&&k<a3.length))return A.a(a3,k)
i=J.ah(a3[k])
if(!(j>=0&&j<a3.length))return A.a(a3,j)
h=J.ah(a3[j])
if(!(k<a4.length))return A.a(a4,k)
g=J.ah(a4[k])
if(!(j<a4.length))return A.a(a4,j)
f=i*h+g*J.ah(a4[j])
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
n&2&&A.G(p)
p[m]=j
p[l]=k
a2&2&&A.G(a1)
if(!(j<a5))return A.a(a1,j)
a1[j]=m
if(!(k<a5))return A.a(a1,k)
a1[k]=l
a0.x+=e
r=!0}}if(!r)break;++a7}},
cr(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
for(t=d.f,s=d.a,r=0,q=0;q<t.length;++q)for(p=J.x(t[q]),o=q>=s;p.k();){n=p.gl()
if(o)n=n>=s?8:2
else n=n>=s?2:1
r+=n}for(t=r*a,p=d.c,o=p.length,m=null,l=1/0,k=0;k<4;++k){j=d.c4(B.am[k],24)
for(n=j.length,i=1/0,h=-1/0,q=0;q<s;++q){if(!(q<n))return A.a(j,q)
g=j[q]
if(!(q<o))return A.a(p,q)
f=p[q]/2
i=Math.min(i,g-f)
h=Math.max(h,g+f)}e=(d.aO(j)+t)*Math.max(1,h-i)
if(e<l*0.98){l=e
m=j}}return m==null?d.br():m},
c4(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b={}
c.z=-1/0
c.Q=1/0
t=c.br()
if(c.r.length<2)return t
b.a=new Float64Array(A.cR(t))
b.b=c.aO(t)
b.c=0
s=new A.eY(b,c,t)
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
n=l}}c.z=-m/2*a
c.Q=m/2*a
for(l=n-1;l>=0;--l)c.aC(l,t,!0,!1)
for(l=n+1;l<c.r.length;++l)c.aC(l,t,!1,!0)
s.$0()
d=0
for(;;){if(!(d<a0&&b.c<6))break
if((d&1)===0)for(l=c.r.length-1,r=d>=4;l>=0;--l)c.aC(l,t,!0,r)
else for(r=d>=4,l=0;l<c.r.length;++l)c.aC(l,t,r,!0)
s.$0();++d}return b.a},
bk(a,b){var t,s,r=this.c,q=r.length
if(!(a>=0&&a<q))return A.a(r,a)
t=r[a]
if(!(b>=0&&b<q))return A.a(r,b)
r=r[b]
q=this.a
q=a>=q&&b>=q
s=this.d
q=q?Math.min(s,16):s
return(t+r)/2+q},
br(){var t,s,r,q,p,o,n,m,l,k,j,i=this.b.length,h=new Float64Array(i)
for(t=this.r,s=t.length,r=0;r<t.length;t.length===s||(0,A.v)(t),++r){q=t[r]
p=q.length
if(p===0)continue
for(o=0,n=0;n<p;++n){if(n>0)o+=this.bk(q[n-1],q[n])
m=q[n]
if(!(m>=0&&m<i))return A.a(h,m)
h[m]=o}l=o/2
for(k=0;k<p;++k){j=q[k]
if(!(j>=0&&j<i))return A.a(h,j)
m=h[j]
if(!(j<i))return A.a(h,j)
h[j]=m-l}}return h},
aO(a){var t,s,r,q,p,o,n,m,l,k
for(t=this.f,s=a.length,r=this.a,q=0,p=0;p<t.length;++p)for(o=J.x(t[p]),n=p>=r;o.k();){m=o.gl()
if(n)l=m>=r?8:2
else l=m>=r?2:1
if(!(p<s))return A.a(a,p)
k=a[p]
if(m>>>0!==m||m>=s)return A.a(a,m)
q+=l*Math.abs(k-a[m])}return q},
aC(a9,b0,b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=a7.r
if(!(a9>=0&&a9<a8.length))return A.a(a8,a9)
t=a8[a9]
s=t.length
if(s===0)return
r=new Float64Array(s)
q=new Float64Array(s)
p=new Int32Array(s)
o=new Float64Array(s)
for(a8=a7.e,n=b0.length,m=a7.a,l=a7.f,k=0,j=0;j<s;++j,k=a1){i=t[j]
if(j>0){h=j-1
g=o[h]
h=a7.bk(t[h],i)
if(!(j<s))return A.a(o,j)
o[j]=g+h}f=0
e=0
if(b2){if(!(i>=0&&i<a8.length))return A.a(a8,i)
h=J.x(a8[i])
g=i>=m
while(h.k()){d=h.gl()
if(d>=m)c=g?8:2
else c=g?2:1
if(d>>>0!==d||d>=n)return A.a(b0,d)
f+=c*b0[d]
e+=c}}if(b1){if(!(i>=0&&i<l.length))return A.a(l,i)
h=J.x(l[i])
g=i>=m
while(h.k()){d=h.gl()
if(g)c=d>=m?8:2
else c=d>=m?2:1
if(d>>>0!==d||d>=n)return A.a(b0,d)
f+=c*b0[d]
e+=c}}if(e===0){if(!(i>=0&&i<n))return A.a(b0,i)
f=0.001*b0[i]
e=0.001}b=f/e-o[j]
a=j
for(;;){if(k>0){h=k-1
if(!(h<s))return A.a(r,h)
h=r[h]>=b}else h=!1
if(!h)break;--k
if(!(k>=0&&k<s))return A.a(q,k)
h=q[k]
a0=h+e
b=(r[k]*h+b*e)/a0
a=p[k]
e=a0}if(!(k>=0&&k<s))return A.a(r,k)
r[k]=b
if(!(k<s))return A.a(q,k)
q[k]=e
a1=k+1
if(!(k<s))return A.a(p,k)
p[k]=a}a8=a7.z
m=a7.c
l=B.y.gD(t)
h=m.length
if(!(l>=0&&l<h))return A.a(m,l)
a2=a8+m[l]/2
l=a7.Q
a8=B.y.gP(t)
if(!(a8>=0&&a8<h))return A.a(m,a8)
a8=m[a8]
m=s-1
if(!(m>=0))return A.a(o,m)
a3=Math.max(a2,l-a8/2-o[m])
for(a4=0;a4<k;a4=a5){if(!(a4<s))return A.a(r,a4)
b=B.d.bF(r[a4],a2,a3)
a5=a4+1
if(a5<k){if(!(a5<s))return A.a(p,a5)
a6=p[a5]}else a6=s
for(j=p[a4],a8=b0.$flags|0;j<a6;++j){if(!(j>=0&&j<s))return A.a(t,j)
m=t[j]
l=o[j]
a8&2&&A.G(b0)
if(!(m>=0&&m<n))return A.a(b0,m)
b0[m]=b+l}}}}
A.eZ.prototype={
$2(a,b){var t,s,r,q
A.A(a)
A.A(b)
t=this.b
s=t.length
if(!(a>=0&&a<s))return A.a(t,a)
r=t[a]
if(!(b>=0&&b<s))return A.a(t,b)
q=B.d.H(r,t[b])
if(q!==0)t=q
else{t=this.a.w
s=t.length
if(!(a<s))return A.a(t,a)
r=t[a]
if(!(b<s))return A.a(t,b)
t=r-t[b]}return t},
$S:32}
A.eY.prototype={
$0(){var t=this.c,s=this.b.aO(t),r=this.a,q=r.b
if(s<q*0.9999-0.000001)r.c=0
else ++r.c
if(s<q){r.b=s
r.a=new Float64Array(A.cR(t))}},
$S:52}
A.bt.prototype={
ad(){return"LayerRanking."+this.b}}
A.aB.prototype={
cg(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=u.N,a9=u.S,b0=A.dg(b2.b5(),a8,a9),b1=this.d
if(b1===B.I||b0.a===0)return b0
t=b2.a
s=A.f(t.slice(0),A.u(t))
B.a.N(s,new A.f0(b0))
r=A.j(a8,a9)
for(q=t.length,p=b2.e,o=b2.d,n=u.s,m=0;m<q;++m){l=t[m]
if(r.B(l))continue
k=A.aD([l],a8)
j=A.f([l],n)
i=b0.h(0,l)
i.toString
for(h=i,g=0;g<j.length;++g){f=j[g]
i=b0.h(0,f)
i.toString
h=Math.max(h,i)
i=o.h(0,f)
i.toString
i=A.t(J.aY(i,new A.f1(),a8),a8)
e=p.h(0,f)
e.toString
B.a.t(i,J.aY(e,new A.f2(),a8))
e=i.length
d=0
for(;d<i.length;i.length===e||(0,A.v)(i),++d){c=i[d]
if(k.p(0,c))B.a.p(j,c)}}for(i=k.$ti,e=new A.a1(k,k.r,i.i("a1<1>")),e.c=k.e,i=i.c;e.k();){b=e.d
r.j(0,b==null?i.a(b):b,h)}}a=A.j(a8,a9)
for(a8=A.u(s).i("U<1>"),t=new A.U(s,a8),t=new A.K(t,t.gm(0),a8.i("K<q.E>")),q=a8.i("q.E");t.k();){n=t.d
if(n==null)n=q.a(n)
i=p.h(0,n)
i.toString
if(J.cU(i)){i=r.h(0,n)
i.toString}else{i=p.h(0,n)
i.toString
i=J.aY(i,new A.f3(a),a9).V(0,B.D)}a.j(0,n,i)}if(b1===B.J)return a
a0=new A.f6(b2)
b1=a0.$1(a)
t=a0.$1(b0)
if(typeof b1!=="number")return b1.av()
if(typeof t!=="number")return A.bm(t)
a1=b1<t?a:b0
for(a2=0;a2<8;++a2){b1=J.x((a2&1)===0?new A.U(s,a8):s)
a3=!1
while(b1.k()){t=b1.gl()
q=o.h(0,t)
q.toString
n=p.h(0,t)
n.toString
i=J.M(q)
e=J.M(n)
a4=i.gm(q)-e.gm(n)
if(a4===0)continue
a5=i.gv(q)?1:i.a3(q,new A.f4(a1),a9).V(0,B.U)
if(e.gv(n)){q=r.h(0,t)
q.toString
a6=q}else a6=e.a3(n,new A.f5(a1),a9).V(0,B.D)
a7=a4<0?a6:a5
q=a1.h(0,t)
q.toString
if(a4*(a7-q)<0){a1.j(0,t,a7)
a3=!0}}if(!a3)break}return a1},
c6(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="Fixed ranks conflict at ",a2=this.cg(a4),a3=this.e
if(a3.gv(a3))return a2
for(t=a3.gu(),t=t.gn(t);t.k();){s=t.gl()
r=s.a
if(!a2.B(r)||s.b<1)throw A.e(A.z("Invalid fixed rank for "+r,null))}q=a4.b5()
t=a4.a
p=A.f(t.slice(0),A.u(t))
B.a.N(p,new A.f_(q))
t=u.N
s=u.S
o=A.j(t,s)
for(r=p.length,n=a4.d,m=0;m<p.length;p.length===r||(0,A.v)(p),++m){l=p[m]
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
for(r=A.u(p).i("U<1>"),k=new A.U(p,r),k=new A.K(k,k.gm(0),r.i("K<q.E>")),i=a4.e,r=r.i("q.E");k.k();){f=k.d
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
for(t=p.length,m=0;m<p.length;p.length===t||(0,A.v)(p),++m){l=p[m]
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
X(d5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this
for(t=d4.a,s=d4.b,r=d4.c,q=u.N,p=u.S,o=A.ar(["crossingSweeps",t,"maxDummyNodes",s,"crossingRefinementBudget",r],q,p),o=new A.W(o,A.n(o).i("W<1,2>")).gn(0);o.k();){n=o.d
m=n.b
if(m<0)throw A.e(A.c6(m,n.a,"Must be nonnegative"))}l=d5.a
k=A.bg(q)
o=u.s
j=A.f([],o)
for(m=l.a,i=m.length,h=l.e,g=u.aK,f=0;f<i;++f){e=m[f]
if(!k.p(0,e))continue
d=A.f([new A.Q(e,0)],g)
while(d.length!==0){c=B.a.gP(d)
b=c.a
a=c.b
a0=h.h(0,b)
a0.toString
a1=J.M(a0)
if(a===a1.gm(a0)){B.a.p(j,b)
if(0>=d.length)return A.a(d,-1)
d.pop()
continue}B.a.j(d,d.length-1,new A.Q(b,a+1))
if(k.p(0,a1.h(a0,a).c))B.a.p(d,new A.Q(a1.h(a0,a).c,0))}}a2=A.j(q,p)
for(h=u.bJ,g=new A.U(j,h),g=new A.K(g,g.gm(0),h.i("K<q.E>")),a0=l.d,h=h.i("q.E"),a3=0;g.k();){a1=g.d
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
g.j(0,j[a1],a5)}a6=A.al(a3,0,!1,p)
a7=A.al(a3,0,!1,p)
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
a9=h.i("ao<1,d>")
b3=A.bR(new A.ao(new A.F(a0,g.a(new A.f8(a2,a1)),a4),h.i("d(1)").a(new A.f9()),a9),a9.i("i.E"))
b4=A.d1(new A.F(a0,g.a(new A.fa(b3)),a4),B.x,m)
b5=d4.c6(b4)
b6=A.f([],o)
p=A.j(q,p)
for(a5=0;a5<i;++a5)p.j(0,m[a5],a5)
o=A.n(b5).i("C<2>")
o=A.bR(new A.C(b5,o),o.i("i.E"))
b7=A.t(o,A.n(o).c)
B.a.Z(b7)
b8=b7.length===0?0:B.a.gP(b7)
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
B.a.p(b9,new A.Q(c3,c4))}a0=p.h(0,a4)
a0.toString
B.a.p(b9,new A.Q(c3,a0))}s=o.length
c5=new Float64Array(s)
for(p=d5.b,h=d5.c,g=h===B.e,a5=0;a5<i;++a5){a0=m[a5]
a0=h===B.c||g?p.h(0,a0).a:p.h(0,a0).b
if(!(a5<s))return A.a(c5,a5)
c5[a5]=a0}a0=d5.e
c6=A.kP(c5,b8,new Int32Array(A.cR(o)),b9,i,a0)
c6.cT(r,t)
if(c6.y)B.a.p(b6,"Crossing refinement budget reached")
t=d5.f
c7=c6.cr(a0+t)
for(r=c7.length,c8=1/0,a5=0;a5<i;++a5){if(!(a5<r))return A.a(c7,a5)
a0=c7[a5]
if(!(a5<s))return A.a(c5,a5)
c8=Math.min(c8,a0-c5[a5]/2)}c9=new Float64Array(b8)
for(a5=0;a5<i;++a5){if(!(a5<o.length))return A.a(o,a5)
d0=o[a5]
if(!(d0>=0&&d0<b8))return A.a(c9,d0)
a0=c9[d0]
a1=m[a5]
a1=h===B.c||g?p.h(0,a1).b:p.h(0,a1).a
a1=Math.max(a0,a1)
if(!(d0<b8))return A.a(c9,d0)
c9[d0]=a1}d1=A.j(q,u.H)
d2=new Float64Array(b8)
for(d3=0,d0=0;d0<b8;++d0){if(!(d0<b8))return A.a(d2,d0)
d2[d0]=d3
if(!(d0<b8))return A.a(c9,d0)
d3+=c9[d0]+t}for(t=d5.d,a5=0;a5<i;++a5){b=m[a5]
if(!(a5<o.length))return A.a(o,a5)
d0=o[a5]
if(!(a5<r))return A.a(c7,a5)
a0=c7[a5]
if(!(a5<s))return A.a(c5,a5)
a0=a0-c5[a5]/2-c8
if(!(d0>=0&&d0<b8))return A.a(d2,d0)
a1=d2[d0]
if(!(d0<b8))return A.a(c9,d0)
a4=c9[d0]
a9=h!==B.c
a1+=(a4-(!a9||g?p.h(0,b).b:p.h(0,b).a))*t.c
d1.j(0,b,!a9||g?new A.b(a0,a1):new A.b(a1,a0))}t=A.t(b6,q)
t.push("Layer crossings: "+c6.x)
return A.ax(t,b3,null,B.k,d1,p)}}
A.f0.prototype={
$2(a,b){var t,s
A.r(a)
A.r(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.H(s,t)},
$S:10}
A.f1.prototype={
$1(a){return u.p.a(a).b},
$S:2}
A.f2.prototype={
$1(a){return u.p.a(a).c},
$S:2}
A.f3.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:13}
A.f6.prototype={
$1(a){return B.a.T(this.a.b,0,new A.f7(u.g6.a(a)),u.S)},
$S:46}
A.f7.prototype={
$2(a,b){var t,s
A.A(a)
u.p.a(b)
t=this.a
s=t.h(0,b.c)
s.toString
t=t.h(0,b.b)
t.toString
return a+s-t},
$S:37}
A.f4.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).b)
t.toString
return t+1},
$S:13}
A.f5.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:13}
A.f_.prototype={
$2(a,b){var t,s
A.r(a)
A.r(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.H(s,t)},
$S:10}
A.f8.prototype={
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
$S:5}
A.f9.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.fa.prototype={
$1(a){return!this.a.A(0,u.p.a(a).a)},
$S:5}
A.aP.prototype={
X(b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=this.a
if(!isFinite(b4))throw A.e(A.c6(b4,"startAngle",b3))
t=b5.a
if(t.d.gI().G(0,new A.h9()))throw A.e(A.z("RadialTreeLayout requires a forest.",b3))
s=t.b7()
if(s.length===0)return A.ax(B.m,B.j,b3,B.k,B.an,b5.b)
r=u.N
q=u.S
p=A.j(r,q)
for(o=A.u(s),n=o.i("U<1>"),m=new A.U(s,n),m=new A.K(m,m.gm(0),n.i("K<q.E>")),l=t.e,n=n.i("q.E");m.k();){k=m.d
if(k==null)k=n.a(k)
j=l.h(0,k)
j.toString
p.j(0,k,Math.max(1,A.j1(J.jc(j,0,new A.ha(p),q))))}n=o.i("F<1>")
i=A.t(new A.F(s,o.i("p(1)").a(new A.hb(b5)),n),n.i("i.E"))
h=B.a.T(i,0,new A.hc(p),q)
g=A.j(r,u.a6)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.v)(i),++f){e=i[f]
n=p.h(0,e)
n.toString
d=6.283185307179586*n/h
g.j(0,e,new A.Q(b4,d))
b4+=d}c=t.b5()
b=A.j(q,u.dy)
for(t=s.length,f=0;f<s.length;s.length===t||(0,A.v)(s),++f){e=s[f]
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
g.j(0,n,new A.Q(a0,d))
a0+=d}q=c.h(0,e)
q.toString
J.c5(b.aI(q,new A.hd()),e)}a0=new A.h8(g)
t=b5.b
q=u.V
a1=t.gI().T(0,0,new A.he(),q)
o=u.H
a2=A.j(r,o)
n=b.$ti.i("N<1>")
m=A.t(new A.N(b,n),n.i("i.E"))
B.a.Z(m)
l=m.length
k=a1+b5.f
j=a1+b5.e
a3=0
f=0
for(;f<m.length;m.length===l||(0,A.v)(m),++f){a4=m[f]
a5=b.h(0,a4)
a5.toString
a6=J.a8(a5)
a6.N(a5,new A.hf(a0))
a7=new A.N(b,n).gn(0)
if(!a7.k())A.aX(A.ak())
if(a4!==a7.gl())a3+=k
if(a6.gm(a5)>1){for(a8=6.283185307179586,a9=0;a9<a6.gm(a5);a9=b0){b0=a9+1
if(b0<a6.gm(a5))b1=a0.$1(a6.h(a5,b0))
else{b2=a0.$1(a6.gD(a5))
if(typeof b2!=="number")return b2.a8()
b1=b2+6.283185307179586}b2=a0.$1(a6.h(a5,a9))
if(typeof b2!=="number")return A.bm(b2)
a8=Math.min(a8,b1-b2)}a3=Math.max(a3,j/(2*Math.sin(a8/2)))}for(a5=a6.gn(a5);a5.k();){a6=a5.gl()
b2=t.h(0,a6)
b2.toString
a2.j(0,a6,new A.b(a3*Math.cos(a0.$1(a6))-b2.a/2,a3*Math.sin(a0.$1(a6))-b2.b/2))}}n=a2.$ti.i("C<2>")
m=n.i("h(i.E)")
l=n.i("i.E")
return A.ax(B.m,B.j,b3,B.k,a2.an(0,new A.hg(A.b6(new A.C(a2,n),m.a(new A.hh()),l,q).V(0,B.o),A.b6(new A.C(a2,n),m.a(new A.hi()),l,q).V(0,B.o)),r,o),t)}}
A.h9.prototype={
$1(a){return J.ah(u.j.a(a))>1},
$S:38}
A.ha.prototype={
$2(a,b){var t
A.A(a)
t=this.a.h(0,u.p.a(b).c)
t.toString
return a+t},
$S:37}
A.hb.prototype={
$1(a){var t=this.a.a.d.h(0,A.r(a))
t.toString
return J.cU(t)},
$S:0}
A.hc.prototype={
$2(a,b){var t
A.A(a)
t=this.a.h(0,A.r(b))
t.toString
return a+t},
$S:42}
A.hd.prototype={
$0(){return A.f([],u.s)},
$S:26}
A.h8.prototype={
$1(a){var t=this.a
return t.h(0,a).a+t.h(0,a).b/2},
$S:14}
A.he.prototype={
$2(a,b){var t,s
A.Y(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:12}
A.hf.prototype={
$2(a,b){var t
A.r(a)
A.r(b)
t=this.a
return J.iB(t.$1(a),t.$1(b))},
$S:10}
A.hh.prototype={
$1(a){return u.H.a(a).a},
$S:6}
A.hi.prototype={
$1(a){return u.H.a(a).b},
$S:6}
A.hg.prototype={
$2(a,b){return new A.E(A.r(a),u.H.a(b).W(0,new A.b(this.a,this.b)),u.au)},
$S:24}
A.aQ.prototype={
gaj(){return!0},
X(a){var t,s,r,q,p,o,n,m=this.a.ab(a),l=a.c,k=new A.hk(this,l===B.c||l===B.e,m)
l=u.N
t=A.j(l,u.H)
for(s=m.b.gu(),s=s.gn(s),r=a.b;s.k();){q=s.gl()
p=q.a
q=q.b
o=r.h(0,p)
n=q.a
q=q.b
o=k.$1(new A.l(n,q,n+o.a,q+o.b))
t.j(0,p,new A.b(o.a,o.b))}l=A.j(l,u.z)
for(s=m.d.gu(),s=s.gn(s);s.k();){q=s.gl()
l.j(0,q.a,k.$1(q.b))}return A.ax(m.f,m.e,null,l,t,r)}}
A.hk.prototype={
$1(a){var t=this,s=t.b,r=t.a,q=s?r.c:r.b,p=s?r.b:r.c
if(q){s=t.c.c
s=s.a+s.c-a.c}else s=a.a
if(p){r=t.c.c
r=r.b+r.d-a.d}else r=a.b
return new A.l(s,r,s+(a.c-a.a),r+(a.d-a.b))},
$S:3}
A.aR.prototype={
gaj(){return!0},
X(b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=null,a7={},a8=a5.b,a9=!0
if(a8.gm(0)!==0){t=b0.a.a
if(a8.O(0,B.a.ga2(t)))if(B.a.O(t,a5.c.gbG())){a9=a5.d
a9=a9!=null&&!a8.a.A(0,a9)}}if(a9)throw A.e(A.z("Invalid regional layout selection or positions",a6))
a9=a5.c
if(a9.gI().G(0,new A.hp()))throw A.e(A.z("Invalid fixed positions",a6))
for(t=b0.a,s=t.c,r=s.length,q=a8.ga2(a8),p=0;p<r;++p){o=s[p].a
n=t.au(o)
if(n.G(0,q)&&!a8.cB(n))throw A.e(A.z("Region splits container "+o,a6))}s=b0.b
r=b0.e
m=a5.a.ab(A.ci(t.cM(a8),b0.d,b0.c,b0.f,s,r))
l=new A.hm(a5,b0)
k=l.$1(a9)
q=m.b
j=l.$1(q)
o=a5.d
i=o==null
if(i)h=new A.b(k.a,k.b).W(0,new A.b(j.a,j.b))
else{g=a9.h(0,o)
g.toString
o=q.h(0,o)
o.toString
h=g.W(0,o)}a7.a=h
o=A.f([],u.T)
for(t=t.a,g=t.length,a8=a8.a,p=0;p<g;++p){f=t[p]
if(!a8.A(0,f)){e=a9.h(0,f)
e.toString
d=s.h(0,f)
c=e.a
e=e.b
o.push(new A.l(c-r,e-r,c+d.a+r,e+d.b+r))}}b=new A.hw(a5,m,b0,o)
if(!b.$1(a7.a)){if(!i)throw A.e(A.bV("Anchored region conflicts with fixed nodes"))
a8=u.V
a=A.aD([a7.a.a],a8)
a0=A.aD([a7.a.b],a8)
for(t=o.length,i=j.c,g=j.a,e=u.n,d=j.d,c=j.b,p=0;p<o.length;o.length===t||(0,A.v)(o),++p){a1=o[p]
a.t(0,A.f([a1.a-i,a1.c-g],e))
a0.t(0,A.f([a1.b-d,a1.d-c],e))}a2=A.t(a,a.$ti.c)
B.a.N(a2,new A.hq(a7))
a3=A.t(a0,a0.$ti.c)
B.a.N(a3,new A.hr(a7))
a8=A.f([new A.b(B.a.T(o,k.c,new A.hs(),a8)-g+r,k.b-c)],u.g)
for(t=A.iQ(a2,0,A.j0(32,"count",u.S),A.u(a2).c),r=t.$ti,t=new A.K(t,t.gm(0),r.i("K<q.E>")),o=A.u(a3),i=o.c,o=o.i("a0<1>"),g=o.i("K<q.E>"),e=o.i("q.E"),r=r.i("q.E");t.k();){d=t.d
if(d==null)d=r.a(d)
c=new A.a0(a3,0,32,o)
c.a9(a3,0,32,i)
c=new A.K(c,c.gm(0),g)
while(c.k()){a4=c.d
a8.push(new A.b(d,a4==null?e.a(a4):a4))}}B.a.N(a8,new A.ht(a7))
a7.a=B.a.cK(a8,b,new A.hu())}a8=u.N
a9=A.dg(a9,a8,u.H)
for(t=q.gu(),t=t.gn(t);t.k();){r=t.gl()
q=r.a
r=r.b
o=a7.a
a9.j(0,q,new A.b(r.a+o.a,r.b+o.b))}t=A.bR(m.e,a8)
r=a5.f
q=r.$ti
t.t(0,new A.F(r,q.i("p(1)").a(new A.hv(a5,b0)),q.i("F<1>")))
a8=A.dg(a5.e,a8,u.z)
for(r=m.d.gu(),r=r.gn(r);r.k();){q=r.gl()
a8.j(0,q.a,q.b.aL(a7.a))}return A.ax(m.f,t,a6,a8,a9,s)}}
A.hp.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.hm.prototype={
$1(a){var t=this.a.b,s=t.$ti
return new A.b0(t,s.i("l(1)").a(new A.hn(u.fK.a(a),this.b)),s.i("b0<1,l>")).V(0,new A.ho())},
$S:40}
A.hn.prototype={
$1(a){var t,s,r
A.r(a)
t=this.a.h(0,a)
t.toString
s=this.b.b.h(0,a)
r=t.a
t=t.b
return new A.l(r,t,r+s.a,t+s.b)},
$S:41}
A.ho.prototype={
$2(a,b){var t=u.z
return t.a(a).ak(t.a(b))},
$S:18}
A.hw.prototype={
$1(a){var t=this
return t.a.b.O(0,new A.hx(t.b,t.c,u.H.a(a),t.d))},
$S:1}
A.hx.prototype={
$1(a){var t,s,r,q=this
A.r(a)
t=q.a.b.h(0,a)
t.toString
s=q.b.b.h(0,a)
r=t.a
t=t.b
return!B.a.G(q.d,new A.l(r,t,r+s.a,t+s.b).aL(q.c).gao())},
$S:0}
A.hq.prototype={
$2(a,b){var t
A.Y(a)
A.Y(b)
t=this.a.a.a
return B.d.H(Math.abs(a-t),Math.abs(b-t))},
$S:8}
A.hr.prototype={
$2(a,b){var t
A.Y(a)
A.Y(b)
t=this.a.a.b
return B.d.H(Math.abs(a-t),Math.abs(b-t))},
$S:8}
A.hs.prototype={
$2(a,b){return Math.max(A.Y(a),u.z.a(b).c)},
$S:43}
A.ht.prototype={
$2(a,b){var t=u.H
t.a(a)
t.a(b)
t=this.a.a
return B.d.H(a.W(0,t).gbJ(),b.W(0,t).gbJ())},
$S:44}
A.hu.prototype={
$0(){return A.aX(A.bV("No free regional placement"))},
$S:45}
A.hv.prototype={
$1(a){return B.a.G(this.b.a.b,new A.hl(this.a,A.r(a)))},
$S:0}
A.hl.prototype={
$1(a){var t
u.p.a(a)
if(a.a===this.b){t=this.a.b.a
t=!t.A(0,a.b)||!t.A(0,a.c)}else t=!1
return t},
$S:5}
A.by.prototype={
d1(){var t=this
if(B.a.G(A.f([t.a,t.b,t.c,t.d],u.n),new A.hI()))throw A.e(A.z("Reservations must be finite and nonnegative",null))}}
A.hI.prototype={
$1(a){A.Y(a)
return!isFinite(a)||a<0},
$S:15}
A.bU.prototype={
ad(){return"RoutingSpaceConflict."+this.b}}
A.aS.prototype={
gaj(){return!0},
X(b8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6=b4.b,b7=!0
if(isFinite(b6))if(!(b6<0)){b6=b4.c
b6=!isFinite(b6)||b6<0}else b6=b7
else b6=b7
if(b6)throw A.e(A.z("Invalid routing space settings",b5))
b6=b8.a
b7=b6.a
t=A.iL(b7,A.u(b7).c)
s=b6.b
r=A.u(s)
q=new A.O(s,r.i("d(1)").a(new A.hz()),r.i("O<1,d>")).bT(0)
s=b4.d
if(!s.gE().O(0,t.ga2(t))||!b4.e.gE().O(0,q.ga2(q)))throw A.e(A.z("Unknown routing reservation owner",b5))
for(r=s.gI(),r=r.gn(r);r.k();)r.gl().d1()
for(r=b4.e.gI(),r=r.gn(r);r.k();)for(p=J.x(r.gl());p.k();){o=p.gl()
n=o.a
if(isFinite(n)){o=o.b
o=!isFinite(o)||n<0||o<0}else o=!0
if(o)throw A.e(A.z("Invalid reserved label size",b5))}r=b8.c
p=r!==B.c
m=!p||r===B.e
o=u.N
l=A.j(o,u.W)
k=A.j(o,u.Y)
for(n=b7.length,j=b8.b,i=b6.d,h=b6.e,g=b4.c,f=r===B.e,e=0;e<n;++e){d=b7[e]
c=s.h(0,d)
if(c==null)c=B.at
b=new A.hE(b4,m)
a=i.h(0,d)
a.toString
a0=h.h(0,d)
a0.toString
a1=J.a8(a)
a2=b.$1(a1.a3(a,new A.hA(),o))
a3=J.a8(a0)
a4=b.$1(a3.a3(a0,new A.hB(),o))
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
l.j(0,d,new A.by(b,a0,a,a1))
a6=j.h(0,d)
k.j(0,d,new A.af(a6.a+b+a,a6.b+a0+a1))}a7=b4.a.ab(A.ci(b6,b8.d,r,b8.f,k,b8.e))
b6=A.j(o,u.H)
for(b7=a7.b,s=b7.gu(),s=s.gn(s);s.k();){r=s.gl()
p=r.a
r=r.b
b6.j(0,p,new A.b(r.a+l.h(0,p).a,r.b+l.h(0,p).b))}s=u.s
a8=A.f([],s)
r=b7.gE()
a9=A.t(r,A.n(r).i("i.E"))
B.a.N(a9,new A.hC(a7))
b0=A.f([],s)
for(s=a9.length,r=u.bB,e=0;e<a9.length;a9.length===s||(0,A.v)(a9),++e){d=a9[e]
p=b7.h(0,d)
p.toString
n=k.h(0,d)
i=p.a
p=p.b
b1=new A.l(i,p,i+n.a,p+n.b)
n=r.a(new A.hD(a7,k,b1))
b0.$flags&1&&A.G(b0,16)
B.a.ci(b0,n,!0)
for(p=b0.length,b2=0;b2<b0.length;b0.length===p||(0,A.v)(b0),++b2){b3=b0[b2]
n=b7.h(0,b3)
n.toString
i=k.h(0,b3)
h=n.a
n=n.b
if(b1.ap(new A.l(h,n,h+i.a,n+i.b)))B.a.p(a8,b3+"/"+d)}B.a.p(b0,d)}if(a8.length!==0&&b4.f===B.T)throw A.e(A.bV("Placement violates reserved routing space: "+B.a.cY(a8,8).am(0,", ")))
b7=A.t(a7.f,o)
s=a8.length
if(s!==0)b7.push(""+s+" routing envelopes overlap")
return A.ax(b7,a7.e,b5,a7.d,b6,j)}}
A.hz.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hE.prototype={
$1(a){var t,s,r,q,p,o,n,m,l
u.cs.a(a)
for(t=a.$ti,s=new A.K(a,a.gm(0),t.i("K<q.E>")),r=this.a,q=this.b,p=u.V,o=r.e,t=t.i("q.E"),n=0;s.k();){m=s.d
l=o.h(0,m==null?t.a(m):m)
if(l==null)l=B.aj
n=Math.max(n,J.jc(l,0,new A.hF(r,q),p))}return r.b+n/2},
$S:47}
A.hF.prototype={
$2(a,b){A.Y(a)
u.Y.a(b)
return a+(this.b?b.b:b.a)+this.a.c},
$S:12}
A.hA.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hB.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hC.prototype={
$2(a,b){var t
A.r(a)
A.r(b)
t=this.a.b
return B.d.H(t.h(0,a).a,t.h(0,b).a)},
$S:10}
A.hD.prototype={
$1(a){var t
A.r(a)
t=this.a.b.h(0,a)
t.toString
return t.a+this.b.h(0,a).a<=this.c.a},
$S:0}
A.aT.prototype={
X(c6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this.a
if(c5<1)throw A.e(A.c6(c5,"leafColumns","Must be positive"))
t=c6.a
s=t.d
if(s.gI().G(0,new A.hL()))throw A.e(A.z("TreeLayout requires at most one parent per node.",null))
r=t.b7()
q=u.N
p=u.S
o=A.j(q,p)
n=u.V
m=A.j(q,n)
l=A.j(q,u.a0)
for(k=A.u(r),j=k.i("U<1>"),i=new A.U(r,j),i=new A.K(i,i.gm(0),j.i("K<q.E>")),h=c6.b,g=c6.c,f=c6.e,e=t.e,j=j.i("q.E"),d=g===B.e;i.k();){c=i.d
if(c==null)c=j.a(c)
b=e.h(0,c)
b.toString
b=J.aY(b,new A.hM(),q)
a=A.t(b,b.$ti.i("q.E"))
a0=A.j(q,n)
if(a.length!==0&&B.a.O(a,new A.hN(t))){b=a.length
a1=Math.min(c5,b)
a2=B.d.cv(b/a1)
a3=A.al(a1,0,!1,n)
for(a4=0;a4<a.length;++a4){b=B.b.R(a4,a1)
if(!(b>=0&&b<a1))return A.a(a3,b)
a5=a3[b]
a6=a[a4]
a6=g===B.c||d?h.h(0,a6).a:h.h(0,a6).b
B.a.j(a3,b,Math.max(a5,a6))}for(a7=0,a8=0;a8<a2;){for(b=a8*a1,++a8,a9=0,b0=0;b0<a1;++b0){a4=b+b0
a5=a.length
if(a4<a5){if(!(a4>=0))return A.a(a,a4)
a0.j(0,a[a4],a9)
if(!(a4<a.length))return A.a(a,a4)
o.j(0,a[a4],a8)}a9+=a3[b0]+f}a7=a9-f}}else{for(b=a.length,a7=0,b1=0;a5=a.length,b1<a5;a.length===b||(0,A.v)(a),++b1){b2=a[b1]
a0.j(0,b2,a7)
o.j(0,b2,1)
a5=m.h(0,b2)
a5.toString
a7+=a5+f}if(a5!==0)a7-=f}b=g===B.c||d?h.h(0,c).a:h.h(0,c).b
b3=Math.max(b,a7)
l.j(0,c,a0.an(0,new A.hO((b3-a7)/2),q,n))
m.j(0,c,b3)}b4=A.j(q,n)
for(c5=k.i("p(1)").a(new A.hP(t)),j=B.a.gn(r),k=new A.ac(j,c5,k.i("ac<1>")),b5=0;k.k();){c5=j.gl()
b4.j(0,c5,b5)
c5=m.h(0,c5)
c5.toString
b5+=c5+f}b6=A.j(q,p)
b7=A.j(p,n)
for(c5=r.length,k=u.p,b1=0;b1<r.length;r.length===c5||(0,A.v)(r),++b1){b8=r[b1]
j=s.h(0,b8)
j.toString
j=A.jn(j,k)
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
c5=b7.$ti.i("N<1>")
c5=A.t(new A.N(b7,c5),c5.i("i.E"))
B.a.Z(c5)
s=c5.length
p=c6.f
c2=0
b1=0
for(;b1<c5.length;c5.length===s||(0,A.v)(c5),++b1){c0=c5[b1]
c1.j(0,c0,c2)
n=b7.h(0,c0)
n.toString
c2+=n+p}c3=A.j(q,u.H)
for(c5=r.length,s=c6.d,b1=0;b1<r.length;r.length===c5||(0,A.v)(r),++b1){b8=r[b1]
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
for(p=l.h(0,b8),p=new A.at(p,p.r,p.e,A.n(p).i("at<1,2>"));p.k();){c4=p.d
b4.j(0,c4.a,q+c4.b)}}return A.ax(B.m,B.j,null,B.k,c3,h)}}
A.hL.prototype={
$1(a){return J.ah(u.j.a(a))>1},
$S:38}
A.hM.prototype={
$1(a){return u.p.a(a).c},
$S:2}
A.hN.prototype={
$1(a){var t=this.a.e.h(0,A.r(a))
t.toString
return J.cU(t)},
$S:0}
A.hO.prototype={
$2(a,b){return new A.E(A.r(a),A.Y(b)+this.a,u.fm)},
$S:48}
A.hP.prototype={
$1(a){var t=this.a.d.h(0,A.r(a))
t.toString
return J.cU(t)},
$S:0}
A.iv.prototype={
$1(a){var t,s
A.r(a)
t=this.a
s=this.b
if(t.h(0,a).length>s){t=t.h(0,a)
if(!(s<t.length))return A.a(t,s)
s=t[s].M(0,this.c)
t=s}else t=!1
return t},
$S:0}
A.iw.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gU().b<t.b:a.gU().a<t.a},
$S:9}
A.ix.prototype={
$1(a){var t,s,r=this
A.r(a)
t=A.f([r.a,r.b],u.g)
s=A.t(r.c,u.z)
B.a.t(s,r.d.h(0,a).c)
return A.aA(t,s)},
$S:0}
A.iy.prototype={
$1(a){var t,s,r=this
A.r(a)
if(r.a.h(0,a).b){t=r.b.h(0,a)
t.toString
s=A.t(r.c,u.z)
B.a.t(s,r.d.h(0,a).c)
t=A.aA(t,s)}else t=!1
return t},
$S:0}
A.iD.prototype={}
A.dQ.prototype={}
A.dR.prototype={
bR(d2,d3,d4,d5,d6,d7,d8,d9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0=this,d1=null
u.fv.a(d9)
u.fK.a(d8)
u.q.a(d2)
u.w.a(d3)
t=d0.a
s=!0
if(isFinite(t))if(!(t<0)){s=d0.b
if(s!=null)s=!isFinite(s)||s<0||s>1
else s=!1
s=s||d9.gv(d9)}if(s)throw A.e(A.z("Invalid branch routing request",d1))
r=d4===B.c||d4===B.e
if(d9.gI().O(0,new A.dT(r,d6))){q=new A.dY(r)
p=new A.e2(q)
t=q.$1(d5)
s=p.$1(d6)
o=u.N
n=A.j(o,u.z)
for(m=d9.gu(),m=m.gn(m);m.k();){l=m.gl()
n.j(0,l.a,p.$1(l.b))}m=u.H
l=A.j(o,m)
for(k=d8.gu(),k=k.gn(k);k.k();){j=k.gl()
l.j(0,j.a,q.$1(j.b))}k=A.u(d2)
j=k.i("O<1,l>")
k=A.t(new A.O(d2,k.i("l(1)").a(p),j),j.i("q.E"))
j=A.u(d3)
i=j.i("O<1,k<b>>")
j=A.t(new A.O(d3,j.i("k<b>(1)").a(new A.dU(q)),i),i.i("q.E"))
h=d0.bR(k,j,d4,t,s,d7,l,n)
t=h.a
s=A.u(t)
n=s.i("O<1,b>")
t=A.t(new A.O(t,s.i("b(1)").a(q),n),n.i("q.E"))
s=h.b
n=A.u(s)
l=n.i("O<1,b>")
s=A.t(new A.O(s,n.i("b(1)").a(q),l),l.i("q.E"))
n=u.i
l=A.j(o,n)
for(k=h.c.gu(),k=k.gn(k);k.k();){j=k.gl()
i=j.a
j=J.aY(j.b,q,m)
j=A.t(j,j.$ti.i("q.E"))
l.j(0,i,j)}o=A.j(o,n)
for(n=h.d.gu(),n=n.gn(n);n.k();){k=n.gl()
j=k.a
k=J.aY(k.b,q,m)
k=A.t(k,k.$ti.i("q.E"))
o.j(0,j,k)}return A.iE(h.e,l,s,o,t)}g=new A.dW(r)
f=new A.dZ(r)
e=new A.e1(r)
d=new A.e_(r)
c=new A.dX(r)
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
b=Math.max(A.j1(m),A.j1(l))
l=n.$ti.i("C<2>")
m=u.V
k=l.i("h(i.E)")
j=l.i("i.E")
a=A.b6(new A.C(n,l),k.a(f),j,m).V(0,B.o)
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
B.a.t(a5,A.b6(new A.C(n,l),g,j,m))
a6=B.a.V(a5,B.o)
a5=A.f([g.$1(d5)],a3)
B.a.t(a5,A.b6(new A.C(n,l),g,j,m))
a7=B.a.V(a5,B.C)
a8=new A.dS(d2)
a9=new A.e0(a8,d5,e,g,a6,a7)
b0=A.aD([a4],m)
if(i&&!a9.$1(a4)){b0.t(0,A.f([a1,a2],a3))
for(m=d2.length,b1=0;b1<d2.length;d2.length===m||(0,A.v)(d2),++b1){p=d2[b1]
l=d.$1(p)
if(typeof l!=="number")return l.W()
k=c.$1(p)
if(typeof k!=="number")return k.a8()
k=[l-t,k+t]
b2=0
for(;b2<2;++b2){b3=k[b2]
if(b3>=a1&&b3<=a2)b0.p(0,b3)}}}b4=A.t(b0,b0.$ti.c)
B.a.N(b4,new A.dV(a4))
t=b4.length
b1=0
for(;;){if(!(b1<b4.length)){b5=a4
b6=!1
break}b7=b4[b1]
if(a9.$1(b7)){b5=b7
b6=!0
break}b4.length===t||(0,A.v)(b4);++b1}b8=d1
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
c0=d7.a5(new A.aj(new A.l(m,l,k,j),new A.l(a3,a5,a3+0,a5+0),d4,!1,!1,0,0,1,0,1,d5,b9,d2,d3,B.f)).a
if(a8.$1(c0)){b8=c0
b5=b7
b6=!0
break}}b4.length===t||(0,A.v)(b4);++b1}}c1=e.$2(g.$1(d5),b5)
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
c6.j(0,m,new A.aj(new A.l(l,k,l+0,k+0),s.b,d4,!1,!1,0,0,1,0,1,c7,n.h(0,m),d2,d3,B.f))}c8=d7.aq(c6)
for(t=d9.gu(),t=t.gn(t),s=c1.a,m=c1.b,c9=b6;t.k();){l=t.gl().a
k=n.h(0,l)
k.toString
c7=e.$2(g.$1(k),b5)
k=c8.h(0,l).a
c4.j(0,l,k)
j=A.t(c2,o)
if(!(s===c7.a&&m===c7.b))j.push(c7)
i=A.u(k)
a3=new A.a0(k,1,d1,i.i("a0<1>"))
a3.a9(k,1,d1,i.c)
B.a.t(j,a3)
c5.j(0,l,j)
c9=c9&&a8.$1(k)}return A.iE(c9,c4,c3,c5,c2)}}
A.dT.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gU().b<t.gU().b:a.gU().a<t.gU().a},
$S:9}
A.dY.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
s=a.b
return this.a?new A.b(t,-s):new A.b(-t,s)},
$S:35}
A.e2.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return A.du(t.$1(new A.b(a.a,a.b)),t.$1(new A.b(a.c,a.d)))},
$S:3}
A.dU.prototype={
$1(a){var t=J.aY(u.i.a(a),this.a,u.H)
t=A.t(t,t.$ti.i("q.E"))
return t},
$S:50}
A.dW.prototype={
$1(a){u.H.a(a)
return this.a?a.a:a.b},
$S:6}
A.dZ.prototype={
$1(a){u.H.a(a)
return this.a?a.b:a.a},
$S:6}
A.e1.prototype={
$2(a,b){return this.a?new A.b(a,b):new A.b(b,a)},
$S:51}
A.e_.prototype={
$1(a){return this.a?a.b:a.a},
$S:11}
A.dX.prototype={
$1(a){return this.a?a.d:a.c},
$S:11}
A.dS.prototype={
$1(a){return A.aA(u.i.a(a),this.a)},
$S:31}
A.e0.prototype={
$1(a){var t=this,s=t.a,r=t.b,q=t.c,p=u.g
return s.$1(A.f([r,q.$2(t.d.$1(r),a)],p))&&s.$1(A.f([q.$2(t.e,a),q.$2(t.f,a)],p))},
$S:15}
A.dV.prototype={
$2(a,b){var t,s
A.Y(a)
A.Y(b)
t=this.a
s=B.d.H(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.d.H(a,b)},
$S:8}
A.b7.prototype={
ad(){return"PortSide."+this.b}}
A.aj.prototype={
ar(a){var t=this
return new A.aj(t.a,t.b,t.c,t.d,t.e,t.f,t.r,t.w,t.x,t.y,t.z,t.Q,t.as,u.w.a(a),t.ax)}}
A.a6.prototype={}
A.bq.prototype={
gaH(){return 12},
aq(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.D.a(a)
t=A.j(u.N,u.M)
s=A.n(a)
r=A.iZ(new A.C(a,s.i("C<2>")))
q=r==null
p=q?A.bs(B.p):A.iJ(r)
s=s.i("N<1>")
s=A.t(new A.N(a,s),s.i("i.E"))
B.a.Z(s)
o=s.length
n=u.w
m=u.i
l=0
for(;l<s.length;s.length===o||(0,A.v)(s),++l){k=s[l]
j=a.h(0,k)
j.toString
if(q){n.a(p)
i=A.t(j.at,m)
B.a.t(i,p)
j=j.ar(i)}else j=j.ar(p)
h=this.a5(j)
t.j(0,k,h)
p.p(0,h.a)}return t}}
A.dy.prototype={
a7(a){var t,s
if(a.d)return B.P.a7(a)
t=a.z
if(t==null)t=A.cS(a,a.a,!0,this.a)
s=a.Q
return new A.Q(t,s==null?A.cS(a,a.b,!1,this.a):s)},
a5(a){var t,s
if(a.d)return B.P.a5(a)
t=this.a7(a)
s=A.f([t.a],u.g)
B.a.t(s,a.ax)
s.push(t.b)
return new A.a6(A.an(s,u.H),!1)}}
A.bS.prototype={
gaH(){return this.a},
bB(){var t,s=this,r=!0
if(s.at>=0)if(s.ax>=0)if(s.ay>=0)if(s.ch>=0){t=s.a
if(isFinite(t))if(!(t<0))if(s.b>=1){t=s.c
if(isFinite(t))if(!(t<0)){t=s.r
if(isFinite(t))if(!(t<0)){t=s.d
if(isFinite(t))if(!(t<0)){t=s.e
if(isFinite(t))if(!(t<0)){t=s.f
if(isFinite(t))if(!(t<=0)){t=s.w
if(isFinite(t))if(!(t<0)){r=s.x
r=!isFinite(r)||r<=0}}}}}}}}if(r)throw A.e(A.z("Invalid routing settings",null))},
aq(b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=u.D
b8.a(b9)
b7.bB()
if(b7.Q||!b7.as)return b7.cb(b9,b7.bc(b9))
t=A.j(u.d6,u.S)
for(s=A.n(b9),r=new A.aa(b9,b9.r,b9.e,s.i("aa<2>"));r.k();){q=r.d
p=new A.Q(q.a,q.b)
q=t.h(0,p)
t.j(0,p,(q==null?0:q)+1)}r=u.N
q=u.M
o=A.j(r,q)
for(n=[!0,!1],m=b7.a,l=u.T,k=u.z,j=u.E,i=u.H,h=s.i("N<1>"),g=h.i("i.E"),f=u.b7,e=0;e<2;++e){d=n[e]
c=A.j(f,b8)
b=A.t(new A.N(b9,h),g)
B.a.Z(b)
a=b.length
a0=0
for(;a0<b.length;b.length===a||(0,A.v)(b),++a0){a1=b[a0]
a2=b9.h(0,a1)
a2.toString
a3=!0
if(!o.B(a1)){a4=a2.a
a5=a2.b
a6=t.h(0,new A.Q(a4,a5))
a6.toString
if(a6<=1)if(a2.ax.length===0)if(!a2.d)if(!a2.e){a3=a2.c
a3=(a3===B.c||a3===B.e?(a5.b+a5.d)/2<(a4.b+a4.d)/2:(a5.a+a5.c)/2<(a4.a+a4.c)/2)||a2.z!=null||a2.Q!=null}}if(a3)continue
a3=d?a2.b:a2.a
c.aI(new A.Q(a3,a2.c),new A.fZ()).j(0,a1,a2)}for(b=new A.aa(c,c.r,c.e,c.$ti.i("aa<2>"));b.k();){a=b.d
if(a.gm(a)<2)continue
a2=a.gI()
a2=a2.gD(a2).c
a7=a2===B.c||a2===B.e
a8=new A.h0(a7)
a2=A.j(r,j)
for(a3=a.gu(),a3=a3.gn(a3);a3.k();){a4=a3.gl()
a5=a4.a
a4=a4.b
a6=a4.a
a6=a8.$1(a7?new A.b((a6.a+a6.c)/2,a6.d):new A.b(a6.c,(a6.b+a6.d)/2))
a4=a4.b
a2.j(0,a5,new A.Q(a6,a8.$1(a7?new A.b((a4.a+a4.c)/2,a4.b):new A.b(a4.a,(a4.b+a4.d)/2))))}a3=A.bg(k)
for(a=a.gI(),a=a.gn(a);a.k();){a4=a.gl()
for(a5=A.f([a4.a,a4.b],l),B.a.t(a5,a4.as),a4=a5.length,a0=0;a0<a5.length;a5.length===a4||(0,A.v)(a5),++a0)a3.p(0,a5[a0])}a=a3.$ti
a4=a.i("b0<1,l>")
a=A.t(new A.b0(a3,a.i("l(1)").a(new A.h1(a7)),a4),a4.i("i.E"))
a9=A.mo(m,a2,a)
if(a9!=null)for(a=new A.at(a9,a9.r,a9.e,A.n(a9).i("at<1,2>"));a.k();){b0=a.d
a2=b0.a
a3=J.aY(b0.b,a8,i)
a3=A.t(a3,a3.$ti.i("q.E"))
b1=A.am(b7.aE(a3),!1,i)
b1.$flags=3
o.j(0,a2,new A.a6(b1,!0))}}}b2=A.iZ(new A.C(b9,s.i("C<2>")))
b8=o.$ti
n=b8.i("C<2>")
m=u.i
n=A.b6(new A.C(o,n),n.i("k<b>(i.E)").a(new A.h_()),n.i("i.E"),m)
b3=A.t(n,A.n(n).i("i.E"))
if(b2==null)b4=null
else{b4=A.iJ(b2)
B.a.L(u.x.a(b3),b4.gb_(b4))}n=A.j(r,u.k)
for(s=new A.W(b9,s.i("W<1,2>")).gn(0),l=b4==null,k=u.w;s.k();){b0=s.d
j=b0.a
if(!o.B(j)){i=b0.b
if(l){k.a(b3)
f=A.t(i.at,m)
B.a.t(f,b3)
i=i.ar(f)}else i=i.ar(b4)
n.j(0,j,i)}}b8=b8.i("N<1>")
b5=A.bR(new A.N(o,b8),b8.i("i.E"))
o.t(0,b7.bc(n))
b6=b7.bn(b9,o,b5)
q=A.j(r,q)
b8=A.t(new A.N(b9,h),g)
B.a.Z(b8)
s=b8.length
e=0
for(;e<b8.length;b8.length===s||(0,A.v)(b8),++e){a1=b8[e]
r=b6.h(0,a1)
r.toString
q.j(0,a1,r)}return q},
bn(b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this
u.D.a(b7)
u.aB.a(b8)
u.C.a(b9)
if(b7.a>b6.ay||b6.at===0||b6.ax===0)return b8
t=A.n(b7)
s=A.iZ(new A.C(b7,t.i("C<2>")))
if(s==null){r=u.i
q=A.bg(r)
for(p=new A.aa(b7,b7.r,b7.e,t.i("aa<2>"));p.k();)for(o=J.x(p.d.at);o.k();)q.p(0,r.a(o.gl()))
s=A.bs(q)}n=s.d+s.x
m=new A.fM()
r=m.$1(new A.C(b8,A.n(b8).i("C<2>")))
if(typeof r!=="number")return A.bm(r)
q=b6.ch
if(n+r>q)return b8
r=u.N
l=A.dg(b8,r,u.M)
p=A.n(l)
o=p.i("N<1>")
k=A.t(new A.N(l,o),o.i("i.E"))
r=A.j(r,u.S)
for(o=s.b,j=s.e,i=0;i<k.length;++i)r.j(0,k[i],o+j.length+i)
h=A.f([],u.B)
for(i=0;i<o+j.length;++i)h.push(s.b9(i))
for(o=new A.aa(l,l.r,l.e,p.i("aa<2>"));o.k();){j=o.d.a
g=new A.bz(A.ia(j))
g.az(j)
h.push(g)}f=new A.hy(b6.f,b6.c,b6.d,b6.e,b6.r,h)
o=m.$1(new A.C(l,p.i("C<2>")))
if(typeof o!=="number")return A.bm(o)
e=n+o
t=t.i("N<1>")
d=A.t(new A.N(b7,t),t.i("i.E"))
B.a.Z(d)
for(t=b6.at,o=u.x,p=p.i("at<1,2>"),j=u.t,g=b6.ax,c=u.i,b=A.u(d).i("U<1>"),a=0,a0=0;a0<t;++a0){a1=J.x((a0&1)===0?new A.U(d,b):d)
a2=!1
while(a1.k()){a3=a1.gl()
if(b9.A(0,a3))continue
a4=a+1
if(a>=g)return l
a5=l.h(0,a3)
a5.toString
a6=r.h(0,a3)
a6.toString
a7=a5.a
a8=f.bP(a6,a7)
a5=a5.b
if(a5){a9=b7.h(0,a3)
a9.toString
a9=a8<=b6.c8(a9)+1e-7}else a9=!1
if(a9){a=a4
continue}a9=b7.h(0,a3)
a9.toString
b0=b7.h(0,a3).at
b0=A.iJ(b0 instanceof A.aO?b0:A.bs(b0))
b1=A.f([],j)
for(b2=new A.at(l,l.r,l.e,p);b2.k();){b3=b2.d
if(b3.a!==a3)b1.push(b3.b.a)}B.a.L(o.a(b1),b0.gb_(b0))
b4=b6.a5(a9.ar(b0))
if(!b4.b){a=a4
continue}a9=b4.a
b5=e+Math.max(0,a9.length-1)-Math.max(0,a7.length-1)
if(b5>q){a=a4
continue}if(!a5||f.bP(a6,a9)<a8-1e-7){l.j(0,a3,b4)
c.a(a9)
a3=new A.bz(A.ia(a9))
a3.az(a9)
B.a.j(h,a6,a3)
e=b5
a2=!0}a=a4}if(!a2)break}return l},
cb(a,b){return this.bn(a,b,B.j)},
c8(a){var t,s,r,q,p,o,n
if(a.d||a.ax.length!==0)return-1/0
t=this.a7(a)
s=t.a
r=t.b
q=r.W(0,s)
p=q.a
o=q.b
n=Math.abs(p)+Math.abs(o)
if(p===0||o===0)return n
p=a.c
p=A.cT(s,a.a,p,!0).a===0===(A.cT(r,a.b,p,!1).a===0)?2:1
return n+p*this.c},
a7(a){var t,s,r,q,p,o=this,n=a.ax
if(n.length!==0){t=B.a.gD(n)
s=B.a.gP(n)
n=a.c
return new A.Q(o.a7(new A.aj(a.a,A.hj(t,0,0),n,!1,!1,0,a.r,a.w,0,1,a.z,t,B.w,B.p,B.f)).a,o.a7(new A.aj(A.hj(s,0,0),a.b,n,!1,!1,0,0,1,a.x,a.y,s,a.Q,B.w,B.p,B.f)).b)}if(a.d){n=a.z
if(n==null)n=A.ib(a.a,o.z)
r=a.Q
if(r==null){switch(o.z.a){case 1:r=B.A
break
case 3:r=B.R
break
case 0:r=B.S
break
case 2:r=B.t
break
default:r=null}r=A.ib(a.a,r)}return new A.Q(n,r)}q=o.y
if(q==null){n=a.c
q=n===B.c||n===B.e?B.t:B.A}n=o.Q
if(n&&!a.e&&a.z==null&&a.Q==null)return A.kW(a,A.cS(a,a.a,!0,!0),A.cS(a,a.b,!1,!0))
r=a.z
if(r==null){r=a.a
r=a.e?A.ib(r,q):A.cS(a,r,!0,n)}p=a.Q
if(p==null){p=a.b
n=a.e?A.ib(p,q):A.cS(a,p,!1,n)}else n=p
return new A.Q(r,n)},
a5(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null
b0.bB()
t=b2.ax
if(t.length!==0){if(B.a.G(t,new A.h2()))throw A.e(A.z("Invalid waypoints",b1))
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
a0=new A.l(b,a0,b+0,a0+0)
b=a0}a0=a==null
if(a0)a1=l
else{a1=a.a
a2=a.b
a2=new A.l(a1,a2,a1+0,a2+0)
a1=a2}d=d?h:c
a0=a0?g:a
a2=A.f([m,l],k)
B.a.t(a2,j)
a3=b0.a5(new A.aj(b,a1,r,!1,!1,0,q,p,o,n,d,a0,a2,i,B.f))
f=f&&a3.b
d=a3.a
if(!(s.length===0)){b=A.u(d)
a0=new A.a0(d,1,b1,b.i("a0<1>"))
a0.a9(d,1,b1,b.c)
d=a0}B.a.t(s,d)}return new A.a6(A.an(s,u.H),f)}t=b2.f*b0.w
if(b2.d){a4=b0.x+t
a5=b2.a
a6=b0.a7(b2)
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
a7=A.cT(c,a5,q,!0)
a8=A.cT(a,a5,q,!1)
q=new A.h3()
p=!1
if(q.$2(B.a.gD(t).W(0,c),a7))if(q.$2(B.a.gP(t).W(0,a),a8)){t=A.f([a5],u.T)
B.a.t(t,b2.as)
t=A.aA(r,t)}else t=p
else t=p
if(t)return new A.a6(A.an(r,u.H),!0)
t=A.f([a5],u.T)
r=b2.at
r=r instanceof A.aO?r:A.bs(r)
return b0.bv(c,a,a7,a8,a4,t,b2.as,r)}a9=b0.a7(b2)
c=a9.a
a=a9.b
r=b2.a
q=b2.c
a7=A.cT(c,r,q,!0)
p=b2.b
a8=A.cT(a,p,q,!1)
q=A.f([],u.T)
if(!r.gv(0))q.push(r)
if(!p.gv(0))q.push(p)
r=b2.at
r=r instanceof A.aO?r:A.bs(r)
return b0.bv(c,a,a7,a8,b0.a+t,q,b2.as,r)},
bv(b4,b5,b6,b7,b8,b9,c0,c1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=u.q
b3.a(b9)
b3.a(c0)
b3=b2.a
t=A.du(b4,b5).af(b2.gbx()*4+b3*2+2)
s=A.t(b9,u.z)
for(r=c0.length,q=0;q<c0.length;c0.length===r||(0,A.v)(c0),++q){p=c0[q]
if(!p.ap(t))o=!(isFinite(p.a)&&isFinite(p.b)&&isFinite(p.c)&&isFinite(p.d))
else o=!0
if(o)s.push(p)}n=new A.fT(b9,c0)
for(b3=A.aD([b3,b3/2,b3/4,Math.min(2,b3),0],u.V),b3=A.dI(b3,b3.r,b3.$ti.c),r=u.g,o=b2.b,m=b7.a,l=-m,k=b7.b,j=-k,i=A.u(s),h=i.i("l(1)"),i=i.i("O<1,l>"),g=i.i("q.E"),f=b5.a,e=b4.a,d=f-e,c=b5.b,b=b4.b,a=c-b,a=d*d+a*a,d=b6.a,a0=b6.b,a1=b3.$ti.c;b3.k();){a2=b3.d
if(a2==null)a2=a1.a(a2)
a3=Math.min(Math.sqrt(a)/3,Math.min(b8,Math.max(1,a2+1)))
a4=new A.b(e+d*a3,b+a0*a3)
a5=new A.b(f+m*a3,c+k*a3)
if(!A.aA(A.f([b4,a4],r),s)||!A.aA(A.f([a5,b5],r),s))continue
a6=A.t(new A.O(s,h.a(new A.fP(a2)),i),g)
a7=new A.dJ(o)
a8=b2.bw(a4,a5,a6,new A.fQ(n,a2),c1,a7,new A.b(l,j),b6)
if(a8==null)a8=c1.gm(0)===0||!a7.b?null:b2.bw(a4,a5,a6,new A.fR(n,a2),A.bs(B.p),new A.dJ(o),new A.b(l,j),b6)
if(a8==null)continue
a2=A.f([b4],r)
B.a.t(a2,a8)
a2.push(b5)
a9=b2.aE(a2)
b0=B.a.O(a9,new A.fS(t))
if(A.aA(a9,s))a2=b0||A.aA(a9,c0)
else a2=!1
if(a2){b1=A.am(a9,!1,u.H)
b1.$flags=3
return new A.a6(b1,!0)}}return new A.a6(A.an(A.f([b4,b5],r),u.H),!1)},
aE(a){var t,s,r,q,p,o,n,m,l,k
u.i.a(a)
t=A.f([],u.g)
for(s=J.x(a);s.k();){r=s.gl()
if(t.length!==0){q=B.a.gP(t)
q=q.a===r.a&&q.b===r.b}else q=!1
if(q)continue
for(q=r.a,p=r.b;o=t.length,o>1;){n=t[o-2]
m=B.a.gP(t)
o=n.a
l=m.a
if(!(o===l&&l===q)){k=m.b
k=n.b===k&&k===p}else k=!0
if(k){k=m.b
k=(l-o)*(q-l)+(k-n.b)*(p-k)>=0
o=k}else o=!1
if(o){if(0>=t.length)return A.a(t,-1)
t.pop()}else break}B.a.p(t,r)}return t},
gbx(){return Math.max(32,Math.max(this.a*2,this.f*3))},
gbu(){var t=this
return new A.eW(t.f,t.e,t.d,t.r)},
bw(b3,b4,b5,b6,b7,b8,b9,c0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null
u.q.a(b5)
u.cm.a(b6)
for(t=b5.length,s=0;s<b5.length;b5.length===t||(0,A.v)(b5),++s){r=new A.fY(b5[s])
if(r.$1(b3)||r.$1(b4))return b2}t=A.f([],u.t)
r=b3.a
q=b4.a
if(r===q||b3.b===b4.b)t.push(A.f([b3,b4],u.g))
p=b3.b
o=u.g
t.push(A.f([b3,new A.b(q,p),b4],o))
n=b4.b
t.push(A.f([b3,new A.b(r,n),b4],o))
m=b1.gbu()
for(l=t.length,k=b1.c,j=b2,i=1/0,s=0;s<t.length;t.length===l||(0,A.v)(t),++s){h=b1.aE(t[s])
if(h.length<2||!A.aA(h,b5))continue
g=new A.fW()
if(1>=h.length)return A.a(h,1)
f=h[1]
e=h[0]
e=g.$2(new A.b(f.a-e.a,f.b-e.b),c0)
if(typeof e!=="number")return e.av()
if(!(e<0)){f=B.a.gP(h)
e=h.length
d=e-2
if(!(d>=0))return A.a(h,d)
d=h[d]
d=g.$2(new A.b(f.a-d.a,f.b-d.b),b9)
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
if(!(e<d))return A.a(h,e)
e=h[e]
if(!(a<d))return A.a(h,a)
c+=b7.bI(e,h[a],b3,b4,m)}if(c===0)return h
a1=b+c+(f-2)*k
if(a1<i){i=a1
j=h}}a2=r/2+q/2
a3=p/2+n/2
for(t=[A.f([b3,new A.b(r,a3),new A.b(q,a3),b4],o),A.f([b3,new A.b(a2,p),new A.b(a2,n),b4],o)],k=Math.abs(r-q)+Math.abs(p-n)+2*k,a4=i,s=0;s<2;++s){h=b1.aE(t[s])
if(h.length!==4||!A.aA(h,b5))continue
g=new A.fX()
if(1>=h.length)return A.a(h,1)
o=h[1]
o=g.$2(new A.b(o.a-r,o.b-p),c0)
if(typeof o!=="number")return o.av()
if(!(o<0)){if(2>=h.length)return A.a(h,2)
o=h[2]
o=g.$2(new A.b(q-o.a,n-o.b),b9)
if(typeof o!=="number")return o.av()
o=o<0}else o=!0
if(o)continue
for(c=0,a=1;a<h.length;++a)c+=b7.bI(h[a-1],h[a],b3,b4,m)
a1=k+c
if(c===0&&a1<=i)return h
if(a1<a4){a4=a1
j=h}}a5=b1.gbx()
a6=A.du(b3,b4)
for(t=[a6.af(a5),a6.af(a5*4),null],r=b1.b,q=b1.f,p=A.u(b5),o=p.i("p(1)"),p=p.i("F<1>"),n=p.i("i.E"),s=0;s<3;++s){a7=t[s]
if(b8.a<=0){b8.b=!0
return b2}l=a7==null
if(l)a8=b6.$0()
else a8=A.t(new A.F(b5,o.a(a7.gao()),p),n)
a9=b7.bY(a7,q)
b0=b1.cl(b3,b4,a8,a9,b8,b9,j,l?b8.a:Math.max(1,B.b.S(r,4)),a7,c0,a4)
if(b0!=null)return b0}return b2},
cl(d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=this
u.q.a(d6)
u.f_.a(e0)
t=d4.a
s=d5.a
r=d3.bf(t,s,d6,d7,e2,!0)
q=d4.b
p=d5.b
o=d3.bf(q,p,d6,d7,e2,!1)
n=r.length
m=o.length
l=A.fO(o,q)*n+A.fO(r,t)
k=A.fO(o,p)*n+A.fO(r,s)
j=new A.fV(d3,s,p)
i=A.l8(d7,d3.gbu())
p=u.gs
h=A.al(n,null,!1,p)
g=new A.fU(n,o,r,A.al(m,null,!1,p),d6,h,i,d4,d5)
p=B.b.S(n*m,64)+1
s=A.al(p,null,!1,u.ca)
f=new A.i3(s)
e=l*3
d=j.$3(t,q,0)
t=new Float64Array(128)
q=new Float64Array(128)
c=new A.i1(t,q,new Float64Array(128))
c.bC(0,d,d,e)
f.bb(e,0,e)
t=d3.c
b=0
for(;;){q=c.d>0
if(q){a=b+1
a0=b<e1&&d8.a>0
b=a}else a0=!1
if(!a0)break
A:{--d8.a
a1=c.cV(0)
if(!f.cA(a1))break A
a2=B.b.S(a1,3)
a3=B.b.R(a1,3)
if(a2===k){a4=A.f([d5],u.g)
for(a5=a1;a5!==e;){t=B.b.S(a5,192)
if(!(t>=0&&t<p))return A.a(s,t)
a5=B.d.bS(s[t].b[B.b.R(a5,192)])
a6=B.b.S(a5,3)
t=r[B.b.R(a6,n)]
q=B.b.ai(a6,n)
if(!(q>=0&&q<m))return A.a(o,q)
B.a.p(a4,new A.b(t,o[q]))}t=u.gx
t=A.t(new A.U(a4,t),t.i("q.E"))
return t}a7=B.b.ai(a2,n)
a8=B.b.R(a2,n)
a9=f.bH(a1)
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
if(b9){if(!(a7>=0&&a7<m))return A.a(o,a7)
c3=o[a7]}else{c4=B.b.ai(c1,n)
if(!(c4>=0&&c4<m))return A.a(o,c4)
c3=o[c4]}c4=!1
if(a0)if(e3!=null){c4=r[a8]
c5=e3.a
if(!(a7>=0&&a7<m))return A.a(o,a7)
c5=(c2-c4)*c5+(c3-o[a7])*e3.b<0
c4=c5}if(c4)continue B
c4=!1
if(c1===k)if(d9!=null){c4=r[a8]
c5=d9.a
if(!(a7>=0&&a7<m))return A.a(o,a7)
c5=(c2-c4)*c5+(c3-o[a7])*d9.b<0
c4=c5}if(c4)continue B
c6=b9?1:2
c7=c1*3+c6
c4=B.b.S(c7,192)
if(!(c4>=0&&c4<p))return A.a(s,c4)
c8=s[c4]
if(c8!=null&&c8.c[B.b.R(c7,192)]!==0)continue B
c9=f.cR(c0,b9)
if(isNaN(c9)){c9=g.$2(c0,b9)
c4=B.b.S(c0,64)
if(!(c4>=0&&c4<p))return A.a(s,c4)
c8=s[c4]
if(c8==null){c8=A.jH()
B.a.j(s,c4,c8)}c4=c8.d
c5=B.b.R(c0,64)
d0=b9?0:1
d0=c5*2+d0
c4.$flags&2&&A.G(c4)
if(!(d0>=0&&d0<128))return A.a(c4,d0)
c4[d0]=c9}if(c9===1/0)continue B
c4=q&&a3!==c6?t:0
d1=a9+c9+c4
if(d1<f.bH(c7)){d2=j.$3(c2,c3,c6)
c4=d1+d2
if(c4>=e4)continue B
f.bb(c7,d1,a1)
c.bC(0,c4,d2,c7)}}}}if(q)d8.b=!0
return e0},
bf(a,b,c,d,e,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f={}
u.q.a(c)
t=e==null
if(t)s=-1/0
else s=a0?e.a:e.b
if(t)r=1/0
else r=a0?e.c:e.d
q=J.M(c)
p=q.gm(c)
o=d.length
n=new Float64Array(4+p*2+(o/2|0)*3)
f.a=0
m=new A.fL(f,s,r,n)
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
m.$1(k+t)}j=A.iF(n,0,f.a)
B.h.Z(j)
for(t=f.a,q=j.length,p=j.$flags|0,i=0,l=0;l<t;++l){if(i!==0){if(!(l<q))return A.a(j,l)
o=j[l]
h=i-1
if(!(h>=0&&h<q))return A.a(j,h)
h=o!==j[h]
o=h}else o=!0
if(o){g=i+1
if(!(l<q))return A.a(j,l)
o=j[l]
p&2&&A.G(j)
if(!(i<q))return A.a(j,i)
j[i]=o
i=g}}return A.iF(n,0,i)}}
A.fZ.prototype={
$0(){return A.j(u.N,u.k)},
$S:54}
A.h0.prototype={
$1(a){u.H.a(a)
return this.a?new A.b(a.b,a.a):a},
$S:35}
A.h1.prototype={
$1(a){u.z.a(a)
return this.a?new A.l(a.b,a.a,a.d,a.c):a},
$S:3}
A.h_.prototype={
$1(a){return u.M.a(a).a},
$S:55}
A.fM.prototype={
$1(a){return u.cS.a(a).T(0,0,new A.fN(),u.S)},
$S:56}
A.fN.prototype={
$2(a,b){return A.A(a)+Math.max(0,u.M.a(b).a.length-1)},
$S:57}
A.fJ.prototype={
$1(a){return(this.a?a.c-a.a:a.d-a.b)/4},
$S:11}
A.fK.prototype={
$2(a,b){return this.a?new A.b(b.a,a.b):new A.b(a.a,b.b)},
$S:58}
A.h2.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.h3.prototype={
$2(a,b){var t=a.a,s=b.b,r=a.b,q=b.a
return t*s===r*q&&t*q+r*s>0},
$S:59}
A.fT.prototype={
$1(a){var t,s,r,q,p=A.f([],u.T)
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.v)(t),++r){q=t[r]
p.push(new A.l(q.a-a,q.b-a,q.c+a,q.d+a))}for(t=this.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.v)(t),++r){q=t[r]
p.push(new A.l(q.a-a,q.b-a,q.c+a,q.d+a))}return p},
$S:60}
A.fP.prototype={
$1(a){return u.z.a(a).af(this.a)},
$S:3}
A.fQ.prototype={
$0(){return this.a.$1(this.b)},
$S:30}
A.fR.prototype={
$0(){return this.a.$1(this.b)},
$S:30}
A.fS.prototype={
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
A.fY.prototype={
$1(a){var t=a.a,s=this.a,r=!1
if(t>s.a)if(t<s.c){t=a.b
t=t>s.b&&t<s.d}else t=r
else t=r
return t},
$S:1}
A.fW.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:29}
A.fX.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:29}
A.fV.prototype={
$3(a,b,c){var t=Math.abs(a-this.b),s=Math.abs(b-this.c),r=t>0,q=!0
if(!(r&&s>0))if(!(r&&c===2)){r=s>0&&c===1
q=r}r=q?this.a.c:0
return t+s+r},
$S:63}
A.fU.prototype={
$2(a,b){var t,s,r,q,p,o,n=this,m=n.a,l=B.b.R(a,m),k=B.b.ai(a,m)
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
if(r==null){r=A.ju(n.e,t,!0)
B.a.j(m,k,r)
p=r}else p=r}else{m=n.f
if(!(l<m.length))return A.a(m,l)
r=m[l]
if(r==null){r=A.ju(n.e,t,!1)
B.a.j(m,l,r)
p=r}else p=r}for(m=p.length,o=0;o<m;o+=2){if(q>p[o]){r=o+1
if(!(r<m))return A.a(p,r)
r=s<p[r]}else r=!1
if(r)return 1/0}return q-s+n.r.cC(b,s,q,t,n.w,n.x)},
$S:64}
A.fL.prototype={
$1(a){var t,s,r=this
if(a>=r.b&&a<=r.c){t=r.d
s=r.a.a++
t.$flags&2&&A.G(t)
if(!(s<t.length))return A.a(t,s)
t[s]=a}},
$S:28}
A.i3.prototype={
bH(a){var t,s=this.a,r=B.b.S(a,192)
if(!(r>=0&&r<s.length))return A.a(s,r)
t=s[r]
if(t==null)return 1/0
return t.a[B.b.R(a,192)]},
cA(a){var t,s=this.a,r=B.b.S(a,192)
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
r.toString
t=B.b.R(a,192)
s=r.c
if(s[t]!==0)return!1
s.$flags&2&&A.G(s)
s[t]=1
return!0},
bb(a,b,c){var t,s,r=this.a,q=B.b.S(a,192)
if(!(q>=0&&q<r.length))return A.a(r,q)
t=r[q]
if(t==null){t=A.jH()
B.a.j(r,q,t)}s=B.b.R(a,192)
r=t.a
r.$flags&2&&A.G(r)
r[s]=b
r=t.b
r.$flags&2&&A.G(r)
r[s]=c},
cR(a,b){var t,s,r=this.a,q=B.b.S(a,64)
if(!(q>=0&&q<r.length))return A.a(r,q)
t=r[q]
if(t==null)return 0/0
r=t.d
q=B.b.R(a,64)
s=b?0:1
s=q*2+s
if(!(s>=0&&s<128))return A.a(r,s)
return r[s]}}
A.dK.prototype={}
A.i1.prototype={
bC(a,b,c,d){var t,s,r,q=this,p=q.d,o=q.a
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
for(;s>0;s=r){r=B.b.aZ(s-1,1)
if(!q.aV(b,c,d,r))break
q.bp(r,s)}p=q.a
p.$flags&2&&A.G(p)
if(!(s>=0&&s<p.length))return A.a(p,s)
p[s]=b
p=q.b
p.$flags&2&&A.G(p)
if(!(s<p.length))return A.a(p,s)
p[s]=c
p=q.c
p.$flags&2&&A.G(p)
if(!(s<p.length))return A.a(p,s)
p[s]=d},
aV(a,b,c,d){var t,s,r=this.a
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
bp(a,b){var t,s=this.a,r=s.length
if(!(a<r))return A.a(s,a)
t=s[a]
s.$flags&2&&A.G(s)
if(!(b>=0&&b<r))return A.a(s,b)
s[b]=t
t=this.b
s=t.length
if(!(a<s))return A.a(t,a)
r=t[a]
t.$flags&2&&A.G(t)
if(!(b<s))return A.a(t,b)
t[b]=r
r=this.c
t=r.length
if(!(a<t))return A.a(r,a)
s=r[a]
r.$flags&2&&A.G(r)
if(!(b<t))return A.a(r,b)
r[b]=s},
cV(a){var t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=j.length
if(0>=i)return A.a(j,0)
t=B.d.bS(j[0])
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
r=k.aV(j,i,r[l],m)
j=r}else j=!1
if(j)m=l
if(k.aV(q,p,o,m))break
k.bp(m,n)}j=k.a
j.$flags&2&&A.G(j)
if(!(n>=0&&n<j.length))return A.a(j,n)
j[n]=q
j=k.b
j.$flags&2&&A.G(j)
if(!(n<j.length))return A.a(j,n)
j[n]=p
j=k.c
j.$flags&2&&A.G(j)
if(!(n<j.length))return A.a(j,n)
j[n]=o
return t}}
A.dJ.prototype={}
A.hS.prototype={
c2(a,b){var t,s,r,q=this,p=u.Z,o=A.f([],p),n=A.f([],p),m=A.f([],p)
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
else B.a.p(m,t)}}p=new A.hU(a)
s=u.gN
r=s.a(p.$2(o,1))
q.b!==$&&A.j8()
q.b=r
r=s.a(p.$2(n,0))
q.c!==$&&A.j8()
q.c=r
p=s.a(p.$2(m,-1))
q.d!==$&&A.j8()
q.d=p},
cC(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k=this,j=new A.hT(k,a,b,c,d,e,f)
if(a){t=k.b
t===$&&A.dO()
s=t}else{t=k.c
t===$&&A.dO()
s=t}r=a?1:0
t=k.a.a
q=d+t
p=A.jC(s,r,d-t)
t=s.length
o=0
for(;;){if(p<t){n=p+r
if(!(n<t))return A.a(s,n)
n=s[n]<=q}else n=!1
if(!n)break
n=j.$2(s,p)
if(typeof n!=="number")return A.bm(n)
o+=n
p+=4}if(a){t=k.c
t===$&&A.dO()
m=t}else{t=k.b
t===$&&A.dO()
m=t}l=a?0:1
p=A.jC(m,l,b)
t=m.length
for(;;){if(p<t){n=p+l
if(!(n<t))return A.a(m,n)
n=m[n]<c}else n=!1
if(!n)break
n=j.$2(m,p)
if(typeof n!=="number")return A.bm(n)
o+=n
p+=4}p=0
for(;;){t=k.d
t===$&&A.dO()
if(!(p<t.length))break
t=j.$2(t,p)
if(typeof t!=="number")return A.bm(t)
o+=t
p+=4}return o}}
A.hU.prototype={
$2(a,b){var t,s,r,q
u.L.a(a)
if(b>=0)B.a.N(a,new A.hV(this.a,b))
t=a.length
s=new Float64Array(t*4)
for(t=this.a,r=0;r<a.length;++r){q=r*4
B.h.a1(s,q,q+4,t,a[r])}return s},
$S:66}
A.hV.prototype={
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
p=B.d.H(r,t[s])
return p===0?a-b:p},
$S:32}
A.hT.prototype={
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
return p.a.a.ba(p.b,p.c,p.d,p.e,t,s,r,a[q],p.f,p.r)},
$S:67}
A.iq.prototype={
$1(a){return u.E.a(a).a.a},
$S:25}
A.ir.prototype={
$1(a){return u.E.a(a).b.a},
$S:25}
A.is.prototype={
$1(a){A.Y(a)
return a>=this.a&&a<=this.b},
$S:15}
A.it.prototype={
$2(a,b){var t,s
A.Y(a)
A.Y(b)
t=this.a
s=B.d.H(Math.abs(a-t),Math.abs(b-t))
return s===0?B.d.H(a,b):s},
$S:8}
A.iu.prototype={
$1(a){return A.aA(u.i.a(a),this.a)},
$S:31}
A.d5.prototype={}
A.eB.prototype={
cU(a1,a2,a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
u.a1.a(a3)
u.fv.a(a1)
t=a0.a
s=!0
if(isFinite(t))if(!(t<=0)){s=a0.b
s=!isFinite(s)||s<=0||!isFinite(a2)||a2<0}if(s)throw A.e(A.z("Invalid group boundary routing settings",null))
s=u.N
r=A.j(s,u.R)
for(q=a3.length,p=0;p<q;++p){o=a3[p]
r.j(0,o.a,o)}n=new A.eC(a3,r)
m=n.$1(a4)
l=n.$1(a6)
k=A.j(s,u.i)
j=new A.eE(a1,k)
s=u.g
r=A.f([],s)
for(i=m.length,h=J.a8(l),p=0;p<m.length;m.length===i||(0,A.v)(m),++p){g=m[p]
if(!h.A(l,g))r.push(j.$2(g,a7))}s=A.f([],s)
for(i=A.u(l).i("U<1>"),h=new A.U(l,i),h=new A.K(h,h.gm(0),i.i("K<q.E>")),f=J.a8(m),i=i.i("q.E");h.k();){e=h.d
if(e==null)e=i.a(e)
if(!f.A(m,e))s.push(j.$2(e,a5))}d=A.f([],u.T)
c=Math.max(a0.b/2,a2+t+1)
for(p=0;p<q;++p){b=a3[p]
a=a1.h(0,b.a)
if(a==null||a.c-a.a<=0||a.d-a.b<=0)continue
t=new A.eF(a0,k,b,c,d)
i=a.b
h=a.a
f=a.c
t.$4(!0,i,h,f)
e=a.d
t.$4(!0,e,h,f)
t.$4(!1,h,i,e)
t.$4(!1,f,i,e)}return new A.d5(r,s,d)}}
A.eC.prototype={
$1(a){var t,s,r=this.a,q=A.u(r),p=q.i("F<1>"),o=A.t(new A.F(r,q.i("p(1)").a(new A.eD(a)),p),p.i("i.E"))
if(o.length>1)throw A.e(A.z("Node belongs to multiple direct containers",null))
t=A.f([],u.s)
r=A.jn(o,u.R)
s=r==null?null:r.a
for(r=this.b;s!=null;){if(B.a.A(t,s)||!r.B(s))throw A.e(A.z("Invalid group hierarchy",null))
B.a.p(t,s)
s=r.h(0,s).c}return t},
$S:104}
A.eD.prototype={
$1(a){return u.R.a(a).e.a.A(0,this.a)},
$S:4}
A.eE.prototype={
$2(a,b){var t,s,r,q,p,o=this.a.h(0,a)
if(o==null||o.gv(0))throw A.e(A.z("Missing container bounds for "+a,null))
t=b.W(0,o.gU())
s=Math.max(Math.abs(t.a)/((o.c-o.a)/2),Math.abs(t.b)/((o.d-o.b)/2))
r=s===0?o.gbE():o.gU().a8(0,t.b8(0,s))
q=this.b
p=q.h(0,a)
if(p==null){p=A.f([],u.g)
q.j(0,a,p)
q=p}else q=p
B.a.p(q,r)
return r},
$S:70}
A.eF.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m=this,l={},k=A.f([],u.fD),j=m.b.h(0,m.c.a)
if(j==null)j=B.f
t=j.length
s=m.d
r=0
for(;r<j.length;j.length===t||(0,A.v)(j),++r){q=j[r]
if(Math.abs((a?q.b:q.a)-b)<0.000001){p=a?q.a:q.b
B.a.p(k,new A.Q(Math.max(c,p-s),Math.min(d,p+s)))}}B.a.N(k,new A.eH())
l.a=c
o=new A.eG(l,m.a,m.e,a,b)
for(j=k.length,r=0;r<k.length;k.length===j||(0,A.v)(k),++r){n=k[r]
o.$1(n.a)
l.a=Math.max(l.a,n.b)}o.$1(d)},
$S:71}
A.eH.prototype={
$2(a,b){var t=u.a6
return B.d.H(t.a(a).a,t.a(b).a)},
$S:72}
A.eG.prototype={
$1(a){var t,s,r=this,q=r.a.a
if(a<=q)return
t=r.e
s=r.b.a
if(r.d){s/=2
s=new A.l(q,t-s,a,t+s)
q=s}else{s/=2
s=new A.l(t-s,q,t+s,a)
q=s}B.a.p(r.c,q)},
$S:28}
A.aO.prototype={
gm(a){return this.b+this.e.length},
sm(a,b){A.aX(A.ay("Lanes are append-only"))},
h(a,b){var t,s
A.A(b)
t=this.b
if(b<t)t=this.a.h(0,b)
else{s=this.e
t=b-t
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]}return t},
j(a,b,c){u.i.a(c)
return A.aX(A.ay("Lanes are append-only"))},
p(a,b){var t,s,r,q,p,o,n,m,l=this
u.i.a(b)
B.a.p(l.e,b)
t=J.M(b)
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
p.$flags&2&&A.G(p)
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
b9(a){var t,s,r,q,p=this,o=p.b
if(a<o)return p.a.b9(a)
t=a-o
for(o=p.f,s=p.e;r=o.length,r<=t;){if(!(r<s.length))return A.a(s,r)
r=s[r]
q=new A.bz(A.ia(r))
q.az(r)
B.a.p(o,q)}if(!(t>=0))return A.a(o,t)
return o[t]},
gaU(){return new A.aW(this.ce(),u.d9)},
ce(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m
return function $async$gaU(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:m=t.c+t.w
p=t
case 2:if(!(p!=null)){s=4
break}o=p.r
n=p.c
s=5
return a.b=new A.Q(o,m-n),1
case 5:p=p.a
case 3:m=n
s=2
break
case 4:return 0
case 1:return a.c=q.at(-1),3}}}},
bY(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=new Float64Array(64),f=a==null,e=f?-1/0:a.a-a0,d=f?-1/0:a.b-a0,c=f?1/0:a.c+a0,b=f?1/0:a.d+a0
for(f=this.gaU(),t=f.$ti,f=new A.aF(f.a(),t.i("aF<1>")),t=t.c,s=0;f.k();){r=f.b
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
B.h.ah(i,0,g)
g=i}g.$flags&2&&A.G(g)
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
s+=4}}return A.iF(g,0,s)},
bI(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j=a.b,i=b.b,h=j===i,g=h?Math.min(a.a,b.a):Math.min(j,i),f=h?Math.max(a.a,b.a):Math.max(j,i)
j=h?j:a.a
for(i=this.gaU(),t=i.$ti,i=new A.aF(i.a(),t.i("aF<1>")),t=t.c,s=0;i.k();){r=i.b
if(r==null)r=t.a(r)
q=r.a
for(p=r.b*4,r=q.length,o=0;o<p;o+=4){if(!(o<r))return A.a(q,o)
n=q[o]
m=o+1
if(!(m<r))return A.a(q,m)
m=q[m]
l=o+2
if(!(l<r))return A.a(q,l)
l=q[l]
k=o+3
if(!(k<r))return A.a(q,k)
s+=e.ba(h,g,f,j,n,m,l,q[k],c,d)}}return s}}
A.eW.prototype={
ba(a,b,c,d,a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a?a0:a1,g=a?a1:a0,f=a?a2:a3,e=a?a3:a2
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
k=l.a8(0,new A.b(a2,a3).W(0,l).bX(0,m))
j=a?k.a:k.b
if(j<b||j>=c)return 0
if(m>0&&m<1)return i.c
return k.M(0,a4)||k.M(0,a5)?0:i.d}}
A.dq.prototype={
gaH(){return this.a},
a5(c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=this,c8=c7.a
if(!isFinite(c8)||c8<0||c7.b<2||c7.c<1)throw A.e(A.z("Invalid visibility routing limits",null))
t=c7.d.a5(c9)
if(c9.d||c9.e||t.a.length<2)return t
s=t.a
r=u.g
q=A.f([B.a.gD(s)],r)
B.a.t(q,c9.ax)
q.push(B.a.gP(s))
s=c9.a
p=c9.b
o=A.aD([s,p],u.z)
n=c9.as
o.t(0,n)
m=A.t(o,o.$ti.c)
l=c7.c
for(o=u.V,c8=A.aD([c8,c8/2,0],o),c8=A.dI(c8,c8.r,c8.$ti.c),k=u.gx,j=u.S,i=u.y,h=c7.b,g=u.H,f=u.T,e=A.u(n),d=e.i("p(1)"),c=e.i("F<1>"),b=e.i("l(1)"),e=e.i("ao<1,l>"),a=c8.$ti.c;c8.k();){a0=c8.d
if(a0==null)a0=a.a(a0)
a1=A.f([s,p],f)
B.a.t(a1,new A.ao(new A.F(n,d.a(new A.h6(c9)),c),b.a(new A.h7(a0)),e))
a2=A.f([],r)
a4=1
for(;;){a3=!1
if(!(a4<q.length)){a3=!0
break}a5=q[a4-1]
a6=q[a4]
a0=A.aD([a5,a6],g)
for(a7=a1.length,a8=0;a8<a1.length;a1.length===a7||(0,A.v)(a1),++a8){a9=a1[a8]
b0=a9.a
b1=a9.b
b2=a9.c
b3=a9.d
a0.t(0,A.f([new A.b(b0,b1),new A.b(b2,b1),new A.b(b0,b3),new A.b(b2,b3)],r))}b4=A.t(a0,a0.$ti.c)
a0=b4.length
if(a0>h||l<=0)break
b5=A.al(a0,1/0,!1,o)
a7=b4.length
b6=A.al(a7,-1,!1,j)
b0=b4.length
b7=A.al(b0,!1,!1,i)
B.a.j(b5,0,0)
b8=B.a.cL(b4,a6)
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
if(A.aA(A.f([b2,b4[c2]],r),a1)){B.a.j(b5,c2,c4)
B.a.j(b6,c2,c0)}}if(l<0)break}if(!(b8>=0&&b8<a0))return A.a(b5,b8)
if(!isFinite(b5[b8])||l<0)break
c5=A.f([],r)
c1=b8
while(c1>=0){if(!(c1<b4.length))return A.a(b4,c1)
B.a.p(c5,b4[c1])
if(!(c1<a7))return A.a(b6,c1)
c1=b6[c1]}a0=new A.U(c5,k)
a7=a2.length===0?0:1
b0=new A.a0(a0,a7,null,k.i("a0<q.E>"))
b0.a9(a0,a7,null,k.i("q.E"))
B.a.t(a2,b0);++a4}if(a3&&A.aA(a2,m)){c6=A.am(a2,!1,g)
c6.$flags=3
return new A.a6(c6,!0)}if(l<=0)break}return t}}
A.h6.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return!a.M(0,t.a)&&!a.M(0,t.b)},
$S:9}
A.h7.prototype={
$1(a){return u.z.a(a).af(this.a)},
$S:3}
A.io.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.ip.prototype={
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
A.hy.prototype={
bP(a,b){var t,s,r=this,q=A.l1(u.i.a(b)),p=q.f,o=p+q.r*r.b,n=r.a*2+p*2e-7,m=q.b-n,l=q.d+n,k=q.c-n,j=q.e+n
for(p=r.f,t=0;t<p.length;++t){if(t===a)continue
s=p[t]
if(s.b>l||s.d<m||s.c>j||s.e<k)continue
o+=t<a?r.bs(s,q):r.bs(q,s)}return o},
bs(b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this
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
if(!(a===a2.a&&a0===a2.b)){a2=B.a.gP(t)
b0=a===a2.a&&a0===a2.b}else b0=!0
a2=B.a.gD(s)
if(!(a===a2.a&&a0===a2.b)){a2=B.a.gP(s)
b1=a===a2.a&&a0===a2.b}else b1=!0
if(!(b0&&b1)){if(m==null){m=A.bg(q)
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
A.bz.prototype={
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
A.iz.prototype={
$1(a){var t,s,r
A.dM(a)
try{A.dM(v.G.self).postMessage(B.u.bK(A.m9(u.f.a(B.u.cE(A.r(a.data),null))),null))}catch(s){t=A.j9(s)
r=u.N
A.dM(v.G.self).postMessage(B.u.bK(A.ar(["error",J.bd(t)],r,r),null))}},
$S:75}
A.P.prototype={}
A.fc.prototype={
a_(a,b){var t
A.j2(b,u.bj,"T","register")
b.i("P<0>").a(a)
t=a.a
if(t.length===0||this.a.B(t))throw A.e(A.z("Duplicate or empty layout codec ID: "+t,null))
this.a.j(0,t,a)},
ae(a){var t,s=this.a,r=A.n(s).i("C<2>"),q=r.i("F<i.E>"),p=A.t(new A.F(new A.C(s,r),r.i("p(i.E)").a(new A.fB(a)),q),q.i("i.E"))
if(p.length!==1)throw A.e(A.ay("Expected exactly one layout codec for "+A.H(a.gK(a))+"; found "+p.length))
t=B.a.gbZ(p)
s=t.b.$1(t.$ti.c.a(a))
if(s.B("type"))throw A.e(A.z("Layout configuration reserves type",null))
r=A.j(u.N,u.X)
r.j(0,"type",t.a)
r.t(0,s)
return r},
aa(a){var t,s=this.a.h(0,a.h(0,"type"))
if(s==null)throw A.e(A.d4("Unknown layout algorithm: "+A.H(a.h(0,"type"))))
t=A.iK(a,u.N,u.X)
return s.c.$1(t)}}
A.fB.prototype={
$1(a){u.h1.a(a)
return!1},
$S:76}
A.fe.prototype={
$1(a){return A.ar(["base",this.a.ae(a.gb0()),"main",a.gdu(),"cross",a.gdh()],u.N,u.X)},
$S:77}
A.ff.prototype={
$1(a){u.G.a(a)
return new A.aQ(this.a.aa(u.f.a(a.h(0,"base")).a6(0,u.N,u.X)),A.bG(a.h(0,"main")),A.bG(a.h(0,"cross")))},
$S:78}
A.fg.prototype={
$1(a){return A.ar(["columns",a.gdt()],u.N,u.X)},
$S:79}
A.fr.prototype={
$1(a){return new A.aT(A.A(u.G.a(a).h(0,"columns")))},
$S:80}
A.ft.prototype={
$1(a){return A.ar(["sweeps",a.gdj(),"refinementBudget",a.gdi(),"dummies",a.gdv(),"ranking",a.gdF().gbM(),"fixedRanks",a.gdl()],u.N,u.X)},
$S:81}
A.fu.prototype={
$1(a){var t,s,r,q,p
u.G.a(a)
t=A.A(a.h(0,"sweeps"))
s=A.iW(a.h(0,"refinementBudget"))
if(s==null)s=2e4
r=A.A(a.h(0,"dummies"))
q=A.iW(a.h(0,"ranking"))
if(q==null)q=0
if(!(q>=0&&q<3))return A.a(B.M,q)
q=B.M[q]
p=u.fF.a(a.h(0,"fixedRanks"))
p=p==null?null:p.a6(0,u.N,u.S)
return new A.aB(t,r,s,q,p==null?B.O:p)},
$S:82}
A.fv.prototype={
$1(a){return A.j(u.N,u.X)},
$S:83}
A.fw.prototype={
$1(a){u.G.a(a)
return B.V},
$S:84}
A.fx.prototype={
$1(a){return A.ar(["angle",a.gd9()],u.N,u.X)},
$S:85}
A.fy.prototype={
$1(a){return new A.aP(A.D(u.G.a(a).h(0,"angle")))},
$S:86}
A.fz.prototype={
$1(a){return A.ar(["iterations",a.gdr(),"length",a.gdn(),"theta",a.gdI()],u.N,u.X)},
$S:87}
A.fh.prototype={
$1(a){var t,s,r
u.G.a(a)
t=A.A(a.h(0,"iterations"))
s=A.D(a.h(0,"length"))
r=A.i8(a.h(0,"theta"))
if(r==null)r=null
return new A.aJ(t,s,r==null?0.7:r)},
$S:88}
A.fi.prototype={
$1(a){var t,s,r,q,p,o=A.f([],u.gE)
for(t=a.gdK(),s=t.length,r=u.s,q=0;q<s;++q){p=t[q]
o.push(A.f([p.a,p.b],r))}return A.ar(["unions",o,"spacing",a.gd8()],u.N,u.X)},
$S:89}
A.fj.prototype={
$1(a){var t,s,r,q
u.G.a(a)
t=A.f([],u.eZ)
for(s=J.x(u._.a(a.h(0,"unions")));s.k();){r=s.gl()
q=J.M(r)
t.push(new A.Q(A.r(q.h(r,0)),A.r(q.h(r,1))))}return new A.aK(t,A.D(a.h(0,"spacing")))},
$S:90}
A.fk.prototype={
$1(a){var t=this.a
return A.ar(["inner",t.ae(a.gdq()),"outer",t.ae(a.gdA()),"padding",a.gdB()],u.N,u.X)},
$S:91}
A.fl.prototype={
$1(a){var t,s
u.G.a(a)
t=this.a
s=u.f
return new A.aM(t.aa(s.a(a.h(0,"inner"))),t.aa(s.a(a.h(0,"outer"))),A.D(a.h(0,"padding")))},
$S:92}
A.fd.prototype={
$1(a){var t,s,r,q,p
u.et.a(a)
t=u.e3
s=A.f([],t)
for(r=a.length,q=0;q<r;++q){p=a[q]
s.push(A.f([p.gde().gbM(),p.gdw()],t))}return s},
$S:93}
A.fA.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.f([],u.fW)
for(t=J.x(u._.a(a)),s=u.U,r=u.N;t.k();){q=t.gl()
p=J.M(q)
o=A.A(p.h(q,0))
if(!(o>=0&&o<2))return A.a(B.v,o)
o=B.v[o]
n=A.am(A.am(s.a(p.h(q,1)),!0,r),!1,r)
n.$flags=3
m.push(new A.aw(o,n))}return m},
$S:94}
A.fm.prototype={
$1(a){var t,s,r,q,p,o=this.a.ae(a.gb0()),n=u.N,m=A.j(n,u.r)
for(t=a.gb1().gdC().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
m.j(0,p.gaG(),A.f([p.gY().gcG(),p.gY().gcH()],r))}t=this.b
return A.ar(["base",o,"pins",m,"align",t.$1(a.gb1().gdc()),"order",t.$1(a.gb1().gdz()),"gap",a.gb1().gd6()],n,u.X)},
$S:95}
A.fn.prototype={
$1(a){var t,s,r,q,p,o,n,m
u.G.a(a)
t=u.f
s=this.a.aa(t.a(a.h(0,"base")))
r=u.N
q=u.H
p=A.j(r,q)
for(t=t.a(a.h(0,"pins")).gu(),t=t.gn(t);t.k();){o=t.gl()
n=A.r(o.a)
o=o.b
m=J.M(o)
p.j(0,n,new A.b(A.D(m.h(o,0)),A.D(m.h(o,1))))}t=this.b
o=t.$1(a.h(0,"align"))
t=t.$1(a.h(0,"order"))
n=A.D(a.h(0,"gap"))
m=u.v
return new A.aI(s,new A.fb(A.ad(p,r,q),A.an(o,m),A.an(t,m),n))},
$S:96}
A.fo.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.a.ae(a.gb0()),f=a.gdf(),e=a.gdD(),d=a.gdg().gbM(),c=u.N,b=A.j(c,u.r)
for(t=a.gdH().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
b.j(0,p.gaG(),A.f([p.gY().gcQ(),p.gY().gcZ(),p.gY().gcX(),p.gY().gcs()],r))}t=A.j(c,u.I)
for(s=a.gds().gu(),o=s.length,n=u.gy,q=0;q<o;++q){p=s[q]
m=p.gaG()
l=A.f([],n)
for(k=p.gY(),j=k.length,i=0;i<j;++i){h=k[i]
l.push(A.f([h.gdL(),h.gdm()],r))}t.j(0,m,l)}return A.ar(["base",g,"clearance",f,"ports",e,"conflict",d,"reservations",b,"labels",t],c,u.X)},
$S:97}
A.fp.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g
u.G.a(a)
t=u.f
s=this.a.aa(t.a(a.h(0,"base")))
r=A.D(a.h(0,"clearance"))
q=A.D(a.h(0,"ports"))
p=A.A(a.h(0,"conflict"))
if(!(p>=0&&p<2))return A.a(B.N,p)
p=B.N[p]
o=u.N
n=A.j(o,u.W)
for(m=t.a(a.h(0,"reservations")).gu(),m=m.gn(m);m.k();){l=m.gl()
k=A.r(l.a)
l=l.b
j=J.M(l)
n.j(0,k,new A.by(A.D(j.h(l,0)),A.D(j.h(l,1)),A.D(j.h(l,2)),A.D(j.h(l,3))))}o=A.j(o,u.dx)
for(t=t.a(a.h(0,"labels")).gu(),t=t.gn(t),m=u.U,l=u.dN;t.k();){k=t.gl()
j=A.r(k.a)
i=A.f([],l)
for(k=J.x(m.a(k.b));k.k();){h=k.gl()
g=J.M(h)
i.push(new A.af(A.D(g.h(h,0)),A.D(g.h(h,1))))}o.j(0,j,i)}return A.kY(s,r,p,o,q,n)},
$S:98}
A.fq.prototype={
$1(a){var t,s,r,q,p,o=this.a.ae(a.gb0()),n=a.gdG().ag(0),m=a.gdd(),l=u.N,k=u.r,j=A.j(l,k)
for(t=a.gdE().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
j.j(0,p.gaG(),A.f([p.gY().gcG(),p.gY().gcH()],r))}k=A.j(l,k)
for(t=a.gd7().gu(),s=t.length,q=0;q<s;++q){p=t[q]
k.j(0,p.gaG(),A.f([p.gY().gcQ(),p.gY().gcZ(),p.gY().gcX(),p.gY().gcs()],r))}return A.ar(["base",o,"region",n,"anchor",m,"positions",j,"bounds",k,"feedback",a.gdk().ag(0)],l,u.X)},
$S:99}
A.fs.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.G.a(a)
t=u.f
s=this.a.aa(t.a(a.h(0,"base")))
r=u._
q=u.N
p=A.am(r.a(a.h(0,"region")),!0,q)
o=A.cQ(a.h(0,"anchor"))
n=u.H
m=A.j(q,n)
for(l=t.a(a.h(0,"positions")).gu(),l=l.gn(l);l.k();){k=l.gl()
j=A.r(k.a)
k=k.b
i=J.M(k)
m.j(0,j,new A.b(A.D(i.h(k,0)),A.D(i.h(k,1))))}l=u.z
k=A.j(q,l)
for(t=t.a(a.h(0,"bounds")).gu(),t=t.gn(t);t.k();){j=t.gl()
i=A.r(j.a)
j=j.b
h=J.M(j)
k.j(0,i,new A.l(A.D(h.h(j,0)),A.D(h.h(j,1)),A.D(h.h(j,2)),A.D(h.h(j,3))))}t=A.iL(r.a(a.h(0,"feedback")),q)
l=A.ad(k,q,l)
t=A.hK(t,q)
return new A.aR(s,A.hK(p,q),A.ad(m,q,n),o,l,t)},
$S:100}
A.hH.prototype={
$1(a){return A.D(this.a.h(0,a))},
$S:14};(function aliases(){var t=J.be.prototype
t.c_=t.q
t=A.B.prototype
t.bd=t.a1
t=A.bq.prototype
t.bc=t.aq})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1,p=hunkHelpers.installStaticTearOff
t(J,"lJ","kM",21)
s(J.y.prototype,"ga2","A",7)
r(A.ae.prototype,"gbG","B",7)
t(A,"m3","kT",21)
s(A.aV.prototype,"ga2","A",7)
r(A.bv.prototype,"gbG","B",7)
s(A.aU.prototype,"ga2","A",7)
q(A,"m6","lA",20)
q(A,"k0","l9",102)
r(A.l.prototype,"gao","ap",9)
s(A.aO.prototype,"gb_","p",73)
q(A,"mr","kZ",19)
p(A,"k4",2,null,["$1$2","$2"],["k6",function(a,b){return A.k6(a,b,u.o)}],22,0)
p(A,"k3",2,null,["$1$2","$2"],["k5",function(a,b){return A.k5(a,b,u.o)}],22,0)
q(A,"ic","kx",19)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.m,null)
r(A.m,[A.iH,J.d9,A.cu,J.bn,A.i,A.c7,A.I,A.ai,A.V,A.hJ,A.K,A.cl,A.ac,A.cd,A.T,A.ba,A.bv,A.c8,A.bE,A.b8,A.hQ,A.fI,A.fE,A.aC,A.aa,A.at,A.i6,A.aE,A.dE,A.i4,A.aF,A.dH,A.a1,A.B,A.cD,A.cO,A.cB,A.dL,A.cZ,A.d0,A.i_,A.dC,A.cv,A.hW,A.b2,A.E,A.bx,A.bW,A.b,A.af,A.l,A.J,A.a4,A.ed,A.fC,A.bu,A.a5,A.aw,A.fb,A.ew,A.cy,A.h4,A.eX,A.by,A.iD,A.dQ,A.dR,A.aj,A.a6,A.bq,A.i3,A.dK,A.i1,A.dJ,A.hS,A.d5,A.eB,A.eW,A.hy,A.bz,A.P,A.fc])
r(J.d9,[J.dc,J.cf,J.cg,J.bO,J.bP,J.bN,J.br])
r(J.cg,[J.be,J.y,A.bw,A.cp])
r(J.be,[J.dp,J.bX,J.b4])
s(J.da,A.cu)
s(J.eR,J.y)
r(J.bN,[J.ce,J.dd])
r(A.i,[A.bY,A.w,A.ao,A.F,A.bD,A.aW])
s(A.bo,A.bY)
s(A.cz,A.bo)
r(A.I,[A.bp,A.b5,A.dF])
r(A.ai,[A.cY,A.e3,A.d7,A.cX,A.dz,A.ii,A.ik,A.fG,A.hY,A.ee,A.ef,A.eg,A.eo,A.ep,A.ej,A.ek,A.el,A.em,A.en,A.eq,A.e6,A.ec,A.e7,A.ea,A.eb,A.e9,A.ev,A.h5,A.eA,A.eJ,A.eK,A.eL,A.eM,A.eN,A.eO,A.f1,A.f2,A.f3,A.f6,A.f4,A.f5,A.f8,A.f9,A.fa,A.h9,A.hb,A.h8,A.hh,A.hi,A.hk,A.hp,A.hm,A.hn,A.hw,A.hx,A.hv,A.hl,A.hI,A.hz,A.hE,A.hA,A.hB,A.hD,A.hL,A.hM,A.hN,A.hP,A.iv,A.iw,A.ix,A.iy,A.dT,A.dY,A.e2,A.dU,A.dW,A.dZ,A.e_,A.dX,A.dS,A.e0,A.h0,A.h1,A.h_,A.fM,A.fJ,A.h2,A.fT,A.fP,A.fS,A.fY,A.fV,A.fL,A.iq,A.ir,A.is,A.iu,A.eC,A.eD,A.eF,A.eG,A.h6,A.h7,A.io,A.ip,A.iz,A.fB,A.fe,A.ff,A.fg,A.fr,A.ft,A.fu,A.fv,A.fw,A.fx,A.fy,A.fz,A.fh,A.fi,A.fj,A.fk,A.fl,A.fd,A.fA,A.fm,A.fn,A.fo,A.fp,A.fq,A.fs,A.hH])
r(A.cY,[A.e4,A.eS,A.ij,A.fF,A.fH,A.i0,A.eh,A.ei,A.fD,A.e5,A.er,A.et,A.eu,A.es,A.ey,A.ez,A.eI,A.eZ,A.f0,A.f7,A.f_,A.ha,A.hc,A.he,A.hf,A.hg,A.ho,A.hq,A.hr,A.hs,A.ht,A.hF,A.hC,A.hO,A.e1,A.dV,A.fN,A.fK,A.h3,A.fW,A.fX,A.fU,A.hU,A.hV,A.hT,A.it,A.eE,A.eH])
r(A.V,[A.bQ,A.cw,A.de,A.dB,A.dv,A.dD,A.ch,A.cV,A.aZ,A.cx,A.dA,A.bB,A.d_])
r(A.w,[A.q,A.cc,A.N,A.C,A.W,A.cC])
r(A.q,[A.a0,A.O,A.U,A.ck,A.dG,A.cA])
s(A.b0,A.ao)
r(A.ba,[A.bZ,A.c_])
s(A.Q,A.bZ)
s(A.cI,A.c_)
s(A.c1,A.bv)
s(A.bC,A.c1)
s(A.c9,A.bC)
s(A.ae,A.c8)
r(A.b8,[A.ca,A.cJ,A.cP])
s(A.cb,A.ca)
s(A.aN,A.d7)
s(A.cr,A.cw)
r(A.dz,[A.dx,A.bK])
r(A.cp,[A.dh,A.a7])
r(A.a7,[A.cE,A.cG])
s(A.cF,A.cE)
s(A.bh,A.cF)
s(A.cH,A.cG)
s(A.co,A.cH)
r(A.bh,[A.di,A.cm])
r(A.co,[A.dj,A.cn,A.dk,A.dl,A.dm,A.cq,A.dn])
s(A.c0,A.dD)
s(A.aV,A.cJ)
s(A.aU,A.cP)
s(A.df,A.ch)
s(A.eT,A.cZ)
r(A.d0,[A.eV,A.eU])
s(A.hZ,A.i_)
r(A.aZ,[A.ct,A.d6])
r(A.dC,[A.aL,A.bf,A.bL,A.bt,A.bU,A.b7])
r(A.a5,[A.aH,A.aI,A.aJ,A.aK,A.aM,A.aB,A.aP,A.aQ,A.aR,A.aS,A.aT])
r(A.cX,[A.e8,A.ex,A.eY,A.hd,A.hu,A.fZ,A.fQ,A.fR])
r(A.bq,[A.dy,A.bS,A.dq])
s(A.aO,A.B)
t(A.cE,A.B)
t(A.cF,A.T)
t(A.cG,A.B)
t(A.cH,A.T)
t(A.c1,A.cO)
t(A.cP,A.dL)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",h:"double",ag:"num",d:"String",p:"bool",bx:"Null",k:"List",m:"Object",o:"Map",X:"JSObject"},mangledNames:{},types:["p(d)","p(b)","d(J)","l(l)","p(a4)","p(J)","h(b)","p(m?)","c(h,h)","p(l)","c(d,d)","h(l)","h(h,af)","c(J)","h(d)","p(h)","~(m?,m?)","d(d)","l(l,l)","k<h>(b)","@(@)","c(@,@)","0^(0^,0^)<ag>","h(h,b)","E<d,b>(d,b)","h(+(b,b))","k<d>()","h(h,d)","~(h)","h(b,b)","k<l>()","p(k<b>)","c(c,c)","p(aw)","@(d)","b(b)","E<@,@>(d,k<J>)","c(c,J)","p(k<J>)","d(a4)","l(o<d,b>)","l(d)","c(c,d)","h(h,l)","c(b,b)","0&()","c(o<d,c>)","h(i<d>)","E<d,h>(d,h)","~(@,@)","k<b>(k<b>)","b(h,h)","~()","J(J)","o<d,aj>()","k<b>(a6)","c(i<a6>)","c(c,a6)","b(b,b)","p(b,b)","k<l>(h)","bu(d?)","c(a4,a4)","h(h,h,c)","h(c,p)","c(a4)","b1(k<c>,c)","h(b1,c)","p(+(c,c))","c(J,J)","b(d,b)","~(p,h,h,h)","c(+(h,h),+(h,h))","~(m?)","p(h,h,h,h)","bx(X)","p(P<a5>)","o<d,m?>(aQ)","aQ(o<d,m?>)","o<d,m?>(aT)","aT(o<d,m?>)","o<d,m?>(aB)","aB(o<d,m?>)","o<d,m?>(aH)","aH(o<d,m?>)","o<d,m?>(aP)","aP(o<d,m?>)","o<d,m?>(aJ)","aJ(o<d,m?>)","o<d,m?>(aK)","aK(o<d,m?>)","o<d,m?>(aM)","aM(o<d,m?>)","k<m>(k<aw>)","k<aw>(m?)","o<d,m?>(aI)","aI(o<d,m?>)","o<d,m?>(aS)","aS(o<d,m?>)","o<d,m?>(aR)","aR(o<d,m?>)","h()","c(c)","@(@,d)","k<d>(d)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.Q&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cI&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.lr(v.typeUniverse,JSON.parse('{"b4":"be","dp":"be","bX":"be","mA":"bw","dc":{"p":[],"L":[]},"cf":{"L":[]},"cg":{"X":[]},"be":{"X":[]},"y":{"k":["1"],"w":["1"],"X":[],"i":["1"],"a9":["1"]},"da":{"cu":[]},"eR":{"y":["1"],"k":["1"],"w":["1"],"X":[],"i":["1"],"a9":["1"]},"bn":{"S":["1"]},"bN":{"h":[],"ag":[],"b_":["ag"]},"ce":{"h":[],"c":[],"ag":[],"b_":["ag"],"L":[]},"dd":{"h":[],"ag":[],"b_":["ag"],"L":[]},"br":{"d":[],"b_":["d"],"a9":["@"],"L":[]},"bY":{"i":["2"]},"c7":{"S":["2"]},"bo":{"bY":["1","2"],"i":["2"],"i.E":"2"},"cz":{"bo":["1","2"],"bY":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"bp":{"I":["3","4"],"o":["3","4"],"I.K":"3","I.V":"4"},"bQ":{"V":[]},"w":{"i":["1"]},"q":{"w":["1"],"i":["1"]},"a0":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"K":{"S":["1"]},"ao":{"i":["2"],"i.E":"2"},"b0":{"ao":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"cl":{"S":["2"]},"O":{"q":["2"],"w":["2"],"i":["2"],"q.E":"2","i.E":"2"},"F":{"i":["1"],"i.E":"1"},"ac":{"S":["1"]},"cc":{"w":["1"],"i":["1"],"i.E":"1"},"cd":{"S":["1"]},"U":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"Q":{"bZ":[],"ba":[]},"cI":{"c_":[],"ba":[]},"c9":{"bC":["1","2"],"c1":["1","2"],"bv":["1","2"],"cO":["1","2"],"o":["1","2"]},"c8":{"o":["1","2"]},"ae":{"c8":["1","2"],"o":["1","2"]},"bD":{"i":["1"],"i.E":"1"},"bE":{"S":["1"]},"ca":{"b8":["1"],"bA":["1"],"w":["1"],"i":["1"]},"cb":{"ca":["1"],"b8":["1"],"bA":["1"],"w":["1"],"i":["1"]},"d7":{"ai":[],"b3":[]},"aN":{"ai":[],"b3":[]},"cr":{"V":[]},"de":{"V":[]},"dB":{"V":[]},"ai":{"b3":[]},"cX":{"ai":[],"b3":[]},"cY":{"ai":[],"b3":[]},"dz":{"ai":[],"b3":[]},"dx":{"ai":[],"b3":[]},"bK":{"ai":[],"b3":[]},"dv":{"V":[]},"b5":{"I":["1","2"],"jq":["1","2"],"o":["1","2"],"I.K":"1","I.V":"2"},"N":{"w":["1"],"i":["1"],"i.E":"1"},"aC":{"S":["1"]},"C":{"w":["1"],"i":["1"],"i.E":"1"},"aa":{"S":["1"]},"W":{"w":["E<1,2>"],"i":["E<1,2>"],"i.E":"E<1,2>"},"at":{"S":["E<1,2>"]},"bZ":{"ba":[]},"c_":{"ba":[]},"bw":{"X":[],"L":[]},"cp":{"X":[]},"dh":{"X":[],"L":[]},"a7":{"as":["1"],"X":[],"a9":["1"]},"bh":{"B":["h"],"a7":["h"],"k":["h"],"as":["h"],"w":["h"],"X":[],"a9":["h"],"i":["h"],"T":["h"]},"co":{"B":["c"],"a7":["c"],"k":["c"],"as":["c"],"w":["c"],"X":[],"a9":["c"],"i":["c"],"T":["c"]},"di":{"bh":[],"B":["h"],"a7":["h"],"k":["h"],"as":["h"],"w":["h"],"X":[],"a9":["h"],"i":["h"],"T":["h"],"L":[],"B.E":"h","T.E":"h"},"cm":{"bh":[],"b1":[],"B":["h"],"a7":["h"],"k":["h"],"as":["h"],"w":["h"],"X":[],"a9":["h"],"i":["h"],"T":["h"],"L":[],"B.E":"h","T.E":"h"},"dj":{"B":["c"],"a7":["c"],"k":["c"],"as":["c"],"w":["c"],"X":[],"a9":["c"],"i":["c"],"T":["c"],"L":[],"B.E":"c","T.E":"c"},"cn":{"d8":[],"B":["c"],"a7":["c"],"k":["c"],"as":["c"],"w":["c"],"X":[],"a9":["c"],"i":["c"],"T":["c"],"L":[],"B.E":"c","T.E":"c"},"dk":{"B":["c"],"a7":["c"],"k":["c"],"as":["c"],"w":["c"],"X":[],"a9":["c"],"i":["c"],"T":["c"],"L":[],"B.E":"c","T.E":"c"},"dl":{"B":["c"],"a7":["c"],"k":["c"],"as":["c"],"w":["c"],"X":[],"a9":["c"],"i":["c"],"T":["c"],"L":[],"B.E":"c","T.E":"c"},"dm":{"B":["c"],"a7":["c"],"k":["c"],"as":["c"],"w":["c"],"X":[],"a9":["c"],"i":["c"],"T":["c"],"L":[],"B.E":"c","T.E":"c"},"cq":{"B":["c"],"a7":["c"],"k":["c"],"as":["c"],"w":["c"],"X":[],"a9":["c"],"i":["c"],"T":["c"],"L":[],"B.E":"c","T.E":"c"},"dn":{"iS":[],"B":["c"],"a7":["c"],"k":["c"],"as":["c"],"w":["c"],"X":[],"a9":["c"],"i":["c"],"T":["c"],"L":[],"B.E":"c","T.E":"c"},"dD":{"V":[]},"c0":{"V":[]},"aF":{"S":["1"]},"aW":{"i":["1"],"i.E":"1"},"aV":{"b8":["1"],"js":["1"],"bA":["1"],"w":["1"],"i":["1"]},"a1":{"S":["1"]},"B":{"k":["1"],"w":["1"],"i":["1"]},"I":{"o":["1","2"]},"cC":{"w":["2"],"i":["2"],"i.E":"2"},"cD":{"S":["2"]},"bv":{"o":["1","2"]},"bC":{"c1":["1","2"],"bv":["1","2"],"cO":["1","2"],"o":["1","2"]},"ck":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"cB":{"S":["1"]},"b8":{"bA":["1"],"w":["1"],"i":["1"]},"cJ":{"b8":["1"],"bA":["1"],"w":["1"],"i":["1"]},"aU":{"b8":["1"],"dL":["1"],"bA":["1"],"w":["1"],"i":["1"]},"dF":{"I":["d","@"],"o":["d","@"],"I.K":"d","I.V":"@"},"dG":{"q":["d"],"w":["d"],"i":["d"],"q.E":"d","i.E":"d"},"ch":{"V":[]},"df":{"V":[]},"h":{"ag":[],"b_":["ag"]},"c":{"ag":[],"b_":["ag"]},"k":{"w":["1"],"i":["1"]},"ag":{"b_":["ag"]},"bA":{"w":["1"],"i":["1"]},"d":{"b_":["d"]},"dC":{"bM":[]},"cV":{"V":[]},"cw":{"V":[]},"aZ":{"V":[]},"ct":{"V":[]},"d6":{"V":[]},"cx":{"V":[]},"dA":{"V":[]},"bB":{"V":[]},"d_":{"V":[]},"cv":{"V":[]},"cA":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"bW":{"l4":[]},"aL":{"bM":[]},"bf":{"bM":[]},"aH":{"a5":[]},"bL":{"bM":[]},"aI":{"a5":[]},"aJ":{"a5":[]},"aK":{"a5":[]},"aM":{"a5":[]},"bt":{"bM":[]},"aB":{"a5":[]},"aP":{"a5":[]},"aQ":{"a5":[]},"aR":{"a5":[]},"bU":{"bM":[]},"aS":{"a5":[]},"aT":{"a5":[]},"b7":{"bM":[]},"dy":{"bq":[]},"bS":{"bq":[]},"aO":{"B":["k<b>"],"k":["k<b>"],"w":["k<b>"],"i":["k<b>"],"B.E":"k<b>"},"dq":{"bq":[]},"kH":{"k":["c"],"w":["c"],"i":["c"]},"iS":{"k":["c"],"w":["c"],"i":["c"]},"l7":{"k":["c"],"w":["c"],"i":["c"]},"kG":{"k":["c"],"w":["c"],"i":["c"]},"l5":{"k":["c"],"w":["c"],"i":["c"]},"d8":{"k":["c"],"w":["c"],"i":["c"]},"l6":{"k":["c"],"w":["c"],"i":["c"]},"kF":{"k":["h"],"w":["h"],"i":["h"]},"b1":{"k":["h"],"w":["h"],"i":["h"]}}'))
A.lq(v.typeUniverse,JSON.parse('{"a7":1,"cJ":1,"cP":1,"cZ":2,"d0":2}'))
var u=(function rtii(){var t=A.aq
return{v:t("aw"),bA:t("aH"),c:t("b_<@>"),fS:t("aI"),p:t("J"),R:t("a4"),bj:t("a5"),M:t("a6"),k:t("aj"),d:t("w<@>"),bU:t("V"),gN:t("b1"),cz:t("aJ"),a:t("b3"),gV:t("aK"),e:t("aL"),cC:t("d5"),aH:t("aM"),F:t("aN<h>"),J:t("aN<c>"),cS:t("i<a6>"),x:t("i<k<b>>"),cs:t("i<d>"),bM:t("i<h>"),U:t("i<@>"),hb:t("i<c>"),fW:t("y<aw>"),b:t("y<J>"),l:t("y<a4>"),O:t("y<d8>"),t:t("y<k<b>>"),fn:t("y<k<l>>"),gE:t("y<k<d>>"),gy:t("y<k<h>>"),d2:t("y<E<d,b>>"),e3:t("y<m>"),g:t("y<b>"),eZ:t("y<+(d,d)>"),aK:t("y<+(d,c)>"),fD:t("y<+(h,h)>"),ce:t("y<+(c,c)>"),cb:t("y<+(d,d,h)>"),T:t("y<l>"),B:t("y<bz>"),dN:t("y<af>"),s:t("y<d>"),gf:t("y<cy>"),n:t("y<h>"),gn:t("y<@>"),Z:t("y<c>"),aP:t("a9<@>"),u:t("cf"),m:t("X"),cj:t("b4"),aU:t("as<@>"),dU:t("aB"),ea:t("P<aH>"),fb:t("P<aI>"),h1:t("P<a5>"),bd:t("P<aJ>"),cy:t("P<aK>"),ar:t("P<aM>"),g9:t("P<aB>"),h8:t("P<aP>"),gF:t("P<aQ>"),fT:t("P<aR>"),bq:t("P<aS>"),gD:t("P<aT>"),e2:t("bu"),ej:t("bf"),ha:t("ck<d>"),et:t("k<aw>"),j:t("k<J>"),a1:t("k<a4>"),dg:t("k<d8>"),w:t("k<k<b>>"),I:t("k<k<h>>"),fN:t("k<E<d,b>>"),i:t("k<b>"),q:t("k<l>"),cm:t("k<l>()"),dx:t("k<af>"),dy:t("k<d>"),r:t("k<h>"),_:t("k<@>"),L:t("k<c>"),au:t("E<d,b>"),fm:t("E<d,h>"),bz:t("E<@,@>"),aB:t("o<d,a6>"),D:t("o<d,aj>"),h6:t("o<d,m>"),fK:t("o<d,b>"),fv:t("o<d,l>"),a0:t("o<d,h>"),g6:t("o<d,c>"),f:t("o<@,@>"),G:t("o<d,m?>"),d4:t("bh"),gu:t("a7<@>"),P:t("bx"),K:t("m"),H:t("b"),fu:t("bS"),f0:t("b7"),c5:t("aP"),gT:t("mB"),bQ:t("+()"),E:t("+(b,b)"),b7:t("+(l,aL)"),d6:t("+(l,l)"),fz:t("+(d,d)"),a6:t("+(h,h)"),dL:t("+(c,c)"),z:t("l"),aA:t("aQ"),bf:t("aR"),gx:t("U<b>"),bJ:t("U<d>"),bk:t("aS"),W:t("by"),C:t("bA<d>"),Y:t("af"),N:t("d"),g2:t("aT"),dm:t("L"),ak:t("bX"),h:t("aU<d>"),d9:t("aW<+(b1,c)>"),bn:t("aW<+(c,c)>"),y:t("p"),bB:t("p(d)"),V:t("h"),A:t("@"),S:t("c"),gs:t("b1?"),eH:t("jk<bx>?"),an:t("X?"),f_:t("k<b>?"),bE:t("k<@>?"),fF:t("o<@,@>?"),X:t("m?"),dk:t("d?"),Q:t("dH?"),ca:t("dK?"),fQ:t("p?"),cD:t("h?"),gt:t("c?"),cg:t("ag?"),o:t("ag"),cA:t("~(d,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a9=J.d9.prototype
B.a=J.y.prototype
B.b=J.ce.prototype
B.d=J.bN.prototype
B.l=J.br.prototype
B.aa=J.b4.prototype
B.ab=J.cg.prototype
B.h=A.cm.prototype
B.y=A.cn.prototype
B.Q=J.dp.prototype
B.B=J.bX.prototype
B.C=new A.aN(A.k3(),u.F)
B.U=new A.aN(A.k3(),u.J)
B.o=new A.aN(A.k4(),u.F)
B.D=new A.aN(A.k4(),u.J)
B.V=new A.aH()
B.W=new A.cd(A.aq("cd<0&>"))
B.E=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.X=function() {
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
B.a1=function(getTagFallback) {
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
B.Y=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.a0=function(hooks) {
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
B.a_=function(hooks) {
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
B.Z=function(hooks) {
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

B.u=new A.eT()
B.i=new A.hJ()
B.q=new A.bL(0,"horizontal")
B.a3=new A.b2("Non-finite branch point")
B.a4=new A.b2("Invalid branch rectangle")
B.a5=new A.b2("Unsupported routing protocol")
B.a6=new A.b2("Unsupported branch protocol")
B.a7=new A.b2("Invalid route rectangle")
B.a8=new A.b2("Non-finite route point")
B.c=new A.aL(0,"topToBottom")
B.G=new A.aL(1,"leftToRight")
B.e=new A.aL(2,"bottomToTop")
B.H=new A.aL(3,"rightToLeft")
B.ac=new A.eU(null)
B.ad=new A.eV(null)
B.I=new A.bt(0,"sources")
B.J=new A.bt(1,"sinks")
B.K=new A.bt(2,"compact")
B.n={}
B.O=new A.ae(B.n,[],A.aq("ae<d,c>"))
B.ae=new A.aB(4,1e4,2e4,B.K,B.O)
B.ah=new A.bf(0.5,1,"center")
B.af=new A.bf(0,0,"start")
B.ag=new A.bf(1,2,"end")
B.ai=t([B.af,B.ah,B.ag],A.aq("y<bf>"))
B.a2=new A.bL(1,"vertical")
B.v=t([B.q,B.a2],A.aq("y<bL>"))
B.R=new A.b7(0,"left")
B.t=new A.b7(1,"right")
B.S=new A.b7(2,"top")
B.A=new A.b7(3,"bottom")
B.L=t([B.R,B.t,B.S,B.A],A.aq("y<b7>"))
B.M=t([B.I,B.J,B.K],A.aq("y<bt>"))
B.aH=t([],u.b)
B.x=t([],u.l)
B.ak=t([],u.O)
B.p=t([],u.t)
B.f=t([],u.g)
B.w=t([],u.T)
B.aj=t([],u.dN)
B.m=t([],u.s)
B.al=t(["Spouse groups introduce feedback ancestry between groups."],u.s)
B.r=t([B.c,B.G,B.e,B.H],A.aq("y<aL>"))
B.au=new A.bU(0,"report")
B.T=new A.bU(1,"reject")
B.N=t([B.au,B.T],A.aq("y<bU>"))
B.am=t([1,1.15,1.35,1/0],u.n)
B.aI=new A.ae(B.n,[],A.aq("ae<d,k<af>>"))
B.an=new A.ae(B.n,[],A.aq("ae<d,b>"))
B.k=new A.ae(B.n,[],A.aq("ae<d,l>"))
B.aJ=new A.ae(B.n,[],A.aq("ae<d,by>"))
B.z=new A.b(0,0)
B.ao=new A.b(0,1)
B.ap=new A.b(0,-1)
B.aq=new A.b(1,0)
B.ar=new A.b(-1,0)
B.P=new A.bS(16,12e3,24,80,8,12,120,12,32,null,B.t,!0,!0,2,32,64,1024)
B.as=new A.l(0,0,0,0)
B.at=new A.by(0,0,0,0)
B.j=new A.cb(B.n,0,A.aq("cb<d>"))
B.av=A.aG("mv")
B.aw=A.aG("mw")
B.ax=A.aG("kF")
B.ay=A.aG("b1")
B.az=A.aG("kG")
B.aA=A.aG("d8")
B.aB=A.aG("kH")
B.aC=A.aG("m")
B.aD=A.aG("l5")
B.aE=A.aG("l6")
B.aF=A.aG("l7")
B.aG=A.aG("iS")})();(function staticFields(){$.hX=null
$.au=A.f([],u.e3)
$.jv=null
$.jg=null
$.jf=null
$.k1=null
$.jZ=null
$.k9=null
$.ie=null
$.il=null
$.j5=null
$.i2=A.f([],A.aq("y<k<m>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"my","kc",()=>A.ig("_$dart_dartClosure"))
t($,"mx","ja",()=>A.ig("_$dart_dartClosure_dartJSInterop"))
t($,"mN","ko",()=>A.f([new J.da()],A.aq("y<cu>")))
t($,"mC","ke",()=>A.b9(A.hR({
toString:function(){return"$receiver$"}})))
t($,"mD","kf",()=>A.b9(A.hR({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"mE","kg",()=>A.b9(A.hR(null)))
t($,"mF","kh",()=>A.b9(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"mI","kk",()=>A.b9(A.hR(void 0)))
t($,"mJ","kl",()=>A.b9(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"mH","kj",()=>A.b9(A.jz(null)))
t($,"mG","ki",()=>A.b9(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"mL","kn",()=>A.b9(A.jz(void 0)))
t($,"mK","km",()=>A.b9(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"mM","iA",()=>A.k7(B.aC))
t($,"mz","kd",()=>A.kR())})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bw,SharedArrayBuffer:A.bw,ArrayBufferView:A.cp,DataView:A.dh,Float32Array:A.di,Float64Array:A.cm,Int16Array:A.dj,Int32Array:A.cn,Int8Array:A.dk,Uint16Array:A.dl,Uint32Array:A.dm,Uint8ClampedArray:A.cq,CanvasPixelArray:A.cq,Uint8Array:A.dn})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.a7.$nativeSuperclassTag="ArrayBufferView"
A.cE.$nativeSuperclassTag="ArrayBufferView"
A.cF.$nativeSuperclassTag="ArrayBufferView"
A.bh.$nativeSuperclassTag="ArrayBufferView"
A.cG.$nativeSuperclassTag="ArrayBufferView"
A.cH.$nativeSuperclassTag="ArrayBufferView"
A.co.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.mm
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=diagram_worker.js.map

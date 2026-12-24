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
if(a[b]!==t){A.mL(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.jf(b)
return new t(c,this)}:function(){if(t===null)t=A.jf(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.jf(a).prototype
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
jj(a,b,c,d){return{i:a,p:b,e:c,x:d}},
is(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.jh==null){A.mz()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.d(A.jM("Return interceptor for "+A.I(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.i6
if(p==null)p=$.i6=A.ir(o)
q=r[p]}if(q!=null)return q
q=A.mD(a)
if(q!=null)return q
if(typeof a=="function")return B.aa
t=Object.getPrototypeOf(a)
if(t==null)return B.Q
if(t===Object.prototype)return B.Q
if(typeof r=="function"){p=$.i6
if(p==null)p=$.i6=A.ir(o)
Object.defineProperty(r,p,{value:B.B,enumerable:false,writable:true,configurable:true})
return B.B}return B.B},
jA(a,b){if(a<0||a>4294967295)throw A.d(A.bj(a,0,4294967295,"length",null))
return J.l0(new Array(a),b)},
iQ(a,b){if(a<0)throw A.d(A.z("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.i("y<0>"))},
di(a,b){if(a<0)throw A.d(A.z("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.i("y<0>"))},
l0(a,b){var t=A.f(a,b.i("y<0>"))
t.$flags=1
return t},
l1(a,b){var t=u.c
return J.iL(t.a(a),t.a(b))},
bL(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.ch.prototype
return J.dk.prototype}if(typeof a=="string")return J.br.prototype
if(a==null)return J.ci.prototype
if(typeof a=="boolean")return J.dj.prototype
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b5.prototype
if(typeof a=="symbol")return J.bT.prototype
if(typeof a=="bigint")return J.bS.prototype
return a}if(a instanceof A.n)return a
return J.is(a)},
N(a){if(typeof a=="string")return J.br.prototype
if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b5.prototype
if(typeof a=="symbol")return J.bT.prototype
if(typeof a=="bigint")return J.bS.prototype
return a}if(a instanceof A.n)return a
return J.is(a)},
a8(a){if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.b5.prototype
if(typeof a=="symbol")return J.bT.prototype
if(typeof a=="bigint")return J.bS.prototype
return a}if(a instanceof A.n)return a
return J.is(a)},
mu(a){if(typeof a=="number")return J.bR.prototype
if(typeof a=="string")return J.br.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.c_.prototype
return a},
mv(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.b5.prototype
if(typeof a=="symbol")return J.bT.prototype
if(typeof a=="bigint")return J.bS.prototype
return a}if(a instanceof A.n)return a
return J.is(a)},
a0(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bL(a).N(a,b)},
c8(a,b){return J.a8(a).p(a,b)},
kD(a,b,c){return J.mv(a).bK(a,b,c)},
iL(a,b){return J.mu(a).F(a,b)},
jn(a,b){return J.a8(a).G(a,b)},
jo(a,b,c,d){return J.a8(a).T(a,b,c,d)},
kE(a,b){return J.a8(a).J(a,b)},
kF(a){return J.a8(a).gD(a)},
as(a){return J.bL(a).gK(a)},
d0(a){return J.N(a).gv(a)},
kG(a){return J.a8(a).gao(a)},
x(a){return J.a8(a).gn(a)},
aj(a){return J.N(a).gm(a)},
jp(a){return J.a8(a).gbV(a)},
kH(a){return J.bL(a).gL(a)},
b_(a,b,c){return J.a8(a).a3(a,b,c)},
be(a){return J.bL(a).q(a)},
dg:function dg(){},
dj:function dj(){},
ci:function ci(){},
cj:function cj(){},
bf:function bf(){},
dw:function dw(){},
c_:function c_(){},
b5:function b5(){},
bS:function bS(){},
bT:function bT(){},
y:function y(a){this.$ti=a},
dh:function dh(){},
eV:function eV(a){this.$ti=a},
bn:function bn(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bR:function bR(){},
ch:function ch(){},
dk:function dk(){},
br:function br(){}},A={iR:function iR(){},
ju(a,b,c){if(u.d.b(a))return new A.cE(a,b.i("@<0>").C(c).i("cE<1,2>"))
return new A.bo(a,b.i("@<0>").C(c).i("bo<1,2>"))},
l3(a){return new A.bt("Field '"+a+"' has not been initialized.")},
l2(a){return new A.bt("Field '"+a+"' has already been initialized.")},
bk(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
j0(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
jc(a,b,c){return a},
ji(a){var t,s
for(t=$.av.length,s=0;s<t;++s)if(a===$.av[s])return!0
return!1},
j_(a,b,c,d){A.bW(b,"start")
if(c!=null){A.bW(c,"end")
if(b>c)A.aZ(A.bj(b,0,c,"start",null))}return new A.a1(a,b,c,d.i("a1<0>"))},
aP(a,b,c,d){if(u.d.b(a))return new A.b2(a,b,c.i("@<0>").C(d).i("b2<1,2>"))
return new A.ap(a,b,c.i("@<0>").C(d).i("ap<1,2>"))},
am(){return new A.bC("No element")},
kY(){return new A.bC("Too many elements")},
jy(){return new A.bC("Too few elements")},
dC(a,b,c,d,e){if(c-b<=32)A.lj(a,b,c,d,e)
else A.li(a,b,c,d,e)},
lj(a,b,c,d,e){var t,s,r,q,p,o
for(t=b+1,s=J.N(a);t<=c;++t){r=s.h(a,t)
q=t
for(;;){if(q>b){p=d.$2(s.h(a,q-1),r)
if(typeof p!=="number")return p.a0()
p=p>0}else p=!1
if(!p)break
o=q-1
s.j(a,q,s.h(a,o))
q=o}s.j(a,q,r)}},
li(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k=B.b.S(a4-a3+1,6),j=a3+k,i=a4-k,h=B.b.S(a3+a4,2),g=h-k,f=h+k,e=J.N(a2),d=e.h(a2,j),c=e.h(a2,g),b=e.h(a2,h),a=e.h(a2,f),a0=e.h(a2,i),a1=a5.$2(d,c)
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
q=J.a0(a5.$2(c,a),0)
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
A.dC(a2,a3,s-2,a5,a6)
A.dC(a2,r+2,a4,a5,a6)
if(q)return
if(s<j&&r>i){while(J.a0(a5.$2(e.h(a2,s),c),0))++s
while(J.a0(a5.$2(e.h(a2,r),a),0))--r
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
break}}A.dC(a2,s,r,a5,a6)}else A.dC(a2,s,r,a5,a6)},
c0:function c0(){},
ca:function ca(a,b){this.a=a
this.$ti=b},
bo:function bo(a,b){this.a=a
this.$ti=b},
cE:function cE(a,b){this.a=a
this.$ti=b},
bp:function bp(a,b){this.a=a
this.$ti=b},
e8:function e8(a,b){this.a=a
this.b=b},
e7:function e7(a){this.a=a},
bt:function bt(a){this.a=a},
hS:function hS(){},
w:function w(){},
q:function q(){},
a1:function a1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
L:function L(a,b,c){var _=this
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
co:function co(a,b,c){var _=this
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
cf:function cf(a){this.$ti=a},
cg:function cg(a){this.$ti=a},
T:function T(){},
X:function X(a,b){this.a=a
this.$ti=b},
ad(a,b,c){var t,s,r,q,p,o,n,m=A.an(a.gE(),!0,b),l=m.length,k=0
for(;;){if(!(k<l)){t=!0
break}s=m[k]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++k}if(t){r={}
for(q=0,k=0;k<m.length;m.length===l||(0,A.u)(m),++k,q=p){s=m[k]
c.a(a.h(0,s))
p=q+1
r[s]=q}o=A.an(a.gH(),!0,c)
n=new A.ae(r,o,b.i("@<0>").C(c).i("ae<1,2>"))
n.$keys=m
return n}return new A.cc(A.iU(a,b,c),b.i("@<0>").C(c).i("cc<1,2>"))},
kR(){throw A.d(A.aA("Cannot modify unmodifiable Map"))},
kS(){throw A.d(A.aA("Cannot modify constant Set"))},
kp(a){var t=A.ko(a)
if(t!=null)return t
return"minified:"+a},
n6(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
I(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.be(a)
return t},
dy(a){var t,s=$.jH
if(s==null)s=$.jH=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
dz(a){var t,s,r,q
if(a instanceof A.n)return A.aq(A.a3(a),null)
t=J.bL(a)
if(t===B.a9||t===B.ab||u.ak.b(a)){s=B.E(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.aq(A.a3(a),null)},
jI(a){var t,s,r
if(a==null||typeof a=="number"||A.j9(a))return J.be(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ak)return a.q(0)
if(a instanceof A.ba)return a.bH(!0)
t=$.kC()
for(s=0;s<1;++s){r=t[s].d7(a)
if(r!=null)return r}return"Instance of '"+A.dz(a)+"'"},
ab(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.b0(t,10)|55296)>>>0,t&1023|56320)}throw A.d(A.bj(a,0,1114111,null,null))},
aY(a){throw A.d(A.kd(a))},
a(a,b){if(a==null)J.aj(a)
throw A.d(A.dR(a,b))},
dR(a,b){var t,s="index"
if(!A.k8(b))return new A.b0(!0,b,s,null)
t=A.A(J.aj(a))
if(b<0||b>=t)return A.eT(b,t,a,null,s)
return A.lc(b,s)},
kd(a){return new A.b0(!0,a,null,null)},
jd(a){return a},
d(a){return A.a_(a,new Error())},
a_(a,b){var t
if(a==null)a=new A.cA()
b.dartException=a
t=A.mM
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
mM(){return J.be(this.dartException)},
aZ(a,b){throw A.a_(a,b==null?new Error():b)},
H(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.aZ(A.lS(a,b,c),t)},
lS(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.cB("'"+t+"': Cannot "+p+" "+m+l+o)},
u(a){throw A.d(A.P(a))},
b9(a){var t,s,r,q,p,o
a=A.mH(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.f([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.hZ(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
i_(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
jL(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
iS(a,b){var t=b==null,s=t?null:b.method
return new A.dl(a,s,t?null:b.receiver)},
jl(a){if(a==null)return new A.fN(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bN(a,a.dartException)
return A.mj(a)},
bN(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
mj(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.b0(s,16)&8191)===10)switch(r){case 438:return A.bN(a,A.iS(A.I(t)+" (Error "+r+")",null))
case 445:case 5007:A.I(t)
return A.bN(a,new A.cu())}}if(a instanceof TypeError){q=$.ks()
p=$.kt()
o=$.ku()
n=$.kv()
m=$.ky()
l=$.kz()
k=$.kx()
$.kw()
j=$.kB()
i=$.kA()
h=q.a4(t)
if(h!=null)return A.bN(a,A.iS(A.r(t),h))
else{h=p.a4(t)
if(h!=null){h.method="call"
return A.bN(a,A.iS(A.r(t),h))}else if(o.a4(t)!=null||n.a4(t)!=null||m.a4(t)!=null||l.a4(t)!=null||k.a4(t)!=null||n.a4(t)!=null||j.a4(t)!=null||i.a4(t)!=null){A.r(t)
return A.bN(a,new A.cu())}}return A.bN(a,new A.dH(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.cz()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.bN(a,new A.b0(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.cz()
return a},
kl(a){if(a==null)return J.as(a)
if(typeof a=="object")return A.dy(a)
return J.as(a)},
ms(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.j(0,a[t],a[s])}return b},
mt(a,b){var t,s=a.length
for(t=0;t<s;++t)b.p(0,a[t])
return b},
m0(a,b,c,d,e,f){u.a.a(a)
switch(A.A(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.i3("Unsupported number of arguments for wrapped closure"))},
ml(a,b){var t=a.$identity
if(!!t)return t
t=A.mm(a,b)
a.$identity=t
return t},
mm(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.m0)},
kQ(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.dD().constructor.prototype):Object.create(new A.bO(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.jv(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.kM(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.jv(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
kM(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.kI)}throw A.d("Error in functionType of tearoff")},
kN(a,b,c,d){var t=A.jt
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
jv(a,b,c,d){if(c)return A.kP(a,b,d)
return A.kN(b.length,d,a,b)},
kO(a,b,c,d){var t=A.jt,s=A.kJ
switch(b?-1:a){case 0:throw A.d(new A.dB("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
kP(a,b,c){var t,s
if($.jr==null)$.jr=A.jq("interceptor")
if($.js==null)$.js=A.jq("receiver")
t=b.length
s=A.kO(t,c,a,b)
return s},
jf(a){return A.kQ(a)},
kI(a,b){return A.cU(v.typeUniverse,A.a3(a.a),b)},
jt(a){return a.a},
kJ(a){return a.b},
jq(a){var t,s,r,q=new A.bO("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.d(A.z("Field name "+a+" not found.",null))},
ir(a){return v.getIsolateTag(a)},
n5(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
mD(a){var t,s,r,q,p,o=A.r($.kf.$1(a)),n=$.iq[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.iw[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.cX($.kc.$2(a,o))
if(r!=null){n=$.iq[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.iw[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.ix(t)
$.iq[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.iw[o]=t
return t}if(q==="-"){p=A.ix(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.km(a,t)
if(q==="*")throw A.d(A.jM(o))
if(v.leafTags[o]===true){p=A.ix(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.km(a,t)},
km(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.jj(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
ix(a){return J.jj(a,!1,null,!!a.$iat)},
mF(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.ix(t)
else return J.jj(t,c,null,null)},
mz(){if(!0===$.jh)return
$.jh=!0
A.mA()},
mA(){var t,s,r,q,p,o,n,m
$.iq=Object.create(null)
$.iw=Object.create(null)
A.my()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.kn.$1(p)
if(o!=null){n=A.mF(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
my(){var t,s,r,q,p,o,n=B.X()
n=A.c6(B.Y,A.c6(B.Z,A.c6(B.F,A.c6(B.F,A.c6(B.a_,A.c6(B.a0,A.c6(B.a1(B.E),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.kf=new A.it(q)
$.kc=new A.iu(p)
$.kn=new A.iv(o)},
c6(a,b){return a(b)||b},
mo(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
mH(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
S:function S(a,b){this.a=a
this.b=b},
cP:function cP(a,b,c){this.a=a
this.b=b
this.c=c},
cc:function cc(a,b){this.a=a
this.$ti=b},
cb:function cb(){},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
bF:function bF(a,b){this.a=a
this.$ti=b},
bG:function bG(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cd:function cd(){},
ce:function ce(a,b,c){this.a=a
this.b=b
this.$ti=c},
de:function de(){},
aO:function aO(a,b){this.a=a
this.$ti=b},
cy:function cy(){},
hZ:function hZ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cu:function cu(){},
dl:function dl(a,b,c){this.a=a
this.b=b
this.c=c},
dH:function dH(a){this.a=a},
fN:function fN(a){this.a=a},
ak:function ak(){},
d3:function d3(){},
d4:function d4(){},
dF:function dF(){},
dD:function dD(){},
bO:function bO(a,b){this.a=a
this.b=b},
dB:function dB(a){this.a=a},
b6:function b6(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eW:function eW(a){this.a=a},
fJ:function fJ(a,b){this.a=a
this.b=b
this.c=null},
K:function K(a,b){this.a=a
this.$ti=b},
aE:function aE(a,b,c,d){var _=this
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
V:function V(a,b){this.a=a
this.$ti=b},
au:function au(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
it:function it(a){this.a=a},
iu:function iu(a){this.a=a},
iv:function iv(a){this.a=a},
ba:function ba(){},
c1:function c1(){},
c2:function c2(){},
mL(a){throw A.a_(new A.bt("Field '"+a+"' has been assigned during initialization."),new Error())},
dS(){throw A.a_(A.l3(""),new Error())},
jk(){throw A.a_(A.l2(""),new Error())},
lp(a){var t=new A.i5(a)
return t.b=t},
i5:function i5(a){this.b=null
this.c=a},
cY(a){var t,s,r
if(u.aP.b(a))return a
t=J.N(a)
s=A.af(t.gm(a),null,!1,u.A)
for(r=0;r<t.gm(a);++r)B.a.j(s,r,t.h(a,r))
return s},
la(a,b,c){return new Float64Array(a,b,c)},
bc(a,b,c){if(a>>>0!==a||a>=c)throw A.d(A.dR(b,a))},
bx:function bx(){},
cs:function cs(){},
ih:function ih(a){this.a=a},
dp:function dp(){},
a7:function a7(){},
bi:function bi(){},
cr:function cr(){},
dq:function dq(){},
cp:function cp(){},
dr:function dr(){},
cq:function cq(){},
ds:function ds(){},
dt:function dt(){},
du:function du(){},
ct:function ct(){},
dv:function dv(){},
cL:function cL(){},
cM:function cM(){},
cN:function cN(){},
cO:function cO(){},
iZ(a,b){var t=b.c
return t==null?b.c=A.cS(a,"jw",[b.x]):t},
jJ(a){var t=a.w
if(t===6||t===7)return A.jJ(a.x)
return t===11||t===12},
lg(a){return a.as},
ah(a){return A.ig(v.typeUniverse,a,!1)},
mC(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.bm(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
bm(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bm(a0,t,a2,a3)
if(s===t)return a1
return A.jZ(a0,s,!0)
case 7:t=a1.x
s=A.bm(a0,t,a2,a3)
if(s===t)return a1
return A.jY(a0,s,!0)
case 8:r=a1.y
q=A.c5(a0,r,a2,a3)
if(q===r)return a1
return A.cS(a0,a1.x,q)
case 9:p=a1.x
o=A.bm(a0,p,a2,a3)
n=a1.y
m=A.c5(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.j5(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.c5(a0,k,a2,a3)
if(j===k)return a1
return A.k_(a0,l,j)
case 11:i=a1.x
h=A.bm(a0,i,a2,a3)
g=a1.y
f=A.mg(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.jX(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.c5(a0,e,a2,a3)
p=a1.x
o=A.bm(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.j6(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.d(A.d2("Attempted to substitute unexpected RTI kind "+a))}},
c5(a,b,c,d){var t,s,r,q,p=b.length,o=A.ii(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bm(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
mh(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.ii(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bm(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
mg(a,b,c,d){var t,s=b.a,r=A.c5(a,s,c,d),q=b.b,p=A.c5(a,q,c,d),o=b.c,n=A.mh(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.dK()
t.a=r
t.b=p
t.c=n
return t},
f(a,b){a[v.arrayRti]=b
return a},
ip(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.mx(t)
return a.$S()}return null},
mB(a,b){var t
if(A.jJ(b))if(a instanceof A.ak){t=A.ip(a)
if(t!=null)return t}return A.a3(a)},
a3(a){if(a instanceof A.n)return A.l(a)
if(Array.isArray(a))return A.v(a)
return A.j8(J.bL(a))},
v(a){var t=a[v.arrayRti],s=u.gn
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
l(a){var t=a.$ti
return t!=null?t:A.j8(a)},
j8(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.lZ(a,t)},
lZ(a,b){var t=a instanceof A.ak?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.lJ(v.typeUniverse,t.name)
b.$ccache=s
return s},
mx(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.ig(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
mw(a){return A.bd(A.l(a))},
jg(a){var t=A.ip(a)
return A.bd(t==null?A.a3(a):t)},
jb(a){var t
if(a instanceof A.ba)return A.mq(a.$r,a.aW())
t=a instanceof A.ak?A.ip(a):null
if(t!=null)return t
if(u.dm.b(a))return J.kH(a).a
if(Array.isArray(a))return A.v(a)
return A.a3(a)},
bd(a){var t=a.r
return t==null?a.r=new A.ie(a):t},
mq(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.a(r,0)
t=A.cU(v.typeUniverse,A.jb(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.k1(v.typeUniverse,t,A.jb(r[s]))}return A.cU(v.typeUniverse,t,a)},
aH(a){return A.bd(A.ig(v.typeUniverse,a,!1))},
lY(a){var t=this
t.b=A.mf(t)
return t.b(a)},
mf(a){var t,s,r,q,p
if(a===u.K)return A.m6
if(A.bM(a))return A.ma
t=a.w
if(t===6)return A.lW
if(t===1)return A.ka
if(t===7)return A.m1
s=A.me(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.bM)){a.f="$i"+r
if(r==="k")return A.m4
if(a===u.m)return A.m3
return A.m9}}else if(t===10){q=A.mo(a.x,a.y)
p=q==null?A.ka:q
return p==null?A.k4(p):p}return A.lU},
me(a){if(a.w===8){if(a===u.S)return A.k8
if(a===u.V||a===u.o)return A.m5
if(a===u.N)return A.m8
if(a===u.y)return A.j9}return null},
lX(a){var t=this,s=A.lT
if(A.bM(t))s=A.lP
else if(t===u.K)s=A.k4
else if(A.c7(t)){s=A.lV
if(t===u.gt)s=A.j7
else if(t===u.dk)s=A.cX
else if(t===u.fQ)s=A.lM
else if(t===u.cg)s=A.ij
else if(t===u.cD)s=A.lN
else if(t===u.an)s=A.lO}else if(t===u.S)s=A.A
else if(t===u.N)s=A.r
else if(t===u.y)s=A.bK
else if(t===u.o)s=A.D
else if(t===u.V)s=A.Y
else if(t===u.m)s=A.dQ
t.a=s
return t.a(a)},
lU(a){var t=this
if(a==null)return A.c7(t)
return A.kg(v.typeUniverse,A.mB(a,t),t)},
lW(a){if(a==null)return!0
return this.x.b(a)},
m9(a){var t,s=this
if(a==null)return A.c7(s)
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.bL(a)[t]},
m4(a){var t,s=this
if(a==null)return A.c7(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.bL(a)[t]},
m3(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
k9(a){if(typeof a=="object"){if(a instanceof A.n)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
lT(a){var t=this
if(a==null){if(A.c7(t))return a}else if(t.b(a))return a
throw A.a_(A.k5(a,t),new Error())},
lV(a){var t=this
if(a==null||t.b(a))return a
throw A.a_(A.k5(a,t),new Error())},
k5(a,b){return new A.c3("TypeError: "+A.jQ(a,A.aq(b,null)))},
je(a,b,c,d){if(A.kg(v.typeUniverse,a,b))return a
throw A.a_(A.lB("The type argument '"+A.aq(a,null)+"' is not a subtype of the type variable bound '"+A.aq(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
jQ(a,b){return A.da(a)+": type '"+A.aq(A.jb(a),null)+"' is not a subtype of type '"+b+"'"},
lB(a){return new A.c3("TypeError: "+a)},
aB(a,b){return new A.c3("TypeError: "+A.jQ(a,b))},
m1(a){var t=this
return t.x.b(a)||A.iZ(v.typeUniverse,t).b(a)},
m6(a){return a!=null},
k4(a){if(a!=null)return a
throw A.a_(A.aB(a,"Object"),new Error())},
ma(a){return!0},
lP(a){return a},
ka(a){return!1},
j9(a){return!0===a||!1===a},
bK(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a_(A.aB(a,"bool"),new Error())},
lM(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a_(A.aB(a,"bool?"),new Error())},
Y(a){if(typeof a=="number")return a
throw A.a_(A.aB(a,"double"),new Error())},
lN(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a_(A.aB(a,"double?"),new Error())},
k8(a){return typeof a=="number"&&Math.floor(a)===a},
A(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a_(A.aB(a,"int"),new Error())},
j7(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a_(A.aB(a,"int?"),new Error())},
m5(a){return typeof a=="number"},
D(a){if(typeof a=="number")return a
throw A.a_(A.aB(a,"num"),new Error())},
ij(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a_(A.aB(a,"num?"),new Error())},
m8(a){return typeof a=="string"},
r(a){if(typeof a=="string")return a
throw A.a_(A.aB(a,"String"),new Error())},
cX(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a_(A.aB(a,"String?"),new Error())},
dQ(a){if(A.k9(a))return a
throw A.a_(A.aB(a,"JSObject"),new Error())},
lO(a){if(a==null)return a
if(A.k9(a))return a
throw A.a_(A.aB(a,"JSObject?"),new Error())},
kb(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.aq(a[r],b)
return t},
md(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.kb(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.aq(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
k6(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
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
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.aq(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.aq(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.aq(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.aq(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.aq(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
aq(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.aq(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.aq(a.x,b)+">"
if(m===8){q=A.mi(a.x)
p=a.y
return p.length>0?q+("<"+A.kb(p,b)+">"):q}if(m===10)return A.md(a,b)
if(m===11)return A.k6(a,b,null)
if(m===12)return A.k6(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
mi(a){var t=A.ko(a)
if(t!=null)return t
return"minified:"+a},
lK(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
lJ(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.ig(a,b,!1)
else if(typeof n=="number"){t=n
s=A.cT(a,5,"#")
r=A.ii(t)
for(q=0;q<t;++q)r[q]=s
p=A.cS(a,b,r)
o[b]=p
return p}else return n},
lI(a,b){return A.k2(a.tR,b)},
lH(a,b){return A.k2(a.eT,b)},
ig(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.k0(a,null,b,!1)
s.set(b,t)
return t},
cU(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.k0(a,b,c,!0)
r.set(c,s)
return s},
k1(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.j5(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
k0(a,b,c,d){return A.ly(A.ls(a,b,c,d))},
bl(a,b){b.a=A.lX
b.b=A.lY
return b},
cT(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aG(null,null)
t.w=b
t.as=c
s=A.bl(a,t)
a.eC.set(c,s)
return s},
jZ(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.lF(a,b,s,c)
a.eC.set(s,t)
return t},
lF(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.bM(b))if(!(b===u.P||b===u.u))if(t!==6)s=t===7&&A.c7(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.aG(null,null)
r.w=6
r.x=b
r.as=c
return A.bl(a,r)},
jY(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.lD(a,b,s,c)
a.eC.set(s,t)
return t},
lD(a,b,c,d){var t,s
if(d){t=b.w
if(A.bM(b)||b===u.K)return b
else if(t===1)return A.cS(a,"jw",[b])
else if(b===u.P||b===u.u)return u.eH}s=new A.aG(null,null)
s.w=7
s.x=b
s.as=c
return A.bl(a,s)},
lG(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aG(null,null)
t.w=13
t.x=b
t.as=r
s=A.bl(a,t)
a.eC.set(r,s)
return s},
cR(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
lC(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
cS(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.cR(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aG(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bl(a,s)
a.eC.set(q,r)
return r},
j5(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.cR(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aG(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bl(a,p)
a.eC.set(r,o)
return o},
k_(a,b,c){var t,s,r="+"+(b+"("+A.cR(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aG(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bl(a,t)
a.eC.set(r,s)
return s},
jX(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.cR(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.cR(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.lC(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aG(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bl(a,q)
a.eC.set(s,p)
return p},
j6(a,b,c,d){var t,s=b.as+("<"+A.cR(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.lE(a,b,c,s,d)
a.eC.set(s,t)
return t},
lE(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.ii(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bm(a,b,s,0)
n=A.c5(a,c,s,0)
return A.j6(a,o,n,c!==n)}}m=new A.aG(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bl(a,m)},
ls(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
ly(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.lu(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.jT(a,s,m,l,!1)
else if(r===46)s=A.jT(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bH(a.u,a.e,l.pop()))
break
case 94:l.push(A.lG(a.u,l.pop()))
break
case 35:l.push(A.cT(a.u,5,"#"))
break
case 64:l.push(A.cT(a.u,2,"@"))
break
case 126:l.push(A.cT(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.lw(a,l)
break
case 38:A.lv(a,l)
break
case 63:q=a.u
l.push(A.jZ(q,A.bH(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.jY(q,A.bH(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.lt(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.jU(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.lz(a.u,a.e,p)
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
return A.bH(a.u,a.e,n)},
lu(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
jT(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.lK(t,p.x)[q]
if(o==null)A.aZ('No "'+q+'" in "'+A.lg(p)+'"')
d.push(A.cU(t,p,o))}else d.push(q)
return n},
lw(a,b){var t,s=a.u,r=A.jS(a,b),q=b.pop()
if(typeof q=="string")b.push(A.cS(s,q,r))
else{t=A.bH(s,a.e,q)
switch(t.w){case 11:b.push(A.j6(s,t,r,a.n))
break
default:b.push(A.j5(s,t,r))
break}}},
lt(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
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
s=A.bH(q,a.e,p)
r=new A.dK()
r.a=t
r.b=o
r.c=n
b.push(A.jX(q,s,r))
return
case-4:b.push(A.k_(q,b.pop(),t))
return
default:throw A.d(A.d2("Unexpected state under `()`: "+A.I(p)))}},
lv(a,b){var t=b.pop()
if(0===t){b.push(A.cT(a.u,1,"0&"))
return}if(1===t){b.push(A.cT(a.u,4,"1&"))
return}throw A.d(A.d2("Unexpected extended operation "+A.I(t)))},
jS(a,b){var t=b.splice(a.p)
A.jU(a.u,a.e,t)
a.p=b.pop()
return t},
bH(a,b,c){if(typeof c=="string")return A.cS(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.lx(a,b,c)}else return c},
jU(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bH(a,b,c[t])},
lz(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bH(a,b,c[t])},
lx(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.d(A.d2("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.d(A.d2("Bad index "+c+" for "+b.q(0)))},
kg(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.Z(a,b,null,c,null)
s.set(c,t)}return t},
Z(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.bM(d))return!0
t=b.w
if(t===4)return!0
if(A.bM(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.Z(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.u){if(r===7)return A.Z(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.K){if(t===7)return A.Z(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.Z(a,b.x,c,d,e))return!1
return A.Z(a,A.iZ(a,b),c,d,e)}if(t===6)return A.Z(a,q,c,d,e)&&A.Z(a,b.x,c,d,e)
if(r===7){if(A.Z(a,b,c,d.x,e))return!0
return A.Z(a,b,c,A.iZ(a,d),e)}if(r===6)return A.Z(a,b,c,q,e)||A.Z(a,b,c,d.x,e)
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
if(!A.Z(a,k,c,j,e)||!A.Z(a,j,e,k,c))return!1}return A.k7(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.k7(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.m2(a,b,c,d,e)}if(p&&r===10)return A.m7(a,b,c,d,e)
return!1},
k7(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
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
m2(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.cU(a,b,s[p])
return A.k3(a,q,null,c,d.y,e)}return A.k3(a,b.y,null,c,d.y,e)},
k3(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.Z(a,b[t],d,e[t],f))return!1
return!0},
m7(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.Z(a,s[t],c,r[t],e))return!1
return!0},
c7(a){var t=a.w,s=!0
if(!(a===u.P||a===u.u))if(!A.bM(a))if(t!==6)s=t===7&&A.c7(a.x)
return s},
bM(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
k2(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
ii(a){return a>0?new Array(a):v.typeUniverse.sEA},
aG:function aG(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dK:function dK(){this.c=this.b=this.a=null},
ie:function ie(a){this.a=a},
dJ:function dJ(){},
c3:function c3(a){this.a=a},
jW(a,b,c){return 0},
bb:function bb(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aX:function aX(a,b){this.a=a
this.$ti=b},
kV(a,b){return new A.cG(a.i("@<0>").C(b).i("cG<1,2>"))},
jR(a,b){var t=a[b]
return t===a?null:t},
j3(a,b,c){if(c==null)a[b]=a
else a[b]=c},
j2(){var t=Object.create(null)
A.j3(t,"<non-identifier-key>",t)
delete t["<non-identifier-key>"]
return t},
jD(a,b){return new A.b6(a.i("@<0>").C(b).i("b6<1,2>"))},
ar(a,b,c){return b.i("@<0>").C(c).i("jC<1,2>").a(A.ms(a,new A.b6(b.i("@<0>").C(c).i("b6<1,2>"))))},
j(a,b){return new A.b6(a.i("@<0>").C(b).i("b6<1,2>"))},
cm(a){return new A.aW(a.i("aW<0>"))},
bh(a){return new A.aW(a.i("aW<0>"))},
aF(a,b){return b.i("jE<0>").a(A.mt(a,new A.aW(b.i("aW<0>"))))},
j4(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
dO(a,b,c){var t=new A.a2(a,b,c.i("a2<0>"))
t.c=a.e
return t},
jz(a,b){var t=J.x(a)
if(t.k())return t.gl()
return null},
iU(a,b,c){var t=A.jD(b,c)
a.J(0,new A.fK(t,b,c))
return t},
dn(a,b,c){var t=A.jD(b,c)
t.t(0,a)
return t},
iV(a,b){var t,s=A.cm(b)
for(t=J.x(a);t.k();)s.p(0,b.a(t.gl()))
return s},
bU(a,b){var t=A.cm(b)
t.t(0,a)
return t},
l8(a,b){var t=u.c
return B.d.F(t.a(a),t.a(b))},
iW(a){var t,s
if(A.ji(a))return"{...}"
t=new A.bZ("")
try{s={}
B.a.p($.av,a)
t.a+="{"
s.a=!0
a.J(0,new A.fM(s,t))
t.a+="}"}finally{if(0>=$.av.length)return A.a($.av,-1)
$.av.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
l9(a){return 8},
lL(){throw A.d(A.aA("Cannot change an unmodifiable set"))},
cG:function cG(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
i4:function i4(a){this.a=a},
bE:function bE(a,b){this.a=a
this.$ti=b},
cH:function cH(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aW:function aW(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dN:function dN(a){this.a=a
this.b=null},
a2:function a2(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
fK:function fK(a,b,c){this.a=a
this.b=b
this.c=c},
B:function B(){},
G:function G(){},
fL:function fL(a){this.a=a},
fM:function fM(a,b){this.a=a
this.b=b},
cJ:function cJ(a,b){this.a=a
this.$ti=b},
cK:function cK(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cV:function cV(){},
bw:function bw(){},
bD:function bD(a,b){this.a=a
this.$ti=b},
cn:function cn(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
cI:function cI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
b8:function b8(){},
cQ:function cQ(){},
dP:function dP(){},
aV:function aV(a,b){this.a=a
this.$ti=b},
c4:function c4(){},
cW:function cW(){},
mc(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.jl(s)
r=A.db(String(t))
throw A.d(r)}r=A.ik(q)
return r},
ik(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dL(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.ik(a[t])
return a},
jB(a,b,c){return new A.ck(a,b)},
lR(a){return a.dQ()},
lq(a,b){return new A.i8(a,[],A.mn())},
lr(a,b,c){var t,s=new A.bZ(""),r=A.lq(s,b)
r.aL(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dL:function dL(a,b){this.a=a
this.b=b
this.c=null},
i7:function i7(a){this.a=a},
dM:function dM(a){this.a=a},
d5:function d5(){},
d7:function d7(){},
ck:function ck(a,b){this.a=a
this.b=b},
dm:function dm(a,b){this.a=a
this.b=b},
eX:function eX(){},
eZ:function eZ(a){this.b=a},
eY:function eY(a){this.a=a},
i9:function i9(){},
ia:function ia(a,b){this.a=a
this.b=b},
i8:function i8(a,b,c){this.c=a
this.a=b
this.b=c},
af(a,b,c,d){var t,s=c?J.iQ(a,d):J.jA(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
an(a,b,c){var t,s=A.f([],c.i("y<0>"))
for(t=J.x(a);t.k();)B.a.p(s,c.a(t.gl()))
if(b)return s
s.$flags=1
return s},
t(a,b){var t,s
if(Array.isArray(a))return A.f(a.slice(0),b.i("y<0>"))
t=A.f([],b.i("y<0>"))
for(s=J.x(a);s.k();)B.a.p(t,s.gl())
return t},
ao(a,b){var t=A.an(a,!1,b)
t.$flags=3
return t},
jK(a,b,c){var t=J.x(b)
if(!t.k())return a
if(c.length===0){do a+=A.I(t.gl())
while(t.k())}else{a+=A.I(t.gl())
while(t.k())a=a+c+A.I(t.gl())}return a},
d9(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.d(A.c9(b,"name","No enum value with that name"))},
da(a){if(typeof a=="number"||A.j9(a)||a==null)return J.be(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jI(a)},
d2(a){return new A.d1(a)},
z(a,b){return new A.b0(!1,null,b,a)},
c9(a,b,c){return new A.b0(!0,a,b,c)},
lc(a,b){return new A.cw(null,null,!0,a,b,"Value not in range")},
bj(a,b,c,d,e){return new A.cw(b,c,!0,a,d,"Invalid value")},
dA(a,b,c){if(0>a||a>c)throw A.d(A.bj(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.bj(b,a,c,"end",null))
return b}return c},
bW(a,b){if(a<0)throw A.d(A.bj(a,0,null,b,null))
return a},
eT(a,b,c,d,e){return new A.dd(b,!0,a,e,"Index out of range")},
jx(a,b,c){if(0>a||a>=b)throw A.d(A.eT(a,b,c,null,"index"))
return a},
aA(a){return new A.cB(a)},
jM(a){return new A.dG(a)},
bY(a){return new A.bC(a)},
P(a){return new A.d6(a)},
db(a){return new A.b3(a)},
kZ(a,b){if(a<=0)return new A.cf(b.i("cf<0>"))
if(!b.i("0(c)").b(A.ke()))throw A.d(A.z("Generator must be supplied or element type must allow integers","generator"))
return new A.cF(a,A.ke(),b.i("cF<0>"))},
l_(a,b,c){var t,s
if(A.ji(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.f([],u.s)
B.a.p($.av,a)
try{A.mb(a,t)}finally{if(0>=$.av.length)return A.a($.av,-1)
$.av.pop()}s=A.jK(b,u.U.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
eU(a,b,c){var t,s
if(A.ji(a))return b+"..."+c
t=new A.bZ(b)
B.a.p($.av,a)
try{s=t
s.a=A.jK(s.a,a,", ")}finally{if(0>=$.av.length)return A.a($.av,-1)
$.av.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
lo(a){return A.A(a)},
mb(a,b){var t,s,r,q,p,o,n,m=a.gn(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.I(m.gl())
B.a.p(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gl();++k
if(!m.k()){if(k<=4){B.a.p(b,A.I(q))
return}s=A.I(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gl();++k
for(;m.k();q=p,p=o){o=m.gl();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.p(b,"...")
return}}r=A.I(q)
s=A.I(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.p(b,n)
B.a.p(b,r)
B.a.p(b,s)},
jF(a,b,c,d,e){return new A.bp(a,b.i("@<0>").C(c).C(d).C(e).i("bp<1,2,3,4>"))},
cv(a,b,c,d){var t
if(B.i===c){t=J.as(a)
b=J.as(b)
return A.j0(A.bk(A.bk($.iK(),t),b))}if(B.i===d){t=J.as(a)
b=J.as(b)
c=J.as(c)
return A.j0(A.bk(A.bk(A.bk($.iK(),t),b),c))}t=J.as(a)
b=J.as(b)
c=J.as(c)
d=J.as(d)
d=A.j0(A.bk(A.bk(A.bk(A.bk($.iK(),t),b),c),d))
return d},
hT(a,b){return new A.aV(A.bU(a,b),b.i("aV<0>"))},
dI:function dI(){},
U:function U(){},
d1:function d1(a){this.a=a},
cA:function cA(){},
b0:function b0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cw:function cw(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dd:function dd(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cB:function cB(a){this.a=a},
dG:function dG(a){this.a=a},
bC:function bC(a){this.a=a},
d6:function d6(a){this.a=a},
cz:function cz(){},
i3:function i3(a){this.a=a},
b3:function b3(a){this.a=a},
i:function i(){},
cF:function cF(a,b,c){this.a=a
this.b=b
this.$ti=c},
E:function E(a,b,c){this.a=a
this.b=b
this.$ti=c},
by:function by(){},
n:function n(){},
bZ:function bZ(a){this.a=a},
cx(a,b){var t=a.a,s=b.a,r=a.b,q=b.b
return new A.m(Math.min(t,s),Math.min(r,q),Math.max(t,s),Math.max(r,q))},
hs(a,b,c){var t=a.a-c/2,s=a.b-b/2
return new A.m(t,s,t+c,s+b)},
b:function b(a,b){this.a=a
this.b=b},
ag:function ag(a,b){this.a=a
this.b=b},
m:function m(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d8(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=u.N,a4=A.t(a8,a3),a5=A.iV(a4,A.v(a4).c)
if(a5.a!==a4.length||B.a.I(a4,new A.ei()))throw A.d(A.z("Node IDs must be nonempty and unique.",a2))
t=u.b
s=A.f([],t)
for(r=J.x(a6),q=u.H;r.k();){p=r.gl()
o=p.a
n=p.b
m=p.c
l=p.d
k=p.e
j=p.f
i=A.an(p.r,!1,q)
i.$flags=3
s.push(new A.J(o,n,m,l,k,j,i))}h=A.bh(a3)
r=u.j
q=A.j(a3,r)
for(p=a4.length,g=0;o=a4.length,g<o;a4.length===p||(0,A.u)(a4),++g)q.j(0,a4[g],A.f([],t))
p=A.j(a3,r)
for(g=0;g<a4.length;a4.length===o||(0,A.u)(a4),++g)p.j(0,a4[g],A.f([],t))
for(t=s.length,g=0;g<s.length;s.length===t||(0,A.u)(s),++g){f=s[g]
if(B.a.I(f.r,new A.ej()))throw A.d(A.z("Invalid edge waypoint",a2))
o=f.a
if(o.length===0||!h.p(0,o))throw A.d(A.z("Edge IDs must be nonempty and unique: "+o,a2))
n=f.b
if(!a5.B(0,n)||!a5.B(0,f.c))throw A.d(A.z("Edge "+o+" refers to an unknown endpoint.",a2))
o=p.h(0,n)
o.toString
J.c8(o,f)
o=q.h(0,f.c)
o.toString
J.c8(o,f)}t=u.R
e=A.t(a7,t)
d=A.bh(a3)
c=A.bh(a3)
for(o=e.length,g=0;n=e.length,g<n;e.length===o||(0,A.u)(e),++g){b=e[g]
n=b.a
if(n.length===0||!d.p(0,n)||a5.B(0,n))throw A.d(A.z("Groups require unique IDs distinct from node IDs.",a2))
for(n=b.e.a,m=A.l(n),l=new A.a2(n,n.r,m.i("a2<1>")),l.c=n.e,m=m.c;l.k();){n=l.d
if(n==null)n=m.a(n)
if(!a5.B(0,n)||!c.p(0,n))throw A.d(A.z("Group membership must reference existing nodes in only one group.",a2))}}o=A.j(a3,t)
for(g=0;m=e.length,g<m;e.length===n||(0,A.u)(e),++g){a=e[g]
o.j(0,a.a,a)}for(g=0;g<e.length;e.length===m||(0,A.u)(e),++g){b=e[g]
a0=b.c
if(a0!=null&&!o.A(a0))throw A.d(A.z("Unknown parent group",a2))
a1=A.aF([b.a],a3)
while(a0!=null){if(!a1.p(0,a0))throw A.d(A.z("Cyclic group hierarchy",a2))
a0=o.h(0,a0).c}if(b.e.gm(0)===0&&!B.a.I(e,new A.ek(b)))throw A.d(A.z("Empty group",a2))}t=A.ao(e,t)
o=u.A
return new A.eh(A.ao(a4,a3),A.ao(s,u.p),t,A.ad(q.aq(0,new A.el(),o,o),a3,r),A.ad(p.aq(0,new A.em(),o,o),a3,r))},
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
eh:function eh(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ei:function ei(){},
ej:function ej(){},
ek:function ek(a){this.a=a},
el:function el(){},
em:function em(){},
es:function es(a){this.a=a},
et:function et(a){this.a=a},
en:function en(a,b){this.a=a
this.b=b},
eo:function eo(){},
ep:function ep(a,b){this.a=a
this.b=b},
eq:function eq(){},
er:function er(a,b){this.a=a
this.b=b},
cl(a,b,c,d,e,f){var t,s,r,q=u.A
q=A.j(q,q)
for(t=e.gu(),t=t.gn(t);t.k();){s=t.gl()
r=s.a
s=s.b
q.j(0,r,new A.ag(s.a,s.b))}q=new A.fH(a,A.ad(q,u.N,u.Y),c,b,f,d)
q.c6(a,b,c,d,e,f)
return q},
az(a,b,c,d,e,f){var t,s=u.N,r=u.z,q=A.ad(d,s,r),p=A.ad(e,s,u.H),o=A.hT(b,s)
s=A.ao(a,s)
t=A.t(d.gH(),r)
return new A.bv(c,p,B.a.T(t,A.l7(e,f),new A.fI(),r),q,o,s)},
l7(a,b){var t,s,r,q,p,o,n,m,l
if(a.gv(a))return B.at
for(t=a.gu(),t=t.gn(t),s=0,r=0,q=0,p=0;t.k();){o=t.gl()
n=o.b
o=b.h(0,o.a)
o.toString
m=n.a
if(!isFinite(m)||!isFinite(n.b))throw A.d(A.bY("Layout produced non-finite coordinates."))
s=Math.min(s,m)
l=n.b
r=Math.min(r,l)
q=Math.max(q,m+o.a)
p=Math.max(p,l+o.b)}return new A.m(s,r,q,p)},
aM:function aM(a,b){this.a=a
this.b=b},
bg:function bg(a,b,c){this.c=a
this.a=b
this.b=c},
fH:function fH(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bv:function bv(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fI:function fI(){},
a5:function a5(){},
eu:function eu(a,b){this.a=a
this.b=b},
aI:function aI(){},
e9:function e9(){},
bP:function bP(a,b){this.a=a
this.b=b},
ax:function ax(a,b){this.a=a
this.b=b},
fg:function fg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aJ:function aJ(a,b){this.a=a
this.b=b},
ea:function ea(){},
eg:function eg(a){this.a=a},
eb:function eb(a){this.a=a},
ee:function ee(a){this.a=a},
ef:function ef(a,b){this.a=a
this.b=b},
ec:function ec(a,b,c){this.a=a
this.b=b
this.c=c},
ed:function ed(a){this.a=a},
aK:function aK(a,b,c){this.a=a
this.b=b
this.c=c},
ev:function ev(){},
ez:function ez(a,b,c){this.a=a
this.b=b
this.c=c},
ex:function ex(){},
ey:function ey(){},
ew:function ew(a,b){this.a=a
this.b=b},
jN(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=J.a8(a),f=A.cx(g.gD(a).b,g.gD(a).b)
for(t=g.gn(a),s=B.z;t.k();){r=t.gl().b
f=f.an(A.cx(r,r))
s=new A.b(s.a+r.a,s.b+r.b)}q=s.bc(0,g.gm(a))
if(g.gm(a)<=8||b>=40||Math.max(f.c-f.a,f.d-f.b)<0.000001)return new A.cC(f,q,g.gm(a),a,null)
p=f.gU()
o=J.di(4,u.fN)
for(t=u.d2,n=0;n<4;++n)o[n]=A.f([],t)
for(t=g.gn(a),r=p.b,m=p.a;t.k();){l=t.gl()
k=l.b
j=k.a>=m?1:0
B.a.p(o[j+(k.b>=r?2:0)],l)}g=g.gm(a)
t=A.f([],u.gf)
for(r=b+1,i=0;i<4;++i){h=o[i]
if(B.a.gao(h))t.push(A.jN(h,r))}return new A.cC(f,q,g,null,t)},
eA:function eA(a){this.a=a
this.b=0},
cC:function cC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hd:function hd(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
he:function he(a,b){this.a=a
this.b=b},
aL:function aL(a,b){this.a=a
this.b=b},
eE:function eE(a){this.a=a},
eB:function eB(){},
eC:function eC(a){this.a=a},
eD:function eD(a){this.a=a},
aN:function aN(a,b,c){this.a=a
this.b=b
this.c=c},
eN:function eN(a){this.a=a},
eM:function eM(a){this.a=a},
eO:function eO(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eP:function eP(a,b){this.a=a
this.b=b},
eQ:function eQ(a){this.a=a},
eR:function eR(a){this.a=a},
eS:function eS(a){this.a=a},
l4(a,b,c,d,e,f){var t,s,r,q,p=c.length,o=u.L,n=J.di(p,o)
for(t=u.Z,s=0;s<p;++s)n[s]=A.f([],t)
r=J.di(p,o)
for(q=0;q<p;++q)r[q]=A.f([],t)
o=new A.f0(e,c,a,f,n,r,B.ak,new Int32Array(p))
o.c5(a,b,c,d,e,f)
return o},
f0:function f0(a,b,c,d,e,f,g,h){var _=this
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
f2:function f2(a,b){this.a=a
this.b=b},
f1:function f1(a,b,c){this.a=a
this.b=b
this.c=c},
bu:function bu(a,b){this.a=a
this.b=b},
aD:function aD(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
f4:function f4(a){this.a=a},
f5:function f5(){},
f6:function f6(){},
f7:function f7(a){this.a=a},
fa:function fa(a){this.a=a},
fb:function fb(a){this.a=a},
f8:function f8(a){this.a=a},
f9:function f9(a){this.a=a},
f3:function f3(a){this.a=a},
fc:function fc(a,b){this.a=a
this.b=b},
fd:function fd(){},
fe:function fe(a){this.a=a},
ff:function ff(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aQ:function aQ(a){this.a=a},
hi:function hi(){},
hj:function hj(a){this.a=a},
hk:function hk(a){this.a=a},
hl:function hl(a){this.a=a},
hm:function hm(){},
hh:function hh(a){this.a=a},
hn:function hn(){},
ho:function ho(a){this.a=a},
hq:function hq(){},
hr:function hr(){},
hp:function hp(a,b){this.a=a
this.b=b},
aR:function aR(a,b,c){this.a=a
this.b=b
this.c=c},
ht:function ht(a,b,c){this.a=a
this.b=b
this.c=c},
aS:function aS(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hy:function hy(){},
hv:function hv(a,b){this.a=a
this.b=b},
hw:function hw(a,b){this.a=a
this.b=b},
hx:function hx(){},
hF:function hF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hG:function hG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hz:function hz(a){this.a=a},
hA:function hA(a){this.a=a},
hB:function hB(){},
hC:function hC(a){this.a=a},
hD:function hD(){},
hE:function hE(a,b){this.a=a
this.b=b},
hu:function hu(a,b){this.a=a
this.b=b},
ld(a,b,c,d,e,f){var t,s,r,q,p,o=u.N,n=A.ad(f,o,u.W),m=u.A
m=A.j(m,m)
for(t=new A.V(d,A.l(d).i("V<1,2>")).gn(0),s=u.Y;t.k();){r=t.d
q=r.a
p=A.an(r.b,!1,s)
p.$flags=3
m.j(0,q,p)}return new A.aT(a,b,e,n,A.ad(m,o,u.dx),c)},
bz:function bz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hR:function hR(){},
bX:function bX(a,b){this.a=a
this.b=b},
aT:function aT(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hI:function hI(){},
hN:function hN(a,b){this.a=a
this.b=b},
hO:function hO(a,b){this.a=a
this.b=b},
hJ:function hJ(){},
hK:function hK(){},
hL:function hL(a){this.a=a},
hM:function hM(a,b,c){this.a=a
this.b=b
this.c=c},
aU:function aU(a){this.a=a},
hU:function hU(){},
hV:function hV(){},
hW:function hW(a){this.a=a},
hX:function hX(a){this.a=a},
hY:function hY(a){this.a=a},
mI(b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c8.gE(),b5=A.t(b4,A.l(b4).i("i.E"))
B.a.Z(b5)
b4=u.N
t=A.j(b4,u.cC)
for(s=b5.length,r=0;q=b5.length,r<q;b5.length===s||(0,A.u)(b5),++r){p=b5[r]
q=c6.h(0,p)
q.toString
o=c7.h(0,p)
o.toString
t.j(0,p,b6.d0(b7,c4.gaK(),b8,c5,c2,q,o))}s=u.i
o=A.j(b4,s)
for(n=u.H,r=0;r<b5.length;b5.length===q||(0,A.u)(b5),++r){p=b5[r]
m=A.t(t.h(0,p).a,n)
B.a.t(m,t.h(0,p).b)
o.j(0,p,m)}q=u.g
l=A.f([],q)
for(k=0;k<o.h(0,B.a.gD(b5)).length;++k){m=o.h(0,B.a.gD(b5))
if(!(k<m.length))return A.a(m,k)
j=m[k]
if(!B.a.O(b5,new A.iF(o,k,j)))break
B.a.p(l,j)}i=c1===B.c||c1===B.e
if(l.length!==0)h=B.a.gP(l)
else{g=c8.gH().O(0,new A.iG(i,c2))
m=c4.gaK()
f=m*(g?-1:1)
e=c2.a8(0,i?new A.b(0,f):new A.b(f,0))
m=c2.a
d=e.a-m
c=c2.b
b=e.b-c
a=1
for(;;){if(!(a>=0.00390625)){h=c2
break}j=new A.b(m+d*a,c+b*a)
if(B.a.O(b5,new A.iH(c2,j,b9,t))){h=j
break}a/=2}}m=A.hs(c2,0,0)
d=A.hs(h,0,0)
c=u.z
b=A.t(b9,c)
B.a.t(b,t.h(0,B.a.gD(b5)).c)
a0=l.length
a0=a0===0?B.f:A.j_(l,0,A.jc(a0-1,"count",u.S),n).ai(0)
a1=c2.N(0,h)?A.f([c2,h],q):c4.a5(new A.al(m,d,c1,!1,!1,0,0,1,0,1,c2,h,b,c0,a0)).a
m=A.j(b4,u.k)
for(d=b5.length,b=h.a,a0=h.b,a2=b+0,a3=a0+0,r=0;r<b5.length;b5.length===d||(0,A.u)(b5),++r){p=b5[r]
a4=c8.h(0,p)
a4.toString
a5=c7.h(0,p)
a6=A.t(b9,c)
B.a.t(a6,t.h(0,p).c)
a7=o.h(0,p)
a7.toString
a8=l.length
a9=A.v(a7)
b0=new A.a1(a7,a8,b3,a9.i("a1<1>"))
b0.a9(a7,a8,b3,a9.c)
b0=b0.ai(0)
a7=A.t(c0,s)
a7.push(a1)
m.j(0,p,new A.al(new A.m(b,a0,a2,a3),a4,c1,!1,!1,0,0,1,0,1,h,a5,a6,a7,b0))}b1=c4.av(m)
o=A.j(b4,s)
for(m=b5.length,r=0;r<b5.length;b5.length===m||(0,A.u)(b5),++r){p=b5[r]
d=A.t(a1,n)
c=b1.h(0,p).a
b=A.v(c)
a0=new A.a1(c,1,b3,b.i("a1<1>"))
a0.a9(c,1,b3,b.c)
B.a.t(d,a0)
o.j(0,p,d)}b2=B.a.O(b5,new A.iI(b1,o,b9,t))
t=A.f([h,h],q)
s=A.j(b4,s)
for(b4=b5.length,r=0;r<b5.length;b5.length===b4||(0,A.u)(b5),++r){p=b5[r]
s.j(0,p,b1.h(0,p).a)}return A.iO(b2,s,t,o,a1)},
iF:function iF(a,b,c){this.a=a
this.b=b
this.c=c},
iG:function iG(a,b){this.a=a
this.b=b},
iH:function iH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iI:function iI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iN:function iN(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
iO(a,b,c,d,e){var t,s,r,q,p,o,n=u.H,m=A.ao(e,n),l=A.ao(c,n),k=u.A,j=A.j(k,k)
for(t=new A.V(b,A.l(b).i("V<1,2>")).gn(0);t.k();){s=t.d
r=s.a
q=A.an(s.b,!1,n)
q.$flags=3
j.j(0,r,q)}t=u.N
r=u.i
j=A.ad(j,t,r)
k=A.j(k,k)
for(p=new A.V(d,A.l(d).i("V<1,2>")).gn(0);p.k();){s=p.d
o=s.a
q=A.an(s.b,!1,n)
q.$flags=3
k.j(0,o,q)}return new A.dU(m,l,j,A.ad(k,t,r),a)},
dU:function dU(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dV:function dV(a,b){this.a=a
this.b=b},
dX:function dX(a,b){this.a=a
this.b=b},
e1:function e1(a){this.a=a},
e6:function e6(a){this.a=a},
dY:function dY(a){this.a=a},
e_:function e_(a){this.a=a},
e2:function e2(a){this.a=a},
e5:function e5(a){this.a=a},
e3:function e3(a){this.a=a},
e0:function e0(a){this.a=a},
dW:function dW(a){this.a=a},
e4:function e4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dZ:function dZ(a){this.a=a},
ja(a){var t,s,r,q=a.a
if(q.a===0)return A.bs(B.p)
t=a.gD(0).at
for(q=new A.aa(q,q.r,q.e,a.$ti.i("aa<1>")),s=J.a8(t);q.k();){r=q.d.at
if(r!==t)r=J.kG(r)||s.gao(t)
else r=!1
if(r)return null}return t instanceof A.ay?t:A.bs(t)},
lb(a,b,c){var t,s,r,q,p=a.c,o=p===B.c||p===B.e,n=o?c.a-b.a:c.b-b.b
if(n===0)return new A.S(b,c)
p=new A.fP(o)
t=new A.fQ(o)
s=new A.fO(a)
if(a.w===1){r=p.$1(a.a)
if(typeof r!=="number")return A.aY(r)
r=Math.abs(n)<=r}else r=!1
if(r){q=t.$2(b,c)
if(s.$2(q,c))return new A.S(q,c)}if(a.y===1){p=p.$1(a.b)
if(typeof p!=="number")return A.aY(p)
p=Math.abs(n)<=p}else p=!1
if(p){q=t.$2(c,b)
if(s.$2(b,q))return new A.S(b,q)}return new A.S(b,c)},
fV(a,b){var t,s,r,q=a.length
for(t=q,s=0;s<t;){r=s+t>>>1
if(!(r<q))return A.a(a,r)
if(a[r]<b)s=r+1
else t=r}return s},
jG(a,b,c){var t,s,r=A.f([],u.n)
for(t=J.x(a);t.k();){s=t.gl()
if(c){if(b>s.b&&b<s.d){B.a.p(r,s.a)
B.a.p(r,s.c)}}else if(b>s.a&&b<s.c){B.a.p(r,s.b)
B.a.p(r,s.d)}}return new Float64Array(A.cY(r))},
jV(){var t,s,r,q=new Float64Array(192)
B.h.bR(q,0,192,1/0)
t=new Float64Array(192)
s=new Uint8Array(192)
r=new Float64Array(128)
B.h.bR(r,0,128,0/0)
return new A.bJ(q,t,s,r)},
lA(){return A.jV()},
jO(a,b){var t=new A.cD(b)
t.c7(a,b)
return t},
jP(a,b,c){var t,s,r,q=a.length,p=q>>>2
for(t=0;t<p;){s=t+p>>>1
r=s*4+b
if(!(r<q))return A.a(a,r)
if(a[r]<c)t=s+1
else p=s}return t*4},
im(a,b){var t
switch(b.a){case 0:t=a.gcG()
break
case 1:t=a.gbL()
break
case 2:t=a.gd6()
break
case 3:t=a.gcD()
break
default:t=null}return t},
cZ(a,b,c,d){var t,s,r=c?a.r:a.x,q=c?a.w:a.y,p=d?(r+1)/(q+1):0.5,o=a.c,n=o===B.c||o===B.e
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
d_(a,b,c,d){var t,s,r,q,p,o
if(b.gv(0)){t=d?1:-1
return c===B.c||c===B.e?new A.b(0,t):new A.b(t,0)}s=a.a
r=a.b
q=[Math.abs(s-b.a),Math.abs(s-b.c),Math.abs(r-b.b),Math.abs(r-b.d)]
for(p=0,o=1;o<4;++o){s=q[o]
if(!(p>=0&&p<4))return A.a(q,p)
if(s<q[p])p=o}s=[B.as,B.ar,B.aq,B.ap]
if(!(p>=0&&p<4))return A.a(s,p)
return s[p]},
b7:function b7(a,b){this.a=a
this.b=b},
al:function al(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
dE:function dE(a){this.a=a},
bV:function bV(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
h7:function h7(){},
h9:function h9(a){this.a=a},
ha:function ha(a){this.a=a},
h8:function h8(){},
fT:function fT(){},
fU:function fU(){},
fS:function fS(a){this.a=a},
fP:function fP(a){this.a=a},
fQ:function fQ(a){this.a=a},
fO:function fO(a){this.a=a},
hb:function hb(){},
hc:function hc(){},
h_:function h_(a,b){this.a=a
this.b=b},
fY:function fY(a){this.a=a},
fW:function fW(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
fX:function fX(a,b){this.a=a
this.b=b},
fZ:function fZ(a){this.a=a},
h6:function h6(a){this.a=a},
h2:function h2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h3:function h3(a,b,c){this.a=a
this.b=b
this.c=c},
h4:function h4(){},
h5:function h5(){},
h1:function h1(a,b,c){this.a=a
this.b=b
this.c=c},
h0:function h0(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
fR:function fR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
id:function id(a,b){this.a=a
this.b=b},
bJ:function bJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ib:function ib(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
bI:function bI(a){this.a=a
this.b=!1},
cD:function cD(a){var _=this
_.a=a
_.d=_.c=_.b=$},
i1:function i1(a){this.a=a},
i2:function i2(a,b){this.a=a
this.b=b},
i0:function i0(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
mG(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a7.a<2)return null
t=A.l(a7)
s=t.i("C<2>")
r=u.V
q=s.i("h(i.E)")
p=s.i("i.E")
o=A.aP(new A.C(a7,s),q.a(new A.iA()),p,r).V(0,B.C)
n=A.aP(new A.C(a7,s),q.a(new A.iB()),p,r).V(0,B.o)
if(n<=o)return null
m=Math.min(a6,(n-o)/2)
l=(o+n)/2
for(s=A.aF([m,m/2,0],r),s=A.dO(s,s.r,s.$ti.c),t=t.i("au<1,2>"),q=u.g,p=u.N,k=u.i,j=u.n,i=s.$ti.c;s.k();){h=s.d
if(h==null)h=i.a(h)
g=o+h
f=n-h
e=A.aF([l,g,f],r)
for(d=a8.length,c=0;c<a8.length;a8.length===d||(0,A.u)(a8),++c){b=a8[c]
e.t(0,A.f([b.a-h,b.c+h],j))}h=e.$ti
d=h.i("F<1>")
a=A.t(new A.F(e,h.i("p(1)").a(new A.iC(g,f)),d),d.i("i.E"))
B.a.M(a,new A.iD(l))
for(h=a.length,c=0;c<a.length;a.length===h||(0,A.u)(a),++c){a0=a[c]
d=A.j(p,k)
for(a1=new A.au(a7,a7.r,a7.e,t);a1.k();){a2=a1.d
a3=a2.a
a4=a2.b
a5=a4.a
a4=a4.b
d.j(0,a3,A.f([a5,new A.b(a0,a5.b),new A.b(a0,a4.b),a4],q))}if(new A.C(d,d.$ti.i("C<2>")).O(0,new A.iE(a8)))return d}}return null},
iA:function iA(){},
iB:function iB(){},
iC:function iC(a,b){this.a=a
this.b=b},
iD:function iD(a){this.a=a},
iE:function iE(a){this.a=a},
dc:function dc(a,b,c){this.a=a
this.b=b
this.c=c},
eF:function eF(a,b){this.a=a
this.b=b},
eG:function eG(a,b){this.a=a
this.b=b},
eH:function eH(a){this.a=a},
eI:function eI(a,b){this.a=a
this.b=b},
eJ:function eJ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eL:function eL(){},
eK:function eK(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bs(a){var t=A.f([],u.t),s=A.f([],u.B)
t=new A.ay(null,0,0,0,t,s,new Float64Array(32))
J.kE(u.x.a(a),t.gb1(t))
return t},
iT(a){var t=A.f([],u.t),s=A.f([],u.B),r=new Float64Array(32)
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
f_:function f_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dx:function dx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hf:function hf(a){this.a=a},
hg:function hg(a){this.a=a},
aw(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=J.a8(a0)
if(a.I(a0,new A.iy()))return!1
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
d=new A.iz(f)
if(d.$4(q,p,g.a,e)&&d.$4(m,l,g.b,g.d)&&f.a<f.b)return!1}}return!0},
iy:function iy(){},
iz:function iz(a){this.a=a},
il(a){var t,s,r,q,p,o,n,m,l=A.f([],u.g)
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
lh(a){var t=new A.bA(A.il(a))
t.aC(a)
return t},
hH:function hH(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bA:function bA(a){var _=this
_.a=a
_.c=_.b=1/0
_.e=_.d=-1/0
_.r=_.f=0},
mE(){return A.mK()},
mK(){var t,s=A.dQ(v.G.self),r=new A.iJ()
if(typeof r=="function")A.aZ(A.z("Attempting to rewrap a JS function.",null))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.lQ,r)
t[$.jm()]=r
s.onmessage=t},
iJ:function iJ(){},
l6(){var t=new A.fh(A.j(u.N,u.h1))
t.a_(new A.R("reflected",new A.fj(t),new A.fk(t),u.gF),u.aA)
t.a_(new A.R("tree",new A.fl(),new A.fw(),u.gD),u.g2)
t.a_(new A.R("layered",new A.fy(),new A.fz(),u.g9),u.dU)
t.a_(new A.R("circular",new A.fA(),new A.fB(),u.ea),u.bA)
t.a_(new A.R("radial",new A.fC(),new A.fD(),u.h8),u.c5)
t.a_(new A.R("force",new A.fE(),new A.fm(),u.bd),u.cz)
t.a_(new A.R("family",new A.fn(),new A.fo(),u.cy),u.gV)
t.a_(new A.R("grouped",new A.fp(t),new A.fq(t),u.ar),u.aH)
t.a_(new A.R("constrained",new A.fr(t,new A.fi()),new A.fs(t,new A.fF()),u.fb),u.fS)
t.a_(new A.R("routing",new A.ft(t),new A.fu(t),u.bq),u.bk)
t.a_(new A.R("regional",new A.fv(t),new A.fx(t),u.fT),u.bf)
return t},
R:function R(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
fh:function fh(a){this.a=a},
fG:function fG(a){this.a=a},
fj:function fj(a){this.a=a},
fk:function fk(a){this.a=a},
fl:function fl(){},
fw:function fw(){},
fy:function fy(){},
fz:function fz(){},
fA:function fA(){},
fB:function fB(){},
fC:function fC(){},
fD:function fD(){},
fE:function fE(){},
fm:function fm(){},
fn:function fn(){},
fo:function fo(){},
fp:function fp(a){this.a=a},
fq:function fq(a){this.a=a},
fi:function fi(){},
fF:function fF(){},
fr:function fr(a,b){this.a=a
this.b=b},
fs:function fs(a,b){this.a=a
this.b=b},
ft:function ft(a){this.a=a},
fu:function fu(a){this.a=a},
fv:function fv(a){this.a=a},
fx:function fx(a){this.a=a},
le(a){u.H.a(a)
return A.f([a.a,a.b],u.n)},
hP(a){var t=J.N(a),s=A.D(t.h(a,0))
t=A.D(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.d(B.a8)
return new A.b(s,t)},
iX(a){var t,s=J.N(a),r=A.D(s.h(a,0)),q=A.D(s.h(a,1)),p=A.D(s.h(a,2))
s=A.D(s.h(a,3))
t=new A.m(r,q,p,s)
if(!t.gbU(0)||p-r<0||s-q<0)throw A.d(B.a7)
return t},
iY(a){var t,s,r,q,p,o,n,m,l,k="distributePorts",j="clearance",i="feedbackSide",h=new A.hQ(a)
switch(a.h(0,"type")){case"straight":return new A.dE(A.bK(a.h(0,k)))
case"polyline":return new A.dx(h.$1(j),A.A(a.h(0,"maxVertices")),A.A(a.h(0,"maxVisibilityTests")),u.fu.a(A.iY(u.f.a(a.h(0,"fallback")))))
case"orthogonal":t=h.$1(j)
s=A.A(a.h(0,"searchLimit"))
r=h.$1("bendPenalty")
q=h.$1("crossingPenalty")
p=h.$1("contactPenalty")
o=h.$1("overlapPenalty")
n=h.$1("edgeSeparation")
m=h.$1("parallelSpacing")
h=h.$1("loopExtent")
l=a.h(0,i)==null?null:A.d9(B.L,A.r(a.h(0,i)),u.f0)
return new A.bV(t,s,r,q,o,n,p,m,h,l,A.d9(B.L,A.r(a.h(0,"selfLoopSide")),u.f0),A.bK(a.h(0,k)),A.bK(a.h(0,"coordinateSharedPorts")),A.A(a.h(0,"optimizationPasses")),A.A(a.h(0,"optimizationBudget")),A.A(a.h(0,"optimizationEdgeLimit")),A.A(a.h(0,"optimizationSegmentLimit")))
default:throw A.d(A.db("Unknown worker router "+A.I(a.h(0,"type"))))}},
lf(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2="sourcePort",b3="targetPort"
if(!J.a0(b4.h(0,"version"),1)||!J.a0(b4.h(0,"operation"),"routing"))throw A.d(B.a5)
t=A.f([],u.fn)
for(s=u.U,r=J.x(s.a(b4.h(0,"obstacleSets"))),q=u.T;r.k();){p=r.gl()
o=A.f([],q)
for(n=J.x(s.a(p));n.k();)o.push(A.iX(n.gl()))
t.push(o)}r=u.N
m=A.j(r,u.k)
for(q=u.f,o=q.a(b4.h(0,"requests")).gu(),o=o.gn(o),n=u.g,l=u.t,k=u.e;o.k();){j=o.gl()
i=q.a(j.b)
j=A.r(j.a)
h=A.iX(i.h(0,"source"))
g=A.iX(i.h(0,"target"))
f=A.d9(B.r,A.r(i.h(0,"orientation")),k)
e=A.bK(i.h(0,"selfLoop"))
d=A.bK(i.h(0,"feedback"))
c=A.A(i.h(0,"parallelIndex"))
b=A.A(i.h(0,"sourceIndex"))
a=A.A(i.h(0,"sourceCount"))
a0=A.A(i.h(0,"targetIndex"))
a1=A.A(i.h(0,"targetCount"))
a2=i.h(0,b2)==null?null:A.hP(i.h(0,b2))
a3=i.h(0,b3)==null?null:A.hP(i.h(0,b3))
a4=A.A(i.h(0,"obstacles"))
if(!(a4>=0&&a4<t.length))return A.a(t,a4)
a4=t[a4]
a5=A.f([],l)
for(a6=J.x(s.a(i.h(0,"occupiedRoutes")));a6.k();){a7=a6.gl()
a8=A.f([],n)
for(a9=J.x(s.a(a7));a9.k();)a8.push(A.hP(a9.gl()))
a5.push(a8)}a6=A.f([],n)
for(a8=J.x(s.a(i.h(0,"waypoints")));a8.k();)a6.push(A.hP(a8.gl()))
m.j(0,j,new A.al(h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6))}b0=A.iY(q.a(b4.h(0,"router"))).av(m)
t=A.j(r,u.h6)
for(s=new A.V(b0,A.l(b0).i("V<1,2>")).gn(0),q=u.K;s.k();){b1=s.d
o=b1.a
n=b1.b
l=n.a
k=A.v(l)
j=k.i("O<1,k<h>>")
l=A.t(new A.O(l,k.i("k<h>(1)").a(A.mJ()),j),j.i("q.E"))
t.j(0,o,A.ar(["points",l,"avoidedObstacles",n.b],r,q))}return A.ar(["version",1,"operation","routing","routes",t],r,u.X)},
hQ:function hQ(a){this.a=a},
iP(a,b,c){var t=a.BYTES_PER_ELEMENT,s=(A.dA(b,c,B.b.ak(a.byteLength,t))-b)*t
if(B.b.R(s,8)!==0)throw A.d(A.z("The number of bytes to view must be a multiple of 8",null))
return J.kD(B.h.gcE(a),a.byteOffset+b*t,B.b.S(s,8))},
ko(a){return v.mangledGlobalNames[a]},
lQ(a,b,c){u.a.a(a)
if(A.A(c)>=1)return a.$1(b)
return a.$0()},
kk(a,b,c){A.je(c,u.o,"T","min")
return Math.min(c.a(a),c.a(b))},
kj(a,b,c){A.je(c,u.o,"T","max")
return Math.max(c.a(a),c.a(b))},
kL(a){u.H.a(a)
return A.f([a.a,a.b],u.n)},
iM(a){var t=J.N(a),s=A.D(t.h(a,0))
t=A.D(t.h(a,1))
if(!(isFinite(s)&&isFinite(t)))throw A.d(B.a3)
return new A.b(s,t)},
dT(a){var t,s=J.N(a),r=A.D(s.h(a,0)),q=A.D(s.h(a,1)),p=A.D(s.h(a,2))
s=A.D(s.h(a,3))
t=new A.m(r,q,p,s)
if(!t.gbU(0)||p-r<0||s-q<0)throw A.d(B.a4)
return t},
kK(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(!J.a0(a6.h(0,"version"),1)||!J.a0(a6.h(0,"operation"),"branch"))throw A.d(B.a6)
t=a6.h(0,"boundary")
s=A.r(a6.h(0,"source"))
r=u.f
q=u.N
p=A.iU(r.a(a6.h(0,"targetIds")),q,q)
o=A.iM(a6.h(0,"origin"))
n=A.dT(a6.h(0,"parent"))
m=u.z
l=A.j(q,m)
for(k=r.a(a6.h(0,"targets")).gu(),k=k.gn(k);k.k();){j=k.gl()
l.j(0,A.r(j.a),A.dT(j.b))}k=u.H
j=A.j(q,k)
for(i=r.a(a6.h(0,"ports")).gu(),i=i.gn(i);i.k();){h=i.gl()
j.j(0,A.r(h.a),A.iM(h.b))}i=A.f([],u.T)
for(h=u.U,g=J.x(h.a(a6.h(0,"obstacles")));g.k();)i.push(A.dT(g.gl()))
g=A.f([],u.t)
for(f=J.x(h.a(a6.h(0,"occupied"))),e=u.g;f.k();){d=f.gl()
c=A.f([],e)
for(b=J.x(h.a(d));b.k();)c.push(A.iM(b.gl()))
g.push(c)}f=A.d9(B.r,A.r(a6.h(0,"orientation")),u.e)
if(t==null)e=null
else{e=J.N(t)
e=new A.eF(A.D(e.h(t,0)),A.D(e.h(t,1)))}c=A.f([],u.l)
for(b=J.x(h.a(a6.h(0,"groups"))),a=u.h;b.k();){a0=b.gl()
a1=J.N(a0)
a2=A.r(a1.h(a0,"id"))
a3=A.cX(a1.h(a0,"parent"))
a1=A.an(h.a(a1.h(a0,"members")),!0,q)
a4=A.cm(q)
a4.t(0,a1)
c.push(new A.a4(a2,"",a3,!1,new A.aV(a4,a)))}h=A.j(q,m)
for(b=r.a(a6.h(0,"bounds")).gu(),b=b.gn(b);b.k();){a=b.gl()
h.j(0,A.r(a.a),A.dT(a.b))}p=A.ad(p,q,q)
l=A.ad(l,q,m)
k=A.ad(j,q,k)
c=A.ao(c,u.R)
m=A.ad(h,q,m)
r=A.iY(r.a(a6.h(0,"router")))
h=A.D(a6.h(0,"clearance"))
j=A.ij(a6.h(0,"fraction"))
if(j==null)j=null
a5=e!=null&&c.length!==0?A.mI(e,m,c,i,g,f,o,n,r,s,p,k,l):new A.dV(h,j).bW(i,g,f,o,n,r,k,l)
s=a5.a
r=A.v(s)
p=r.i("O<1,k<h>>")
s=A.t(new A.O(s,r.i("k<h>(1)").a(A.io()),p),p.i("q.E"))
r=a5.b
p=A.v(r)
o=p.i("O<1,k<h>>")
r=A.t(new A.O(r,p.i("k<h>(1)").a(A.io()),o),o.i("q.E"))
p=u.I
o=A.j(q,p)
for(n=a5.c.gu(),n=n.gn(n),m=u.r;n.k();){l=n.gl()
k=l.a
l=J.b_(l.b,A.io(),m)
l=A.t(l,l.$ti.i("q.E"))
o.j(0,k,l)}p=A.j(q,p)
for(n=a5.d.gu(),n=n.gn(n);n.k();){l=n.gl()
k=l.a
l=J.b_(l.b,A.io(),m)
l=A.t(l,l.$ti.i("q.E"))
p.j(0,k,l)}return A.ar(["version",1,"stem",s,"bus",r,"branches",o,"paths",p,"avoided",a5.e],q,u.X)},
mr(a){var t,s=a.h(0,"operation")
A:{if(s==null||"layout"===s){t=A.l5(a)
break A}if("routing"===s){t=A.lf(a)
break A}if("branch"===s){t=A.kK(a)
break A}t=A.aZ(A.db("Unknown geometry operation "+A.I(s)))}return t},
l5(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!J.a0(a.h(0,"version"),1))throw A.d(A.db("Unsupported layout protocol"))
t=u.U
s=u.N
r=A.an(t.a(a.h(0,"nodes")),!0,s)
q=A.f([],u.b)
for(p=J.x(t.a(a.h(0,"edges")));p.k();){o=p.gl()
n=J.N(o)
q.push(new A.J(A.r(n.h(o,0)),A.r(n.h(o,1)),A.r(n.h(o,2)),null,null,null,B.f))}p=A.f([],u.l)
for(n=J.x(t.a(a.h(0,"groups"))),m=u.h;n.k();){l=n.gl()
k=J.N(l)
j=A.r(k.h(l,"id"))
i=A.cX(k.h(l,"parent"))
k=A.an(t.a(k.h(l,"members")),!0,s)
h=A.cm(s)
h.t(0,k)
p.push(new A.a4(j,"",i,!1,new A.aV(h,m)))}g=A.d8(q,p,r)
t=A.j(s,u.Y)
for(r=u.f,q=r.a(a.h(0,"sizes")).gu(),q=q.gn(q);q.k();){p=q.gl()
n=A.r(p.a)
p=p.b
m=J.N(p)
t.j(0,n,new A.ag(A.D(m.h(p,0)),A.D(m.h(p,1))))}r=r.a(a.h(0,"algorithm"))
r=$.kr().aa(r)
q=A.A(a.h(0,"orientation"))
if(!(q>=0&&q<4))return A.a(B.r,q)
q=B.r[q]
p=A.D(a.h(0,"spacing"))
n=A.D(a.h(0,"runSpacing"))
m=A.cX(a.h(0,"levelAlignment"))
if(m==null)m="center"
f=r.ac(A.cl(g,A.d9(B.ai,m,u.ej),q,n,t,p))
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
A.iR.prototype={}
J.dg.prototype={
N(a,b){return a===b},
gK(a){return A.dy(a)},
q(a){return"Instance of '"+A.dz(a)+"'"},
gL(a){return A.bd(A.j8(this))}}
J.dj.prototype={
q(a){return String(a)},
gK(a){return a?519018:218159},
gL(a){return A.bd(u.y)},
$iM:1,
$ip:1}
J.ci.prototype={
N(a,b){return null==b},
q(a){return"null"},
gK(a){return 0},
$iM:1}
J.cj.prototype={$iW:1}
J.bf.prototype={
gK(a){return 0},
q(a){return String(a)}}
J.dw.prototype={}
J.c_.prototype={}
J.b5.prototype={
q(a){var t=a[$.kq()]
if(t==null)t=a[$.jm()]
if(t==null)return this.c4(a)
return"JavaScript function for "+J.be(t)},
$ib4:1}
J.bS.prototype={
gK(a){return 0},
q(a){return String(a)}}
J.bT.prototype={
gK(a){return 0},
q(a){return String(a)}}
J.y.prototype={
p(a,b){A.v(a).c.a(b)
a.$flags&1&&A.H(a,29)
a.push(b)},
co(a,b,c){var t,s,r,q,p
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
if(Array.isArray(b)){this.c8(a,b)
return}for(t=J.x(b);t.k();)a.push(t.gl())},
c8(a,b){var t,s
u.gn.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.d(A.P(a))
for(s=0;s<t;++s)a.push(b[s])},
cH(a){a.$flags&1&&A.H(a,"clear","clear")
a.length=0},
J(a,b){var t,s
A.v(a).i("~(1)").a(b)
t=a.length
for(s=0;s<t;++s){b.$1(a[s])
if(a.length!==t)throw A.d(A.P(a))}},
a3(a,b,c){var t=A.v(a)
return new A.O(a,t.C(c).i("1(2)").a(b),t.i("@<1>").C(c).i("O<1,2>"))},
ap(a,b){var t,s=A.af(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.j(s,t,A.I(a[t]))
return s.join(b)},
d4(a,b){return A.j_(a,0,A.jc(b,"count",u.S),A.v(a).c)},
V(a,b){var t,s,r
A.v(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.d(A.am())
if(0>=t)return A.a(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.d(A.P(a))}return s},
T(a,b,c,d){var t,s,r
d.a(b)
A.v(a).C(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.d(A.P(a))}return s},
cR(a,b,c){var t,s,r,q=A.v(a)
q.i("p(1)").a(b)
q.i("1()?").a(c)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.d(A.P(a))}q=c.$0()
return q},
G(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gD(a){if(a.length>0)return a[0]
throw A.d(A.am())},
gP(a){var t=a.length
if(t>0)return a[t-1]
throw A.d(A.am())},
gc3(a){var t=a.length
if(t===1){if(0>=t)return A.a(a,0)
return a[0]}if(t===0)throw A.d(A.am())
throw A.d(A.kY())},
a1(a,b,c,d,e){var t,s,r,q
A.v(a).i("i<1>").a(d)
a.$flags&2&&A.H(a,5)
A.dA(b,c,a.length)
t=c-b
if(t===0)return
A.bW(e,"skipCount")
s=d
r=J.N(s)
if(e+t>r.gm(s))throw A.d(A.jy())
if(e<b)for(q=t-1;q>=0;--q)a[b+q]=r.h(s,e+q)
else for(q=0;q<t;++q)a[b+q]=r.h(s,e+q)},
I(a,b){var t,s
A.v(a).i("p(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.d(A.P(a))}return!1},
O(a,b){var t,s
A.v(a).i("p(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.d(A.P(a))}return!0},
gbV(a){return new A.X(a,A.v(a).i("X<1>"))},
M(a,b){var t,s,r,q,p,o=A.v(a)
o.i("c(1,1)?").a(b)
a.$flags&2&&A.H(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.m_()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.a0()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.ml(b,2))
if(q>0)this.cp(a,q)},
Z(a){return this.M(a,null)},
cp(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
cS(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.a(a,t)
if(J.a0(a[t],b))return t}return-1},
B(a,b){var t
for(t=0;t<a.length;++t)if(J.a0(a[t],b))return!0
return!1},
gv(a){return a.length===0},
gao(a){return a.length!==0},
q(a){return A.eU(a,"[","]")},
gn(a){return new J.bn(a,a.length,A.v(a).i("bn<1>"))},
gK(a){return A.dy(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.H(a,"set length","change the length of")
if(b>a.length)A.v(a).c.a(null)
a.length=b},
h(a,b){A.A(b)
if(!(b>=0&&b<a.length))throw A.d(A.dR(a,b))
return a[b]},
j(a,b,c){A.v(a).c.a(c)
a.$flags&2&&A.H(a)
if(!(b>=0&&b<a.length))throw A.d(A.dR(a,b))
a[b]=c},
$ia9:1,
$iw:1,
$ii:1,
$ik:1}
J.dh.prototype={
d7(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.dz(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.eV.prototype={}
J.bn.prototype={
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
J.bR.prototype={
F(a,b){var t
A.D(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gb7(b)
if(this.gb7(a)===t)return 0
if(this.gb7(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gb7(a){return a===0?1/a<0:a<0},
bX(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.d(A.aA(""+a+".toInt()"))},
cF(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.d(A.aA(""+a+".ceil()"))},
aI(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.d(A.aA(""+a+".floor()"))},
bM(a,b,c){if(this.F(b,c)>0)throw A.d(A.kd(b))
if(this.F(a,b)<0)return b
if(this.F(a,c)>0)return c
return a},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gK(a){var t,s,r,q,p=a|0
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
ak(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bG(a,b)},
S(a,b){return(a|0)===a?a/b|0:this.bG(a,b)},
bG(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.d(A.aA("Result of truncating division is "+A.I(t)+": "+A.I(a)+" ~/ "+b))},
b0(a,b){var t
if(a>0)t=this.cv(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
cv(a,b){return b>31?0:a>>>b},
gL(a){return A.bd(u.o)},
$ib1:1,
$ih:1,
$iai:1}
J.ch.prototype={
gL(a){return A.bd(u.S)},
$iM:1,
$ic:1}
J.dk.prototype={
gL(a){return A.bd(u.V)},
$iM:1}
J.br.prototype={
aB(a,b,c){return a.substring(b,A.dA(b,c,a.length))},
F(a,b){var t
A.r(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
q(a){return a},
gK(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gL(a){return A.bd(u.N)},
gm(a){return a.length},
h(a,b){A.A(b)
if(b>=a.length)throw A.d(A.dR(a,b))
return a[b]},
$ia9:1,
$iM:1,
$ib1:1,
$ie:1}
A.c0.prototype={
gn(a){var t=this.a
return new A.ca(t.gn(t),A.l(this).i("ca<1,2>"))},
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gD(a){var t=this.a
return A.l(this).y[1].a(t.gD(t))},
B(a,b){return this.a.B(0,b)},
q(a){return this.a.q(0)}}
A.ca.prototype={
k(){return this.a.k()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iQ:1}
A.bo.prototype={}
A.cE.prototype={$iw:1}
A.bp.prototype={
a6(a,b,c){return new A.bp(this.a,this.$ti.i("@<1,2>").C(b).C(c).i("bp<1,2,3,4>"))},
A(a){return this.a.A(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
j(a,b,c){var t=this.$ti
t.y[2].a(b)
t.y[3].a(c)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
J(a,b){this.a.J(0,new A.e8(this,this.$ti.i("~(3,4)").a(b)))},
gE(){var t=this.$ti
return A.ju(this.a.gE(),t.c,t.y[2])},
gH(){var t=this.$ti
return A.ju(this.a.gH(),t.y[1],t.y[3])},
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gu(){return this.a.gu().a3(0,new A.e7(this),this.$ti.i("E<3,4>"))}}
A.e8.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.e7.prototype={
$1(a){var t=this.a.$ti
t.i("E<1,2>").a(a)
return new A.E(t.y[2].a(a.a),t.y[3].a(a.b),t.i("E<3,4>"))},
$S(){return this.a.$ti.i("E<3,4>(E<1,2>)")}}
A.bt.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.hS.prototype={}
A.w.prototype={}
A.q.prototype={
gn(a){var t=this
return new A.L(t,t.gm(t),A.l(t).i("L<q.E>"))},
gv(a){return this.gm(this)===0},
gD(a){if(this.gm(this)===0)throw A.d(A.am())
return this.G(0,0)},
B(a,b){var t,s=this,r=s.gm(s)
for(t=0;t<r;++t){if(J.a0(s.G(0,t),b))return!0
if(r!==s.gm(s))throw A.d(A.P(s))}return!1},
ap(a,b){var t,s,r,q=this,p=q.gm(q)
if(b.length!==0){if(p===0)return""
t=A.I(q.G(0,0))
if(p!==q.gm(q))throw A.d(A.P(q))
for(s=t,r=1;r<p;++r){s=s+b+A.I(q.G(0,r))
if(p!==q.gm(q))throw A.d(A.P(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.I(q.G(0,r))
if(p!==q.gm(q))throw A.d(A.P(q))}return s.charCodeAt(0)==0?s:s}},
a3(a,b,c){var t=A.l(this)
return new A.O(this,t.C(c).i("1(q.E)").a(b),t.i("@<q.E>").C(c).i("O<1,2>"))},
V(a,b){var t,s,r,q=this
A.l(q).i("q.E(q.E,q.E)").a(b)
t=q.gm(q)
if(t===0)throw A.d(A.am())
s=q.G(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.G(0,r))
if(t!==q.gm(q))throw A.d(A.P(q))}return s},
bY(a){var t,s=this,r=A.cm(A.l(s).i("q.E"))
for(t=0;t<s.gm(s);++t)r.p(0,s.G(0,t))
return r}}
A.a1.prototype={
a9(a,b,c,d){var t,s=this.b
A.bW(s,"start")
t=this.c
if(t!=null){A.bW(t,"end")
if(s>t)throw A.d(A.bj(s,0,t,"start",null))}},
gce(){var t=J.aj(this.a),s=this.c
if(s==null||s>t)return t
return s},
gcw(){var t=J.aj(this.a),s=this.b
if(s>t)return t
return s},
gm(a){var t,s=J.aj(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
G(a,b){var t=this,s=t.gcw()+b
if(b<0||s>=t.gce())throw A.d(A.eT(b,t.gm(0),t,null,"index"))
return J.jn(t.a,s)},
ba(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.N(o),m=n.gm(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.iQ(0,o):J.jA(0,o)}s=A.af(t,n.G(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.j(s,r,n.G(o,p+r))
if(n.gm(o)<m)throw A.d(A.P(q))}return s},
ai(a){return this.ba(0,!0)}}
A.L.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.N(r),p=q.gm(r)
if(s.b!==p)throw A.d(A.P(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.G(r,t);++s.c
return!0},
$iQ:1}
A.ap.prototype={
gn(a){return new A.co(J.x(this.a),this.b,A.l(this).i("co<1,2>"))},
gm(a){return J.aj(this.a)},
gv(a){return J.d0(this.a)},
gD(a){return this.b.$1(J.kF(this.a))}}
A.b2.prototype={$iw:1}
A.co.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gl())
return!0}t.a=null
return!1},
gl(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iQ:1}
A.O.prototype={
gm(a){return J.aj(this.a)},
G(a,b){return this.b.$1(J.jn(this.a,b))}}
A.F.prototype={
gn(a){return new A.ac(J.x(this.a),this.b,this.$ti.i("ac<1>"))}}
A.ac.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iQ:1}
A.cf.prototype={
gn(a){return B.W},
gv(a){return!0},
gm(a){return 0},
gD(a){throw A.d(A.am())},
B(a,b){return!1}}
A.cg.prototype={
k(){return!1},
gl(){throw A.d(A.am())},
$iQ:1}
A.T.prototype={
sm(a,b){throw A.d(A.aA("Cannot change the length of a fixed-length list"))},
p(a,b){A.a3(a).i("T.E").a(b)
throw A.d(A.aA("Cannot add to a fixed-length list"))}}
A.X.prototype={
gm(a){return J.aj(this.a)},
G(a,b){var t=this.a,s=J.N(t)
return s.G(t,s.gm(t)-1-b)}}
A.S.prototype={$r:"+(1,2)",$s:1}
A.cP.prototype={$r:"+(1,2,3)",$s:2}
A.cc.prototype={}
A.cb.prototype={
a6(a,b,c){var t=A.l(this)
return A.jF(this,t.c,t.y[1],b,c)},
gv(a){return this.gm(this)===0},
q(a){return A.iW(this)},
j(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
A.kR()},
gu(){return new A.aX(this.cQ(),A.l(this).i("aX<E<1,2>>"))},
cQ(){var t=this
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
gbt(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
J(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbt()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gE(){return new A.bF(this.gbt(),this.$ti.i("bF<1>"))},
gH(){return new A.bF(this.b,this.$ti.i("bF<2>"))}}
A.bF.prototype={
gm(a){return this.a.length},
gv(a){return 0===this.a.length},
gn(a){var t=this.a
return new A.bG(t,t.length,this.$ti.i("bG<1>"))}}
A.bG.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iQ:1}
A.cd.prototype={
p(a,b){A.l(this).c.a(b)
A.kS()}}
A.ce.prototype={
gm(a){return this.b},
gv(a){return this.b===0},
gn(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bG(t,t.length,s.$ti.i("bG<1>"))},
B(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.de.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.aO&&this.a.N(0,b.a)&&A.jg(this)===A.jg(b)},
gK(a){return A.cv(this.a,A.jg(this),B.i,B.i)},
q(a){var t=B.a.ap([A.bd(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+t+">")}}
A.aO.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.mC(A.ip(this.a),this.$ti)}}
A.cy.prototype={}
A.hZ.prototype={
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
A.cu.prototype={
q(a){return"Null check operator used on a null value"}}
A.dl.prototype={
q(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.dH.prototype={
q(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.fN.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ak.prototype={
q(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.kp(s==null?"unknown":s)+"'"},
$ib4:1,
gdd(){return this},
$C:"$1",
$R:1,
$D:null}
A.d3.prototype={$C:"$0",$R:0}
A.d4.prototype={$C:"$2",$R:2}
A.dF.prototype={}
A.dD.prototype={
q(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.kp(t)+"'"}}
A.bO.prototype={
N(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bO))return!1
return this.$_target===b.$_target&&this.a===b.a},
gK(a){return(A.kl(this.a)^A.dy(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dz(this.a)+"'")}}
A.dB.prototype={
q(a){return"RuntimeError: "+this.a}}
A.b6.prototype={
gm(a){return this.a},
gv(a){return this.a===0},
gE(){return new A.K(this,A.l(this).i("K<1>"))},
gH(){return new A.C(this,A.l(this).i("C<2>"))},
gu(){return new A.V(this,A.l(this).i("V<1,2>"))},
A(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.cU(a)},
cU(a){var t=this.d
if(t==null)return!1
return this.b5(this.bq(t,a),a)>=0},
t(a,b){A.l(this).i("o<1,2>").a(b).J(0,new A.eW(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.cV(b)},
cV(a){var t,s,r=this.d
if(r==null)return null
t=this.bq(r,a)
s=this.b5(t,a)
if(s<0)return null
return t[s].b},
j(a,b,c){var t,s,r=this,q=A.l(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.bi(t==null?r.b=r.aY():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.bi(s==null?r.c=r.aY():s,b,c)}else r.cW(b,c)},
cW(a,b){var t,s,r,q,p=this,o=A.l(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aY()
s=p.bT(a)
r=t[s]
if(r==null)t[s]=[p.aZ(a,b)]
else{q=p.b5(r,a)
if(q>=0)r[q].b=b
else r.push(p.aZ(a,b))}},
ah(a,b){var t,s,r=this,q=A.l(r)
q.c.a(a)
q.i("2()").a(b)
if(r.A(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
J(a,b){var t,s,r=this
A.l(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.d(A.P(r))
t=t.c}},
bi(a,b,c){var t,s=A.l(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aZ(b,c)
else t.b=c},
aZ(a,b){var t=this,s=A.l(t),r=new A.fJ(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
bT(a){return J.as(a)&1073741823},
bq(a,b){return a[this.bT(b)]},
b5(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a0(a[s].a,b))return s
return-1},
q(a){return A.iW(this)},
aY(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ijC:1}
A.eW.prototype={
$2(a,b){var t=this.a,s=A.l(t)
t.j(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.l(this.a).i("~(1,2)")}}
A.fJ.prototype={}
A.K.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.aE(t,t.r,t.e,this.$ti.i("aE<1>"))},
B(a,b){return this.a.A(b)}}
A.aE.prototype={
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
return new A.aa(t,t.r,t.e,this.$ti.i("aa<1>"))}}
A.aa.prototype={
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
return new A.au(t,t.r,t.e,this.$ti.i("au<1,2>"))}}
A.au.prototype={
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
A.it.prototype={
$1(a){return this.a(a)},
$S:30}
A.iu.prototype={
$2(a,b){return this.a(a,b)},
$S:40}
A.iv.prototype={
$1(a){return this.a(A.r(a))},
$S:31}
A.ba.prototype={
q(a){return this.bH(!1)},
bH(a){var t,s,r,q,p,o=this.cf(),n=this.aW(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.jI(p):m+A.I(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
cf(){var t,s=this.$s
while($.ic.length<=s)B.a.p($.ic,null)
t=$.ic[s]
if(t==null){t=this.ca()
B.a.j($.ic,s,t)}return t},
ca(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.di(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.j(k,r,s[t])}}return A.ao(k,l)}}
A.c1.prototype={
aW(){return[this.a,this.b]},
N(a,b){if(b==null)return!1
return b instanceof A.c1&&this.$s===b.$s&&J.a0(this.a,b.a)&&J.a0(this.b,b.b)},
gK(a){return A.cv(this.$s,this.a,this.b,B.i)}}
A.c2.prototype={
aW(){return[this.a,this.b,this.c]},
N(a,b){var t=this
if(b==null)return!1
return b instanceof A.c2&&t.$s===b.$s&&J.a0(t.a,b.a)&&J.a0(t.b,b.b)&&J.a0(t.c,b.c)},
gK(a){var t=this
return A.cv(t.$s,t.a,t.b,t.c)}}
A.i5.prototype={
bC(){var t,s=this,r=s.b
if(r===s){t=s.c.$0()
if(s.b!==s)throw A.d(new A.bt("Local '' has been assigned during initialization."))
s.b=t
r=t}return r}}
A.bx.prototype={
gL(a){return B.aw},
bK(a,b,c){return new Float64Array(a,b,c)},
$iM:1,
$ibx:1}
A.cs.prototype={
gcE(a){if(((a.$flags|0)&2)!==0)return new A.ih(a.buffer)
else return a.buffer},
cj(a,b,c,d){var t=A.bj(b,0,c,d,null)
throw A.d(t)},
bk(a,b,c,d){if(b>>>0!==b||b>c)this.cj(a,b,c,d)}}
A.ih.prototype={
bK(a,b,c){var t=A.la(this.a,b,c)
t.$flags=3
return t}}
A.dp.prototype={
gL(a){return B.ax},
$iM:1}
A.a7.prototype={
gm(a){return a.length},
cu(a,b,c,d,e){var t,s,r
u.gu.a(d)
t=a.length
this.bk(a,b,t,"start")
this.bk(a,c,t,"end")
if(b>c)throw A.d(A.bj(b,0,c,null,null))
s=c-b
r=d.length
if(r-e<s)throw A.d(A.bY("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$ia9:1,
$iat:1}
A.bi.prototype={
h(a,b){A.A(b)
A.bc(b,a,a.length)
return a[b]},
j(a,b,c){A.Y(c)
a.$flags&2&&A.H(a)
A.bc(b,a,a.length)
a[b]=c},
a1(a,b,c,d,e){u.bM.a(d)
a.$flags&2&&A.H(a,5)
if(u.d4.b(d)){this.cu(a,b,c,d,e)
return}this.bh(a,b,c,d,e)},
aM(a,b,c,d){return this.a1(a,b,c,d,0)},
$iw:1,
$ii:1,
$ik:1}
A.cr.prototype={
j(a,b,c){A.A(c)
a.$flags&2&&A.H(a)
A.bc(b,a,a.length)
a[b]=c},
a1(a,b,c,d,e){u.hb.a(d)
a.$flags&2&&A.H(a,5)
this.bh(a,b,c,d,e)},
aM(a,b,c,d){return this.a1(a,b,c,d,0)},
$iw:1,
$ii:1,
$ik:1}
A.dq.prototype={
gL(a){return B.ay},
$iM:1}
A.cp.prototype={
gL(a){return B.az},
$iM:1,
$iaC:1}
A.dr.prototype={
gL(a){return B.aA},
h(a,b){A.A(b)
A.bc(b,a,a.length)
return a[b]},
$iM:1}
A.cq.prototype={
gL(a){return B.aB},
h(a,b){A.A(b)
A.bc(b,a,a.length)
return a[b]},
$iM:1,
$idf:1}
A.ds.prototype={
gL(a){return B.aC},
h(a,b){A.A(b)
A.bc(b,a,a.length)
return a[b]},
$iM:1}
A.dt.prototype={
gL(a){return B.aE},
h(a,b){A.A(b)
A.bc(b,a,a.length)
return a[b]},
$iM:1}
A.du.prototype={
gL(a){return B.aF},
h(a,b){A.A(b)
A.bc(b,a,a.length)
return a[b]},
$iM:1}
A.ct.prototype={
gL(a){return B.aG},
gm(a){return a.length},
h(a,b){A.A(b)
A.bc(b,a,a.length)
return a[b]},
$iM:1}
A.dv.prototype={
gL(a){return B.aH},
gm(a){return a.length},
h(a,b){A.A(b)
A.bc(b,a,a.length)
return a[b]},
$iM:1,
$ij1:1}
A.cL.prototype={}
A.cM.prototype={}
A.cN.prototype={}
A.cO.prototype={}
A.aG.prototype={
i(a){return A.cU(v.typeUniverse,this,a)},
C(a){return A.k1(v.typeUniverse,this,a)}}
A.dK.prototype={}
A.ie.prototype={
q(a){return A.aq(this.a,null)}}
A.dJ.prototype={
q(a){return this.a}}
A.c3.prototype={}
A.bb.prototype={
gl(){var t=this.b
return t==null?this.$ti.c.a(t):t},
cq(a,b){var t,s,r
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
p.d=null}r=p.cq(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.jW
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
p.a=A.jW
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.d(A.bY("sync*"))}return!1},
di(a){var t,s,r=this
if(a instanceof A.aX){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.p(s,r.a)
r.a=t
return 2}else{r.d=J.x(a)
return 2}},
$iQ:1}
A.aX.prototype={
gn(a){return new A.bb(this.a(),this.$ti.i("bb<1>"))}}
A.cG.prototype={
gm(a){return this.a},
gv(a){return this.a===0},
gE(){return new A.bE(this,A.l(this).i("bE<1>"))},
gH(){var t=A.l(this)
return A.aP(new A.bE(this,t.i("bE<1>")),new A.i4(this),t.c,t.y[1])},
A(a){var t,s
if(typeof a=="string"&&a!=="__proto__"){t=this.b
return t==null?!1:t[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){s=this.c
return s==null?!1:s[a]!=null}else return this.cd(a)},
cd(a){var t=this.d
if(t==null)return!1
return this.af(this.bn(t,a),a)>=0},
h(a,b){var t,s,r
if(typeof b=="string"&&b!=="__proto__"){t=this.b
s=t==null?null:A.jR(t,b)
return s}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
s=r==null?null:A.jR(r,b)
return s}else return this.cg(b)},
cg(a){var t,s,r=this.d
if(r==null)return null
t=this.bn(r,a)
s=this.af(t,a)
return s<0?null:t[s+1]},
j(a,b,c){var t,s,r=this,q=A.l(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
r.bm(t==null?r.b=A.j2():t,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
r.bm(s==null?r.c=A.j2():s,b,c)}else r.ct(b,c)},
ct(a,b){var t,s,r,q,p=this,o=A.l(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=A.j2()
s=p.al(a)
r=t[s]
if(r==null){A.j3(t,s,[a,b]);++p.a
p.e=null}else{q=p.af(r,a)
if(q>=0)r[q+1]=b
else{r.push(a,b);++p.a
p.e=null}}},
ah(a,b){var t,s,r=this,q=A.l(r)
q.c.a(a)
q.i("2()").a(b)
if(r.A(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
J(a,b){var t,s,r,q,p,o,n=this,m=A.l(n)
m.i("~(1,2)").a(b)
t=n.bo()
for(s=t.length,r=m.c,m=m.y[1],q=0;q<s;++q){p=t[q]
r.a(p)
o=n.h(0,p)
b.$2(p,o==null?m.a(o):o)
if(t!==n.e)throw A.d(A.P(n))}},
bo(){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.e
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
bm(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.j3(a,b,c)},
al(a){return J.as(a)&1073741823},
bn(a,b){return a[this.al(b)]},
af(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;s+=2)if(J.a0(a[s],b))return s
return-1},
$ikU:1}
A.i4.prototype={
$1(a){var t=this.a,s=A.l(t)
t=t.h(0,s.c.a(a))
return t==null?s.y[1].a(t):t},
$S(){return A.l(this.a).i("2(1)")}}
A.bE.prototype={
gm(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.cH(t,t.bo(),this.$ti.i("cH<1>"))},
B(a,b){return this.a.A(b)}}
A.cH.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.b,r=t.c,q=t.a
if(s!==q.e)throw A.d(A.P(q))
else if(r>=s.length){t.d=null
return!1}else{t.d=s[r]
t.c=r+1
return!0}},
$iQ:1}
A.aW.prototype={
gn(a){var t=this,s=new A.a2(t,t.r,A.l(t).i("a2<1>"))
s.c=t.e
return s},
gm(a){return this.a},
gv(a){return this.a===0},
B(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.Q.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.Q.a(s[b])!=null}else return this.cc(b)},
cc(a){var t=this.d
if(t==null)return!1
return this.af(t[this.al(a)],a)>=0},
J(a,b){var t,s,r=this,q=A.l(r)
q.i("~(1)").a(b)
t=r.e
s=r.r
for(q=q.c;t!=null;){b.$1(q.a(t.a))
if(s!==r.r)throw A.d(A.P(r))
t=t.b}},
gD(a){var t=this.e
if(t==null)throw A.d(A.bY("No elements"))
return A.l(this).c.a(t.a)},
p(a,b){var t,s,r=this
A.l(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.bl(t==null?r.b=A.j4():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.bl(s==null?r.c=A.j4():s,b)}else return r.aD(b)},
aD(a){var t,s,r,q=this
A.l(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.j4()
s=q.al(a)
r=t[s]
if(r==null)t[s]=[q.aP(a)]
else{if(q.af(r,a)>=0)return!1
r.push(q.aP(a))}return!0},
bl(a,b){A.l(this).c.a(b)
if(u.Q.a(a[b])!=null)return!1
a[b]=this.aP(b)
return!0},
aP(a){var t=this,s=new A.dN(A.l(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
al(a){return J.as(a)&1073741823},
af(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.a0(a[s].a,b))return s
return-1},
$ijE:1}
A.dN.prototype={}
A.a2.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.d(A.P(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iQ:1}
A.fK.prototype={
$2(a,b){this.a.j(0,this.b.a(a),this.c.a(b))},
$S:65}
A.B.prototype={
gn(a){return new A.L(a,this.gm(a),A.a3(a).i("L<B.E>"))},
G(a,b){return this.h(a,b)},
J(a,b){var t,s
A.a3(a).i("~(B.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){b.$1(this.h(a,s))
if(t!==this.gm(a))throw A.d(A.P(a))}},
gv(a){return this.gm(a)===0},
gao(a){return this.gm(a)!==0},
gD(a){if(this.gm(a)===0)throw A.d(A.am())
return this.h(a,0)},
gP(a){if(this.gm(a)===0)throw A.d(A.am())
return this.h(a,this.gm(a)-1)},
I(a,b){var t,s
A.a3(a).i("p(B.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gm(a))throw A.d(A.P(a))}return!1},
a3(a,b,c){var t=A.a3(a)
return new A.O(a,t.C(c).i("1(B.E)").a(b),t.i("@<B.E>").C(c).i("O<1,2>"))},
T(a,b,c,d){var t,s,r
d.a(b)
A.a3(a).C(d).i("1(1,B.E)").a(c)
t=this.gm(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gm(a))throw A.d(A.P(a))}return s},
ba(a,b){var t,s,r,q,p=this
if(p.gm(a)===0){t=J.iQ(0,A.a3(a).i("B.E"))
return t}s=p.h(a,0)
r=A.af(p.gm(a),s,!0,A.a3(a).i("B.E"))
for(q=1;q<p.gm(a);++q)B.a.j(r,q,p.h(a,q))
return r},
ai(a){return this.ba(a,!0)},
p(a,b){var t
A.a3(a).i("B.E").a(b)
t=this.gm(a)
this.sm(a,t+1)
this.j(a,t,b)},
M(a,b){var t,s=A.a3(a)
s.i("c(B.E,B.E)?").a(b)
t=b==null?A.mk():b
A.dC(a,0,this.gm(a)-1,t,s.i("B.E"))},
Z(a){return this.M(a,null)},
bR(a,b,c,d){var t
A.a3(a).i("B.E?").a(d)
A.dA(b,c,this.gm(a))
for(t=b;t<c;++t)this.j(a,t,d)},
a1(a,b,c,d,e){var t,s,r
A.a3(a).i("i<B.E>").a(d)
A.dA(b,c,this.gm(a))
t=c-b
if(t===0)return
A.bW(e,"skipCount")
if(e+t>d.length)throw A.d(A.jy())
if(e<b)for(s=t-1;s>=0;--s){r=e+s
if(!(r<d.length))return A.a(d,r)
this.j(a,b+s,d[r])}else for(s=0;s<t;++s){r=e+s
if(!(r<d.length))return A.a(d,r)
this.j(a,b+s,d[r])}},
aM(a,b,c,d){return this.a1(a,b,c,d,0)},
aj(a,b,c){A.a3(a).i("i<B.E>").a(c)
this.aM(a,b,b+c.length,c)},
gbV(a){return new A.X(a,A.a3(a).i("X<B.E>"))},
q(a){return A.eU(a,"[","]")},
$iw:1,
$ii:1,
$ik:1}
A.G.prototype={
a6(a,b,c){var t=A.l(this)
return A.jF(this,t.i("G.K"),t.i("G.V"),b,c)},
J(a,b){var t,s,r,q=A.l(this)
q.i("~(G.K,G.V)").a(b)
for(t=this.gE(),t=t.gn(t),q=q.i("G.V");t.k();){s=t.gl()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gu(){return this.gE().a3(0,new A.fL(this),A.l(this).i("E<G.K,G.V>"))},
aq(a,b,c,d){var t,s,r,q,p,o=A.l(this)
o.C(c).C(d).i("E<1,2>(G.K,G.V)").a(b)
t=A.j(c,d)
for(s=this.gE(),s=s.gn(s),o=o.i("G.V");s.k();){r=s.gl()
q=this.h(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.j(0,p.a,p.b)}return t},
A(a){return this.gE().B(0,a)},
gm(a){var t=this.gE()
return t.gm(t)},
gv(a){var t=this.gE()
return t.gv(t)},
gH(){return new A.cJ(this,A.l(this).i("cJ<G.K,G.V>"))},
q(a){return A.iW(this)},
$io:1}
A.fL.prototype={
$1(a){var t=this.a,s=A.l(t)
s.i("G.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("G.V").a(t)
return new A.E(a,t,s.i("E<G.K,G.V>"))},
$S(){return A.l(this.a).i("E<G.K,G.V>(G.K)")}}
A.fM.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.I(a)
s.a=(s.a+=t)+": "
t=A.I(b)
s.a+=t},
$S:26}
A.cJ.prototype={
gm(a){var t=this.a
return t.gm(t)},
gv(a){var t=this.a
return t.gv(t)},
gD(a){var t=this.a,s=t.gE()
s=t.h(0,s.gD(s))
return s==null?this.$ti.y[1].a(s):s},
gn(a){var t=this.a,s=t.gE()
return new A.cK(s.gn(s),t,this.$ti.i("cK<1,2>"))}}
A.cK.prototype={
k(){var t=this,s=t.a
if(s.k()){t.c=t.b.h(0,s.gl())
return!0}t.c=null
return!1},
gl(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iQ:1}
A.cV.prototype={
j(a,b,c){var t=A.l(this)
t.c.a(b)
t.y[1].a(c)
throw A.d(A.aA("Cannot modify unmodifiable map"))}}
A.bw.prototype={
a6(a,b,c){return this.a.a6(0,b,c)},
h(a,b){return this.a.h(0,b)},
j(a,b,c){var t=A.l(this)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
A(a){return this.a.A(a)},
J(a,b){this.a.J(0,A.l(this).i("~(1,2)").a(b))},
gv(a){var t=this.a
return t.gv(t)},
gm(a){var t=this.a
return t.gm(t)},
gE(){return this.a.gE()},
q(a){return this.a.q(0)},
gH(){return this.a.gH()},
gu(){return this.a.gu()},
$io:1}
A.bD.prototype={
a6(a,b,c){return new A.bD(this.a.a6(0,b,c),b.i("@<0>").C(c).i("bD<1,2>"))}}
A.cn.prototype={
gn(a){var t=this
return new A.cI(t,t.c,t.d,t.b,t.$ti.i("cI<1>"))},
gv(a){return this.b===this.c},
gm(a){return(this.c-this.b&this.a.length-1)>>>0},
gD(a){var t,s=this,r=s.b
if(r===s.c)throw A.d(A.am())
t=s.a
if(!(r<t.length))return A.a(t,r)
r=t[r]
return r==null?s.$ti.c.a(r):r},
G(a,b){var t,s,r,q=this
A.jx(b,q.gm(0),q)
t=q.a
s=t.length
r=(q.b+b&s-1)>>>0
if(!(r>=0&&r<s))return A.a(t,r)
r=t[r]
return r==null?q.$ti.c.a(r):r},
t(a,b){var t,s
this.$ti.i("i<1>").a(b)
for(t=J.x(b.a),s=new A.ac(t,b.b,b.$ti.i("ac<1>"));s.k();)this.aD(t.gl())},
q(a){return A.eU(this,"{","}")},
aD(a){var t,s,r,q,p=this,o=p.$ti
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
B.a.a1(r,0,q,o,t)
B.a.a1(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.cI.prototype={
gl(){var t=this.e
return t==null?this.$ti.c.a(t):t},
k(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.aZ(A.P(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.a(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iQ:1}
A.b8.prototype={
gv(a){return this.gm(this)===0},
t(a,b){var t
for(t=J.x(A.l(this).i("i<1>").a(b));t.k();)this.p(0,t.gl())},
cJ(a){var t,s,r
for(t=a.a,t=A.dO(t,t.r,A.l(t).c),s=t.$ti.c;t.k();){r=t.d
if(!this.B(0,r==null?s.a(r):r))return!1}return!0},
q(a){return A.eU(this,"{","}")},
O(a,b){var t
A.l(this).i("p(1)").a(b)
for(t=this.gn(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
I(a,b){var t
A.l(this).i("p(1)").a(b)
for(t=this.gn(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gD(a){var t=this.gn(this)
if(!t.k())throw A.d(A.am())
return t.gl()},
$iw:1,
$ii:1,
$ibB:1}
A.cQ.prototype={}
A.dP.prototype={
p(a,b){this.$ti.c.a(b)
return A.lL()}}
A.aV.prototype={
B(a,b){return this.a.B(0,b)},
gm(a){return this.a.a},
gn(a){var t=this.a
return A.dO(t,t.r,A.l(t).c)}}
A.c4.prototype={}
A.cW.prototype={}
A.dL.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.cm(b):t}},
gm(a){return this.b==null?this.c.a:this.ad().length},
gv(a){return this.gm(0)===0},
gE(){if(this.b==null){var t=this.c
return new A.K(t,A.l(t).i("K<1>"))}return new A.dM(this)},
gH(){var t,s=this
if(s.b==null){t=s.c
return new A.C(t,A.l(t).i("C<2>"))}return A.aP(s.ad(),new A.i7(s),u.N,u.A)},
j(a,b,c){var t,s,r=this
A.r(b)
if(r.b==null)r.c.j(0,b,c)
else if(r.A(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.cA().j(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
J(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.J(0,b)
t=p.ad()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.ik(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.d(A.P(p))}},
ad(){var t=u.bE.a(this.c)
if(t==null)t=this.c=A.f(Object.keys(this.a),u.s)
return t},
cA(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.j(u.N,u.A)
s=o.ad()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.j(0,p,o.h(0,p))}if(q===0)B.a.p(s,"")
else B.a.cH(s)
o.a=o.b=null
return o.c=t},
cm(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.ik(this.a[a])
return this.b[a]=t}}
A.i7.prototype={
$1(a){return this.a.h(0,A.r(a))},
$S:31}
A.dM.prototype={
gm(a){return this.a.gm(0)},
G(a,b){var t=this.a
if(t.b==null)t=t.gE().G(0,b)
else{t=t.ad()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gn(a){var t=this.a
if(t.b==null){t=t.gE()
t=t.gn(t)}else{t=t.ad()
t=new J.bn(t,t.length,A.v(t).i("bn<1>"))}return t},
B(a,b){return this.a.A(b)}}
A.d5.prototype={}
A.d7.prototype={}
A.ck.prototype={
q(a){var t=A.da(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.dm.prototype={
q(a){return"Cyclic error in JSON stringify"}}
A.eX.prototype={
cL(a,b){var t=A.mc(a,this.gcM().a)
return t},
bQ(a,b){var t=A.lr(a,this.gcP().b,null)
return t},
gcP(){return B.ad},
gcM(){return B.ac}}
A.eZ.prototype={}
A.eY.prototype={}
A.i9.prototype={
c_(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.k.aB(a,s,r)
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
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.k.aB(a,s,r)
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
break}}else if(q===34||q===92){if(r>s)t.a+=B.k.aB(a,s,r)
s=r+1
p=A.ab(92)
t.a+=p
p=A.ab(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.k.aB(a,s,n)},
aO(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.d(new A.dm(a,null))}B.a.p(t,a)},
aL(a){var t,s,r,q,p=this
if(p.bZ(a))return
p.aO(a)
try{t=p.b.$1(a)
if(!p.bZ(t)){r=A.jB(a,null,p.gbA())
throw A.d(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.jl(q)
r=A.jB(a,s,p.gbA())
throw A.d(r)}},
bZ(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.d.q(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.c_(a)
t.a+='"'
return!0}else if(u._.b(a)){r.aO(a)
r.da(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aO(a)
s=r.dc(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
da(a){var t,s,r=this.c
r.a+="["
t=J.a8(a)
if(t.gao(a)){this.aL(t.h(a,0))
for(s=1;s<t.gm(a);++s){r.a+=","
this.aL(t.h(a,s))}}r.a+="]"},
dc(a){var t,s,r,q,p,o,n=this,m={}
if(a.gv(a)){n.c.a+="{}"
return!0}t=a.gm(a)*2
s=A.af(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.J(0,new A.ia(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.c_(A.r(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.aL(s[o])}q.a+="}"
return!0}}
A.ia.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.j(t,s.a++,a)
B.a.j(t,s.a++,b)},
$S:26}
A.i8.prototype={
gbA(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.dI.prototype={
q(a){return this.ae()},
$ibQ:1}
A.U.prototype={}
A.d1.prototype={
q(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.da(t)
return"Assertion failed"}}
A.cA.prototype={}
A.b0.prototype={
gaT(){return"Invalid argument"+(!this.a?"(s)":"")},
gaS(){return""},
q(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.I(q),o=t.gaT()+r+p
if(!t.a)return o
return o+t.gaS()+": "+A.da(t.gb6())},
gb6(){return this.b}}
A.cw.prototype={
gb6(){return A.ij(this.b)},
gaT(){return"RangeError"},
gaS(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.I(r):""
else if(r==null)t=": Not greater than or equal to "+A.I(s)
else if(r>s)t=": Not in inclusive range "+A.I(s)+".."+A.I(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.I(s)
return t}}
A.dd.prototype={
gb6(){return A.A(this.b)},
gaT(){return"RangeError"},
gaS(){if(A.A(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gm(a){return this.f}}
A.cB.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.dG.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.bC.prototype={
q(a){return"Bad state: "+this.a}}
A.d6.prototype={
q(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.da(t)+"."}}
A.cz.prototype={
q(a){return"Stack Overflow"},
$iU:1}
A.i3.prototype={
q(a){return"Exception: "+this.a}}
A.b3.prototype={
q(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.i.prototype={
a3(a,b,c){var t=A.l(this)
return A.aP(this,t.C(c).i("1(i.E)").a(b),t.i("i.E"),c)},
d9(a,b){var t=A.l(this)
return new A.F(this,t.i("p(i.E)").a(b),t.i("F<i.E>"))},
B(a,b){var t
for(t=this.gn(this);t.k();)if(J.a0(t.gl(),b))return!0
return!1},
V(a,b){var t,s
A.l(this).i("i.E(i.E,i.E)").a(b)
t=this.gn(this)
if(!t.k())throw A.d(A.am())
s=t.gl()
while(t.k())s=b.$2(s,t.gl())
return s},
T(a,b,c,d){var t,s
d.a(b)
A.l(this).C(d).i("1(1,i.E)").a(c)
for(t=this.gn(this),s=b;t.k();)s=c.$2(s,t.gl())
return s},
O(a,b){var t
A.l(this).i("p(i.E)").a(b)
for(t=this.gn(this);t.k();)if(!b.$1(t.gl()))return!1
return!0},
ap(a,b){var t,s,r=this.gn(this)
if(!r.k())return""
t=J.be(r.gl())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.be(r.gl())
while(r.k())}else{s=t
do s=s+b+J.be(r.gl())
while(r.k())}return s.charCodeAt(0)==0?s:s},
I(a,b){var t
A.l(this).i("p(i.E)").a(b)
for(t=this.gn(this);t.k();)if(b.$1(t.gl()))return!0
return!1},
gm(a){var t,s=this.gn(this)
for(t=0;s.k();)++t
return t},
gv(a){return!this.gn(this).k()},
gD(a){var t=this.gn(this)
if(!t.k())throw A.d(A.am())
return t.gl()},
G(a,b){var t,s
A.bW(b,"index")
t=this.gn(this)
for(s=b;t.k();){if(s===0)return t.gl();--s}throw A.d(A.eT(b,b-s,this,null,"index"))},
q(a){return A.l_(this,"(",")")}}
A.cF.prototype={
G(a,b){A.jx(b,this.a,this)
return this.b.$1(b)},
gm(a){return this.a}}
A.E.prototype={
q(a){return"MapEntry("+A.I(this.a)+": "+A.I(this.b)+")"}}
A.by.prototype={
gK(a){return A.n.prototype.gK.call(this,0)},
q(a){return"null"}}
A.n.prototype={$in:1,
N(a,b){return this===b},
gK(a){return A.dy(this)},
q(a){return"Instance of '"+A.dz(this)+"'"},
gL(a){return A.mw(this)},
toString(){return this.q(this)}}
A.bZ.prototype={
gm(a){return this.a.length},
q(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ilk:1}
A.b.prototype={
gbP(){var t=this.a,s=this.b
return t*t+s*s},
a8(a,b){return new A.b(this.a+b.a,this.b+b.b)},
W(a,b){return new A.b(this.a-b.a,this.b-b.b)},
c1(a,b){return new A.b(this.a*b,this.b*b)},
bc(a,b){return new A.b(this.a/b,this.b/b)},
N(a,b){if(b==null)return!1
return b instanceof A.b&&this.a===b.a&&this.b===b.b},
gK(a){return A.cv(this.a,this.b,B.i,B.i)}}
A.ag.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.ag&&this.a===b.a&&this.b===b.b},
gK(a){return A.cv(this.a,this.b,B.i,B.i)}}
A.m.prototype={
gd6(){return new A.b((this.a+this.c)/2,this.b)},
gcD(){return new A.b((this.a+this.c)/2,this.d)},
gcG(){return new A.b(this.a,(this.b+this.d)/2)},
gbL(){return new A.b(this.c,(this.b+this.d)/2)},
gU(){var t=this
return new A.b((t.a+t.c)/2,(t.b+t.d)/2)},
gv(a){var t=this
return t.c-t.a<=0||t.d-t.b<=0},
gbU(a){var t=this
return isFinite(t.a)&&isFinite(t.b)&&isFinite(t.c)&&isFinite(t.d)},
aN(a){var t=this,s=a.a,r=a.b
return new A.m(t.a+s,t.b+r,t.c+s,t.d+r)},
ab(a){var t=this
return new A.m(t.a-a,t.b-a,t.c+a,t.d+a)},
an(a){var t=this
return new A.m(Math.min(t.a,a.a),Math.min(t.b,a.b),Math.max(t.c,a.c),Math.max(t.d,a.d))},
au(a){var t=this
u.z.a(a)
return t.a<a.c&&t.c>a.a&&t.b<a.d&&t.d>a.b},
N(a,b){var t=this
if(b==null)return!1
return b instanceof A.m&&t.a===b.a&&t.b===b.b&&t.c===b.c&&t.d===b.d},
gK(a){var t=this
return A.cv(t.a,t.b,t.c,t.d)}}
A.J.prototype={}
A.a4.prototype={}
A.eh.prototype={
bb(){var t,s,r,q,p,o,n,m,l,k,j=null,i=A.j(u.N,u.S)
for(t=this.a,s=t.length,r=this.d,q=0;q<s;++q){p=t[q]
o=r.h(0,p)
o.toString
i.j(0,p,J.aj(o))}r=A.v(t)
o=r.i("p(1)").a(new A.es(i))
n=new A.cn(A.af(A.l9(j),j,!1,u.dk),u.ha)
n.t(0,new A.F(t,o,r.i("F<1>")))
m=A.f([],u.s)
for(t=this.e;!n.gv(0);){r=n.b
if(r===n.c)A.aZ(A.am());++n.d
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
if(i.h(0,o)===0)n.aD(o)}}if(m.length!==s)throw A.d(A.z("Ancestry contains a cycle involving "+i.gE().d9(0,new A.et(i)).ap(0,", ")+".",j))
return m},
b8(){var t,s,r,q,p,o,n,m,l,k=u.N,j=u.S,i=A.j(k,j)
for(t=this.bb(),s=t.length,r=this.d,q=0;q<t.length;t.length===s||(0,A.u)(t),++q){p=t[q]
o=r.h(0,p)
o.toString
o=J.x(o)
n=1
while(o.k()){m=i.h(0,o.gl().b)
m.toString
l=m+1
if(l>n)n=l}i.j(0,p,n)}return A.ad(i,k,j)},
az(a){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=A.j(j,u.R)
for(t=this.c,s=t.length,r=0;r<s;++r){q=t[r]
i.j(0,q.a,q)}if(!i.A(a))throw A.d(A.z("Unknown group "+a,null))
p=A.bh(j)
o=A.f([a],u.s)
for(s=A.v(t),n=s.i("p(1)"),m=s.i("F<1>"),l=s.i("e(1)"),s=s.i("ap<1,e>"),k=0;k<o.length;++k){p.t(0,i.h(0,o[k]).e)
B.a.t(o,new A.ap(new A.F(t,n.a(new A.en(o,k)),m),l.a(new A.eo()),s))}return A.hT(p,j)},
c0(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.C.a(a)
t=this.c
s=A.v(t)
r=s.i("F<1>")
q=A.t(new A.F(t,s.i("p(1)").a(new A.ep(this,a)),r),r.i("i.E"))
t=A.v(q)
p=new A.O(q,t.i("e(1)").a(new A.eq()),t.i("O<1,e>")).bY(0)
t=A.f([],u.l)
for(s=q.length,r=a.ga2(a),o=u.N,n=u.h,m=0;m<q.length;q.length===s||(0,A.u)(q),++m){l=q[m]
k=l.c
k=p.B(0,k)?k:null
j=l.e
i=j.$ti
i.i("p(1)").a(r)
h=A.cm(o)
h.t(0,new A.F(j,r,i.i("F<1>")))
t.push(new A.a4(l.a,l.b,k,!1,new A.aV(h,n)))}return t},
cT(a){var t,s,r,q,p,o
u.C.a(a)
t=this.a
s=A.v(t)
r=s.i("p(1)").a(a.ga2(a))
q=this.c0(a)
p=this.b
o=A.v(p)
return A.d8(new A.F(p,o.i("p(1)").a(new A.er(a,B.j)),o.i("F<1>")),q,new A.F(t,r,s.i("F<1>")))}}
A.ei.prototype={
$1(a){return A.r(a).length===0},
$S:0}
A.ej.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.ek.prototype={
$1(a){return u.R.a(a).c===this.a.a},
$S:4}
A.el.prototype={
$2(a,b){return new A.E(A.r(a),A.ao(u.j.a(b),u.p),u.bz)},
$S:24}
A.em.prototype={
$2(a,b){return new A.E(A.r(a),A.ao(u.j.a(b),u.p),u.bz)},
$S:24}
A.es.prototype={
$1(a){return this.a.h(0,A.r(a))===0},
$S:0}
A.et.prototype={
$1(a){var t=this.a.h(0,A.r(a))
t.toString
return t>0},
$S:0}
A.en.prototype={
$1(a){var t,s
u.R.a(a)
t=this.a
s=this.b
if(!(s<t.length))return A.a(t,s)
return a.c===t[s]},
$S:4}
A.eo.prototype={
$1(a){return u.R.a(a).a},
$S:25}
A.ep.prototype={
$1(a){var t=this.b
return this.a.az(u.R.a(a).a).I(0,t.ga2(t))},
$S:4}
A.eq.prototype={
$1(a){return u.R.a(a).a},
$S:25}
A.er.prototype={
$1(a){var t,s
u.p.a(a)
t=a.b
s=this.a.a
return s.B(0,t)&&s.B(0,a.c)&&!this.b.B(0,t)},
$S:5}
A.aM.prototype={
ae(){return"GraphOrientation."+this.b}}
A.bg.prototype={
ae(){return"LevelAlignment."+this.b}}
A.fH.prototype={
c6(a,b,c,d,e,f){var t,s,r,q,p,o=this.e,n=!0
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
cK(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).a:t.h(0,a).b},
cZ(a){var t,s=this.c
s=s===B.c||s===B.e
t=this.b
return s?t.h(0,a).b:t.h(0,a).a}}
A.bv.prototype={}
A.fI.prototype={
$2(a,b){var t=u.z
return t.a(a).an(t.a(b))},
$S:27}
A.a5.prototype={
gam(){return!1},
ac(a){var t,s,r,q,p,o,n,m,l=a.c,k=l===B.e
if(!(k||l===B.H)||this.gam())return this.X(a)
t=a.b
l=l===B.c||k?B.c:B.G
s=this.X(A.cl(a.a,a.d,l,a.f,t,a.e))
r=new A.eu(a,s)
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
A.eu.prototype={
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
A.aI.prototype={
X(a){var t,s,r,q,p=a.a.a,o=a.b,n=o.gH().T(0,0,new A.e9(),u.V),m=p.length,l=m<2?0:(n+a.e)/(2*Math.sin(3.141592653589793/m)),k=A.j(u.N,u.H)
for(t=l+n/2,s=0;s<m;++s){r=6.283185307179586*s/m-1.5707963267948966
q=o.h(0,p[s])
q.toString
k.j(0,p[s],new A.b(t+l*Math.cos(r)-q.a/2,t+l*Math.sin(r)-q.b/2))}return A.az(B.m,B.j,null,B.l,k,o)}}
A.e9.prototype={
$2(a,b){var t,s
A.Y(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:12}
A.bP.prototype={
ae(){return"ConstraintAxis."+this.b}}
A.ax.prototype={}
A.fg.prototype={}
A.aJ.prototype={
gam(){return!0},
X(d0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=null,c3="Cyclic ordering constraints",c4=this.a.ac(d0),c5=c4.b,c6=u.N,c7=A.dn(c5,c6,u.H),c8=A.l(c7).i("K<1>"),c9=A.bU(new A.K(c7,c8),c8.i("i.E"))
c8=this.b
t=c8.a
s=A.t(t.gE(),c6)
r=c8.b
q=A.t(r,u.v)
p=c8.c
B.a.t(q,p)
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.u)(q),++n)B.a.t(s,q[n].b)
if(B.a.O(s,c9.ga2(c9))){s=c8.d
s=!isFinite(s)||s<0||t.gH().I(0,new A.ea())}else s=!0
if(s)throw A.d(A.z("Invalid layout constraints",c2))
for(s=A.l(c9),q=s.i("a2<1>"),s=s.c,o=u.V,m=A.v(p),l=m.i("p(1)"),m=m.i("ac<1>"),c8=c8.d,k=u.cb,j=A.v(r),i=j.i("p(1)"),j=j.i("ac<1>"),n=0;n<2;++n){h=B.v[n]
g=A.j(c6,c6)
for(f=new A.a2(c9,c9.r,q),f.c=c9.e;f.k();){e=f.d
if(e==null)e=s.a(e)
g.j(0,e,e)}d=new A.eg(g)
for(f=i.a(new A.eb(h)),e=B.a.gn(r),f=new A.ac(e,f,j);f.k();){c=e.gl().b
if(c.length===0)continue
for(b=A.v(c),a=b.i("a1<1>"),a0=new A.a1(c,1,c2,a),a0.a9(c,1,c2,b.c),a0=new A.L(a0,a0.gm(0),a.i("L<q.E>")),a=a.i("q.E");a0.k();){b=a0.d
g.j(0,d.$1(b==null?a.a(b):b),d.$1(B.a.gD(c)))}}a1=new A.ee(h)
a2=new A.ef(h,d0)
a3=A.j(c6,o)
a4=A.j(c6,o)
for(g=new A.a2(c9,c9.r,q),g.c=c9.e;g.k();){f=g.d
if(f==null)f=s.a(f)
a5=d.$1(f)
a4.ah(a5,new A.ec(a1,c7,f))
a6=t.h(0,f)
if(a6 instanceof A.b){a7=a1.$1(a6)
if(a3.A(a5)){f=a3.h(0,a5)
f.toString
f=Math.abs(f-a7)>1e-7}else f=!1
if(f)throw A.d(A.z("Conflicting pinned alignment",c2))
a3.j(0,a5,a7)
a4.j(0,a5,a7)}}a8=A.f([],k)
for(g=l.a(new A.ed(h)),f=B.a.gn(p),g=new A.ac(f,g,m);g.k();)for(e=f.gl().b,c=e.length,a9=1;a9<c;++a9){b=a9-1
a=d.$1(e[b])
a0=d.$1(e[a9])
b=a2.$1(e[b])
if(typeof b!=="number")return b.a8()
B.a.p(a8,new A.cP(a,a0,b+c8))}g=A.j(c6,o)
for(f=a4.$ti.i("aE<1>"),e=new A.aE(a4,a4.r,a4.e,f);e.k();){c=e.d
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
if(b0===a4.a)throw A.d(A.z(c3,c2))}for(f=new A.aE(a4,a4.r,a4.e,f);f.k();){e=f.d
c=g.h(0,e)
c.toString
if(!(c<0))if(a3.A(e)){c=a3.h(0,e)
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
a4.j(0,e,B.d.bM(c,0,b))}for(b0=0;b0<=a4.a;++b0){for(f=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===f||(0,A.u)(a8),++b2){e=a8[b2]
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
if(b0===a4.a)throw A.d(A.z(c3,c2))}for(g=new A.a2(c9,c9.r,q),g.c=c9.e,f=h===B.q;g.k();){e=g.d
if(e==null)e=s.a(e)
c=c7.h(0,e)
c.toString
b=a4.h(0,d.$1(e))
b.toString
c7.j(0,e,f?new A.b(b,c.b):new A.b(c.a,b))}}b7=A.j(c6,u.z)
for(c6=c4.d.gu(),c6=c6.gn(c6),c8=d0.a,t=d0.b;c6.k();){s=c6.gl()
for(r=s.a,q=c8.az(r).a,p=A.l(q),o=new A.a2(q,q.r,p.i("a2<1>")),o.c=q.e,p=p.c,b8=c2,b9=b8;o.k();){q=o.d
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
b9=b9==null?c2:b9.an(c0)
if(b9==null)b9=c0
b8=b8==null?c2:b8.an(c1)
if(b8==null)b8=c1}if(b9!=null&&b8!=null){q=b8.a
p=b9.a
s=s.b
b7.j(0,r,new A.m(q-(p-s.a),b8.b-(b9.b-s.b),b8.c+(s.c-b9.c),b8.d+(s.d-b9.d)))}}return A.az(c4.f,c4.e,c2,b7,c7,t)}}
A.ea.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
if(isFinite(t)){s=a.b
t=!isFinite(s)||t<0||s<0}else t=!0
return t},
$S:1}
A.eg.prototype={
$1(a){var t,s
for(t=this.a;t.h(0,a)!==a;a=s){s=t.h(0,a)
s.toString}return a},
$S:33}
A.eb.prototype={
$1(a){return u.v.a(a).a===this.a},
$S:35}
A.ee.prototype={
$1(a){return this.a===B.q?a.a:a.b},
$S:6}
A.ef.prototype={
$1(a){var t=this.b.b
return this.a===B.q?t.h(0,a).a:t.h(0,a).b},
$S:13}
A.ec.prototype={
$0(){var t=this.b.h(0,this.c)
t.toString
return this.a.$1(t)},
$S:47}
A.ed.prototype={
$1(a){return u.v.a(a).a===this.a},
$S:35}
A.aK.prototype={
X(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c0.c,c2=!0
if(isFinite(c1))if(!(c1<0))if(!(c1>2)){t=c0.a
if(t>=0)if(t<=1e4){c2=c0.b
c2=!isFinite(c2)||c2<=0}}if(c2)throw A.d(A.z("Invalid force-layout settings",null))
c2=c3.a
t=c2.a
s=A.f(t.slice(0),A.v(t))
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
j=A.f(c2.slice(0),A.v(c2))
B.a.M(j,new A.ev())
for(c2=c0.a,i=o*0.15,h=o*o,g=p.$ti.i("V<1,2>"),f=g.i("i.E"),e=0;e<c2;++e){d=A.j(t,q)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.u)(s),++b){a=s[b]
a0=p.h(0,a)
d.j(0,a,new A.b(-a0.a*0.015,-a0.b*0.015))}if(p.a===0)c=null
else{c=A.t(new A.V(p,g),f)
c=A.jN(c,0)}a1=new A.eA(c)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.u)(s),++b){a=s[b]
a0=d.h(0,a)
a0.toString
a2=p.h(0,a)
a2.toString
a2=a1.d2(a,a2,h,c1)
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
b0=new A.hd(o,A.j(u.dL,u.q),A.f([],c1),A.f([],c1))
for(c1=s.length,c2=c3.e,i=c2/2,h=c3.b,b1=0,b2=0,b=0;b<s.length;s.length===c1||(0,A.u)(s),++b){a=s[b]
g=h.h(0,a)
g.toString
f=p.h(0,a)
d=g.a
c=g.b
a0=f.a-d/2
f=f.b-c/2
b3=new A.b(a0,f)
b4=new A.ez(b0,g,c3)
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
q=a9.aq(0,new A.ew(new A.C(a9,c1).T(0,0,new A.ex(),c2),new A.C(a9,c1).T(0,0,new A.ey(),c2)),t,q)
return A.az(b2===0?B.m:A.f([""+b2+" nodes adjusted to prevent rectangle overlap"],u.s),B.j,null,B.l,q,h)}}
A.ev.prototype={
$2(a,b){var t=u.p
return B.k.F(t.a(a).a,t.a(b).a)},
$S:60}
A.ez.prototype={
$1(a){var t=this.b,s=a.a,r=a.b
return!this.a.au(new A.m(s,r,s+t.a,r+t.b).ab(this.c.e/2))},
$S:1}
A.ex.prototype={
$2(a,b){return Math.min(A.Y(a),u.H.a(b).a)},
$S:19}
A.ey.prototype={
$2(a,b){return Math.min(A.Y(a),u.H.a(b).b)},
$S:19}
A.ew.prototype={
$2(a,b){return new A.E(A.r(a),u.H.a(b).W(0,new A.b(this.a,this.b)),u.au)},
$S:20}
A.eA.prototype={
d2(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=A.f([],u.gf),i=this.a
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
A.cC.prototype={}
A.hd.prototype={
aV(a){return new A.aX(this.ck(a),u.bn)},
ck(a){var t=this
return function(){var s=a
var r=0,q=1,p=[],o,n,m,l,k
return function $async$aV(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=t.a,n=B.d.aI(s.a/o),m=s.c/o,l=s.b/o,o=s.d/o
case 2:if(!(n<=B.d.aI(m))){r=4
break}k=B.d.aI(l)
case 5:if(!(k<=B.d.aI(o))){r=7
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
bw(a){var t=this.a
return((a.c-a.a)/t+2)*((a.d-a.b)/t+2)>64},
au(a){var t=this
if(t.bw(a))return B.a.I(t.d,a.gar())
return B.a.I(t.c,a.gar())||t.aV(a).I(0,new A.he(t,a))},
p(a,b){var t,s,r,q,p,o,n=this
B.a.p(n.d,b)
if(n.bw(b)){B.a.p(n.c,b)
return}for(t=n.aV(b),s=t.$ti,t=new A.bb(t.a(),s.i("bb<1>")),r=n.b,s=s.c,q=u.T;t.k();){p=t.b
if(p==null)p=s.a(p)
o=r.h(0,p)
if(o==null){o=A.f([],q)
r.j(0,p,o)}B.a.p(o,b)}}}
A.he.prototype={
$1(a){var t=this.a.b.h(0,u.dL.a(a))
if(t==null)t=B.w
return B.a.I(t,this.b.gar())},
$S:53}
A.aL.prototype={
X(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=this.b
if(!isFinite(b0)||b0<0)throw A.d(A.c9(b0,"spouseSpacing",a9))
t=u.N
s=A.j(t,t)
for(r=b1.a,q=r.a,p=q.length,o=0;o<p;++o){n=q[o]
s.j(0,n,n)}m=new A.eE(s)
for(l=this.a,k=l.length,o=0;o<l.length;l.length===k||(0,A.u)(l),++o){j=l[o]
i=j.a
h=j.b
if(s.A(i)&&s.A(h))s.j(0,m.$1(h),m.$1(i))}g=A.j(t,u.dy)
for(o=0;o<p;++o){n=q[o]
J.c8(g.ah(m.$1(n),new A.eB()),n)}f=A.j(t,u.Y)
for(s=g.$ti,q=s.i("V<1,2>"),p=new A.V(g,q).gn(0),l=b1.c,k=u.V,j=l===B.e;p.k();){e=p.d
d=e.b
c=J.a8(d)
b=c.T(d,0,new A.eC(b1),k)
a=c.gm(d)
if(typeof b!=="number")return b.a8()
a0=b+b0*(a-1)
a1=c.T(d,0,new A.eD(b1),k)
d=e.a
f.j(0,d,l===B.c||j?new A.ag(a0,a1):new A.ag(a1,a0))}a2=A.f([],u.b)
a3=A.bh(u.fz)
for(r=r.b,p=r.length,o=0;o<p;++o){a4=r[o]
i=m.$1(a4.b)
h=m.$1(a4.c)
if(i!==h&&a3.p(0,new A.S(i,h)))B.a.p(a2,new A.J(a4.a,i,h,a9,a9,a9,B.f))}r=b1.d
a5=B.ae.ac(A.cl(A.d8(a2,B.x,new A.K(g,s.i("K<1>"))),r,l,b1.f,f,b1.e))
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
a7+=(!b||j?s.h(0,d).a:s.h(0,d).b)+b0}}return A.az(a5.e.gm(0)===0?B.m:B.al,B.j,a9,B.l,a6,s)}}
A.eE.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.h(0,s)!==s;s=r){r=t.h(0,s)
r.toString}return s},
$S:33}
A.eB.prototype={
$0(){return A.f([],u.s)},
$S:21}
A.eC.prototype={
$2(a,b){return A.Y(a)+this.a.cK(A.r(b))},
$S:22}
A.eD.prototype={
$2(a,b){return Math.max(A.Y(a),this.a.cZ(A.r(b)))},
$S:22}
A.aN.prototype={
X(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c
if(!isFinite(g)||g<0)throw A.d(A.c9(g,"padding",null))
g=u.N
t=A.j(g,u.R)
for(s=a.a.c,r=s.length,q=0;q<r;++q){p=s[q]
t.j(0,p.a,p)}s=A.j(g,g)
for(r=t.$ti,o=new A.aa(t,t.r,t.e,r.i("aa<2>"));o.k();){n=o.d
for(m=n.e.a,l=A.l(m),k=new A.a2(m,m.r,l.i("a2<1>")),k.c=m.e,n=n.a,l=l.c;k.k();){m=k.d
s.j(0,m==null?l.a(m):m,n)}}r=r.i("C<2>")
j=A.t(new A.C(t,r),r.i("i.E"))
B.a.M(j,new A.eM(new A.eN(t)))
i=A.j(g,u.e2)
h=new A.eO(this,a,s,t,i)
for(g=j.length,q=0;q<j.length;j.length===g||(0,A.u)(j),++q){t=j[q].a
i.j(0,t,h.$1(t))}return h.$1(null)}}
A.eN.prototype={
$1(a){var t,s,r
for(t=this.a,s=0;r=a.c,r!=null;a=r){++s
r=t.h(0,r)
r.toString}return s},
$S:68}
A.eM.prototype={
$2(a,b){var t,s=u.R
s.a(a)
s.a(b)
s=this.a
t=J.iL(s.$1(b),s.$1(a))
return t===0?B.k.F(a.a,b.a):t},
$S:71}
A.eO.prototype={
$1(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=u.N,a8=A.j(a7,u.C)
for(t=a6.b,s=t.a,r=s.a,q=A.v(r),p=q.i("p(1)").a(new A.eP(a6.c,a9)),r=B.a.gn(r),q=new A.ac(r,p,q.i("ac<1>"));q.k();){p=r.gl()
a8.j(0,p,A.aF([p],a7))}for(r=a6.d,q=A.l(r).i("C<2>"),p=q.i("p(i.E)").a(new A.eQ(a9)),r=new A.C(r,q).gn(0),q=new A.ac(r,p,q.i("ac<i.E>"));q.k();){p=r.gl().a
a8.j(0,p,s.az(p))}r=A.j(a7,a7)
for(q=a8.$ti,p=new A.V(a8,q.i("V<1,2>")).gn(0);p.k();){o=p.d
for(n=o.b,n=n.gn(n),m=o.a;n.k();)r.j(0,n.gl(),m)}p=A.j(a7,u.Y)
for(n=q.i("aE<1>"),m=new A.aE(a8,a8.r,a8.e,n),l=t.b,k=a6.e;m.k();){j=m.d
if(k.A(j)){i=k.h(0,j).c
i=new A.ag(i.c-i.a,i.d-i.b)}else{i=l.h(0,j)
i.toString}p.j(0,j,i)}s=s.b
m=A.v(s)
h=A.d8(new A.ap(new A.F(s,m.i("p(1)").a(new A.eR(r)),m.i("F<1>")),m.i("J(1)").a(new A.eS(r)),m.i("ap<1,J>")),B.x,new A.K(a8,q.i("K<1>")))
s=a9==null
r=a6.a
q=s?r.b:r.a
g=q.ac(A.cl(h,t.d,t.c,t.f,p,t.e))
if(s)f=B.z
else{t=r.c
f=new A.b(t,t)}e=A.j(a7,u.H)
d=A.j(a7,u.z)
t=A.bU(g.e,a7)
a7=A.t(g.f,a7)
for(q=new A.aE(a8,a8.r,a8.e,n),p=g.b,n=g.c,m=n.a,j=n.b,i=f.a,c=f.b;q.k();){b=q.d
a=p.h(0,b)
a0=a.a-m+i
a=a.b-j+c
a1=k.h(0,b)
if(a1 instanceof A.bv){for(b=a1.b.gu(),b=b.gn(b),a2=a1.c,a3=a2.a,a2=a2.b;b.k();){a4=b.gl()
a5=a4.a
a4=a4.b
e.j(0,a5,new A.b(a0+a4.a-a3,a+a4.b-a2))}for(b=a1.d.gu(),b=b.gn(b),a3=a0-a3,a2=a-a2;b.k();){a=b.gl()
d.j(0,a.a,a.b.aN(new A.b(a3,a2)))}t.t(0,a1.e)
B.a.t(a7,a1.f)}else e.j(0,b,new A.b(a0,a))}if(!s){s=2*r.c
d.j(0,a9,new A.m(0,0,0+(n.c-m+s),0+(n.d-j+s)))}return A.az(a7,t,null,d,e,l)},
$S:77}
A.eP.prototype={
$1(a){return this.a.h(0,A.r(a))==this.b},
$S:0}
A.eQ.prototype={
$1(a){return u.R.a(a).c==this.a},
$S:4}
A.eR.prototype={
$1(a){var t,s,r
u.p.a(a)
t=this.a
s=a.b
if(t.A(s)){r=a.c
t=t.A(r)&&t.h(0,s)!=t.h(0,r)}else t=!1
return t},
$S:5}
A.eS.prototype={
$1(a){var t,s
u.p.a(a)
t=this.a
s=t.h(0,a.b)
s.toString
t=t.h(0,a.c)
t.toString
return new A.J(a.a,s,t,null,null,null,B.f)},
$S:43}
A.f0.prototype={
c5(a,b,c,d,e,f){var t,s,r,q,p,o,n,m=this
for(t=d.length,s=m.f,r=m.e,q=0;q<d.length;d.length===t||(0,A.u)(d),++q){p=d[q]
o=p.a
n=p.b
if(!(o>=0&&o<s.length))return A.a(s,o)
J.c8(s[o],n)
if(!(n>=0&&n<r.length))return A.a(r,n)
J.c8(r[n],o)}m.r=m.br(b,A.kZ(m.b.length,u.S))
m.aG()},
br(a,b){var t,s,r,q,p,o,n,m
u.hb.a(b)
t=J.di(a,u.L)
for(s=u.Z,r=0;r<a;++r)t[r]=A.f([],s)
for(s=J.x(b),q=this.b,p=q.length;s.k();){o=s.gl()
if(o>>>0!==o||o>=p)return A.a(q,o)
n=q[o]
if(!(n>=0&&n<t.length))return A.a(t,n)
B.a.p(t[n],o)}s=A.f([],u.O)
for(q=t.length,m=0;m<q;++m)s.push(new Int32Array(A.cY(t[m])))
return s},
aG(){var t,s,r,q,p,o,n,m,l
for(t=this.r,s=t.length,r=this.w,q=r.$flags|0,p=0;p<s;++p){o=t[p]
for(n=o.length,m=0;m<n;++m){l=o[m]
q&2&&A.H(r)
if(!(l>=0&&l<r.length))return A.a(r,l)
r[l]=m}}},
aE(){var t,s,r,q=A.f([],u.O)
for(t=this.r,s=t.length,r=0;r<t.length;t.length===s||(0,A.u)(t),++r)q.push(new Int32Array(A.cY(t[r])))
return q},
d_(a,b){var t,s,r,q,p=this
p.x=p.aR()
if(b===0){p.b_(a)
return}t=p.aE()
p.bF(b)
p.b_(a)
if(p.x===0)return
s=p.aE()
r=p.x
q=p.y
p.y=!1
p.r=p.cz(t)
p.aG()
p.x=p.aR()
p.bF(b)
p.b_(a)
if(p.x>=r){p.r=s
p.x=r
p.y=q
p.aG()}},
cz(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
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
g=J.jp(n[f])
e=g.$ti
g=new A.L(g,g.gm(0),e.i("L<q.E>"))
e=e.i("q.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.p(h,d)}if(!(f<o.length))return A.a(o,f)
g=J.jp(o[f])
e=g.$ti
g=new A.L(g,g.gm(0),e.i("L<q.E>"))
e=e.i("q.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.p(h,d)}}}}return c.br(l,q)},
bF(a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.aE(),d=f.x,c=f.b.length,b=new Float64Array(c),a=f.w,a0=a.$flags|0,a1=a.length,a2=f.f,a3=f.e,a4=0
for(;;){if(!(a4<a5&&d>0))break
t=(a4&1)===0
for(s=0;r=f.r,q=r.length,s<q;++s){p=t?s:q-1-s
if(!(p>=0))return A.a(r,p)
o=r[p]
for(r=o.length,n=0;n<r;++n){m=o[n]
if(t){if(!(m>=0&&m<a3.length))return A.a(a3,m)
l=a3[m]}else{if(!(m>=0&&m<a2.length))return A.a(a2,m)
l=a2[m]}q=J.N(l)
if(q.gv(l)){if(!(m>=0&&m<a1))return A.a(a,m)
q=a[m]
if(!(m<c))return A.a(b,m)
b[m]=q
continue}for(p=q.gn(l),k=0;p.k();){j=p.gl()
if(j>>>0!==j||j>=a1)return A.a(a,j)
k+=a[j]}q=q.gm(l)
if(!(m>=0&&m<c))return A.a(b,m)
b[m]=k/q}i=B.y.ai(o)
B.a.M(i,new A.f2(f,b))
for(q=i.length,p=o.$flags|0,h=0;h<q;++h){j=i[h]
p&2&&A.H(o)
if(!(h<r))return A.a(o,h)
o[h]=j
a0&2&&A.H(a)
if(!(j>=0&&j<a1))return A.a(a,j)
a[j]=h}}g=f.aR()
if(g<d){e=f.aE()
d=g}++a4}f.r=e
f.x=d
f.aG()},
aR(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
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
j+=J.aj(t[h])}}return q},
b_(a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a0.w,a2=a1.$flags|0,a3=a0.e,a4=a0.f,a5=a1.length,a6=a8,a7=0
for(;;){if(!(a7<4&&a6>0&&a0.x>0))break
for(t=a0.r,s=t.length,r=!1,q=0;q<t.length;t.length===s||(0,A.u)(t),++q){p=t[q]
for(o=p.length,n=p.$flags|0,m=0;l=m+1,l<o;m=l){if(!(m<o))return A.a(p,m)
k=p[m]
j=p[l]
if(!(k>=0&&k<a3.length))return A.a(a3,k)
i=J.aj(a3[k])
if(!(j>=0&&j<a3.length))return A.a(a3,j)
h=J.aj(a3[j])
if(!(k<a4.length))return A.a(a4,k)
g=J.aj(a4[k])
if(!(j<a4.length))return A.a(a4,j)
f=i*h+g*J.aj(a4[j])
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
cB(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
for(t=d.f,s=d.a,r=0,q=0;q<t.length;++q)for(p=J.x(t[q]),o=q>=s;p.k();){n=p.gl()
if(o)n=n>=s?8:2
else n=n>=s?2:1
r+=n}for(t=r*a,p=d.c,o=p.length,m=null,l=1/0,k=0;k<4;++k){j=d.c9(B.an[k],24)
for(n=j.length,i=1/0,h=-1/0,q=0;q<s;++q){if(!(q<n))return A.a(j,q)
g=j[q]
if(!(q<o))return A.a(p,q)
f=p[q]/2
i=Math.min(i,g-f)
h=Math.max(h,g+f)}e=(d.aQ(j)+t)*Math.max(1,h-i)
if(e<l*0.98){l=e
m=j}}return m==null?d.bx():m},
c9(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b={}
c.z=-1/0
c.Q=1/0
t=c.bx()
if(c.r.length<2)return t
b.a=new Float64Array(A.cY(t))
b.b=c.aQ(t)
b.c=0
s=new A.f1(b,c,t)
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
c.Q=m/2*a}for(l=n-1;l>=0;--l)c.aF(l,t,!0,!1)
for(l=n+1;l<c.r.length;++l)c.aF(l,t,!1,!0)
s.$0()
d=0
for(;;){if(!(d<a0&&b.c<6))break
if((d&1)===0)for(l=c.r.length-1,r=d>=4;l>=0;--l)c.aF(l,t,!0,r)
else for(r=d>=4,l=0;l<c.r.length;++l)c.aF(l,t,r,!0)
s.$0();++d}return b.a},
bx(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b.length,c=new Float64Array(d)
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
aQ(a){var t,s,r,q,p,o,n,m,l,k
for(t=this.f,s=a.length,r=this.a,q=0,p=0;p<t.length;++p)for(o=J.x(t[p]),n=p>=r;o.k();){m=o.gl()
if(n)l=m>=r?8:2
else l=m>=r?2:1
if(!(p<s))return A.a(a,p)
k=a[p]
if(m>>>0!==m||m>=s)return A.a(a,m)
q+=l*Math.abs(k-a[m])}return q},
aF(b2,b3,b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=b0.r
if(!(b2>=0&&b2<b1.length))return A.a(b1,b2)
t=b1[b2]
s=t.length
if(s===0)return
r=new Float64Array(s)
q=new Float64Array(s)
p=new Int32Array(s)
o=new Float64Array(s)
for(b1=b0.c,n=b1.length,m=b0.d,l=b0.e,k=b3.length,j=b0.a,i=b0.f,h=0,g=0;g<s;++g,h=a4){f=t[g]
if(g>0){e=g-1
d=o[e]
e=t[e]
if(!(e>=0&&e<n))return A.a(b1,e)
e=b1[e]
if(!(f>=0&&f<n))return A.a(b1,f)
c=b1[f]
if(!(g<s))return A.a(o,g)
o[g]=d+((e+c)/2+m)}b=0
a=0
if(b5){if(!(f>=0&&f<l.length))return A.a(l,f)
e=J.x(l[f])
d=f>=j
while(e.k()){c=e.gl()
if(c>=j)a0=d?8:2
else a0=d?2:1
if(c>>>0!==c||c>=k)return A.a(b3,c)
b+=a0*b3[c]
a+=a0}}if(b4){if(!(f>=0&&f<i.length))return A.a(i,f)
e=J.x(i[f])
d=f>=j
while(e.k()){c=e.gl()
if(d)a0=c>=j?8:2
else a0=c>=j?2:1
if(c>>>0!==c||c>=k)return A.a(b3,c)
b+=a0*b3[c]
a+=a0}}if(a===0){if(!(f>=0&&f<k))return A.a(b3,f)
b=0.001*b3[f]
a=0.001}a1=b/a-o[g]
a2=g
for(;;){if(h>0){e=h-1
if(!(e<s))return A.a(r,e)
e=r[e]>=a1}else e=!1
if(!e)break;--h
if(!(h>=0&&h<s))return A.a(q,h)
e=q[h]
a3=e+a
a1=(r[h]*e+a1*a)/a3
a2=p[h]
a=a3}if(!(h>=0&&h<s))return A.a(r,h)
r[h]=a1
if(!(h<s))return A.a(q,h)
q[h]=a
a4=h+1
if(!(h<s))return A.a(p,h)
p[h]=a2}m=b0.z
l=B.y.gD(t)
if(!(l>=0&&l<n))return A.a(b1,l)
a5=m+b1[l]/2
l=b0.Q
m=B.y.gP(t)
if(!(m>=0&&m<n))return A.a(b1,m)
m=b1[m]
b1=s-1
if(!(b1>=0))return A.a(o,b1)
a6=Math.max(a5,l-m/2-o[b1])
for(a7=0;a7<h;a7=a8){if(!(a7<s))return A.a(r,a7)
a1=B.d.bM(r[a7],a5,a6)
a8=a7+1
if(a8<h){if(!(a8<s))return A.a(p,a8)
a9=p[a8]}else a9=s
for(g=p[a7],b1=b3.$flags|0;g<a9;++g){if(!(g>=0&&g<s))return A.a(t,g)
n=t[g]
m=o[g]
b1&2&&A.H(b3)
if(!(n>=0&&n<k))return A.a(b3,n)
b3[n]=a1+m}}}}
A.f2.prototype={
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
$S:23}
A.f1.prototype={
$0(){var t=this.c,s=this.b.aQ(t),r=this.a,q=r.b
if(s<q*0.9999-0.000001)r.c=0
else ++r.c
if(s<q){r.b=s
r.a=new Float64Array(A.cY(t))}},
$S:50}
A.bu.prototype={
ae(){return"LayerRanking."+this.b}}
A.aD.prototype={
cn(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=u.N,a9=u.S,b0=A.dn(b2.b8(),a8,a9),b1=this.d
if(b1===B.I||b0.a===0)return b0
t=b2.a
s=A.f(t.slice(0),A.v(t))
B.a.M(s,new A.f4(b0))
r=A.j(a8,a9)
for(q=t.length,p=b2.e,o=b2.d,n=u.s,m=0;m<q;++m){l=t[m]
if(r.A(l))continue
k=A.aF([l],a8)
j=A.f([l],n)
i=b0.h(0,l)
i.toString
for(h=i,g=0;g<j.length;++g){f=j[g]
i=b0.h(0,f)
i.toString
h=Math.max(h,i)
i=o.h(0,f)
i.toString
i=A.t(J.b_(i,new A.f5(),a8),a8)
e=p.h(0,f)
e.toString
B.a.t(i,J.b_(e,new A.f6(),a8))
e=i.length
d=0
for(;d<i.length;i.length===e||(0,A.u)(i),++d){c=i[d]
if(k.p(0,c))B.a.p(j,c)}}for(i=k.$ti,e=new A.a2(k,k.r,i.i("a2<1>")),e.c=k.e,i=i.c;e.k();){b=e.d
r.j(0,b==null?i.a(b):b,h)}}a=A.j(a8,a9)
for(a8=A.v(s).i("X<1>"),t=new A.X(s,a8),t=new A.L(t,t.gm(0),a8.i("L<q.E>")),q=a8.i("q.E");t.k();){n=t.d
if(n==null)n=q.a(n)
i=p.h(0,n)
i.toString
if(J.d0(i)){i=r.h(0,n)
i.toString}else{i=p.h(0,n)
i.toString
i=J.b_(i,new A.f7(a),a9).V(0,B.D)}a.j(0,n,i)}if(b1===B.J)return a
a0=new A.fa(b2)
b1=a0.$1(a)
t=a0.$1(b0)
if(typeof b1!=="number")return b1.aA()
if(typeof t!=="number")return A.aY(t)
a1=b1<t?a:b0
for(a2=0;a2<8;++a2){b1=J.x((a2&1)===0?new A.X(s,a8):s)
a3=!1
while(b1.k()){t=b1.gl()
q=o.h(0,t)
q.toString
n=p.h(0,t)
n.toString
i=J.N(q)
e=J.N(n)
a4=i.gm(q)-e.gm(n)
if(a4===0)continue
a5=i.gv(q)?1:i.a3(q,new A.f8(a1),a9).V(0,B.U)
if(e.gv(n)){q=r.h(0,t)
q.toString
a6=q}else a6=e.a3(n,new A.f9(a1),a9).V(0,B.D)
a7=a4<0?a6:a5
q=a1.h(0,t)
q.toString
if(a4*(a7-q)<0){a1.j(0,t,a7)
a3=!0}}if(!a3)break}return a1},
cb(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="Fixed ranks conflict at ",a2=this.cn(a4),a3=this.e
if(a3.gv(a3))return a2
for(t=a3.gu(),t=t.gn(t);t.k();){s=t.gl()
r=s.a
if(!a2.A(r)||s.b<1)throw A.d(A.z("Invalid fixed rank for "+r,null))}q=a4.b8()
t=a4.a
p=A.f(t.slice(0),A.v(t))
B.a.M(p,new A.f3(q))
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
for(r=A.v(p).i("X<1>"),k=new A.X(p,r),k=new A.L(k,k.gm(0),r.i("L<q.E>")),i=a4.e,r=r.i("q.E");k.k();){f=k.d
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
X(d3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2=this
for(t=d2.a,s=d2.b,r=d2.c,q=u.N,p=u.S,o=A.ar(["crossingSweeps",t,"maxDummyNodes",s,"crossingRefinementBudget",r],q,p),o=new A.V(o,A.l(o).i("V<1,2>")).gn(0);o.k();){n=o.d
m=n.b
if(m<0)throw A.d(A.c9(m,n.a,"Must be nonnegative"))}l=d3.a
k=A.bh(q)
o=u.s
j=A.f([],o)
for(m=l.a,i=m.length,h=l.e,g=u.aK,f=0;f<i;++f){e=m[f]
if(!k.p(0,e))continue
d=A.f([new A.S(e,0)],g)
while(d.length!==0){c=B.a.gP(d)
b=c.a
a=c.b
a0=h.h(0,b)
a0.toString
a1=J.N(a0)
if(a===a1.gm(a0)){B.a.p(j,b)
if(0>=d.length)return A.a(d,-1)
d.pop()
continue}B.a.j(d,d.length-1,new A.S(b,a+1))
if(k.p(0,a1.h(a0,a).c))B.a.p(d,new A.S(a1.h(a0,a).c,0))}}a2=A.j(q,p)
for(h=u.bJ,g=new A.X(j,h),g=new A.L(g,g.gm(0),h.i("L<q.E>")),a0=l.d,h=h.i("q.E"),a3=0;g.k();){a1=g.d
if(a1==null)a1=h.a(a1)
if(a2.A(a1))continue
d=A.f([a1],o)
a2.j(0,a1,a3)
while(a1=d.length,a1!==0){if(0>=a1)return A.a(d,-1)
a1=a0.h(0,d.pop())
a1.toString
a1=J.x(a1)
while(a1.k()){a4=a1.gl().b
if(!a2.A(a4)){a2.j(0,a4,a3)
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
a9=h.i("ap<1,e>")
b3=A.bU(new A.ap(new A.F(a0,g.a(new A.fc(a2,a1)),a4),h.i("e(1)").a(new A.fd()),a9),a9.i("i.E"))
b4=A.d8(new A.F(a0,g.a(new A.fe(b3)),a4),B.x,m)
b5=d2.cb(b4)
b6=A.f([],o)
p=A.j(q,p)
for(a5=0;a5<i;++a5)p.j(0,m[a5],a5)
o=A.l(b5).i("C<2>")
o=A.bU(new A.C(b5,o),o.i("i.E"))
b7=A.t(o,A.l(o).c)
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
B.a.p(b9,new A.S(c3,c4))}a0=p.h(0,a4)
a0.toString
B.a.p(b9,new A.S(c3,a0))}s=o.length
c5=new Float64Array(s)
for(p=d3.b,h=d3.c,g=h===B.e,a5=0;a5<i;++a5){a0=m[a5]
a0=h===B.c||g?p.h(0,a0).a:p.h(0,a0).b
if(!(a5<s))return A.a(c5,a5)
c5[a5]=a0}s=d3.e
c6=A.l4(c5,b8,new Int32Array(A.cY(o)),b9,i,s)
c6.d_(r,t)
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
d0+=c7[c9]+t}d1=new A.ff(l,c5,d3,c8,o,c7).$1(c6.cB(s+t))
t=A.t(b6,q)
t.push("Layer crossings: "+c6.x)
return A.az(t,b3,null,B.l,d1,p)}}
A.f4.prototype={
$2(a,b){var t,s
A.r(a)
A.r(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.F(s,t)},
$S:7}
A.f5.prototype={
$1(a){return u.p.a(a).b},
$S:2}
A.f6.prototype={
$1(a){return u.p.a(a).c},
$S:2}
A.f7.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:14}
A.fa.prototype={
$1(a){return B.a.T(this.a.b,0,new A.fb(u.g6.a(a)),u.S)},
$S:54}
A.fb.prototype={
$2(a,b){var t,s
A.A(a)
u.p.a(b)
t=this.a
s=t.h(0,b.c)
s.toString
t=t.h(0,b.b)
t.toString
return a+s-t},
$S:28}
A.f8.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).b)
t.toString
return t+1},
$S:14}
A.f9.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:14}
A.f3.prototype={
$2(a,b){var t,s
A.r(a)
A.r(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.b.F(s,t)},
$S:7}
A.fc.prototype={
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
A.fd.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.fe.prototype={
$1(a){return!this.a.B(0,u.p.a(a).a)},
$S:5}
A.ff.prototype={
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
$S:72}
A.aQ.prototype={
X(b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=this.a
if(!isFinite(b4))throw A.d(A.c9(b4,"startAngle",b3))
t=b5.a
if(t.d.gH().I(0,new A.hi()))throw A.d(A.z("RadialTreeLayout requires a forest.",b3))
s=t.bb()
if(s.length===0)return A.az(B.m,B.j,b3,B.l,B.ao,b5.b)
r=u.N
q=u.S
p=A.j(r,q)
for(o=A.v(s),n=o.i("X<1>"),m=new A.X(s,n),m=new A.L(m,m.gm(0),n.i("L<q.E>")),l=t.e,n=n.i("q.E");m.k();){k=m.d
if(k==null)k=n.a(k)
j=l.h(0,k)
j.toString
p.j(0,k,Math.max(1,A.jd(J.jo(j,0,new A.hj(p),q))))}n=o.i("F<1>")
i=A.t(new A.F(s,o.i("p(1)").a(new A.hk(b5)),n),n.i("i.E"))
h=B.a.T(i,0,new A.hl(p),q)
g=A.j(r,u.a6)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.u)(i),++f){e=i[f]
n=p.h(0,e)
n.toString
d=6.283185307179586*n/h
g.j(0,e,new A.S(b4,d))
b4+=d}c=t.b8()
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
J.c8(b.ah(q,new A.hm()),e)}a0=new A.hh(g)
t=b5.b
q=u.V
a1=t.gH().T(0,0,new A.hn(),q)
o=u.H
a2=A.j(r,o)
n=b.$ti.i("K<1>")
m=A.t(new A.K(b,n),n.i("i.E"))
B.a.Z(m)
l=m.length
k=a1+b5.f
j=a1+b5.e
a3=0
f=0
for(;f<m.length;m.length===l||(0,A.u)(m),++f){a4=m[f]
a5=b.h(0,a4)
a5.toString
a6=J.a8(a5)
a6.M(a5,new A.ho(a0))
a7=new A.K(b,n).gn(0)
if(!a7.k())A.aZ(A.am())
if(a4!==a7.gl())a3+=k
if(a6.gm(a5)>1){for(a8=6.283185307179586,a9=0;a9<a6.gm(a5);a9=b0){b0=a9+1
if(b0<a6.gm(a5))b1=a0.$1(a6.h(a5,b0))
else{b2=a0.$1(a6.gD(a5))
if(typeof b2!=="number")return b2.a8()
b1=b2+6.283185307179586}b2=a0.$1(a6.h(a5,a9))
if(typeof b2!=="number")return A.aY(b2)
a8=Math.min(a8,b1-b2)}a3=Math.max(a3,j/(2*Math.sin(a8/2)))}for(a5=a6.gn(a5);a5.k();){a6=a5.gl()
b2=t.h(0,a6)
b2.toString
a2.j(0,a6,new A.b(a3*Math.cos(a0.$1(a6))-b2.a/2,a3*Math.sin(a0.$1(a6))-b2.b/2))}}n=a2.$ti.i("C<2>")
m=n.i("h(i.E)")
l=n.i("i.E")
return A.az(B.m,B.j,b3,B.l,a2.aq(0,new A.hp(A.aP(new A.C(a2,n),m.a(new A.hq()),l,q).V(0,B.o),A.aP(new A.C(a2,n),m.a(new A.hr()),l,q).V(0,B.o)),r,o),t)}}
A.hi.prototype={
$1(a){return J.aj(u.j.a(a))>1},
$S:29}
A.hj.prototype={
$2(a,b){var t
A.A(a)
t=this.a.h(0,u.p.a(b).c)
t.toString
return a+t},
$S:28}
A.hk.prototype={
$1(a){var t=this.a.a.d.h(0,A.r(a))
t.toString
return J.d0(t)},
$S:0}
A.hl.prototype={
$2(a,b){var t
A.A(a)
t=this.a.h(0,A.r(b))
t.toString
return a+t},
$S:104}
A.hm.prototype={
$0(){return A.f([],u.s)},
$S:21}
A.hh.prototype={
$1(a){var t=this.a
return t.h(0,a).a+t.h(0,a).b/2},
$S:13}
A.hn.prototype={
$2(a,b){var t,s
A.Y(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:12}
A.ho.prototype={
$2(a,b){var t
A.r(a)
A.r(b)
t=this.a
return J.iL(t.$1(a),t.$1(b))},
$S:7}
A.hq.prototype={
$1(a){return u.H.a(a).a},
$S:6}
A.hr.prototype={
$1(a){return u.H.a(a).b},
$S:6}
A.hp.prototype={
$2(a,b){return new A.E(A.r(a),u.H.a(b).W(0,new A.b(this.a,this.b)),u.au)},
$S:20}
A.aR.prototype={
gam(){return!0},
X(a){var t,s,r,q,p,o,n,m=this.a.ac(a),l=a.c,k=new A.ht(this,l===B.c||l===B.e,m)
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
A.ht.prototype={
$1(a){var t=this,s=t.b,r=t.a,q=s?r.c:r.b,p=s?r.b:r.c
if(q){s=t.c.c
s=s.a+s.c-a.c}else s=a.a
if(p){r=t.c.c
r=r.b+r.d-a.d}else r=a.b
return new A.m(s,r,s+(a.c-a.a),r+(a.d-a.b))},
$S:3}
A.aS.prototype={
gam(){return!0},
X(b0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=null,a7={},a8=a5.b,a9=!0
if(a8.gm(0)!==0){t=b0.a.a
if(a8.O(0,B.a.ga2(t)))if(B.a.O(t,a5.c.gbN())){a9=a5.d
a9=a9!=null&&!a8.a.B(0,a9)}}if(a9)throw A.d(A.z("Invalid regional layout selection or positions",a6))
a9=a5.c
if(a9.gH().I(0,new A.hy()))throw A.d(A.z("Invalid fixed positions",a6))
for(t=b0.a,s=t.c,r=s.length,q=a8.ga2(a8),p=0;p<r;++p){o=s[p].a
n=t.az(o)
if(n.I(0,q)&&!a8.cJ(n))throw A.d(A.z("Region splits container "+o,a6))}s=b0.b
r=b0.e
m=a5.a.ac(A.cl(t.cT(a8),b0.d,b0.c,b0.f,s,r))
l=new A.hv(a5,b0)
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
if(!a8.B(0,f)){e=a9.h(0,f)
e.toString
d=s.h(0,f)
c=e.a
e=e.b
o.push(new A.m(c-r,e-r,c+d.a+r,e+d.b+r))}}b=new A.hF(a5,m,b0,o)
if(!b.$1(a7.a)){if(!i)throw A.d(A.bY("Anchored region conflicts with fixed nodes"))
a8=u.V
a=A.aF([a7.a.a],a8)
a0=A.aF([a7.a.b],a8)
for(t=o.length,i=j.c,g=j.a,e=u.n,d=j.d,c=j.b,p=0;p<o.length;o.length===t||(0,A.u)(o),++p){a1=o[p]
a.t(0,A.f([a1.a-i,a1.c-g],e))
a0.t(0,A.f([a1.b-d,a1.d-c],e))}a2=A.t(a,a.$ti.c)
B.a.M(a2,new A.hz(a7))
a3=A.t(a0,a0.$ti.c)
B.a.M(a3,new A.hA(a7))
a8=A.f([new A.b(B.a.T(o,k.c,new A.hB(),a8)-g+r,k.b-c)],u.g)
for(t=A.j_(a2,0,A.jc(32,"count",u.S),A.v(a2).c),r=t.$ti,t=new A.L(t,t.gm(0),r.i("L<q.E>")),o=A.v(a3),i=o.c,o=o.i("a1<1>"),g=o.i("L<q.E>"),e=o.i("q.E"),r=r.i("q.E");t.k();){d=t.d
if(d==null)d=r.a(d)
c=new A.a1(a3,0,32,o)
c.a9(a3,0,32,i)
c=new A.L(c,c.gm(0),g)
while(c.k()){a4=c.d
a8.push(new A.b(d,a4==null?e.a(a4):a4))}}B.a.M(a8,new A.hC(a7))
a7.a=B.a.cR(a8,b,new A.hD())}a8=u.N
a9=A.dn(a9,a8,u.H)
for(t=q.gu(),t=t.gn(t);t.k();){r=t.gl()
q=r.a
r=r.b
o=a7.a
a9.j(0,q,new A.b(r.a+o.a,r.b+o.b))}t=A.bU(m.e,a8)
r=a5.f
q=r.$ti
t.t(0,new A.F(r,q.i("p(1)").a(new A.hE(a5,b0)),q.i("F<1>")))
a8=A.dn(a5.e,a8,u.z)
for(r=m.d.gu(),r=r.gn(r);r.k();){q=r.gl()
a8.j(0,q.a,q.b.aN(a7.a))}return A.az(m.f,t,a6,a8,a9,s)}}
A.hy.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.hv.prototype={
$1(a){var t=this.a.b,s=t.$ti
return new A.b2(t,s.i("m(1)").a(new A.hw(u.fK.a(a),this.b)),s.i("b2<1,m>")).V(0,new A.hx())},
$S:41}
A.hw.prototype={
$1(a){var t,s,r
A.r(a)
t=this.a.h(0,a)
t.toString
s=this.b.b.h(0,a)
r=t.a
t=t.b
return new A.m(r,t,r+s.a,t+s.b)},
$S:42}
A.hx.prototype={
$2(a,b){var t=u.z
return t.a(a).an(t.a(b))},
$S:27}
A.hF.prototype={
$1(a){var t=this
return t.a.b.O(0,new A.hG(t.b,t.c,u.H.a(a),t.d))},
$S:1}
A.hG.prototype={
$1(a){var t,s,r,q=this
A.r(a)
t=q.a.b.h(0,a)
t.toString
s=q.b.b.h(0,a)
r=t.a
t=t.b
return!B.a.I(q.d,new A.m(r,t,r+s.a,t+s.b).aN(q.c).gar())},
$S:0}
A.hz.prototype={
$2(a,b){var t
A.Y(a)
A.Y(b)
t=this.a.a.a
return B.d.F(Math.abs(a-t),Math.abs(b-t))},
$S:10}
A.hA.prototype={
$2(a,b){var t
A.Y(a)
A.Y(b)
t=this.a.a.b
return B.d.F(Math.abs(a-t),Math.abs(b-t))},
$S:10}
A.hB.prototype={
$2(a,b){return Math.max(A.Y(a),u.z.a(b).c)},
$S:44}
A.hC.prototype={
$2(a,b){var t=u.H
t.a(a)
t.a(b)
t=this.a.a
return B.d.F(a.W(0,t).gbP(),b.W(0,t).gbP())},
$S:45}
A.hD.prototype={
$0(){return A.aZ(A.bY("No free regional placement"))},
$S:46}
A.hE.prototype={
$1(a){return B.a.I(this.b.a.b,new A.hu(this.a,A.r(a)))},
$S:0}
A.hu.prototype={
$1(a){var t
u.p.a(a)
if(a.a===this.b){t=this.a.b.a
t=!t.B(0,a.b)||!t.B(0,a.c)}else t=!1
return t},
$S:5}
A.bz.prototype={
d8(){var t=this
if(B.a.I(A.f([t.a,t.b,t.c,t.d],u.n),new A.hR()))throw A.d(A.z("Reservations must be finite and nonnegative",null))}}
A.hR.prototype={
$1(a){A.Y(a)
return!isFinite(a)||a<0},
$S:15}
A.bX.prototype={
ae(){return"RoutingSpaceConflict."+this.b}}
A.aT.prototype={
gam(){return!0},
X(b8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6=b4.b,b7=!0
if(isFinite(b6))if(!(b6<0)){b6=b4.c
b6=!isFinite(b6)||b6<0}else b6=b7
else b6=b7
if(b6)throw A.d(A.z("Invalid routing space settings",b5))
b6=b8.a
b7=b6.a
t=A.iV(b7,A.v(b7).c)
s=b6.b
r=A.v(s)
q=new A.O(s,r.i("e(1)").a(new A.hI()),r.i("O<1,e>")).bY(0)
s=b4.d
if(!s.gE().O(0,t.ga2(t))||!b4.e.gE().O(0,q.ga2(q)))throw A.d(A.z("Unknown routing reservation owner",b5))
for(r=s.gH(),r=r.gn(r);r.k();)r.gl().d8()
for(r=b4.e.gH(),r=r.gn(r);r.k();)for(p=J.x(r.gl());p.k();){o=p.gl()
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
if(c==null)c=B.au
b=new A.hN(b4,m)
a=i.h(0,d)
a.toString
a0=h.h(0,d)
a0.toString
a1=J.a8(a)
a2=b.$1(a1.a3(a,new A.hJ(),o))
a3=J.a8(a0)
a4=b.$1(a3.a3(a0,new A.hK(),o))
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
l.j(0,d,new A.bz(b,a0,a,a1))
a6=j.h(0,d)
k.j(0,d,new A.ag(a6.a+b+a,a6.b+a0+a1))}a7=b4.a.ac(A.cl(b6,b8.d,r,b8.f,k,b8.e))
b6=A.j(o,u.H)
for(b7=a7.b,s=b7.gu(),s=s.gn(s);s.k();){r=s.gl()
p=r.a
r=r.b
b6.j(0,p,new A.b(r.a+l.h(0,p).a,r.b+l.h(0,p).b))}s=u.s
a8=A.f([],s)
r=b7.gE()
a9=A.t(r,A.l(r).i("i.E"))
B.a.M(a9,new A.hL(a7))
b0=A.f([],s)
for(s=a9.length,r=u.bB,e=0;e<a9.length;a9.length===s||(0,A.u)(a9),++e){d=a9[e]
p=b7.h(0,d)
p.toString
n=k.h(0,d)
i=p.a
p=p.b
b1=new A.m(i,p,i+n.a,p+n.b)
n=r.a(new A.hM(a7,k,b1))
b0.$flags&1&&A.H(b0,16)
B.a.co(b0,n,!0)
for(p=b0.length,b2=0;b2<b0.length;b0.length===p||(0,A.u)(b0),++b2){b3=b0[b2]
n=b7.h(0,b3)
n.toString
i=k.h(0,b3)
h=n.a
n=n.b
if(b1.au(new A.m(h,n,h+i.a,n+i.b)))B.a.p(a8,b3+"/"+d)}B.a.p(b0,d)}if(a8.length!==0&&b4.f===B.T)throw A.d(A.bY("Placement violates reserved routing space: "+B.a.d4(a8,8).ap(0,", ")))
b7=A.t(a7.f,o)
s=a8.length
if(s!==0)b7.push(""+s+" routing envelopes overlap")
return A.az(b7,a7.e,b5,a7.d,b6,j)}}
A.hI.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hN.prototype={
$1(a){var t,s,r,q,p,o,n,m,l
u.cs.a(a)
for(t=a.$ti,s=new A.L(a,a.gm(0),t.i("L<q.E>")),r=this.a,q=this.b,p=u.V,o=r.e,t=t.i("q.E"),n=0;s.k();){m=s.d
l=o.h(0,m==null?t.a(m):m)
if(l==null)l=B.aj
n=Math.max(n,J.jo(l,0,new A.hO(r,q),p))}return r.b+n/2},
$S:48}
A.hO.prototype={
$2(a,b){A.Y(a)
u.Y.a(b)
return a+(this.b?b.b:b.a)+this.a.c},
$S:12}
A.hJ.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hK.prototype={
$1(a){return u.p.a(a).a},
$S:2}
A.hL.prototype={
$2(a,b){var t
A.r(a)
A.r(b)
t=this.a.b
return B.d.F(t.h(0,a).a,t.h(0,b).a)},
$S:7}
A.hM.prototype={
$1(a){var t
A.r(a)
t=this.a.b.h(0,a)
t.toString
return t.a+this.b.h(0,a).a<=this.c.a},
$S:0}
A.aU.prototype={
X(c6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this.a
if(c5<1)throw A.d(A.c9(c5,"leafColumns","Must be positive"))
t=c6.a
s=t.d
if(s.gH().I(0,new A.hU()))throw A.d(A.z("TreeLayout requires at most one parent per node.",null))
r=t.bb()
q=u.N
p=u.S
o=A.j(q,p)
n=u.V
m=A.j(q,n)
l=A.j(q,u.a0)
for(k=A.v(r),j=k.i("X<1>"),i=new A.X(r,j),i=new A.L(i,i.gm(0),j.i("L<q.E>")),h=c6.b,g=c6.c,f=c6.e,e=t.e,j=j.i("q.E"),d=g===B.e;i.k();){c=i.d
if(c==null)c=j.a(c)
b=e.h(0,c)
b.toString
b=J.b_(b,new A.hV(),q)
a=A.t(b,b.$ti.i("q.E"))
a0=A.j(q,n)
if(a.length!==0&&B.a.O(a,new A.hW(t))){b=a.length
a1=Math.min(c5,b)
a2=B.d.cF(b/a1)
a3=A.af(a1,0,!1,n)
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
o.j(0,a[a4],a8)}a9+=a3[b0]+f}a7=a9-f}}else{for(b=a.length,a7=0,b1=0;a5=a.length,b1<a5;a.length===b||(0,A.u)(a),++b1){b2=a[b1]
a0.j(0,b2,a7)
o.j(0,b2,1)
a5=m.h(0,b2)
a5.toString
a7+=a5+f}if(a5!==0)a7-=f}b=g===B.c||d?h.h(0,c).a:h.h(0,c).b
b3=Math.max(b,a7)
l.j(0,c,a0.aq(0,new A.hX((b3-a7)/2),q,n))
m.j(0,c,b3)}b4=A.j(q,n)
for(c5=k.i("p(1)").a(new A.hY(t)),j=B.a.gn(r),k=new A.ac(j,c5,k.i("ac<1>")),b5=0;k.k();){c5=j.gl()
b4.j(0,c5,b5)
c5=m.h(0,c5)
c5.toString
b5+=c5+f}b6=A.j(q,p)
b7=A.j(p,n)
for(c5=r.length,k=u.p,b1=0;b1<r.length;r.length===c5||(0,A.u)(r),++b1){b8=r[b1]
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
c5=b7.$ti.i("K<1>")
c5=A.t(new A.K(b7,c5),c5.i("i.E"))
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
c3.j(0,b8,!n||d?new A.b(p,k):new A.b(k,p))
for(p=l.h(0,b8),p=new A.au(p,p.r,p.e,A.l(p).i("au<1,2>"));p.k();){c4=p.d
b4.j(0,c4.a,q+c4.b)}}return A.az(B.m,B.j,null,B.l,c3,h)}}
A.hU.prototype={
$1(a){return J.aj(u.j.a(a))>1},
$S:29}
A.hV.prototype={
$1(a){return u.p.a(a).c},
$S:2}
A.hW.prototype={
$1(a){var t=this.a.e.h(0,A.r(a))
t.toString
return J.d0(t)},
$S:0}
A.hX.prototype={
$2(a,b){return new A.E(A.r(a),A.Y(b)+this.a,u.fm)},
$S:49}
A.hY.prototype={
$1(a){var t=this.a.d.h(0,A.r(a))
t.toString
return J.d0(t)},
$S:0}
A.iF.prototype={
$1(a){var t,s
A.r(a)
t=this.a
s=this.b
if(t.h(0,a).length>s){t=t.h(0,a)
if(!(s<t.length))return A.a(t,s)
s=t[s].N(0,this.c)
t=s}else t=!1
return t},
$S:0}
A.iG.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gU().b<t.b:a.gU().a<t.a},
$S:9}
A.iH.prototype={
$1(a){var t,s,r=this
A.r(a)
t=A.f([r.a,r.b],u.g)
s=A.t(r.c,u.z)
B.a.t(s,r.d.h(0,a).c)
return A.aw(t,s)},
$S:0}
A.iI.prototype={
$1(a){var t,s,r=this
A.r(a)
if(r.a.h(0,a).b){t=r.b.h(0,a)
t.toString
s=A.t(r.c,u.z)
B.a.t(s,r.d.h(0,a).c)
t=A.aw(t,s)}else t=!1
return t},
$S:0}
A.iN.prototype={}
A.dU.prototype={}
A.dV.prototype={
bW(d2,d3,d4,d5,d6,d7,d8,d9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0=this,d1=null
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
if(d9.gH().O(0,new A.dX(r,d6))){q=new A.e1(r)
p=new A.e6(q)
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
k=A.t(new A.O(d2,k.i("m(1)").a(p),j),j.i("q.E"))
j=A.v(d3)
i=j.i("O<1,k<b>>")
j=A.t(new A.O(d3,j.i("k<b>(1)").a(new A.dY(q)),i),i.i("q.E"))
h=d0.bW(k,j,d4,t,s,d7,l,n)
t=h.a
s=A.v(t)
n=s.i("O<1,b>")
t=A.t(new A.O(t,s.i("b(1)").a(q),n),n.i("q.E"))
s=h.b
n=A.v(s)
l=n.i("O<1,b>")
s=A.t(new A.O(s,n.i("b(1)").a(q),l),l.i("q.E"))
n=u.i
l=A.j(o,n)
for(k=h.c.gu(),k=k.gn(k);k.k();){j=k.gl()
i=j.a
j=J.b_(j.b,q,m)
j=A.t(j,j.$ti.i("q.E"))
l.j(0,i,j)}o=A.j(o,n)
for(n=h.d.gu(),n=n.gn(n);n.k();){k=n.gl()
j=k.a
k=J.b_(k.b,q,m)
k=A.t(k,k.$ti.i("q.E"))
o.j(0,j,k)}return A.iO(h.e,l,s,o,t)}g=new A.e_(r)
f=new A.e2(r)
e=new A.e5(r)
d=new A.e3(r)
c=new A.e0(r)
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
b=Math.max(A.jd(m),A.jd(l))
l=n.$ti.i("C<2>")
m=u.V
k=l.i("h(i.E)")
j=l.i("i.E")
a=A.aP(new A.C(n,l),k.a(f),j,m).V(0,B.o)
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
B.a.t(a5,A.aP(new A.C(n,l),g,j,m))
a6=B.a.V(a5,B.o)
a5=A.f([g.$1(d5)],a3)
B.a.t(a5,A.aP(new A.C(n,l),g,j,m))
a7=B.a.V(a5,B.C)
a8=new A.dW(d2)
a9=new A.e4(a8,d5,e,g,a6,a7)
b0=A.aF([a4],m)
if(i&&!a9.$1(a4)){b0.t(0,A.f([a1,a2],a3))
for(m=d2.length,b1=0;b1<d2.length;d2.length===m||(0,A.u)(d2),++b1){p=d2[b1]
l=d.$1(p)
if(typeof l!=="number")return l.W()
k=c.$1(p)
if(typeof k!=="number")return k.a8()
k=[l-t,k+t]
b2=0
for(;b2<2;++b2){b3=k[b2]
if(b3>=a1&&b3<=a2)b0.p(0,b3)}}}b4=A.t(b0,b0.$ti.c)
B.a.M(b4,new A.dZ(a4))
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
c0=d7.a5(new A.al(new A.m(m,l,k,j),new A.m(a3,a5,a3+0,a5+0),d4,!1,!1,0,0,1,0,1,d5,b9,d2,d3,B.f)).a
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
c6.j(0,m,new A.al(new A.m(l,k,l+0,k+0),s.b,d4,!1,!1,0,0,1,0,1,c7,n.h(0,m),d2,d3,B.f))}c8=d7.av(c6)
for(t=d9.gu(),t=t.gn(t),s=c1.a,m=c1.b,c9=b6;t.k();){l=t.gl().a
k=n.h(0,l)
k.toString
c7=e.$2(g.$1(k),b5)
k=c8.h(0,l).a
c4.j(0,l,k)
j=A.t(c2,o)
if(!(s===c7.a&&m===c7.b))j.push(c7)
i=A.v(k)
a3=new A.a1(k,1,d1,i.i("a1<1>"))
a3.a9(k,1,d1,i.c)
B.a.t(j,a3)
c5.j(0,l,j)
c9=c9&&a8.$1(k)}return A.iO(c9,c4,c3,c5,c2)}}
A.dX.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.gU().b<t.gU().b:a.gU().a<t.gU().a},
$S:9}
A.e1.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
s=a.b
return this.a?new A.b(t,-s):new A.b(-t,s)},
$S:32}
A.e6.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return A.cx(t.$1(new A.b(a.a,a.b)),t.$1(new A.b(a.c,a.d)))},
$S:3}
A.dY.prototype={
$1(a){var t=J.b_(u.i.a(a),this.a,u.H)
t=A.t(t,t.$ti.i("q.E"))
return t},
$S:51}
A.e_.prototype={
$1(a){u.H.a(a)
return this.a?a.a:a.b},
$S:6}
A.e2.prototype={
$1(a){u.H.a(a)
return this.a?a.b:a.a},
$S:6}
A.e5.prototype={
$2(a,b){return this.a?new A.b(a,b):new A.b(b,a)},
$S:52}
A.e3.prototype={
$1(a){return this.a?a.b:a.a},
$S:16}
A.e0.prototype={
$1(a){return this.a?a.d:a.c},
$S:16}
A.dW.prototype={
$1(a){return A.aw(u.i.a(a),this.a)},
$S:17}
A.e4.prototype={
$1(a){var t=this,s=t.a,r=t.b,q=t.c,p=u.g
return s.$1(A.f([r,q.$2(t.d.$1(r),a)],p))&&s.$1(A.f([q.$2(t.e,a),q.$2(t.f,a)],p))},
$S:15}
A.dZ.prototype={
$2(a,b){var t,s
A.Y(a)
A.Y(b)
t=this.a
s=B.d.F(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.d.F(a,b)},
$S:10}
A.b7.prototype={
ae(){return"PortSide."+this.b}}
A.al.prototype={
aw(a){var t=this
return new A.al(t.a,t.b,t.c,t.d,t.e,t.f,t.r,t.w,t.x,t.y,t.z,t.Q,t.as,u.w.a(a),t.ax)}}
A.a6.prototype={}
A.bq.prototype={
gaK(){return 12},
av(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.D.a(a)
t=A.j(u.N,u.M)
s=A.l(a)
r=A.ja(new A.C(a,s.i("C<2>")))
q=r==null
p=q?A.bs(B.p):A.iT(r)
s=s.i("K<1>")
s=A.t(new A.K(a,s),s.i("i.E"))
B.a.Z(s)
o=s.length
n=u.w
m=u.i
l=0
for(;l<s.length;s.length===o||(0,A.u)(s),++l){k=s[l]
j=a.h(0,k)
j.toString
if(q){n.a(p)
i=A.t(j.at,m)
B.a.t(i,p)
j=j.aw(i)}else j=j.aw(p)
h=this.a5(j)
t.j(0,k,h)
p.p(0,h.a)}return t}}
A.dE.prototype={
a7(a){var t,s
if(a.d)return B.P.a7(a)
t=a.z
if(t==null)t=A.cZ(a,a.a,!0,this.a)
s=a.Q
return new A.S(t,s==null?A.cZ(a,a.b,!1,this.a):s)},
a5(a){var t,s
if(a.d)return B.P.a5(a)
t=this.a7(a)
s=A.f([t.a],u.g)
B.a.t(s,a.ax)
s.push(t.b)
return new A.a6(A.ao(s,u.H),!1)}}
A.bV.prototype={
gaK(){return this.a},
bI(){var t,s=this,r=!0
if(s.at>=0)if(s.ax>=0)if(s.ay>=0)if(s.ch>=0){t=s.a
if(isFinite(t))if(!(t<0))if(s.b>=1){t=s.c
if(isFinite(t))if(!(t<0)){t=s.r
if(isFinite(t))if(!(t<0)){t=s.d
if(isFinite(t))if(!(t<0)){t=s.e
if(isFinite(t))if(!(t<0)){t=s.f
if(isFinite(t))if(!(t<=0)){t=s.w
if(isFinite(t))if(!(t<0)){r=s.x
r=!isFinite(r)||r<=0}}}}}}}}if(r)throw A.d(A.z("Invalid routing settings",null))},
av(b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=u.D
b8.a(b9)
b7.bI()
if(b7.Q||!b7.as)return b7.ci(b9,b7.bg(b9))
t=A.j(u.d6,u.S)
for(s=A.l(b9),r=new A.aa(b9,b9.r,b9.e,s.i("aa<2>"));r.k();){q=r.d
p=new A.S(q.a,q.b)
q=t.h(0,p)
t.j(0,p,(q==null?0:q)+1)}r=u.N
q=u.M
o=A.j(r,q)
for(n=[!0,!1],m=b7.a,l=u.T,k=u.z,j=u.E,i=u.H,h=s.i("K<1>"),g=h.i("i.E"),f=u.b7,e=0;e<2;++e){d=n[e]
c=A.j(f,b8)
b=A.t(new A.K(b9,h),g)
B.a.Z(b)
a=b.length
a0=0
for(;a0<b.length;b.length===a||(0,A.u)(b),++a0){a1=b[a0]
a2=b9.h(0,a1)
a2.toString
a3=!0
if(!o.A(a1)){a4=a2.a
a5=a2.b
a6=t.h(0,new A.S(a4,a5))
a6.toString
if(a6<=1)if(a2.ax.length===0)if(!a2.d)if(!a2.e){a3=a2.c
a3=(a3===B.c||a3===B.e?(a5.b+a5.d)/2<(a4.b+a4.d)/2:(a5.a+a5.c)/2<(a4.a+a4.c)/2)||a2.z!=null||a2.Q!=null}}if(a3)continue
a3=d?a2.b:a2.a
c.ah(new A.S(a3,a2.c),new A.h7()).j(0,a1,a2)}for(b=new A.aa(c,c.r,c.e,c.$ti.i("aa<2>"));b.k();){a=b.d
if(a.gm(a)<2)continue
a2=a.gH()
a2=a2.gD(a2).c
a7=a2===B.c||a2===B.e
a8=new A.h9(a7)
a2=A.j(r,j)
for(a3=a.gu(),a3=a3.gn(a3);a3.k();){a4=a3.gl()
a5=a4.a
a4=a4.b
a6=a4.a
a6=a8.$1(a7?new A.b((a6.a+a6.c)/2,a6.d):new A.b(a6.c,(a6.b+a6.d)/2))
a4=a4.b
a2.j(0,a5,new A.S(a6,a8.$1(a7?new A.b((a4.a+a4.c)/2,a4.b):new A.b(a4.a,(a4.b+a4.d)/2))))}a3=A.bh(k)
for(a=a.gH(),a=a.gn(a);a.k();){a4=a.gl()
for(a5=A.f([a4.a,a4.b],l),B.a.t(a5,a4.as),a4=a5.length,a0=0;a0<a5.length;a5.length===a4||(0,A.u)(a5),++a0)a3.p(0,a5[a0])}a=a3.$ti
a4=a.i("b2<1,m>")
a=A.t(new A.b2(a3,a.i("m(1)").a(new A.ha(a7)),a4),a4.i("i.E"))
a9=A.mG(m,a2,a)
if(a9!=null)for(a=new A.au(a9,a9.r,a9.e,A.l(a9).i("au<1,2>"));a.k();){b0=a.d
a2=b0.a
a3=J.b_(b0.b,a8,i)
a3=A.t(a3,a3.$ti.i("q.E"))
b1=A.an(b7.aH(a3),!1,i)
b1.$flags=3
o.j(0,a2,new A.a6(b1,!0))}}}b2=A.ja(new A.C(b9,s.i("C<2>")))
b8=o.$ti
n=b8.i("C<2>")
m=u.i
n=A.aP(new A.C(o,n),n.i("k<b>(i.E)").a(new A.h8()),n.i("i.E"),m)
b3=A.t(n,A.l(n).i("i.E"))
if(b2==null)b4=null
else{b4=A.iT(b2)
B.a.J(u.x.a(b3),b4.gb1(b4))}n=A.j(r,u.k)
for(s=new A.V(b9,s.i("V<1,2>")).gn(0),l=b4==null,k=u.w;s.k();){b0=s.d
j=b0.a
if(!o.A(j)){i=b0.b
if(l){k.a(b3)
f=A.t(i.at,m)
B.a.t(f,b3)
i=i.aw(f)}else i=i.aw(b4)
n.j(0,j,i)}}b8=b8.i("K<1>")
b5=A.bU(new A.K(o,b8),b8.i("i.E"))
o.t(0,b7.bg(n))
b6=b7.bs(b9,o,b5)
q=A.j(r,q)
b8=A.t(new A.K(b9,h),g)
B.a.Z(b8)
s=b8.length
e=0
for(;e<b8.length;b8.length===s||(0,A.u)(b8),++e){a1=b8[e]
r=b6.h(0,a1)
r.toString
q.j(0,a1,r)}return q},
bs(c3,c4,c5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=this
u.D.a(c3)
u.aB.a(c4)
u.C.a(c5)
if(c3.a>c2.ay||c2.at===0||c2.ax===0)return c4
t=A.l(c3)
s=A.ja(new A.C(c3,t.i("C<2>")))
if(s==null){r=u.i
q=A.bh(r)
for(p=new A.aa(c3,c3.r,c3.e,t.i("aa<2>"));p.k();)for(o=J.x(p.d.at);o.k();)q.p(0,r.a(o.gl()))
s=A.bs(q)}n=s.d+s.x
m=new A.fT()
r=m.$1(new A.C(c4,A.l(c4).i("C<2>")))
if(typeof r!=="number")return A.aY(r)
q=c2.ch
if(n+r>q)return c4
r=u.N
l=A.dn(c4,r,u.M)
p=A.l(l)
o=p.i("K<1>")
k=A.t(new A.K(l,o),o.i("i.E"))
o=A.j(r,u.S)
for(j=s.b,i=s.e,h=0;h<k.length;++h)o.j(0,k[h],j+i.length+h)
g=A.f([],u.B)
for(h=0;h<j+i.length;++h)g.push(s.bd(h))
for(j=new A.aa(l,l.r,l.e,p.i("aa<2>"));j.k();){i=j.d.a
f=new A.bA(A.il(i))
f.aC(i)
g.push(f)}e=new A.hH(c2.f,c2.c,c2.d,c2.e,c2.r,g)
j=m.$1(new A.C(l,p.i("C<2>")))
if(typeof j!=="number")return A.aY(j)
d=n+j
t=t.i("K<1>")
c=A.t(new A.K(c3,t),t.i("i.E"))
B.a.Z(c)
for(t=c2.at,j=u.x,p=p.i("au<1,2>"),i=u.t,f=c2.ax,b=u.i,a=u.V,a0=0,a1=0;a1<t;++a1){a2=A.j(r,a)
for(a3=c.length,a4=0;a4<c.length;c.length===a3||(0,A.u)(c),++a4){a5=c[a4]
if(c5.B(0,a5))continue
a6=l.h(0,a5)
if(a6.b){a7=o.h(0,a5)
a7.toString
a7=e.b9(a7,a6.a)
a8=c3.h(0,a5)
a8.toString
a9=a7-c2.bp(a8)}else a9=1/0
if(a9>1e-7)a2.j(0,a5,a9)}a3=a2.$ti.i("K<1>")
b0=A.t(new A.K(a2,a3),a3.i("i.E"))
B.a.M(b0,new A.fS(a2))
for(a3=b0.length,b1=!1,a4=0;a4<b0.length;b0.length===a3||(0,A.u)(b0),++a4,a0=b2){a5=b0[a4]
b2=a0+1
if(a0>=f)return l
a7=l.h(0,a5)
a7.toString
a8=o.h(0,a5)
a8.toString
b3=a7.a
b4=e.b9(a8,b3)
a7=a7.b
if(a7){b5=c3.h(0,a5)
b5.toString
b5=b4<=c2.bp(b5)+1e-7}else b5=!1
if(b5)continue
b5=c3.h(0,a5)
b5.toString
b6=c3.h(0,a5).at
b6=A.iT(b6 instanceof A.ay?b6:A.bs(b6))
b7=A.f([],i)
for(b8=new A.au(l,l.r,l.e,p);b8.k();){b9=b8.d
if(b9.a!==a5)b7.push(b9.b.a)}B.a.J(j.a(b7),b6.gb1(b6))
c0=c2.a5(b5.aw(b6))
if(!c0.b)continue
b5=c0.a
c1=d+Math.max(0,b5.length-1)-Math.max(0,b3.length-1)
if(c1>q)continue
if(!a7||e.b9(a8,b5)<b4-1e-7){l.j(0,a5,c0)
b.a(b5)
a7=new A.bA(A.il(b5))
a7.aC(b5)
B.a.j(g,a8,a7)
d=c1
b1=!0}}if(!b1)break}return l},
ci(a,b){return this.bs(a,b,B.j)},
bp(a){var t,s,r,q,p,o,n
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
p=A.d_(s,a.a,p,!0).a===0===(A.d_(r,a.b,p,!1).a===0)?2:1
return n+p*this.c},
a7(a){var t,s,r,q,p,o=this,n=a.ax
if(n.length!==0){t=B.a.gD(n)
s=B.a.gP(n)
n=a.c
return new A.S(o.a7(new A.al(a.a,A.hs(t,0,0),n,!1,!1,0,a.r,a.w,0,1,a.z,t,B.w,B.p,B.f)).a,o.a7(new A.al(A.hs(s,0,0),a.b,n,!1,!1,0,0,1,a.x,a.y,s,a.Q,B.w,B.p,B.f)).b)}if(a.d){n=a.z
if(n==null)n=A.im(a.a,o.z)
r=a.Q
if(r==null){switch(o.z.a){case 1:r=B.A
break
case 3:r=B.R
break
case 0:r=B.S
break
case 2:r=B.t
break
default:r=null}r=A.im(a.a,r)}return new A.S(n,r)}q=o.y
if(q==null){n=a.c
q=n===B.c||n===B.e?B.t:B.A}n=o.Q
if(n&&!a.e&&a.z==null&&a.Q==null)return A.lb(a,A.cZ(a,a.a,!0,!0),A.cZ(a,a.b,!1,!0))
r=a.z
if(r==null){r=a.a
r=a.e?A.im(r,q):A.cZ(a,r,!0,n)}p=a.Q
if(p==null){p=a.b
n=a.e?A.im(p,q):A.cZ(a,p,!1,n)}else n=p
return new A.S(r,n)},
a5(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null
b0.bI()
t=b2.ax
if(t.length!==0){if(B.a.I(t,new A.hb()))throw A.d(A.z("Invalid waypoints",b1))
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
a3=b0.a5(new A.al(b,a1,r,!1,!1,0,q,p,o,n,d,a0,a2,i,B.f))
f=f&&a3.b
d=a3.a
if(!(s.length===0)){b=A.v(d)
a0=new A.a1(d,1,b1,b.i("a1<1>"))
a0.a9(d,1,b1,b.c)
d=a0}B.a.t(s,d)}return new A.a6(A.ao(s,u.H),f)}t=b2.f*b0.w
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
a7=A.d_(c,a5,q,!0)
a8=A.d_(a,a5,q,!1)
q=new A.hc()
p=!1
if(q.$2(B.a.gD(t).W(0,c),a7))if(q.$2(B.a.gP(t).W(0,a),a8)){t=A.f([a5],u.T)
B.a.t(t,b2.as)
t=A.aw(r,t)}else t=p
else t=p
if(t)return new A.a6(A.ao(r,u.H),!0)
t=A.f([a5],u.T)
r=b2.at
r=r instanceof A.ay?r:A.bs(r)
return b0.bD(c,a,a7,a8,a4,t,b2.as,r)}a9=b0.a7(b2)
c=a9.a
a=a9.b
r=b2.a
q=b2.c
a7=A.d_(c,r,q,!0)
p=b2.b
a8=A.d_(a,p,q,!1)
q=A.f([],u.T)
if(!r.gv(0))q.push(r)
if(!p.gv(0))q.push(p)
r=b2.at
r=r instanceof A.ay?r:A.bs(r)
return b0.bD(c,a,a7,a8,b0.a+t,q,b2.as,r)},
bD(b2,b3,b4,b5,b6,b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=u.q
b1.a(b7)
b1.a(b8)
b1=b0.a
t=A.cx(b2,b3).ab(b0.gbE()*4+b1*2+2)
s=A.t(b7,u.z)
for(r=b8.length,q=0;q<b8.length;b8.length===r||(0,A.u)(b8),++q){p=b8[q]
if(!p.au(t))o=!(isFinite(p.a)&&isFinite(p.b)&&isFinite(p.c)&&isFinite(p.d))
else o=!0
if(o)s.push(p)}n=new A.h_(b7,b8)
for(b1=A.aF([b1,b1/2,b1/4,Math.min(2,b1),0],u.V),b1=A.dO(b1,b1.r,b1.$ti.c),r=u.g,o=b0.b,m=A.v(s),l=m.i("m(1)"),m=m.i("O<1,m>"),k=m.i("q.E"),j=b3.a,i=b2.a,h=j-i,g=b3.b,f=b2.b,e=g-f,e=h*h+e*e,h=b4.a,d=b4.b,c=b5.a,b=b5.b,a=b1.$ti.c;b1.k();){a0=b1.d
if(a0==null)a0=a.a(a0)
a1=Math.min(Math.sqrt(e)/3,Math.min(b6,Math.max(1,a0+1)))
a2=new A.b(i+h*a1,f+d*a1)
a3=new A.b(j+c*a1,g+b*a1)
if(!A.aw(A.f([b2,a2],r),s)||!A.aw(A.f([a3,b3],r),s))continue
a4=A.t(new A.O(s,l.a(new A.fY(a0)),m),k)
a0=new A.fW(b0,a2,a3,a4,n,a0,b4,b5)
a5=new A.bI(o)
a6=a0.$3(b9,a5,!0)
if(a6==null&&b9.gm(0)!==0&&a5.b){a6=a0.$3(b9,new A.bI(o),!1)
if(a6==null)a6=a0.$3(A.bs(B.p),new A.bI(o),!0)}if(a6==null)continue
a0=A.f([b2],r)
B.a.t(a0,a6)
a0.push(b3)
a7=b0.aH(a0)
a8=B.a.O(a7,new A.fZ(t))
if(A.aw(a7,s))a0=a8||A.aw(a7,b8)
else a0=!1
if(a0){a9=A.an(a7,!1,u.H)
a9.$flags=3
return new A.a6(a9,!0)}}return new A.a6(A.ao(A.f([b2,b3],r),u.H),!1)},
aH(a){var t,s,r,q,p,o,n,m,l,k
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
gbE(){return Math.max(32,Math.max(this.a*2,this.f*3))},
gbB(){var t=this
return new A.f_(t.f,t.e,t.d,t.r)},
cr(c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=null
u.q.a(c2)
u.cm.a(c3)
for(t=c2.length,s=0;s<c2.length;c2.length===t||(0,A.u)(c2),++s){r=new A.h6(c2[s])
if(r.$1(c0)||r.$1(c1))return b9}q=new A.h3(A.lp(new A.h2(b8,c4,c0,c1)),c0,c1)
t=A.f([],u.t)
r=c0.a
p=c1.a
if(r===p||c0.b===c1.b)t.push(A.f([c0,c1],u.g))
o=c0.b
n=u.g
t.push(A.f([c0,new A.b(p,o),c1],n))
m=c1.b
t.push(A.f([c0,new A.b(r,m),c1],n))
for(l=t.length,k=b8.c,j=b9,i=1/0,s=0;s<t.length;t.length===l||(0,A.u)(t),++s){h=b8.aH(t[s])
if(h.length<2||!A.aw(h,c2))continue
g=new A.h4()
if(1>=h.length)return A.a(h,1)
f=h[1]
e=h[0]
e=g.$2(new A.b(f.a-e.a,f.b-e.b),c8)
if(typeof e!=="number")return e.aA()
if(!(e<0)){f=B.a.gP(h)
e=h.length
d=e-2
if(!(d>=0))return A.a(h,d)
d=h[d]
d=g.$2(new A.b(f.a-d.a,f.b-d.b),c6)
if(typeof d!=="number")return d.aA()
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
if(typeof e!=="number")return A.aY(e)
c+=e}if(c===0)return h
a1=b+c+(f-2)*k
if(a1<i){i=a1
j=h}}g=new A.h5()
for(a2=Math.abs(r-p)+Math.abs(o-m)+2*k,t=b8.f,a3=p-r,a4=m-o,a5=i,a6=0;a6<=24;a6=a7)for(l=(a6&1)===1,a7=a6+1,k=(a7>>>1)*t,f=a6>0,s=0;s<2;++s){a8=B.am[s]
a9=a8?a4:a3
b0=k*(l?1:-1)
if(Math.abs(b0)>=Math.abs(a9)/2&&f)continue
e=a8?o:r
b1=e+a9/2+b0
h=b8.aH(a8?A.f([c0,new A.b(r,b1),new A.b(p,b1),c1],n):A.f([c0,new A.b(b1,o),new A.b(b1,m),c1],n))
e=h.length
d=!0
if(e===4){if(1>=e)return A.a(h,1)
e=h[1]
e=g.$2(new A.b(e.a-r,e.b-o),c8)
if(typeof e!=="number")return e.aA()
if(!(e<0)){if(2>=h.length)return A.a(h,2)
e=h[2]
e=g.$2(new A.b(p-e.a,m-e.b),c6)
if(typeof e!=="number")return e.aA()
e=e<0||!A.aw(h,c2)}else e=d}else e=d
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
if(typeof d!=="number")return A.aY(d)
c+=d;++a}a1=a2+c
if(c===0&&a1<=i)return h
if(a1<a5){a5=a1
j=h}}b2=b8.gbE()
b3=A.cx(c0,c1)
for(r=[b3.ab(b2),b3.ab(b2*4),null],p=b8.b,o=A.v(c2),n=o.i("p(1)"),o=o.i("F<1>"),m=o.i("i.E"),s=0;s<3;++s){b4=r[s]
if(c5.a<=0){c5.b=!0
return b9}l=b4==null
if(l)b5=c3.$0()
else b5=A.t(new A.F(c2,n.a(b4.gar()),o),m)
b6=c4.be(b4,t)
b7=b8.cs(c0,c1,b5,b6,c5,c6,j,l?c5.a:Math.max(1,B.b.S(p,4)),c7,b4,c8,a5)
if(b7!=null)return b7}return b9},
cs(d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=null
u.q.a(d8)
u.f_.a(e2)
t=d6.a
s=d7.a
r=d4.bj(t,s,d8,e4?d9:d5,e5,!0)
q=d6.b
p=d7.b
o=d4.bj(q,p,d8,e4?d9:d5,e5,!1)
n=r.length
m=o.length
l=A.fV(o,q)*n+A.fV(r,t)
k=A.fV(o,p)*n+A.fV(r,s)
j=new A.h1(d4,s,p)
i=A.jO(d9,d4.gbB())
s=u.gs
h=A.af(n,d5,!1,s)
g=new A.h0(n,o,r,A.af(m,d5,!1,s),d8,h,i,d6,d7)
s=n*m
p=s<=1048576
s=p?A.af(B.b.S(s,64)+1,d5,!1,u.ca):d5
p=p?d5:A.kV(u.S,u.fZ)
f=new A.id(s,p)
e=l*3
d=j.$3(t,q,0)
t=new Float64Array(128)
q=new Float64Array(128)
c=new A.ib(t,q,new Float64Array(128))
c.bJ(0,d,d,e)
f.bf(e,0,e)
t=s!=null
q=d4.c
b=0
for(;;){a=c.d>0
if(a){a0=b+1
a1=b<e3&&e0.a>0
b=a0}else a1=!1
if(!a1)break
A:{--e0.a
a2=c.d1(0)
if(!f.cI(a2))break A
a3=B.b.S(a2,3)
a4=B.b.R(a2,3)
if(a3===k){a5=A.f([d7],u.g)
for(a6=a2;a6!==e;){q=B.b.S(a6,192)
if(t){if(!(q>=0&&q<s.length))return A.a(s,q)
q=s[q]}else q=p.h(0,q)
a6=B.d.bX(q.b[B.b.R(a6,192)])
a7=B.b.S(a6,3)
q=r[B.b.R(a7,n)]
a=B.b.ak(a7,n)
if(!(a>=0&&a<m))return A.a(o,a)
B.a.p(a5,new A.b(q,o[a]))}t=u.gx
t=A.t(new A.X(a5,t),t.i("q.E"))
return t}a8=B.b.ak(a3,n)
a9=B.b.R(a3,n)
b0=f.bO(a2)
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
c2=b1}c3=c0?r[B.b.R(c2,n)]:r[a9]
if(c0){if(!(a8>=0&&a8<m))return A.a(o,a8)
c4=o[a8]}else{c5=B.b.ak(c2,n)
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
c5=B.b.S(c8,192)
if(t){if(!(c5>=0&&c5<s.length))return A.a(s,c5)
c9=s[c5]}else c9=p.h(0,c5)
if(c9!=null&&c9.c[B.b.R(c8,192)]!==0)continue B
d0=f.cY(c1,c0)
if(isNaN(d0)){d0=g.$2(c1,c0)
c5=f.by(B.b.S(c1,64)).d
c6=B.b.R(c1,64)
d1=c0?0:1
d1=c6*2+d1
c5.$flags&2&&A.H(c5)
if(!(d1>=0&&d1<128))return A.a(c5,d1)
c5[d1]=d0}if(d0===1/0)continue B
c5=a&&a4!==c7?q:0
d2=b0+d0+c5
if(d2<f.bO(c8)){d3=j.$3(c3,c4,c7)
c5=d2+d3
if(c5>=e7)continue B
f.bf(c8,d2,a2)
c.bJ(0,c5,d3,c8)}}}}if(a)e0.b=!0
return e2},
bj(a,a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={}
u.q.a(a1)
t=a3==null
if(t)s=-1/0
else s=a4?a3.a:a3.b
if(t)r=1/0
else r=a4?a3.c:a3.d
q=J.N(a1)
p=q.gm(a1)
o=a2==null
n=o?8:2
o=o?null:a2.length
if(o==null)o=0
m=new Float64Array(4+p*n+(o/2|0)*3)
b.a=0
l=new A.fR(b,s,r,m)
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
g+=2}e=A.iP(m,0,b.a)
B.h.Z(e)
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
d=c}}return A.iP(m,0,d)}}
A.h7.prototype={
$0(){return A.j(u.N,u.k)},
$S:55}
A.h9.prototype={
$1(a){u.H.a(a)
return this.a?new A.b(a.b,a.a):a},
$S:32}
A.ha.prototype={
$1(a){u.z.a(a)
return this.a?new A.m(a.b,a.a,a.d,a.c):a},
$S:3}
A.h8.prototype={
$1(a){return u.M.a(a).a},
$S:56}
A.fT.prototype={
$1(a){return u.cS.a(a).T(0,0,new A.fU(),u.S)},
$S:57}
A.fU.prototype={
$2(a,b){return A.A(a)+Math.max(0,u.M.a(b).a.length-1)},
$S:58}
A.fS.prototype={
$2(a,b){var t,s,r
A.r(a)
A.r(b)
t=this.a
s=t.h(0,b)
s.toString
t=t.h(0,a)
t.toString
r=B.d.F(s,t)
return r===0?B.k.F(a,b):r},
$S:7}
A.fP.prototype={
$1(a){return(this.a?a.c-a.a:a.d-a.b)/4},
$S:16}
A.fQ.prototype={
$2(a,b){return this.a?new A.b(b.a,a.b):new A.b(a.a,b.b)},
$S:59}
A.fO.prototype={
$2(a,b){return A.aw(A.f([a,b],u.g),this.a.as)},
$S:34}
A.hb.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.hc.prototype={
$2(a,b){var t=a.a,s=b.b,r=a.b,q=b.a
return t*s===r*q&&t*q+r*s>0},
$S:34}
A.h_.prototype={
$1(a){var t,s,r,q,p=A.f([],u.T)
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.u)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}for(t=this.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.u)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}return p},
$S:61}
A.fY.prototype={
$1(a){return u.z.a(a).ab(this.a)},
$S:3}
A.fW.prototype={
$3(a,b,c){var t=this,s=t.w
return t.a.cr(t.b,t.c,t.d,new A.fX(t.e,t.f),a,b,new A.b(-s.a,-s.b),c,t.r)},
$S:62}
A.fX.prototype={
$0(){return this.a.$1(this.b)},
$S:63}
A.fZ.prototype={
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
A.h6.prototype={
$1(a){var t=a.a,s=this.a,r=!1
if(t>s.a)if(t<s.c){t=a.b
t=t>s.b&&t<s.d}else t=r
else t=r
return t},
$S:1}
A.h2.prototype={
$0(){var t=this,s=t.a
return A.jO(t.b.be(A.cx(t.c,t.d).ab(1),s.f),s.gbB())},
$S:64}
A.h3.prototype={
$2(a,b){var t=a.b,s=b.b,r=this.a,q=this.b,p=this.c,o=a.a
if(t===s){s=b.a
p=r.bC().b4(!0,Math.min(o,s),Math.max(o,s),t,q,p)
t=p}else t=r.bC().b4(!1,Math.min(t,s),Math.max(t,s),o,q,p)
return t},
$S:11}
A.h4.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:11}
A.h5.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:11}
A.h1.prototype={
$3(a,b,c){var t=Math.abs(a-this.b),s=Math.abs(b-this.c),r=t>0,q=!0
if(!(r&&s>0))if(!(r&&c===2)){r=s>0&&c===1
q=r}r=q?this.a.c:0
return t+s+r},
$S:66}
A.h0.prototype={
$2(a,b){var t,s,r,q,p,o,n=this,m=n.a,l=B.b.R(a,m),k=B.b.ak(a,m)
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
if(r==null){r=A.jG(n.e,t,!0)
B.a.j(m,k,r)
p=r}else p=r}else{m=n.f
if(!(l<m.length))return A.a(m,l)
r=m[l]
if(r==null){r=A.jG(n.e,t,!1)
B.a.j(m,l,r)
p=r}else p=r}for(m=p.length,o=0;o<m;o+=2){if(q>p[o]){r=o+1
if(!(r<m))return A.a(p,r)
r=s<p[r]}else r=!1
if(r)return 1/0}return q-s+n.r.b4(b,s,q,t,n.w,n.x)},
$S:67}
A.fR.prototype={
$1(a){var t,s,r=this
if(a>=r.b&&a<=r.c){t=r.d
s=r.a.a++
t.$flags&2&&A.H(t)
if(!(s<t.length))return A.a(t,s)
t[s]=a}},
$S:36}
A.id.prototype={
aU(a){var t=this.a
if(t!=null){if(!(a>=0&&a<t.length))return A.a(t,a)
t=t[a]}else t=this.b.h(0,a)
return t},
by(a){var t,s=this.a
if(s!=null){if(!(a>=0&&a<s.length))return A.a(s,a)
t=s[a]
if(t==null){t=A.jV()
B.a.j(s,a,t)
s=t}else s=t}else s=this.b.ah(a,A.mp())
return s},
bO(a){var t=this.aU(B.b.S(a,192))
if(t==null)return 1/0
return t.a[B.b.R(a,192)]},
cI(a){var t,s=this.aU(B.b.S(a,192))
s.toString
t=B.b.R(a,192)
s=s.c
if(s[t]!==0)return!1
s.$flags&2&&A.H(s)
s[t]=1
return!0},
bf(a,b,c){var t=this.by(B.b.S(a,192)),s=B.b.R(a,192),r=t.a
r.$flags&2&&A.H(r)
r[s]=b
r=t.b
r.$flags&2&&A.H(r)
r[s]=c},
cY(a,b){var t,s,r,q=this.aU(B.b.S(a,64))
if(q==null)return 0/0
t=q.d
s=B.b.R(a,64)
r=b?0:1
r=s*2+r
if(!(r>=0&&r<128))return A.a(t,r)
return t[r]}}
A.bJ.prototype={}
A.ib.prototype={
bJ(a,b,c,d){var t,s,r,q=this,p=q.d,o=q.a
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
for(;s>0;s=r){r=B.b.b0(s-1,1)
if(!q.aX(b,c,d,r))break
q.bv(r,s)}p=q.a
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
aX(a,b,c,d){var t,s,r=this.a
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
bv(a,b){var t,s=this.a,r=s.length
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
d1(a){var t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=j.length
if(0>=i)return A.a(j,0)
t=B.d.bX(j[0])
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
r=k.aX(j,i,r[l],m)
j=r}else j=!1
if(j)m=l
if(k.aX(q,p,o,m))break
k.bv(m,n)}j=k.a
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
A.bI.prototype={}
A.cD.prototype={
c7(a,b){var t,s,r,q=this,p=u.Z,o=A.f([],p),n=A.f([],p),m=A.f([],p)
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
else B.a.p(m,t)}}p=new A.i1(a)
s=u.gN
r=s.a(p.$2(o,1))
q.b!==$&&A.jk()
q.b=r
r=s.a(p.$2(n,0))
q.c!==$&&A.jk()
q.c=r
p=s.a(p.$2(m,-1))
q.d!==$&&A.jk()
q.d=p},
b4(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k=this,j=new A.i0(k,a,b,c,d,e,f)
if(a){t=k.b
t===$&&A.dS()
s=t}else{t=k.c
t===$&&A.dS()
s=t}r=a?1:0
t=k.a.a
q=d+t
p=A.jP(s,r,d-t)
t=s.length
o=0
for(;;){if(p<t){n=p+r
if(!(n<t))return A.a(s,n)
n=s[n]<=q}else n=!1
if(!n)break
n=j.$2(s,p)
if(typeof n!=="number")return A.aY(n)
o+=n
p+=4}if(a){t=k.c
t===$&&A.dS()
m=t}else{t=k.b
t===$&&A.dS()
m=t}l=a?0:1
p=A.jP(m,l,b)
t=m.length
for(;;){if(p<t){n=p+l
if(!(n<t))return A.a(m,n)
n=m[n]<c}else n=!1
if(!n)break
n=j.$2(m,p)
if(typeof n!=="number")return A.aY(n)
o+=n
p+=4}p=0
for(;;){t=k.d
t===$&&A.dS()
if(!(p<t.length))break
t=j.$2(t,p)
if(typeof t!=="number")return A.aY(t)
o+=t
p+=4}return o}}
A.i1.prototype={
$2(a,b){var t,s,r,q
u.L.a(a)
if(b>=0)B.a.M(a,new A.i2(this.a,b))
t=a.length
s=new Float64Array(t*4)
for(t=this.a,r=0;r<a.length;++r){q=r*4
B.h.a1(s,q,q+4,t,a[r])}return s},
$S:69}
A.i2.prototype={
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
$S:23}
A.i0.prototype={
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
return p.a.a.c2(p.b,p.c,p.d,p.e,t,s,r,a[q],p.f,p.r)},
$S:70}
A.iA.prototype={
$1(a){return u.E.a(a).a.a},
$S:37}
A.iB.prototype={
$1(a){return u.E.a(a).b.a},
$S:37}
A.iC.prototype={
$1(a){A.Y(a)
return a>=this.a&&a<=this.b},
$S:15}
A.iD.prototype={
$2(a,b){var t,s
A.Y(a)
A.Y(b)
t=this.a
s=B.d.F(Math.abs(a-t),Math.abs(b-t))
return s===0?B.d.F(a,b):s},
$S:10}
A.iE.prototype={
$1(a){return A.aw(u.i.a(a),this.a)},
$S:17}
A.dc.prototype={}
A.eF.prototype={
d0(a1,a2,a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
u.a1.a(a3)
u.fv.a(a1)
t=a0.a
s=!0
if(isFinite(t))if(!(t<=0)){s=a0.b
s=!isFinite(s)||s<=0||!isFinite(a2)||a2<0}if(s)throw A.d(A.z("Invalid group boundary routing settings",null))
s=u.N
r=A.j(s,u.R)
for(q=a3.length,p=0;p<q;++p){o=a3[p]
r.j(0,o.a,o)}n=new A.eG(a3,r)
m=n.$1(a4)
l=n.$1(a6)
k=A.j(s,u.i)
j=new A.eI(a1,k)
s=u.g
r=A.f([],s)
for(i=m.length,h=J.a8(l),p=0;p<m.length;m.length===i||(0,A.u)(m),++p){g=m[p]
if(!h.B(l,g))r.push(j.$2(g,a7))}s=A.f([],s)
for(i=A.v(l).i("X<1>"),h=new A.X(l,i),h=new A.L(h,h.gm(0),i.i("L<q.E>")),f=J.a8(m),i=i.i("q.E");h.k();){e=h.d
if(e==null)e=i.a(e)
if(!f.B(m,e))s.push(j.$2(e,a5))}d=A.f([],u.T)
c=Math.max(a0.b/2,a2+t+1)
for(p=0;p<q;++p){b=a3[p]
a=a1.h(0,b.a)
if(a==null||a.c-a.a<=0||a.d-a.b<=0)continue
t=new A.eJ(a0,k,b,c,d)
i=a.b
h=a.a
f=a.c
t.$4(!0,i,h,f)
e=a.d
t.$4(!0,e,h,f)
t.$4(!1,h,i,e)
t.$4(!1,f,i,e)}return new A.dc(r,s,d)}}
A.eG.prototype={
$1(a){var t,s,r=this.a,q=A.v(r),p=q.i("F<1>"),o=A.t(new A.F(r,q.i("p(1)").a(new A.eH(a)),p),p.i("i.E"))
if(o.length>1)throw A.d(A.z("Node belongs to multiple direct containers",null))
t=A.f([],u.s)
r=A.jz(o,u.R)
s=r==null?null:r.a
for(r=this.b;s!=null;){if(B.a.B(t,s)||!r.A(s))throw A.d(A.z("Invalid group hierarchy",null))
B.a.p(t,s)
s=r.h(0,s).c}return t},
$S:108}
A.eH.prototype={
$1(a){return u.R.a(a).e.a.B(0,this.a)},
$S:4}
A.eI.prototype={
$2(a,b){var t,s,r,q,p,o=this.a.h(0,a)
if(o==null||o.gv(0))throw A.d(A.z("Missing container bounds for "+a,null))
t=b.W(0,o.gU())
s=Math.max(Math.abs(t.a)/((o.c-o.a)/2),Math.abs(t.b)/((o.d-o.b)/2))
r=s===0?o.gbL():o.gU().a8(0,t.bc(0,s))
q=this.b
p=q.h(0,a)
if(p==null){p=A.f([],u.g)
q.j(0,a,p)
q=p}else q=p
B.a.p(q,r)
return r},
$S:73}
A.eJ.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m=this,l={},k=A.f([],u.fD),j=m.b.h(0,m.c.a)
if(j==null)j=B.f
t=j.length
s=m.d
r=0
for(;r<j.length;j.length===t||(0,A.u)(j),++r){q=j[r]
if(Math.abs((a?q.b:q.a)-b)<0.000001){p=a?q.a:q.b
B.a.p(k,new A.S(Math.max(c,p-s),Math.min(d,p+s)))}}B.a.M(k,new A.eL())
l.a=c
o=new A.eK(l,m.a,m.e,a,b)
for(j=k.length,r=0;r<k.length;k.length===j||(0,A.u)(k),++r){n=k[r]
o.$1(n.a)
l.a=Math.max(l.a,n.b)}o.$1(d)},
$S:74}
A.eL.prototype={
$2(a,b){var t=u.a6
return B.d.F(t.a(a).a,t.a(b).a)},
$S:75}
A.eK.prototype={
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
A.ay.prototype={
gm(a){return this.b+this.e.length},
sm(a,b){A.aZ(A.aA("Lanes are append-only"))},
h(a,b){var t,s
A.A(b)
t=this.b
if(b<t)t=this.a.h(0,b)
else{s=this.e
t=b-t
if(!(t>=0&&t<s.length))return A.a(s,t)
t=s[t]}return t},
j(a,b,c){u.i.a(c)
return A.aZ(A.aA("Lanes are append-only"))},
p(a,b){var t,s,r,q,p,o,n,m,l=this
u.i.a(b)
B.a.p(l.e,b)
t=J.N(b)
l.x=l.x+Math.max(0,t.gm(b)-1)
for(s=1;s<t.gm(b);++s){r=t.h(b,s-1)
q=t.h(b,s)
if(r.a===q.a&&r.b===q.b)continue
p=l.w
o=l.r
n=o.length
if(p*4===n){p=new Float64Array(n*2)
B.h.aj(p,0,o)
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
bd(a){var t,s,r,q,p=this,o=p.b
if(a<o)return p.a.bd(a)
t=a-o
for(o=p.f,s=p.e;r=o.length,r<=t;){if(!(r<s.length))return A.a(s,r)
r=s[r]
q=new A.bA(A.il(r))
q.aC(r)
B.a.p(o,q)}if(!(t>=0))return A.a(o,t)
return o[t]},
gbu(){return new A.aX(this.cl(),u.d9)},
cl(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m
return function $async$gbu(a,b,c){if(b===1){q.push(c)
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
be(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=new Float64Array(64),f=a==null,e=f?-1/0:a.a-a0,d=f?-1/0:a.b-a0,c=f?1/0:a.c+a0,b=f?1/0:a.d+a0
for(f=this.gbu(),t=f.$ti,f=new A.bb(f.a(),t.i("bb<1>")),t=t.c,s=0;f.k();){r=f.b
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
s+=4}}return A.iP(g,0,s)}}
A.f_.prototype={
c2(a,b,c,d,a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a?a0:a1,g=a?a1:a0,f=a?a2:a3,e=a?a3:a2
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
k=l.a8(0,new A.b(a2,a3).W(0,l).c1(0,m))
j=a?k.a:k.b
if(j<b||j>=c)return 0
if(m>0&&m<1)return i.c
return k.N(0,a4)||k.N(0,a5)?0:i.d}}
A.dx.prototype={
gaK(){return this.a},
a5(c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=this,c8=c7.a
if(!isFinite(c8)||c8<0||c7.b<2||c7.c<1)throw A.d(A.z("Invalid visibility routing limits",null))
t=c7.d.a5(c9)
if(c9.d||c9.e||t.a.length<2)return t
s=t.a
r=u.g
q=A.f([B.a.gD(s)],r)
B.a.t(q,c9.ax)
q.push(B.a.gP(s))
s=c9.a
p=c9.b
o=A.aF([s,p],u.z)
n=c9.as
o.t(0,n)
m=A.t(o,o.$ti.c)
l=c7.c
for(o=u.V,c8=A.aF([c8,c8/2,0],o),c8=A.dO(c8,c8.r,c8.$ti.c),k=u.gx,j=u.S,i=u.y,h=c7.b,g=u.H,f=u.T,e=A.v(n),d=e.i("p(1)"),c=e.i("F<1>"),b=e.i("m(1)"),e=e.i("ap<1,m>"),a=c8.$ti.c;c8.k();){a0=c8.d
if(a0==null)a0=a.a(a0)
a1=A.f([s,p],f)
B.a.t(a1,new A.ap(new A.F(n,d.a(new A.hf(c9)),c),b.a(new A.hg(a0)),e))
a2=A.f([],r)
a4=1
for(;;){a3=!1
if(!(a4<q.length)){a3=!0
break}a5=q[a4-1]
a6=q[a4]
a0=A.aF([a5,a6],g)
for(a7=a1.length,a8=0;a8<a1.length;a1.length===a7||(0,A.u)(a1),++a8){a9=a1[a8]
b0=a9.a
b1=a9.b
b2=a9.c
b3=a9.d
a0.t(0,A.f([new A.b(b0,b1),new A.b(b2,b1),new A.b(b0,b3),new A.b(b2,b3)],r))}b4=A.t(a0,a0.$ti.c)
a0=b4.length
if(a0>h||l<=0)break
b5=A.af(a0,1/0,!1,o)
a7=b4.length
b6=A.af(a7,-1,!1,j)
b0=b4.length
b7=A.af(b0,!1,!1,i)
B.a.j(b5,0,0)
b8=B.a.cS(b4,a6)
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
if(A.aw(A.f([b2,b4[c2]],r),a1)){B.a.j(b5,c2,c4)
B.a.j(b6,c2,c0)}}if(l<0)break}if(!(b8>=0&&b8<a0))return A.a(b5,b8)
if(!isFinite(b5[b8])||l<0)break
c5=A.f([],r)
c1=b8
while(c1>=0){if(!(c1<b4.length))return A.a(b4,c1)
B.a.p(c5,b4[c1])
if(!(c1<a7))return A.a(b6,c1)
c1=b6[c1]}a0=new A.X(c5,k)
a7=a2.length===0?0:1
b0=new A.a1(a0,a7,null,k.i("a1<q.E>"))
b0.a9(a0,a7,null,k.i("q.E"))
B.a.t(a2,b0);++a4}if(a3&&A.aw(a2,m)){c6=A.an(a2,!1,g)
c6.$flags=3
return new A.a6(c6,!0)}if(l<=0)break}return t}}
A.hf.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return!a.N(0,t.a)&&!a.N(0,t.b)},
$S:9}
A.hg.prototype={
$1(a){return u.z.a(a).ab(this.a)},
$S:3}
A.iy.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:1}
A.iz.prototype={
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
$S:107}
A.hH.prototype={
b9(a,b){var t,s,r=this,q=A.lh(u.i.a(b)),p=q.f,o=p+q.r*r.b,n=r.a*2+p*2e-7,m=q.b-n,l=q.d+n,k=q.c-n,j=q.e+n
for(p=r.f,t=0;t<p.length;++t){if(t===a)continue
s=p[t]
if(s.b>l||s.d<m||s.c>j||s.e<k)continue
o+=t<a?r.bz(s,q):r.bz(q,s)}return o},
bz(b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this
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
if(!(b0&&b1)){if(m==null){m=A.bh(q)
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
A.bA.prototype={
aC(a){var t,s,r,q,p,o,n,m,l,k=this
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
A.iJ.prototype={
$1(a){var t,s,r
A.dQ(a)
try{A.dQ(v.G.self).postMessage(B.u.bQ(A.mr(u.f.a(B.u.cL(A.r(a.data),null))),null))}catch(s){t=A.jl(s)
r=u.N
A.dQ(v.G.self).postMessage(B.u.bQ(A.ar(["error",J.be(t)],r,r),null))}},
$S:78}
A.R.prototype={}
A.fh.prototype={
a_(a,b){var t
A.je(b,u.bj,"T","register")
b.i("R<0>").a(a)
t=a.a
if(t.length===0||this.a.A(t))throw A.d(A.z("Duplicate or empty layout codec ID: "+t,null))
this.a.j(0,t,a)},
ag(a){var t,s=this.a,r=A.l(s).i("C<2>"),q=r.i("F<i.E>"),p=A.t(new A.F(new A.C(s,r),r.i("p(i.E)").a(new A.fG(a)),q),q.i("i.E"))
if(p.length!==1)throw A.d(A.aA("Expected exactly one layout codec for "+A.I(a.gL(a))+"; found "+p.length))
t=B.a.gc3(p)
s=t.b.$1(t.$ti.c.a(a))
if(s.A("type"))throw A.d(A.z("Layout configuration reserves type",null))
r=A.j(u.N,u.X)
r.j(0,"type",t.a)
r.t(0,s)
return r},
aa(a){var t,s=this.a.h(0,a.h(0,"type"))
if(s==null)throw A.d(A.db("Unknown layout algorithm: "+A.I(a.h(0,"type"))))
t=A.iU(a,u.N,u.X)
return s.c.$1(t)}}
A.fG.prototype={
$1(a){u.h1.a(a)
return!1},
$S:79}
A.fj.prototype={
$1(a){return A.ar(["base",this.a.ag(a.gb2()),"main",a.gdD(),"cross",a.gdq()],u.N,u.X)},
$S:80}
A.fk.prototype={
$1(a){u.G.a(a)
return new A.aR(this.a.aa(u.f.a(a.h(0,"base")).a6(0,u.N,u.X)),A.bK(a.h(0,"main")),A.bK(a.h(0,"cross")))},
$S:81}
A.fl.prototype={
$1(a){return A.ar(["columns",a.gdC()],u.N,u.X)},
$S:82}
A.fw.prototype={
$1(a){return new A.aU(A.A(u.G.a(a).h(0,"columns")))},
$S:83}
A.fy.prototype={
$1(a){return A.ar(["sweeps",a.gds(),"refinementBudget",a.gdr(),"dummies",a.gdE(),"ranking",a.gdM().gbS(),"fixedRanks",a.gdu()],u.N,u.X)},
$S:84}
A.fz.prototype={
$1(a){var t,s,r,q,p
u.G.a(a)
t=A.A(a.h(0,"sweeps"))
s=A.j7(a.h(0,"refinementBudget"))
if(s==null)s=2e4
r=A.A(a.h(0,"dummies"))
q=A.j7(a.h(0,"ranking"))
if(q==null)q=0
if(!(q>=0&&q<3))return A.a(B.M,q)
q=B.M[q]
p=u.fF.a(a.h(0,"fixedRanks"))
p=p==null?null:p.a6(0,u.N,u.S)
return new A.aD(t,r,s,q,p==null?B.O:p)},
$S:85}
A.fA.prototype={
$1(a){return A.j(u.N,u.X)},
$S:86}
A.fB.prototype={
$1(a){u.G.a(a)
return B.V},
$S:87}
A.fC.prototype={
$1(a){return A.ar(["angle",a.gdh()],u.N,u.X)},
$S:88}
A.fD.prototype={
$1(a){return new A.aQ(A.D(u.G.a(a).h(0,"angle")))},
$S:89}
A.fE.prototype={
$1(a){return A.ar(["iterations",a.gdA(),"length",a.gdw(),"theta",a.gdP()],u.N,u.X)},
$S:90}
A.fm.prototype={
$1(a){var t,s,r
u.G.a(a)
t=A.A(a.h(0,"iterations"))
s=A.D(a.h(0,"length"))
r=A.ij(a.h(0,"theta"))
if(r==null)r=null
return new A.aK(t,s,r==null?0.7:r)},
$S:91}
A.fn.prototype={
$1(a){var t,s,r,q,p,o=A.f([],u.gE)
for(t=a.gdR(),s=t.length,r=u.s,q=0;q<s;++q){p=t[q]
o.push(A.f([p.a,p.b],r))}return A.ar(["unions",o,"spacing",a.gdg()],u.N,u.X)},
$S:92}
A.fo.prototype={
$1(a){var t,s,r,q
u.G.a(a)
t=A.f([],u.eZ)
for(s=J.x(u._.a(a.h(0,"unions")));s.k();){r=s.gl()
q=J.N(r)
t.push(new A.S(A.r(q.h(r,0)),A.r(q.h(r,1))))}return new A.aL(t,A.D(a.h(0,"spacing")))},
$S:93}
A.fp.prototype={
$1(a){var t=this.a
return A.ar(["inner",t.ag(a.gdz()),"outer",t.ag(a.gdH()),"padding",a.gdI()],u.N,u.X)},
$S:94}
A.fq.prototype={
$1(a){var t,s
u.G.a(a)
t=this.a
s=u.f
return new A.aN(t.aa(s.a(a.h(0,"inner"))),t.aa(s.a(a.h(0,"outer"))),A.D(a.h(0,"padding")))},
$S:95}
A.fi.prototype={
$1(a){var t,s,r,q,p
u.et.a(a)
t=u.e3
s=A.f([],t)
for(r=a.length,q=0;q<r;++q){p=a[q]
s.push(A.f([p.gdl().gbS(),p.gdF()],t))}return s},
$S:96}
A.fF.prototype={
$1(a){var t,s,r,q,p,o,n,m=A.f([],u.fW)
for(t=J.x(u._.a(a)),s=u.U,r=u.N;t.k();){q=t.gl()
p=J.N(q)
o=A.A(p.h(q,0))
if(!(o>=0&&o<2))return A.a(B.v,o)
o=B.v[o]
n=A.an(A.an(s.a(p.h(q,1)),!0,r),!1,r)
n.$flags=3
m.push(new A.ax(o,n))}return m},
$S:97}
A.fr.prototype={
$1(a){var t,s,r,q,p,o=this.a.ag(a.gb2()),n=u.N,m=A.j(n,u.r)
for(t=a.gb3().gdJ().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
m.j(0,p.gaJ(),A.f([p.gY().gcN(),p.gY().gcO()],r))}t=this.b
return A.ar(["base",o,"pins",m,"align",t.$1(a.gb3().gdj()),"order",t.$1(a.gb3().gdG()),"gap",a.gb3().gde()],n,u.X)},
$S:98}
A.fs.prototype={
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
m=J.N(o)
p.j(0,n,new A.b(A.D(m.h(o,0)),A.D(m.h(o,1))))}t=this.b
o=t.$1(a.h(0,"align"))
t=t.$1(a.h(0,"order"))
n=A.D(a.h(0,"gap"))
m=u.v
return new A.aJ(s,new A.fg(A.ad(p,r,q),A.ao(o,m),A.ao(t,m),n))},
$S:99}
A.ft.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.a.ag(a.gb2()),f=a.gdm(),e=a.gdK(),d=a.gdn().gbS(),c=u.N,b=A.j(c,u.r)
for(t=a.gdO().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
b.j(0,p.gaJ(),A.f([p.gY().gcX(),p.gY().gd5(),p.gY().gd3(),p.gY().gcC()],r))}t=A.j(c,u.I)
for(s=a.gdB().gu(),o=s.length,n=u.gy,q=0;q<o;++q){p=s[q]
m=p.gaJ()
l=A.f([],n)
for(k=p.gY(),j=k.length,i=0;i<j;++i){h=k[i]
l.push(A.f([h.gdS(),h.gdv()],r))}t.j(0,m,l)}return A.ar(["base",g,"clearance",f,"ports",e,"conflict",d,"reservations",b,"labels",t],c,u.X)},
$S:100}
A.fu.prototype={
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
j=J.N(l)
n.j(0,k,new A.bz(A.D(j.h(l,0)),A.D(j.h(l,1)),A.D(j.h(l,2)),A.D(j.h(l,3))))}o=A.j(o,u.dx)
for(t=t.a(a.h(0,"labels")).gu(),t=t.gn(t),m=u.U,l=u.dN;t.k();){k=t.gl()
j=A.r(k.a)
i=A.f([],l)
for(k=J.x(m.a(k.b));k.k();){h=k.gl()
g=J.N(h)
i.push(new A.ag(A.D(g.h(h,0)),A.D(g.h(h,1))))}o.j(0,j,i)}return A.ld(s,r,p,o,q,n)},
$S:101}
A.fv.prototype={
$1(a){var t,s,r,q,p,o=this.a.ag(a.gb2()),n=a.gdN().ai(0),m=a.gdk(),l=u.N,k=u.r,j=A.j(l,k)
for(t=a.gdL().gu(),s=t.length,r=u.n,q=0;q<s;++q){p=t[q]
j.j(0,p.gaJ(),A.f([p.gY().gcN(),p.gY().gcO()],r))}k=A.j(l,k)
for(t=a.gdf().gu(),s=t.length,q=0;q<s;++q){p=t[q]
k.j(0,p.gaJ(),A.f([p.gY().gcX(),p.gY().gd5(),p.gY().gd3(),p.gY().gcC()],r))}return A.ar(["base",o,"region",n,"anchor",m,"positions",j,"bounds",k,"feedback",a.gdt().ai(0)],l,u.X)},
$S:102}
A.fx.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.G.a(a)
t=u.f
s=this.a.aa(t.a(a.h(0,"base")))
r=u._
q=u.N
p=A.an(r.a(a.h(0,"region")),!0,q)
o=A.cX(a.h(0,"anchor"))
n=u.H
m=A.j(q,n)
for(l=t.a(a.h(0,"positions")).gu(),l=l.gn(l);l.k();){k=l.gl()
j=A.r(k.a)
k=k.b
i=J.N(k)
m.j(0,j,new A.b(A.D(i.h(k,0)),A.D(i.h(k,1))))}l=u.z
k=A.j(q,l)
for(t=t.a(a.h(0,"bounds")).gu(),t=t.gn(t);t.k();){j=t.gl()
i=A.r(j.a)
j=j.b
h=J.N(j)
k.j(0,i,new A.m(A.D(h.h(j,0)),A.D(h.h(j,1)),A.D(h.h(j,2)),A.D(h.h(j,3))))}t=A.iV(r.a(a.h(0,"feedback")),q)
l=A.ad(k,q,l)
t=A.hT(t,q)
return new A.aS(s,A.hT(p,q),A.ad(m,q,n),o,l,t)},
$S:103}
A.hQ.prototype={
$1(a){return A.D(this.a.h(0,a))},
$S:13};(function aliases(){var t=J.bf.prototype
t.c4=t.q
t=A.B.prototype
t.bh=t.a1
t=A.bq.prototype
t.bg=t.av})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._instance_1u,q=hunkHelpers._static_1,p=hunkHelpers._static_0,o=hunkHelpers.installStaticTearOff
t(J,"m_","l1",18)
s(J.y.prototype,"ga2","B",8)
r(A.ae.prototype,"gbN","A",8)
t(A,"mk","l8",18)
s(A.aW.prototype,"ga2","B",8)
r(A.bw.prototype,"gbN","A",8)
s(A.aV.prototype,"ga2","B",8)
q(A,"mn","lR",30)
q(A,"ke","lo",105)
r(A.m.prototype,"gar","au",9)
p(A,"mp","lA",106)
s(A.ay.prototype,"gb1","p",76)
q(A,"mJ","le",39)
o(A,"ki",2,null,["$1$2","$2"],["kk",function(a,b){return A.kk(a,b,u.o)}],38,0)
o(A,"kh",2,null,["$1$2","$2"],["kj",function(a,b){return A.kj(a,b,u.o)}],38,0)
q(A,"io","kL",39)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.n,null)
r(A.n,[A.iR,J.dg,A.cy,J.bn,A.i,A.ca,A.G,A.ak,A.U,A.hS,A.L,A.co,A.ac,A.cg,A.T,A.ba,A.bw,A.cb,A.bG,A.b8,A.hZ,A.fN,A.fJ,A.aE,A.aa,A.au,A.i5,A.ih,A.aG,A.dK,A.ie,A.bb,A.cH,A.dN,A.a2,A.B,A.cK,A.cV,A.cI,A.dP,A.d5,A.d7,A.i9,A.dI,A.cz,A.i3,A.b3,A.E,A.by,A.bZ,A.b,A.ag,A.m,A.J,A.a4,A.eh,A.fH,A.bv,A.a5,A.ax,A.fg,A.eA,A.cC,A.hd,A.f0,A.bz,A.iN,A.dU,A.dV,A.al,A.a6,A.bq,A.id,A.bJ,A.ib,A.bI,A.cD,A.dc,A.eF,A.f_,A.hH,A.bA,A.R,A.fh])
r(J.dg,[J.dj,J.ci,J.cj,J.bS,J.bT,J.bR,J.br])
r(J.cj,[J.bf,J.y,A.bx,A.cs])
r(J.bf,[J.dw,J.c_,J.b5])
s(J.dh,A.cy)
s(J.eV,J.y)
r(J.bR,[J.ch,J.dk])
r(A.i,[A.c0,A.w,A.ap,A.F,A.bF,A.aX])
s(A.bo,A.c0)
s(A.cE,A.bo)
r(A.G,[A.bp,A.b6,A.cG,A.dL])
r(A.ak,[A.d4,A.e7,A.de,A.d3,A.dF,A.it,A.iv,A.i4,A.fL,A.i7,A.ei,A.ej,A.ek,A.es,A.et,A.en,A.eo,A.ep,A.eq,A.er,A.eu,A.ea,A.eg,A.eb,A.ee,A.ef,A.ed,A.ez,A.he,A.eE,A.eN,A.eO,A.eP,A.eQ,A.eR,A.eS,A.f5,A.f6,A.f7,A.fa,A.f8,A.f9,A.fc,A.fd,A.fe,A.ff,A.hi,A.hk,A.hh,A.hq,A.hr,A.ht,A.hy,A.hv,A.hw,A.hF,A.hG,A.hE,A.hu,A.hR,A.hI,A.hN,A.hJ,A.hK,A.hM,A.hU,A.hV,A.hW,A.hY,A.iF,A.iG,A.iH,A.iI,A.dX,A.e1,A.e6,A.dY,A.e_,A.e2,A.e3,A.e0,A.dW,A.e4,A.h9,A.ha,A.h8,A.fT,A.fP,A.hb,A.h_,A.fY,A.fW,A.fZ,A.h6,A.h1,A.fR,A.iA,A.iB,A.iC,A.iE,A.eG,A.eH,A.eJ,A.eK,A.hf,A.hg,A.iy,A.iz,A.iJ,A.fG,A.fj,A.fk,A.fl,A.fw,A.fy,A.fz,A.fA,A.fB,A.fC,A.fD,A.fE,A.fm,A.fn,A.fo,A.fp,A.fq,A.fi,A.fF,A.fr,A.fs,A.ft,A.fu,A.fv,A.fx,A.hQ])
r(A.d4,[A.e8,A.eW,A.iu,A.fK,A.fM,A.ia,A.el,A.em,A.fI,A.e9,A.ev,A.ex,A.ey,A.ew,A.eC,A.eD,A.eM,A.f2,A.f4,A.fb,A.f3,A.hj,A.hl,A.hn,A.ho,A.hp,A.hx,A.hz,A.hA,A.hB,A.hC,A.hO,A.hL,A.hX,A.e5,A.dZ,A.fU,A.fS,A.fQ,A.fO,A.hc,A.h3,A.h4,A.h5,A.h0,A.i1,A.i2,A.i0,A.iD,A.eI,A.eL])
r(A.U,[A.bt,A.cA,A.dl,A.dH,A.dB,A.dJ,A.ck,A.d1,A.b0,A.cB,A.dG,A.bC,A.d6])
r(A.w,[A.q,A.cf,A.K,A.C,A.V,A.bE,A.cJ])
r(A.q,[A.a1,A.O,A.X,A.cn,A.dM,A.cF])
s(A.b2,A.ap)
r(A.ba,[A.c1,A.c2])
s(A.S,A.c1)
s(A.cP,A.c2)
s(A.c4,A.bw)
s(A.bD,A.c4)
s(A.cc,A.bD)
s(A.ae,A.cb)
r(A.b8,[A.cd,A.cQ,A.cW])
s(A.ce,A.cd)
s(A.aO,A.de)
s(A.cu,A.cA)
r(A.dF,[A.dD,A.bO])
r(A.cs,[A.dp,A.a7])
r(A.a7,[A.cL,A.cN])
s(A.cM,A.cL)
s(A.bi,A.cM)
s(A.cO,A.cN)
s(A.cr,A.cO)
r(A.bi,[A.dq,A.cp])
r(A.cr,[A.dr,A.cq,A.ds,A.dt,A.du,A.ct,A.dv])
s(A.c3,A.dJ)
s(A.aW,A.cQ)
s(A.aV,A.cW)
s(A.dm,A.ck)
s(A.eX,A.d5)
r(A.d7,[A.eZ,A.eY])
s(A.i8,A.i9)
r(A.b0,[A.cw,A.dd])
r(A.dI,[A.aM,A.bg,A.bP,A.bu,A.bX,A.b7])
r(A.a5,[A.aI,A.aJ,A.aK,A.aL,A.aN,A.aD,A.aQ,A.aR,A.aS,A.aT,A.aU])
r(A.d3,[A.ec,A.eB,A.f1,A.hm,A.hD,A.h7,A.fX,A.h2])
r(A.bq,[A.dE,A.bV,A.dx])
s(A.ay,A.B)
t(A.cL,A.B)
t(A.cM,A.T)
t(A.cN,A.B)
t(A.cO,A.T)
t(A.c4,A.cV)
t(A.cW,A.dP)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",h:"double",ai:"num",e:"String",p:"bool",by:"Null",k:"List",n:"Object",o:"Map",W:"JSObject"},mangledNames:{},types:["p(e)","p(b)","e(J)","m(m)","p(a4)","p(J)","h(b)","c(e,e)","p(n?)","p(m)","c(h,h)","h(b,b)","h(h,ag)","h(e)","c(J)","p(h)","h(m)","p(k<b>)","c(@,@)","h(h,b)","E<e,b>(e,b)","k<e>()","h(h,e)","c(c,c)","E<@,@>(e,k<J>)","e(a4)","~(n?,n?)","m(m,m)","c(c,J)","p(k<J>)","@(@)","@(e)","b(b)","e(e)","p(b,b)","p(ax)","~(h)","h(+(b,b))","0^(0^,0^)<ai>","k<h>(b)","@(@,e)","m(o<e,b>)","m(e)","J(J)","h(h,m)","c(b,b)","0&()","h()","h(i<e>)","E<e,h>(e,h)","~()","k<b>(k<b>)","b(h,h)","p(+(c,c))","c(o<e,c>)","o<e,al>()","k<b>(a6)","c(i<a6>)","c(c,a6)","b(b,b)","c(J,J)","k<m>(h)","k<b>?(ay,bI,p)","k<m>()","cD()","~(@,@)","h(h,h,c)","h(c,p)","c(a4)","aC(k<c>,c)","h(aC,c)","c(a4,a4)","o<e,b>(aC)","b(e,b)","~(p,h,h,h)","c(+(h,h),+(h,h))","~(n?)","bv(e?)","by(W)","p(R<a5>)","o<e,n?>(aR)","aR(o<e,n?>)","o<e,n?>(aU)","aU(o<e,n?>)","o<e,n?>(aD)","aD(o<e,n?>)","o<e,n?>(aI)","aI(o<e,n?>)","o<e,n?>(aQ)","aQ(o<e,n?>)","o<e,n?>(aK)","aK(o<e,n?>)","o<e,n?>(aL)","aL(o<e,n?>)","o<e,n?>(aN)","aN(o<e,n?>)","k<n>(k<ax>)","k<ax>(n?)","o<e,n?>(aJ)","aJ(o<e,n?>)","o<e,n?>(aT)","aT(o<e,n?>)","o<e,n?>(aS)","aS(o<e,n?>)","c(c,e)","c(c)","bJ()","p(h,h,h,h)","k<e>(e)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.S&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cP&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.lI(v.typeUniverse,JSON.parse('{"b5":"bf","dw":"bf","c_":"bf","mS":"bx","dj":{"p":[],"M":[]},"ci":{"M":[]},"cj":{"W":[]},"bf":{"W":[]},"y":{"k":["1"],"w":["1"],"W":[],"i":["1"],"a9":["1"]},"dh":{"cy":[]},"eV":{"y":["1"],"k":["1"],"w":["1"],"W":[],"i":["1"],"a9":["1"]},"bn":{"Q":["1"]},"bR":{"h":[],"ai":[],"b1":["ai"]},"ch":{"h":[],"c":[],"ai":[],"b1":["ai"],"M":[]},"dk":{"h":[],"ai":[],"b1":["ai"],"M":[]},"br":{"e":[],"b1":["e"],"a9":["@"],"M":[]},"c0":{"i":["2"]},"ca":{"Q":["2"]},"bo":{"c0":["1","2"],"i":["2"],"i.E":"2"},"cE":{"bo":["1","2"],"c0":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"bp":{"G":["3","4"],"o":["3","4"],"G.K":"3","G.V":"4"},"bt":{"U":[]},"w":{"i":["1"]},"q":{"w":["1"],"i":["1"]},"a1":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"L":{"Q":["1"]},"ap":{"i":["2"],"i.E":"2"},"b2":{"ap":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"co":{"Q":["2"]},"O":{"q":["2"],"w":["2"],"i":["2"],"q.E":"2","i.E":"2"},"F":{"i":["1"],"i.E":"1"},"ac":{"Q":["1"]},"cf":{"w":["1"],"i":["1"],"i.E":"1"},"cg":{"Q":["1"]},"X":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"S":{"c1":[],"ba":[]},"cP":{"c2":[],"ba":[]},"cc":{"bD":["1","2"],"c4":["1","2"],"bw":["1","2"],"cV":["1","2"],"o":["1","2"]},"cb":{"o":["1","2"]},"ae":{"cb":["1","2"],"o":["1","2"]},"bF":{"i":["1"],"i.E":"1"},"bG":{"Q":["1"]},"cd":{"b8":["1"],"bB":["1"],"w":["1"],"i":["1"]},"ce":{"cd":["1"],"b8":["1"],"bB":["1"],"w":["1"],"i":["1"]},"de":{"ak":[],"b4":[]},"aO":{"ak":[],"b4":[]},"cu":{"U":[]},"dl":{"U":[]},"dH":{"U":[]},"ak":{"b4":[]},"d3":{"ak":[],"b4":[]},"d4":{"ak":[],"b4":[]},"dF":{"ak":[],"b4":[]},"dD":{"ak":[],"b4":[]},"bO":{"ak":[],"b4":[]},"dB":{"U":[]},"b6":{"G":["1","2"],"jC":["1","2"],"o":["1","2"],"G.K":"1","G.V":"2"},"K":{"w":["1"],"i":["1"],"i.E":"1"},"aE":{"Q":["1"]},"C":{"w":["1"],"i":["1"],"i.E":"1"},"aa":{"Q":["1"]},"V":{"w":["E<1,2>"],"i":["E<1,2>"],"i.E":"E<1,2>"},"au":{"Q":["E<1,2>"]},"c1":{"ba":[]},"c2":{"ba":[]},"bx":{"W":[],"M":[]},"cs":{"W":[]},"dp":{"W":[],"M":[]},"a7":{"at":["1"],"W":[],"a9":["1"]},"bi":{"B":["h"],"a7":["h"],"k":["h"],"at":["h"],"w":["h"],"W":[],"a9":["h"],"i":["h"],"T":["h"]},"cr":{"B":["c"],"a7":["c"],"k":["c"],"at":["c"],"w":["c"],"W":[],"a9":["c"],"i":["c"],"T":["c"]},"dq":{"bi":[],"B":["h"],"a7":["h"],"k":["h"],"at":["h"],"w":["h"],"W":[],"a9":["h"],"i":["h"],"T":["h"],"M":[],"B.E":"h","T.E":"h"},"cp":{"bi":[],"aC":[],"B":["h"],"a7":["h"],"k":["h"],"at":["h"],"w":["h"],"W":[],"a9":["h"],"i":["h"],"T":["h"],"M":[],"B.E":"h","T.E":"h"},"dr":{"B":["c"],"a7":["c"],"k":["c"],"at":["c"],"w":["c"],"W":[],"a9":["c"],"i":["c"],"T":["c"],"M":[],"B.E":"c","T.E":"c"},"cq":{"df":[],"B":["c"],"a7":["c"],"k":["c"],"at":["c"],"w":["c"],"W":[],"a9":["c"],"i":["c"],"T":["c"],"M":[],"B.E":"c","T.E":"c"},"ds":{"B":["c"],"a7":["c"],"k":["c"],"at":["c"],"w":["c"],"W":[],"a9":["c"],"i":["c"],"T":["c"],"M":[],"B.E":"c","T.E":"c"},"dt":{"B":["c"],"a7":["c"],"k":["c"],"at":["c"],"w":["c"],"W":[],"a9":["c"],"i":["c"],"T":["c"],"M":[],"B.E":"c","T.E":"c"},"du":{"B":["c"],"a7":["c"],"k":["c"],"at":["c"],"w":["c"],"W":[],"a9":["c"],"i":["c"],"T":["c"],"M":[],"B.E":"c","T.E":"c"},"ct":{"B":["c"],"a7":["c"],"k":["c"],"at":["c"],"w":["c"],"W":[],"a9":["c"],"i":["c"],"T":["c"],"M":[],"B.E":"c","T.E":"c"},"dv":{"j1":[],"B":["c"],"a7":["c"],"k":["c"],"at":["c"],"w":["c"],"W":[],"a9":["c"],"i":["c"],"T":["c"],"M":[],"B.E":"c","T.E":"c"},"dJ":{"U":[]},"c3":{"U":[]},"bb":{"Q":["1"]},"aX":{"i":["1"],"i.E":"1"},"cG":{"G":["1","2"],"kU":["1","2"],"o":["1","2"],"G.K":"1","G.V":"2"},"bE":{"w":["1"],"i":["1"],"i.E":"1"},"cH":{"Q":["1"]},"aW":{"b8":["1"],"jE":["1"],"bB":["1"],"w":["1"],"i":["1"]},"a2":{"Q":["1"]},"B":{"k":["1"],"w":["1"],"i":["1"]},"G":{"o":["1","2"]},"cJ":{"w":["2"],"i":["2"],"i.E":"2"},"cK":{"Q":["2"]},"bw":{"o":["1","2"]},"bD":{"c4":["1","2"],"bw":["1","2"],"cV":["1","2"],"o":["1","2"]},"cn":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"cI":{"Q":["1"]},"b8":{"bB":["1"],"w":["1"],"i":["1"]},"cQ":{"b8":["1"],"bB":["1"],"w":["1"],"i":["1"]},"aV":{"b8":["1"],"dP":["1"],"bB":["1"],"w":["1"],"i":["1"]},"dL":{"G":["e","@"],"o":["e","@"],"G.K":"e","G.V":"@"},"dM":{"q":["e"],"w":["e"],"i":["e"],"q.E":"e","i.E":"e"},"ck":{"U":[]},"dm":{"U":[]},"h":{"ai":[],"b1":["ai"]},"c":{"ai":[],"b1":["ai"]},"k":{"w":["1"],"i":["1"]},"ai":{"b1":["ai"]},"bB":{"w":["1"],"i":["1"]},"e":{"b1":["e"]},"dI":{"bQ":[]},"d1":{"U":[]},"cA":{"U":[]},"b0":{"U":[]},"cw":{"U":[]},"dd":{"U":[]},"cB":{"U":[]},"dG":{"U":[]},"bC":{"U":[]},"d6":{"U":[]},"cz":{"U":[]},"cF":{"q":["1"],"w":["1"],"i":["1"],"q.E":"1","i.E":"1"},"bZ":{"lk":[]},"aM":{"bQ":[]},"bg":{"bQ":[]},"aI":{"a5":[]},"bP":{"bQ":[]},"aJ":{"a5":[]},"aK":{"a5":[]},"aL":{"a5":[]},"aN":{"a5":[]},"bu":{"bQ":[]},"aD":{"a5":[]},"aQ":{"a5":[]},"aR":{"a5":[]},"aS":{"a5":[]},"bX":{"bQ":[]},"aT":{"a5":[]},"aU":{"a5":[]},"b7":{"bQ":[]},"dE":{"bq":[]},"bV":{"bq":[]},"ay":{"B":["k<b>"],"k":["k<b>"],"w":["k<b>"],"i":["k<b>"],"B.E":"k<b>"},"dx":{"bq":[]},"kX":{"k":["c"],"w":["c"],"i":["c"]},"j1":{"k":["c"],"w":["c"],"i":["c"]},"ln":{"k":["c"],"w":["c"],"i":["c"]},"kW":{"k":["c"],"w":["c"],"i":["c"]},"ll":{"k":["c"],"w":["c"],"i":["c"]},"df":{"k":["c"],"w":["c"],"i":["c"]},"lm":{"k":["c"],"w":["c"],"i":["c"]},"kT":{"k":["h"],"w":["h"],"i":["h"]},"aC":{"k":["h"],"w":["h"],"i":["h"]}}'))
A.lH(v.typeUniverse,JSON.parse('{"a7":1,"cQ":1,"cW":1,"d5":2,"d7":2}'))
var u=(function rtii(){var t=A.ah
return{v:t("ax"),bA:t("aI"),c:t("b1<@>"),fS:t("aJ"),p:t("J"),R:t("a4"),bj:t("a5"),M:t("a6"),k:t("al"),d:t("w<@>"),bU:t("U"),gN:t("aC"),cz:t("aK"),a:t("b4"),gV:t("aL"),e:t("aM"),cC:t("dc"),aH:t("aN"),F:t("aO<h>"),J:t("aO<c>"),cS:t("i<a6>"),x:t("i<k<b>>"),cs:t("i<e>"),bM:t("i<h>"),U:t("i<@>"),hb:t("i<c>"),fW:t("y<ax>"),b:t("y<J>"),l:t("y<a4>"),O:t("y<df>"),t:t("y<k<b>>"),fn:t("y<k<m>>"),gE:t("y<k<e>>"),gy:t("y<k<h>>"),d2:t("y<E<e,b>>"),e3:t("y<n>"),g:t("y<b>"),eZ:t("y<+(e,e)>"),aK:t("y<+(e,c)>"),fD:t("y<+(h,h)>"),ce:t("y<+(c,c)>"),cb:t("y<+(e,e,h)>"),T:t("y<m>"),B:t("y<bA>"),dN:t("y<ag>"),s:t("y<e>"),gf:t("y<cC>"),n:t("y<h>"),gn:t("y<@>"),Z:t("y<c>"),aP:t("a9<@>"),u:t("ci"),m:t("W"),cj:t("b5"),aU:t("at<@>"),dU:t("aD"),ea:t("R<aI>"),fb:t("R<aJ>"),h1:t("R<a5>"),bd:t("R<aK>"),cy:t("R<aL>"),ar:t("R<aN>"),g9:t("R<aD>"),h8:t("R<aQ>"),gF:t("R<aR>"),fT:t("R<aS>"),bq:t("R<aT>"),gD:t("R<aU>"),e2:t("bv"),ej:t("bg"),ha:t("cn<e>"),et:t("k<ax>"),j:t("k<J>"),a1:t("k<a4>"),dg:t("k<df>"),w:t("k<k<b>>"),I:t("k<k<h>>"),fN:t("k<E<e,b>>"),i:t("k<b>"),q:t("k<m>"),cm:t("k<m>()"),dx:t("k<ag>"),dy:t("k<e>"),r:t("k<h>"),_:t("k<@>"),L:t("k<c>"),au:t("E<e,b>"),fm:t("E<e,h>"),bz:t("E<@,@>"),aB:t("o<e,a6>"),D:t("o<e,al>"),h6:t("o<e,n>"),fK:t("o<e,b>"),fv:t("o<e,m>"),a0:t("o<e,h>"),g6:t("o<e,c>"),f:t("o<@,@>"),G:t("o<e,n?>"),d4:t("bi"),gu:t("a7<@>"),P:t("by"),K:t("n"),H:t("b"),fu:t("bV"),f0:t("b7"),c5:t("aQ"),gT:t("mT"),bQ:t("+()"),E:t("+(b,b)"),b7:t("+(m,aM)"),d6:t("+(m,m)"),fz:t("+(e,e)"),a6:t("+(h,h)"),dL:t("+(c,c)"),z:t("m"),aA:t("aR"),bf:t("aS"),gx:t("X<b>"),bJ:t("X<e>"),bk:t("aT"),W:t("bz"),C:t("bB<e>"),Y:t("ag"),N:t("e"),g2:t("aU"),dm:t("M"),ak:t("c_"),h:t("aV<e>"),fZ:t("bJ"),d9:t("aX<+(aC,c)>"),bn:t("aX<+(c,c)>"),y:t("p"),bB:t("p(e)"),V:t("h"),A:t("@"),S:t("c"),gs:t("aC?"),eH:t("jw<by>?"),an:t("W?"),f_:t("k<b>?"),bE:t("k<@>?"),fF:t("o<@,@>?"),X:t("n?"),dk:t("e?"),Q:t("dN?"),ca:t("bJ?"),fQ:t("p?"),cD:t("h?"),gt:t("c?"),cg:t("ai?"),o:t("ai"),cA:t("~(e,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a9=J.dg.prototype
B.a=J.y.prototype
B.b=J.ch.prototype
B.d=J.bR.prototype
B.k=J.br.prototype
B.aa=J.b5.prototype
B.ab=J.cj.prototype
B.h=A.cp.prototype
B.y=A.cq.prototype
B.Q=J.dw.prototype
B.B=J.c_.prototype
B.C=new A.aO(A.kh(),u.F)
B.U=new A.aO(A.kh(),u.J)
B.o=new A.aO(A.ki(),u.F)
B.D=new A.aO(A.ki(),u.J)
B.V=new A.aI()
B.W=new A.cg(A.ah("cg<0&>"))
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

B.u=new A.eX()
B.i=new A.hS()
B.q=new A.bP(0,"horizontal")
B.a3=new A.b3("Non-finite branch point")
B.a4=new A.b3("Invalid branch rectangle")
B.a5=new A.b3("Unsupported routing protocol")
B.a6=new A.b3("Unsupported branch protocol")
B.a7=new A.b3("Invalid route rectangle")
B.a8=new A.b3("Non-finite route point")
B.c=new A.aM(0,"topToBottom")
B.G=new A.aM(1,"leftToRight")
B.e=new A.aM(2,"bottomToTop")
B.H=new A.aM(3,"rightToLeft")
B.ac=new A.eY(null)
B.ad=new A.eZ(null)
B.I=new A.bu(0,"sources")
B.J=new A.bu(1,"sinks")
B.K=new A.bu(2,"compact")
B.n={}
B.O=new A.ae(B.n,[],A.ah("ae<e,c>"))
B.ae=new A.aD(4,1e4,2e4,B.K,B.O)
B.ah=new A.bg(0.5,1,"center")
B.af=new A.bg(0,0,"start")
B.ag=new A.bg(1,2,"end")
B.ai=t([B.af,B.ah,B.ag],A.ah("y<bg>"))
B.a2=new A.bP(1,"vertical")
B.v=t([B.q,B.a2],A.ah("y<bP>"))
B.R=new A.b7(0,"left")
B.t=new A.b7(1,"right")
B.S=new A.b7(2,"top")
B.A=new A.b7(3,"bottom")
B.L=t([B.R,B.t,B.S,B.A],A.ah("y<b7>"))
B.M=t([B.I,B.J,B.K],A.ah("y<bu>"))
B.aI=t([],u.b)
B.x=t([],u.l)
B.ak=t([],u.O)
B.p=t([],u.t)
B.f=t([],u.g)
B.w=t([],u.T)
B.aj=t([],u.dN)
B.m=t([],u.s)
B.al=t(["Spouse groups introduce feedback ancestry between groups."],u.s)
B.am=t([!0,!1],A.ah("y<p>"))
B.r=t([B.c,B.G,B.e,B.H],A.ah("y<aM>"))
B.av=new A.bX(0,"report")
B.T=new A.bX(1,"reject")
B.N=t([B.av,B.T],A.ah("y<bX>"))
B.an=t([1,1.15,1.35,1/0],u.n)
B.aJ=new A.ae(B.n,[],A.ah("ae<e,k<ag>>"))
B.ao=new A.ae(B.n,[],A.ah("ae<e,b>"))
B.l=new A.ae(B.n,[],A.ah("ae<e,m>"))
B.aK=new A.ae(B.n,[],A.ah("ae<e,bz>"))
B.z=new A.b(0,0)
B.ap=new A.b(0,1)
B.aq=new A.b(0,-1)
B.ar=new A.b(1,0)
B.as=new A.b(-1,0)
B.P=new A.bV(16,12e3,24,80,8,12,120,12,32,null,B.t,!0,!0,2,32,400,4096)
B.at=new A.m(0,0,0,0)
B.au=new A.bz(0,0,0,0)
B.j=new A.ce(B.n,0,A.ah("ce<e>"))
B.aw=A.aH("mN")
B.ax=A.aH("mO")
B.ay=A.aH("kT")
B.az=A.aH("aC")
B.aA=A.aH("kW")
B.aB=A.aH("df")
B.aC=A.aH("kX")
B.aD=A.aH("n")
B.aE=A.aH("ll")
B.aF=A.aH("lm")
B.aG=A.aH("ln")
B.aH=A.aH("j1")})();(function staticFields(){$.i6=null
$.av=A.f([],u.e3)
$.jH=null
$.js=null
$.jr=null
$.kf=null
$.kc=null
$.kn=null
$.iq=null
$.iw=null
$.jh=null
$.ic=A.f([],A.ah("y<k<n>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"mQ","kq",()=>A.ir("_$dart_dartClosure"))
t($,"mP","jm",()=>A.ir("_$dart_dartClosure_dartJSInterop"))
t($,"n4","kC",()=>A.f([new J.dh()],A.ah("y<cy>")))
t($,"mU","ks",()=>A.b9(A.i_({
toString:function(){return"$receiver$"}})))
t($,"mV","kt",()=>A.b9(A.i_({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"mW","ku",()=>A.b9(A.i_(null)))
t($,"mX","kv",()=>A.b9(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"n_","ky",()=>A.b9(A.i_(void 0)))
t($,"n0","kz",()=>A.b9(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"mZ","kx",()=>A.b9(A.jL(null)))
t($,"mY","kw",()=>A.b9(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"n2","kB",()=>A.b9(A.jL(void 0)))
t($,"n1","kA",()=>A.b9(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"n3","iK",()=>A.kl(B.aD))
t($,"mR","kr",()=>A.l6())})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bx,SharedArrayBuffer:A.bx,ArrayBufferView:A.cs,DataView:A.dp,Float32Array:A.dq,Float64Array:A.cp,Int16Array:A.dr,Int32Array:A.cq,Int8Array:A.ds,Uint16Array:A.dt,Uint32Array:A.du,Uint8ClampedArray:A.ct,CanvasPixelArray:A.ct,Uint8Array:A.dv})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.a7.$nativeSuperclassTag="ArrayBufferView"
A.cL.$nativeSuperclassTag="ArrayBufferView"
A.cM.$nativeSuperclassTag="ArrayBufferView"
A.bi.$nativeSuperclassTag="ArrayBufferView"
A.cN.$nativeSuperclassTag="ArrayBufferView"
A.cO.$nativeSuperclassTag="ArrayBufferView"
A.cr.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.mE
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=diagram_worker.js.map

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
if(a[b]!==t){A.nZ(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.k_(b)
return new t(c,this)}:function(){if(t===null)t=A.k_(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.k_(a).prototype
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
k4(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ji(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.k2==null){A.nM()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.h(A.kK("Return interceptor for "+A.O(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.iv
if(p==null)p=$.iv=A.jh(o)
q=r[p]}if(q!=null)return q
q=A.nR(a)
if(q!=null)return q
if(typeof a=="function")return B.a9
t=Object.getPrototypeOf(a)
if(t==null)return B.U
if(t===Object.prototype)return B.U
if(typeof r=="function"){p=$.iv
if(p==null)p=$.iv=A.jh(o)
Object.defineProperty(r,p,{value:B.C,enumerable:false,writable:true,configurable:true})
return B.C}return B.C},
kq(a,b){if(a<0||a>4294967295)throw A.h(A.au(a,0,4294967295,"length",null))
return J.m8(new Array(a),b)},
jH(a,b){if(a<0)throw A.h(A.H("Length must be a non-negative integer: "+a,null))
return A.e(new Array(a),b.i("D<0>"))},
dT(a,b){if(a<0)throw A.h(A.H("Length must be a non-negative integer: "+a,null))
return A.e(new Array(a),b.i("D<0>"))},
m8(a,b){var t=A.e(a,b.i("D<0>"))
t.$flags=1
return t},
m9(a,b){var t=u.J
return J.c8(t.a(a),t.a(b))},
c5(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cd.prototype
return J.cJ.prototype}if(typeof a=="string")return J.bR.prototype
if(a==null)return J.cI.prototype
if(typeof a=="boolean")return J.dU.prototype
if(Array.isArray(a))return J.D.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ba.prototype
if(typeof a=="symbol")return J.cf.prototype
if(typeof a=="bigint")return J.ce.prototype
return a}if(a instanceof A.n)return a
return J.ji(a)},
Y(a){if(typeof a=="string")return J.bR.prototype
if(a==null)return a
if(Array.isArray(a))return J.D.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ba.prototype
if(typeof a=="symbol")return J.cf.prototype
if(typeof a=="bigint")return J.ce.prototype
return a}if(a instanceof A.n)return a
return J.ji(a)},
N(a){if(a==null)return a
if(Array.isArray(a))return J.D.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ba.prototype
if(typeof a=="symbol")return J.cf.prototype
if(typeof a=="bigint")return J.ce.prototype
return a}if(a instanceof A.n)return a
return J.ji(a)},
nG(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cd.prototype
return J.cJ.prototype}if(a==null)return a
if(!(a instanceof A.n))return J.bA.prototype
return a},
nH(a){if(typeof a=="number")return J.bQ.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bA.prototype
return a},
nI(a){if(typeof a=="number")return J.bQ.prototype
if(typeof a=="string")return J.bR.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.bA.prototype
return a},
nJ(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.ba.prototype
if(typeof a=="symbol")return J.cf.prototype
if(typeof a=="bigint")return J.ce.prototype
return a}if(a instanceof A.n)return a
return J.ji(a)},
ab(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.c5(a).E(a,b)},
lI(a,b){if(typeof a=="number"&&typeof b=="number")return a-b
return J.nH(a).G(a,b)},
ka(a,b){if(typeof b==="number")if(Array.isArray(a)||A.nQ(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.N(a).h(a,b)},
lJ(a,b,c){return J.N(a).j(a,b,c)},
bq(a,b){return J.N(a).n(a,b)},
lK(a,b,c){return J.nJ(a).c4(a,b,c)},
aZ(a,b){return J.N(a).aK(a,b)},
c8(a,b){return J.nI(a).M(a,b)},
lL(a,b){return J.N(a).B(a,b)},
dz(a,b){return J.N(a).I(a,b)},
lM(a,b,c,d){return J.N(a).a4(a,b,c,d)},
kb(a,b){return J.N(a).N(a,b)},
en(a){return J.N(a).gA(a)},
B(a){return J.c5(a).gD(a)},
c9(a){return J.Y(a).gt(a)},
jE(a){return J.N(a).gJ(a)},
C(a){return J.N(a).gp(a)},
kc(a){return J.N(a).gv(a)},
ad(a){return J.Y(a).gl(a)},
kd(a){return J.N(a).gcf(a)},
lN(a){return J.c5(a).gO(a)},
eo(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.nG(a).gbo(a)},
lO(a,b,c){return J.N(a).aC(a,b,c)},
bH(a,b,c){return J.N(a).ac(a,b,c)},
lP(a,b){return J.N(a).R(a,b)},
lQ(a,b){return J.Y(a).sl(a,b)},
lR(a,b,c,d,e){return J.N(a).a0(a,b,c,d,e)},
dA(a,b){return J.N(a).a1(a,b)},
lS(a,b){return J.N(a).L(a,b)},
b_(a){return J.c5(a).q(a)},
dR:function dR(){},
dU:function dU(){},
cI:function cI(){},
cK:function cK(){},
bu:function bu(){},
e4:function e4(){},
bA:function bA(){},
ba:function ba(){},
ce:function ce(){},
cf:function cf(){},
D:function D(a){this.$ti=a},
dS:function dS(){},
fI:function fI(a){this.$ti=a},
bI:function bI(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bQ:function bQ(){},
cd:function cd(){},
cJ:function cJ(){},
bR:function bR(){}},A={jI:function jI(){},
cx(a,b,c){if(u.O.b(a))return new A.d7(a,b.i("@<0>").F(c).i("d7<1,2>"))
return new A.bK(a,b.i("@<0>").F(c).i("bK<1,2>"))},
ks(a){return new A.bS("Field '"+a+"' has been assigned during initialization.")},
mb(a){return new A.bS("Field '"+a+"' has not been initialized.")},
ma(a){return new A.bS("Field '"+a+"' has already been initialized.")},
y(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
bz(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
nr(a,b,c){return a},
k3(a){var t,s
for(t=$.aB.length,s=0;s<t;++s)if(a===$.aB[s])return!0
return!1},
bk(a,b,c,d){A.an(b,"start")
if(c!=null){A.an(c,"end")
if(b>c)A.aw(A.au(b,0,c,"start",null))}return new A.a5(a,b,c,d.i("a5<0>"))},
aU(a,b,c,d){if(u.O.b(a))return new A.b4(a,b,c.i("@<0>").F(d).i("b4<1,2>"))
return new A.ar(a,b,c.i("@<0>").F(d).i("ar<1,2>"))},
kH(a,b,c){var t="count"
if(u.O.b(a)){A.cv(b,t,u.S)
A.an(b,t)
return new A.cc(a,b,c.i("cc<0>"))}A.cv(b,t,u.S)
A.an(b,t)
return new A.bj(a,b,c.i("bj<0>"))},
fG(a,b,c){return new A.cb(a,b,c.i("cb<0>"))},
V(){return new A.ci("No element")},
kp(){return new A.ci("Too few elements")},
e8(a,b,c,d,e){if(c-b<=32)A.mo(a,b,c,d,e)
else A.mn(a,b,c,d,e)},
mo(a,b,c,d,e){var t,s,r,q,p,o
for(t=b+1,s=J.N(a);t<=c;++t){r=s.h(a,t)
q=t
for(;;){if(q>b){p=d.$2(s.h(a,q-1),r)
if(typeof p!=="number")return p.a_()
p=p>0}else p=!1
if(!p)break
o=q-1
s.j(a,q,s.h(a,o))
q=o}s.j(a,q,r)}},
mn(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k=B.c.V(a4-a3+1,6),j=a3+k,i=a4-k,h=B.c.V(a3+a4,2),g=h-k,f=h+k,e=J.N(a2),d=e.h(a2,j),c=e.h(a2,g),b=e.h(a2,h),a=e.h(a2,f),a0=e.h(a2,i),a1=a5.$2(d,c)
if(typeof a1!=="number")return a1.a_()
if(a1>0){t=c
c=d
d=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.a_()
if(a1>0){t=a0
a0=a
a=t}a1=a5.$2(d,b)
if(typeof a1!=="number")return a1.a_()
if(a1>0){t=b
b=d
d=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.a_()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(d,a)
if(typeof a1!=="number")return a1.a_()
if(a1>0){t=a
a=d
d=t}a1=a5.$2(b,a)
if(typeof a1!=="number")return a1.a_()
if(a1>0){t=a
a=b
b=t}a1=a5.$2(c,a0)
if(typeof a1!=="number")return a1.a_()
if(a1>0){t=a0
a0=c
c=t}a1=a5.$2(c,b)
if(typeof a1!=="number")return a1.a_()
if(a1>0){t=b
b=c
c=t}a1=a5.$2(a,a0)
if(typeof a1!=="number")return a1.a_()
if(a1>0){t=a0
a0=a
a=t}e.j(a2,j,d)
e.j(a2,h,b)
e.j(a2,i,a0)
e.j(a2,g,e.h(a2,a3))
e.j(a2,f,e.h(a2,a4))
s=a3+1
r=a4-1
q=J.ab(a5.$2(c,a),0)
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
A.e8(a2,a3,s-2,a5,a6)
A.e8(a2,r+2,a4,a5,a6)
if(q)return
if(s<j&&r>i){while(J.ab(a5.$2(e.h(a2,s),c),0))++s
while(J.ab(a5.$2(e.h(a2,r),a),0))--r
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
break}}A.e8(a2,s,r,a5,a6)}else A.e8(a2,s,r,a5,a6)},
bC:function bC(){},
cy:function cy(a,b){this.a=a
this.$ti=b},
bK:function bK(a,b){this.a=a
this.$ti=b},
d7:function d7(a,b){this.a=a
this.$ti=b},
d3:function d3(){},
io:function io(a,b){this.a=a
this.b=b},
b0:function b0(a,b){this.a=a
this.$ti=b},
bL:function bL(a,b){this.a=a
this.$ti=b},
eT:function eT(a,b){this.a=a
this.b=b},
eS:function eS(a){this.a=a},
bS:function bS(a){this.a=a},
i9:function i9(){},
r:function r(){},
x:function x(){},
a5:function a5(a,b,c,d){var _=this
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
ar:function ar(a,b,c){this.a=a
this.b=b
this.$ti=c},
b4:function b4(a,b,c){this.a=a
this.b=b
this.$ti=c},
cN:function cN(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a0:function a0(a,b,c){this.a=a
this.b=b
this.$ti=c},
M:function M(a,b,c){this.a=a
this.b=b
this.$ti=c},
aa:function aa(a,b,c){this.a=a
this.b=b
this.$ti=c},
bj:function bj(a,b,c){this.a=a
this.b=b
this.$ti=c},
cc:function cc(a,b,c){this.a=a
this.b=b
this.$ti=c},
cZ:function cZ(a,b,c){this.a=a
this.b=b
this.$ti=c},
bN:function bN(a){this.$ti=a},
cF:function cF(a){this.$ti=a},
bP:function bP(a,b,c){this.a=a
this.b=b
this.$ti=c},
cb:function cb(a,b,c){this.a=a
this.b=b
this.$ti=c},
ay:function ay(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
U:function U(){},
S:function S(a,b){this.a=a
this.$ti=b},
dr:function dr(){},
br(a,b,c){var t,s,r,q,p,o,n,m=A.aL(a.gH(),!0,b),l=m.length,k=0
for(;;){if(!(k<l)){t=!0
break}s=m[k]
if(typeof s!="string"||"__proto__"===s){t=!1
break}++k}if(t){r={}
for(q=0,k=0;k<m.length;m.length===l||(0,A.p)(m),++k,q=p){s=m[k]
c.a(a.h(0,s))
p=q+1
r[s]=q}o=A.aL(a.gS(),!0,c)
n=new A.ax(r,o,b.i("@<0>").F(c).i("ax<1,2>"))
n.$keys=m
return n}return new A.cA(A.mf(a,b,c),b.i("@<0>").F(c).i("cA<1,2>"))},
kj(){throw A.h(A.aF("Cannot modify unmodifiable Map"))},
m0(){throw A.h(A.aF("Cannot modify constant Set"))},
lv(a){var t=A.lu(a)
if(t!=null)return t
return"minified:"+a},
nQ(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
O(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.b_(a)
return t},
e5(a){var t,s=$.kA
if(s==null)s=$.kA=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
e6(a){var t,s,r,q
if(a instanceof A.n)return A.as(A.a_(a),null)
t=J.c5(a)
if(t===B.a8||t===B.aa||u.ak.b(a)){s=B.E(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.as(A.a_(a),null)},
kB(a){var t,s,r
if(a==null||typeof a=="number"||A.jX(a))return J.b_(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ao)return a.q(0)
if(a instanceof A.aW)return a.c_(!0)
t=$.lH()
for(s=0;s<1;++s){r=t[s].dE(a)
if(r!=null)return r}return"Instance of '"+A.e6(a)+"'"},
ai(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.b6(t,10)|55296)>>>0,t&1023|56320)}throw A.h(A.au(a,0,1114111,null,null))},
av(a){throw A.h(A.lc(a))},
a(a,b){if(a==null)J.ad(a)
throw A.h(A.je(a,b))},
je(a,b){var t,s="index",r=null
if(!A.l7(b))return new A.aQ(!0,b,s,r)
t=A.R(J.ad(a))
if(b<0||b>=t)return A.dO(b,t,a,r,s)
return new A.cV(r,r,!0,b,s,"Value not in range")},
ny(a,b,c){if(a<0||a>c)return A.au(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.au(b,a,c,"end",null)
return new A.aQ(!0,b,"end",null)},
lc(a){return new A.aQ(!0,a,null,null)},
cr(a){return a},
h(a){return A.a1(a,new Error())},
a1(a,b){var t
if(a==null)a=new A.d1()
b.dartException=a
t=A.o_
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
o_(){return J.b_(this.dartException)},
aw(a,b){throw A.a1(a,b==null?new Error():b)},
I(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.aw(A.mY(a,b,c),t)},
mY(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.d2("'"+t+"': Cannot "+p+" "+m+l+o)},
p(a){throw A.h(A.T(a))},
bn(a){var t,s,r,q,p,o
a=A.nW(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.e([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.il(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
im(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
kJ(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
jJ(a,b){var t=b==null,s=t?null:b.method
return new A.dV(a,s,t?null:b.receiver)},
k7(a){if(a==null)return new A.ha(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.c7(a,a.dartException)
return A.np(a)},
c7(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
np(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.b6(s,16)&8191)===10)switch(r){case 438:return A.c7(a,A.jJ(A.O(t)+" (Error "+r+")",null))
case 445:case 5007:A.O(t)
return A.c7(a,new A.cT())}}if(a instanceof TypeError){q=$.lx()
p=$.ly()
o=$.lz()
n=$.lA()
m=$.lD()
l=$.lE()
k=$.lC()
$.lB()
j=$.lG()
i=$.lF()
h=q.a8(t)
if(h!=null)return A.c7(a,A.jJ(A.v(t),h))
else{h=p.a8(t)
if(h!=null){h.method="call"
return A.c7(a,A.jJ(A.v(t),h))}else if(o.a8(t)!=null||n.a8(t)!=null||m.a8(t)!=null||l.a8(t)!=null||k.a8(t)!=null||n.a8(t)!=null||j.a8(t)!=null||i.a8(t)!=null){A.v(t)
return A.c7(a,new A.cT())}}return A.c7(a,new A.ec(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.d_()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.c7(a,new A.aQ(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.d_()
return a},
lq(a){if(a==null)return J.B(a)
if(typeof a=="object")return A.e5(a)
return J.B(a)},
nD(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.j(0,a[t],a[s])}return b},
nE(a,b){var t,s=a.length
for(t=0;t<s;++t)b.n(0,a[t])
return b},
n6(a,b,c,d,e,f){u._.a(a)
switch(A.R(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.h(new A.is("Unsupported number of arguments for wrapped closure"))},
nt(a,b){var t=a.$identity
if(!!t)return t
t=A.nu(a,b)
a.$identity=t
return t},
nu(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.n6)},
m_(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.e9().constructor.prototype):Object.create(new A.ca(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.ki(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.lW(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.ki(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
lW(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.h("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.lT)}throw A.h("Error in functionType of tearoff")},
lX(a,b,c,d){var t=A.kh
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
ki(a,b,c,d){if(c)return A.lZ(a,b,d)
return A.lX(b.length,d,a,b)},
lY(a,b,c,d){var t=A.kh,s=A.lU
switch(b?-1:a){case 0:throw A.h(new A.e7("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
lZ(a,b,c){var t,s
if($.kf==null)$.kf=A.ke("interceptor")
if($.kg==null)$.kg=A.ke("receiver")
t=b.length
s=A.lY(t,c,a,b)
return s},
k_(a){return A.m_(a)},
lT(a,b){return A.dn(v.typeUniverse,A.a_(a.a),b)},
kh(a){return a.a},
lU(a){return a.b},
ke(a){var t,s,r,q=new A.ca("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.h(A.H("Field name "+a+" not found.",null))},
jh(a){return v.getIsolateTag(a)},
oj(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
nR(a){var t,s,r,q,p,o=A.v($.lk.$1(a)),n=$.jf[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.jm[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.iI($.lb.$2(a,o))
if(r!=null){n=$.jf[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.jm[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.jo(t)
$.jf[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.jm[o]=t
return t}if(q==="-"){p=A.jo(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.lr(a,t)
if(q==="*")throw A.h(A.kK(o))
if(v.leafTags[o]===true){p=A.jo(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.lr(a,t)},
lr(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.k4(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
jo(a){return J.k4(a,!1,null,!!a.$iaz)},
nT(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.jo(t)
else return J.k4(t,c,null,null)},
nM(){if(!0===$.k2)return
$.k2=!0
A.nN()},
nN(){var t,s,r,q,p,o,n,m
$.jf=Object.create(null)
$.jm=Object.create(null)
A.nL()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.ls.$1(p)
if(o!=null){n=A.nT(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
nL(){var t,s,r,q,p,o,n=B.a_()
n=A.cq(B.a0,A.cq(B.a1,A.cq(B.F,A.cq(B.F,A.cq(B.a2,A.cq(B.a3,A.cq(B.a4(B.E),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.lk=new A.jj(q)
$.lb=new A.jk(p)
$.ls=new A.jl(o)},
cq(a,b){return a(b)||b},
nx(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
nW(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
G:function G(a,b){this.a=a
this.b=b},
di:function di(a,b){this.a=a
this.b=b},
cm:function cm(a,b,c){this.a=a
this.b=b
this.c=c},
cA:function cA(a,b){this.a=a
this.$ti=b},
cz:function cz(){},
ax:function ax(a,b,c){this.a=a
this.b=b
this.$ti=c},
c_:function c_(a,b){this.a=a
this.$ti=b},
c0:function c0(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cB:function cB(){},
cC:function cC(a,b,c){this.a=a
this.b=b
this.$ti=c},
dP:function dP(){},
aS:function aS(a,b){this.a=a
this.$ti=b},
cX:function cX(){},
il:function il(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cT:function cT(){},
dV:function dV(a,b,c){this.a=a
this.b=b
this.c=c},
ec:function ec(a){this.a=a},
ha:function ha(a){this.a=a},
ao:function ao(){},
dE:function dE(){},
dF:function dF(){},
ea:function ea(){},
e9:function e9(){},
ca:function ca(a,b){this.a=a
this.b=b},
e7:function e7(a){this.a=a},
bb:function bb(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fJ:function fJ(a){this.a=a},
h5:function h5(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
L:function L(a,b){this.a=a
this.$ti=b},
aK:function aK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
E:function E(a,b){this.a=a
this.$ti=b},
af:function af(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
z:function z(a,b){this.a=a
this.$ti=b},
aq:function aq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
jj:function jj(a){this.a=a},
jk:function jk(a){this.a=a},
jl:function jl(a){this.a=a},
aW:function aW(){},
c2:function c2(){},
cl:function cl(){},
nZ(a){throw A.a1(A.ks(a),new Error())},
em(){throw A.a1(A.mb(""),new Error())},
k6(){throw A.a1(A.ma(""),new Error())},
lt(){throw A.a1(A.ks(""),new Error())},
mu(a){var t=new A.iu(a)
return t.b=t},
iu:function iu(a){this.b=null
this.c=a},
ds(a){var t,s,r
if(u.aP.b(a))return a
t=J.Y(a)
s=A.am(t.gl(a),null,!1,u.A)
for(r=0;r<t.gl(a);++r)B.a.j(s,r,t.h(a,r))
return s},
mi(a,b,c){return new Float64Array(a,b,c)},
bo(a,b,c){if(a>>>0!==a||a>=c)throw A.h(A.je(b,a))},
bF(a,b,c){var t
if(!(a>>>0!==a))t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.h(A.ny(a,b,c))
return b},
bU:function bU(){},
cR:function cR(){},
iF:function iF(a){this.a=a},
dY:function dY(){},
ah:function ah(){},
bw:function bw(){},
cQ:function cQ(){},
dZ:function dZ(){},
cO:function cO(){},
e_:function e_(){},
cP:function cP(){},
e0:function e0(){},
e1:function e1(){},
e2:function e2(){},
cS:function cS(){},
e3:function e3(){},
de:function de(){},
df:function df(){},
dg:function dg(){},
dh:function dh(){},
jN(a,b){var t=b.c
return t==null?b.c=A.dl(a,"kn",[b.x]):t},
kE(a){var t=a.w
if(t===6||t===7)return A.kE(a.x)
return t===11||t===12},
mm(a){return a.as},
W(a){return A.iE(v.typeUniverse,a,!1)},
nP(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.bG(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
bG(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.bG(a0,t,a2,a3)
if(s===t)return a1
return A.kW(a0,s,!0)
case 7:t=a1.x
s=A.bG(a0,t,a2,a3)
if(s===t)return a1
return A.kV(a0,s,!0)
case 8:r=a1.y
q=A.cp(a0,r,a2,a3)
if(q===r)return a1
return A.dl(a0,a1.x,q)
case 9:p=a1.x
o=A.bG(a0,p,a2,a3)
n=a1.y
m=A.cp(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.jT(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.cp(a0,k,a2,a3)
if(j===k)return a1
return A.kX(a0,l,j)
case 11:i=a1.x
h=A.bG(a0,i,a2,a3)
g=a1.y
f=A.nm(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.kU(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.cp(a0,e,a2,a3)
p=a1.x
o=A.bG(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.jU(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.h(A.dC("Attempted to substitute unexpected RTI kind "+a))}},
cp(a,b,c,d){var t,s,r,q,p=b.length,o=A.iG(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.bG(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
nn(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.iG(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.bG(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
nm(a,b,c,d){var t,s=b.a,r=A.cp(a,s,c,d),q=b.b,p=A.cp(a,q,c,d),o=b.c,n=A.nn(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.ef()
t.a=r
t.b=p
t.c=n
return t},
e(a,b){a[v.arrayRti]=b
return a},
j9(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.nK(t)
return a.$S()}return null},
nO(a,b){var t
if(A.kE(b))if(a instanceof A.ao){t=A.j9(a)
if(t!=null)return t}return A.a_(a)},
a_(a){if(a instanceof A.n)return A.j(a)
if(Array.isArray(a))return A.u(a)
return A.jW(J.c5(a))},
u(a){var t=a[v.arrayRti],s=u.gn
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
j(a){var t=a.$ti
return t!=null?t:A.jW(a)},
jW(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.n4(a,t)},
n4(a,b){var t=a instanceof A.ao?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.mO(v.typeUniverse,t.name)
b.$ccache=s
return s},
nK(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.iE(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
at(a){return A.aX(A.j(a))},
k1(a){var t=A.j9(a)
return A.aX(t==null?A.a_(a):t)},
jY(a){var t
if(a instanceof A.aW)return A.nB(a.$r,a.b1())
t=a instanceof A.ao?A.j9(a):null
if(t!=null)return t
if(u.dm.b(a))return J.lN(a).a
if(Array.isArray(a))return A.u(a)
return A.a_(a)},
aX(a){var t=a.r
return t==null?a.r=new A.iD(a):t},
nB(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.a(r,0)
t=A.dn(v.typeUniverse,A.jY(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.kZ(v.typeUniverse,t,A.jY(r[s]))}return A.dn(v.typeUniverse,t,a)},
aP(a){return A.aX(A.iE(v.typeUniverse,a,!1))},
n3(a){var t=this
t.b=A.nl(t)
return t.b(a)},
nl(a){var t,s,r,q,p
if(a===u.K)return A.nc
if(A.c6(a))return A.ng
t=a.w
if(t===6)return A.n1
if(t===1)return A.l9
if(t===7)return A.n7
s=A.nk(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.c6)){a.f="$i"+r
if(r==="l")return A.na
if(a===u.m)return A.n9
return A.nf}}else if(t===10){q=A.nx(a.x,a.y)
p=q==null?A.l9:q
return p==null?A.l1(p):p}return A.n_},
nk(a){if(a.w===8){if(a===u.S)return A.l7
if(a===u.V||a===u.o)return A.nb
if(a===u.N)return A.ne
if(a===u.y)return A.jX}return null},
n2(a){var t=this,s=A.mZ
if(A.c6(t))s=A.mV
else if(t===u.K)s=A.l1
else if(A.ct(t)){s=A.n0
if(t===u.gs)s=A.mT
else if(t===u.I)s=A.iI
else if(t===u.fQ)s=A.mR
else if(t===u.cg)s=A.jV
else if(t===u.cD)s=A.mS
else if(t===u.an)s=A.mU}else if(t===u.S)s=A.R
else if(t===u.N)s=A.v
else if(t===u.y)s=A.bE
else if(t===u.o)s=A.a7
else if(t===u.V)s=A.a6
else if(t===u.m)s=A.iH
t.a=s
return t.a(a)},
n_(a){var t=this
if(a==null)return A.ct(t)
return A.ll(v.typeUniverse,A.nO(a,t),t)},
n1(a){if(a==null)return!0
return this.x.b(a)},
nf(a){var t,s=this
if(a==null)return A.ct(s)
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.c5(a)[t]},
na(a){var t,s=this
if(a==null)return A.ct(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.n)return!!a[t]
return!!J.c5(a)[t]},
n9(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
l8(a){if(typeof a=="object"){if(a instanceof A.n)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
mZ(a){var t=this
if(a==null){if(A.ct(t))return a}else if(t.b(a))return a
throw A.a1(A.l4(a,t),new Error())},
n0(a){var t=this
if(a==null||t.b(a))return a
throw A.a1(A.l4(a,t),new Error())},
l4(a,b){return new A.cn("TypeError: "+A.kO(a,A.as(b,null)))},
ld(a,b,c,d){if(A.ll(v.typeUniverse,a,b))return a
throw A.a1(A.mG("The type argument '"+A.as(a,null)+"' is not a subtype of the type variable bound '"+A.as(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
kO(a,b){return A.dJ(a)+": type '"+A.as(A.jY(a),null)+"' is not a subtype of type '"+b+"'"},
mG(a){return new A.cn("TypeError: "+a)},
aI(a,b){return new A.cn("TypeError: "+A.kO(a,b))},
n7(a){var t=this
return t.x.b(a)||A.jN(v.typeUniverse,t).b(a)},
nc(a){return a!=null},
l1(a){if(a!=null)return a
throw A.a1(A.aI(a,"Object"),new Error())},
ng(a){return!0},
mV(a){return a},
l9(a){return!1},
jX(a){return!0===a||!1===a},
bE(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a1(A.aI(a,"bool"),new Error())},
mR(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a1(A.aI(a,"bool?"),new Error())},
a6(a){if(typeof a=="number")return a
throw A.a1(A.aI(a,"double"),new Error())},
mS(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aI(a,"double?"),new Error())},
l7(a){return typeof a=="number"&&Math.floor(a)===a},
R(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a1(A.aI(a,"int"),new Error())},
mT(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a1(A.aI(a,"int?"),new Error())},
nb(a){return typeof a=="number"},
a7(a){if(typeof a=="number")return a
throw A.a1(A.aI(a,"num"),new Error())},
jV(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aI(a,"num?"),new Error())},
ne(a){return typeof a=="string"},
v(a){if(typeof a=="string")return a
throw A.a1(A.aI(a,"String"),new Error())},
iI(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a1(A.aI(a,"String?"),new Error())},
iH(a){if(A.l8(a))return a
throw A.a1(A.aI(a,"JSObject"),new Error())},
mU(a){if(a==null)return a
if(A.l8(a))return a
throw A.a1(A.aI(a,"JSObject?"),new Error())},
la(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.as(a[r],b)
return t},
nj(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.la(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.as(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
l5(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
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
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.as(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.as(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.as(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.as(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.as(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
as(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.as(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.as(a.x,b)+">"
if(m===8){q=A.no(a.x)
p=a.y
return p.length>0?q+("<"+A.la(p,b)+">"):q}if(m===10)return A.nj(a,b)
if(m===11)return A.l5(a,b,null)
if(m===12)return A.l5(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
no(a){var t=A.lu(a)
if(t!=null)return t
return"minified:"+a},
mP(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
mO(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.iE(a,b,!1)
else if(typeof n=="number"){t=n
s=A.dm(a,5,"#")
r=A.iG(t)
for(q=0;q<t;++q)r[q]=s
p=A.dl(a,b,r)
o[b]=p
return p}else return n},
mN(a,b){return A.l_(a.tR,b)},
mM(a,b){return A.l_(a.eT,b)},
iE(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.kY(a,null,b,!1)
s.set(b,t)
return t},
dn(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.kY(a,b,c,!0)
r.set(c,s)
return s},
kZ(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.jT(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
kY(a,b,c,d){return A.mD(A.mx(a,b,c,d))},
bD(a,b){b.a=A.n2
b.b=A.n3
return b},
dm(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.aM(null,null)
t.w=b
t.as=c
s=A.bD(a,t)
a.eC.set(c,s)
return s},
kW(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.mK(a,b,s,c)
a.eC.set(s,t)
return t},
mK(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.c6(b))if(!(b===u.P||b===u.v))if(t!==6)s=t===7&&A.ct(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.aM(null,null)
r.w=6
r.x=b
r.as=c
return A.bD(a,r)},
kV(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.mI(a,b,s,c)
a.eC.set(s,t)
return t},
mI(a,b,c,d){var t,s
if(d){t=b.w
if(A.c6(b)||b===u.K)return b
else if(t===1)return A.dl(a,"kn",[b])
else if(b===u.P||b===u.v)return u.eH}s=new A.aM(null,null)
s.w=7
s.x=b
s.as=c
return A.bD(a,s)},
mL(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.aM(null,null)
t.w=13
t.x=b
t.as=r
s=A.bD(a,t)
a.eC.set(r,s)
return s},
dk(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
mH(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
dl(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.dk(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.aM(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.bD(a,s)
a.eC.set(q,r)
return r},
jT(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.dk(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aM(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.bD(a,p)
a.eC.set(r,o)
return o},
kX(a,b,c){var t,s,r="+"+(b+"("+A.dk(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.aM(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.bD(a,t)
a.eC.set(r,s)
return s},
kU(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.dk(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.dk(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.mH(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.aM(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.bD(a,q)
a.eC.set(s,p)
return p},
jU(a,b,c,d){var t,s=b.as+("<"+A.dk(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.mJ(a,b,c,s,d)
a.eC.set(s,t)
return t},
mJ(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.iG(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.bG(a,b,s,0)
n=A.cp(a,c,s,0)
return A.jU(a,o,n,c!==n)}}m=new A.aM(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.bD(a,m)},
mx(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
mD(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.mz(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.kQ(a,s,m,l,!1)
else if(r===46)s=A.kQ(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.c1(a.u,a.e,l.pop()))
break
case 94:l.push(A.mL(a.u,l.pop()))
break
case 35:l.push(A.dm(a.u,5,"#"))
break
case 64:l.push(A.dm(a.u,2,"@"))
break
case 126:l.push(A.dm(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.mB(a,l)
break
case 38:A.mA(a,l)
break
case 63:q=a.u
l.push(A.kW(q,A.c1(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.kV(q,A.c1(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.my(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.kR(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.mE(a.u,a.e,p)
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
return A.c1(a.u,a.e,n)},
mz(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
kQ(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.mP(t,p.x)[q]
if(o==null)A.aw('No "'+q+'" in "'+A.mm(p)+'"')
d.push(A.dn(t,p,o))}else d.push(q)
return n},
mB(a,b){var t,s=a.u,r=A.kP(a,b),q=b.pop()
if(typeof q=="string")b.push(A.dl(s,q,r))
else{t=A.c1(s,a.e,q)
switch(t.w){case 11:b.push(A.jU(s,t,r,a.n))
break
default:b.push(A.jT(s,t,r))
break}}},
my(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.kP(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.c1(q,a.e,p)
r=new A.ef()
r.a=t
r.b=o
r.c=n
b.push(A.kU(q,s,r))
return
case-4:b.push(A.kX(q,b.pop(),t))
return
default:throw A.h(A.dC("Unexpected state under `()`: "+A.O(p)))}},
mA(a,b){var t=b.pop()
if(0===t){b.push(A.dm(a.u,1,"0&"))
return}if(1===t){b.push(A.dm(a.u,4,"1&"))
return}throw A.h(A.dC("Unexpected extended operation "+A.O(t)))},
kP(a,b){var t=b.splice(a.p)
A.kR(a.u,a.e,t)
a.p=b.pop()
return t},
c1(a,b,c){if(typeof c=="string")return A.dl(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.mC(a,b,c)}else return c},
kR(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.c1(a,b,c[t])},
mE(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.c1(a,b,c[t])},
mC(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.h(A.dC("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.h(A.dC("Bad index "+c+" for "+b.q(0)))},
ll(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.a8(a,b,null,c,null)
s.set(c,t)}return t},
a8(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.c6(d))return!0
t=b.w
if(t===4)return!0
if(A.c6(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.a8(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.v){if(r===7)return A.a8(a,b,c,d.x,e)
return d===q||d===u.v||r===6}if(d===u.K){if(t===7)return A.a8(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.a8(a,b.x,c,d,e))return!1
return A.a8(a,A.jN(a,b),c,d,e)}if(t===6)return A.a8(a,q,c,d,e)&&A.a8(a,b.x,c,d,e)
if(r===7){if(A.a8(a,b,c,d.x,e))return!0
return A.a8(a,b,c,A.jN(a,d),e)}if(r===6)return A.a8(a,b,c,q,e)||A.a8(a,b,c,d.x,e)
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
if(!A.a8(a,k,c,j,e)||!A.a8(a,j,e,k,c))return!1}return A.l6(a,b.x,c,d.x,e)}if(r===11){if(b===u.cj)return!0
if(q)return!1
return A.l6(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.n8(a,b,c,d,e)}if(p&&r===10)return A.nd(a,b,c,d,e)
return!1},
l6(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.a8(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.a8(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.a8(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.a8(a2,l[i],a6,h,a4))return!1}g=t.c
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
if(!A.a8(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
n8(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.dn(a,b,s[p])
return A.l0(a,q,null,c,d.y,e)}return A.l0(a,b.y,null,c,d.y,e)},
l0(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.a8(a,b[t],d,e[t],f))return!1
return!0},
nd(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.a8(a,s[t],c,r[t],e))return!1
return!0},
ct(a){var t=a.w,s=!0
if(!(a===u.P||a===u.v))if(!A.c6(a))if(t!==6)s=t===7&&A.ct(a.x)
return s},
c6(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
l_(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
iG(a){return a>0?new Array(a):v.typeUniverse.sEA},
aM:function aM(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
ef:function ef(){this.c=this.b=this.a=null},
iD:function iD(a){this.a=a},
ee:function ee(){},
cn:function cn(a){this.a=a},
kT(a,b,c){return 0},
aO:function aO(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aH:function aH(a,b){this.a=a
this.$ti=b},
m3(a,b){return new A.d9(a.i("@<0>").F(b).i("d9<1,2>"))},
jP(a,b){var t=a[b]
return t===a?null:t},
jR(a,b,c){if(c==null)a[b]=a
else a[b]=c},
jQ(){var t=Object.create(null)
A.jR(t,"<non-identifier-key>",t)
delete t["<non-identifier-key>"]
return t},
kv(a,b){return new A.bb(a.i("@<0>").F(b).i("bb<1,2>"))},
al(a,b,c){return b.i("@<0>").F(c).i("ku<1,2>").a(A.nD(a,new A.bb(b.i("@<0>").F(c).i("bb<1,2>"))))},
k(a,b){return new A.bb(a.i("@<0>").F(b).i("bb<1,2>"))},
jL(a){return new A.aG(a.i("aG<0>"))},
aA(a){return new A.aG(a.i("aG<0>"))},
aT(a,b){return b.i("kw<0>").a(A.nE(a,new A.aG(b.i("aG<0>"))))},
jS(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
ck(a,b,c){var t=new A.ak(a,b,c.i("ak<0>"))
t.c=a.e
return t},
jG(a,b){var t=J.C(a)
if(t.k())return t.gm()
return null},
mf(a,b,c){var t=A.kv(b,c)
a.N(0,new A.h6(t,b,c))
return t},
h7(a,b,c){var t=A.kv(b,c)
t.u(0,a)
return t},
kx(a,b){var t,s,r=A.jL(b)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.p)(a),++s)r.n(0,b.a(a[s]))
return r},
cg(a,b){var t=A.jL(b)
t.u(0,a)
return t},
mg(a,b){var t=u.J
return J.c8(t.a(a),t.a(b))},
jM(a){var t,s
if(A.k3(a))return"{...}"
t=new A.cj("")
try{s={}
B.a.n($.aB,a)
t.a+="{"
s.a=!0
a.N(0,new A.h9(s,t))
t.a+="}"}finally{if(0>=$.aB.length)return A.a($.aB,-1)
$.aB.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
mh(a){return 8},
mQ(){throw A.h(A.aF("Cannot change an unmodifiable set"))},
d9:function d9(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
it:function it(a){this.a=a},
bZ:function bZ(a,b){this.a=a
this.$ti=b},
da:function da(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aG:function aG(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ei:function ei(a){this.a=a
this.c=this.b=null},
ak:function ak(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
h6:function h6(a,b,c){this.a=a
this.b=b
this.c=c},
t:function t(){},
F:function F(){},
h8:function h8(a){this.a=a},
h9:function h9(a,b){this.a=a
this.b=b},
dc:function dc(a,b){this.a=a
this.$ti=b},
dd:function dd(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
dp:function dp(){},
ch:function ch(){},
bY:function bY(a,b){this.a=a
this.$ti=b},
cM:function cM(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
db:function db(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
bi:function bi(){},
dj:function dj(){},
ej:function ej(){},
bB:function bB(a,b){this.a=a
this.$ti=b},
co:function co(){},
dq:function dq(){},
ni(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.k7(s)
r=A.dK(String(t))
throw A.h(r)}r=A.j4(q)
return r},
j4(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.eg(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.j4(a[t])
return a},
kr(a,b,c){return new A.cL(a,b)},
mX(a){return a.ec()},
mv(a,b){return new A.ix(a,[],A.nv())},
mw(a,b,c){var t,s=new A.cj(""),r=A.mv(s,b)
r.aT(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
eg:function eg(a,b){this.a=a
this.b=b
this.c=null},
iw:function iw(a){this.a=a},
eh:function eh(a){this.a=a},
dG:function dG(){},
dI:function dI(){},
cL:function cL(a,b){this.a=a
this.b=b},
dW:function dW(a,b){this.a=a
this.b=b},
fK:function fK(){},
fM:function fM(a){this.b=a},
fL:function fL(a){this.a=a},
iy:function iy(){},
iz:function iz(a,b){this.a=a
this.b=b},
ix:function ix(a,b,c){this.c=a
this.a=b
this.b=c},
am(a,b,c,d){var t,s=c?J.jH(a,d):J.kq(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
aL(a,b,c){var t,s=A.e([],c.i("D<0>"))
for(t=J.C(a);t.k();)B.a.n(s,c.a(t.gm()))
if(b)return s
s.$flags=1
return s},
w(a,b){var t,s
if(Array.isArray(a))return A.e(a.slice(0),b.i("D<0>"))
t=A.e([],b.i("D<0>"))
for(s=J.C(a);s.k();)B.a.n(t,s.gm())
return t},
ag(a,b){var t=A.aL(a,!1,b)
t.$flags=3
return t},
kI(a,b,c){var t=J.C(b)
if(!t.k())return a
if(c.length===0){do a+=A.O(t.gm())
while(t.k())}else{a+=A.O(t.gm())
while(t.k())a=a+c+A.O(t.gm())}return a},
km(a){return a.gdO()},
bO(a,b,c){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(r.b===b)return r}throw A.h(A.cu(b,"name","No enum value with that name"))},
dJ(a){if(typeof a=="number"||A.jX(a)||a==null)return J.b_(a)
if(typeof a=="string")return JSON.stringify(a)
return A.kB(a)},
dC(a){return new A.dB(a)},
H(a,b){return new A.aQ(!1,null,b,a)},
cu(a,b,c){return new A.aQ(!0,a,b,c)},
cv(a,b,c){return a},
au(a,b,c,d,e){return new A.cV(b,c,!0,a,d,"Invalid value")},
bx(a,b,c){if(0>a||a>c)throw A.h(A.au(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.h(A.au(b,a,c,"end",null))
return b}return c},
an(a,b){if(a<0)throw A.h(A.au(a,0,null,b,null))
return a},
dO(a,b,c,d,e){return new A.dN(b,!0,a,e,"Index out of range")},
ko(a,b,c){if(0>a||a>=b)throw A.h(A.dO(a,b,c,null,"index"))
return a},
aF(a){return new A.d2(a)},
kK(a){return new A.eb(a)},
aN(a){return new A.ci(a)},
T(a){return new A.dH(a)},
dK(a){return new A.cH(a)},
m6(a,b){if(a<=0)return new A.bN(b.i("bN<0>"))
if(!b.i("0(c)").b(A.le()))throw A.h(A.H("Generator must be supplied or element type must allow integers","generator"))
return new A.d8(a,A.le(),b.i("d8<0>"))},
m7(a,b,c){var t,s
if(A.k3(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.e([],u.s)
B.a.n($.aB,a)
try{A.nh(a,t)}finally{if(0>=$.aB.length)return A.a($.aB,-1)
$.aB.pop()}s=A.kI(b,u.hf.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
fH(a,b,c){var t,s
if(A.k3(a))return b+"..."+c
t=new A.cj(b)
B.a.n($.aB,a)
try{s=t
s.a=A.kI(s.a,a,", ")}finally{if(0>=$.aB.length)return A.a($.aB,-1)
$.aB.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
mt(a){return A.R(a)},
nh(a,b){var t,s,r,q,p,o,n,m=a.gp(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.O(m.gm())
B.a.n(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.k()){if(k<=4){B.a.n(b,A.O(q))
return}s=A.O(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.k();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.n(b,"...")
return}}r=A.O(q)
s=A.O(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.n(b,n)
B.a.n(b,r)
B.a.n(b,s)},
ky(a,b,c,d,e){return new A.bL(a,b.i("@<0>").F(c).F(d).F(e).i("bL<1,2,3,4>"))},
aE(a,b,c,d,e,f,g,h,i,j){var t
if(B.b===c){t=J.B(a)
b=J.B(b)
return A.bz(A.y(A.y($.bp(),t),b))}if(B.b===d){t=J.B(a)
b=J.B(b)
c=J.B(c)
return A.bz(A.y(A.y(A.y($.bp(),t),b),c))}if(B.b===e){t=J.B(a)
b=J.B(b)
c=J.B(c)
d=J.B(d)
return A.bz(A.y(A.y(A.y(A.y($.bp(),t),b),c),d))}if(B.b===f){t=J.B(a)
b=J.B(b)
c=J.B(c)
d=J.B(d)
e=e.gD(e)
return A.bz(A.y(A.y(A.y(A.y(A.y($.bp(),t),b),c),d),e))}if(B.b===g){t=J.B(a)
b=J.B(b)
c=J.B(c)
d=J.B(d)
e=e.gD(e)
f=J.B(f)
return A.bz(A.y(A.y(A.y(A.y(A.y(A.y($.bp(),t),b),c),d),e),f))}if(B.b===h){t=J.B(a)
b=J.B(b)
c=J.B(c)
d=J.B(d)
e=e.gD(e)
f=J.B(f)
g=J.B(g)
return A.bz(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bp(),t),b),c),d),e),f),g))}if(B.b===i){t=J.B(a)
b=J.B(b)
c=J.B(c)
d=J.B(d)
e=e.gD(e)
f=J.B(f)
g=J.B(g)
h=h.gD(h)
return A.bz(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bp(),t),b),c),d),e),f),g),h))}if(B.b===j){t=J.B(a)
b=J.B(b)
c=J.B(c)
d=J.B(d)
e=e.gD(e)
f=J.B(f)
g=J.B(g)
h=h.gD(h)
i=J.B(i)
return A.bz(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bp(),t),b),c),d),e),f),g),h),i))}t=J.B(a)
b=J.B(b)
c=J.B(c)
d=J.B(d)
e=e.gD(e)
f=J.B(f)
g=J.B(g)
h=h.gD(h)
i=J.B(i)
j=J.B(j)
j=A.bz(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y(A.y($.bp(),t),b),c),d),e),f),g),h),i),j))
return j},
kG(a,b){return new A.bB(A.cg(a,b),b.i("bB<0>"))},
ed:function ed(){},
X:function X(){},
dB:function dB(a){this.a=a},
d1:function d1(){},
aQ:function aQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cV:function cV(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
dN:function dN(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
d2:function d2(a){this.a=a},
eb:function eb(a){this.a=a},
ci:function ci(a){this.a=a},
dH:function dH(a){this.a=a},
d_:function d_(){},
is:function is(a){this.a=a},
cH:function cH(a){this.a=a},
i:function i(){},
d8:function d8(a,b,c){this.a=a
this.b=b
this.$ti=c},
A:function A(a,b,c){this.a=a
this.b=b
this.$ti=c},
bV:function bV(){},
n:function n(){},
cj:function cj(a){this.a=a},
bX(a,b){var t=a.a,s=b.a,r=a.b,q=b.b
return new A.m(Math.min(t,s),Math.min(r,q),Math.max(t,s),Math.max(r,q))},
hx(a,b,c){var t=a.a-c/2,s=a.b-b/2
return new A.m(t,s,t+c,s+b)},
b:function b(a,b){this.a=a
this.b=b},
aj:function aj(a,b){this.a=a
this.b=b},
m:function m(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
a2(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=J.N(a0)
if(a.P(a0,new A.jr()))return!1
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
for(i=a1.length,p-=q,l-=m,h=0;h<a1.length;a1.length===i||(0,A.p)(a1),++h){g=a1[h]
f={}
e=g.c
d=!0
if(!(e<=o)){c=g.a
if(!(c>=n)){b=g.d
if(!(b<=k)){d=g.b
d=d>=j||e-c<=0||b-d<=0}}}if(d)continue
f.a=0
f.b=1
d=new A.js(f)
if(d.$4(q,p,g.a,e)&&d.$4(m,l,g.b,g.d)&&f.a<f.b)return!1}}return!0},
nw(a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=u.g
if(B.a.P(A.e([a3,a4,a5],a2),new A.ja()))return!1
t=A.bX(a3,a4).aN(A.bX(a5,a5))
s=new A.jd()
for(r=a6.length,q=a4.a,p=a3.a,o=q-p,n=a4.b,m=a3.b,l=n-m,k=a5.a,j=k-q,i=a5.b,h=i-n,g=p-k,f=m-i,e=u.n,d=u.T,c=0;c<a6.length;a6.length===r||(0,A.p)(a6),++c){b=a6[c]
a=b.c
a0=b.a
if(a-a0<=0||b.d-b.b<=0||!t.ao(b))continue
if(!A.a2(A.e([a3,a4,a5,a3],a2),A.e([b],d)))return!1
a=(a0+a)/2
a0=(b.b+b.d)/2
a1=A.e([s.$2(new A.b(o,l),new A.b(a-p,a0-m)),s.$2(new A.b(j,h),new A.b(a-q,a0-n)),s.$2(new A.b(g,f),new A.b(a-k,a0-i))],e)
if(B.a.X(a1,new A.jb())||B.a.X(a1,new A.jc()))return!1}return!0},
jr:function jr(){},
js:function js(a){this.a=a},
ja:function ja(){},
jd:function jd(){},
jb:function jb(){},
jc:function jc(){},
nq(a,b,c,d){var t,s,r,q,p,o,n,m,l=a.length
if(l===0)return B.j
t=A.k(u.I,u.a1)
for(s=0;s<l;++s){r=a[s]
J.bq(t.ad(r.c,new A.j6()),r)}l=u.N
q=u.z
p=A.k(l,q)
o=t.h(0,null)
if(o!=null)J.kb(o,new A.j8(b,t,p))
if(b.a===0||!B.a.gA(a).e)return p
n=A.jZ(new A.E(b,A.j(b).i("E<2>"))).aa(32)
m=c===B.e||c===B.w?0:32
return p.an(0,new A.j7(d,c,n,m,32-m),l,q)},
nU(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j,i=A.k(u.N,u.z)
for(t=b.a,s=t.c,r=s.length,q=0;q<r;++q){p=s[q]
o=p.a
n=t.bk(o)
m=a.h(0,o)
if(n.gl(0)===0||p.e){if(m!=null)i.j(0,o,m)
continue}l=new A.jp(n,b)
k=l.$1(c)
j=l.$1(d)
i.j(0,o,m==null?k:new A.m(k.a+m.a-j.a,k.b+m.b-j.b,k.c+m.c-j.c,k.d+m.d-j.d))}return i},
jZ(a){return J.lP(a,new A.j5())},
j6:function j6(){},
j8:function j8(a,b,c){this.a=a
this.b=b
this.c=c},
j7:function j7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jp:function jp(a,b){this.a=a
this.b=b},
jq:function jq(a,b){this.a=a
this.b=b},
j5:function j5(){},
kt(a,b,c,d,e,f){var t,s,r,q=u.A
q=A.k(q,q)
for(t=e.gK(),t=t.gp(t);t.k();){s=t.gm()
r=s.a
s=s.b
q.j(0,r,new A.aj(s.a,s.b))}q=new A.dX(a,A.br(q,u.N,u.Y),d,b,f,c)
q.cq(a,b,c,d,e,f)
return q},
aD(a,b,c,d,e){var t=u.N,s=u.z,r=A.br(c,t,s),q=A.br(d,t,u.H),p=A.kG(b,t)
t=A.ag(a,t)
return new A.bT(q,c.gS().a4(0,A.me(d,e),new A.h4(),s),r,p,t)},
me(a,b){var t,s,r,q,p,o,n,m,l
if(a.gt(a))return B.v
for(t=a.gK(),t=t.gp(t),s=0,r=0,q=0,p=0;t.k();){o=t.gm()
n=o.b
o=b.h(0,o.a)
o.toString
m=n.a
if(!isFinite(m)||!isFinite(n.b))throw A.h(A.aN("Layout produced non-finite coordinates."))
s=Math.min(s,m)
l=n.b
r=Math.min(r,l)
q=Math.max(q,m+o.a)
p=Math.max(p,l+o.b)}return new A.m(s,r,q,p)},
aR:function aR(a,b){this.a=a
this.b=b},
bv:function bv(a,b,c){this.c=a
this.a=b
this.b=c},
dX:function dX(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bT:function bT(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
h4:function h4(){},
ap:function ap(){},
fi:function fi(a,b){this.a=a
this.b=b},
b1:function b1(){},
eU:function eU(){},
bM:function bM(a,b){this.a=a
this.b=b},
bJ:function bJ(a,b){this.a=a
this.b=b},
h2:function h2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
b3:function b3(a,b){this.a=a
this.b=b},
eV:function eV(){},
f0:function f0(a){this.a=a},
eW:function eW(a){this.a=a},
eZ:function eZ(a){this.a=a},
f_:function f_(a,b){this.a=a
this.b=b},
eX:function eX(a,b,c){this.a=a
this.b=b
this.c=c},
eY:function eY(a){this.a=a},
b6:function b6(a,b,c){this.a=a
this.b=b
this.c=c},
fj:function fj(){},
fn:function fn(a,b,c){this.a=a
this.b=b
this.c=c},
fl:function fl(){},
fm:function fm(){},
fk:function fk(a,b){this.a=a
this.b=b},
kL(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=J.N(a),f=A.bX(g.gA(a).b,g.gA(a).b)
for(t=g.gp(a),s=B.A;t.k();){r=t.gm().b
f=f.aN(A.bX(r,r))
s=new A.b(s.a+r.a,s.b+r.b)}q=s.aB(0,g.gl(a))
if(g.gl(a)<=8||b>=40||Math.max(f.c-f.a,f.d-f.b)<0.000001)return new A.d4(f,q,g.gl(a),a,null)
p=f.ga3()
o=J.dT(4,u.fN)
for(t=u.d2,n=0;n<4;++n)o[n]=A.e([],t)
for(t=g.gp(a),r=p.b,m=p.a;t.k();){l=t.gm()
k=l.b
j=k.a>=m?1:0
B.a.n(o[j+(k.b>=r?2:0)],l)}g=g.gl(a)
t=A.e([],u.gf)
for(r=b+1,i=0;i<4;++i){h=o[i]
if(B.a.gJ(h))t.push(A.kL(h,r))}return new A.d4(f,q,g,null,t)},
fo:function fo(a){this.a=a
this.b=0},
d4:function d4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hj:function hj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hk:function hk(a,b){this.a=a
this.b=b},
b8:function b8(a,b){this.a=a
this.b=b},
fs:function fs(a){this.a=a},
fp:function fp(){},
fq:function fq(a){this.a=a},
fr:function fr(a){this.a=a},
b9:function b9(a,b,c){this.a=a
this.b=b
this.c=c},
fA:function fA(a){this.a=a},
fz:function fz(a){this.a=a},
fB:function fB(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fC:function fC(a,b){this.a=a
this.b=b},
fD:function fD(a){this.a=a},
fE:function fE(a){this.a=a},
fF:function fF(a){this.a=a},
mc(a,b,c,d,e,f){var t,s,r,q,p=c.length,o=u.L,n=J.dT(p,o)
for(t=u.Z,s=0;s<p;++s)n[s]=A.e([],t)
r=J.dT(p,o)
for(q=0;q<p;++q)r[q]=A.e([],t)
o=new A.fO(e,c,a,f,n,r,B.aj,new Int32Array(p))
o.cp(a,b,c,d,e,f)
return o},
fO:function fO(a,b,c,d,e,f,g,h){var _=this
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
fQ:function fQ(a,b){this.a=a
this.b=b},
fP:function fP(a,b,c){this.a=a
this.b=b
this.c=c},
bt:function bt(a,b){this.a=a
this.b=b},
aJ:function aJ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fS:function fS(a){this.a=a},
fT:function fT(){},
fU:function fU(){},
fV:function fV(a){this.a=a},
fY:function fY(a){this.a=a},
fZ:function fZ(a){this.a=a},
fW:function fW(a){this.a=a},
fX:function fX(a){this.a=a},
fR:function fR(a){this.a=a},
h0:function h0(a,b){this.a=a
this.b=b},
h1:function h1(){},
h_:function h_(a){this.a=a},
be:function be(a){this.a=a},
ho:function ho(a){this.a=a},
hp:function hp(a){this.a=a},
hq:function hq(a){this.a=a},
hr:function hr(){},
hn:function hn(a){this.a=a},
hs:function hs(){},
ht:function ht(a){this.a=a},
hv:function hv(){},
hw:function hw(){},
hu:function hu(a,b){this.a=a
this.b=b},
bf:function bf(a,b,c){this.a=a
this.b=b
this.c=c},
hy:function hy(a,b,c){this.a=a
this.b=b
this.c=c},
bg:function bg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i4:function i4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bl:function bl(a){this.a=a},
ia:function ia(a){this.a=a},
ib:function ib(a){this.a=a},
ic:function ic(a,b){this.a=a
this.b=b},
id:function id(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
ie:function ie(a){this.a=a},
bm:function bm(a){this.a=a},
ih:function ih(){},
ii:function ii(a){this.a=a},
ij:function ij(a){this.a=a},
ik:function ik(a){this.a=a},
ig:function ig(){},
cE(a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=u.N,a5=A.w(a9,a4),a6=A.kx(a5,A.u(a5).c)
if(a6.a!==a5.length||B.a.P(a5,new A.f7()))throw A.h(A.H("Node IDs must be nonempty and unique.",a3))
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
h=A.aL(n,!1,p)
h.$flags=3
o=new A.Q(m,l,k,j,i,o,h)}s.push(o)}g=A.aA(a4)
r=u.c
q=A.k(a4,r)
for(p=a5.length,f=0;o=a5.length,f<o;a5.length===p||(0,A.p)(a5),++f)q.j(0,a5[f],A.e([],t))
p=A.k(a4,r)
for(f=0;f<a5.length;a5.length===o||(0,A.p)(a5),++f)p.j(0,a5[f],A.e([],t))
for(t=s.length,f=0;f<s.length;s.length===t||(0,A.p)(s),++f){e=s[f]
if(B.a.P(e.r,new A.f8()))throw A.h(A.H("Invalid edge waypoint",a3))
o=e.a
if(o.length===0||!g.n(0,o))throw A.h(A.H("Edge IDs must be nonempty and unique: "+o,a3))
n=e.b
if(!a6.B(0,n)||!a6.B(0,e.c))throw A.h(A.H("Edge "+o+" refers to an unknown endpoint.",a3))
o=p.h(0,n)
o.toString
J.bq(o,e)
o=q.h(0,e.c)
o.toString
J.bq(o,e)}t=u.R
d=A.w(a8,t)
c=A.aA(a4)
b=A.aA(a4)
for(o=d.length,f=0;n=d.length,f<n;d.length===o||(0,A.p)(d),++f){a=d[f]
n=a.a
if(n.length===0||!c.n(0,n)||a6.B(0,n))throw A.h(A.H("Groups require unique IDs distinct from node IDs.",a3))
for(n=a.f.a,m=A.j(n),l=new A.ak(n,n.r,m.i("ak<1>")),l.c=n.e,m=m.c;l.k();){n=l.d
if(n==null)n=m.a(n)
if(!a6.B(0,n)||!b.n(0,n))throw A.h(A.H("Group membership must reference existing nodes in only one group.",a3))}}o=A.k(a4,t)
for(f=0;m=d.length,f<m;d.length===n||(0,A.p)(d),++f){a0=d[f]
o.j(0,a0.a,a0)}for(f=0;f<d.length;d.length===m||(0,A.p)(d),++f){a=d[f]
a1=a.c
n=a1!=null
if(n&&!o.C(a1))throw A.h(A.H("Unknown parent group",a3))
a2=A.aT([a.a],a4)
while(a1!=null){if(!a2.n(0,a1))throw A.h(A.H("Cyclic group hierarchy",a3))
a1=o.h(0,a1).c}l=a.e
if(l===B.a.gA(d).e)n=l&&n
else n=!0
if(n)throw A.h(A.H("Lanes cannot be mixed with groups or be nested",a3))
if(!l&&a.f.gl(0)===0&&!B.a.P(d,new A.f9(a)))throw A.h(A.H("Empty group",a3))}t=A.ag(d,t)
o=u.A
return new A.f6(A.ag(a5,a4),A.ag(s,u.p),t,A.br(q.an(0,new A.fa(),o,o),a4,r),A.br(p.an(0,new A.fb(),o,o),a4,r))},
Q:function Q(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
a3:function a3(a,b,c,d){var _=this
_.a=a
_.c=b
_.e=c
_.f=d},
f6:function f6(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.r=_.f=$},
f7:function f7(){},
f8:function f8(){},
f9:function f9(a){this.a=a},
fa:function fa(){},
fb:function fb(){},
fg:function fg(a){this.a=a},
fh:function fh(a){this.a=a},
fd:function fd(a){this.a=a},
fc:function fc(a){this.a=a},
fe:function fe(a,b){this.a=a
this.b=b},
ff:function ff(){},
nX(c5,c6,c7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4={}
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
l=A.j(r)
k=l.i("L<1>")
j=A.w(new A.L(r,k),k.i("i.E"))
B.a.a5(j)
k=u.N
i=A.k(k,u.cC)
for(h=j.length,g=0;f=j.length,g<f;j.length===h||(0,A.p)(j),++g){e=j[g]
f=s.h(0,e)
f.toString
d=c4.b
c=q.h(0,e)
c.toString
i.j(0,e,c6.dz(n,c7.gaz(),o,t,d,f,c))}h=u.i
d=A.k(k,h)
for(c=u.H,g=0;g<j.length;j.length===f||(0,A.p)(j),++g){e=j[g]
b=A.w(i.h(0,e).a,c)
B.a.u(b,i.h(0,e).b)
d.j(0,e,b)}f=u.g
a=A.e([],f)
for(a0=0;a0<d.h(0,B.a.gA(j)).length;++a0){b=d.h(0,B.a.gA(j))
if(!(a0<b.length))return A.a(b,a0)
a1=b[a0]
if(!B.a.X(j,new A.jy(d,a0,a1)))break
B.a.n(a,a1)}a2=p===B.d||p===B.e
a3=c4.b
if(a.length!==0)a3=B.a.gv(a)
else{a4=new A.E(r,l.i("E<2>")).X(0,new A.jz(c4,a2))
l=c7.gaz()
a5=l*(a4?-1:1)
l=c4.b
a6=l.Z(0,a2?new A.b(0,a5):new A.b(a5,0))
for(l=a6.a,b=a6.b,a7=1;a7>=0.00390625;a7/=2){a8=c4.b
a9=a8.a
a8=a8.b
a1=new A.b(a9+(l-a9)*a7,a8+(b-a8)*a7)
if(B.a.X(j,new A.jA(c4,a1,i))){a3=a1
break}}}l=c4.b
b=A.hx(l,0,0)
a8=A.hx(a3,0,0)
a9=u.z
b0=A.w(c4.a,a9)
B.a.u(b0,i.h(0,B.a.gA(j)).c)
b1=a.length
b1=b1===0?B.i:A.bk(a,0,A.nr(b1-1,"count",u.S),c).aA(0)
b2=c4.b
b3=b2.E(0,a3)?A.e([b2,a3],f):c7.a7(new A.a9(b,a8,p,!1,!1,0,0,1,0,1,l,a3,b0,m,b1)).a
l=A.k(k,u.k)
for(b=j.length,a8=a3.a,b0=a3.b,b1=a8+0,b2=b0+0,g=0;g<j.length;j.length===b||(0,A.p)(j),++g){e=j[g]
b4=r.h(0,e)
b4.toString
b5=q.h(0,e)
b6=A.w(c4.a,a9)
B.a.u(b6,i.h(0,e).c)
b7=d.h(0,e)
b7.toString
b8=a.length
b9=A.u(b7)
c0=new A.a5(b7,b8,c3,b9.i("a5<1>"))
c0.ab(b7,b8,c3,b9.c)
c0=c0.aA(0)
b7=A.w(m,h)
b7.push(b3)
l.j(0,e,new A.a9(new A.m(a8,b0,b1,b2),b4,p,!1,!1,0,0,1,0,1,a3,b5,b6,b7,c0))}c1=c7.ah(l)
l=A.k(k,h)
for(d=j.length,g=0;g<j.length;j.length===d||(0,A.p)(j),++g){e=j[g]
b=A.w(b3,c)
a8=c1.h(0,e).a
a9=A.u(a8)
b0=new A.a5(a8,1,c3,a9.i("a5<1>"))
b0.ab(a8,1,c3,a9.c)
B.a.u(b,b0)
l.j(0,e,b)}c2=B.a.X(j,new A.jB(c4,c1,l,i))
i=A.e([a3,a3],f)
h=A.k(k,h)
for(k=j.length,g=0;g<j.length;j.length===k||(0,A.p)(j),++g){e=j[g]
h.j(0,e,c1.h(0,e).a)}return A.eq(c2,h,i,l,b3)},
jy:function jy(a,b,c){this.a=a
this.b=b
this.c=c},
jz:function jz(a,b){this.a=a
this.b=b},
jA:function jA(a,b,c){this.a=a
this.b=b
this.c=c},
jB:function jB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ep:function ep(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
eq(a,b,c,d,e){var t,s,r,q,p,o,n=u.H,m=A.ag(e,n),l=A.ag(c,n),k=u.A,j=A.k(k,k)
for(t=new A.z(b,A.j(b).i("z<1,2>")).gp(0);t.k();){s=t.d
r=s.a
q=A.aL(s.b,!1,n)
q.$flags=3
j.j(0,r,q)}t=u.N
r=u.i
j=A.br(j,t,r)
k=A.k(k,k)
for(p=new A.z(d,A.j(d).i("z<1,2>")).gp(0);p.k();){s=p.d
o=s.a
q=A.aL(s.b,!1,n)
q.$flags=3
k.j(0,o,q)}return new A.cw(m,l,j,A.br(k,t,r),a)},
cw:function cw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dD:function dD(a,b){this.a=a
this.b=b},
eH:function eH(a,b){this.a=a
this.b=b},
eM:function eM(a){this.a=a},
eR:function eR(a){this.a=a},
eI:function eI(a){this.a=a},
eK:function eK(a){this.a=a},
eN:function eN(a){this.a=a},
eQ:function eQ(a){this.a=a},
eO:function eO(a){this.a=a},
eL:function eL(a){this.a=a},
eG:function eG(a){this.a=a},
eP:function eP(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eJ:function eJ(a){this.a=a},
ez:function ez(a){this.a=a},
eD:function eD(a){this.a=a},
eF:function eF(a){this.a=a},
eE:function eE(a){this.a=a},
eA:function eA(a){this.a=a},
eC:function eC(a){this.a=a},
eB:function eB(a){this.a=a},
eu:function eu(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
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
ev:function ev(a,b){this.a=a
this.b=b},
ew:function ew(a){this.a=a},
ex:function ex(a){this.a=a},
es:function es(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
et:function et(a){this.a=a},
ey:function ey(a){this.a=a},
kl(a,b){var t=a.a*b.a+a.b*b.b
return t>0?t/2:Math.min(Math.sqrt(a.ga9())/3,80)},
kk(a,b,c,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=B.a.gv(a),d=B.c.b9(B.f.d7((Math.sqrt(b.G(0,e).ga9())+Math.sqrt(c.G(0,b).ga9())+Math.sqrt(a0.G(0,c).ga9()))/8),4,48)
for(t=e.a,s=e.b,r=b.a,q=b.b,p=c.a,o=c.b,n=a0.a,m=a0.b,l=1;l<d;++l){k=l/d
j=1-k
i=j*j*j
h=3*j
g=h*j*k
h=h*k*k
f=k*k*k
B.a.n(a,new A.b(t*i+r*g+p*h+n*f,s*i+q*g+o*h+m*f))}B.a.n(a,a0)},
cD:function cD(a){this.a=a},
f5:function f5(a,b,c){this.a=a
this.b=b
this.c=c},
f2:function f2(a){this.a=a},
f4:function f4(a){this.a=a},
f1:function f1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
f3:function f3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
k5(a){var t,s,r,q=a.a
if(q.a===0)return A.bc(B.l)
t=a.gA(0).at
for(q=new A.af(q,q.r,q.e,a.$ti.i("af<1>")),s=J.N(t);q.k();){r=q.d.at
if(r!==t)r=J.jE(r)||s.gJ(t)
else r=!1
if(r)return null}return t instanceof A.aC?t:A.bc(t)},
bd:function bd(a,b){this.a=a
this.b=b},
a9:function a9(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a4:function a4(a,b){this.a=a
this.b=b},
bs:function bs(){},
nV(a6,a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a7.a<2)return null
t=A.j(a7)
s=t.i("E<2>")
r=u.V
q=s.i("f(i.E)")
p=s.i("i.E")
o=A.aU(new A.E(a7,s),q.a(new A.jt()),p,r).R(0,B.p)
n=A.aU(new A.E(a7,s),q.a(new A.ju()),p,r).R(0,B.o)
if(n<=o)return null
m=Math.min(a6,(n-o)/2)
l=(o+n)/2
for(s=A.aT([m,m/2,0],r),s=A.ck(s,s.r,s.$ti.c),t=t.i("aq<1,2>"),q=u.g,p=u.N,k=u.i,j=u.n,i=s.$ti.c;s.k();){h=s.d
if(h==null)h=i.a(h)
g=o+h
f=n-h
e=A.aT([l,g,f],r)
for(d=a8.length,c=0;c<a8.length;a8.length===d||(0,A.p)(a8),++c){b=a8[c]
e.u(0,A.e([b.a-h,b.c+h],j))}h=e.$ti
d=h.i("M<1>")
a=A.w(new A.M(e,h.i("q(1)").a(new A.jv(g,f)),d),d.i("i.E"))
B.a.L(a,new A.jw(l))
for(h=a.length,c=0;c<a.length;a.length===h||(0,A.p)(a),++c){a0=a[c]
d=A.k(p,k)
for(a1=new A.aq(a7,a7.r,a7.e,t);a1.k();){a2=a1.d
a3=a2.a
a4=a2.b
a5=a4.a
a4=a4.b
d.j(0,a3,A.e([a5,new A.b(a0,a5.b),new A.b(a0,a4.b),a4],q))}if(new A.E(d,d.$ti.i("E<2>")).X(0,new A.jx(a8)))return d}}return null},
jt:function jt(){},
ju:function ju(){},
jv:function jv(a,b){this.a=a
this.b=b},
jw:function jw(a){this.a=a},
jx:function jx(a){this.a=a},
dM:function dM(a,b,c){this.a=a
this.b=b
this.c=c},
dL:function dL(a,b){this.a=a
this.b=b},
ft:function ft(a,b){this.a=a
this.b=b},
fu:function fu(a){this.a=a},
fv:function fv(a,b){this.a=a
this.b=b},
fw:function fw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
fy:function fy(){},
fx:function fx(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bc(a){var t=A.e([],u.t),s=A.e([],u.U)
t=new A.aC(null,0,0,0,t,s,new Float64Array(32))
J.kb(u.B.a(a),t.gb7(t))
return t},
jK(a){var t=A.e([],u.t),s=A.e([],u.U),r=new Float64Array(32)
return new A.aC(a,a.b+a.e.length,a.c+a.w,a.d+a.x,t,s,r)},
aC:function aC(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.x=_.w=0},
fN:function fN(a,b){this.a=a
this.b=b},
mj(a,b,c){var t,s,r,q,p=a.c,o=p===B.d||p===B.e,n=o?c.a-b.a:c.b-b.b
if(n===0)return new A.G(b,c)
p=new A.hc(o)
t=new A.hd(o)
s=new A.hb(a)
if(a.w===1){r=p.$1(a.a)
if(typeof r!=="number")return A.av(r)
r=Math.abs(n)<=r}else r=!1
if(r){q=t.$2(b,c)
if(s.$2(q,c))return new A.G(q,c)}if(a.y===1){p=p.$1(a.b)
if(typeof p!=="number")return A.av(p)
p=Math.abs(n)<=p}else p=!1
if(p){q=t.$2(c,b)
if(s.$2(b,q))return new A.G(b,q)}return new A.G(b,c)},
kz(a){var t
switch(a.a){case 0:t=B.S
break
case 1:t=B.R
break
case 2:t=B.Q
break
case 3:t=B.P
break
default:t=null}return t},
bW:function bW(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
he:function he(){},
hf:function hf(a){this.a=a},
hg:function hg(a){this.a=a},
hc:function hc(a){this.a=a},
hd:function hd(a){this.a=a},
hb:function hb(a){this.a=a},
hh:function hh(){},
hi:function hi(){},
cU:function cU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hl:function hl(a){this.a=a},
hm:function hm(a){this.a=a},
ek(a){var t,s,r,q,p,o,n,m,l=A.e([],u.g)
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
cY(a){var t=new A.by(A.ek(a))
t.ar(a)
return t},
cW:function cW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i3:function i3(){},
hz:function hz(a,b,c){this.a=a
this.b=b
this.c=c},
by:function by(a){var _=this
_.a=a
_.c=_.b=1/0
_.e=_.d=-1/0
_.r=_.f=0},
mk(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.j(b),f=A.k5(new A.E(b,g.i("E<2>")))
if(f==null){t=u.i
s=A.aA(t)
for(r=new A.af(b,b.r,b.e,g.i("af<2>"));r.k();)for(q=J.C(r.d.at);q.k();)s.n(0,t.a(q.gm()))
f=A.bc(s)}g=g.i("L<1>")
p=A.w(new A.L(b,g),g.i("i.E"))
B.a.a5(p)
g=u.N
t=A.h7(b,g,u.k)
s=A.h7(c,g,u.M)
r=$.dy
q=Math.max(d,2e4)
o=A.k(g,u.S)
for(g=A.fG(p,0,g),n=J.C(g.a),m=g.b,g=new A.ay(n,m,A.j(g).i("ay<1>")),l=f.b,k=f.e;g.k();){j=g.c
j=j>=0?new A.G(m+j,n.gm()):A.aw(A.V())
o.j(0,j.b,l+k.length+j.a)}g=A.e([],u.U)
for(i=0;i<l+k.length;++i)g.push(f.bl(i))
for(n=p.length,h=0;h<p.length;p.length===n||(0,A.p)(p),++h){m=c.h(0,p[h]).a
l=new A.by(A.ek(m))
l.ar(m)
g.push(l)}return new A.hA(a,t,s,e,r+2*q,p,o,new A.hz(a.b,a.r,g))},
hH(a,b,c,d){var t,s,r,q=b.G(0,a),p=c.G(0,a)
if(q.a*p.a+q.b*p.b>0){t=Math.sqrt(p.ga9())
s=Math.sqrt(q.ga9())
r=d?8:12
r=t>=Math.min(s,r)
t=r}else t=!1
return t},
kC(a){var t,s,r,q,p,o,n,m,l=A.e([],u.g)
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
s=new A.hB()
if(s.$2(l[1].G(0,l[0]),t.h(a,1).G(0,t.h(a,0)))){r=B.a.gv(l)
q=l.length
p=q-2
if(!(p>=0))return A.a(l,p)
t=s.$2(r.G(0,l[p]),J.lI(t.gv(a),t.h(a,t.gl(a)-2)))}else t=!1
return t?l:null},
hC(a){var t=A.e([],u.T),s=a.a
if(!s.gt(0))t.push(s)
s=a.b
if(!s.gt(0))t.push(s)
return t},
hA:function hA(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
hK:function hK(){},
hL:function hL(a){this.a=a},
hO:function hO(a,b){this.a=a
this.b=b},
hM:function hM(a){this.a=a},
hN:function hN(a,b){this.a=a
this.b=b},
hB:function hB(){},
hI:function hI(){},
hJ:function hJ(a,b){this.a=a
this.b=b},
hG:function hG(a,b){this.a=a
this.b=b},
hE:function hE(a,b,c){this.a=a
this.b=b
this.c=c},
hF:function hF(a,b,c){this.a=a
this.b=b
this.c=c},
hD:function hD(a,b,c){this.a=a
this.b=b
this.c=c},
jD(a){var t,s,r,q,p,o,n,m,l,k=A.e([],u.g)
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
hR(a,b){var t,s,r,q=a.length
for(t=q,s=0;s<t;){r=s+t>>>1
if(!(r<q))return A.a(a,r)
if(a[r]<b)s=r+1
else t=r}return s},
kD(a,b,c){var t,s,r=A.e([],u.n)
for(t=J.C(a);t.k();){s=t.gm()
if(c){if(b>s.b&&b<s.d){B.a.n(r,s.a)
B.a.n(r,s.c)}}else if(b>s.a&&b<s.c){B.a.n(r,s.b)
B.a.n(r,s.d)}}return new Float64Array(A.ds(r))},
kS(){var t,s,r,q=new Float64Array(192)
B.h.aO(q,0,192,1/0)
t=new Float64Array(192)
s=new Uint8Array(192)
r=new Float64Array(128)
B.h.aO(r,0,128,0/0)
return new A.c4(q,t,s,r)},
mF(){return A.kS()},
kM(a,b){var t=new A.d6(b)
t.cr(a,b)
return t},
kN(a,b,c){var t,s,r,q=a.length,p=q>>>2
for(t=0;t<p;){s=t+p>>>1
r=s*4+b
if(!(r<q))return A.a(a,r)
if(a[r]<c)t=s+1
else p=s}return t*4},
hP:function hP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=$},
i2:function i2(a,b){this.a=a
this.b=b},
i0:function i0(a){this.a=a},
hZ:function hZ(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
i_:function i_(a,b){this.a=a
this.b=b},
i1:function i1(a){this.a=a},
hY:function hY(a){this.a=a},
hU:function hU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hV:function hV(a,b,c){this.a=a
this.b=b
this.c=c},
hW:function hW(){},
hX:function hX(){},
hT:function hT(a,b,c){this.a=a
this.b=b
this.c=c},
hS:function hS(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
hQ:function hQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iC:function iC(a,b){this.a=a
this.b=b},
c4:function c4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iA:function iA(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
c3:function c3(a){this.a=a
this.b=!1},
d6:function d6(a){var _=this
_.a=a
_.d=_.c=_.b=$},
iq:function iq(a){this.a=a},
ir:function ir(a,b){this.a=a
this.b=b},
ip:function ip(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
d0:function d0(a){this.a=a},
nS(){var t,s=A.iH(v.G.self),r=new A.jn()
if(typeof r=="function")A.aw(A.H("Attempting to rewrap a JS function.",null))
t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.mW,r)
t[$.k8()]=r
s.onmessage=t},
jn:function jn(){},
dv(a){var t
for(t=$.k9(),t=new A.z(t,A.j(t).i("z<1,2>")).gp(0);t.k();){A.aX(t.d.b.$ti.c)
a.gO(a)}throw A.h(A.aF(A.O(a.gO(a))+" is not a built-in layout"))},
cs(a){var t=$.k9().h(0,a.h(0,"type"))
if(t==null)throw A.h(A.dK("Unknown layout "+A.O(a.h(0,"type"))))
return t.b.$1(a)},
aV(a,b,c){return new A.d5(a,b,c.i("d5<0>"))},
l2(a){var t,s,r,q=u.e3,p=A.e([],q)
for(t=a.length,s=0;s<t;++s){r=a[s]
p.push(A.e([A.km(r.gdR()),r.ge4()],q))}return p},
l3(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.e([],u.fW)
for(t=u.j,s=J.aZ(t.a(a),t),r=s.$ti,s=new A.J(s,s.gl(0),r.i("J<t.E>")),q=u.ac,p=u.N,r=r.i("t.E");s.k();){o=s.d
if(o==null)o=r.a(o)
n=J.Y(o)
m=n.gl(o)===2
l=null
if(m){k=n.h(o,0)
A.v(k)
j=n.h(o,1)
t.a(j)
l=j
i=k}else i=null
if(!m)throw A.h(A.aN("Pattern matching error"))
o=A.bO(B.L,i,q)
h=A.aL(J.aZ(l,p),!1,p)
h.$flags=3
g.push(new A.bJ(o,h))}return g},
d5:function d5(a,b,c){this.a=a
this.b=b
this.$ti=c},
iJ:function iJ(){},
iK:function iK(){},
iL:function iL(){},
iW:function iW(){},
iY:function iY(){},
iZ:function iZ(){},
j_:function j_(){},
j0:function j0(){},
j1:function j1(){},
j2:function j2(){},
j3:function j3(){},
iM:function iM(){},
iN:function iN(){},
iO:function iO(){},
iP:function iP(){},
iQ:function iQ(){},
iR:function iR(){},
iS:function iS(){},
iT:function iT(){},
iU:function iU(){},
iV:function iV(){},
iX:function iX(){},
md(a){var t,s,r,q,p,o,n,m,l,k,j,i=null,h=u.N,g=u.X,f=A.cs(u.f.a(a.h(0,"layout")).T(0,h,g)),e=u.j,d=J.aZ(e.a(a.h(0,"nodes")),h),c=A.e([],u.b)
for(e=J.aZ(e.a(a.h(0,"edges")),e),t=e.$ti,e=new A.J(e,e.gl(0),t.i("J<t.E>")),t=t.i("t.E");e.k();){s=e.d
if(s==null)s=t.a(s)
r=J.Y(s)
q=r.gl(s)===3
p=i
o=i
if(q){n=r.h(s,0)
A.v(n)
m=r.h(s,1)
A.v(m)
l=r.h(s,2)
A.v(l)
o=l
p=m
k=n}else k=i
if(!q)throw A.h(A.aN("Pattern matching error"))
c.push(new A.Q(k,p,o,i,i,i,B.i))}e=A.cE(c,A.lf(a.h(0,"groups")),d)
d=A.dt(a.h(0,"sizes"),new A.h3(),u.Y)
c=A.bO(B.y,A.v(a.h(0,"orientation")),u.Q)
t=A.bO(B.ah,A.v(a.h(0,"levelAlignment")),u.ej)
s=A.a7(a.h(0,"spacing"))
j=f.am(A.kt(e,t,A.a7(a.h(0,"levelSpacing")),c,d,s))
s=A.dw(j.a,A.lj(),u.H)
d=A.dw(j.c,A.nF(),u.z)
c=j.d
f=A.w(c,c.$ti.c)
return A.al(["positions",s,"groupBounds",d,"feedbackEdges",f,"diagnostics",j.e],h,g)},
h3:function h3(){},
i8(a){var t,s,r,q,p,o,n,m,l,k,j,i="distributePorts",h=null,g="clearance"
switch(a.h(0,"type")){case"straight":return new A.d0(A.bE(a.h(0,i)))
case"polyline":return new A.cU(A.a7(a.h(0,g)),A.R(a.h(0,"maxVertices")),A.R(a.h(0,"maxVisibilityTests")),u.h.a(A.i8(u.f.a(a.h(0,"fallback")))))
case"curved":return new A.cD(u.h.a(A.i8(u.f.a(a.h(0,"guide")))))
case"orthogonal":t=J.aZ(u.j.a(a.h(0,"costs")),u.o)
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
if(!q)throw A.h(A.aN("Pattern matching error"))
k=A.iI(a.h(0,"feedbackSide"))
s=A.a7(a.h(0,g))
r=A.a7(a.h(0,"edgeSeparation"))
q=A.a7(a.h(0,"loopExtent"))
m=u.dg
j=A.bO(B.N,A.v(a.h(0,"selfLoopSide")),m)
m=k==null?h:A.bO(B.N,k,m)
return new A.bW(s,r,q,j,m,A.bE(a.h(0,i)),new A.cW(l,p,o,n),A.R(a.h(0,"searchLimit")),A.bE(a.h(0,"refine")))
default:throw A.h(A.dK("Unknown router "+A.O(a.h(0,"type"))))}},
ml(a){var t,s,r,q,p,o,n=A.e([],u.fn)
for(t=u.j,s=J.C(t.a(a.h(0,"obstacleSets"))),r=u.T;s.k();){q=s.gm()
p=A.e([],r)
for(o=J.C(t.a(q));o.k();)p.push(A.du(o.gm()))
n.push(p)}return A.al(["routes",A.dw(A.i8(u.f.a(a.h(0,"router"))).ah(A.dt(a.h(0,"requests"),new A.i5(new A.i7(),n),u.k)),new A.i6(),u.M)],u.N,u.X)},
i7:function i7(){},
i5:function i5(a,b){this.a=a
this.b=b},
i6:function i6(){},
jF(a,b,c){var t=a.BYTES_PER_ELEMENT,s=(A.bx(b,c,B.c.aq(a.byteLength,t))-b)*t
if(B.c.U(s,8)!==0)throw A.h(A.H("The number of bytes to view must be a multiple of 8",null))
return J.lK(B.h.gd6(a),a.byteOffset+b*t,B.c.V(s,8))},
lu(a){return v.mangledGlobalNames[a]},
mW(a,b,c){u._.a(a)
if(A.R(c)>=1)return a.$1(b)
return a.$0()},
lp(a,b,c){A.ld(c,u.o,"T","min")
return Math.min(c.a(a),c.a(b))},
lo(a,b,c){A.ld(c,u.o,"T","max")
return Math.max(c.a(a),c.a(b))},
kF(a,b){var t,s,r,q,p,o,n,m=J.Y(a)
if(m.gt(a))return B.v
t=m.gA(a).a
s=m.gA(a).b
for(m=a.length,r=s,q=t,p=1;p<m;++p){o=a[p]
n=o.a
t=Math.min(t,n)
q=Math.max(q,n)
n=o.b
s=Math.min(s,n)
r=Math.max(r,n)}return new A.m(t-b,s-b,q+b,r+b)},
jC(a,b){var t
switch(b.a){case 0:t=a.gc5()
break
case 1:t=a.gc6()
break
case 2:t=a.gck()
break
case 3:t=a.gd5()
break
default:t=null}return t},
dx(a,b,c,d){var t,s,r=c?a.r:a.x,q=c?a.w:a.y,p=d?(r+1)/(q+1):0.5,o=a.c,n=o===B.d||o===B.e
o=a.b
t=a.a
s=c!==(n?o.ga3().b<t.ga3().b:o.ga3().a<t.ga3().a)
if(n){o=b.a
t=s?b.d:b.b
t=new A.b(o+(b.c-o)*p,t)
o=t}else{o=s?b.c:b.a
t=b.b
t=new A.b(o,t+(b.d-t)*p)
o=t}return o},
aY(a,b,c,d){var t,s,r,q,p,o
if(b.gt(0)){t=d?1:-1
return c===B.d||c===B.e?new A.b(0,t):new A.b(t,0)}s=a.a
r=a.b
q=[Math.abs(s-b.a),Math.abs(s-b.c),Math.abs(r-b.b),Math.abs(r-b.d)]
for(p=0,o=1;o<4;++o){s=q[o]
if(!(p>=0&&p<4))return A.a(q,p)
if(s<q[p])p=o}s=[B.S,B.R,B.Q,B.P]
if(!(p>=0&&p<4))return A.a(s,p)
return s[p]},
lV(a3){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=A.v(a3.h(0,"source")),f=u.f,e=u.N,d=f.a(a3.h(0,"targetIds")).T(0,e,e),c=A.el(a3.h(0,"origin")),b=A.du(a3.h(0,"parentBounds")),a=u.z,a0=A.dt(a3.h(0,"targets"),A.lh(),a),a1=A.dt(a3.h(0,"targetPorts"),A.lg(),u.H),a2=A.e([],u.T)
for(t=u.j,s=J.C(t.a(a3.h(0,"obstacles")));s.k();)a2.push(A.du(s.gm()))
s=A.e([],u.t)
for(r=J.C(t.a(a3.h(0,"occupiedRoutes")));r.k();)s.push(A.k0(r.gm()))
r=A.bO(B.y,A.v(a3.h(0,"orientation")),u.Q)
q=a3.h(0,"boundary")
A:{p=h
o=!1
n=h
m=!1
if(t.b(q)){t=J.Y(q)
if(t.gl(q)===2){l=t.h(q,0)
o=typeof l=="number"
if(o){A.a7(l)
p=t.h(q,1)
t=typeof p=="number"
n=l}else t=m}else t=m}else t=m
if(t){t=new A.dL(n,A.a7(o?p:J.ka(q,1)))
break A}t=h
break A}m=A.lf(a3.h(0,"groups"))
a=A.dt(a3.h(0,"groupBounds"),A.lh(),a)
f=A.i8(f.a(a3.h(0,"router")))
k=A.a7(a3.h(0,"clearance"))
j=A.jV(a3.h(0,"branchFraction"))
if(j==null)j=h
i=t!=null&&m.length!==0?A.nX(new A.ep(g,d,c,b,a0,a,a1,a2,r,s,t,m),t,f):new A.dD(k,j).ci(a2,s,r,c,b,f,a1,a0)
g=u.i
return A.al(["stem",A.jg(i.a),"bus",A.jg(i.b),"branches",A.dw(i.c,A.li(),g),"paths",A.dw(i.d,A.li(),g),"avoidedObstacles",i.e],e,u.X)},
nz(a){u.H.a(a)
return A.e([a.a,a.b],u.n)},
el(a){var t,s,r,q=J.aZ(u.j.a(a),u.o),p=q.a,o=J.Y(p),n=o.gl(p)===2
if(n){t=q.$ti.y[1]
s=t.a(o.h(p,0))
r=t.a(o.h(p,1))
r=r}else{s=null
r=null}if(!n)throw A.h(A.aN("Pattern matching error"))
if(!(isFinite(s)&&isFinite(r)))throw A.h(B.a6)
return new A.b(s,r)},
jg(a){var t,s,r,q
u.i.a(a)
t=A.e([],u.gy)
for(s=J.C(a),r=u.n;s.k();){q=s.gm()
t.push(A.e([q.a,q.b],r))}return t},
k0(a){var t,s=A.e([],u.g)
for(t=J.C(u.j.a(a));t.k();)s.push(A.el(t.gm()))
return s},
nA(a){u.z.a(a)
return A.e([a.a,a.b,a.c,a.d],u.n)},
du(a){var t,s,r,q=null,p=J.aZ(u.j.a(a),u.o),o=p.a,n=J.Y(o),m=n.gl(o)===4,l=q,k=q,j=q
if(m){t=p.$ti.y[1]
s=t.a(n.h(o,0))
l=t.a(n.h(o,1))
k=t.a(n.h(o,2))
j=t.a(n.h(o,3))
j=j}else s=q
if(!m)throw A.h(A.aN("Pattern matching error"))
r=new A.m(s,l,k,j)
if(!r.gdr(0)||k-s<0||j-l<0)throw A.h(B.a7)
return r},
dw(a,b,c){var t,s,r=A.k(u.N,u.X)
for(t=a.gK(),t=t.gp(t);t.k();){s=t.gm()
r.j(0,s.a,b.$1(s.b))}return r},
dt(a,b,c){var t,s,r,q,p=A.k(u.N,c)
for(t=u.f.a(a).gK(),t=t.gp(t);t.k();){s=t.gm()
r=s.a
q=s.b
p.j(0,A.v(r),b.$1(q))}return p},
lf(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,c=A.e([],u.D)
for(t=u.j,s=J.aZ(t.a(a),t),r=s.$ti,s=new A.J(s,s.gl(0),r.i("J<t.E>")),q=u.N,p=u.am,r=r.i("t.E");s.k();){o=s.d
if(o==null)o=r.a(o)
n=J.Y(o)
m=n.gl(o)===4
l=d
k=d
j=d
if(m){i=n.h(o,0)
A.v(i)
h=n.h(o,1)
A.iI(h)
g=n.h(o,2)
A.bE(g)
f=n.h(o,3)
t.a(f)
j=f
k=g
l=h
e=i}else e=d
if(!m)throw A.h(A.aN("Pattern matching error"))
o=J.aZ(j,q)
n=A.jL(q)
n.u(0,o)
c.push(new A.a3(e,l,k,new A.bB(n,p)))}return c},
nC(a){var t,s
if(!J.ab(a.h(0,"version"),3))throw A.h(A.dK("Unsupported version "+A.O(a.h(0,"version"))))
t=a.h(0,"operation")
A:{if("layout"===t){s=A.md(a)
break A}if("routing"===t){s=A.ml(a)
break A}if("branch"===t){s=A.lV(a)
break A}s=A.aw(A.dK("Unknown operation "+A.O(t)))}return s}},B={}
var w=[A,J,B]
var $={}
A.jI.prototype={}
J.dR.prototype={
E(a,b){return a===b},
gD(a){return A.e5(a)},
q(a){return"Instance of '"+A.e6(a)+"'"},
gO(a){return A.aX(A.jW(this))}}
J.dU.prototype={
q(a){return String(a)},
gD(a){return a?519018:218159},
gO(a){return A.aX(u.y)},
$iP:1,
$iq:1}
J.cI.prototype={
E(a,b){return null==b},
q(a){return"null"},
gD(a){return 0},
$iP:1}
J.cK.prototype={$iZ:1}
J.bu.prototype={
gD(a){return 0},
q(a){return String(a)}}
J.e4.prototype={}
J.bA.prototype={}
J.ba.prototype={
q(a){var t=a[$.lw()]
if(t==null)t=a[$.k8()]
if(t==null)return this.co(a)
return"JavaScript function for "+J.b_(t)},
$ib7:1}
J.ce.prototype={
gD(a){return 0},
q(a){return String(a)}}
J.cf.prototype={
gD(a){return 0},
q(a){return String(a)}}
J.D.prototype={
aK(a,b){return new A.b0(a,A.u(a).i("@<1>").F(b).i("b0<1,2>"))},
n(a,b){A.u(a).c.a(b)
a.$flags&1&&A.I(a,29)
a.push(b)},
u(a,b){var t
A.u(a).i("i<1>").a(b)
a.$flags&1&&A.I(a,"addAll",2)
if(Array.isArray(b)){this.cs(a,b)
return}for(t=J.C(b);t.k();)a.push(t.gm())},
cs(a,b){var t,s
u.gn.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.h(A.T(a))
for(s=0;s<t;++s)a.push(b[s])},
d8(a){a.$flags&1&&A.I(a,"clear","clear")
a.length=0},
N(a,b){var t,s
A.u(a).i("~(1)").a(b)
t=a.length
for(s=0;s<t;++s){b.$1(a[s])
if(a.length!==t)throw A.h(A.T(a))}},
ac(a,b,c){var t=A.u(a)
return new A.a0(a,t.F(c).i("1(2)").a(b),t.i("@<1>").F(c).i("a0<1,2>"))},
bg(a,b){var t,s=A.am(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.j(s,t,A.O(a[t]))
return s.join(b)},
a1(a,b){return A.bk(a,b,null,A.u(a).c)},
R(a,b){var t,s,r
A.u(a).i("1(1,1)").a(b)
t=a.length
if(t===0)throw A.h(A.V())
if(0>=t)return A.a(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.h(A.T(a))}return s},
a4(a,b,c,d){var t,s,r
d.a(b)
A.u(a).F(d).i("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.h(A.T(a))}return s},
I(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
a2(a,b,c){if(b<0||b>a.length)throw A.h(A.au(b,0,a.length,"start",null))
if(c<b||c>a.length)throw A.h(A.au(c,b,a.length,"end",null))
if(b===c)return A.e([],A.u(a))
return A.e(a.slice(b,c),A.u(a))},
aC(a,b,c){A.bx(b,c,a.length)
return A.bk(a,b,c,A.u(a).c)},
gA(a){if(a.length>0)return a[0]
throw A.h(A.V())},
gv(a){var t=a.length
if(t>0)return a[t-1]
throw A.h(A.V())},
a0(a,b,c,d,e){var t,s,r,q,p
A.u(a).i("i<1>").a(d)
a.$flags&2&&A.I(a,5)
A.bx(b,c,a.length)
t=c-b
if(t===0)return
A.an(e,"skipCount")
if(u.j.b(d)){s=d
r=e}else{s=J.dA(d,e).ap(0,!1)
r=0}q=J.Y(s)
if(r+t>q.gl(s))throw A.h(A.kp())
if(r<b)for(p=t-1;p>=0;--p)a[b+p]=q.h(s,r+p)
else for(p=0;p<t;++p)a[b+p]=q.h(s,r+p)},
aO(a,b,c,d){var t
A.u(a).i("1?").a(d)
a.$flags&2&&A.I(a,"fillRange")
A.bx(b,c,a.length)
for(t=b;t<c;++t)a[t]=d},
P(a,b){var t,s
A.u(a).i("q(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.h(A.T(a))}return!1},
X(a,b){var t,s
A.u(a).i("q(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.h(A.T(a))}return!0},
gcf(a){return new A.S(a,A.u(a).i("S<1>"))},
L(a,b){var t,s,r,q,p,o=A.u(a)
o.i("c(1,1)?").a(b)
a.$flags&2&&A.I(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.n5()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.a_()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.nt(b,2))
if(q>0)this.cS(a,q)},
a5(a){return this.L(a,null)},
cS(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
dk(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.a(a,t)
if(J.ab(a[t],b))return t}return-1},
B(a,b){var t
for(t=0;t<a.length;++t)if(J.ab(a[t],b))return!0
return!1},
gt(a){return a.length===0},
gJ(a){return a.length!==0},
q(a){return A.fH(a,"[","]")},
gp(a){return new J.bI(a,a.length,A.u(a).i("bI<1>"))},
gD(a){return A.e5(a)},
gl(a){return a.length},
sl(a,b){a.$flags&1&&A.I(a,"set length","change the length of")
if(b<0)throw A.h(A.au(b,0,null,"newLength",null))
if(b>a.length)A.u(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.h(A.je(a,b))
return a[b]},
j(a,b,c){A.u(a).c.a(c)
a.$flags&2&&A.I(a)
if(!(b>=0&&b<a.length))throw A.h(A.je(a,b))
a[b]=c},
$iae:1,
$ir:1,
$ii:1,
$il:1}
J.dS.prototype={
dE(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.e6(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.fI.prototype={}
J.bI.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.p(r)
throw A.h(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iK:1}
J.bQ.prototype={
M(a,b){var t
A.a7(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gbf(b)
if(this.gbf(a)===t)return 0
if(this.gbf(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gbf(a){return a===0?1/a<0:a<0},
gbo(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
cj(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.h(A.aF(""+a+".toInt()"))},
d7(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.h(A.aF(""+a+".ceil()"))},
aP(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.h(A.aF(""+a+".floor()"))},
b9(a,b,c){if(this.M(b,c)>0)throw A.h(A.lc(b))
if(this.M(a,b)<0)return b
if(this.M(a,c)>0)return c
return a},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gD(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
U(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
aq(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bZ(a,b)},
V(a,b){return(a|0)===a?a/b|0:this.bZ(a,b)},
bZ(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.h(A.aF("Result of truncating division is "+A.O(t)+": "+A.O(a)+" ~/ "+b))},
b6(a,b){var t
if(a>0)t=this.d_(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
d_(a,b){return b>31?0:a>>>b},
gO(a){return A.aX(u.o)},
$ib2:1,
$if:1,
$iac:1}
J.cd.prototype={
gbo(a){var t
if(a>0)t=1
else t=a<0?-1:a
return t},
gO(a){return A.aX(u.S)},
$iP:1,
$ic:1}
J.cJ.prototype={
gO(a){return A.aX(u.V)},
$iP:1}
J.bR.prototype={
aF(a,b,c){return a.substring(b,A.bx(b,c,a.length))},
M(a,b){var t
A.v(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
q(a){return a},
gD(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gO(a){return A.aX(u.N)},
gl(a){return a.length},
$iae:1,
$iP:1,
$ib2:1,
$id:1}
A.bC.prototype={
gp(a){return new A.cy(J.C(this.ga6()),A.j(this).i("cy<1,2>"))},
gl(a){return J.ad(this.ga6())},
gt(a){return J.c9(this.ga6())},
gJ(a){return J.jE(this.ga6())},
a1(a,b){var t=A.j(this)
return A.cx(J.dA(this.ga6(),b),t.c,t.y[1])},
I(a,b){return A.j(this).y[1].a(J.dz(this.ga6(),b))},
gA(a){return A.j(this).y[1].a(J.en(this.ga6()))},
gv(a){return A.j(this).y[1].a(J.kc(this.ga6()))},
B(a,b){return J.lL(this.ga6(),b)},
q(a){return J.b_(this.ga6())}}
A.cy.prototype={
k(){return this.a.k()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$iK:1}
A.bK.prototype={
ga6(){return this.a}}
A.d7.prototype={$ir:1}
A.d3.prototype={
h(a,b){return this.$ti.y[1].a(J.ka(this.a,b))},
j(a,b,c){var t=this.$ti
J.lJ(this.a,b,t.c.a(t.y[1].a(c)))},
sl(a,b){J.lQ(this.a,b)},
n(a,b){var t=this.$ti
J.bq(this.a,t.c.a(t.y[1].a(b)))},
L(a,b){var t
this.$ti.i("c(2,2)?").a(b)
t=b==null?null:new A.io(this,b)
J.lS(this.a,t)},
aC(a,b,c){var t=this.$ti
return A.cx(J.lO(this.a,b,c),t.c,t.y[1])},
a0(a,b,c,d,e){var t=this.$ti
J.lR(this.a,b,c,A.cx(t.i("i<2>").a(d),t.y[1],t.c),e)},
aE(a,b,c,d){return this.a0(0,b,c,d,0)},
$ir:1,
$il:1}
A.io.prototype={
$2(a,b){var t=this.a.$ti,s=t.c
s.a(a)
s.a(b)
t=t.y[1]
return this.b.$2(t.a(a),t.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.b0.prototype={
aK(a,b){return new A.b0(this.a,this.$ti.i("@<1>").F(b).i("b0<1,2>"))},
ga6(){return this.a}}
A.bL.prototype={
T(a,b,c){return new A.bL(this.a,this.$ti.i("@<1,2>").F(b).F(c).i("bL<1,2,3,4>"))},
C(a){return this.a.C(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
j(a,b,c){var t=this.$ti
t.y[2].a(b)
t.y[3].a(c)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
ag(a,b){return this.$ti.i("4?").a(this.a.ag(0,b))},
N(a,b){this.a.N(0,new A.eT(this,this.$ti.i("~(3,4)").a(b)))},
gH(){var t=this.$ti
return A.cx(this.a.gH(),t.c,t.y[2])},
gS(){var t=this.$ti
return A.cx(this.a.gS(),t.y[1],t.y[3])},
gl(a){var t=this.a
return t.gl(t)},
gt(a){var t=this.a
return t.gt(t)},
gJ(a){var t=this.a
return t.gJ(t)},
gK(){return this.a.gK().ac(0,new A.eS(this),this.$ti.i("A<3,4>"))}}
A.eT.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.eS.prototype={
$1(a){var t=this.a.$ti
t.i("A<1,2>").a(a)
return new A.A(t.y[2].a(a.a),t.y[3].a(a.b),t.i("A<3,4>"))},
$S(){return this.a.$ti.i("A<3,4>(A<1,2>)")}}
A.bS.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.i9.prototype={}
A.r.prototype={}
A.x.prototype={
gp(a){var t=this
return new A.J(t,t.gl(t),A.j(t).i("J<x.E>"))},
gt(a){return this.gl(this)===0},
gA(a){if(this.gl(this)===0)throw A.h(A.V())
return this.I(0,0)},
gv(a){var t=this
if(t.gl(t)===0)throw A.h(A.V())
return t.I(0,t.gl(t)-1)},
B(a,b){var t,s=this,r=s.gl(s)
for(t=0;t<r;++t){if(J.ab(s.I(0,t),b))return!0
if(r!==s.gl(s))throw A.h(A.T(s))}return!1},
ac(a,b,c){var t=A.j(this)
return new A.a0(this,t.F(c).i("1(x.E)").a(b),t.i("@<x.E>").F(c).i("a0<1,2>"))},
R(a,b){var t,s,r,q=this
A.j(q).i("x.E(x.E,x.E)").a(b)
t=q.gl(q)
if(t===0)throw A.h(A.V())
s=q.I(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.I(0,r))
if(t!==q.gl(q))throw A.h(A.T(q))}return s},
a1(a,b){return A.bk(this,b,null,A.j(this).i("x.E"))}}
A.a5.prototype={
ab(a,b,c,d){var t,s=this.b
A.an(s,"start")
t=this.c
if(t!=null){A.an(t,"end")
if(s>t)throw A.h(A.au(s,0,t,"start",null))}},
gcC(){var t=J.ad(this.a),s=this.c
if(s==null||s>t)return t
return s},
gd2(){var t=J.ad(this.a),s=this.b
if(s>t)return t
return s},
gl(a){var t,s=J.ad(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
I(a,b){var t=this,s=t.gd2()+b
if(b<0||s>=t.gcC())throw A.h(A.dO(b,t.gl(0),t,null,"index"))
return J.dz(t.a,s)},
a1(a,b){var t,s,r=this
A.an(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.bN(r.$ti.i("bN<1>"))
return A.bk(r.a,t,s,r.$ti.c)},
dD(a,b){var t,s,r,q=this
A.an(b,"count")
t=q.c
s=q.b
r=s+b
if(t==null)return A.bk(q.a,s,r,q.$ti.c)
else{if(t<r)return q
return A.bk(q.a,s,r,q.$ti.c)}},
ap(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.Y(o),m=n.gl(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.jH(0,o):J.kq(0,o)}s=A.am(t,n.I(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.j(s,r,n.I(o,p+r))
if(n.gl(o)<m)throw A.h(A.T(q))}return s},
aA(a){return this.ap(0,!0)}}
A.J.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.Y(r),p=q.gl(r)
if(s.b!==p)throw A.h(A.T(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.I(r,t);++s.c
return!0},
$iK:1}
A.ar.prototype={
gp(a){return new A.cN(J.C(this.a),this.b,A.j(this).i("cN<1,2>"))},
gl(a){return J.ad(this.a)},
gt(a){return J.c9(this.a)},
gA(a){return this.b.$1(J.en(this.a))},
gv(a){return this.b.$1(J.kc(this.a))},
I(a,b){return this.b.$1(J.dz(this.a,b))}}
A.b4.prototype={$ir:1}
A.cN.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gm())
return!0}t.a=null
return!1},
gm(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iK:1}
A.a0.prototype={
gl(a){return J.ad(this.a)},
I(a,b){return this.b.$1(J.dz(this.a,b))}}
A.M.prototype={
gp(a){return new A.aa(J.C(this.a),this.b,this.$ti.i("aa<1>"))}}
A.aa.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gm()))return!0
return!1},
gm(){return this.a.gm()},
$iK:1}
A.bj.prototype={
a1(a,b){A.cv(b,"count",u.S)
A.an(b,"count")
return new A.bj(this.a,this.b+b,A.j(this).i("bj<1>"))},
gp(a){var t=this.a
return new A.cZ(t.gp(t),this.b,A.j(this).i("cZ<1>"))}}
A.cc.prototype={
gl(a){var t=this.a,s=t.gl(t)-this.b
if(s>=0)return s
return 0},
a1(a,b){A.cv(b,"count",u.S)
A.an(b,"count")
return new A.cc(this.a,this.b+b,this.$ti)},
$ir:1}
A.cZ.prototype={
k(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.k()
this.b=0
return t.k()},
gm(){return this.a.gm()},
$iK:1}
A.bN.prototype={
gp(a){return B.Z},
gt(a){return!0},
gl(a){return 0},
gA(a){throw A.h(A.V())},
gv(a){throw A.h(A.V())},
I(a,b){throw A.h(A.au(b,0,0,"index",null))},
B(a,b){return!1},
a1(a,b){A.an(b,"count")
return this}}
A.cF.prototype={
k(){return!1},
gm(){throw A.h(A.V())},
$iK:1}
A.bP.prototype={
gl(a){return J.ad(this.a)},
gt(a){return J.c9(this.a)},
gJ(a){return J.jE(this.a)},
gA(a){return new A.G(this.b,J.en(this.a))},
I(a,b){return new A.G(b+this.b,J.dz(this.a,b))},
B(a,b){return!1},
a1(a,b){A.cv(b,"count",u.S)
A.an(b,"count")
return new A.bP(J.dA(this.a,b),b+this.b,A.j(this).i("bP<1>"))},
gp(a){return new A.ay(J.C(this.a),this.b,A.j(this).i("ay<1>"))}}
A.cb.prototype={
gv(a){var t,s=this.a,r=J.Y(s),q=r.gl(s)
if(q<=0)throw A.h(A.V())
t=r.gv(s)
if(q!==r.gl(s))throw A.h(A.T(this))
return new A.G(q-1+this.b,t)},
B(a,b){return!1},
a1(a,b){A.cv(b,"count",u.S)
A.an(b,"count")
return new A.cb(J.dA(this.a,b),this.b+b,this.$ti)},
$ir:1}
A.ay.prototype={
k(){if(++this.c>=0&&this.a.k())return!0
this.c=-2
return!1},
gm(){var t=this.c
return t>=0?new A.G(this.b+t,this.a.gm()):A.aw(A.V())},
$iK:1}
A.U.prototype={
sl(a,b){throw A.h(A.aF("Cannot change the length of a fixed-length list"))},
n(a,b){A.a_(a).i("U.E").a(b)
throw A.h(A.aF("Cannot add to a fixed-length list"))}}
A.S.prototype={
gl(a){return J.ad(this.a)},
I(a,b){var t=this.a,s=J.Y(t)
return s.I(t,s.gl(t)-1-b)}}
A.dr.prototype={}
A.G.prototype={$r:"+(1,2)",$s:1}
A.di.prototype={$r:"+forward,levels(1,2)",$s:2}
A.cm.prototype={$r:"+(1,2,3)",$s:3}
A.cA.prototype={}
A.cz.prototype={
T(a,b,c){var t=A.j(this)
return A.ky(this,t.c,t.y[1],b,c)},
gt(a){return this.gl(this)===0},
gJ(a){return this.gl(this)!==0},
q(a){return A.jM(this)},
j(a,b,c){var t=A.j(this)
t.c.a(b)
t.y[1].a(c)
A.kj()},
ag(a,b){A.kj()},
gK(){return new A.aH(this.dj(),A.j(this).i("aH<A<1,2>>"))},
dj(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$gK(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gH(),p=p.gp(p),o=A.j(t),n=o.y[1],o=o.i("A<1,2>")
case 2:if(!p.k()){s=3
break}m=p.gm()
l=t.h(0,m)
s=4
return a.b=new A.A(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$io:1}
A.ax.prototype={
gl(a){return this.b.length},
gbG(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
C(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.C(b))return null
return this.b[this.a[b]]},
N(a,b){var t,s,r,q
this.$ti.i("~(1,2)").a(b)
t=this.gbG()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gH(){return new A.c_(this.gbG(),this.$ti.i("c_<1>"))},
gS(){return new A.c_(this.b,this.$ti.i("c_<2>"))}}
A.c_.prototype={
gl(a){return this.a.length},
gt(a){return 0===this.a.length},
gJ(a){return 0!==this.a.length},
gp(a){var t=this.a
return new A.c0(t,t.length,this.$ti.i("c0<1>"))}}
A.c0.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iK:1}
A.cB.prototype={
n(a,b){A.j(this).c.a(b)
A.m0()}}
A.cC.prototype={
gl(a){return this.b},
gt(a){return this.b===0},
gJ(a){return this.b!==0},
gp(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.c0(t,t.length,s.$ti.i("c0<1>"))},
B(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.dP.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.aS&&this.a.E(0,b.a)&&A.k1(this)===A.k1(b)},
gD(a){return A.aE(this.a,A.k1(this),B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
q(a){var t=B.a.bg([A.aX(this.$ti.c)],", ")
return this.a.q(0)+" with "+("<"+t+">")}}
A.aS.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.nP(A.j9(this.a),this.$ti)}}
A.cX.prototype={}
A.il.prototype={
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
A.cT.prototype={
q(a){return"Null check operator used on a null value"}}
A.dV.prototype={
q(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.ec.prototype={
q(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.ha.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ao.prototype={
q(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.lv(s==null?"unknown":s)+"'"},
$ib7:1,
gdI(){return this},
$C:"$1",
$R:1,
$D:null}
A.dE.prototype={$C:"$0",$R:0}
A.dF.prototype={$C:"$2",$R:2}
A.ea.prototype={}
A.e9.prototype={
q(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.lv(t)+"'"}}
A.ca.prototype={
E(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.ca))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.lq(this.a)^A.e5(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.e6(this.a)+"'")}}
A.e7.prototype={
q(a){return"RuntimeError: "+this.a}}
A.bb.prototype={
gl(a){return this.a},
gt(a){return this.a===0},
gJ(a){return this.a!==0},
gH(){return new A.L(this,A.j(this).i("L<1>"))},
gS(){return new A.E(this,A.j(this).i("E<2>"))},
gK(){return new A.z(this,A.j(this).i("z<1,2>"))},
C(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.dl(a)},
dl(a){var t=this.d
if(t==null)return!1
return this.aQ(this.bE(t,a),a)>=0},
u(a,b){A.j(this).i("o<1,2>").a(b).N(0,new A.fJ(this))},
h(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.dm(b)},
dm(a){var t,s,r=this.d
if(r==null)return null
t=this.bE(r,a)
s=this.aQ(t,a)
if(s<0)return null
return t[s].b},
j(a,b,c){var t,s,r=this,q=A.j(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.bt(t==null?r.b=r.b3():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.bt(s==null?r.c=r.b3():s,b,c)}else r.dq(b,c)},
dq(a,b){var t,s,r,q,p=this,o=A.j(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.b3()
s=p.bd(a)
r=t[s]
if(r==null)t[s]=[p.b4(a,b)]
else{q=p.aQ(r,a)
if(q>=0)r[q].b=b
else r.push(p.b4(a,b))}},
ad(a,b){var t,s,r=this,q=A.j(r)
q.c.a(a)
q.i("2()").a(b)
if(r.C(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
ag(a,b){var t=this
if(typeof b=="string")return t.br(t.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return t.br(t.c,b)
else return t.dn(b)},
dn(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.bd(a)
s=o[t]
r=p.aQ(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.c0(q)
if(s.length===0)delete o[t]
return q.b},
N(a,b){var t,s,r=this
A.j(r).i("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.h(A.T(r))
t=t.c}},
bt(a,b,c){var t,s=A.j(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.b4(b,c)
else t.b=c},
br(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.c0(t)
delete a[b]
return t.b},
bK(){this.r=this.r+1&1073741823},
b4(a,b){var t=this,s=A.j(t),r=new A.h5(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.bK()
return r},
c0(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.bK()},
bd(a){return J.B(a)&1073741823},
bE(a,b){return a[this.bd(b)]},
aQ(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.ab(a[s].a,b))return s
return-1},
q(a){return A.jM(this)},
b3(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$iku:1}
A.fJ.prototype={
$2(a,b){var t=this.a,s=A.j(t)
t.j(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.j(this.a).i("~(1,2)")}}
A.h5.prototype={}
A.L.prototype={
gl(a){return this.a.a},
gt(a){return this.a.a===0},
gp(a){var t=this.a
return new A.aK(t,t.r,t.e,this.$ti.i("aK<1>"))},
B(a,b){return this.a.C(b)}}
A.aK.prototype={
gm(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.T(r))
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
return new A.af(t,t.r,t.e,this.$ti.i("af<1>"))}}
A.af.prototype={
gm(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.T(r))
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
return new A.aq(t,t.r,t.e,this.$ti.i("aq<1,2>"))}}
A.aq.prototype={
gm(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.T(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.A(t.a,t.b,s.$ti.i("A<1,2>"))
s.c=t.c
return!0}},
$iK:1}
A.jj.prototype={
$1(a){return this.a(a)},
$S:34}
A.jk.prototype={
$2(a,b){return this.a(a,b)},
$S:49}
A.jl.prototype={
$1(a){return this.a(A.v(a))},
$S:39}
A.aW.prototype={
q(a){return this.c_(!1)},
c_(a){var t,s,r,q,p,o=this.cE(),n=this.b1(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.kB(p):m+A.O(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
cE(){var t,s=this.$s
while($.iB.length<=s)B.a.n($.iB,null)
t=$.iB[s]
if(t==null){t=this.cv()
B.a.j($.iB,s,t)}return t},
cv(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.dT(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.j(k,r,s[t])}}return A.ag(k,l)}}
A.c2.prototype={
b1(){return[this.a,this.b]},
E(a,b){if(b==null)return!1
return b instanceof A.c2&&this.$s===b.$s&&J.ab(this.a,b.a)&&J.ab(this.b,b.b)},
gD(a){return A.aE(this.$s,this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.cl.prototype={
b1(){return[this.a,this.b,this.c]},
E(a,b){var t=this
if(b==null)return!1
return b instanceof A.cl&&t.$s===b.$s&&J.ab(t.a,b.a)&&J.ab(t.b,b.b)&&J.ab(t.c,b.c)},
gD(a){var t=this
return A.aE(t.$s,t.a,t.b,t.c,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.iu.prototype={
bR(){var t,s=this,r=s.b
if(r===s){t=s.c.$0()
if(s.b!==s)throw A.h(new A.bS("Local '' has been assigned during initialization."))
s.b=t
r=t}return r}}
A.bU.prototype={
gO(a){return B.aq},
c4(a,b,c){return new Float64Array(a,b,c)},
$iP:1,
$ibU:1}
A.cR.prototype={
gd6(a){if(((a.$flags|0)&2)!==0)return new A.iF(a.buffer)
else return a.buffer},
cH(a,b,c,d){var t=A.au(b,0,c,d,null)
throw A.h(t)},
bw(a,b,c,d){if(b>>>0!==b||b>c)this.cH(a,b,c,d)}}
A.iF.prototype={
c4(a,b,c){var t=A.mi(this.a,b,c)
t.$flags=3
return t}}
A.dY.prototype={
gO(a){return B.ar},
$iP:1}
A.ah.prototype={
gl(a){return a.length},
cZ(a,b,c,d,e){var t,s,r=a.length
this.bw(a,b,r,"start")
this.bw(a,c,r,"end")
if(b>c)throw A.h(A.au(b,0,c,null,null))
t=c-b
s=d.length
if(s-e<t)throw A.h(A.aN("Not enough elements"))
if(e!==0||s!==t)d=d.subarray(e,e+t)
a.set(d,b)},
$iae:1,
$iaz:1}
A.bw.prototype={
h(a,b){A.bo(b,a,a.length)
return a[b]},
j(a,b,c){A.a6(c)
a.$flags&2&&A.I(a)
A.bo(b,a,a.length)
a[b]=c},
a0(a,b,c,d,e){u.bM.a(d)
a.$flags&2&&A.I(a,5)
if(u.d4.b(d)){this.cZ(a,b,c,d,e)
return}this.bq(a,b,c,d,e)},
aE(a,b,c,d){return this.a0(a,b,c,d,0)},
$ir:1,
$ii:1,
$il:1}
A.cQ.prototype={
j(a,b,c){A.R(c)
a.$flags&2&&A.I(a)
A.bo(b,a,a.length)
a[b]=c},
a0(a,b,c,d,e){u.hb.a(d)
a.$flags&2&&A.I(a,5)
this.bq(a,b,c,d,e)},
aE(a,b,c,d){return this.a0(a,b,c,d,0)},
$ir:1,
$ii:1,
$il:1}
A.dZ.prototype={
gO(a){return B.as},
a2(a,b,c){return new Float32Array(a.subarray(b,A.bF(b,c,a.length)))},
$iP:1}
A.cO.prototype={
gO(a){return B.at},
a2(a,b,c){return new Float64Array(a.subarray(b,A.bF(b,c,a.length)))},
$iP:1,
$ib5:1}
A.e_.prototype={
gO(a){return B.au},
h(a,b){A.bo(b,a,a.length)
return a[b]},
a2(a,b,c){return new Int16Array(a.subarray(b,A.bF(b,c,a.length)))},
$iP:1}
A.cP.prototype={
gO(a){return B.av},
h(a,b){A.bo(b,a,a.length)
return a[b]},
a2(a,b,c){return new Int32Array(a.subarray(b,A.bF(b,c,a.length)))},
$iP:1,
$idQ:1}
A.e0.prototype={
gO(a){return B.aw},
h(a,b){A.bo(b,a,a.length)
return a[b]},
a2(a,b,c){return new Int8Array(a.subarray(b,A.bF(b,c,a.length)))},
$iP:1}
A.e1.prototype={
gO(a){return B.ay},
h(a,b){A.bo(b,a,a.length)
return a[b]},
a2(a,b,c){return new Uint16Array(a.subarray(b,A.bF(b,c,a.length)))},
$iP:1}
A.e2.prototype={
gO(a){return B.az},
h(a,b){A.bo(b,a,a.length)
return a[b]},
a2(a,b,c){return new Uint32Array(a.subarray(b,A.bF(b,c,a.length)))},
$iP:1}
A.cS.prototype={
gO(a){return B.aA},
gl(a){return a.length},
h(a,b){A.bo(b,a,a.length)
return a[b]},
a2(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.bF(b,c,a.length)))},
$iP:1}
A.e3.prototype={
gO(a){return B.aB},
gl(a){return a.length},
h(a,b){A.bo(b,a,a.length)
return a[b]},
a2(a,b,c){return new Uint8Array(a.subarray(b,A.bF(b,c,a.length)))},
$iP:1,
$ijO:1}
A.de.prototype={}
A.df.prototype={}
A.dg.prototype={}
A.dh.prototype={}
A.aM.prototype={
i(a){return A.dn(v.typeUniverse,this,a)},
F(a){return A.kZ(v.typeUniverse,this,a)}}
A.ef.prototype={}
A.iD.prototype={
q(a){return A.as(this.a,null)}}
A.ee.prototype={
q(a){return this.a}}
A.cn.prototype={}
A.aO.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
cU(a,b){var t,s,r
a=A.R(a)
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
p.d=null}r=p.cU(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.kT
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
p.a=A.kT
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.h(A.aN("sync*"))}return!1},
dP(a){var t,s,r=this
if(a instanceof A.aH){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.n(s,r.a)
r.a=t
return 2}else{r.d=J.C(a)
return 2}},
$iK:1}
A.aH.prototype={
gp(a){return new A.aO(this.a(),this.$ti.i("aO<1>"))}}
A.d9.prototype={
gl(a){return this.a},
gt(a){return this.a===0},
gJ(a){return this.a!==0},
gH(){return new A.bZ(this,A.j(this).i("bZ<1>"))},
gS(){var t=A.j(this)
return A.aU(new A.bZ(this,t.i("bZ<1>")),new A.it(this),t.c,t.y[1])},
C(a){var t,s
if(typeof a=="string"&&a!=="__proto__"){t=this.b
return t==null?!1:t[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){s=this.c
return s==null?!1:s[a]!=null}else return this.cA(a)},
cA(a){var t=this.d
if(t==null)return!1
return this.af(this.bz(t,a),a)>=0},
h(a,b){var t,s,r
if(typeof b=="string"&&b!=="__proto__"){t=this.b
s=t==null?null:A.jP(t,b)
return s}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
s=r==null?null:A.jP(r,b)
return s}else return this.cG(b)},
cG(a){var t,s,r=this.d
if(r==null)return null
t=this.bz(r,a)
s=this.af(t,a)
return s<0?null:t[s+1]},
j(a,b,c){var t,s,r=this,q=A.j(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
r.by(t==null?r.b=A.jQ():t,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
r.by(s==null?r.c=A.jQ():s,b,c)}else r.cY(b,c)},
cY(a,b){var t,s,r,q,p=this,o=A.j(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=A.jQ()
s=p.ak(a)
r=t[s]
if(r==null){A.jR(t,s,[a,b]);++p.a
p.e=null}else{q=p.af(r,a)
if(q>=0)r[q+1]=b
else{r.push(a,b);++p.a
p.e=null}}},
ad(a,b){var t,s,r=this,q=A.j(r)
q.c.a(a)
q.i("2()").a(b)
if(r.C(a)){t=r.h(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.j(0,a,s)
return s},
ag(a,b){var t=this
if(typeof b=="string"&&b!=="__proto__")return t.bT(t.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return t.bT(t.c,b)
else return t.cQ(b)},
cQ(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.ak(a)
s=o[t]
r=p.af(s,a)
if(r<0)return null;--p.a
p.e=null
q=s.splice(r,2)[1]
if(0===s.length)delete o[t]
return q},
N(a,b){var t,s,r,q,p,o,n=this,m=A.j(n)
m.i("~(1,2)").a(b)
t=n.bA()
for(s=t.length,r=m.c,m=m.y[1],q=0;q<s;++q){p=t[q]
r.a(p)
o=n.h(0,p)
b.$2(p,o==null?m.a(o):o)
if(t!==n.e)throw A.h(A.T(n))}},
bA(){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.e
if(i!=null)return i
i=A.am(j.a,null,!1,u.A)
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
by(a,b,c){var t=A.j(this)
t.c.a(b)
t.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.jR(a,b,c)},
bT(a,b){var t
if(a!=null&&a[b]!=null){t=A.j(this).y[1].a(A.jP(a,b))
delete a[b];--this.a
this.e=null
return t}else return null},
ak(a){return J.B(a)&1073741823},
bz(a,b){return a[this.ak(b)]},
af(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;s+=2)if(J.ab(a[s],b))return s
return-1},
$im2:1}
A.it.prototype={
$1(a){var t=this.a,s=A.j(t)
t=t.h(0,s.c.a(a))
return t==null?s.y[1].a(t):t},
$S(){return A.j(this.a).i("2(1)")}}
A.bZ.prototype={
gl(a){return this.a.a},
gt(a){return this.a.a===0},
gJ(a){return this.a.a!==0},
gp(a){var t=this.a
return new A.da(t,t.bA(),this.$ti.i("da<1>"))},
B(a,b){return this.a.C(b)}}
A.da.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.b,r=t.c,q=t.a
if(s!==q.e)throw A.h(A.T(q))
else if(r>=s.length){t.d=null
return!1}else{t.d=s[r]
t.c=r+1
return!0}},
$iK:1}
A.aG.prototype={
cL(){return new A.aG(A.j(this).i("aG<1>"))},
gp(a){var t=this,s=new A.ak(t,t.r,A.j(t).i("ak<1>"))
s.c=t.e
return s},
gl(a){return this.a},
gt(a){return this.a===0},
gJ(a){return this.a!==0},
B(a,b){var t,s
if(typeof b=="string"&&b!=="__proto__"){t=this.b
if(t==null)return!1
return u.e.a(t[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){s=this.c
if(s==null)return!1
return u.e.a(s[b])!=null}else return this.cz(b)},
cz(a){var t=this.d
if(t==null)return!1
return this.af(t[this.ak(a)],a)>=0},
N(a,b){var t,s,r=this,q=A.j(r)
q.i("~(1)").a(b)
t=r.e
s=r.r
for(q=q.c;t!=null;){b.$1(q.a(t.a))
if(s!==r.r)throw A.h(A.T(r))
t=t.b}},
gA(a){var t=this.e
if(t==null)throw A.h(A.aN("No elements"))
return A.j(this).c.a(t.a)},
gv(a){var t=this.f
if(t==null)throw A.h(A.aN("No elements"))
return A.j(this).c.a(t.a)},
n(a,b){var t,s,r=this
A.j(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.bx(t==null?r.b=A.jS():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.bx(s==null?r.c=A.jS():s,b)}else return r.aG(b)},
aG(a){var t,s,r,q=this
A.j(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.jS()
s=q.ak(a)
r=t[s]
if(r==null)t[s]=[q.aV(a)]
else{if(q.af(r,a)>=0)return!1
r.push(q.aV(a))}return!0},
bx(a,b){A.j(this).c.a(b)
if(u.e.a(a[b])!=null)return!1
a[b]=this.aV(b)
return!0},
cu(){this.r=this.r+1&1073741823},
aV(a){var t,s=this,r=new A.ei(A.j(s).c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.cu()
return r},
ak(a){return J.B(a)&1073741823},
af(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.ab(a[s].a,b))return s
return-1},
$ikw:1}
A.ei.prototype={}
A.ak.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.h(A.T(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.i("1?").a(s.a)
t.c=s.b
return!0}},
$iK:1}
A.h6.prototype={
$2(a,b){this.a.j(0,this.b.a(a),this.c.a(b))},
$S:45}
A.t.prototype={
gp(a){return new A.J(a,this.gl(a),A.a_(a).i("J<t.E>"))},
I(a,b){return this.h(a,b)},
N(a,b){var t,s
A.a_(a).i("~(t.E)").a(b)
t=this.gl(a)
for(s=0;s<t;++s){b.$1(this.h(a,s))
if(t!==this.gl(a))throw A.h(A.T(a))}},
gt(a){return this.gl(a)===0},
gJ(a){return!this.gt(a)},
gA(a){if(this.gl(a)===0)throw A.h(A.V())
return this.h(a,0)},
gv(a){if(this.gl(a)===0)throw A.h(A.V())
return this.h(a,this.gl(a)-1)},
B(a,b){var t,s=this.gl(a)
for(t=0;t<s;++t){if(J.ab(this.h(a,t),b))return!0
if(s!==this.gl(a))throw A.h(A.T(a))}return!1},
P(a,b){var t,s
A.a_(a).i("q(t.E)").a(b)
t=this.gl(a)
for(s=0;s<t;++s){if(b.$1(this.h(a,s)))return!0
if(t!==this.gl(a))throw A.h(A.T(a))}return!1},
ac(a,b,c){var t=A.a_(a)
return new A.a0(a,t.F(c).i("1(t.E)").a(b),t.i("@<t.E>").F(c).i("a0<1,2>"))},
a4(a,b,c,d){var t,s,r
d.a(b)
A.a_(a).F(d).i("1(1,t.E)").a(c)
t=this.gl(a)
for(s=b,r=0;r<t;++r){s=c.$2(s,this.h(a,r))
if(t!==this.gl(a))throw A.h(A.T(a))}return s},
a1(a,b){return A.bk(a,b,null,A.a_(a).i("t.E"))},
ap(a,b){var t,s,r,q,p=this
if(p.gt(a)){t=J.jH(0,A.a_(a).i("t.E"))
return t}s=p.h(a,0)
r=A.am(p.gl(a),s,!0,A.a_(a).i("t.E"))
for(q=1;q<p.gl(a);++q)B.a.j(r,q,p.h(a,q))
return r},
aA(a){return this.ap(a,!0)},
n(a,b){var t
A.a_(a).i("t.E").a(b)
t=this.gl(a)
this.sl(a,t+1)
this.j(a,t,b)},
aK(a,b){return new A.b0(a,A.a_(a).i("@<t.E>").F(b).i("b0<1,2>"))},
L(a,b){var t,s=A.a_(a)
s.i("c(t.E,t.E)?").a(b)
t=b==null?A.ns():b
A.e8(a,0,this.gl(a)-1,t,s.i("t.E"))},
a5(a){return this.L(a,null)},
a2(a,b,c){var t,s=this.gl(a)
A.bx(b,c,s)
t=A.w(this.aC(a,b,c),A.a_(a).i("t.E"))
return t},
aC(a,b,c){A.bx(b,c,this.gl(a))
return A.bk(a,b,c,A.a_(a).i("t.E"))},
aO(a,b,c,d){var t
A.a_(a).i("t.E?").a(d)
A.bx(b,c,this.gl(a))
for(t=b;t<c;++t)this.j(a,t,d)},
a0(a,b,c,d,e){var t,s,r,q,p
A.a_(a).i("i<t.E>").a(d)
A.bx(b,c,this.gl(a))
t=c-b
if(t===0)return
A.an(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.dA(d,e).ap(0,!1)
s=0}if(s+t>r.length)throw A.h(A.kp())
if(s<b)for(q=t-1;q>=0;--q){p=s+q
if(!(p<r.length))return A.a(r,p)
this.j(a,b+q,r[p])}else for(q=0;q<t;++q){p=s+q
if(!(p<r.length))return A.a(r,p)
this.j(a,b+q,r[p])}},
aE(a,b,c,d){return this.a0(a,b,c,d,0)},
aj(a,b,c){A.a_(a).i("i<t.E>").a(c)
this.aE(a,b,b+c.length,c)},
gcf(a){return new A.S(a,A.a_(a).i("S<t.E>"))},
q(a){return A.fH(a,"[","]")},
$ir:1,
$ii:1,
$il:1}
A.F.prototype={
T(a,b,c){var t=A.j(this)
return A.ky(this,t.i("F.K"),t.i("F.V"),b,c)},
N(a,b){var t,s,r,q=A.j(this)
q.i("~(F.K,F.V)").a(b)
for(t=this.gH(),t=t.gp(t),q=q.i("F.V");t.k();){s=t.gm()
r=this.h(0,s)
b.$2(s,r==null?q.a(r):r)}},
gK(){return this.gH().ac(0,new A.h8(this),A.j(this).i("A<F.K,F.V>"))},
an(a,b,c,d){var t,s,r,q,p,o=A.j(this)
o.F(c).F(d).i("A<1,2>(F.K,F.V)").a(b)
t=A.k(c,d)
for(s=this.gH(),s=s.gp(s),o=o.i("F.V");s.k();){r=s.gm()
q=this.h(0,r)
p=b.$2(r,q==null?o.a(q):q)
t.j(0,p.a,p.b)}return t},
dB(a,b){var t,s,r,q,p,o=this,n=A.j(o)
n.i("q(F.K,F.V)").a(b)
t=A.e([],n.i("D<F.K>"))
for(s=o.gH(),s=s.gp(s),n=n.i("F.V");s.k();){r=s.gm()
q=o.h(0,r)
if(b.$2(r,q==null?n.a(q):q))B.a.n(t,r)}for(n=t.length,p=0;p<t.length;t.length===n||(0,A.p)(t),++p)o.ag(0,t[p])},
C(a){return this.gH().B(0,a)},
gl(a){var t=this.gH()
return t.gl(t)},
gt(a){var t=this.gH()
return t.gt(t)},
gJ(a){var t=this.gH()
return t.gJ(t)},
gS(){return new A.dc(this,A.j(this).i("dc<F.K,F.V>"))},
q(a){return A.jM(this)},
$io:1}
A.h8.prototype={
$1(a){var t=this.a,s=A.j(t)
s.i("F.K").a(a)
t=t.h(0,a)
if(t==null)t=s.i("F.V").a(t)
return new A.A(a,t,s.i("A<F.K,F.V>"))},
$S(){return A.j(this.a).i("A<F.K,F.V>(F.K)")}}
A.h9.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.O(a)
s.a=(s.a+=t)+": "
t=A.O(b)
s.a+=t},
$S:32}
A.dc.prototype={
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
return new A.dd(s.gp(s),t,this.$ti.i("dd<1,2>"))}}
A.dd.prototype={
k(){var t=this,s=t.a
if(s.k()){t.c=t.b.h(0,s.gm())
return!0}t.c=null
return!1},
gm(){var t=this.c
return t==null?this.$ti.y[1].a(t):t},
$iK:1}
A.dp.prototype={
j(a,b,c){var t=A.j(this)
t.c.a(b)
t.y[1].a(c)
throw A.h(A.aF("Cannot modify unmodifiable map"))}}
A.ch.prototype={
T(a,b,c){return this.a.T(0,b,c)},
h(a,b){return this.a.h(0,b)},
j(a,b,c){var t=A.j(this)
this.a.j(0,t.c.a(b),t.y[1].a(c))},
C(a){return this.a.C(a)},
N(a,b){this.a.N(0,A.j(this).i("~(1,2)").a(b))},
gt(a){var t=this.a
return t.gt(t)},
gl(a){var t=this.a
return t.gl(t)},
gH(){return this.a.gH()},
q(a){return this.a.q(0)},
gS(){return this.a.gS()},
gK(){return this.a.gK()},
$io:1}
A.bY.prototype={
T(a,b,c){return new A.bY(this.a.T(0,b,c),b.i("@<0>").F(c).i("bY<1,2>"))}}
A.cM.prototype={
gp(a){var t=this
return new A.db(t,t.c,t.d,t.b,t.$ti.i("db<1>"))},
gt(a){return this.b===this.c},
gl(a){return(this.c-this.b&this.a.length-1)>>>0},
gA(a){var t,s=this,r=s.b
if(r===s.c)throw A.h(A.V())
t=s.a
if(!(r<t.length))return A.a(t,r)
r=t[r]
return r==null?s.$ti.c.a(r):r},
gv(a){var t,s=this,r=s.b,q=s.c
if(r===q)throw A.h(A.V())
r=s.a
t=r.length
q=(q-1&t-1)>>>0
if(!(q>=0&&q<t))return A.a(r,q)
q=r[q]
return q==null?s.$ti.c.a(q):q},
I(a,b){var t,s,r,q=this
A.ko(b,q.gl(0),q)
t=q.a
s=t.length
r=(q.b+b&s-1)>>>0
if(!(r>=0&&r<s))return A.a(t,r)
r=t[r]
return r==null?q.$ti.c.a(r):r},
u(a,b){var t,s
this.$ti.i("i<1>").a(b)
for(t=J.C(b.a),s=new A.aa(t,b.b,b.$ti.i("aa<1>"));s.k();)this.aG(t.gm())},
q(a){return A.fH(this,"{","}")},
aG(a){var t,s,r,q,p=this,o=p.$ti
o.c.a(a)
B.a.j(p.a,p.c,a)
t=p.c
s=p.a.length
t=(t+1&s-1)>>>0
p.c=t
if(p.b===t){r=A.am(s*2,null,!1,o.i("1?"))
o=p.a
t=p.b
q=o.length-t
B.a.a0(r,0,q,o,t)
B.a.a0(r,q,q+p.b,p.a,0)
p.b=0
p.c=p.a.length
p.a=r}++p.d}}
A.db.prototype={
gm(){var t=this.e
return t==null?this.$ti.c.a(t):t},
k(){var t,s,r=this,q=r.a
if(r.c!==q.d)A.aw(A.T(q))
t=r.d
if(t===r.b){r.e=null
return!1}q=q.a
s=q.length
if(!(t<s))return A.a(q,t)
r.e=q[t]
r.d=(t+1&s-1)>>>0
return!0},
$iK:1}
A.bi.prototype={
gt(a){return this.gl(this)===0},
gJ(a){return this.gl(this)!==0},
u(a,b){var t
for(t=J.C(A.j(this).i("i<1>").a(b));t.k();)this.n(0,t.gm())},
q(a){return A.fH(this,"{","}")},
a1(a,b){return A.kH(this,b,A.j(this).c)},
gA(a){var t=this.gp(this)
if(!t.k())throw A.h(A.V())
return t.gm()},
gv(a){var t,s=this.gp(this)
if(!s.k())throw A.h(A.V())
do t=s.gm()
while(s.k())
return t},
I(a,b){var t,s
A.an(b,"index")
t=this.gp(this)
for(s=b;t.k();){if(s===0)return t.gm();--s}throw A.h(A.dO(b,b-s,this,null,"index"))},
$ir:1,
$ii:1,
$ibh:1}
A.dj.prototype={
dg(a){var t,s,r,q=this,p=q.cL()
for(t=A.ck(q,q.r,A.j(q).c),s=t.$ti.c;t.k();){r=t.d
if(r==null)r=s.a(r)
if(!a.B(0,r))p.n(0,r)}return p}}
A.ej.prototype={
n(a,b){this.$ti.c.a(b)
return A.mQ()}}
A.bB.prototype={
B(a,b){return this.a.B(0,b)},
gl(a){return this.a.a},
gp(a){var t=this.a
return A.ck(t,t.r,A.j(t).c)}}
A.co.prototype={}
A.dq.prototype={}
A.eg.prototype={
h(a,b){var t,s=this.b
if(s==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.cO(b):t}},
gl(a){return this.b==null?this.c.a:this.al().length},
gt(a){return this.gl(0)===0},
gJ(a){return this.gl(0)>0},
gH(){if(this.b==null){var t=this.c
return new A.L(t,A.j(t).i("L<1>"))}return new A.eh(this)},
gS(){var t,s=this
if(s.b==null){t=s.c
return new A.E(t,A.j(t).i("E<2>"))}return A.aU(s.al(),new A.iw(s),u.N,u.A)},
j(a,b,c){var t,s,r=this
A.v(b)
if(r.b==null)r.c.j(0,b,c)
else if(r.C(b)){t=r.b
t[b]=c
s=r.a
if(s==null?t!=null:s!==t)s[b]=null}else r.c1().j(0,b,c)},
C(a){if(this.b==null)return this.c.C(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
ag(a,b){if(this.b!=null&&!this.C(b))return null
return this.c1().ag(0,b)},
N(a,b){var t,s,r,q,p=this
u.fH.a(b)
if(p.b==null)return p.c.N(0,b)
t=p.al()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.j4(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.h(A.T(p))}},
al(){var t=u.bE.a(this.c)
if(t==null)t=this.c=A.e(Object.keys(this.a),u.s)
return t},
c1(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.k(u.N,u.A)
s=o.al()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.j(0,p,o.h(0,p))}if(q===0)B.a.n(s,"")
else B.a.d8(s)
o.a=o.b=null
return o.c=t},
cO(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.j4(this.a[a])
return this.b[a]=t}}
A.iw.prototype={
$1(a){return this.a.h(0,A.v(a))},
$S:39}
A.eh.prototype={
gl(a){return this.a.gl(0)},
I(a,b){var t=this.a
if(t.b==null)t=t.gH().I(0,b)
else{t=t.al()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gp(a){var t=this.a
if(t.b==null){t=t.gH()
t=t.gp(t)}else{t=t.al()
t=new J.bI(t,t.length,A.u(t).i("bI<1>"))}return t},
B(a,b){return this.a.C(b)}}
A.dG.prototype={}
A.dI.prototype={}
A.cL.prototype={
q(a){var t=A.dJ(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.dW.prototype={
q(a){return"Cyclic error in JSON stringify"}}
A.fK.prototype={
de(a,b){var t=A.ni(a,this.gdf().a)
return t},
dh(a,b){var t=A.mw(a,this.gdi().b,null)
return t},
gdi(){return B.ac},
gdf(){return B.ab}}
A.fM.prototype={}
A.fL.prototype={}
A.iy.prototype={
cm(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.k.aF(a,s,r)
s=r+1
p=A.ai(92)
t.a+=p
p=A.ai(117)
t.a+=p
p=A.ai(100)
t.a+=p
p=q>>>8&15
p=A.ai(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.ai(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ai(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.k.aF(a,s,r)
s=r+1
p=A.ai(92)
t.a+=p
switch(q){case 8:p=A.ai(98)
t.a+=p
break
case 9:p=A.ai(116)
t.a+=p
break
case 10:p=A.ai(110)
t.a+=p
break
case 12:p=A.ai(102)
t.a+=p
break
case 13:p=A.ai(114)
t.a+=p
break
default:p=A.ai(117)
t.a+=p
p=A.ai(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.ai(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.ai(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.k.aF(a,s,r)
s=r+1
p=A.ai(92)
t.a+=p
p=A.ai(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.k.aF(a,s,n)},
aU(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.h(new A.dW(a,null))}B.a.n(t,a)},
aT(a){var t,s,r,q,p=this
if(p.cl(a))return
p.aU(a)
try{t=p.b.$1(a)
if(!p.cl(t)){r=A.kr(a,null,p.gbP())
throw A.h(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.k7(q)
r=A.kr(a,s,p.gbP())
throw A.h(r)}},
cl(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.f.q(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.cm(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.aU(a)
r.dG(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(u.f.b(a)){r.aU(a)
s=r.dH(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
dG(a){var t,s,r=this.c
r.a+="["
t=J.N(a)
if(t.gJ(a)){this.aT(t.h(a,0))
for(s=1;s<t.gl(a);++s){r.a+=","
this.aT(t.h(a,s))}}r.a+="]"},
dH(a){var t,s,r,q,p,o,n=this,m={}
if(a.gt(a)){n.c.a+="{}"
return!0}t=a.gl(a)*2
s=A.am(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.N(0,new A.iz(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.cm(A.v(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.aT(s[o])}q.a+="}"
return!0}}
A.iz.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.j(t,s.a++,a)
B.a.j(t,s.a++,b)},
$S:32}
A.ix.prototype={
gbP(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.ed.prototype={
q(a){return this.au()},
$icG:1}
A.X.prototype={}
A.dB.prototype={
q(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.dJ(t)
return"Assertion failed"}}
A.d1.prototype={}
A.aQ.prototype={
gaZ(){return"Invalid argument"+(!this.a?"(s)":"")},
gaY(){return""},
q(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.O(q),o=t.gaZ()+r+p
if(!t.a)return o
return o+t.gaY()+": "+A.dJ(t.gbe())},
gbe(){return this.b}}
A.cV.prototype={
gbe(){return A.jV(this.b)},
gaZ(){return"RangeError"},
gaY(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.O(r):""
else if(r==null)t=": Not greater than or equal to "+A.O(s)
else if(r>s)t=": Not in inclusive range "+A.O(s)+".."+A.O(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.O(s)
return t}}
A.dN.prototype={
gbe(){return A.R(this.b)},
gaZ(){return"RangeError"},
gaY(){if(A.R(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gl(a){return this.f}}
A.d2.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.eb.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.ci.prototype={
q(a){return"Bad state: "+this.a}}
A.dH.prototype={
q(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.dJ(t)+"."}}
A.d_.prototype={
q(a){return"Stack Overflow"},
$iX:1}
A.is.prototype={
q(a){return"Exception: "+this.a}}
A.cH.prototype={
q(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.i.prototype={
aK(a,b){return A.cx(this,A.j(this).i("i.E"),b)},
ac(a,b,c){var t=A.j(this)
return A.aU(this,t.F(c).i("1(i.E)").a(b),t.i("i.E"),c)},
dF(a,b){var t=A.j(this)
return new A.M(this,t.i("q(i.E)").a(b),t.i("M<i.E>"))},
B(a,b){var t
for(t=this.gp(this);t.k();)if(J.ab(t.gm(),b))return!0
return!1},
N(a,b){var t
A.j(this).i("~(i.E)").a(b)
for(t=this.gp(this);t.k();)b.$1(t.gm())},
R(a,b){var t,s
A.j(this).i("i.E(i.E,i.E)").a(b)
t=this.gp(this)
if(!t.k())throw A.h(A.V())
s=t.gm()
while(t.k())s=b.$2(s,t.gm())
return s},
a4(a,b,c,d){var t,s
d.a(b)
A.j(this).F(d).i("1(1,i.E)").a(c)
for(t=this.gp(this),s=b;t.k();)s=c.$2(s,t.gm())
return s},
X(a,b){var t
A.j(this).i("q(i.E)").a(b)
for(t=this.gp(this);t.k();)if(!b.$1(t.gm()))return!1
return!0},
bg(a,b){var t,s,r=this.gp(this)
if(!r.k())return""
t=J.b_(r.gm())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.b_(r.gm())
while(r.k())}else{s=t
do s=s+b+J.b_(r.gm())
while(r.k())}return s.charCodeAt(0)==0?s:s},
P(a,b){var t
A.j(this).i("q(i.E)").a(b)
for(t=this.gp(this);t.k();)if(b.$1(t.gm()))return!0
return!1},
ap(a,b){var t=A.j(this).i("i.E")
if(b)t=A.w(this,t)
else{t=A.w(this,t)
t.$flags=1
t=t}return t},
gl(a){var t,s=this.gp(this)
for(t=0;s.k();)++t
return t},
gt(a){return!this.gp(this).k()},
gJ(a){return!this.gt(this)},
a1(a,b){return A.kH(this,b,A.j(this).i("i.E"))},
gA(a){var t=this.gp(this)
if(!t.k())throw A.h(A.V())
return t.gm()},
gv(a){var t,s=this.gp(this)
if(!s.k())throw A.h(A.V())
do t=s.gm()
while(s.k())
return t},
I(a,b){var t,s
A.an(b,"index")
t=this.gp(this)
for(s=b;t.k();){if(s===0)return t.gm();--s}throw A.h(A.dO(b,b-s,this,null,"index"))},
q(a){return A.m7(this,"(",")")}}
A.d8.prototype={
I(a,b){A.ko(b,this.a,this)
return this.b.$1(b)},
gl(a){return this.a}}
A.A.prototype={
q(a){return"MapEntry("+A.O(this.a)+": "+A.O(this.b)+")"}}
A.bV.prototype={
gD(a){return A.n.prototype.gD.call(this,0)},
q(a){return"null"}}
A.n.prototype={$in:1,
E(a,b){return this===b},
gD(a){return A.e5(this)},
q(a){return"Instance of '"+A.e6(this)+"'"},
gO(a){return A.at(this)},
toString(){return this.q(this)}}
A.cj.prototype={
gl(a){return this.a.length},
q(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$imp:1}
A.b.prototype={
ga9(){var t=this.a,s=this.b
return t*t+s*s},
Z(a,b){return new A.b(this.a+b.a,this.b+b.b)},
G(a,b){return new A.b(this.a-b.a,this.b-b.b)},
ai(a,b){return new A.b(this.a*b,this.b*b)},
aB(a,b){return new A.b(this.a/b,this.b/b)},
E(a,b){if(b==null)return!1
return b instanceof A.b&&this.a===b.a&&this.b===b.b},
gD(a){return A.aE(this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.aj.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.aj&&this.a===b.a&&this.b===b.b},
gD(a){return A.aE(this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.m.prototype={
gck(){return new A.b((this.a+this.c)/2,this.b)},
gd5(){return new A.b((this.a+this.c)/2,this.d)},
gc5(){return new A.b(this.a,(this.b+this.d)/2)},
gc6(){return new A.b(this.c,(this.b+this.d)/2)},
ga3(){var t=this
return new A.b((t.a+t.c)/2,(t.b+t.d)/2)},
gt(a){var t=this
return t.c-t.a<=0||t.d-t.b<=0},
gdr(a){var t=this
return isFinite(t.a)&&isFinite(t.b)&&isFinite(t.c)&&isFinite(t.d)},
aa(a){var t=this
return new A.m(t.a-a,t.b-a,t.c+a,t.d+a)},
aN(a){var t=this
return new A.m(Math.min(t.a,a.a),Math.min(t.b,a.b),Math.max(t.c,a.c),Math.max(t.d,a.d))},
ao(a){var t=this
u.z.a(a)
return t.a<a.c&&t.c>a.a&&t.b<a.d&&t.d>a.b},
E(a,b){var t=this
if(b==null)return!1
return b instanceof A.m&&t.a===b.a&&t.b===b.b&&t.c===b.c&&t.d===b.d},
gD(a){var t=this
return A.aE(t.a,t.b,t.c,t.d,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.jr.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:2}
A.js.prototype={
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
$S:42}
A.ja.prototype={
$1(a){u.H.a(a)
return!(isFinite(a.a)&&isFinite(a.b))},
$S:2}
A.jd.prototype={
$2(a,b){return a.a*b.b-a.b*b.a},
$S:8}
A.jb.prototype={
$1(a){return A.a6(a)>0},
$S:5}
A.jc.prototype={
$1(a){return A.a6(a)<0},
$S:5}
A.j6.prototype={
$0(){return A.e([],u.D)},
$S:55}
A.j8.prototype={
$1(a){var t,s,r,q,p,o,n,m=this
u.R.a(a)
t=A.e([],u.T)
for(s=a.f.a,s=A.ck(s,s.r,A.j(s).c),r=m.a,q=s.$ti.c;s.k();){p=s.d
o=r.h(0,p==null?q.a(p):p)
if(o!=null)t.push(o)}s=a.a
r=m.b.h(0,s)
r=J.C(r==null?B.q:r)
while(r.k()){n=m.$1(r.gm())
q=!(n.c-n.a<=0||n.d-n.b<=0)
if(q)t.push(n)}t=t.length===0?B.v:A.jZ(t).aa(32)
m.c.j(0,s,t)
return t},
$S:56}
A.j7.prototype={
$2(a,b){var t,s,r,q,p,o=this
A.v(a)
u.z.a(b)
t=o.a.h(0,a)
if(t==null)t=b
if(t.gt(0))s=B.v
else{s=o.b
s=s===B.d||s===B.e
r=o.c
q=o.d
p=o.e
s=s?new A.m(t.a,r.b-q,t.c,r.d+p):new A.m(r.a-q,t.b,r.c+p,t.d)}return new A.A(a,s,u.l)},
$S:58}
A.jp.prototype={
$1(a){var t=this.a,s=t.$ti
return A.jZ(new A.b4(t,s.i("m(1)").a(new A.jq(u.W.a(a),this.b)),s.i("b4<1,m>")))},
$S:66}
A.jq.prototype={
$1(a){var t,s,r
A.v(a)
t=this.a.h(0,a)
t.toString
s=this.b.b.h(0,a)
r=t.a
t=t.b
return new A.m(r,t,r+s.a,t+s.b)},
$S:119}
A.j5.prototype={
$2(a,b){var t=u.z
return t.a(a).aN(t.a(b))},
$S:30}
A.aR.prototype={
au(){return"GraphOrientation."+this.b}}
A.bv.prototype={
au(){return"LevelAlignment."+this.b}}
A.dX.prototype={
cq(a,b,c,d,e,f){var t,s,r,q,p,o=this.e,n=!0
if(isFinite(o))if(!(o<0)){o=this.f
o=!isFinite(o)||o<0}else o=n
else o=n
if(o)throw A.h(A.H("Layout spacing must be finite and nonnegative.",null))
for(o=this.a.a,n=o.length,t=0;t<n;++t){s=o[t]
r=e.h(0,s)
q=!0
if(r!=null){p=r.a
if(isFinite(p)){q=r.b
q=!isFinite(q)||p<0||q<0}}if(q)throw A.h(A.H("Missing or invalid size for "+s+".",null))}},
aL(a,b,c){var t,s,r,q=this
u.a7.a(c)
t=a==null?q.a:a
s=c==null?q.b:c
r=b==null?q.c:b
return A.kt(t,q.d,q.f,r,s,q.e)},
dc(a){return this.aL(null,a,null)},
dd(a){return this.aL(null,null,a)},
da(a){return this.aL(a,null,null)},
c7(a,b){return this.aL(a,null,b)},
c9(a){var t,s=this.c
s=s===B.d||s===B.e
t=this.b
return s?t.h(0,a).a:t.h(0,a).b},
cb(a){var t,s
A.v(a)
t=this.c
t=t===B.d||t===B.e
s=this.b
return t?s.h(0,a).b:s.h(0,a).a}}
A.bT.prototype={}
A.h4.prototype={
$2(a,b){var t=u.z
return t.a(a).aN(t.a(b))},
$S:30}
A.ap.prototype={
gaM(){return!1},
am(a){var t,s,r,q,p,o,n,m,l=a.c,k=l===B.e
if(!(k||l===B.w)||this.gaM())return this.W(a)
t=this.W(a.dc(l===B.d||k?B.d:B.H))
s=new A.fi(a,t)
r=u.N
q=A.k(r,u.H)
for(l=t.a.gK(),l=l.gp(l),k=a.b;l.k();){p=l.gm()
o=p.a
p=p.b
n=k.h(0,o)
m=p.a
p=p.b
n=s.$1(new A.m(m,p,m+n.a,p+n.b))
q.j(0,o,new A.b(n.a,n.b))}l=A.k(r,u.z)
for(r=t.c.gK(),r=r.gp(r);r.k();){p=r.gm()
l.j(0,p.a,s.$1(p.b))}return A.aD(t.e,t.d,l,q,k)}}
A.fi.prototype={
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
A.b1.prototype={
W(a){var t,s,r,q,p=a.a.a,o=a.b,n=o.gS().a4(0,0,new A.eU(),u.V),m=p.length,l=m<2?0:(n+a.e)/(2*Math.sin(3.141592653589793/m)),k=A.k(u.N,u.H)
for(t=l+n/2,s=0;s<m;++s){r=6.283185307179586*s/m-1.5707963267948966
q=o.h(0,p[s])
q.toString
k.j(0,p[s],new A.b(t+l*Math.cos(r)-q.a/2,t+l*Math.sin(r)-q.b/2))}return A.aD(B.m,B.n,B.j,k,o)}}
A.eU.prototype={
$2(a,b){var t,s
A.a6(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:28}
A.bM.prototype={
au(){return"ConstraintAxis."+this.b}}
A.bJ.prototype={}
A.h2.prototype={}
A.b3.prototype={
gaM(){return!0},
W(c5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=null,b8="Cyclic ordering constraints",b9=this.a.am(c5),c0=b9.a,c1=u.N,c2=A.h7(c0,c1,u.H),c3=A.j(c2).i("L<1>"),c4=A.cg(new A.L(c2,c3),c3.i("i.E"))
c3=this.b
t=c3.a
s=A.w(t.gH(),c1)
r=c3.b
q=A.w(r,u.w)
p=c3.c
B.a.u(q,p)
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.p)(q),++n)B.a.u(s,q[n].b)
if(B.a.X(s,c4.gbb(c4))){s=c3.d
s=!isFinite(s)||s<0||t.gS().P(0,new A.eV())}else s=!0
if(s)throw A.h(A.H("Invalid layout constraints",b7))
for(s=A.j(c4),q=s.i("ak<1>"),s=s.c,o=u.V,m=A.u(p),l=m.i("q(1)"),m=m.i("aa<1>"),c3=c3.d,k=u.cb,j=A.u(r),i=j.i("q(1)"),j=j.i("aa<1>"),n=0;n<2;++n){h=B.L[n]
g=A.k(c1,c1)
for(f=new A.ak(c4,c4.r,q),f.c=c4.e;f.k();){e=f.d
if(e==null)e=s.a(e)
g.j(0,e,e)}d=new A.f0(g)
for(f=i.a(new A.eW(h)),e=B.a.gp(r),f=new A.aa(e,f,j);f.k();){c=e.gm().b
if(c.length===0)continue
for(b=A.u(c),a=b.i("a5<1>"),a0=new A.a5(c,1,b7,a),a0.ab(c,1,b7,b.c),a0=new A.J(a0,a0.gl(0),a.i("J<x.E>")),a=a.i("x.E");a0.k();){b=a0.d
g.j(0,d.$1(b==null?a.a(b):b),d.$1(B.a.gA(c)))}}a1=new A.eZ(h)
a2=new A.f_(h,c5)
a3=A.k(c1,o)
a4=A.k(c1,o)
for(g=new A.ak(c4,c4.r,q),g.c=c4.e;g.k();){f=g.d
if(f==null)f=s.a(f)
a5=d.$1(f)
a4.ad(a5,new A.eX(a1,c2,f))
a6=t.h(0,f)
if(a6 instanceof A.b){a7=a1.$1(a6)
if(a3.C(a5)){f=a3.h(0,a5)
f.toString
f=Math.abs(f-a7)>1e-7}else f=!1
if(f)throw A.h(A.H("Conflicting pinned alignment",b7))
a3.j(0,a5,a7)
a4.j(0,a5,a7)}}a8=A.e([],k)
for(g=l.a(new A.eY(h)),f=B.a.gp(p),g=new A.aa(f,g,m);g.k();)for(e=f.gm().b,c=e.length,a9=1;a9<c;++a9){b=a9-1
a=d.$1(e[b])
a0=d.$1(e[a9])
b=a2.$1(e[b])
if(typeof b!=="number")return b.Z()
B.a.n(a8,new A.cm(a,a0,b+c3))}g=A.k(c1,o)
for(f=a4.$ti.i("aK<1>"),e=new A.aK(a4,a4.r,a4.e,f);e.k();){c=e.d
b=a3.h(0,c)
g.j(0,c,b==null?1/0:b)}for(b0=0;b0<=a4.a;++b0){for(e=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===e||(0,A.p)(a8),++b2){c=a8[b2]
b3=c.a
b=g.h(0,c.b)
b.toString
b4=b-c.c
c=g.h(0,b3)
c.toString
if(b4<c-1e-7){g.j(0,b3,b4)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.h(A.H(b8,b7))}for(f=new A.aK(a4,a4.r,a4.e,f);f.k();){e=f.d
c=g.h(0,e)
c.toString
if(!(c<0))if(a3.C(e)){c=a3.h(0,e)
c.toString
b=g.h(0,e)
b.toString
b=c>b+1e-7
c=b}else c=!1
else c=!0
if(c)throw A.h(A.H("Conflicting pinned ordering",b7))
c=a4.h(0,e)
c.toString
b=g.h(0,e)
b.toString
a4.j(0,e,B.f.b9(c,0,b))}for(b0=0;b0<=a4.a;++b0){for(f=a8.length,b1=!1,b2=0;b2<a8.length;a8.length===f||(0,A.p)(a8),++b2){e=a8[b2]
b5=e.b
c=a4.h(0,e.a)
c.toString
b6=c+e.c
e=a4.h(0,b5)
e.toString
if(e<b6-1e-7){e=g.h(0,b5)
e.toString
if(b6>e+1e-7)throw A.h(A.H("Conflicting ordering constraints",b7))
a4.j(0,b5,b6)
b1=!0}}if(!b1)break
if(b0===a4.a)throw A.h(A.H(b8,b7))}for(g=new A.ak(c4,c4.r,q),g.c=c4.e,f=h===B.t;g.k();){e=g.d
if(e==null)e=s.a(e)
c=c2.h(0,e)
c.toString
b=a4.h(0,d.$1(e))
b.toString
c2.j(0,e,f?new A.b(b,c.b):new A.b(c.a,b))}}return A.aD(b9.e,b9.d,A.nU(b9.c,c5,c2,c0),c2,c5.b)}}
A.eV.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
if(isFinite(t)){s=a.b
t=!isFinite(s)||t<0||s<0}else t=!0
return t},
$S:2}
A.f0.prototype={
$1(a){var t,s
for(t=this.a;t.h(0,a)!==a;a=s){s=t.h(0,a)
s.toString}return a},
$S:15}
A.eW.prototype={
$1(a){return u.w.a(a).a===this.a},
$S:25}
A.eZ.prototype={
$1(a){return this.a===B.t?a.a:a.b},
$S:1}
A.f_.prototype={
$1(a){var t=this.b.b
return this.a===B.t?t.h(0,a).a:t.h(0,a).b},
$S:12}
A.eX.prototype={
$0(){var t=this.b.h(0,this.c)
t.toString
return this.a.$1(t)},
$S:75}
A.eY.prototype={
$1(a){return u.w.a(a).a===this.a},
$S:25}
A.b6.prototype={
W(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=this,c1=c0.c,c2=!0
if(isFinite(c1))if(!(c1<0))if(!(c1>2)){t=c0.a
if(t>=0)if(t<=1e4){c2=c0.b
c2=!isFinite(c2)||c2<=0}}if(c2)throw A.h(A.H("Invalid force-layout settings",null))
c2=c3.a
t=c2.a
s=A.e(t.slice(0),A.u(t))
B.a.a5(s)
r=s.length
t=u.N
q=u.H
p=A.k(t,q)
for(o=c0.b,n=0;n<r;n=l){m=n*3.141592653589793*(3-Math.sqrt(5))
l=n+1
k=o*Math.sqrt(l)
if(!(n<s.length))return A.a(s,n)
p.j(0,s[n],new A.b(k*Math.cos(m),k*Math.sin(m)))}c2=c2.b
j=A.e(c2.slice(0),A.u(c2))
B.a.L(j,new A.fj())
for(c2=c0.a,i=o*0.15,h=o*o,g=p.$ti.i("z<1,2>"),f=g.i("i.E"),e=0;e<c2;++e){d=A.k(t,q)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.p)(s),++b){a=s[b]
a0=p.h(0,a)
d.j(0,a,new A.b(-a0.a*0.015,-a0.b*0.015))}if(p.a===0)c=null
else{c=A.w(new A.z(p,g),f)
c=A.kL(c,0)}a1=new A.fo(c)
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.p)(s),++b){a=s[b]
a0=d.h(0,a)
a0.toString
a2=p.h(0,a)
a2.toString
a2=a1.dC(a,a2,h,c1)
d.j(0,a,new A.b(a0.a+a2.a,a0.b+a2.b))}for(c=j.length,b=0;b<j.length;j.length===c||(0,A.p)(j),++b){a3=j[b]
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
for(c=s.length,b=0;b<s.length;s.length===c||(0,A.p)(s),++b){a=s[b]
a8=d.h(0,a)
a0=a8.a
a2=a8.b
a4=a0*a0+a2*a2
if(Math.sqrt(a4)>0){a5=p.h(0,a)
a5.toString
a6=Math.sqrt(a4)
a4=Math.min(Math.sqrt(a4),a7)
p.j(0,a,new A.b(a5.a+a0/a6*a4,a5.b+a2/a6*a4))}}}a9=A.k(t,q)
c1=u.T
b0=new A.hj(o,A.k(u.dL,u.q),A.e([],c1),A.e([],c1))
for(c1=s.length,c2=c3.e,i=c2/2,h=c3.b,b1=0,b2=0,b=0;b<s.length;s.length===c1||(0,A.p)(s),++b){a=s[b]
g=h.h(0,a)
g.toString
f=p.h(0,a)
d=g.a
c=g.b
a0=f.a-d/2
f=f.b-c/2
b3=new A.b(a0,f)
b4=new A.fn(b0,g,c3)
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
q=a9.an(0,new A.fk(new A.E(a9,c1).a4(0,0,new A.fl(),c2),new A.E(a9,c1).a4(0,0,new A.fm(),c2)),t,q)
return A.aD(b2===0?B.m:A.e([""+b2+" nodes adjusted to prevent rectangle overlap"],u.s),B.n,B.j,q,h)}}
A.fj.prototype={
$2(a,b){var t=u.p
return B.k.M(t.a(a).a,t.a(b).a)},
$S:116}
A.fn.prototype={
$1(a){var t=this.b,s=a.a,r=a.b
return!this.a.ao(new A.m(s,r,s+t.a,r+t.b).aa(this.c.e/2))},
$S:2}
A.fl.prototype={
$2(a,b){return Math.min(A.a6(a),u.H.a(b).a)},
$S:23}
A.fm.prototype={
$2(a,b){return Math.min(A.a6(a),u.H.a(b).b)},
$S:23}
A.fk.prototype={
$2(a,b){return new A.A(A.v(a),u.H.a(b).G(0,new A.b(this.a,this.b)),u.d)},
$S:21}
A.fo.prototype={
dC(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j=A.e([],u.gf),i=this.a
if(i!=null)j.push(i)
for(i=b.a,t=b.b,s=d*d,r=B.A;q=j.length,q!==0;){if(0>=q)return A.a(j,-1)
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
A.d4.prototype={}
A.hj.prototype={
b0(a){return new A.aH(this.cI(a),u.bn)},
cI(a){var t=this
return function(){var s=a
var r=0,q=1,p=[],o,n,m,l,k
return function $async$b0(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:o=t.a,n=B.f.aP(s.a/o),m=s.c/o,l=s.b/o,o=s.d/o
case 2:if(!(n<=B.f.aP(m))){r=4
break}k=B.f.aP(l)
case 5:if(!(k<=B.f.aP(o))){r=7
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
bM(a){var t=this.a
return((a.c-a.a)/t+2)*((a.d-a.b)/t+2)>64},
ao(a){var t=this
if(t.bM(a))return B.a.P(t.d,a.gaS())
return B.a.P(t.c,a.gaS())||t.b0(a).P(0,new A.hk(t,a))},
n(a,b){var t,s,r,q,p,o,n=this
B.a.n(n.d,b)
if(n.bM(b)){B.a.n(n.c,b)
return}for(t=n.b0(b),s=t.$ti,t=new A.aO(t.a(),s.i("aO<1>")),r=n.b,s=s.c,q=u.T;t.k();){p=t.b
if(p==null)p=s.a(p)
o=r.h(0,p)
if(o==null){o=A.e([],q)
r.j(0,p,o)}B.a.n(o,b)}}}
A.hk.prototype={
$1(a){var t=this.a.b.h(0,u.dL.a(a))
if(t==null)t=B.x
return B.a.P(t,this.b.gaS())},
$S:43}
A.b8.prototype={
W(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=this.b
if(!isFinite(b0)||b0<0)throw A.h(A.cu(b0,"spouseSpacing",a9))
t=u.N
s=A.k(t,t)
for(r=b1.a,q=r.a,p=q.length,o=0;o<p;++o){n=q[o]
s.j(0,n,n)}m=new A.fs(s)
for(l=this.a,k=l.length,o=0;o<l.length;l.length===k||(0,A.p)(l),++o){j=l[o]
i=j.a
h=j.b
if(s.C(i)&&s.C(h))s.j(0,m.$1(h),m.$1(i))}g=A.k(t,u.a)
for(o=0;o<p;++o){n=q[o]
J.bq(g.ad(m.$1(n),new A.fp()),n)}f=A.k(t,u.Y)
for(s=g.$ti,q=s.i("z<1,2>"),p=new A.z(g,q).gp(0),l=b1.c,k=u.V,j=l===B.e;p.k();){e=p.d
d=e.b
c=J.N(d)
b=c.a4(d,0,new A.fq(b1),k)
a=c.gl(d)
if(typeof b!=="number")return b.Z()
a0=b+b0*(a-1)
a1=c.a4(d,0,new A.fr(b1),k)
d=e.a
f.j(0,d,l===B.d||j?new A.aj(a0,a1):new A.aj(a1,a0))}a2=A.e([],u.b)
a3=A.aA(u.fz)
for(r=r.b,p=r.length,o=0;o<p;++o){a4=r[o]
i=m.$1(a4.b)
h=m.$1(a4.c)
if(i!==h&&a3.n(0,new A.G(i,h)))B.a.n(a2,new A.Q(a4.a,i,h,a9,a9,a9,B.i))}a5=B.ad.am(b1.c7(A.cE(a2,B.q,new A.L(g,s.i("L<1>"))),f))
a6=A.k(t,u.H)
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
a7+=(!b||j?s.h(0,d).a:s.h(0,d).b)+b0}}return A.aD(a5.d.gl(0)===0?B.m:B.ak,B.n,B.j,a6,s)}}
A.fs.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.h(0,s)!==s;s=r){r=t.h(0,s)
r.toString}return s},
$S:15}
A.fp.prototype={
$0(){return A.e([],u.s)},
$S:18}
A.fq.prototype={
$2(a,b){return A.a6(a)+this.a.c9(A.v(b))},
$S:40}
A.fr.prototype={
$2(a,b){return Math.max(A.a6(a),this.a.cb(A.v(b)))},
$S:40}
A.b9.prototype={
W(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c
if(!isFinite(g)||g<0)throw A.h(A.cu(g,"padding",null))
g=u.N
t=A.k(g,u.R)
for(s=a.a.c,r=s.length,q=0;q<r;++q){p=s[q]
t.j(0,p.a,p)}s=A.k(g,g)
for(r=t.$ti,o=new A.af(t,t.r,t.e,r.i("af<2>"));o.k();){n=o.d
for(m=n.f.a,l=A.j(m),k=new A.ak(m,m.r,l.i("ak<1>")),k.c=m.e,n=n.a,l=l.c;k.k();){m=k.d
s.j(0,m==null?l.a(m):m,n)}}r=r.i("E<2>")
j=A.w(new A.E(t,r),r.i("i.E"))
B.a.L(j,new A.fz(new A.fA(t)))
i=A.k(g,u.e2)
h=new A.fB(this,a,s,t,i)
for(g=j.length,q=0;q<j.length;j.length===g||(0,A.p)(j),++q){t=j[q].a
i.j(0,t,h.$1(t))}return h.$1(null)}}
A.fA.prototype={
$1(a){var t,s,r
for(t=this.a,s=0;r=a.c,r!=null;a=r){++s
r=t.h(0,r)
r.toString}return s},
$S:51}
A.fz.prototype={
$2(a,b){var t,s=u.R
s.a(a)
s.a(b)
s=this.a
t=J.c8(s.$1(b),s.$1(a))
return t===0?B.k.M(a.a,b.a):t},
$S:53}
A.fB.prototype={
$1(a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=u.N,a8=A.k(a7,u.C)
for(t=a6.b,s=t.a,r=s.a,q=A.u(r),p=q.i("q(1)").a(new A.fC(a6.c,a9)),r=B.a.gp(r),q=new A.aa(r,p,q.i("aa<1>"));q.k();){p=r.gm()
a8.j(0,p,A.aT([p],a7))}for(r=a6.d,q=A.j(r).i("E<2>"),p=q.i("q(i.E)").a(new A.fD(a9)),r=new A.E(r,q).gp(0),q=new A.aa(r,p,q.i("aa<i.E>"));q.k();){p=r.gm().a
a8.j(0,p,s.bk(p))}r=A.k(a7,a7)
for(q=a8.$ti,p=new A.z(a8,q.i("z<1,2>")).gp(0);p.k();){o=p.d
for(n=o.b,n=n.gp(n),m=o.a;n.k();)r.j(0,n.gm(),m)}p=A.k(a7,u.Y)
for(n=q.i("aK<1>"),m=new A.aK(a8,a8.r,a8.e,n),l=t.b,k=a6.e;m.k();){j=m.d
if(k.C(j)){i=k.h(0,j).b
i=new A.aj(i.c-i.a,i.d-i.b)}else{i=l.h(0,j)
i.toString}p.j(0,j,i)}s=s.b
m=A.u(s)
h=A.cE(new A.ar(new A.M(s,m.i("q(1)").a(new A.fE(r)),m.i("M<1>")),m.i("Q(1)").a(new A.fF(r)),m.i("ar<1,Q>")),B.q,new A.L(a8,q.i("L<1>")))
s=a9==null
r=a6.a
q=s?r.b:r.a
g=q.am(t.c7(h,p))
if(s)f=B.A
else{t=r.c
f=new A.b(t,t)}e=A.k(a7,u.H)
d=A.k(a7,u.z)
t=A.cg(g.d,a7)
a7=A.w(g.e,a7)
for(q=new A.aK(a8,a8.r,a8.e,n),p=g.a,n=g.b,m=n.a,j=n.b,i=f.a,c=f.b;q.k();){b=q.d
a=p.h(0,b)
a0=a.a-m+i
a=a.b-j+c
a1=k.h(0,b)
if(a1 instanceof A.bT){for(b=a1.a.gK(),b=b.gp(b),a2=a1.b,a3=a2.a,a2=a2.b;b.k();){a4=b.gm()
a5=a4.a
a4=a4.b
e.j(0,a5,new A.b(a0+a4.a-a3,a+a4.b-a2))}for(b=a1.c.gK(),b=b.gp(b),a3=a0-a3,a2=a-a2;b.k();){a=b.gm()
a0=a.a
a=a.b
d.j(0,a0,new A.m(a.a+a3,a.b+a2,a.c+a3,a.d+a2))}t.u(0,a1.d)
B.a.u(a7,a1.e)}else e.j(0,b,new A.b(a0,a))}if(!s){s=2*r.c
d.j(0,a9,new A.m(0,0,0+(n.c-m+s),0+(n.d-j+s)))}return A.aD(a7,t,d,e,l)},
$S:54}
A.fC.prototype={
$1(a){return this.a.h(0,A.v(a))==this.b},
$S:0}
A.fD.prototype={
$1(a){return u.R.a(a).c==this.a},
$S:11}
A.fE.prototype={
$1(a){var t,s,r
u.p.a(a)
t=this.a
s=a.b
if(t.C(s)){r=a.c
t=t.C(r)&&t.h(0,s)!=t.h(0,r)}else t=!1
return t},
$S:7}
A.fF.prototype={
$1(a){var t,s
u.p.a(a)
t=this.a
s=t.h(0,a.b)
s.toString
t=t.h(0,a.c)
t.toString
return new A.Q(a.a,s,t,null,null,null,B.i)},
$S:61}
A.fO.prototype={
cp(a,b,c,d,e,f){var t,s,r,q,p,o,n,m=this
for(t=d.length,s=m.f,r=m.e,q=0;q<d.length;d.length===t||(0,A.p)(d),++q){p=d[q]
o=p.a
n=p.b
if(!(o>=0&&o<s.length))return A.a(s,o)
J.bq(s[o],n)
if(!(n>=0&&n<r.length))return A.a(r,n)
J.bq(r[n],o)}m.r=m.bF(b,A.m6(m.b.length,u.S))
m.aJ()},
bF(a,b){var t,s,r,q,p,o,n,m
u.hb.a(b)
t=J.dT(a,u.L)
for(s=u.Z,r=0;r<a;++r)t[r]=A.e([],s)
for(s=J.C(b),q=this.b,p=q.length;s.k();){o=s.gm()
if(o>>>0!==o||o>=p)return A.a(q,o)
n=q[o]
if(!(n>=0&&n<t.length))return A.a(t,n)
B.a.n(t[n],o)}s=A.e([],u.r)
for(q=t.length,m=0;m<q;++m)s.push(new Int32Array(A.ds(t[m])))
return s},
aJ(){var t,s,r,q,p,o,n,m,l
for(t=this.r,s=t.length,r=this.w,q=r.$flags|0,p=0;p<s;++p){o=t[p]
for(n=o.length,m=0;m<n;++m){l=o[m]
q&2&&A.I(r)
if(!(l>=0&&l<r.length))return A.a(r,l)
r[l]=m}}},
aI(){var t,s,r,q=A.e([],u.r)
for(t=this.r,s=t.length,r=0;r<t.length;t.length===s||(0,A.p)(t),++r)q.push(new Int32Array(A.ds(t[r])))
return q},
dw(a,b){var t,s,r,q,p=this
p.x=p.aX()
if(b===0){p.b5(a)
return}t=p.aI()
p.bY(b)
p.b5(a)
if(p.x===0)return
s=p.aI()
r=p.x
q=p.y
p.y=!1
p.r=p.d3(t)
p.aJ()
p.x=p.aX()
p.bY(b)
p.b5(a)
if(p.x>=r){p.r=s
p.x=r
p.y=q
p.aJ()}},
d3(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
u.f0.a(a)
t=c.b.length
s=new Uint8Array(t)
r=u.Z
q=A.e([],r)
for(p=a.length,o=c.f,n=c.e,m=0;l=a.length,m<l;a.length===p||(0,A.p)(a),++m){k=a[m]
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
g=J.kd(n[f])
e=g.$ti
g=new A.J(g,g.gl(0),e.i("J<x.E>"))
e=e.i("x.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.n(h,d)}if(!(f<o.length))return A.a(o,f)
g=J.kd(o[f])
e=g.$ti
g=new A.J(g,g.gl(0),e.i("J<x.E>"))
e=e.i("x.E")
while(g.k()){d=g.d
if(d==null)d=e.a(d)
if(d>>>0!==d||d>=t)return A.a(s,d)
if(s[d]===0)B.a.n(h,d)}}}}return c.bF(l,q)},
bY(a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.aI(),d=f.x,c=f.b.length,b=new Float64Array(c),a=f.w,a0=a.$flags|0,a1=a.length,a2=f.f,a3=f.e,a4=0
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
b[m]=k/q}i=B.z.aA(o)
B.a.L(i,new A.fQ(f,b))
for(q=i.length,p=o.$flags|0,h=0;h<q;++h){j=i[h]
p&2&&A.I(o)
if(!(h<r))return A.a(o,h)
o[h]=j
a0&2&&A.I(a)
if(!(j>=0&&j<a1))return A.a(a,j)
a[j]=h}}g=f.aX()
if(g<d){e=f.aI()
d=g}++a4}f.r=e
f.x=d
f.aJ()},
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
j+=J.ad(t[h])}}return q},
b5(a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=a0.w,a2=a1.$flags|0,a3=a0.e,a4=a0.f,a5=a1.length,a6=a8,a7=0
for(;;){if(!(a7<4&&a6>0&&a0.x>0))break
for(t=a0.r,s=t.length,r=!1,q=0;q<t.length;t.length===s||(0,A.p)(t),++q){p=t[q]
for(o=p.length,n=p.$flags|0,m=0;l=m+1,l<o;m=l){if(!(m<o))return A.a(p,m)
k=p[m]
j=p[l]
if(!(k>=0&&k<a3.length))return A.a(a3,k)
i=J.ad(a3[k])
if(!(j>=0&&j<a3.length))return A.a(a3,j)
h=J.ad(a3[j])
if(!(k<a4.length))return A.a(a4,k)
g=J.ad(a4[k])
if(!(j<a4.length))return A.a(a4,j)
f=i*h+g*J.ad(a4[j])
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
d4(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
for(t=d.f,s=d.a,r=0,q=0;q<t.length;++q)for(p=J.C(t[q]),o=q<s;p.k();){n=p.gm()
r+=o&&n<s?2:1}for(t=r*a,p=d.c,o=p.length,m=null,l=1/0,k=0;k<4;++k){j=d.ct(B.al[k],24)
for(n=j.length,i=1/0,h=-1/0,q=0;q<s;++q){if(!(q<n))return A.a(j,q)
g=j[q]
if(!(q<o))return A.a(p,q)
f=p[q]/2
i=Math.min(i,g-f)
h=Math.max(h,g+f)}e=(d.aW(j)+t)*Math.max(1,h-i)
if(e<l*0.98){l=e
m=j}}return m==null?d.bN():m},
ct(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b={}
c.z=-1/0
c.Q=1/0
t=c.bN()
if(c.r.length<2)return t
b.a=new Float64Array(A.ds(t))
b.b=c.aW(t)
b.c=0
s=new A.fP(b,c,t)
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
c.Q=m/2*a}for(l=n-1;l>=0;--l)c.aw(l,t,!0,!1)
for(l=n+1;l<c.r.length;++l)c.aw(l,t,!1,!0)
s.$0()
d=0
for(;;){if(!(d<a0&&b.c<6))break
if((d&1)===0)for(l=c.r.length-1,r=d>=4;l>=0;--l)c.aw(l,t,!0,r)
else for(r=d>=4,l=0;l<c.r.length;++l)c.aw(l,t,r,!0)
s.$0();++d}B.h.aj(t,0,b.a)
c.as=!0
b.c=0
d=0
for(;;){if(!(d<a0&&b.c<6))break
for(r=(d&1)===0,l=0;q=c.r.length,l<q;++l)c.aw(r?l:q-1-l,t,!0,!0)
s.$0();++d}c.as=!1
return b.a},
bN(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b.length,c=new Float64Array(d)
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
aW(a){var t,s,r,q,p,o,n,m,l,k
for(t=this.f,s=a.length,r=this.a,q=0,p=0;p<t.length;++p)for(o=J.C(t[p]),n=p<r;o.k();){m=o.gm()
l=n&&m<r?2:1
if(!(p<s))return A.a(a,p)
k=a[p]
if(m>>>0!==m||m>=s)return A.a(a,m)
q+=l*Math.abs(k-a[m])}return q},
aw(b4,b5,b6,b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=b2.r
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
l=B.z.gA(t)
if(!(l>=0&&l<n))return A.a(b3,l)
a7=m+b3[l]/2
l=b2.Q
m=B.z.gv(t)
if(!(m>=0&&m<n))return A.a(b3,m)
m=b3[m]
b3=s-1
if(!(b3>=0))return A.a(o,b3)
a8=Math.max(a7,l-m/2-o[b3])
for(a9=0;a9<h;a9=b0){if(!(a9<s))return A.a(r,a9)
a3=B.f.b9(r[a9],a7,a8)
b0=a9+1
if(b0<h){if(!(b0<s))return A.a(p,b0)
b1=p[b0]}else b1=s
for(g=p[a9],b3=b5.$flags|0;g<b1;++g){if(!(g>=0&&g<s))return A.a(t,g)
n=t[g]
m=o[g]
b3&2&&A.I(b5)
if(!(n>=0&&n<k))return A.a(b5,n)
b5[n]=a3+m}}}}
A.fQ.prototype={
$2(a,b){var t,s,r,q
A.R(a)
A.R(b)
t=this.b
s=t.length
if(!(a>=0&&a<s))return A.a(t,a)
r=t[a]
if(!(b>=0&&b<s))return A.a(t,b)
q=B.f.M(r,t[b])
if(q!==0)t=q
else{t=this.a.w
s=t.length
if(!(a<s))return A.a(t,a)
r=t[a]
if(!(b<s))return A.a(t,b)
t=r-t[b]}return t},
$S:22}
A.fP.prototype={
$0(){var t=this.c,s=this.b.aW(t),r=this.a,q=r.b
if(s<q*0.9999-0.000001)r.c=0
else ++r.c
if(s<q){r.b=s
r.a=new Float64Array(A.ds(t))}},
$S:71}
A.bt.prototype={
au(){return"LayerRanking."+this.b}}
A.aJ.prototype={
cP(b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=u.N,a9=u.S,b0=A.h7(b2.bh(),a8,a9),b1=this.d
if(b1===B.I||b0.a===0)return b0
t=b2.a
s=A.e(t.slice(0),A.u(t))
B.a.L(s,new A.fS(b0))
r=A.k(a8,a9)
for(q=t.length,p=b2.e,o=b2.d,n=u.s,m=0;m<q;++m){l=t[m]
if(r.C(l))continue
k=A.aT([l],a8)
j=A.e([l],n)
i=b0.h(0,l)
i.toString
for(h=i,g=0;g<j.length;++g){f=j[g]
i=b0.h(0,f)
i.toString
h=Math.max(h,i)
i=o.h(0,f)
i.toString
i=A.w(J.bH(i,new A.fT(),a8),a8)
e=p.h(0,f)
e.toString
B.a.u(i,J.bH(e,new A.fU(),a8))
e=i.length
d=0
for(;d<i.length;i.length===e||(0,A.p)(i),++d){c=i[d]
if(k.n(0,c))B.a.n(j,c)}}for(i=k.$ti,e=new A.ak(k,k.r,i.i("ak<1>")),e.c=k.e,i=i.c;e.k();){b=e.d
r.j(0,b==null?i.a(b):b,h)}}a=A.k(a8,a9)
for(a8=A.u(s).i("S<1>"),t=new A.S(s,a8),t=new A.J(t,t.gl(0),a8.i("J<x.E>")),q=a8.i("x.E");t.k();){n=t.d
if(n==null)n=q.a(n)
i=p.h(0,n)
i.toString
if(J.c9(i)){i=r.h(0,n)
i.toString}else{i=p.h(0,n)
i.toString
i=J.bH(i,new A.fV(a),a9).R(0,B.D)}a.j(0,n,i)}if(b1===B.J)return a
a0=new A.fY(b2)
b1=a0.$1(a)
t=a0.$1(b0)
if(typeof b1!=="number")return b1.aD()
if(typeof t!=="number")return A.av(t)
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
a5=i.gt(q)?1:i.ac(q,new A.fW(a1),a9).R(0,B.X)
if(e.gt(n)){q=r.h(0,t)
q.toString
a6=q}else a6=e.ac(n,new A.fX(a1),a9).R(0,B.D)
a7=a4<0?a6:a5
q=a1.h(0,t)
q.toString
if(a4*(a7-q)<0){a1.j(0,t,a7)
a3=!0}}if(!a3)break}return a1},
cw(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="Fixed ranks conflict at ",a2=this.cP(a4),a3=this.e
if(a3.gt(a3))return a2
for(t=a3.gK(),t=t.gp(t);t.k();){s=t.gm()
r=s.a
if(!a2.C(r)||s.b<1)throw A.h(A.H("Invalid fixed rank for "+r,null))}q=a4.bh()
t=a4.a
p=A.e(t.slice(0),A.u(t))
B.a.L(p,new A.fR(q))
t=u.N
s=u.S
o=A.k(t,s)
for(r=p.length,n=a4.d,m=0;m<p.length;p.length===r||(0,A.p)(p),++m){l=p[m]
k=n.h(0,l)
k.toString
k=J.C(k)
j=1
while(k.k()){i=o.h(0,k.gm().b)
i.toString
j=Math.max(j,i+1)}h=a3.h(0,l)
k=h==null
if(!k&&h<j)throw A.h(A.H(a1+l,null))
o.j(0,l,k?j:h)}g=A.k(t,s)
for(r=A.u(p).i("S<1>"),k=new A.S(p,r),k=new A.J(k,k.gl(0),r.i("J<x.E>")),i=a4.e,r=r.i("x.E");k.k();){f=k.d
if(f==null)f=r.a(f)
e=a3.h(0,f)
d=i.h(0,f)
d.toString
d=J.C(d)
while(d.k()){c=g.h(0,d.gm().c)
if(c!=null){b=c-1
e=e==null?b:Math.min(e,b)}}if(e!=null){d=o.h(0,f)
d.toString
if(e<d)throw A.h(A.H(a1+f,null))
g.j(0,f,e)}}a=A.k(t,s)
for(t=p.length,m=0;m<p.length;p.length===t||(0,A.p)(p),++m){l=p[m]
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
ce(a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=u.N,a5=A.aA(a4),a6=u.s,a7=A.e([],a6)
for(t=a8.a,s=t.length,r=a8.e,q=u.aK,p=0;p<s;++p){o=t[p]
if(!a5.n(0,o))continue
n=A.e([new A.G(o,0)],q)
while(n.length!==0){m=B.a.gv(n)
l=m.a
k=m.b
j=r.h(0,l)
j.toString
i=J.Y(j)
if(k===i.gl(j)){B.a.n(a7,l)
if(0>=n.length)return A.a(n,-1)
n.pop()
continue}B.a.j(n,n.length-1,new A.G(l,k+1))
if(a5.n(0,i.h(j,k).c))B.a.n(n,new A.G(i.h(j,k).c,0))}}r=u.S
h=A.k(a4,r)
for(q=u.bJ,j=new A.S(a7,q),j=new A.J(j,j.gl(0),q.i("J<x.E>")),i=a8.d,q=q.i("x.E"),g=0;j.k();){f=j.d
if(f==null)f=q.a(f)
if(h.C(f))continue
n=A.e([f],a6)
h.j(0,f,g)
while(f=n.length,f!==0){if(0>=f)return A.a(n,-1)
f=i.h(0,n.pop())
f.toString
f=J.C(f)
while(f.k()){e=f.gm().b
if(!h.C(e)){h.j(0,e,g)
B.a.n(n,e)}}}++g}a6=A.k(a4,r)
for(d=0;d<s;++d)a6.j(0,t[d],d)
q=A.k(a4,r)
for(d=0;j=a7.length,d<j;++d){i=j-1-d
if(!(i>=0))return A.a(a7,i)
q.j(0,a7[i],d)}c=A.am(g,0,!1,r)
b=A.am(g,0,!1,r)
for(j=a8.b,i=j.length,p=0;p<i;++p){a=j[p]
f=a.b
e=h.h(0,f)
e.toString
a0=a.c
if(e!==h.h(0,a0))continue
a1=a6.h(0,f)
a1.toString
a2=a6.h(0,a0)
a2.toString
if(a1>=a2){if(!(e<g))return A.a(c,e)
B.a.j(c,e,c[e]+1)}f=q.h(0,f)
f.toString
a0=q.h(0,a0)
a0.toString
if(f>=a0){if(!(e<g))return A.a(b,e)
B.a.j(b,e,b[e]+1)}}a4=A.k(a4,r)
for(p=0;p<s;++p){l=t[p]
r=h.h(0,l)
r.toString
if(!(r<g))return A.a(b,r)
r=b[r]
i=h.h(0,l)
i.toString
if(!(i<g))return A.a(c,i)
if(r<c[i]){r=q.h(0,l)
r.toString}else{r=a6.h(0,l)
r.toString}a4.j(0,l,r)}a6=A.u(j)
s=a6.i("q(1)")
r=a6.i("M<1>")
q=a6.i("ar<1,d>")
a3=A.cE(new A.M(j,s.a(new A.h_(A.cg(new A.ar(new A.M(j,s.a(new A.h0(h,a4)),r),a6.i("d(1)").a(new A.h1()),q),q.i("i.E")))),r),B.q,t)
return new A.di(a3,this.cw(a3))},
W(c3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=this
for(t=c2.a,s=c2.b,r=c2.c,q=u.N,p=u.S,o=A.al(["crossingSweeps",t,"maxDummyNodes",s,"crossingRefinementBudget",r],q,p),o=new A.z(o,A.j(o).i("z<1,2>")).gp(0);o.k();){n=o.d
m=n.b
if(m<0)throw A.h(A.cu(m,n.a,"Must be nonnegative"))}l=c3.a
k=A.e([],u.s)
j=c2.ce(l)
i=j.b
h=j.a
p=A.k(q,p)
for(o=l.a,m=o.length,g=0;g<m;++g)p.j(0,o[g],g)
f=A.j(i).i("E<2>")
f=A.cg(new A.E(i,f),f.i("i.E"))
e=A.w(f,A.j(f).c)
B.a.a5(e)
d=e.length===0?0:B.a.gv(e)
f=A.e([],u.Z)
for(c=0;c<m;++c){b=i.h(0,o[c])
b.toString
f.push(b-1)}a=A.e([],u.ce)
for(b=h.b,a0=b.length,a1=0,c=0;c<a0;++c){a2=b[c]
a3=a2.b
a4=i.h(0,a3)
a4.toString
a5=a2.c
a6=i.h(0,a5)
a6.toString
a7=a6-a4
if(a7>1&&a1+a7-1>s){B.a.n(k,"Long-edge normalization budget reached: "+a2.a)
continue}a3=p.h(0,a3)
a3.toString
for(a8=a4+1,a9=a3;a8<a6;++a8,a9=b0){b0=f.length
B.a.n(f,a8-1);++a1
B.a.n(a,new A.G(a9,b0))}a3=p.h(0,a5)
a3.toString
B.a.n(a,new A.G(a9,a3))}s=f.length
b1=new Float64Array(s)
for(p=c3.b,b=c3.c,a0=b===B.e,g=0;g<m;++g){a3=o[g]
a3=b===B.d||a0?p.h(0,a3).a:p.h(0,a3).b
if(!(g<s))return A.a(b1,g)
b1[g]=a3}a3=c3.e
b2=A.mc(b1,d,new Int32Array(A.ds(f)),a,m,a3)
b2.dw(r,t)
if(b2.y)B.a.n(k,"Crossing refinement budget reached")
b3=new Float64Array(d)
b4=new Float64Array(d)
for(g=0;g<m;++g){if(!(g<f.length))return A.a(f,g)
b5=f[g]
if(!(b5>=0&&b5<d))return A.a(b3,b5)
t=b3[b5]
r=o[g]
r=b===B.d||a0?p.h(0,r).b:p.h(0,r).a
r=Math.max(t,r)
if(!(b5<d))return A.a(b3,b5)
b3[b5]=r}for(t=c3.f,b6=0,b5=0;b5<d;++b5){if(!(b5<d))return A.a(b4,b5)
b4[b5]=b6
if(!(b5<d))return A.a(b3,b5)
b6+=b3[b5]+t}b7=b2.d4(a3+t)
for(t=b7.length,b8=1/0,g=0;g<m;++g){if(!(g<t))return A.a(b7,g)
r=b7[g]
if(!(g<s))return A.a(b1,g)
b8=Math.min(b8,r-b1[g]/2)}r=A.k(q,u.H)
for(o=A.fG(o,0,q),m=J.C(o.a),a3=o.b,o=new A.ay(m,a3,A.j(o).i("ay<1>")),a4=c3.d;o.k();){a5=o.c
a5=a5>=0?new A.G(a3+a5,m.gm()):A.aw(A.V())
g=a5.a
b9=a5.b
if(!(g>=0&&g<t))return A.a(b7,g)
a5=b7[g]
if(!(g<s))return A.a(b1,g)
a5=a5-b1[g]/2-b8
if(!(g<f.length))return A.a(f,g)
a6=f[g]
if(!(a6>=0&&a6<d))return A.a(b4,a6)
c0=b4[a6]
if(!(a6<d))return A.a(b3,a6)
a6=b3[a6]
c1=b!==B.d
a6=c0+(a6-(!c1||a0?p.h(0,b9).b:p.h(0,b9).a))*a4.c
r.j(0,b9,!c1||a0?new A.b(a5,a6):new A.b(a6,a5))}t=A.aA(q)
for(s=l.b,o=s.length,c=0;c<o;++c){m=s[c].a
if(h.gcB().h(0,m)==null)t.n(0,m)}s=A.w(k,q)
s.push("Layer crossings: "+b2.x)
return A.aD(s,t,B.j,r,p)}}
A.fS.prototype={
$2(a,b){var t,s
A.v(a)
A.v(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.c.M(s,t)},
$S:6}
A.fT.prototype={
$1(a){return u.p.a(a).b},
$S:9}
A.fU.prototype={
$1(a){return u.p.a(a).c},
$S:9}
A.fV.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:16}
A.fY.prototype={
$1(a){return B.a.a4(this.a.b,0,new A.fZ(u.g6.a(a)),u.S)},
$S:41}
A.fZ.prototype={
$2(a,b){var t,s
A.R(a)
u.p.a(b)
t=this.a
s=t.h(0,b.c)
s.toString
t=t.h(0,b.b)
t.toString
return a+s-t},
$S:27}
A.fW.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).b)
t.toString
return t+1},
$S:16}
A.fX.prototype={
$1(a){var t=this.a.h(0,u.p.a(a).c)
t.toString
return t-1},
$S:16}
A.fR.prototype={
$2(a,b){var t,s
A.v(a)
A.v(b)
t=this.a
s=t.h(0,a)
s.toString
t=t.h(0,b)
t.toString
return B.c.M(s,t)},
$S:6}
A.h0.prototype={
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
$S:7}
A.h1.prototype={
$1(a){return u.p.a(a).a},
$S:9}
A.h_.prototype={
$1(a){return!this.a.B(0,u.p.a(a).a)},
$S:7}
A.be.prototype={
W(b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this.a
if(!isFinite(b4))throw A.h(A.cu(b4,"startAngle",null))
t=b5.a.gca()
s=t.bj()
if(s.length===0)return A.aD(B.m,B.n,B.j,B.an,b5.b)
r=u.N
q=u.S
p=A.k(r,q)
for(o=A.u(s),n=o.i("S<1>"),m=new A.S(s,n),m=new A.J(m,m.gl(0),n.i("J<x.E>")),l=t.e,n=n.i("x.E");m.k();){k=m.d
if(k==null)k=n.a(k)
j=l.h(0,k)
j.toString
p.j(0,k,Math.max(1,A.cr(J.lM(j,0,new A.ho(p),q))))}n=o.i("M<1>")
i=A.w(new A.M(s,o.i("q(1)").a(new A.hp(t)),n),n.i("i.E"))
h=B.a.a4(i,0,new A.hq(p),q)
g=A.k(r,u.a6)
for(o=i.length,f=0;f<i.length;i.length===o||(0,A.p)(i),++f){e=i[f]
n=p.h(0,e)
n.toString
d=6.283185307179586*n/h
g.j(0,e,new A.G(b4,d))
b4+=d}c=t.bh()
b=A.k(q,u.a)
for(q=s.length,f=0;f<s.length;s.length===q||(0,A.p)(s),++f){e=s[f]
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
J.bq(b.ad(o,new A.hr()),e)}a0=new A.hn(g)
q=b5.b
o=u.V
a1=q.gS().a4(0,0,new A.hs(),o)
n=u.H
a2=A.k(r,n)
m=b.$ti.i("L<1>")
l=A.w(new A.L(b,m),m.i("i.E"))
B.a.a5(l)
k=l.length
j=a1+b5.f
a3=a1+b5.e
a4=0
f=0
for(;f<l.length;l.length===k||(0,A.p)(l),++f){a5=l[f]
a6=b.h(0,a5)
a6.toString
a7=J.N(a6)
a7.L(a6,new A.ht(a0))
a8=new A.L(b,m).gp(0)
if(!a8.k())A.aw(A.V())
if(a5!==a8.gm())a4+=j
if(a7.gl(a6)>1){for(a9=6.283185307179586,b0=0;b0<a7.gl(a6);b0=b1){b1=b0+1
if(b1<a7.gl(a6))b2=a0.$1(a7.h(a6,b1))
else{b3=a0.$1(a7.gA(a6))
if(typeof b3!=="number")return b3.Z()
b2=b3+6.283185307179586}b3=a0.$1(a7.h(a6,b0))
if(typeof b3!=="number")return A.av(b3)
a9=Math.min(a9,b2-b3)}a4=Math.max(a4,a3/(2*Math.sin(a9/2)))}for(a6=a7.gp(a6);a6.k();){a7=a6.gm()
b3=q.h(0,a7)
b3.toString
a2.j(0,a7,new A.b(a4*Math.cos(a0.$1(a7))-b3.a/2,a4*Math.sin(a0.$1(a7))-b3.b/2))}}m=a2.$ti.i("E<2>")
l=m.i("f(i.E)")
k=m.i("i.E")
return A.aD(B.m,B.n,B.j,a2.an(0,new A.hu(A.aU(new A.E(a2,m),l.a(new A.hv()),k,o).R(0,B.o),A.aU(new A.E(a2,m),l.a(new A.hw()),k,o).R(0,B.o)),r,n),q)}}
A.ho.prototype={
$2(a,b){var t
A.R(a)
t=this.a.h(0,u.p.a(b).c)
t.toString
return a+t},
$S:27}
A.hp.prototype={
$1(a){var t=this.a.d.h(0,A.v(a))
t.toString
return J.c9(t)},
$S:0}
A.hq.prototype={
$2(a,b){var t
A.R(a)
t=this.a.h(0,A.v(b))
t.toString
return a+t},
$S:44}
A.hr.prototype={
$0(){return A.e([],u.s)},
$S:18}
A.hn.prototype={
$1(a){var t=this.a
return t.h(0,a).a+t.h(0,a).b/2},
$S:12}
A.hs.prototype={
$2(a,b){var t,s
A.a6(a)
u.Y.a(b)
t=b.a
s=b.b
return Math.max(a,Math.sqrt(t*t+s*s))},
$S:28}
A.ht.prototype={
$2(a,b){var t
A.v(a)
A.v(b)
t=this.a
return J.c8(t.$1(a),t.$1(b))},
$S:6}
A.hv.prototype={
$1(a){return u.H.a(a).a},
$S:1}
A.hw.prototype={
$1(a){return u.H.a(a).b},
$S:1}
A.hu.prototype={
$2(a,b){return new A.A(A.v(a),u.H.a(b).G(0,new A.b(this.a,this.b)),u.d)},
$S:21}
A.bf.prototype={
gaM(){return!0},
W(a){var t,s,r,q,p,o,n,m=this.a.am(a),l=a.c,k=new A.hy(this,l===B.d||l===B.e,m)
l=u.N
t=A.k(l,u.H)
for(s=m.a.gK(),s=s.gp(s),r=a.b;s.k();){q=s.gm()
p=q.a
q=q.b
o=r.h(0,p)
n=q.a
q=q.b
o=k.$1(new A.m(n,q,n+o.a,q+o.b))
t.j(0,p,new A.b(o.a,o.b))}l=A.k(l,u.z)
for(s=m.c.gK(),s=s.gp(s);s.k();){q=s.gm()
l.j(0,q.a,k.$1(q.b))}return A.aD(m.e,m.d,l,t,r)}}
A.hy.prototype={
$1(a){var t=this,s=t.b,r=t.a,q=s?r.c:r.b,p=s?r.b:r.c
if(q){s=t.c.b
s=s.a+s.c-a.c}else s=a.a
if(p){r=t.c.b
r=r.b+r.d-a.d}else r=a.b
return new A.m(s,r,s+(a.c-a.a),r+(a.d-a.b))},
$S:4}
A.bg.prototype={
gaM(){return!0},
W(a){var t,s,r,q,p,o,n,m,l,k=a.a,j=u.N,i=u.H,h=A.k(j,i)
for(t=k.a,s=t.length,r=0;r<s;++r){q=t[r]
h.j(0,q,new A.i4(this,k,q,a).$0())}t=A.k(j,u.Y)
for(s=new A.z(h,h.$ti.i("z<1,2>")).gp(0),p=a.b;s.k();){o=s.d
q=o.a
n=o.b
t.j(0,q,new A.aj(p.h(0,q).a+2*n.a,p.h(0,q).b+2*n.b))}m=this.a.am(a.dd(t))
j=A.k(j,i)
for(i=m.a.gK(),i=i.gp(i);i.k();){t=i.gm()
q=t.a
l=t.b
t=h.h(0,q)
j.j(0,q,new A.b(l.a+t.a,l.b+t.b))}return A.aD(m.e,m.d,m.c,j,p)}}
A.i4.prototype={
$0(){var t,s,r,q=this,p=q.b,o=q.c,n=p.d.h(0,o)
n.toString
n=J.ad(n)
p=p.e.h(0,o)
p.toString
t=q.a
s=q.d
r=t.d
o=r+Math.max(0,(Math.max(n,J.ad(p))-1)*t.c-s.c9(o))/2
t=r+t.b
p=s.c
return p===B.d||p===B.e?new A.b(o,t):new A.b(t,o)},
$S:14}
A.bl.prototype={
W(a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4={}
a4.a=a4.b=null
t=this.a
s=a5.a
r=t.ce(s)
a4.b=r.b
a4.a=r.a
q=t.W(a5)
p=new A.ia(a5)
t=s.a
o=A.u(t)
n=A.e(t.slice(0),o)
B.a.L(n,new A.ic(p,q))
m=u.N
l=A.k(m,u.H)
k=u.z
j=A.k(m,k)
a4.c=0
i=new A.id(a4,this,a5,n,p,l,new A.ib(a5),q)
for(s=s.c,h=s.length,g=a5.c,f=g===B.e,e=0;e<h;++e){d=s[e]
c=i.$1(d.f)
b=a4.c
a=g!==B.d
b=!a||f?new A.b(b,0):new A.b(0,b)
a=!a||f?new A.aj(c,1):new A.aj(1,c)
a0=b.a
b=b.b
j.j(0,d.a,new A.m(a0,b,a0+a.a,b+a.b))
a4.c+=c}h=l.$ti
f=h.i("L<1>")
a1=A.kx(t,o.c).dg(A.cg(new A.L(l,f),f.i("i.E")))
if(a1.a!==0)i.$1(a1)
t=a5.b
k=A.k(m,k)
for(o=new A.z(l,h.i("z<1,2>")).gp(0);o.k();){m=o.d
a2=m.a
a3=m.b
m=t.h(0,a2)
h=a3.a
f=a3.b
k.j(0,a2,new A.m(h,f,h+m.a,f+m.b))}return A.aD(q.e,q.d,A.nq(s,k,g,j),l,t)}}
A.ia.prototype={
$1(a){var t=this.a.c
return t===B.d||t===B.e?a.a:a.b},
$S:1}
A.ib.prototype={
$1(a){var t=this.a.c
return t===B.d||t===B.e?a.b:a.a},
$S:1}
A.ic.prototype={
$2(a,b){var t,s,r
A.v(a)
A.v(b)
t=this.a
s=this.b.a
r=s.h(0,a)
r.toString
r=t.$1(r)
s=s.h(0,b)
s.toString
return J.c8(r,t.$1(s))},
$S:6}
A.id.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
u.C.a(a)
t=b.b.a
s=A.k(u.N,u.S)
for(r=a.gp(a),q=b.a,p=r.$ti.c;r.k();){o=r.d
if(o==null)o=p.a(o)
n=q.b.h(0,o)
n.toString
s.j(0,o,n)}u.g6.a(s)
r=b.c
p=b.d
o=A.u(p)
n=o.i("q(1)").a(a.gbb(a))
m=q.a.b
l=A.u(m)
k=new A.aJ(t.a,t.b,t.c,t.d,s).W(r.da(A.cE(new A.M(m,l.i("q(1)").a(new A.ie(a)),l.i("M<1>")),B.q,new A.M(p,n,o.i("M<1>")))))
j=a.gt(a)?64:0
for(t=a.gp(a),s=b.f,p=b.r,o=b.w.a,n=b.e,m=k.a,l=t.$ti.c,i=r.b;t.k();){h=t.d
if(h==null)h=l.a(h)
g=m.h(0,h)
g.toString
f=n.$1(g)
g=r.c
e=g!==B.d
j=Math.max(j,f+(!e||g===B.e?i.h(0,h).a:i.h(0,h).b))
d=q.c+32+f
c=o.h(0,h)
c.toString
c=p.$1(c)
if(typeof c!=="number")return A.av(c)
c=64+c
s.j(0,h,!e||g===B.e?new A.b(d,c):new A.b(c,d))}return j+64},
$S:46}
A.ie.prototype={
$1(a){var t
u.p.a(a)
t=this.a
return t.B(0,a.b)&&t.B(0,a.c)},
$S:7}
A.bm.prototype={
W(b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=this.a
if(b6<1)throw A.h(A.cu(b6,"leafColumns","Must be positive"))
t=b7.a.gca()
s=t.bj()
b6=u.N
r=u.V
q=A.k(b6,r)
p=A.k(b6,r)
o=A.k(b6,u.a0)
for(n=A.u(s),m=n.i("S<1>"),l=new A.S(s,m),l=new A.J(l,l.gl(0),m.i("J<x.E>")),k=b7.b,j=b7.c,i=b7.e,h=t.e,m=m.i("x.E"),g=j===B.e;l.k();){f=l.d
if(f==null)f=m.a(f)
e=h.h(0,f)
e.toString
e=J.bH(e,new A.ih(),b6)
d=A.w(e,e.$ti.i("x.E"))
c=A.k(b6,r)
if(d.length!==0&&B.a.X(d,new A.ii(t)))b=this.cM(b7,d,c,q)
else{for(e=d.length,b=0,a=0;a0=d.length,a<a0;d.length===e||(0,A.p)(d),++a){a1=d[a]
c.j(0,a1,b)
a0=p.h(0,a1)
a0.toString
b+=a0+i}if(a0!==0)b-=i}e=j===B.d||g?k.h(0,f).a:k.h(0,f).b
a2=Math.max(e,b)
o.j(0,f,c.an(0,new A.ij((a2-b)/2),b6,r))
p.j(0,f,a2)}a3=A.k(b6,r)
for(m=n.i("q(1)").a(new A.ik(t)),l=B.a.gp(s),n=new A.aa(l,m,n.i("aa<1>")),a4=0;n.k();){m=l.gm()
a3.j(0,m,a4)
m=p.h(0,m)
m.toString
a4+=m+i}n=u.S
a5=A.k(b6,n)
a6=A.k(n,r)
a7=A.k(b6,r)
for(m=s.length,l=t.d,i=u.p,a=0;a<s.length;s.length===m||(0,A.p)(s),++a){a8=s[a]
h=l.h(0,a8)
h.toString
h=A.jG(h,i)
a9=h==null?null:h.b
if(a9==null)b0=0
else{h=a5.h(0,a9)
h.toString
b0=h+1}a5.j(0,a8,b0)
if(!q.C(a8)){h=a6.h(0,b0)
if(h==null)h=0
f=j===B.d||g?k.h(0,a8).b:k.h(0,a8).a
a6.j(0,b0,Math.max(h,f))}}b1=A.k(n,r)
r=a6.$ti.i("L<1>")
r=A.w(new A.L(a6,r),r.i("i.E"))
B.a.a5(r)
n=r.length
m=b7.f
b2=0
a=0
for(;a<r.length;r.length===n||(0,A.p)(r),++a){b0=r[a]
b1.j(0,b0,b2)
h=a6.h(0,b0)
h.toString
b2+=h+m}b3=A.k(b6,u.H)
for(b6=s.length,r=b7.d,a=0;a<s.length;s.length===b6||(0,A.p)(s),++a){a8=s[a]
n=a3.h(0,a8)
n.toString
m=a5.h(0,a8)
m.toString
b4=q.h(0,a8)
h=l.h(0,a8)
h.toString
h=A.jG(h,i)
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
for(m=o.h(0,a8),m=new A.aq(m,m.r,m.e,A.j(m).i("aq<1,2>"));m.k();){b5=m.d
a3.j(0,b5.a,n+b5.b)}}return A.aD(B.m,B.n,B.j,b3,k)},
cM(a9,b0,b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8
u.a.a(b0)
t=u.a0
t.a(b1)
t.a(b2)
t=b0.length
s=Math.min(this.a,t)
r=t>s
q=A.am(s,0,!1,u.V)
for(t=u.N,p=A.fG(b0,0,t),o=J.C(p.a),n=p.b,p=new A.ay(o,n,A.j(p).i("ay<1>")),m=a9.b,l=a9.c,k=l===B.e,l=l!==B.d;p.k();){j=p.c
j=j>=0?new A.G(n+j,o.gm()):A.aw(A.V())
i=j.b
h=B.c.U(j.a,s)
if(!(h>=0&&h<s))return A.a(q,h)
j=q[h]
g=!l||k?m.h(0,i).a:m.h(0,i).b
B.a.j(q,h,Math.max(j,g))}f=r&&s===2
if(f)B.a.aO(q,0,2,B.a.R(q,B.p))
e=a9.e
d=f?e*2:e
c=s>2?a9.f:e
b=r&&s===1?e:0
for(p=A.u(b0),o=p.c,p=p.i("a5<1>"),n=a9.gdu(),j=a9.d.c,a=c,a0=0;g=a0*s,g<b0.length;++a0){a1=new A.a5(b0,g,null,p)
a1.ab(b0,g,null,o)
a2=a1.dD(0,s).aA(0)
a1=A.u(a2)
a3=new A.a0(a2,a1.i("f(1)").a(n),a1.i("a0<1,f>")).R(0,B.p)
for(g=A.fG(a2,0,t),a1=J.C(g.a),a4=g.b,g=new A.ay(a1,a4,A.j(g).i("ay<1>")),a5=a0>0,a6=b;g.k();){a7=g.c
a7=a7>=0?new A.G(a4+a7,a1.gm()):A.aw(A.V())
h=a7.a
i=a7.b
if(!(h>=0&&h<s))return A.a(q,h)
a7=q[h]
a8=!l||k?m.h(0,i).a:m.h(0,i).b
b1.j(0,i,f&&h===0?a6+(a7-a8):a6)
if(a5)b2.j(0,i,a+(a3-(!l||k?m.h(0,i).b:m.h(0,i).a))*j)
a6+=q[h]+d}if(a5)a+=a3+c}return b+B.a.a4(q,0,new A.ig(),u.o)+d*(s-1)}}
A.ih.prototype={
$1(a){return u.p.a(a).c},
$S:9}
A.ii.prototype={
$1(a){var t=this.a.e.h(0,A.v(a))
t.toString
return J.c9(t)},
$S:0}
A.ij.prototype={
$2(a,b){return new A.A(A.v(a),A.a6(b)+this.a,u.fm)},
$S:47}
A.ik.prototype={
$1(a){var t=this.a.d.h(0,A.v(a))
t.toString
return J.c9(t)},
$S:0}
A.ig.prototype={
$2(a,b){return A.a7(a)+A.a6(b)},
$S:48}
A.Q.prototype={}
A.a3.prototype={}
A.f6.prototype={
gcB(){var t,s,r,q,p,o=this,n=o.f
if(n===$){t=A.k(u.N,u.p)
for(s=o.b,r=s.length,q=0;q<r;++q){p=s[q]
t.j(0,p.a,p)}o.f!==$&&A.lt()
o.f=t
n=t}return n},
bj(){var t,s,r,q,p,o,n,m,l,k,j=null,i=A.k(u.N,u.S)
for(t=this.a,s=t.length,r=this.d,q=0;q<s;++q){p=t[q]
o=r.h(0,p)
o.toString
i.j(0,p,J.ad(o))}r=A.u(t)
o=r.i("q(1)").a(new A.fg(i))
n=new A.cM(A.am(A.mh(j),j,!1,u.I),u.ha)
n.u(0,new A.M(t,o,r.i("M<1>")))
m=A.e([],u.s)
for(t=this.e;!n.gt(0);){r=n.b
if(r===n.c)A.aw(A.V());++n.d
o=n.a
if(!(r<o.length))return A.a(o,r)
l=o[r]
if(l==null)l=A.v(l)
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
if(i.h(0,o)===0)n.aG(o)}}if(m.length!==s)throw A.h(A.H("Ancestry contains a cycle involving "+i.gH().dF(0,new A.fh(i)).bg(0,", ")+".",j))
return m},
bh(){var t,s,r,q,p,o,n,m,l,k=u.N,j=u.S,i=A.k(k,j)
for(t=this.bj(),s=t.length,r=this.d,q=0;q<t.length;t.length===s||(0,A.p)(t),++q){p=t[q]
o=r.h(0,p)
o.toString
o=J.C(o)
n=1
while(o.k()){m=i.h(0,o.gm().b)
m.toString
l=m+1
if(l>n)n=l}i.j(0,p,n)}return A.br(i,k,j)},
gca(){var t,s=this,r=s.r
if(r===$){t=s.cF()
s.r!==$&&A.lt()
s.r=t
r=t}return r},
cF(){var t,s,r,q,p,o,n=this,m=u.N,l=A.k(m,u.p),k=A.k(m,m),j=new A.fd(k)
for(t=n.b,s=t.length,r=0;r<s;++r){q=t[r]
p=q.c
if(l.C(p))continue
o=j.$1(q.b)
if(o===p)continue
l.j(0,p,q)
k.j(0,p,o)}if(l.a===s)return n
m=A.aA(m)
for(s=new A.af(l,l.r,l.e,l.$ti.i("af<2>"));s.k();)m.n(0,s.d.a)
s=A.u(t)
return A.cE(new A.M(t,s.i("q(1)").a(new A.fc(m)),s.i("M<1>")),n.c,n.a)},
bk(a){var t,s,r,q,p,o,n,m,l,k,j=u.N,i=A.k(j,u.R)
for(t=this.c,s=t.length,r=0;r<s;++r){q=t[r]
i.j(0,q.a,q)}if(!i.C(a))throw A.h(A.H("Unknown group "+a,null))
p=A.aA(j)
o=A.e([a],u.s)
for(s=A.u(t),n=s.i("q(1)"),m=s.i("M<1>"),l=s.i("d(1)"),s=s.i("ar<1,d>"),k=0;k<o.length;++k){p.u(0,i.h(0,o[k]).f)
B.a.u(o,new A.ar(new A.M(t,n.a(new A.fe(o,k)),m),l.a(new A.ff()),s))}return A.kG(p,j)}}
A.f7.prototype={
$1(a){return A.v(a).length===0},
$S:0}
A.f8.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:2}
A.f9.prototype={
$1(a){return u.R.a(a).c===this.a.a},
$S:11}
A.fa.prototype={
$2(a,b){return new A.A(A.v(a),A.ag(u.c.a(b),u.p),u.bz)},
$S:29}
A.fb.prototype={
$2(a,b){return new A.A(A.v(a),A.ag(u.c.a(b),u.p),u.bz)},
$S:29}
A.fg.prototype={
$1(a){return this.a.h(0,A.v(a))===0},
$S:0}
A.fh.prototype={
$1(a){var t=this.a.h(0,A.v(a))
t.toString
return t>0},
$S:0}
A.fd.prototype={
$1(a){var t,s,r
for(t=this.a,s=a;t.C(s);s=r){r=t.h(0,s)
r.toString}for(;a!==s;a=r){r=t.h(0,a)
r.toString
t.j(0,a,s)}return s},
$S:15}
A.fc.prototype={
$1(a){return this.a.B(0,u.p.a(a).a)},
$S:7}
A.fe.prototype={
$1(a){var t,s
u.R.a(a)
t=this.a
s=this.b
if(!(s<t.length))return A.a(t,s)
return a.c===t[s]},
$S:11}
A.ff.prototype={
$1(a){return u.R.a(a).a},
$S:50}
A.jy.prototype={
$1(a){var t,s
A.v(a)
t=this.a
s=this.b
if(t.h(0,a).length>s){t=t.h(0,a)
if(!(s<t.length))return A.a(t,s)
s=t[s].E(0,this.c)
t=s}else t=!1
return t},
$S:0}
A.jz.prototype={
$1(a){var t
u.z.a(a)
t=this.a.b
return this.b?a.ga3().b<t.b:a.ga3().a<t.a},
$S:10}
A.jA.prototype={
$1(a){var t,s
A.v(a)
t=this.a
s=A.e([t.b,this.b],u.g)
t=A.w(t.a,u.z)
B.a.u(t,this.c.h(0,a).c)
return A.a2(s,t)},
$S:0}
A.jB.prototype={
$1(a){var t,s,r=this
A.v(a)
if(r.b.h(0,a).b){t=r.c.h(0,a)
t.toString
s=A.w(r.a.a,u.z)
B.a.u(s,r.d.h(0,a).c)
t=A.a2(t,s)}else t=!1
return t},
$S:0}
A.ep.prototype={}
A.cw.prototype={}
A.dD.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.dD&&A.at(b)===A.at(this)&&b.a===this.a&&b.b==this.b},
gD(a){return A.aE(A.at(this),this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
ci(d6,d7,d8,d9,e0,e1,e2,e3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=null
u.E.a(e3)
u.W.a(e2)
u.q.a(d6)
u.u.a(d7)
t=d4.a
s=!0
if(isFinite(t))if(!(t<0)){s=d4.b
if(s!=null)s=!isFinite(s)||s<0||s>1
else s=!1
s=s||e3.a===0}if(s)throw A.h(A.H("Invalid branch routing request",d5))
r=d8===B.d||d8===B.e
s=A.j(e3)
if(new A.E(e3,s.i("E<2>")).X(0,new A.eH(r,e0))){q=new A.eM(r)
p=new A.eR(q)
t=q.$1(d9)
o=p.$1(e0)
n=u.N
m=A.k(n,u.z)
for(s=new A.z(e3,s.i("z<1,2>")).gp(0);s.k();){l=s.d
m.j(0,l.a,p.$1(l.b))}s=u.H
k=A.k(n,s)
for(j=new A.z(e2,A.j(e2).i("z<1,2>")).gp(0);j.k();){l=j.d
k.j(0,l.a,q.$1(l.b))}j=A.u(d6)
i=j.i("a0<1,m>")
j=A.w(new A.a0(d6,j.i("m(1)").a(p),i),i.i("x.E"))
i=A.u(d7)
h=i.i("a0<1,l<b>>")
i=A.w(new A.a0(d7,i.i("l<b>(1)").a(new A.eI(q)),h),h.i("x.E"))
g=d4.ci(j,i,d8,t,o,e1,k,m)
t=g.a
o=A.u(t)
m=o.i("a0<1,b>")
t=A.w(new A.a0(t,o.i("b(1)").a(q),m),m.i("x.E"))
o=g.b
m=A.u(o)
k=m.i("a0<1,b>")
o=A.w(new A.a0(o,m.i("b(1)").a(q),k),k.i("x.E"))
m=u.i
k=A.k(n,m)
for(j=g.c.gK(),j=j.gp(j);j.k();){i=j.gm()
h=i.a
i=J.bH(i.b,q,s)
i=A.w(i,i.$ti.i("x.E"))
k.j(0,h,i)}n=A.k(n,m)
for(m=g.d.gK(),m=m.gp(m);m.k();){j=m.gm()
i=j.a
j=J.bH(j.b,q,s)
j=A.w(j,j.$ti.i("x.E"))
n.j(0,i,j)}return A.eq(g.e,k,o,n,t)}f=new A.eK(r)
e=new A.eN(r)
d=new A.eQ(r)
c=new A.eO(r)
b=new A.eL(r)
o=u.N
n=u.H
m=A.k(o,n)
for(s=s.i("z<1,2>"),k=new A.z(e3,s).gp(0);k.k();){l=k.d
j=l.a
i=e2.h(0,j)
if(i==null){i=l.b
h=i.a
a=i.b
i=r?new A.b((h+i.c)/2,a):new A.b(h,(a+i.d)/2)}m.j(0,j,i)}k=e.$1(d9)
j=b.$1(e0)
a0=Math.max(A.cr(k),A.cr(j))
j=m.$ti.i("E<2>")
k=u.V
i=j.i("f(i.E)")
h=j.i("i.E")
a1=A.aU(new A.E(m,j),i.a(e),h,k).R(0,B.o)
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
B.a.u(a7,A.aU(new A.E(m,j),f,h,k))
a8=B.a.R(a7,B.o)
a7=A.e([f.$1(d9)],a5)
B.a.u(a7,A.aU(new A.E(m,j),f,h,k))
a9=B.a.R(a7,B.p)
b0=new A.eG(d6)
b1=new A.eP(b0,d9,d,f,a8,a9)
b2=A.aT([a6],k)
if(a&&!b1.$1(a6)){b2.u(0,A.e([a3,a4],a5))
for(k=d6.length,b3=0;b3<d6.length;d6.length===k||(0,A.p)(d6),++b3){p=d6[b3]
j=c.$1(p)
if(typeof j!=="number")return j.G()
i=b.$1(p)
if(typeof i!=="number")return i.Z()
i=[j-t,i+t]
b4=0
for(;b4<2;++b4){b5=i[b4]
if(b5>=a3&&b5<=a4)b2.n(0,b5)}}}b6=A.w(b2,b2.$ti.c)
B.a.L(b6,new A.eJ(a6))
t=b6.length
b3=0
for(;;){if(!(b3<b6.length)){b7=a6
b8=!1
break}b9=b6[b3]
if(b1.$1(b9)){b7=b9
b8=!0
break}b6.length===t||(0,A.p)(b6);++b3}c0=d5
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
c2=e1.a7(new A.a9(new A.m(k,j,i,h),new A.m(a5,a7,a5+0,a7+0),d8,!1,!1,0,0,1,0,1,d9,c1,d6,d7,B.i)).a
if(b0.$1(c2)){c0=c2
b7=b9
b8=!0
break}}b6.length===t||(0,A.p)(b6);++b3}}t=c0==null
if(t){c3=d4.d1(b0,m,b7,d9,e3,r)
if(c3!=null)return c3}c4=d.$2(f.$1(d9),b7)
c5=t?A.e([d9,c4],u.g):c0
c6=A.e([d.$2(a8,b7),d.$2(a9,b7)],u.g)
t=u.i
c7=A.k(o,t)
c8=A.k(o,t)
c9=A.k(o,u.k)
for(t=new A.z(e3,s).gp(0);t.k();){d0=t.d
o=d0.a
k=m.h(0,o)
k.toString
d1=d.$2(f.$1(k),b7)
k=d1.a
j=d1.b
c9.j(0,o,new A.a9(new A.m(k,j,k+0,j+0),d0.b,d8,!1,!1,0,0,1,0,1,d1,m.h(0,o),d6,d7,B.i))}d2=e1.ah(c9)
for(t=new A.z(e3,s).gp(0),s=c4.a,o=c4.b,d3=b8;t.k();){k=t.d.a
j=m.h(0,k)
j.toString
d1=d.$2(f.$1(j),b7)
j=d2.h(0,k).a
c7.j(0,k,j)
i=A.w(c5,n)
if(!(s===d1.a&&o===d1.b))i.push(d1)
h=A.u(j)
a=new A.a5(j,1,d5,h.i("a5<1>"))
a.ab(j,1,d5,h.c)
B.a.u(i,a)
c8.j(0,k,i)
d3=d3&&b0.$1(j)}return A.eq(d3,c7,c6,c8,c5)},
d1(b5,b6,b7,b8,b9,c0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
u.E.a(b9)
u.W.a(b6)
u.ai.a(b5)
t=new A.ez(c0)
s=new A.eD(c0)
r=new A.eF(c0)
q=new A.eE(s)
p=new A.eA(s)
o=new A.eC(t)
n=new A.eB(t)
m=A.j(b6)
if(!new A.z(b6,m.i("z<1,2>")).P(0,new A.eu(this,t,s,b9,o,n,q,b7,p))||new A.z(b9,A.j(b9).i("z<1,2>")).P(0,new A.ev(b6,c0)))return null
l=A.j(b9)
k=l.i("E<2>")
j=A.w(new A.E(b9,k),k.i("i.E"))
B.a.L(j,new A.ew(o))
k=o.$1(B.a.gA(j))
i=this.a
if(typeof k!=="number")return k.G()
h=A.e([k-i],u.n)
g=n.$1(B.a.gA(j))
for(k=j.length,f=0;f<j.length;j.length===k||(0,A.p)(j),++f){e=j[f]
d=o.$1(e)
if(typeof d!=="number")return d.a_()
if(d>g){d=o.$1(e)
if(typeof d!=="number")return A.av(d)
B.a.n(h,(g+d)/2)}g=Math.max(g,A.cr(n.$1(e)))}B.a.n(h,g+i)
c=t.$1(b8)
B.a.L(h,new A.ex(c))
b=new A.es(s,b8,r,c,b7,b5)
for(k=h.length,i=l.i("aq<1,2>"),d=u.g,a=u.N,a0=u.i,f=0;f<h.length;h.length===k||(0,A.p)(h),++f){a1=h[f]
a2=A.k(a,a0)
for(a3=new A.aq(b9,b9.r,b9.e,i);a3.k();){a4=a3.d
a5=a4.a
e=a4.b
a4=(e.a+e.c)/2
a6=(e.b+e.d)/2
a7=r.$2(a1,s.$1(new A.b(a4,a6)))
a8=o.$1(e)
if(typeof a8!=="number")return a8.a_()
a8=a8>a1?o.$1(e):n.$1(e)
a2.j(0,a5,A.e([a7,r.$2(a8,s.$1(new A.b(a4,a6)))],d))}a9=b.$2(a1,a2)
if(a9!=null)return a9}l=l.i("z<1,2>")
b0=A.w(new A.z(b9,l),l.i("i.E"))
B.a.L(b0,new A.ey(q))
b1=A.k(a,u.V)
for(l=b0.length,b2=b7,b3=1/0,f=0;f<b0.length;b0.length===l||(0,A.p)(b0),++f){k=b0[f]
e=k.b
i=q.$1(e)
if(typeof i!=="number")return i.a_()
if(i>b3){i=q.$1(e)
if(typeof i!=="number")return A.av(i)
b2=(b3+i)/2
b3=p.$1(e)}b3=b3==1/0||b3==-1/0?p.$1(e):Math.max(b3,A.cr(p.$1(e)))
b1.j(0,k.a,b2)}for(l=h.length,m=m.i("aq<1,2>"),f=0;f<h.length;h.length===l||(0,A.p)(h),++f){a1=h[f]
k=A.k(a,a0)
for(i=new A.aq(b6,b6.r,b6.e,m);i.k();){a2=i.d
a5=a2.a
b4=a2.b
a2=b1.h(0,a5)
a2.toString
a2=A.e([r.$2(a1,a2)],d)
if(!J.ab(t.$1(b4),a1)){a3=t.$1(b4)
a4=b1.h(0,a5)
a4.toString
a2.push(r.$2(a3,a4))}a2.push(b4)
k.j(0,a5,a2)}a9=b.$2(a1,k)
if(a9!=null)return a9}return null}}
A.eH.prototype={
$1(a){var t
u.z.a(a)
t=this.b
return this.a?a.ga3().b<t.ga3().b:a.ga3().a<t.ga3().a},
$S:10}
A.eM.prototype={
$1(a){var t,s
u.H.a(a)
t=a.a
s=a.b
return this.a?new A.b(t,-s):new A.b(-t,s)},
$S:19}
A.eR.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return A.bX(t.$1(new A.b(a.a,a.b)),t.$1(new A.b(a.c,a.d)))},
$S:4}
A.eI.prototype={
$1(a){var t=J.bH(u.i.a(a),this.a,u.H)
t=A.w(t,t.$ti.i("x.E"))
return t},
$S:52}
A.eK.prototype={
$1(a){u.H.a(a)
return this.a?a.a:a.b},
$S:1}
A.eN.prototype={
$1(a){u.H.a(a)
return this.a?a.b:a.a},
$S:1}
A.eQ.prototype={
$2(a,b){return this.a?new A.b(a,b):new A.b(b,a)},
$S:31}
A.eO.prototype={
$1(a){return this.a?a.b:a.a},
$S:3}
A.eL.prototype={
$1(a){return this.a?a.d:a.c},
$S:3}
A.eG.prototype={
$1(a){return A.a2(u.i.a(a),this.a)},
$S:33}
A.eP.prototype={
$1(a){var t=this,s=t.a,r=t.b,q=t.c,p=u.g
return s.$1(A.e([r,q.$2(t.d.$1(r),a)],p))&&s.$1(A.e([q.$2(t.e,a),q.$2(t.f,a)],p))},
$S:5}
A.eJ.prototype={
$2(a,b){var t,s
A.a6(a)
A.a6(b)
t=this.a
s=B.f.M(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.f.M(a,b)},
$S:20}
A.ez.prototype={
$1(a){return this.a?a.a:a.b},
$S:1}
A.eD.prototype={
$1(a){return this.a?a.b:a.a},
$S:1}
A.eF.prototype={
$2(a,b){return this.a?new A.b(a,b):new A.b(b,a)},
$S:31}
A.eE.prototype={
$1(a){return this.a.$1(new A.b(a.a,a.b))},
$S:3}
A.eA.prototype={
$1(a){return this.a.$1(new A.b(a.c,a.d))},
$S:3}
A.eC.prototype={
$1(a){return this.a.$1(new A.b(a.a,a.b))},
$S:3}
A.eB.prototype={
$1(a){return this.a.$1(new A.b(a.c,a.d))},
$S:3}
A.eu.prototype={
$1(a){var t,s,r=this
u.d.a(a)
t=a.b
s=r.d
return new A.z(s,A.j(s).i("z<1,2>")).P(0,new A.er(r.a,a,r.e,r.b.$1(t),r.f,r.r,r.w,r.x,r.c.$1(t)))},
$S:57}
A.er.prototype={
$1(a){var t,s,r,q,p,o=this
u.l.a(a)
t=!1
if(a.a!==o.b.a){s=a.b
r=o.c.$1(s)
q=o.a.a
if(typeof r!=="number")return r.G()
p=o.d
if(r-q<p){r=o.e.$1(s)
if(typeof r!=="number")return r.Z()
if(r+q>p){r=o.f.$1(s)
if(typeof r!=="number")return r.dK()
if(r>=o.r){t=o.w.$1(s)
if(typeof t!=="number")return t.dL()
t=t<=o.x}}}}return t},
$S:35}
A.ev.prototype={
$1(a){var t,s
u.l.a(a)
t=this.a.h(0,a.a)
s=a.b
return!J.ab(t,this.b?s.gck():s.gc5())},
$S:35}
A.ew.prototype={
$2(a,b){var t=u.z
t.a(a)
t.a(b)
t=this.a
return J.c8(t.$1(a),t.$1(b))},
$S:59}
A.ex.prototype={
$2(a,b){var t,s
A.a6(a)
A.a6(b)
t=this.a
s=B.f.M(Math.abs(a-t),Math.abs(b-t))
return s!==0?s:B.f.M(a,b)},
$S:20}
A.es.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=this
u.by.a(b)
t=A.j(b)
s=t.i("E<2>")
r=A.aU(new A.E(b,s),s.i("f(i.E)").a(new A.et(h.a)),s.i("i.E"),u.V).R(0,B.p)
q=h.c
p=h.d
o=h.e
n=u.g
m=A.e([h.b,q.$2(p,o)],n)
if(a!==p)m.push(q.$2(a,o))
l=A.e([q.$2(a,o),q.$2(a,r)],n)
q=h.f
if(!q.$1(m)||!q.$1(l)||!new A.E(b,s).X(0,q))return null
s=A.k(u.N,u.i)
for(t=new A.z(b,t.i("z<1,2>")).gp(0),q=u.H;t.k();){p=t.d
k=p.a
j=p.b
p=A.w(m,q)
o=J.N(j)
n=o.gA(j)
i=B.a.gv(m)
if(!(n.a===i.a&&n.b===i.b))p.push(o.gA(j))
B.a.u(p,o.a1(j,1))
s.j(0,k,p)}return A.eq(!0,b,l,s,m)},
$S:60}
A.et.prototype={
$1(a){return this.a.$1(J.en(u.i.a(a)))},
$S:13}
A.ey.prototype={
$2(a,b){var t=u.l
t.a(a)
t.a(b)
t=this.a
return J.c8(t.$1(a.b),t.$1(b.b))},
$S:62}
A.cD.prototype={
gaz(){return this.a.a},
E(a,b){if(b==null)return!1
return b instanceof A.cD&&A.at(b)===A.at(this)&&b.a.E(0,this.a)},
gD(a){return A.aE(A.at(this),this.a,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
a7(a){var t=this.bD(a)
return t==null?this.bu(a,this.a.a7(a.ae(u.u.a(A.bc(B.l))))):t},
ah(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3
u.x.a(a4)
t=u.N
s=A.k(t,u.d1)
for(r=A.j(a4).i("z<1,2>"),q=new A.z(a4,r).gp(0);q.k();){p=q.d
s.j(0,p.a,this.bD(p.b))}q=A.aA(u.H)
for(p=new A.z(a4,r).gp(0),o=this.a;p.k();){n=p.d
m=n.a
l=n.b
if(s.h(0,m)==null)for(n=[o.Y(l).a,o.Y(l).b],k=0;k<2;++k)q.n(0,n[k])}p=A.e([],u.t)
for(n=new A.z(a4,r).gp(0),j=u.g;n.k();){i=n.d
m=i.a
l=i.b
h=s.h(0,m)
if(h instanceof A.a4){g=h.a
i=!q.B(0,B.a.gA(g))&&!q.B(0,B.a.gv(g))}else i=!1
if(i){f=o.Y(l)
e=f.a
d=f.b
i=e.a
c=d.a
b=e.b
a=d.b
a0=(i+c)/2
a1=(b+a)/2
p.push(A.aY(e,l.a,l.c,!0).a===0?A.e([e,new A.b(i,a1),new A.b(c,a1),d],j):A.e([e,new A.b(a0,b),new A.b(a0,a),d],j))}}a2=A.bc(p)
q=A.k(t,u.k)
for(p=new A.z(a4,r).gp(0),n=u.u;p.k();){j=p.d
m=j.a
l=j.b
if(s.h(0,m)==null)q.j(0,m,l.ae(n.a(a2)))}a3=o.ah(q)
t=A.k(t,u.M)
for(r=new A.z(a4,r).gp(0);r.k();){q=r.d
m=q.a
l=q.b
q=s.h(0,m)
if(q==null){q=a3.h(0,m)
q.toString
q=this.bu(l,q)}t.j(0,m,q)}return t},
bD(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
if(a0.d||a0.e)return null
t=this.a
s=t.Y(a0)
r=s.a
q=s.b
p=a0.a
o=a0.c
n=A.aY(r,p,o,!0)
m=a0.b
l=A.aY(q,m,o,!1)
k=Math.min(10,Math.sqrt(q.G(0,r).ga9())/6)
o=u.g
j=A.e([r.Z(0,n.ai(0,k))],o)
B.a.u(j,a0.ax)
j.push(q.Z(0,l.ai(0,k)))
i=new A.f5(n,j,l)
h=A.e([r,B.a.gA(j)],o)
for(o=u.H,g=1;g<j.length;++g){f=g-1
e=j[f]
f=o.a(i.$1(f))
if(!(g<j.length))return A.a(j,g)
d=j[g]
c=o.a(i.$1(g))
if(!(g<j.length))return A.a(j,g)
A.kk(h,new A.b(e.a+f.a,e.b+f.b),new A.b(d.a-c.a,d.b-c.b),j[g])}B.a.n(h,q)
j=u.T
f=A.e([],j)
for(e=a0.as,d=e.length,t=t.a/4,b=0;b<e.length;e.length===d||(0,A.p)(e),++b){a=e[b]
if(!a.E(0,p)&&!a.E(0,m))f.push(new A.m(a.a-t,a.b-t,a.c+t,a.d+t))}t=A.e([p,m],j)
B.a.u(t,f)
return A.a2(h,t)?new A.a4(A.ag(h,o),!0):null},
bu(a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a1.a,a=A.e([a0.a,a0.b],u.T)
B.a.u(a,a0.as)
t=A.e([B.a.gA(b)],u.g)
s=new A.f2(b)
for(r=b.length-1,q=u.H,p=1;p<r;p=k){o={}
n=b[p]
m=new A.f4(n)
l=o.a=Math.min(A.cr(s.$1(p)),56)
k=p+1
o.b=Math.min(A.cr(s.$1(k)),56)
j=new A.f1(o,m,b,p)
i=new A.f3(o,m,b,p)
for(;;){if(!(l>1&&!A.nw(j.$0(),n,i.$0(),a)))break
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
A.kk(t,new A.b(e+(g-h.a)*0.6666666666666666,l+(f-h.b)*0.6666666666666666),new A.b(d.a+(g-c.a)*0.6666666666666666,d.b+(f-c.b)*0.6666666666666666),i.$0())}B.a.n(t,B.a.gv(b))
return new A.a4(A.ag(t,q),a1.b)}}
A.f5.prototype={
$1(a){var t,s,r,q,p=this
A:{if(0===a){t=p.a
s=p.b
if(1>=s.length)return A.a(s,1)
t=t.ai(0,A.kl(s[1].G(0,s[0]),t))
break A}t=p.b
s=t.length
if(a===s-1){r=p.c
q=a-1
if(!(q>=0&&q<s))return A.a(t,q)
q=t[q]
if(!(a>=0&&a<s))return A.a(t,a)
r=new A.b(-r.a,-r.b).ai(0,A.kl(q.G(0,t[a]),r))
t=r
break A}r=a+1
if(!(r>=0&&r<s))return A.a(t,r)
r=t[r]
q=a-1
if(!(q>=0&&q<s))return A.a(t,q)
q=r.G(0,t[q]).aB(0,6)
t=q
break A}return t},
$S:63}
A.f2.prototype={
$1(a){var t,s,r,q=this.a,p=q.length
if(!(a<p))return A.a(q,a)
t=q[a]
s=a-1
if(!(s>=0&&s<p))return A.a(q,s)
r=Math.sqrt(t.G(0,q[s]).ga9())
q=a===1||a===p-1
p=r/2
return q?r-Math.min(10,p):p},
$S:64}
A.f4.prototype={
$2(a,b){var t=this.a
return t.Z(0,a.G(0,t).aB(0,Math.sqrt(a.G(0,t).ga9())).ai(0,b))},
$S:65}
A.f1.prototype={
$0(){var t=this,s=t.c,r=t.d-1
if(!(r>=0&&r<s.length))return A.a(s,r)
return t.b.$2(s[r],t.a.a)},
$S:14}
A.f3.prototype={
$0(){var t=this,s=t.c,r=t.d+1
if(!(r<s.length))return A.a(s,r)
return t.b.$2(s[r],t.a.b)},
$S:14}
A.bd.prototype={
au(){return"PortSide."+this.b}}
A.a9.prototype={
bC(a,b,c){var t,s,r,q=this
u.fO.a(a)
t=b==null?q.r:b
s=c==null?q.x:c
r=a==null?q.at:a
return new A.a9(q.a,q.b,q.c,q.d,q.e,q.f,t,q.w,s,q.y,q.z,q.Q,q.as,r,q.ax)},
ae(a){return this.bC(a,null,null)},
bB(a,b){return this.bC(null,a,b)}}
A.a4.prototype={}
A.bs.prototype={
gaz(){return 12},
ah(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
u.x.a(a)
t=A.k(u.N,u.M)
s=A.j(a)
r=A.k5(new A.E(a,s.i("E<2>")))
q=r==null
p=q?A.bc(B.l):A.jK(r)
s=s.i("L<1>")
s=A.w(new A.L(a,s),s.i("i.E"))
B.a.a5(s)
o=s.length
n=u.u
m=u.i
l=0
for(;l<s.length;s.length===o||(0,A.p)(s),++l){k=s[l]
j=a.h(0,k)
j.toString
if(q){n.a(p)
i=A.w(j.at,m)
B.a.u(i,p)
j=j.ae(n.a(i))}else j=j.ae(n.a(p))
h=this.a7(j)
t.j(0,k,h)
p.n(0,h.a)}return t}}
A.jt.prototype={
$1(a){return u.F.a(a).a.a},
$S:37}
A.ju.prototype={
$1(a){return u.F.a(a).b.a},
$S:37}
A.jv.prototype={
$1(a){A.a6(a)
return a>=this.a&&a<=this.b},
$S:5}
A.jw.prototype={
$2(a,b){var t,s
A.a6(a)
A.a6(b)
t=this.a
s=B.f.M(Math.abs(a-t),Math.abs(b-t))
return s===0?B.f.M(a,b):s},
$S:20}
A.jx.prototype={
$1(a){return A.a2(u.i.a(a),this.a)},
$S:33}
A.dM.prototype={}
A.dL.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.dL&&b.a===this.a&&b.b===this.b},
gD(a){return A.aE(this.a,this.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
dz(a1,a2,a3,a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
u.a1.a(a3)
u.E.a(a1)
t=a0.a
s=!0
if(isFinite(t))if(!(t<=0)){s=a0.b
s=!isFinite(s)||s<=0||!isFinite(a2)||a2<0}if(s)throw A.h(A.H("Invalid group boundary routing settings",null))
s=u.N
r=A.k(s,u.R)
for(q=a3.length,p=0;p<a3.length;a3.length===q||(0,A.p)(a3),++p){o=a3[p]
r.j(0,o.a,o)}n=new A.ft(a3,r)
m=n.$1(a4)
l=n.$1(a6)
k=A.k(s,u.i)
j=new A.fv(a1,k)
s=u.g
r=A.e([],s)
for(q=m.length,i=J.N(l),p=0;p<m.length;m.length===q||(0,A.p)(m),++p){h=m[p]
if(!i.B(l,h))r.push(j.$2(h,a7))}s=A.e([],s)
for(q=A.u(l).i("S<1>"),i=new A.S(l,q),i=new A.J(i,i.gl(0),q.i("J<x.E>")),g=J.N(m),q=q.i("x.E");i.k();){f=i.d
if(f==null)f=q.a(f)
if(!g.B(m,f))s.push(j.$2(f,a5))}e=A.e([],u.T)
d=Math.max(a0.b/2,a2+t+1)
for(t=a3.length,p=0;p<a3.length;a3.length===t||(0,A.p)(a3),++p){c=a3[p]
b=a1.h(0,c.a)
if(b==null||b.c-b.a<=0||b.d-b.b<=0)continue
q=new A.fw(a0,k,c,d,e)
i=b.b
g=b.a
f=b.c
q.$4(!0,i,g,f)
a=b.d
q.$4(!0,a,g,f)
q.$4(!1,g,i,a)
q.$4(!1,f,i,a)}return new A.dM(r,s,e)}}
A.ft.prototype={
$1(a){var t,s,r=this.a,q=A.u(r),p=q.i("M<1>"),o=A.w(new A.M(r,q.i("q(1)").a(new A.fu(a)),p),p.i("i.E"))
if(o.length>1)throw A.h(A.H("Node belongs to multiple direct containers",null))
t=A.e([],u.s)
r=A.jG(o,u.R)
s=r==null?null:r.a
for(r=this.b;s!=null;){if(B.a.B(t,s)||!r.C(s))throw A.h(A.H("Invalid group hierarchy",null))
B.a.n(t,s)
s=r.h(0,s).c}return t},
$S:67}
A.fu.prototype={
$1(a){return u.R.a(a).f.a.B(0,this.a)},
$S:11}
A.fv.prototype={
$2(a,b){var t,s,r,q,p,o=this.a.h(0,a)
if(o==null||o.gt(0))throw A.h(A.H("Missing container bounds for "+a,null))
t=b.G(0,o.ga3())
s=Math.max(Math.abs(t.a)/((o.c-o.a)/2),Math.abs(t.b)/((o.d-o.b)/2))
r=s===0?o.gc6():o.ga3().Z(0,t.aB(0,s))
q=this.b
p=q.h(0,a)
if(p==null){p=A.e([],u.g)
q.j(0,a,p)
q=p}else q=p
B.a.n(q,r)
return r},
$S:68}
A.fw.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m=this,l={},k=A.e([],u.fD),j=m.b.h(0,m.c.a)
if(j==null)j=B.i
t=j.length
s=m.d
r=0
for(;r<j.length;j.length===t||(0,A.p)(j),++r){q=j[r]
if(Math.abs((a?q.b:q.a)-b)<0.000001){p=a?q.a:q.b
B.a.n(k,new A.G(Math.max(c,p-s),Math.min(d,p+s)))}}B.a.L(k,new A.fy())
l.a=c
o=new A.fx(l,m.a,m.e,a,b)
for(j=k.length,r=0;r<k.length;k.length===j||(0,A.p)(k),++r){n=k[r]
o.$1(n.a)
l.a=Math.max(l.a,n.b)}o.$1(d)},
$S:69}
A.fy.prototype={
$2(a,b){var t=u.a6
return B.f.M(t.a(a).a,t.a(b).a)},
$S:70}
A.fx.prototype={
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
A.aC.prototype={
gl(a){return this.b+this.e.length},
sl(a,b){A.aw(A.aF("Lanes are append-only"))},
h(a,b){var t,s=this.b
if(b<s)s=this.a.h(0,b)
else{t=this.e
s=b-s
if(!(s>=0&&s<t.length))return A.a(t,s)
s=t[s]}return s},
j(a,b,c){u.i.a(c)
return A.aw(A.aF("Lanes are append-only"))},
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
bl(a){var t,s,r,q,p=this,o=p.b
if(a<o)return p.a.bl(a)
t=a-o
for(o=p.f,s=p.e;r=o.length,r<=t;){if(!(r<s.length))return A.a(s,r)
r=s[r]
q=new A.by(A.ek(r))
q.ar(r)
B.a.n(o,q)}if(!(t>=0))return A.a(o,t)
return o[t]},
gbH(){return new A.aH(this.cK(),u.d9)},
cK(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m
return function $async$gbH(a,b,c){if(b===1){q.push(c)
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
bm(a,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=new Float64Array(64),f=a==null,e=f?-1/0:a.a-a0,d=f?-1/0:a.b-a0,c=f?1/0:a.c+a0,b=f?1/0:a.d+a0
for(f=this.gbH(),t=f.$ti,f=new A.aO(f.a(),t.i("aO<1>")),t=t.c,s=0;f.k();){r=f.b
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
s+=4}}return A.jF(g,0,s)}}
A.fN.prototype={
cn(a,b,c,d,a0,a1,a2,a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=a?a0:a1,g=a?a1:a0,f=a?a2:a3,e=a?a3:a2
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
k=l.Z(0,new A.b(a2,a3).G(0,l).ai(0,m))
j=a?k.a:k.b
if(j<b||j>=c)return 0
if(m>0&&m<1)return i.a.b
return k.E(0,a4)||k.E(0,a5)?0:i.a.c}}
A.bW.prototype={
gaz(){return this.a},
E(a,b){var t=this
if(b==null)return!1
return b instanceof A.bW&&A.at(b)===A.at(t)&&b.a===t.a&&b.b===t.b&&b.c===t.c&&b.d===t.d&&b.e==t.e&&b.f===t.f&&b.r.E(0,t.r)&&b.w===t.w&&b.x===t.x},
gD(a){var t=this
return A.aE(A.at(t),t.a,t.b,t.c,t.d,t.e,t.f,t.r,t.w,t.x)},
c2(){var t=this,s=t.a,r=!0
if(isFinite(s))if(!(s<0)){s=t.b
if(isFinite(s))if(!(s<=0)){s=t.c
s=!isFinite(s)||s<=0||!t.r.gds()||t.w<1}else s=r
else s=r}else s=r
else s=r
if(s)throw A.h(A.H("Invalid routing settings",null))},
gbU(){var t=this
return new A.hP(t.a,t.b,t.r,t.w)},
ah(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
u.x.a(a)
b.c2()
t=$.dy
s=b.f?B.am:b.cV(a)
if(s.gt(s))r=b.bp(a)
else{q=A.e([],u.t)
for(p=s.gS(),p=p.gp(p);p.k();)q.push(p.gm().a)
p=A.j(a)
o=A.k5(new A.E(a,p.i("E<2>")))
if(o==null)n=null
else{n=A.jK(o)
B.a.N(u.B.a(q),n.gb7(n))}m=u.N
l=A.k(m,u.k)
for(k=new A.z(a,p.i("z<1,2>")).gp(0),j=u.u,i=n==null,h=u.i;k.k();){g=k.d
f=g.a
e=g.b
if(!s.C(f)){if(i){j.a(q)
g=A.w(e.at,h)
B.a.u(g,q)
g=e.ae(j.a(g))}else g=e.ae(j.a(n))
l.j(0,f,g)}}d=b.bp(l)
q=A.k(m,u.M)
p=p.i("L<1>")
p=A.w(new A.L(a,p),p.i("i.E"))
B.a.a5(p)
m=p.length
c=0
for(;c<p.length;p.length===m||(0,A.p)(p),++c){f=p[c]
l=s.h(0,f)
if(l==null){l=d.h(0,f)
l.toString}q.j(0,f,l)}r=q}if(!b.x)return r
q=s.gH()
q=A.cg(q,A.j(q).i("i.E"))
q=A.mk(b,a,r,$.dy-t,q)
q.cT()
q.bX()
if(q.cR())q.bX()
return q.c},
cV(b1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=u.x
b0.a(b1)
t=A.k(u.d6,u.S)
for(s=A.j(b1),r=new A.af(b1,b1.r,b1.e,s.i("af<2>"));r.k();){q=r.d
p=new A.G(q.a,q.b)
q=t.h(0,p)
t.j(0,p,(q==null?0:q)+1)}r=u.N
o=A.k(r,u.M)
for(q=[!0,!1],n=this.a,m=u.T,l=u.z,k=u.F,j=u.H,s=s.i("L<1>"),i=s.i("i.E"),h=u.b7,g=0;g<2;++g){f=q[g]
e=A.k(h,b0)
d=A.w(new A.L(b1,s),i)
B.a.a5(d)
c=d.length
b=0
for(;b<d.length;d.length===c||(0,A.p)(d),++b){a=d[b]
a0=b1.h(0,a)
a0.toString
a1=!0
if(!o.C(a)){a2=a0.a
a3=a0.b
a4=t.h(0,new A.G(a2,a3))
a4.toString
if(a4<=1)if(a0.ax.length===0)if(!a0.d)if(!a0.e){a1=a0.c
a1=(a1===B.d||a1===B.e?(a3.b+a3.d)/2<(a2.b+a2.d)/2:(a3.a+a3.c)/2<(a2.a+a2.c)/2)||a0.z!=null||a0.Q!=null}}if(a1)continue
a1=f?a0.b:a0.a
e.ad(new A.G(a1,a0.c),new A.he()).j(0,a,a0)}for(d=new A.af(e,e.r,e.e,e.$ti.i("af<2>"));d.k();){c=d.d
if(c.gl(c)<2)continue
a0=c.gS()
a0=a0.gA(a0).c
a5=a0===B.d||a0===B.e
a6=new A.hf(a5)
a0=A.k(r,k)
for(a1=c.gK(),a1=a1.gp(a1);a1.k();){a2=a1.gm()
a3=a2.a
a2=a2.b
a4=a2.a
a4=a6.$1(a5?new A.b((a4.a+a4.c)/2,a4.d):new A.b(a4.c,(a4.b+a4.d)/2))
a2=a2.b
a0.j(0,a3,new A.G(a4,a6.$1(a5?new A.b((a2.a+a2.c)/2,a2.b):new A.b(a2.a,(a2.b+a2.d)/2))))}a1=A.aA(l)
for(c=c.gS(),c=c.gp(c);c.k();){a2=c.gm()
for(a3=A.e([a2.a,a2.b],m),B.a.u(a3,a2.as),a2=a3.length,b=0;b<a3.length;a3.length===a2||(0,A.p)(a3),++b)a1.n(0,a3[b])}c=a1.$ti
a2=c.i("b4<1,m>")
c=A.w(new A.b4(a1,c.i("m(1)").a(new A.hg(a5)),a2),a2.i("i.E"))
a7=A.nV(n,a0,c)
if(a7!=null)for(c=new A.aq(a7,a7.r,a7.e,A.j(a7).i("aq<1,2>"));c.k();){a8=c.d
a0=a8.a
a1=J.bH(a8.b,a6,j)
a1=A.w(a1,a1.$ti.i("x.E"))
a9=A.aL(A.jD(a1),!1,j)
a9.$flags=3
o.j(0,a0,new A.a4(a9,!0))}}}return o},
Y(a){var t,s,r,q,p,o=this,n=a.ax
if(n.length!==0){t=B.a.gA(n)
s=B.a.gv(n)
n=a.c
return new A.G(o.Y(new A.a9(a.a,A.hx(t,0,0),n,!1,!1,0,a.r,a.w,0,1,a.z,t,B.x,B.l,B.i)).a,o.Y(new A.a9(A.hx(s,0,0),a.b,n,!1,!1,0,0,1,a.x,a.y,s,a.Q,B.x,B.l,B.i)).b)}if(a.d){n=a.z
if(n==null)n=A.jC(a.a,o.d)
r=a.Q
return new A.G(n,r==null?A.jC(a.a,o.gbJ()):r)}q=o.e
if(q==null){n=a.c
q=n===B.d||n===B.e?B.u:B.B}n=o.f
if(n&&!a.e&&a.z==null&&a.Q==null)return A.mj(a,A.dx(a,a.a,!0,!0),A.dx(a,a.b,!1,!0))
r=a.z
if(r==null){r=a.a
r=a.e?A.jC(r,q):A.dx(a,r,!0,n)}p=a.Q
if(p==null){p=a.b
n=a.e?A.jC(p,q):A.dx(a,p,!1,n)}else n=p
return new A.G(r,n)},
gbJ(){switch(this.d.a){case 1:var t=B.B
break
case 3:t=B.V
break
case 0:t=B.W
break
case 2:t=B.u
break
default:t=null}return t},
a7(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null
b2.c2()
t=b4.ax
if(t.length!==0){if(B.a.P(t,new A.hh()))throw A.h(A.H("Invalid waypoints",b3))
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
a3=b2.a7(new A.a9(b,a1,r,!1,!1,0,q,p,o,n,d,a0,a2,i,B.i))
f=f&&a3.b
for(d=a3.a,b=d.length,a4=0;a4<b;++a4){a5=d[a4]
if(s.length!==0){a0=B.a.gv(s)
a0=!(a0.a===a5.a&&a0.b===a5.b)}else a0=!0
if(a0)B.a.n(s,a5)}}return new A.a4(A.ag(s,u.H),f)}t=b4.f*b2.b
if(b4.d){a6=b2.c+t
a7=b4.a
a8=b2.Y(b4)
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
a9=b4.z==null?A.kz(t):A.aY(c,a7,b4.c,!0)
b0=b4.Q==null?A.kz(b2.gbJ()):A.aY(a,a7,b4.c,!1)
t=new A.hi()
p=!1
if(t.$2(B.a.gA(r).G(0,c),a9))if(t.$2(B.a.gv(r).G(0,a),b0)){t=A.e([a7],u.T)
B.a.u(t,b4.as)
t=A.a2(q,t)}else t=p
else t=p
if(t)return new A.a4(A.ag(q,u.H),!0)
t=b2.gbU()
r=A.e([a7],u.T)
q=b4.at
q=q instanceof A.aC?q:A.bc(q)
return t.cg(c,a,a9,b0,a6,r,b4.as,q)}b1=b2.Y(b4)
c=b1.a
a=b1.b
r=b4.a
q=b4.c
a9=A.aY(c,r,q,!0)
p=b4.b
b0=A.aY(a,p,q,!1)
q=b2.gbU()
o=A.e([],u.T)
if(!r.gt(0))o.push(r)
if(!p.gt(0))o.push(p)
r=b4.at
r=r instanceof A.aC?r:A.bc(r)
return q.cg(c,a,a9,b0,b2.a+t,o,b4.as,r)}}
A.he.prototype={
$0(){return A.k(u.N,u.k)},
$S:73}
A.hf.prototype={
$1(a){u.H.a(a)
return this.a?new A.b(a.b,a.a):a},
$S:19}
A.hg.prototype={
$1(a){u.z.a(a)
return this.a?new A.m(a.b,a.a,a.d,a.c):a},
$S:4}
A.hc.prototype={
$1(a){return(this.a?a.c-a.a:a.d-a.b)/4},
$S:3}
A.hd.prototype={
$2(a,b){return this.a?new A.b(b.a,a.b):new A.b(a.a,b.b)},
$S:74}
A.hb.prototype={
$2(a,b){return A.a2(A.e([a,b],u.g),this.a.as)},
$S:17}
A.hh.prototype={
$1(a){u.H.a(a)
return!isFinite(a.a)||!isFinite(a.b)},
$S:2}
A.hi.prototype={
$2(a,b){var t=a.a,s=b.b,r=a.b,q=b.a
return t*s===r*q&&t*q+r*s>0},
$S:17}
A.cU.prototype={
E(a,b){var t=this
if(b==null)return!1
return b instanceof A.cU&&A.at(b)===A.at(t)&&b.a===t.a&&b.b===t.b&&b.c===t.c&&b.d.E(0,t.d)},
gD(a){var t=this
return A.aE(A.at(t),t.a,t.b,t.c,t.d,B.b,B.b,B.b,B.b,B.b)},
gaz(){return this.a},
a7(c9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=this,c8=c7.a
if(!isFinite(c8)||c8<0||c7.b<2||c7.c<1)throw A.h(A.H("Invalid visibility routing limits",null))
t=c7.d.a7(c9)
if(c9.d||c9.e||t.a.length<2)return t
s=t.a
r=u.g
q=A.e([B.a.gA(s)],r)
B.a.u(q,c9.ax)
q.push(B.a.gv(s))
s=c9.a
p=c9.b
o=A.aT([s,p],u.z)
n=c9.as
o.u(0,n)
m=A.w(o,o.$ti.c)
l=c7.c
for(o=u.V,c8=A.aT([c8,c8/2,0],o),c8=A.ck(c8,c8.r,c8.$ti.c),k=u.gx,j=u.S,i=u.y,h=c7.b,g=u.H,f=u.T,e=A.u(n),d=e.i("q(1)"),c=e.i("M<1>"),b=e.i("m(1)"),e=e.i("ar<1,m>"),a=c8.$ti.c;c8.k();){a0=c8.d
if(a0==null)a0=a.a(a0)
a1=A.e([s,p],f)
B.a.u(a1,new A.ar(new A.M(n,d.a(new A.hl(c9)),c),b.a(new A.hm(a0)),e))
a2=A.e([],r)
a4=1
for(;;){a3=!1
if(!(a4<q.length)){a3=!0
break}a5=q[a4-1]
a6=q[a4]
a0=A.aT([a5,a6],g)
for(a7=a1.length,a8=0;a8<a1.length;a1.length===a7||(0,A.p)(a1),++a8){a9=a1[a8]
b0=a9.a
b1=a9.b
b2=a9.c
b3=a9.d
a0.u(0,A.e([new A.b(b0,b1),new A.b(b2,b1),new A.b(b0,b3),new A.b(b2,b3)],r))}b4=A.w(a0,a0.$ti.c)
a0=b4.length
if(a0>h||l<=0)break
b5=A.am(a0,1/0,!1,o)
a7=b4.length
b6=A.am(a7,-1,!1,j)
b0=b4.length
b7=A.am(b0,!1,!1,i)
B.a.j(b5,0,0)
b8=B.a.dk(b4,a6)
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
b0=new A.a5(a0,a7,null,k.i("a5<x.E>"))
b0.ab(a0,a7,null,k.i("x.E"))
B.a.u(a2,b0);++a4}if(a3&&A.a2(a2,m)){c6=A.aL(a2,!1,g)
c6.$flags=3
return new A.a4(c6,!0)}if(l<=0)break}return t}}
A.hl.prototype={
$1(a){var t
u.z.a(a)
t=this.a
return!a.E(0,t.a)&&!a.E(0,t.b)},
$S:10}
A.hm.prototype={
$1(a){return u.z.a(a).aa(this.a)},
$S:4}
A.cW.prototype={
gds(){var t=this
return B.a.X(A.e([t.a,t.b,t.c,t.d],u.n),new A.i3())},
E(a,b){var t=this
if(b==null)return!1
return b instanceof A.cW&&b.a===t.a&&b.b===t.b&&b.c===t.c&&b.d===t.d},
gD(a){var t=this
return A.aE(t.a,t.b,t.c,t.d,B.b,B.b,B.b,B.b,B.b,B.b)}}
A.i3.prototype={
$1(a){A.a6(a)
return isFinite(a)&&a>=0},
$S:5}
A.hz.prototype={
cc(a){var t,s,r,q=this.a,p=a.a-q,o=a.c+q,n=a.b-q,m=a.d+q
q=A.e([],u.Z)
for(t=this.c,s=0;s<t.length;++s){r=t[s]
if(r.b<=o&&r.d>=p&&r.c<=m&&r.e>=n)q.push(s)}return q},
bi(a,b,c,d,e){var t,s,r,q,p,o,n,m=this
u.i.a(b)
u.eg.a(c)
t=A.cY(b)
if(c==null)c=m.cc(new A.m(t.b,t.c,t.d,t.e))
s=t.f+t.r*m.b.a
for(r=c.length,q=m.c,p=0;p<c.length;c.length===r||(0,A.p)(c),++p){o=c[p]
if(s>=d)return s
if(o===a||o===e)continue
n=q.length
if(o<a){if(!(o>=0&&o<n))return A.a(q,o)
n=m.av(q[o],t)}else{if(!(o>=0&&o<n))return A.a(q,o)
n=m.av(t,q[o])}s+=n}return s},
cd(a,b,c){return this.bi(a,b,null,1/0,c)},
aR(a,b){return this.bi(a,b,null,1/0,null)},
dv(a,b,c,d){return this.bi(a,b,c,d,null)},
av(c1,c2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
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
if(!(b4&&b5)){if(m==null){m=A.aA(q)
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
A.by.prototype={
ar(a){var t,s,r,q,p,o,n,m,l,k=this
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
A.hA.prototype={
bs(a,b){var t
u.i.a(b)
this.c.j(0,a,new A.a4(A.ag(b,u.H),!0))
t=this.r.h(0,a)
t.toString
B.a.j(this.w.c,t,A.cY(b))},
cJ(a){var t,s,r,q,p,o
u.C.a(a)
t=this.b.h(0,a.gA(0)).at
t=A.jK(t instanceof A.aC?t:A.bc(t))
s=A.e([],u.t)
for(r=this.c,r=new A.z(r,A.j(r).i("z<1,2>")).gp(0);r.k();){q=r.d
p=q.a
o=q.b
if(!a.B(0,p))s.push(o.a)}B.a.N(u.B.a(s),t.gb7(t))
return t},
cT(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this
for(t=a5.c,s=a5.a,r=a5.b,q=u.N,p=u.u,o=a5.e,n=u.i,m=a5.w,l=a5.r,k=u.H,j=m.c,i=a5.f,h=a5.d,g=u.V,f=0;f<2;++f){e=A.k(q,g)
for(d=i.length,c=0;c<i.length;i.length===d||(0,A.p)(i),++c){b=i[c]
if(!h.B(0,b)){if(t.h(0,b).b){a=n.a(t.h(0,b).a)
a0=l.h(0,b)
a0.toString
a=m.aR(a0,a)
a0=r.h(0,b)
a0.toString
a0=a-a5.bI(a0)
a=a0}else a=1/0
e.j(0,b,a)}}e.dB(0,new A.hK())
d=e.$ti.i("L<1>")
a1=A.w(new A.L(e,d),d.i("i.E"))
B.a.L(a1,new A.hL(e))
for(e=a1.length,a2=!1,c=0;c<a1.length;a1.length===e||(0,A.p)(a1),++c){b=a1[c]
if($.dy>=o)return
d=t.h(0,b)
d.toString
a=r.h(0,b)
a.toString
a3=s.a7(a.ae(p.a(a5.cJ(A.aT([b],q)))))
if(a3.b)if(d.b){a=n.a(a3.a)
a0=l.h(0,b)
a0.toString
a=m.aR(a0,a)
d=n.a(d.a)
a0=l.h(0,b)
a0.toString
d=a<m.aR(a0,d)-1e-7}else d=!0
else d=!1
if(d){d=n.a(a3.a)
a4=A.aL(d,!1,k)
a4.$flags=3
t.j(0,b,new A.a4(a4,!0))
a=l.h(0,b)
a.toString
a0=new A.by(A.ek(d))
a0.ar(d)
B.a.j(j,a,a0)
a2=!0}}if(!a2)return}},
bI(a){var t,s,r,q,p,o,n,m
if(a.d||a.ax.length!==0)return-1/0
t=this.a
s=t.Y(a)
r=s.a
q=s.b
p=q.G(0,r)
o=p.a
n=p.b
m=Math.abs(o)+Math.abs(n)
if(o===0||n===0)return m
o=a.c
o=A.aY(r,a.a,o,!0).a===0===(A.aY(q,a.b,o,!1).a===0)?2:1
return m+o*t.r.a},
bX(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this
for(t=b4.f,s=u.i,r=b4.c,q=u.H,p=b4.w,o=b4.r,n=p.c,m=b4.d,l=b4.b,k=0;k<3;++k){for(j=t.length,i=!1,h=0;h<t.length;t.length===j||(0,A.p)(t),++h){g=t[h]
f={}
e=l.h(0,g)
e.toString
d=r.h(0,g)
d.toString
if(m.B(0,g)||!d.b||e.ax.length!==0||d.a.length<4)continue
c=f.a=d.a
s.a(c)
d=o.h(0,g)
d.toString
b=p.aR(d,c)
if(b<=b4.bI(e)+1e-7)continue
a=new A.hO(f,b4)
a0=a.$0()
for(d=e.as,a1=1;a2=f.a,a1<a2.length-2;++a1){for(a2=b4.bW(a2,a1),a3=a2.$ti,a2=new A.aO(a2.a(),a3.i("aO<1>")),a3=a3.c,a4=a1+2,a5=a1-1,a6=a1+3,a7=null;a2.k();){a8=a2.b
if(a8==null)a8=a3.a(a8)
a9=A.kC(a8)
if(a9==null)continue
b0=o.h(0,g)
b0.toString
b1=p.dv(b0,a9,a0,b)
b0=!1
if(b1<b-0.000001){b2=s.a(f.a)
s.a(a8)
if(A.a2(a8,A.hC(e))&&A.a2(a8,d)){b0=J.N(a8)
a8=b4.aH(B.a.a2(b2,a1,a4),b0.a2(a8,a1,a4),A.hC(e))&&b4.aH(b2,b0.a2(a8,a5,a6),d)}else a8=b0}else a8=b0
if(a8){a7=a9
b=b1}}if(a7==null)continue
f.a=a7
a0=a.$0()
a1=0}if(a2===c)continue
s.a(a2)
b3=A.aL(a2,!1,q)
b3.$flags=3
r.j(0,g,new A.a4(b3,!0))
e=o.h(0,g)
e.toString
d=new A.by(A.ek(a2))
d.ar(a2)
B.a.j(n,e,d)
i=!0}if(!i)return}},
bW(a,b){return new A.aH(this.d0(u.i.a(a),b),u.cA)},
d0(a,b){var t=this
return function(){var s=a,r=b
var q=0,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,a0,a1,a2,a3,a4,a5,a6,a7
return function $async$bW(a8,a9,b0){if(a9===1){o.push(b0)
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
break}e=new A.hM(j)
d=e.$1(n)
a7=A.aA(u.V)
if(r>=2){if(!(i<s.length)){A.a(s,i)
q=1
break}a7.n(0,e.$1(s[i]))}m=s.length
if(r+3<m){if(!(g<m)){A.a(s,g)
q=1
break}a7.n(0,e.$1(s[g]))}for(m=t.a.b,k=u.n,c=0;c<6;++c){i=B.M[c]*m
a7.u(0,A.e([d-i,d+i],k))}a7=A.ck(a7,a7.r,a7.$ti.c),m=A.u(s),k=m.c,m=m.i("a5<1>"),i=u.H,a0=a7.$ti.c,a1=r===1
case 3:if(!a7.k()){q=4
break}a2=a7.d
if(a2==null)a2=a0.a(a2)
a3=new A.hN(j,a2)
a4=a3.$1(n)
a5=a3.$1(l)
a6=!0
if(a2!==d)if(!(a1&&!A.hH(h,n,a4,!0)))a2=r===s.length-3&&!A.hH(f,l,a5,!1)
else a2=a6
else a2=a6
if(a2){q=3
break}a2=new A.a5(s,0,r,m)
a2.ab(s,0,r,k)
a2=A.w(a2,i)
a2.push(a4)
a2.push(a5)
a6=new A.a5(s,g,null,m)
a6.ab(s,g,null,k)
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
s=A.kF(b,t)
for(n=c.length,r=u.T,q=0;q<c.length;c.length===n||(0,A.p)(c),++q){p=c[q]
if(!p.ao(s))continue
o=A.e([new A.m(p.a-t,p.b-t,p.c+t,p.d+t)],r)
if(!A.a2(b,o)&&A.a2(a,o))return!1}return!0},
cR(){var t,s,r,q,p,o,n,m,l,k,j,i
if(!this.a.f)return!1
for(t=!1,s=0;s<2;++s){r=B.O[s]
for(q=this.cN(r),p=J.C(q.a),q=new A.aa(p,q.b,q.$ti.i("aa<1>"));q.k();){o=p.gm()
for(n=J.Y(o),m=0;m<2;++m){for(l=!1,k=0;k<n.gl(o);k=j)for(j=k+1,i=j;i<n.gl(o);++i)if(this.cD(n.h(o,k),n.h(o,i),r)){t=!0
l=!0}if(!l)break}}}return t},
cN(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=A.k(u.cu,u.a)
for(t=h.f,s=t.length,r=h.a,q=h.d,p=h.b,o=0;o<t.length;t.length===s||(0,A.p)(t),++o){n=t[o]
m=p.h(0,n)
m.toString
l=a?m.w:m.y
k=!0
if(!q.B(0,n))if(!m.d)if(!m.e)if(m.ax.length===0)k=(a?m.z:m.Q)!=null||l<2
if(k)continue
j=r.Y(m)
k=m.c
i=a?A.aY(j.a,m.a,k,!0):A.aY(j.b,m.b,k,!1)
J.bq(g.ad(new A.cm(a?m.a:m.b,i,l),new A.hI()),n)}t=g.$ti.i("E<2>")
return new A.M(new A.E(g,t),t.i("q(i.E)").a(new A.hJ(h,a)),t.i("M<i.E>"))},
cD(a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a4.r,a6=a5.h(0,a7)
a6.toString
a5=a5.h(0,a8)
a5.toString
t=a4.w
s=t.c
r=s.length
if(!(a6>=0&&a6<r))return A.a(s,a6)
q=s[a6]
if(!(a5>=0&&a5<r))return A.a(s,a5)
if(!(t.av(q,s[a5])>0))return!1
p=new A.hG(a4,a9)
o=p.$2(a7,a8)
n=p.$2(a8,a7)
t=a4.c
m=t.h(0,a7).a
l=t.h(0,a8).a
k=new A.hE(a4,a6,a5)
j=new A.hF(a4,a5,a6)
i=new A.hD(a4,a6,a5)
a5=k.$1(m)
a6=j.$1(l)
if(typeof a5!=="number")return a5.Z()
if(typeof a6!=="number")return A.av(a6)
t=i.$2(m,l)
if(typeof t!=="number")return A.av(t)
h=a5+a6+t-0.000001
t=A.e([],u.g)
for(a5=[m,l],a6=a4.a.b,s=-a6,g=0;g<2;++g){f=a5[g]
r=f.length
if(r>2)for(q=[0,s,a6],r-=2,e=0;e<3;++e){d=q[e]
c=a9?f[1]:f[r]
t.push(new A.b(c.a+d,c.b+d))}}a5=A.e([],u.gR)
for(a6=t.length,g=0;s=t.length,g<s;t.length===a6||(0,A.p)(t),++g){b=a4.bS(l,n,a9,t[g])
if(b!=null)a5.push(new A.G(b,j.$1(b)))}for(a=null,g=0;g<t.length;t.length===s||(0,A.p)(t),++g){a0=a4.bS(m,o,a9,t[g])
if(a0==null)continue
a1=k.$1(a0)
for(a6=a5.length,e=0;e<a5.length;a5.length===a6||(0,A.p)(a5),++e){r=a5[e]
a2=r.a
r=a1+r.b
if(r>=h)continue
q=i.$2(a0,a2)
if(typeof q!=="number")return A.av(q)
a3=r+q
if(a3<h){a=new A.G(a0,a2)
h=a3}}}if(a==null)return!1
a5=a4.b
a5.j(0,a7,o)
a5.j(0,a8,n)
a4.bs(a7,a.a)
a4.bs(a8,a.b)
return!0},
bS(a,b,c,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=u.i
d.a(a)
if(a.length<3)return e
if(c)t=a
else{s=A.u(a).i("S<1>")
t=A.w(new A.S(a,s),s.i("x.E"))}r=this.a.Y(b)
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
if(A.hH(o,o.Z(0,m.G(0,n)),h,c)){s=t.length
if(s===4){if(3>=s)return A.a(t,3)
s=!A.hH(t[3],t[2],g,!c)}else s=!1}else s=!0
if(s)return e
s=u.g
n=A.e([o,h,g],s)
B.a.u(n,A.bk(t,3,e,A.u(t).c))
f=A.kC(n)
if(f==null)return e
if(!c){n=A.u(f).i("S<1>")
f=A.w(new A.S(f,n),n.i("x.E"))}d.a(f)
d=!1
if(A.a2(f,A.hC(b))&&A.a2(f,b.as))if(this.aH(a,f,b.as)){d=t.length
if(1>=d)return A.a(t,1)
n=t[1]
if(2>=d)return A.a(t,2)
s=this.aH(A.e([n,t[2]],s),A.e([h,g],s),A.hC(b))
d=s}return d?f:e}}
A.hK.prototype={
$2(a,b){A.v(a)
return A.a6(b)<=1e-7},
$S:76}
A.hL.prototype={
$2(a,b){var t,s,r
A.v(a)
A.v(b)
t=this.a
s=t.h(0,b)
s.toString
t=t.h(0,a)
t.toString
r=B.f.M(s,t)
return r===0?B.k.M(a,b):r},
$S:6}
A.hO.prototype={
$0(){var t=this.b
return t.w.cc(A.kF(this.a.a,B.a.gv(B.M)*t.a.b))},
$S:77}
A.hM.prototype={
$1(a){return this.a?a.b:a.a},
$S:1}
A.hN.prototype={
$1(a){var t=this.b
return this.a?new A.b(a.a,t):new A.b(t,a.b)},
$S:19}
A.hB.prototype={
$2(a,b){return J.eo(a.a)===J.eo(b.a)&&J.eo(a.b)===J.eo(b.b)},
$S:17}
A.hI.prototype={
$0(){return A.e([],u.s)},
$S:18}
A.hJ.prototype={
$1(a){var t,s,r,q,p,o
u.a.a(a)
t=A.aA(u.S)
for(s=J.N(a),r=s.gp(a),q=this.b,p=this.a.b;r.k();){o=r.gm()
t.n(0,q?p.h(0,o).r:p.h(0,o).x)}return t.a===s.gl(a)},
$S:78}
A.hG.prototype={
$2(a,b){var t=this.b,s=this.a.b,r=t?s.h(0,b).r:s.h(0,b).x
return t?s.h(0,a).bB(r,null):s.h(0,a).bB(null,r)},
$S:79}
A.hE.prototype={
$1(a){return this.a.w.cd(this.b,u.i.a(a),this.c)},
$S:13}
A.hF.prototype={
$1(a){return this.a.w.cd(this.b,u.i.a(a),this.c)},
$S:13}
A.hD.prototype={
$2(a,b){var t=u.i
t.a(a)
t.a(b)
t=this.a.w
return this.b<this.c?t.av(A.cY(a),A.cY(b)):t.av(A.cY(b),A.cY(a))},
$S:80}
A.hP.prototype={
cg(b2,b3,b4,b5,b6,b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=u.q
b1.a(b7)
b1.a(b8)
b1=b0.a
t=A.bX(b2,b3).aa(b0.gbV()*4+b1*2+2)
s=A.w(b7,u.z)
for(r=b8.length,q=0;q<b8.length;b8.length===r||(0,A.p)(b8),++q){p=b8[q]
if(!p.ao(t))o=!(isFinite(p.a)&&isFinite(p.b)&&isFinite(p.c)&&isFinite(p.d))
else o=!0
if(o)s.push(p)}n=new A.i2(b7,b8)
for(b1=A.aT([b1,b1/2,b1/4,Math.min(2,b1),0],u.V),b1=A.ck(b1,b1.r,b1.$ti.c),r=u.g,o=b0.d,m=A.u(s),l=m.i("m(1)"),m=m.i("a0<1,m>"),k=m.i("x.E"),j=b3.a,i=b2.a,h=j-i,g=b3.b,f=b2.b,e=g-f,e=h*h+e*e,h=b4.a,d=b4.b,c=b5.a,b=b5.b,a=b1.$ti.c;b1.k();){a0=b1.d
if(a0==null)a0=a.a(a0)
a1=Math.min(Math.sqrt(e)/3,Math.min(b6,Math.max(1,a0+1)))
a2=new A.b(i+h*a1,f+d*a1)
a3=new A.b(j+c*a1,g+b*a1)
if(!A.a2(A.e([b2,a2],r),s)||!A.a2(A.e([a3,b3],r),s))continue
a4=A.w(new A.a0(s,l.a(new A.i0(a0)),m),k)
a0=new A.hZ(b0,a2,a3,a4,n,a0,b4,b5)
a5=new A.c3(o)
a6=a0.$3(b9,a5,!0)
if(a6==null&&!b9.gt(b9)&&a5.b){a6=a0.$3(b9,new A.c3(o),!1)
if(a6==null)a6=a0.$3(A.bc(B.l),new A.c3(o),!0)}if(a6==null)continue
a0=A.e([b2],r)
B.a.u(a0,a6)
a0.push(b3)
a7=A.jD(a0)
a8=B.a.X(a7,new A.i1(t))
if(A.a2(a7,s))a0=a8||A.a2(a7,b8)
else a0=!1
if(a0){b1=a7.length<2?A.e([b2,b3],r):a7
a9=A.aL(b1,!1,u.H)
a9.$flags=3
return new A.a4(a9,!0)}}return new A.a4(A.ag(A.e([b2,b3],r),u.H),!1)},
gbV(){return Math.max(32,Math.max(this.a*2,this.b*3))},
gbQ(){var t=this,s=t.e
return s===$?t.e=new A.fN(t.c,t.b):s},
cW(c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=this,b9=null
u.q.a(c2)
u.cm.a(c3)
for(t=c2.length,s=0;s<c2.length;c2.length===t||(0,A.p)(c2),++s){r=new A.hY(c2[s])
if(r.$1(c0)||r.$1(c1))return b9}q=new A.hV(A.mu(new A.hU(b8,c4,c0,c1)),c0,c1)
t=A.e([],u.t)
r=c0.a
p=c1.a
if(r===p||c0.b===c1.b)t.push(A.e([c0,c1],u.g))
o=c0.b
n=u.g
t.push(A.e([c0,new A.b(p,o),c1],n))
m=c1.b
t.push(A.e([c0,new A.b(r,m),c1],n))
for(l=t.length,k=b8.c.a,j=b9,i=1/0,s=0;s<t.length;t.length===l||(0,A.p)(t),++s){h=A.jD(t[s])
if(h.length<2||!A.a2(h,c2))continue
g=new A.hW()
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
if(typeof e!=="number")return A.av(e)
c+=e}if(c===0)return h
a1=b+c+(f-2)*k
if(a1<i){i=a1
j=h}}g=new A.hX()
for(a2=Math.abs(r-p)+Math.abs(o-m)+2*k,t=b8.b,a3=p-r,a4=m-o,a5=i,a6=0;a6<=24;a6=a7)for(l=(a6&1)===1,a7=a6+1,k=(a7>>>1)*t,f=a6>0,s=0;s<2;++s){a8=B.O[s]
a9=a8?a4:a3
b0=k*(l?1:-1)
if(Math.abs(b0)>=Math.abs(a9)/2&&f)continue
e=a8?o:r
b1=e+a9/2+b0
h=A.jD(a8?A.e([c0,new A.b(r,b1),new A.b(p,b1),c1],n):A.e([c0,new A.b(b1,o),new A.b(b1,m),c1],n))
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
if(typeof d!=="number")return A.av(d)
c+=d;++a}a1=a2+c
if(c===0&&a1<=i)return h
if(a1<a5){a5=a1
j=h}}b2=b8.gbV()
b3=A.bX(c0,c1)
for(r=[b3.aa(b2),b3.aa(b2*4),null],p=b8.d,o=A.u(c2),n=o.i("q(1)"),o=o.i("M<1>"),m=o.i("i.E"),s=0;s<3;++s){b4=r[s]
if(c5.a<=0){c5.b=!0
return b9}l=b4==null
if(l)b5=c3.$0()
else b5=A.w(new A.M(c2,n.a(b4.gaS()),o),m)
b6=c4.bm(b4,t)
b7=b8.cX(c0,c1,b5,b6,c5,c6,j,l?c5.a:Math.max(1,B.c.V(p,4)),c7,b4,c8,a5)
if(b7!=null)return b7}return b9},
cX(d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=this,d5=null
u.q.a(d8)
u.f_.a(e2)
t=d6.a
s=d7.a
r=d4.bv(t,s,d8,e4?d9:d5,e5,!0)
q=d6.b
p=d7.b
o=d4.bv(q,p,d8,e4?d9:d5,e5,!1)
n=r.length
m=o.length
l=A.hR(o,q)*n+A.hR(r,t)
k=A.hR(o,p)*n+A.hR(r,s)
j=new A.hT(d4,s,p)
i=A.kM(d9,d4.gbQ())
s=u.h6
h=A.am(n,d5,!1,s)
g=new A.hS(n,o,r,A.am(m,d5,!1,s),d8,h,i,d6,d7)
s=n*m
p=s<=1048576
s=p?A.am(B.c.V(s,64)+1,d5,!1,u.ca):d5
p=p?d5:A.m3(u.S,u.fZ)
f=new A.iC(s,p)
e=l*3
d=j.$3(t,q,0)
t=new Float64Array(128)
q=new Float64Array(128)
c=new A.iA(t,q,new Float64Array(128))
c.c3(0,d,d,e)
f.bn(e,0,e)
t=s!=null
q=d4.c.a
b=0
for(;;){a=c.d>0
if(a){a0=b+1
a1=b<e3&&e0.a>0
b=a0}else a1=!1
if(!a1)break
A:{--e0.a
a2=c.dA(0)
if(!f.d9(a2))break A
a3=B.c.V(a2,3)
a4=B.c.U(a2,3)
if(a3===k){a5=A.e([d7],u.g)
for(a6=a2;a6!==e;){q=B.c.V(a6,192)
if(t){if(!(q>=0&&q<s.length))return A.a(s,q)
q=s[q]}else q=p.h(0,q)
a6=B.f.cj(q.b[B.c.U(a6,192)])
a7=B.c.V(a6,3)
q=r[B.c.U(a7,n)]
a=B.c.aq(a7,n)
if(!(a>=0&&a<m))return A.a(o,a)
B.a.n(a5,new A.b(q,o[a]))}t=u.gx
t=A.w(new A.S(a5,t),t.i("x.E"))
return t}a8=B.c.aq(a3,n)
a9=B.c.U(a3,n)
b0=f.c8(a2)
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
c2=b1}c3=c0?r[B.c.U(c2,n)]:r[a9]
if(c0){if(!(a8>=0&&a8<m))return A.a(o,a8)
c4=o[a8]}else{c5=B.c.aq(c2,n)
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
c5=B.c.V(c8,192)
if(t){if(!(c5>=0&&c5<s.length))return A.a(s,c5)
c9=s[c5]}else c9=p.h(0,c5)
if(c9!=null&&c9.c[B.c.U(c8,192)]!==0)continue B
d0=f.dt(c1,c0)
if(isNaN(d0)){d0=g.$2(c1,c0)
c5=f.bO(B.c.V(c1,64)).d
c6=B.c.U(c1,64)
d1=c0?0:1
d1=c6*2+d1
c5.$flags&2&&A.I(c5)
if(!(d1>=0&&d1<128))return A.a(c5,d1)
c5[d1]=d0}if(d0===1/0)continue B
c5=a&&a4!==c7?q:0
d2=b0+d0+c5
if(d2<f.c8(c8)){d3=j.$3(c3,c4,c7)
c5=d2+d3
if(c5>=e7)continue B
f.bn(c8,d2,a2)
c.c3(0,c5,d3,c8)}}}}$.dy=$.dy+(b+n+m)
if(a)e0.b=!0
return e2},
bv(a,a0,a1,a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={}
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
l=new A.hQ(b,s,r,m)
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
g+=2}e=A.jF(m,0,b.a)
B.h.a5(e)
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
d=c}}return A.jF(m,0,d)}}
A.i2.prototype={
$1(a){var t,s,r,q,p=A.e([],u.T)
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.p)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}for(t=this.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.p)(t),++r){q=t[r]
p.push(new A.m(q.a-a,q.b-a,q.c+a,q.d+a))}return p},
$S:81}
A.i0.prototype={
$1(a){return u.z.a(a).aa(this.a)},
$S:4}
A.hZ.prototype={
$3(a,b,c){var t=this,s=t.w
return t.a.cW(t.b,t.c,t.d,new A.i_(t.e,t.f),a,b,new A.b(-s.a,-s.b),c,t.r)},
$S:124}
A.i_.prototype={
$0(){return this.a.$1(this.b)},
$S:83}
A.i1.prototype={
$1(a){var t,s,r
u.H.a(a)
t=a.a
s=this.a
r=!1
if(t>=s.a)if(t<=s.c){t=a.b
t=t>=s.b&&t<=s.d}else t=r
else t=r
return t},
$S:2}
A.hY.prototype={
$1(a){var t=a.a,s=this.a,r=!1
if(t>s.a)if(t<s.c){t=a.b
t=t>s.b&&t<s.d}else t=r
else t=r
return t},
$S:2}
A.hU.prototype={
$0(){var t=this,s=t.a
return A.kM(t.b.bm(A.bX(t.c,t.d).aa(1),s.b),s.gbQ())},
$S:84}
A.hV.prototype={
$2(a,b){var t=a.b,s=b.b,r=this.a,q=this.b,p=this.c,o=a.a
if(t===s){s=b.a
p=r.bR().bc(!0,Math.min(o,s),Math.max(o,s),t,q,p)
t=p}else t=r.bR().bc(!1,Math.min(t,s),Math.max(t,s),o,q,p)
return t},
$S:8}
A.hW.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:8}
A.hX.prototype={
$2(a,b){return a.a*b.a+a.b*b.b},
$S:8}
A.hT.prototype={
$3(a,b,c){var t=Math.abs(a-this.b),s=Math.abs(b-this.c),r=t>0,q=!0
if(!(r&&s>0))if(!(r&&c===2)){r=s>0&&c===1
q=r}r=q?this.a.c.a:0
return t+s+r},
$S:85}
A.hS.prototype={
$2(a,b){var t,s,r,q,p,o,n=this,m=n.a,l=B.c.U(a,m),k=B.c.aq(a,m)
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
if(r==null){r=A.kD(n.e,t,!0)
B.a.j(m,k,r)
p=r}else p=r}else{m=n.f
if(!(l<m.length))return A.a(m,l)
r=m[l]
if(r==null){r=A.kD(n.e,t,!1)
B.a.j(m,l,r)
p=r}else p=r}for(m=p.length,o=0;o<m;o+=2){if(q>p[o]){r=o+1
if(!(r<m))return A.a(p,r)
r=s<p[r]}else r=!1
if(r)return 1/0}return q-s+n.r.bc(b,s,q,t,n.w,n.x)},
$S:86}
A.hQ.prototype={
$1(a){var t,s,r=this
if(a>=r.b&&a<=r.c){t=r.d
s=r.a.a++
t.$flags&2&&A.I(t)
if(!(s<t.length))return A.a(t,s)
t[s]=a}},
$S:38}
A.iC.prototype={
b_(a){var t=this.a
if(t!=null){if(!(a>=0&&a<t.length))return A.a(t,a)
t=t[a]}else t=this.b.h(0,a)
return t},
bO(a){var t,s=this.a
if(s!=null){if(!(a>=0&&a<s.length))return A.a(s,a)
t=s[a]
if(t==null){t=A.kS()
B.a.j(s,a,t)
s=t}else s=t}else s=this.b.ad(a,A.nY())
return s},
c8(a){var t=this.b_(B.c.V(a,192))
if(t==null)return 1/0
return t.a[B.c.U(a,192)]},
d9(a){var t,s=this.b_(B.c.V(a,192))
s.toString
t=B.c.U(a,192)
s=s.c
if(s[t]!==0)return!1
s.$flags&2&&A.I(s)
s[t]=1
return!0},
bn(a,b,c){var t=this.bO(B.c.V(a,192)),s=B.c.U(a,192),r=t.a
r.$flags&2&&A.I(r)
r[s]=b
r=t.b
r.$flags&2&&A.I(r)
r[s]=c},
dt(a,b){var t,s,r,q=this.b_(B.c.V(a,64))
if(q==null)return 0/0
t=q.d
s=B.c.U(a,64)
r=b?0:1
r=s*2+r
if(!(r>=0&&r<128))return A.a(t,r)
return t[r]}}
A.c4.prototype={}
A.iA.prototype={
c3(a,b,c,d){var t,s,r,q=this,p=q.d,o=q.a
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
for(;s>0;s=r){r=B.c.b6(s-1,1)
if(!q.b2(b,c,d,r))break
q.bL(r,s)}p=q.a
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
bL(a,b){var t,s=this.a,r=s.length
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
dA(a){var t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=j.length
if(0>=i)return A.a(j,0)
t=B.f.cj(j[0])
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
k.bL(m,n)}j=k.a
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
A.c3.prototype={}
A.d6.prototype={
cr(a,b){var t,s,r,q=this,p=u.Z,o=A.e([],p),n=A.e([],p),m=A.e([],p)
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
else B.a.n(m,t)}}p=new A.iq(a)
s=u.gN
r=s.a(p.$2(o,1))
q.b!==$&&A.k6()
q.b=r
r=s.a(p.$2(n,0))
q.c!==$&&A.k6()
q.c=r
p=s.a(p.$2(m,-1))
q.d!==$&&A.k6()
q.d=p},
bc(a,b,c,d,e,f){var t,s,r,q,p,o,n,m,l,k=this,j=new A.ip(k,a,b,c,d,e,f)
if(a){t=k.b
t===$&&A.em()
s=t}else{t=k.c
t===$&&A.em()
s=t}r=a?1:0
t=k.a.b
q=d+t
p=A.kN(s,r,d-t)
t=s.length
o=0
for(;;){if(p<t){n=p+r
if(!(n<t))return A.a(s,n)
n=s[n]<=q}else n=!1
if(!n)break
n=j.$2(s,p)
if(typeof n!=="number")return A.av(n)
o+=n
p+=4}if(a){t=k.c
t===$&&A.em()
m=t}else{t=k.b
t===$&&A.em()
m=t}l=a?0:1
p=A.kN(m,l,b)
t=m.length
for(;;){if(p<t){n=p+l
if(!(n<t))return A.a(m,n)
n=m[n]<c}else n=!1
if(!n)break
n=j.$2(m,p)
if(typeof n!=="number")return A.av(n)
o+=n
p+=4}p=0
for(;;){t=k.d
t===$&&A.em()
if(!(p<t.length))break
t=j.$2(t,p)
if(typeof t!=="number")return A.av(t)
o+=t
p+=4}return o}}
A.iq.prototype={
$2(a,b){var t,s,r,q
u.L.a(a)
if(b>=0)B.a.L(a,new A.ir(this.a,b))
t=a.length
s=new Float64Array(t*4)
for(t=this.a,r=0;r<a.length;++r){q=r*4
B.h.a0(s,q,q+4,t,a[r])}return s},
$S:87}
A.ir.prototype={
$2(a,b){var t,s,r,q,p
A.R(a)
A.R(b)
t=this.a
s=this.b
r=a+s
q=t.length
if(!(r>=0&&r<q))return A.a(t,r)
r=t[r]
s=b+s
if(!(s>=0&&s<q))return A.a(t,s)
p=B.f.M(r,t[s])
return p===0?a-b:p},
$S:22}
A.ip.prototype={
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
return p.a.a.cn(p.b,p.c,p.d,p.e,t,s,r,a[q],p.f,p.r)},
$S:88}
A.d0.prototype={
E(a,b){if(b==null)return!1
return b instanceof A.d0&&A.at(b)===A.at(this)&&b.a===this.a},
gD(a){return A.aE(A.at(this),this.a,B.b,B.b,B.b,B.b,B.b,B.b,B.b,B.b)},
Y(a){var t,s
if(a.d)return B.T.Y(a)
t=a.z
if(t==null)t=A.dx(a,a.a,!0,this.a)
s=a.Q
return new A.G(t,s==null?A.dx(a,a.b,!1,this.a):s)},
a7(a){var t,s
if(a.d)return B.T.a7(a)
t=this.Y(a)
s=A.e([t.a],u.g)
B.a.u(s,a.ax)
s.push(t.b)
return new A.a4(A.ag(s,u.H),!1)}}
A.jn.prototype={
$1(a){var t,s,r,q
A.iH(a)
t=null
try{s=u.f.a(B.G.de(A.v(a.data),null))
t=A.nC(s)}catch(q){r=A.k7(q)
t=A.al(["error",J.b_(r)],u.N,u.X)}A.iH(v.G.self).postMessage(B.G.dh(t,null))},
$S:89}
A.d5.prototype={}
A.iJ.prototype={
$1(a){return A.al(["leafColumns",a.ge_()],u.N,u.X)},
$S:90}
A.iK.prototype={
$1(a){return new A.bm(A.R(u.G.a(a).h(0,"leafColumns")))},
$S:91}
A.iL.prototype={
$1(a){return A.al(["sweeps",a.gdV(),"refinementBudget",a.gdU(),"maxDummyNodes",a.ge3(),"ranking",A.km(a.gea()),"fixedRanks",a.gdW()],u.N,u.X)},
$S:92}
A.iW.prototype={
$1(a){var t,s
u.G.a(a)
t=A.R(a.h(0,"sweeps"))
s=A.R(a.h(0,"refinementBudget"))
return new A.aJ(t,A.R(a.h(0,"maxDummyNodes")),s,A.bO(B.ai,A.v(a.h(0,"ranking")),u.e4),u.f.a(a.h(0,"fixedRanks")).T(0,u.N,u.S))},
$S:93}
A.iY.prototype={
$1(a){return A.k(u.N,u.X)},
$S:94}
A.iZ.prototype={
$1(a){u.G.a(a)
return B.Y},
$S:95}
A.j_.prototype={
$1(a){return A.al(["startAngle",a.gdN()],u.N,u.X)},
$S:96}
A.j0.prototype={
$1(a){return new A.be(A.a7(u.G.a(a).h(0,"startAngle")))},
$S:97}
A.j1.prototype={
$1(a){return A.al(["iterations",a.gdZ(),"idealLength",a.gdX(),"theta",a.geb()],u.N,u.X)},
$S:98}
A.j2.prototype={
$1(a){u.G.a(a)
return new A.b6(A.R(a.h(0,"iterations")),A.a7(a.h(0,"idealLength")),A.a7(a.h(0,"theta")))},
$S:99}
A.j3.prototype={
$1(a){var t,s,r,q,p,o=A.e([],u.bj)
for(t=a.ge2(),s=t.length,r=u.s,q=0;q<s;++q){p=t[q]
o.push(A.e([p.a,p.b],r))}return A.al(["marriages",o,"spouseSpacing",a.gdM()],u.N,u.X)},
$S:100}
A.iM.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k
u.G.a(a)
t=A.e([],u.eZ)
for(s=u.j,s=J.aZ(s.a(a.h(0,"marriages")),s),r=s.$ti,s=new A.J(s,s.gl(0),r.i("J<t.E>")),r=r.i("t.E");s.k();){q=s.d
if(q==null)q=r.a(q)
p=J.Y(q)
o=p.gl(q)===2
n=null
if(o){m=p.h(q,0)
A.v(m)
l=p.h(q,1)
A.v(l)
n=l
k=m}else k=null
if(!o)throw A.h(A.aN("Pattern matching error"))
t.push(new A.G(k,n))}return new A.b8(t,A.a7(a.h(0,"spouseSpacing")))},
$S:101}
A.iN.prototype={
$1(a){return A.al(["inner",A.dv(a.gdY()),"outer",A.dv(a.ge6()),"padding",a.ge7()],u.N,u.X)},
$S:102}
A.iO.prototype={
$1(a){var t,s,r
u.G.a(a)
t=u.f
s=u.N
r=u.X
return new A.b9(A.cs(t.a(a.h(0,"inner")).T(0,s,r)),A.cs(t.a(a.h(0,"outer")).T(0,s,r)),A.a7(a.h(0,"padding")))},
$S:103}
A.iP.prototype={
$1(a){return A.al(["base",A.dv(a.gb8())],u.N,u.X)},
$S:104}
A.iQ.prototype={
$1(a){return new A.bl(u.dU.a(A.cs(u.f.a(u.G.a(a).h(0,"base")).T(0,u.N,u.X))))},
$S:105}
A.iR.prototype={
$1(a){return A.al(["base",A.dv(a.gb8()),"mainAxis",a.ge0(),"crossAxis",a.gdT()],u.N,u.X)},
$S:106}
A.iS.prototype={
$1(a){u.G.a(a)
return new A.bf(A.cs(u.f.a(a.h(0,"base")).T(0,u.N,u.X)),A.bE(a.h(0,"mainAxis")),A.bE(a.h(0,"crossAxis")))},
$S:107}
A.iT.prototype={
$1(a){return A.al(["base",A.dv(a.gb8()),"pinned",A.dw(a.gba().ge8(),A.lj(),u.H),"alignments",A.l2(a.gba().gdQ()),"ordering",A.l2(a.gba().ge5()),"gap",a.gba().gdJ()],u.N,u.X)},
$S:108}
A.iU.prototype={
$1(a){var t,s,r,q,p,o,n,m
u.G.a(a)
t=u.N
s=A.cs(u.f.a(a.h(0,"base")).T(0,t,u.X))
r=u.H
q=A.dt(a.h(0,"pinned"),A.lg(),r)
p=A.l3(a.h(0,"alignments"))
o=A.l3(a.h(0,"ordering"))
n=A.a7(a.h(0,"gap"))
m=u.w
return new A.b3(s,new A.h2(A.br(q,t,r),A.ag(p,m),A.ag(o,m),n))},
$S:109}
A.iV.prototype={
$1(a){return A.al(["base",A.dv(a.gb8()),"clearance",a.gdS(),"portSpacing",a.ge9(),"margin",a.ge1()],u.N,u.X)},
$S:110}
A.iX.prototype={
$1(a){u.G.a(a)
return new A.bg(A.cs(u.f.a(a.h(0,"base")).T(0,u.N,u.X)),A.a7(a.h(0,"clearance")),A.a7(a.h(0,"portSpacing")),A.a7(a.h(0,"margin")))},
$S:111}
A.h3.prototype={
$1(a){var t=A.el(a)
return new A.aj(t.a,t.b)},
$S:112}
A.i7.prototype={
$1(a){return a==null?null:A.el(a)},
$S:113}
A.i5.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
u.f.a(a)
t=A.du(a.h(0,"source"))
s=A.du(a.h(0,"target"))
r=A.bO(B.y,A.v(a.h(0,"orientation")),u.Q)
q=A.bE(a.h(0,"selfLoop"))
p=A.bE(a.h(0,"feedback"))
o=A.R(a.h(0,"parallelIndex"))
n=A.R(a.h(0,"sourceIndex"))
m=A.R(a.h(0,"sourceCount"))
l=A.R(a.h(0,"targetIndex"))
k=A.R(a.h(0,"targetCount"))
j=this.a
i=j.$1(a.h(0,"sourcePort"))
j=j.$1(a.h(0,"targetPort"))
h=this.b
g=A.R(a.h(0,"obstacles"))
if(!(g>=0&&g<h.length))return A.a(h,g)
g=h[g]
h=A.e([],u.t)
for(f=J.C(u.j.a(a.h(0,"occupiedRoutes")));f.k();)h.push(A.k0(f.gm()))
return new A.a9(t,s,r,q,p,o,n,m,l,k,i,j,g,h,A.k0(a.h(0,"waypoints")))},
$S:114}
A.i6.prototype={
$1(a){u.M.a(a)
return A.al(["points",A.jg(a.a),"avoidedObstacles",a.b],u.N,u.K)},
$S:115};(function aliases(){var t=J.bu.prototype
t.co=t.q
t=A.t.prototype
t.bq=t.a0
t=A.bs.prototype
t.bp=t.ah})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._instance_1i,r=hunkHelpers._static_1,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers.installStaticTearOff
t(J,"n5","m9",26)
t(A,"ns","mg",26)
s(A.aG.prototype,"gbb","B",36)
s(A.bB.prototype,"gbb","B",36)
r(A,"nv","mX",34)
r(A,"le","mt",117)
q(A.m.prototype,"gaS","ao",10)
q(A.dX.prototype,"gdu","cb",12)
s(A.aC.prototype,"gb7","n",72)
p(A,"nY","mF",118)
o(A,"ln",2,null,["$1$2","$2"],["lp",function(a,b){return A.lp(a,b,u.o)}],24,0)
o(A,"lm",2,null,["$1$2","$2"],["lo",function(a,b){return A.lo(a,b,u.o)}],24,0)
r(A,"lj","nz",120)
r(A,"lg","el",121)
r(A,"li","jg",122)
r(A,"nF","nA",123)
r(A,"lh","du",82)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.n,null)
r(A.n,[A.jI,J.dR,A.cX,J.bI,A.i,A.cy,A.ao,A.F,A.X,A.i9,A.J,A.cN,A.aa,A.cZ,A.cF,A.ay,A.U,A.aW,A.ch,A.cz,A.c0,A.bi,A.il,A.ha,A.h5,A.aK,A.af,A.aq,A.iu,A.iF,A.aM,A.ef,A.iD,A.aO,A.da,A.ei,A.ak,A.t,A.dd,A.dp,A.db,A.ej,A.dG,A.dI,A.iy,A.ed,A.d_,A.is,A.cH,A.A,A.bV,A.cj,A.b,A.aj,A.m,A.dX,A.bT,A.ap,A.bJ,A.h2,A.fo,A.d4,A.hj,A.fO,A.Q,A.a3,A.f6,A.ep,A.cw,A.dD,A.bs,A.a9,A.a4,A.dM,A.dL,A.fN,A.cW,A.hz,A.by,A.hA,A.hP,A.iC,A.c4,A.iA,A.c3,A.d6,A.d5])
r(J.dR,[J.dU,J.cI,J.cK,J.ce,J.cf,J.bQ,J.bR])
r(J.cK,[J.bu,J.D,A.bU,A.cR])
r(J.bu,[J.e4,J.bA,J.ba])
s(J.dS,A.cX)
s(J.fI,J.D)
r(J.bQ,[J.cd,J.cJ])
r(A.i,[A.bC,A.r,A.ar,A.M,A.bj,A.bP,A.c_,A.aH])
r(A.bC,[A.bK,A.dr])
s(A.d7,A.bK)
s(A.d3,A.dr)
r(A.ao,[A.dF,A.eS,A.dP,A.dE,A.ea,A.jj,A.jl,A.it,A.h8,A.iw,A.jr,A.js,A.ja,A.jb,A.jc,A.j8,A.jp,A.jq,A.fi,A.eV,A.f0,A.eW,A.eZ,A.f_,A.eY,A.fn,A.hk,A.fs,A.fA,A.fB,A.fC,A.fD,A.fE,A.fF,A.fT,A.fU,A.fV,A.fY,A.fW,A.fX,A.h0,A.h1,A.h_,A.hp,A.hn,A.hv,A.hw,A.hy,A.ia,A.ib,A.id,A.ie,A.ih,A.ii,A.ik,A.f7,A.f8,A.f9,A.fg,A.fh,A.fd,A.fc,A.fe,A.ff,A.jy,A.jz,A.jA,A.jB,A.eH,A.eM,A.eR,A.eI,A.eK,A.eN,A.eO,A.eL,A.eG,A.eP,A.ez,A.eD,A.eE,A.eA,A.eC,A.eB,A.eu,A.er,A.ev,A.et,A.f5,A.f2,A.jt,A.ju,A.jv,A.jx,A.ft,A.fu,A.fw,A.fx,A.hf,A.hg,A.hc,A.hh,A.hl,A.hm,A.i3,A.hM,A.hN,A.hJ,A.hE,A.hF,A.i2,A.i0,A.hZ,A.i1,A.hY,A.hT,A.hQ,A.jn,A.iJ,A.iK,A.iL,A.iW,A.iY,A.iZ,A.j_,A.j0,A.j1,A.j2,A.j3,A.iM,A.iN,A.iO,A.iP,A.iQ,A.iR,A.iS,A.iT,A.iU,A.iV,A.iX,A.h3,A.i7,A.i5,A.i6])
r(A.dF,[A.io,A.eT,A.fJ,A.jk,A.h6,A.h9,A.iz,A.jd,A.j7,A.j5,A.h4,A.eU,A.fj,A.fl,A.fm,A.fk,A.fq,A.fr,A.fz,A.fQ,A.fS,A.fZ,A.fR,A.ho,A.hq,A.hs,A.ht,A.hu,A.ic,A.ij,A.ig,A.fa,A.fb,A.eQ,A.eJ,A.eF,A.ew,A.ex,A.es,A.ey,A.f4,A.jw,A.fv,A.fy,A.hd,A.hb,A.hi,A.hK,A.hL,A.hB,A.hG,A.hD,A.hV,A.hW,A.hX,A.hS,A.iq,A.ir,A.ip])
s(A.b0,A.d3)
r(A.F,[A.bL,A.bb,A.d9,A.eg])
r(A.X,[A.bS,A.d1,A.dV,A.ec,A.e7,A.ee,A.cL,A.dB,A.aQ,A.d2,A.eb,A.ci,A.dH])
r(A.r,[A.x,A.bN,A.L,A.E,A.z,A.bZ,A.dc])
r(A.x,[A.a5,A.a0,A.S,A.cM,A.eh,A.d8])
s(A.b4,A.ar)
s(A.cc,A.bj)
s(A.cb,A.bP)
r(A.aW,[A.c2,A.cl])
r(A.c2,[A.G,A.di])
s(A.cm,A.cl)
s(A.co,A.ch)
s(A.bY,A.co)
s(A.cA,A.bY)
s(A.ax,A.cz)
r(A.bi,[A.cB,A.dj,A.dq])
s(A.cC,A.cB)
s(A.aS,A.dP)
s(A.cT,A.d1)
r(A.ea,[A.e9,A.ca])
r(A.cR,[A.dY,A.ah])
r(A.ah,[A.de,A.dg])
s(A.df,A.de)
s(A.bw,A.df)
s(A.dh,A.dg)
s(A.cQ,A.dh)
r(A.bw,[A.dZ,A.cO])
r(A.cQ,[A.e_,A.cP,A.e0,A.e1,A.e2,A.cS,A.e3])
s(A.cn,A.ee)
s(A.aG,A.dj)
s(A.bB,A.dq)
s(A.dW,A.cL)
s(A.fK,A.dG)
r(A.dI,[A.fM,A.fL])
s(A.ix,A.iy)
r(A.aQ,[A.cV,A.dN])
r(A.dE,[A.j6,A.eX,A.fp,A.fP,A.hr,A.i4,A.f1,A.f3,A.he,A.hO,A.hI,A.i_,A.hU])
r(A.ed,[A.aR,A.bv,A.bM,A.bt,A.bd])
r(A.ap,[A.b1,A.b3,A.b6,A.b8,A.b9,A.aJ,A.be,A.bf,A.bg,A.bl,A.bm])
r(A.bs,[A.cD,A.bW,A.cU,A.d0])
s(A.aC,A.t)
t(A.dr,A.t)
t(A.de,A.t)
t(A.df,A.U)
t(A.dg,A.t)
t(A.dh,A.U)
t(A.co,A.dp)
t(A.dq,A.ej)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",f:"double",ac:"num",d:"String",q:"bool",bV:"Null",l:"List",n:"Object",o:"Map",Z:"JSObject"},mangledNames:{},types:["q(d)","f(b)","q(b)","f(m)","m(m)","q(f)","c(d,d)","q(Q)","f(b,b)","d(Q)","q(m)","q(a3)","f(d)","f(l<b>)","b()","d(d)","c(Q)","q(b,b)","l<d>()","b(b)","c(f,f)","A<d,b>(d,b)","c(c,c)","f(f,b)","0^(0^,0^)<ac>","q(bJ)","c(@,@)","c(c,Q)","f(f,aj)","A<@,@>(d,l<Q>)","m(m,m)","b(f,f)","~(n?,n?)","q(l<b>)","@(@)","q(A<d,m>)","q(n?)","f(+(b,b))","~(f)","@(d)","f(f,d)","c(o<d,c>)","q(f,f,f,f)","q(+(c,c))","c(c,d)","~(@,@)","f(bh<d>)","A<d,f>(d,f)","f(ac,f)","@(@,d)","d(a3)","c(a3)","l<b>(l<b>)","c(a3,a3)","bT(d?)","l<a3>()","m(a3)","q(A<d,b>)","A<d,m>(d,m)","c(m,m)","cw?(f,o<d,l<b>>)","Q(Q)","c(A<d,m>,A<d,m>)","b(c)","f(c)","b(b,f)","m(o<d,b>)","l<d>(d)","b(d,b)","~(q,f,f,f)","c(+(f,f),+(f,f))","~()","~(n?)","o<d,a9>()","b(b,b)","f()","q(d,f)","l<c>()","q(l<d>)","a9(d,d)","f(l<b>,l<b>)","l<m>(f)","m(n?)","l<m>()","d6()","f(f,f,c)","f(c,q)","b5(l<c>,c)","f(b5,c)","bV(Z)","o<d,n?>(bm)","bm(o<d,n?>)","o<d,n?>(aJ)","aJ(o<d,n?>)","o<d,n?>(b1)","b1(o<d,n?>)","o<d,n?>(be)","be(o<d,n?>)","o<d,n?>(b6)","b6(o<d,n?>)","o<d,n?>(b8)","b8(o<d,n?>)","o<d,n?>(b9)","b9(o<d,n?>)","o<d,n?>(bl)","bl(o<d,n?>)","o<d,n?>(bf)","bf(o<d,n?>)","o<d,n?>(b3)","b3(o<d,n?>)","o<d,n?>(bg)","bg(o<d,n?>)","aj(n?)","b?(n?)","a9(n?)","o<d,n>(a4)","c(Q,Q)","c(c)","c4()","m(d)","l<f>(b)","b(n?)","l<l<f>>(l<b>)","l<f>(m)","l<b>?(aC,c3,q)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.G&&a.b(c.a)&&b.b(c.b),"2;forward,levels":(a,b)=>c=>c instanceof A.di&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cm&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.mN(v.typeUniverse,JSON.parse('{"ba":"bu","e4":"bu","bA":"bu","o4":"bU","dU":{"q":[],"P":[]},"cI":{"P":[]},"cK":{"Z":[]},"bu":{"Z":[]},"D":{"l":["1"],"r":["1"],"Z":[],"i":["1"],"ae":["1"]},"dS":{"cX":[]},"fI":{"D":["1"],"l":["1"],"r":["1"],"Z":[],"i":["1"],"ae":["1"]},"bI":{"K":["1"]},"bQ":{"f":[],"ac":[],"b2":["ac"]},"cd":{"f":[],"c":[],"ac":[],"b2":["ac"],"P":[]},"cJ":{"f":[],"ac":[],"b2":["ac"],"P":[]},"bR":{"d":[],"b2":["d"],"ae":["@"],"P":[]},"bC":{"i":["2"]},"cy":{"K":["2"]},"bK":{"bC":["1","2"],"i":["2"],"i.E":"2"},"d7":{"bK":["1","2"],"bC":["1","2"],"r":["2"],"i":["2"],"i.E":"2"},"d3":{"t":["2"],"l":["2"],"bC":["1","2"],"r":["2"],"i":["2"]},"b0":{"d3":["1","2"],"t":["2"],"l":["2"],"bC":["1","2"],"r":["2"],"i":["2"],"t.E":"2","i.E":"2"},"bL":{"F":["3","4"],"o":["3","4"],"F.K":"3","F.V":"4"},"bS":{"X":[]},"r":{"i":["1"]},"x":{"r":["1"],"i":["1"]},"a5":{"x":["1"],"r":["1"],"i":["1"],"x.E":"1","i.E":"1"},"J":{"K":["1"]},"ar":{"i":["2"],"i.E":"2"},"b4":{"ar":["1","2"],"r":["2"],"i":["2"],"i.E":"2"},"cN":{"K":["2"]},"a0":{"x":["2"],"r":["2"],"i":["2"],"x.E":"2","i.E":"2"},"M":{"i":["1"],"i.E":"1"},"aa":{"K":["1"]},"bj":{"i":["1"],"i.E":"1"},"cc":{"bj":["1"],"r":["1"],"i":["1"],"i.E":"1"},"cZ":{"K":["1"]},"bN":{"r":["1"],"i":["1"],"i.E":"1"},"cF":{"K":["1"]},"bP":{"i":["+(c,1)"],"i.E":"+(c,1)"},"cb":{"bP":["1"],"r":["+(c,1)"],"i":["+(c,1)"],"i.E":"+(c,1)"},"ay":{"K":["+(c,1)"]},"S":{"x":["1"],"r":["1"],"i":["1"],"x.E":"1","i.E":"1"},"G":{"c2":[],"aW":[]},"di":{"c2":[],"aW":[]},"cm":{"cl":[],"aW":[]},"cA":{"bY":["1","2"],"co":["1","2"],"ch":["1","2"],"dp":["1","2"],"o":["1","2"]},"cz":{"o":["1","2"]},"ax":{"cz":["1","2"],"o":["1","2"]},"c_":{"i":["1"],"i.E":"1"},"c0":{"K":["1"]},"cB":{"bi":["1"],"bh":["1"],"r":["1"],"i":["1"]},"cC":{"cB":["1"],"bi":["1"],"bh":["1"],"r":["1"],"i":["1"]},"dP":{"ao":[],"b7":[]},"aS":{"ao":[],"b7":[]},"cT":{"X":[]},"dV":{"X":[]},"ec":{"X":[]},"ao":{"b7":[]},"dE":{"ao":[],"b7":[]},"dF":{"ao":[],"b7":[]},"ea":{"ao":[],"b7":[]},"e9":{"ao":[],"b7":[]},"ca":{"ao":[],"b7":[]},"e7":{"X":[]},"bb":{"F":["1","2"],"ku":["1","2"],"o":["1","2"],"F.K":"1","F.V":"2"},"L":{"r":["1"],"i":["1"],"i.E":"1"},"aK":{"K":["1"]},"E":{"r":["1"],"i":["1"],"i.E":"1"},"af":{"K":["1"]},"z":{"r":["A<1,2>"],"i":["A<1,2>"],"i.E":"A<1,2>"},"aq":{"K":["A<1,2>"]},"c2":{"aW":[]},"cl":{"aW":[]},"bU":{"Z":[],"P":[]},"cR":{"Z":[]},"dY":{"Z":[],"P":[]},"ah":{"az":["1"],"Z":[],"ae":["1"]},"bw":{"t":["f"],"ah":["f"],"l":["f"],"az":["f"],"r":["f"],"Z":[],"ae":["f"],"i":["f"],"U":["f"]},"cQ":{"t":["c"],"ah":["c"],"l":["c"],"az":["c"],"r":["c"],"Z":[],"ae":["c"],"i":["c"],"U":["c"]},"dZ":{"bw":[],"t":["f"],"ah":["f"],"l":["f"],"az":["f"],"r":["f"],"Z":[],"ae":["f"],"i":["f"],"U":["f"],"P":[],"t.E":"f","U.E":"f"},"cO":{"bw":[],"b5":[],"t":["f"],"ah":["f"],"l":["f"],"az":["f"],"r":["f"],"Z":[],"ae":["f"],"i":["f"],"U":["f"],"P":[],"t.E":"f","U.E":"f"},"e_":{"t":["c"],"ah":["c"],"l":["c"],"az":["c"],"r":["c"],"Z":[],"ae":["c"],"i":["c"],"U":["c"],"P":[],"t.E":"c","U.E":"c"},"cP":{"dQ":[],"t":["c"],"ah":["c"],"l":["c"],"az":["c"],"r":["c"],"Z":[],"ae":["c"],"i":["c"],"U":["c"],"P":[],"t.E":"c","U.E":"c"},"e0":{"t":["c"],"ah":["c"],"l":["c"],"az":["c"],"r":["c"],"Z":[],"ae":["c"],"i":["c"],"U":["c"],"P":[],"t.E":"c","U.E":"c"},"e1":{"t":["c"],"ah":["c"],"l":["c"],"az":["c"],"r":["c"],"Z":[],"ae":["c"],"i":["c"],"U":["c"],"P":[],"t.E":"c","U.E":"c"},"e2":{"t":["c"],"ah":["c"],"l":["c"],"az":["c"],"r":["c"],"Z":[],"ae":["c"],"i":["c"],"U":["c"],"P":[],"t.E":"c","U.E":"c"},"cS":{"t":["c"],"ah":["c"],"l":["c"],"az":["c"],"r":["c"],"Z":[],"ae":["c"],"i":["c"],"U":["c"],"P":[],"t.E":"c","U.E":"c"},"e3":{"jO":[],"t":["c"],"ah":["c"],"l":["c"],"az":["c"],"r":["c"],"Z":[],"ae":["c"],"i":["c"],"U":["c"],"P":[],"t.E":"c","U.E":"c"},"ee":{"X":[]},"cn":{"X":[]},"aO":{"K":["1"]},"aH":{"i":["1"],"i.E":"1"},"d9":{"F":["1","2"],"m2":["1","2"],"o":["1","2"],"F.K":"1","F.V":"2"},"bZ":{"r":["1"],"i":["1"],"i.E":"1"},"da":{"K":["1"]},"aG":{"bi":["1"],"kw":["1"],"bh":["1"],"r":["1"],"i":["1"]},"ak":{"K":["1"]},"t":{"l":["1"],"r":["1"],"i":["1"]},"F":{"o":["1","2"]},"dc":{"r":["2"],"i":["2"],"i.E":"2"},"dd":{"K":["2"]},"ch":{"o":["1","2"]},"bY":{"co":["1","2"],"ch":["1","2"],"dp":["1","2"],"o":["1","2"]},"cM":{"x":["1"],"r":["1"],"i":["1"],"x.E":"1","i.E":"1"},"db":{"K":["1"]},"bi":{"bh":["1"],"r":["1"],"i":["1"]},"dj":{"bi":["1"],"bh":["1"],"r":["1"],"i":["1"]},"bB":{"bi":["1"],"ej":["1"],"bh":["1"],"r":["1"],"i":["1"]},"eg":{"F":["d","@"],"o":["d","@"],"F.K":"d","F.V":"@"},"eh":{"x":["d"],"r":["d"],"i":["d"],"x.E":"d","i.E":"d"},"cL":{"X":[]},"dW":{"X":[]},"f":{"ac":[],"b2":["ac"]},"c":{"ac":[],"b2":["ac"]},"l":{"r":["1"],"i":["1"]},"ac":{"b2":["ac"]},"bh":{"r":["1"],"i":["1"]},"d":{"b2":["d"]},"ed":{"cG":[]},"dB":{"X":[]},"d1":{"X":[]},"aQ":{"X":[]},"cV":{"X":[]},"dN":{"X":[]},"d2":{"X":[]},"eb":{"X":[]},"ci":{"X":[]},"dH":{"X":[]},"d_":{"X":[]},"d8":{"x":["1"],"r":["1"],"i":["1"],"x.E":"1","i.E":"1"},"cj":{"mp":[]},"aR":{"cG":[]},"bv":{"cG":[]},"b1":{"ap":[]},"bM":{"cG":[]},"b3":{"ap":[]},"b6":{"ap":[]},"b8":{"ap":[]},"b9":{"ap":[]},"bt":{"cG":[]},"aJ":{"ap":[]},"be":{"ap":[]},"bf":{"ap":[]},"bg":{"ap":[]},"bl":{"ap":[]},"bm":{"ap":[]},"cD":{"bs":[]},"bd":{"cG":[]},"aC":{"t":["l<b>"],"l":["l<b>"],"r":["l<b>"],"i":["l<b>"],"t.E":"l<b>"},"bW":{"bs":[]},"cU":{"bs":[]},"d0":{"bs":[]},"m5":{"l":["c"],"r":["c"],"i":["c"]},"jO":{"l":["c"],"r":["c"],"i":["c"]},"ms":{"l":["c"],"r":["c"],"i":["c"]},"m4":{"l":["c"],"r":["c"],"i":["c"]},"mq":{"l":["c"],"r":["c"],"i":["c"]},"dQ":{"l":["c"],"r":["c"],"i":["c"]},"mr":{"l":["c"],"r":["c"],"i":["c"]},"m1":{"l":["f"],"r":["f"],"i":["f"]},"b5":{"l":["f"],"r":["f"],"i":["f"]}}'))
A.mM(v.typeUniverse,JSON.parse('{"dr":2,"ah":1,"dj":1,"dq":1,"dG":2,"dI":2}'))
var u=(function rtii(){var t=A.W
return{w:t("bJ"),J:t("b2<@>"),ac:t("bM"),p:t("Q"),R:t("a3"),M:t("a4"),k:t("a9"),O:t("r<@>"),bU:t("X"),gN:t("b5"),_:t("b7"),Q:t("aR"),cC:t("dM"),bL:t("aS<f>"),ad:t("aS<c>"),B:t("i<l<b>>"),gr:t("i<b>"),fA:t("i<m>"),bM:t("i<f>"),hf:t("i<@>"),hb:t("i<c>"),fW:t("D<bJ>"),b:t("D<Q>"),D:t("D<a3>"),r:t("D<dQ>"),t:t("D<l<b>>"),fn:t("D<l<m>>"),bj:t("D<l<d>>"),gy:t("D<l<f>>"),d2:t("D<A<d,b>>"),e3:t("D<n>"),g:t("D<b>"),gR:t("D<+(l<b>,f)>"),eZ:t("D<+(d,d)>"),aK:t("D<+(d,c)>"),fD:t("D<+(f,f)>"),ce:t("D<+(c,c)>"),cb:t("D<+(d,d,f)>"),T:t("D<m>"),U:t("D<by>"),s:t("D<d>"),gf:t("D<d4>"),n:t("D<f>"),gn:t("D<@>"),Z:t("D<c>"),aP:t("ae<@>"),v:t("cI"),m:t("Z"),cj:t("ba"),aU:t("az<@>"),e4:t("bt"),dU:t("aJ"),e2:t("bT"),ej:t("bv"),ha:t("cM<d>"),c:t("l<Q>"),a1:t("l<a3>"),f0:t("l<dQ>"),u:t("l<l<b>>"),fN:t("l<A<d,b>>"),i:t("l<b>"),q:t("l<m>"),cm:t("l<m>()"),a:t("l<d>"),j:t("l<@>"),L:t("l<c>"),d:t("A<d,b>"),l:t("A<d,m>"),fm:t("A<d,f>"),bz:t("A<@,@>"),x:t("o<d,a9>"),W:t("o<d,b>"),E:t("o<d,m>"),a0:t("o<d,f>"),g6:t("o<d,c>"),f:t("o<@,@>"),by:t("o<d,l<b>>"),G:t("o<d,n?>"),d4:t("bw"),P:t("bV"),K:t("n"),H:t("b"),h:t("bW"),dg:t("bd"),gT:t("o5"),bQ:t("+()"),F:t("+(b,b)"),b7:t("+(m,aR)"),d6:t("+(m,m)"),fz:t("+(d,d)"),a6:t("+(f,f)"),dL:t("+(c,c)"),cu:t("+(m,b,c)"),z:t("m"),gx:t("S<b>"),bJ:t("S<d>"),C:t("bh<d>"),Y:t("aj"),N:t("d"),dm:t("P"),ak:t("bA"),am:t("bB<d>"),fZ:t("c4"),cA:t("aH<l<b>>"),d9:t("aH<+(b5,c)>"),bn:t("aH<+(c,c)>"),y:t("q"),ai:t("q(l<b>)"),V:t("f"),A:t("@"),S:t("c"),d1:t("a4?"),h6:t("b5?"),eH:t("kn<bV>?"),an:t("Z?"),fO:t("l<l<b>>?"),f_:t("l<b>?"),bE:t("l<@>?"),eg:t("l<c>?"),a7:t("o<d,aj>?"),X:t("n?"),I:t("d?"),e:t("ei?"),ca:t("c4?"),fQ:t("q?"),cD:t("f?"),gs:t("c?"),cg:t("ac?"),o:t("ac"),fH:t("~(d,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a8=J.dR.prototype
B.a=J.D.prototype
B.c=J.cd.prototype
B.f=J.bQ.prototype
B.k=J.bR.prototype
B.a9=J.ba.prototype
B.aa=J.cK.prototype
B.h=A.cO.prototype
B.z=A.cP.prototype
B.U=J.e4.prototype
B.C=J.bA.prototype
B.p=new A.aS(A.lm(),u.bL)
B.X=new A.aS(A.lm(),u.ad)
B.o=new A.aS(A.ln(),u.bL)
B.D=new A.aS(A.ln(),u.ad)
B.Y=new A.b1()
B.Z=new A.cF(A.W("cF<0&>"))
B.E=function getTagFallback(o) {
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
B.F=function(hooks) { return hooks; }

B.G=new A.fK()
B.b=new A.i9()
B.t=new A.bM(0,"horizontal")
B.a6=new A.cH("Point is not finite")
B.a7=new A.cH("Invalid rectangle")
B.d=new A.aR(0,"topToBottom")
B.H=new A.aR(1,"leftToRight")
B.e=new A.aR(2,"bottomToTop")
B.w=new A.aR(3,"rightToLeft")
B.ab=new A.fL(null)
B.ac=new A.fM(null)
B.I=new A.bt(0,"sources")
B.J=new A.bt(1,"sinks")
B.K=new A.bt(2,"compact")
B.r={}
B.ao=new A.ax(B.r,[],A.W("ax<d,c>"))
B.ad=new A.aJ(4,1e4,2e4,B.K,B.ao)
B.ag=new A.bv(0.5,1,"center")
B.ae=new A.bv(0,0,"start")
B.af=new A.bv(1,2,"end")
B.ah=t([B.ae,B.ag,B.af],A.W("D<bv>"))
B.a5=new A.bM(1,"vertical")
B.L=t([B.t,B.a5],A.W("D<bM>"))
B.M=t([0.5,1,1.5,2,3,4],u.n)
B.V=new A.bd(0,"left")
B.u=new A.bd(1,"right")
B.W=new A.bd(2,"top")
B.B=new A.bd(3,"bottom")
B.N=t([B.V,B.u,B.W,B.B],A.W("D<bd>"))
B.ai=t([B.I,B.J,B.K],A.W("D<bt>"))
B.aC=t([],u.b)
B.q=t([],u.D)
B.aj=t([],u.r)
B.l=t([],u.t)
B.i=t([],u.g)
B.x=t([],u.T)
B.m=t([],u.s)
B.ak=t(["Spouse groups introduce feedback ancestry between groups."],u.s)
B.O=t([!0,!1],A.W("D<q>"))
B.y=t([B.d,B.H,B.e,B.w],A.W("D<aR>"))
B.al=t([1,1.15,1.35,1/0],u.n)
B.am=new A.ax(B.r,[],A.W("ax<d,a4>"))
B.an=new A.ax(B.r,[],A.W("ax<d,b>"))
B.j=new A.ax(B.r,[],A.W("ax<d,m>"))
B.A=new A.b(0,0)
B.P=new A.b(0,1)
B.Q=new A.b(0,-1)
B.R=new A.b(1,0)
B.S=new A.b(-1,0)
B.ap=new A.cW(24,80,120,8)
B.T=new A.bW(16,12,32,B.u,null,!0,B.ap,12e3,!0)
B.v=new A.m(0,0,0,0)
B.n=new A.cC(B.r,0,A.W("cC<d>"))
B.aq=A.aP("o0")
B.ar=A.aP("o1")
B.as=A.aP("m1")
B.at=A.aP("b5")
B.au=A.aP("m4")
B.av=A.aP("dQ")
B.aw=A.aP("m5")
B.ax=A.aP("n")
B.ay=A.aP("mq")
B.az=A.aP("mr")
B.aA=A.aP("ms")
B.aB=A.aP("jO")})();(function staticFields(){$.iv=null
$.aB=A.e([],u.e3)
$.kA=null
$.kg=null
$.kf=null
$.lk=null
$.lb=null
$.ls=null
$.jf=null
$.jm=null
$.k2=null
$.iB=A.e([],A.W("D<l<n>?>"))
$.dy=0})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"o3","lw",()=>A.jh("_$dart_dartClosure"))
t($,"o2","k8",()=>A.jh("_$dart_dartClosure_dartJSInterop"))
t($,"oi","lH",()=>A.e([new J.dS()],A.W("D<cX>")))
t($,"o6","lx",()=>A.bn(A.im({
toString:function(){return"$receiver$"}})))
t($,"o7","ly",()=>A.bn(A.im({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"o8","lz",()=>A.bn(A.im(null)))
t($,"o9","lA",()=>A.bn(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"oc","lD",()=>A.bn(A.im(void 0)))
t($,"od","lE",()=>A.bn(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"ob","lC",()=>A.bn(A.kJ(null)))
t($,"oa","lB",()=>A.bn(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"of","lG",()=>A.bn(A.kJ(void 0)))
t($,"oe","lF",()=>A.bn(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"oh","bp",()=>A.lq(B.ax))
t($,"og","k9",()=>A.al(["tree",A.aV(new A.iJ(),new A.iK(),A.W("bm")),"layered",A.aV(new A.iL(),new A.iW(),u.dU),"circular",A.aV(new A.iY(),new A.iZ(),A.W("b1")),"radial",A.aV(new A.j_(),new A.j0(),A.W("be")),"force",A.aV(new A.j1(),new A.j2(),A.W("b6")),"genogram",A.aV(new A.j3(),new A.iM(),A.W("b8")),"grouped",A.aV(new A.iN(),new A.iO(),A.W("b9")),"swimlane",A.aV(new A.iP(),new A.iQ(),A.W("bl")),"reflected",A.aV(new A.iR(),new A.iS(),A.W("bf")),"constrained",A.aV(new A.iT(),new A.iU(),A.W("b3")),"routing",A.aV(new A.iV(),new A.iX(),A.W("bg"))],u.N,A.W("d5<ap>")))})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bU,SharedArrayBuffer:A.bU,ArrayBufferView:A.cR,DataView:A.dY,Float32Array:A.dZ,Float64Array:A.cO,Int16Array:A.e_,Int32Array:A.cP,Int8Array:A.e0,Uint16Array:A.e1,Uint32Array:A.e2,Uint8ClampedArray:A.cS,CanvasPixelArray:A.cS,Uint8Array:A.e3})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ah.$nativeSuperclassTag="ArrayBufferView"
A.de.$nativeSuperclassTag="ArrayBufferView"
A.df.$nativeSuperclassTag="ArrayBufferView"
A.bw.$nativeSuperclassTag="ArrayBufferView"
A.dg.$nativeSuperclassTag="ArrayBufferView"
A.dh.$nativeSuperclassTag="ArrayBufferView"
A.cQ.$nativeSuperclassTag="ArrayBufferView"})()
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
var t=A.nS
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=diagram_worker.js.map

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
if(a[b]!==t){A.ib(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a){a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.dm(b)
return new t(c,this)}:function(){if(t===null)t=A.dm(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.dm(a).prototype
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
dt(a,b,c,d){return{i:a,p:b,e:c,x:d}},
dq(a){var t,s,r,q,p,o=a[v.dispatchPropertyName]
if(o==null)if($.dr==null){A.hW()
o=a[v.dispatchPropertyName]}if(o!=null){t=o.p
if(!1===t)return o.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return o.i
if(o.e===s)throw A.f(A.e2("Return interceptor for "+A.j(t(a,o))))}r=a.constructor
if(r==null)q=null
else{p=$.cw
if(p==null)p=$.cw=v.getIsolateTag("_$dart_js")
q=r[p]}if(q!=null)return q
q=A.i_(a)
if(q!=null)return q
if(typeof a=="function")return B.G
t=Object.getPrototypeOf(a)
if(t==null)return B.u
if(t===Object.prototype)return B.u
if(typeof r=="function"){p=$.cw
if(p==null)p=$.cw=v.getIsolateTag("_$dart_js")
Object.defineProperty(r,p,{value:B.n,enumerable:false,writable:true,configurable:true})
return B.n}return B.n},
fq(a,b){if(a<0||a>4294967295)throw A.f(A.ak(a,0,4294967295,"length",null))
return J.fs(new Array(a),b)},
fr(a,b){if(a<0)throw A.f(A.d9("Length must be a non-negative integer: "+a))
return A.n(new Array(a),b.i("v<0>"))},
fs(a,b){var t=A.n(a,b.i("v<0>"))
t.$flags=1
return t},
dK(a,b){var t=u.U
return J.f2(t.a(a),t.a(b))},
aq(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aK.prototype
return J.bu.prototype}if(typeof a=="string")return J.a7.prototype
if(a==null)return J.aL.prototype
if(typeof a=="boolean")return J.bt.prototype
if(Array.isArray(a))return J.v.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a8.prototype
if(typeof a=="symbol")return J.aO.prototype
if(typeof a=="bigint")return J.aN.prototype
return a}if(a instanceof A.m)return a
return J.dq(a)},
dp(a){if(a==null)return a
if(Array.isArray(a))return J.v.prototype
if(!(a instanceof A.m))return J.a9.prototype
return a},
cM(a){if(typeof a=="string")return J.a7.prototype
if(a==null)return a
if(Array.isArray(a))return J.v.prototype
if(typeof a!="object"){if(typeof a=="function")return J.a8.prototype
if(typeof a=="symbol")return J.aO.prototype
if(typeof a=="bigint")return J.aN.prototype
return a}if(a instanceof A.m)return a
return J.dq(a)},
hQ(a){if(typeof a=="number")return J.aw.prototype
if(typeof a=="string")return J.a7.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.a9.prototype
return a},
ew(a){if(typeof a=="string")return J.a7.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.a9.prototype
return a},
cN(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.a8.prototype
if(typeof a=="symbol")return J.aO.prototype
if(typeof a=="bigint")return J.aN.prototype
return a}if(a instanceof A.m)return a
return J.dq(a)},
eZ(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aq(a).I(a,b)},
f_(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string")if(b>>>0===b&&b<a.length)return a[b]
return J.cM(a).B(a,b)},
f0(a,b,c,d){return J.cN(a).az(a,b,c,d)},
f1(a,b){return J.ew(a).ac(a,b)},
f2(a,b){return J.hQ(a).q(a,b)},
f3(a,b){return J.dp(a).u(a,b)},
f4(a,b){return J.cN(a).F(a,b)},
f5(a){return J.cN(a).gae(a)},
bY(a){return J.aq(a).gm(a)},
f6(a){return J.cM(a).gv(a)},
dA(a){return J.dp(a).gn(a)},
bZ(a){return J.cM(a).gj(a)},
f7(a){return J.aq(a).gG(a)},
f8(a,b,c){return J.dp(a).a3(a,b,c)},
i(a,b){return J.cN(a).sak(a,b)},
f9(a,b){return J.ew(a).ao(a,b)},
bg(a){return J.aq(a).h(a)},
aJ:function aJ(){},
bt:function bt(){},
aL:function aL(){},
x:function x(){},
ah:function ah(){},
bz:function bz(){},
a9:function a9(){},
a8:function a8(){},
aN:function aN(){},
aO:function aO(){},
v:function v(a){this.$ti=a},
c5:function c5(a){this.$ti=a},
V:function V(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aw:function aw(){},
aK:function aK(){},
bu:function bu(){},
a7:function a7(){}},A={db:function db(){},
e0(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fE(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
dl(a,b,c){return a},
ds(a){var t,s
for(t=$.E.length,s=0;s<t;++s)if(a===$.E[s])return!0
return!1},
fw(a,b,c,d){if(u.Q.b(a))return new A.aH(a,b,c.i("@<0>").C(d).i("aH<1,2>"))
return new A.a_(a,b,c.i("@<0>").C(d).i("a_<1,2>"))},
dJ(){return new A.bD("No element")},
bx:function bx(a){this.a=a},
cl:function cl(){},
r:function r(){},
y:function y(){},
ai:function ai(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
aH:function aH(a,b,c){this.a=a
this.b=b
this.$ti=c},
aU:function aU(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
L:function L(a,b,c){this.a=a
this.b=b
this.$ti=c},
P:function P(a,b,c){this.a=a
this.b=b
this.$ti=c},
b3:function b3(a,b,c){this.a=a
this.b=b
this.$ti=c},
b_:function b_(a,b){this.a=a
this.$ti=b},
eF(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
j(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.bg(a)
return t},
bA(a){var t,s=$.dP
if(s==null)s=$.dP=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
fy(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.e(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
ce(a){var t,s,r,q
if(a instanceof A.m)return A.D(A.ab(a),null)
t=J.aq(a)
if(t===B.F||t===B.H||u.D.b(a)){s=B.q(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.D(A.ab(a),null)},
fz(a){if(typeof a=="number"||A.dj(a))return J.bg(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.a5)return a.h(0)
return"Instance of '"+A.ce(a)+"'"},
t(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.c.aa(t,10)|55296)>>>0,t&1023|56320)}throw A.f(A.ak(a,0,1114111,null,null))},
dU(a,b,c,d,e,f,g,h,i){var t,s,r,q=b-1
if(0<=a&&a<100){a+=400
q-=4800}t=B.c.a6(h,1000)
g+=B.c.N(h-t,1000)
s=i?Date.UTC(a,q,c,d,e,f,g):new Date(a,q,c,d,e,f,g).valueOf()
r=!0
if(!isNaN(s))if(!(s<-864e13))if(!(s>864e13))r=s===864e13&&t!==0
if(r)return null
return s},
B(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
R(a){return a.c?A.B(a).getUTCFullYear()+0:A.B(a).getFullYear()+0},
aX(a){return a.c?A.B(a).getUTCMonth()+1:A.B(a).getMonth()+1},
aW(a){return a.c?A.B(a).getUTCDate()+0:A.B(a).getDate()+0},
dQ(a){return a.c?A.B(a).getUTCHours()+0:A.B(a).getHours()+0},
dS(a){return a.c?A.B(a).getUTCMinutes()+0:A.B(a).getMinutes()+0},
dT(a){return a.c?A.B(a).getUTCSeconds()+0:A.B(a).getSeconds()+0},
dR(a){return a.c?A.B(a).getUTCMilliseconds()+0:A.B(a).getMilliseconds()+0},
e(a,b){if(a==null)J.bZ(a)
throw A.f(A.et(a,b))},
et(a,b){var t,s="index"
if(!A.el(b))return new A.a4(!0,b,s,null)
t=A.bW(J.bZ(a))
if(b<0||b>=t)return A.dI(b,t,a,s)
return A.fA(b,s)},
f(a){return A.w(a,new Error())},
w(a,b){var t
if(a==null)a=new A.b1()
b.dartException=a
t=A.ic
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
ic(){return J.bg(this.dartException)},
bf(a,b){throw A.w(a,b==null?new Error():b)},
d6(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.bf(A.ha(a,b,c),t)},
ha(a,b,c){var t,s,r,q,p,o,n,m,l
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
return new A.b2("'"+t+"': Cannot "+p+" "+m+l+o)},
d5(a){throw A.f(A.W(a))},
a1(a){var t,s,r,q,p,o
a=A.eD(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.n([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.cp(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
cq(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
e1(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
dc(a,b){var t=b==null,s=t?null:b.method
return new A.bv(a,s,t?null:b.receiver)},
bX(a){if(a==null)return new A.cc(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.at(a,a.dartException)
return A.hF(a)},
at(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
hF(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.c.aa(s,16)&8191)===10)switch(r){case 438:return A.at(a,A.dc(A.j(t)+" (Error "+r+")",null))
case 445:case 5007:A.j(t)
return A.at(a,new A.aV())}}if(a instanceof TypeError){q=$.eO()
p=$.eP()
o=$.eQ()
n=$.eR()
m=$.eU()
l=$.eV()
k=$.eT()
$.eS()
j=$.eX()
i=$.eW()
h=q.A(t)
if(h!=null)return A.at(a,A.dc(A.z(t),h))
else{h=p.A(t)
if(h!=null){h.method="call"
return A.at(a,A.dc(A.z(t),h))}else if(o.A(t)!=null||n.A(t)!=null||m.A(t)!=null||l.A(t)!=null||k.A(t)!=null||n.A(t)!=null||j.A(t)!=null||i.A(t)!=null){A.z(t)
return A.at(a,new A.aV())}}return A.at(a,new A.bJ(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.b0()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.at(a,new A.a4(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.b0()
return a},
hT(a){var t
if(a==null)return new A.b6(a)
t=a.$cachedTrace
if(t!=null)return t
t=new A.b6(a)
if(typeof a==="object")a.$cachedTrace=t
return t},
ez(a){if(a==null)return J.bY(a)
if(typeof a=="object")return A.bA(a)
return J.bY(a)},
hj(a,b,c,d,e,f){u.Z.a(a)
switch(A.bW(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.cv("Unsupported number of arguments for wrapped closure"))},
be(a,b){var t
if(a==null)return null
t=a.$identity
if(!!t)return t
t=A.hL(a,b)
a.$identity=t
return t},
hL(a,b){var t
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.hj)},
fi(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.bE().constructor.prototype):Object.create(new A.au(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.dF(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.fe(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.dF(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
fe(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.fc)}throw A.f("Error in functionType of tearoff")},
ff(a,b,c,d){var t=A.dE
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
dF(a,b,c,d){if(c)return A.fh(a,b,d)
return A.ff(b.length,d,a,b)},
fg(a,b,c,d){var t=A.dE,s=A.fd
switch(b?-1:a){case 0:throw A.f(new A.bC("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
fh(a,b,c){var t,s
if($.dC==null)$.dC=A.dB("interceptor")
if($.dD==null)$.dD=A.dB("receiver")
t=b.length
s=A.fg(t,c,a,b)
return s},
dm(a){return A.fi(a)},
fc(a,b){return A.cG(v.typeUniverse,A.ab(a.a),b)},
dE(a){return a.a},
fd(a){return a.b},
dB(a){var t,s,r,q=new A.au("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.f(A.d9("Field name "+a+" not found."))},
hR(a){return v.getIsolateTag(a)},
iH(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
i_(a){var t,s,r,q,p,o=A.z($.ex.$1(a)),n=$.cL[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.cS[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.eh($.eo.$2(a,o))
if(r!=null){n=$.cL[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.cS[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.d_(t)
$.cL[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.cS[o]=t
return t}if(q==="-"){p=A.d_(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.eA(a,t)
if(q==="*")throw A.f(A.e2(o))
if(v.leafTags[o]===true){p=A.d_(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.eA(a,t)},
eA(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.dt(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
d_(a){return J.dt(a,!1,null,!!a.$iir)},
i4(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.d_(t)
else return J.dt(t,c,null,null)},
hW(){if(!0===$.dr)return
$.dr=!0
A.hX()},
hX(){var t,s,r,q,p,o,n,m
$.cL=Object.create(null)
$.cS=Object.create(null)
A.hV()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.eC.$1(p)
if(o!=null){n=A.i4(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
hV(){var t,s,r,q,p,o,n=B.w()
n=A.aC(B.x,A.aC(B.y,A.aC(B.r,A.aC(B.r,A.aC(B.z,A.aC(B.A,A.aC(B.B(B.q),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.ex=new A.cP(q)
$.eo=new A.cQ(p)
$.eC=new A.cR(o)},
aC(a,b){return a(b)||b},
hN(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
dL(a,b,c,d,e,f){var t=b?"m":"",s=c?"":"i",r=d?"u":"",q=e?"s":"",p=function(g,h){try{return new RegExp(g,h)}catch(o){return o}}(a,t+s+r+q+f)
if(p instanceof RegExp)return p
throw A.f(A.ae("Illegal RegExp pattern ("+String(p)+")",a))},
i8(a,b,c){var t
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.aM){t=B.a.W(a,c)
return b.b.test(t)}else return!J.f1(b,B.a.W(a,c)).gv(0)},
hP(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
eD(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
i9(a,b,c){var t=A.ia(a,b,c)
return t},
ia(a,b,c){var t,s,r
if(b===""){if(a==="")return c
t=a.length
s=""+c
for(r=0;r<t;++r)s=s+a[r]+c
return s.charCodeAt(0)==0?s:s}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.eD(b),"g"),A.hP(c))},
cp:function cp(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aV:function aV(){},
bv:function bv(a,b,c){this.a=a
this.b=b
this.c=c},
bJ:function bJ(a){this.a=a},
cc:function cc(a){this.a=a},
b6:function b6(a){this.a=a
this.b=null},
a5:function a5(){},
bk:function bk(){},
bl:function bl(){},
bH:function bH(){},
bE:function bE(){},
au:function au(a,b){this.a=a
this.b=b},
bC:function bC(a){this.a=a},
aP:function aP(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
c9:function c9(a,b){this.a=a
this.b=b
this.c=null},
Z:function Z(a,b){this.a=a
this.$ti=b},
aT:function aT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aR:function aR(a,b){this.a=a
this.$ti=b},
aS:function aS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cP:function cP(a){this.a=a},
cQ:function cQ(a){this.a=a},
cR:function cR(a){this.a=a},
aM:function aM(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
b5:function b5(a){this.b=a},
bL:function bL(a,b,c){this.a=a
this.b=b
this.c=c},
bM:function bM(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
bG:function bG(a,b){this.a=a
this.c=b},
bU:function bU(a,b,c){this.a=a
this.b=b
this.c=c},
bV:function bV(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dd(a,b){var t=b.c
return t==null?b.c=A.b9(a,"dH",[b.x]):t},
dY(a){var t=a.w
if(t===6||t===7)return A.dY(a.x)
return t===11||t===12},
fC(a){return a.as},
ev(a){return A.cF(v.typeUniverse,a,!1)},
an(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.an(a0,t,a2,a3)
if(s===t)return a1
return A.eb(a0,s,!0)
case 7:t=a1.x
s=A.an(a0,t,a2,a3)
if(s===t)return a1
return A.ea(a0,s,!0)
case 8:r=a1.y
q=A.aB(a0,r,a2,a3)
if(q===r)return a1
return A.b9(a0,a1.x,q)
case 9:p=a1.x
o=A.an(a0,p,a2,a3)
n=a1.y
m=A.aB(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.dg(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.aB(a0,k,a2,a3)
if(j===k)return a1
return A.ec(a0,l,j)
case 11:i=a1.x
h=A.an(a0,i,a2,a3)
g=a1.y
f=A.hC(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.e9(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.aB(a0,e,a2,a3)
p=a1.x
o=A.an(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.dh(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.f(A.bj("Attempted to substitute unexpected RTI kind "+a))}},
aB(a,b,c,d){var t,s,r,q,p=b.length,o=A.cH(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.an(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
hD(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.cH(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.an(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
hC(a,b,c,d){var t,s=b.a,r=A.aB(a,s,c,d),q=b.b,p=A.aB(a,q,c,d),o=b.c,n=A.hD(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bQ()
t.a=r
t.b=p
t.c=n
return t},
n(a,b){a[v.arrayRti]=b
return a},
es(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.hU(t)
return a.$S()}return null},
hY(a,b){var t
if(A.dY(b))if(a instanceof A.a5){t=A.es(a)
if(t!=null)return t}return A.ab(a)},
ab(a){if(a instanceof A.m)return A.bb(a)
if(Array.isArray(a))return A.C(a)
return A.di(J.aq(a))},
C(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
bb(a){var t=a.$ti
return t!=null?t:A.di(a)},
di(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.hh(a,t)},
hh(a,b){var t=a instanceof A.a5?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.h0(v.typeUniverse,t.name)
b.$ccache=s
return s},
hU(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.cF(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
hS(a){return A.ao(A.bb(a))},
hB(a){var t=a instanceof A.a5?A.es(a):null
if(t!=null)return t
if(u.R.b(a))return J.f7(a).a
if(Array.isArray(a))return A.C(a)
return A.ab(a)},
ao(a){var t=a.r
return t==null?a.r=new A.cE(a):t},
id(a){return A.ao(A.cF(v.typeUniverse,a,!1))},
hg(a){var t,s,r,q,p=this
if(p===u.K)return A.a2(p,a,A.ho)
if(A.ar(p))return A.a2(p,a,A.hs)
t=p.w
if(t===6)return A.a2(p,a,A.he)
if(t===1)return A.a2(p,a,A.em)
if(t===7)return A.a2(p,a,A.hk)
if(p===u.p)s=A.el
else if(p===u.i||p===u.H)s=A.hn
else if(p===u.N)s=A.hq
else s=p===u.y?A.dj:null
if(s!=null)return A.a2(p,a,s)
if(t===8){r=p.x
if(p.y.every(A.ar)){p.f="$i"+r
if(r==="I")return A.a2(p,a,A.hm)
return A.a2(p,a,A.hr)}}else if(t===10){q=A.hN(p.x,p.y)
return A.a2(p,a,q==null?A.em:q)}return A.a2(p,a,A.hc)},
a2(a,b,c){a.b=c
return a.b(b)},
hf(a){var t=this,s=A.hb
if(A.ar(t))s=A.h8
else if(t===u.K)s=A.h7
else if(A.aE(t))s=A.hd
if(t===u.p)s=A.bW
else if(t===u.t)s=A.h6
else if(t===u.N)s=A.z
else if(t===u.v)s=A.eh
else if(t===u.y)s=A.h2
else if(t===u.u)s=A.h3
else if(t===u.H)s=A.ef
else if(t===u.w)s=A.eg
else if(t===u.i)s=A.h4
else if(t===u.I)s=A.h5
t.a=s
return t.a(a)},
hc(a){var t=this
if(a==null)return A.aE(t)
return A.hZ(v.typeUniverse,A.hY(a,t),t)},
he(a){if(a==null)return!0
return this.x.b(a)},
hr(a){var t,s=this
if(a==null)return A.aE(s)
t=s.f
if(a instanceof A.m)return!!a[t]
return!!J.aq(a)[t]},
hm(a){var t,s=this
if(a==null)return A.aE(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.m)return!!a[t]
return!!J.aq(a)[t]},
hb(a){var t=this
if(a==null){if(A.aE(t))return a}else if(t.b(a))return a
throw A.w(A.ei(a,t),new Error())},
hd(a){var t=this
if(a==null||t.b(a))return a
throw A.w(A.ei(a,t),new Error())},
ei(a,b){return new A.b7("TypeError: "+A.e3(a,A.D(b,null)))},
e3(a,b){return A.bp(a)+": type '"+A.D(A.hB(a),null)+"' is not a subtype of type '"+b+"'"},
S(a,b){return new A.b7("TypeError: "+A.e3(a,b))},
hk(a){var t=this
return t.x.b(a)||A.dd(v.typeUniverse,t).b(a)},
ho(a){return a!=null},
h7(a){if(a!=null)return a
throw A.w(A.S(a,"Object"),new Error())},
hs(a){return!0},
h8(a){return a},
em(a){return!1},
dj(a){return!0===a||!1===a},
h2(a){if(!0===a)return!0
if(!1===a)return!1
throw A.w(A.S(a,"bool"),new Error())},
h3(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.w(A.S(a,"bool?"),new Error())},
h4(a){if(typeof a=="number")return a
throw A.w(A.S(a,"double"),new Error())},
h5(a){if(typeof a=="number")return a
if(a==null)return a
throw A.w(A.S(a,"double?"),new Error())},
el(a){return typeof a=="number"&&Math.floor(a)===a},
bW(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.w(A.S(a,"int"),new Error())},
h6(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.w(A.S(a,"int?"),new Error())},
hn(a){return typeof a=="number"},
ef(a){if(typeof a=="number")return a
throw A.w(A.S(a,"num"),new Error())},
eg(a){if(typeof a=="number")return a
if(a==null)return a
throw A.w(A.S(a,"num?"),new Error())},
hq(a){return typeof a=="string"},
z(a){if(typeof a=="string")return a
throw A.w(A.S(a,"String"),new Error())},
eh(a){if(typeof a=="string")return a
if(a==null)return a
throw A.w(A.S(a,"String?"),new Error())},
en(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.D(a[r],b)
return t},
hw(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.en(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.D(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
ej(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.n([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.b.p(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.e(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.D(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.D(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.D(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.D(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.D(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
D(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.D(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.D(a.x,b)+">"
if(m===8){q=A.hE(a.x)
p=a.y
return p.length>0?q+("<"+A.en(p,b)+">"):q}if(m===10)return A.hw(a,b)
if(m===11)return A.ej(a,b,null)
if(m===12)return A.ej(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.e(b,o)
return b[o]}return"?"},
hE(a){var t=v.mangledGlobalNames[a]
if(t!=null)return t
return"minified:"+a},
h1(a,b){var t=a.tR[b]
for(;typeof t=="string";)t=a.tR[t]
return t},
h0(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.cF(a,b,!1)
else if(typeof n=="number"){t=n
s=A.ba(a,5,"#")
r=A.cH(t)
for(q=0;q<t;++q)r[q]=s
p=A.b9(a,b,r)
o[b]=p
return p}else return n},
fZ(a,b){return A.ed(a.tR,b)},
fY(a,b){return A.ed(a.eT,b)},
cF(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.e7(A.e5(a,null,b,!1))
s.set(b,t)
return t},
cG(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.e7(A.e5(a,b,c,!0))
r.set(c,s)
return s},
h_(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.dg(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
aa(a,b){b.a=A.hf
b.b=A.hg
return b},
ba(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.O(null,null)
t.w=b
t.as=c
s=A.aa(a,t)
a.eC.set(c,s)
return s},
eb(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.fW(a,b,s,c)
a.eC.set(s,t)
return t},
fW(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.ar(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aE(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.O(null,null)
r.w=6
r.x=b
r.as=c
return A.aa(a,r)},
ea(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.fU(a,b,s,c)
a.eC.set(s,t)
return t},
fU(a,b,c,d){var t,s
if(d){t=b.w
if(A.ar(b)||b===u.K)return b
else if(t===1)return A.b9(a,"dH",[b])
else if(b===u.P||b===u.T)return u.W}s=new A.O(null,null)
s.w=7
s.x=b
s.as=c
return A.aa(a,s)},
fX(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.O(null,null)
t.w=13
t.x=b
t.as=r
s=A.aa(a,t)
a.eC.set(r,s)
return s},
b8(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
fT(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
b9(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.b8(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.O(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.aa(a,s)
a.eC.set(q,r)
return r},
dg(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.b8(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.O(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.aa(a,p)
a.eC.set(r,o)
return o},
ec(a,b,c){var t,s,r="+"+(b+"("+A.b8(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.O(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.aa(a,t)
a.eC.set(r,s)
return s},
e9(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.b8(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.b8(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.fT(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.O(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.aa(a,q)
a.eC.set(s,p)
return p},
dh(a,b,c,d){var t,s=b.as+("<"+A.b8(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.fV(a,b,c,s,d)
a.eC.set(s,t)
return t},
fV(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.cH(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.an(a,b,s,0)
n=A.aB(a,c,s,0)
return A.dh(a,o,n,c!==n)}}m=new A.O(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.aa(a,m)},
e5(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
e7(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.fN(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.e6(a,s,m,l,!1)
else if(r===46)s=A.e6(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.am(a.u,a.e,l.pop()))
break
case 94:l.push(A.fX(a.u,l.pop()))
break
case 35:l.push(A.ba(a.u,5,"#"))
break
case 64:l.push(A.ba(a.u,2,"@"))
break
case 126:l.push(A.ba(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.fP(a,l)
break
case 38:A.fO(a,l)
break
case 63:q=a.u
l.push(A.eb(q,A.am(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.ea(q,A.am(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.fM(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.e8(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.fR(a.u,a.e,p)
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
return A.am(a.u,a.e,n)},
fN(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
e6(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.h1(t,p.x)[q]
if(o==null)A.bf('No "'+q+'" in "'+A.fC(p)+'"')
d.push(A.cG(t,p,o))}else d.push(q)
return n},
fP(a,b){var t,s=a.u,r=A.e4(a,b),q=b.pop()
if(typeof q=="string")b.push(A.b9(s,q,r))
else{t=A.am(s,a.e,q)
switch(t.w){case 11:b.push(A.dh(s,t,r,a.n))
break
default:b.push(A.dg(s,t,r))
break}}},
fM(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.e4(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.am(q,a.e,p)
r=new A.bQ()
r.a=t
r.b=o
r.c=n
b.push(A.e9(q,s,r))
return
case-4:b.push(A.ec(q,b.pop(),t))
return
default:throw A.f(A.bj("Unexpected state under `()`: "+A.j(p)))}},
fO(a,b){var t=b.pop()
if(0===t){b.push(A.ba(a.u,1,"0&"))
return}if(1===t){b.push(A.ba(a.u,4,"1&"))
return}throw A.f(A.bj("Unexpected extended operation "+A.j(t)))},
e4(a,b){var t=b.splice(a.p)
A.e8(a.u,a.e,t)
a.p=b.pop()
return t},
am(a,b,c){if(typeof c=="string")return A.b9(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.fQ(a,b,c)}else return c},
e8(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.am(a,b,c[t])},
fR(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.am(a,b,c[t])},
fQ(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.f(A.bj("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.f(A.bj("Bad index "+c+" for "+b.h(0)))},
hZ(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.p(a,b,null,c,null)
s.set(c,t)}return t},
p(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.ar(d))return!0
t=b.w
if(t===4)return!0
if(A.ar(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.p(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.p(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.p(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.p(a,b.x,c,d,e))return!1
return A.p(a,A.dd(a,b),c,d,e)}if(t===6)return A.p(a,q,c,d,e)&&A.p(a,b.x,c,d,e)
if(r===7){if(A.p(a,b,c,d.x,e))return!0
return A.p(a,b,c,A.dd(a,d),e)}if(r===6)return A.p(a,b,c,q,e)||A.p(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.J)return!0
if(r===12){if(b===u.L)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.p(a,k,c,j,e)||!A.p(a,j,e,k,c))return!1}return A.ek(a,b.x,c,d.x,e)}if(r===11){if(b===u.L)return!0
if(q)return!1
return A.ek(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.hl(a,b,c,d,e)}if(p&&r===10)return A.hp(a,b,c,d,e)
return!1},
ek(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.p(a2,a3.x,a4,a5.x,a6))return!1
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
if(!A.p(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.p(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.p(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;!0;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.p(a2,f[b+2],a6,h,a4))return!1
break}}for(;c<e;){if(g[c+1])return!1
c+=3}return!0},
hl(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
for(;o!==n;){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.cG(a,b,s[p])
return A.ee(a,q,null,c,d.y,e)}return A.ee(a,b.y,null,c,d.y,e)},
ee(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.p(a,b[t],d,e[t],f))return!1
return!0},
hp(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.p(a,s[t],c,r[t],e))return!1
return!0},
aE(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.ar(a))if(t!==6)s=t===7&&A.aE(a.x)
return s},
ar(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
ed(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
cH(a){return a>0?new Array(a):v.typeUniverse.sEA},
O:function O(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bQ:function bQ(){this.c=this.b=this.a=null},
cE:function cE(a){this.a=a},
bP:function bP(){},
b7:function b7(a){this.a=a},
fG(){var t,s,r
if(self.scheduleImmediate!=null)return A.hG()
if(self.MutationObserver!=null&&self.document!=null){t={}
s=self.document.createElement("div")
r=self.document.createElement("span")
t.a=null
new self.MutationObserver(A.be(new A.cs(t),1)).observe(s,{childList:true})
return new A.cr(t,s,r)}else if(self.setImmediate!=null)return A.hH()
return A.hI()},
fH(a){self.scheduleImmediate(A.be(new A.ct(u.M.a(a)),0))},
fI(a){self.setImmediate(A.be(new A.cu(u.M.a(a)),0))},
fJ(a){A.de(B.D,u.M.a(a))},
de(a,b){return A.fS(a.a/1000|0,b)},
fS(a,b){var t=new A.cC()
t.av(a,b)
return t},
hu(){var t,s
for(t=$.aA;t!=null;t=$.aA){$.bd=null
s=t.b
$.aA=s
if(s==null)$.bc=null
t.a.$0()}},
hA(){$.dk=!0
try{A.hu()}finally{$.bd=null
$.dk=!1
if($.aA!=null)$.dz().$1(A.ep())}},
hz(a){var t,s,r,q,p,o=$.aA
if(o==null){t=new A.bN(a)
s=$.bc
if(s==null){$.aA=$.bc=t
if(!$.dk)$.dz().$1(A.ep())}else $.bc=s.b=t
$.bd=$.bc
return}r=new A.bN(a)
q=$.bd
if(q==null){r.b=o
$.aA=$.bd=r}else{p=q.b
r.b=p
$.bd=q.b=r
if(p==null)$.bc=r}},
fF(a,b){var t=$.bK
if(t===B.l)return A.de(a,u.M.a(b))
return A.de(a,u.M.a(t.aI(b)))},
hx(a,b){A.hz(new A.cK(a,b))},
hy(a,b,c,d,e){var t,s=$.bK
if(s===c)return d.$0()
$.bK=c
t=s
try{s=d.$0()
return s}finally{$.bK=t}},
cs:function cs(a){this.a=a},
cr:function cr(a,b,c){this.a=a
this.b=b
this.c=c},
ct:function ct(a){this.a=a},
cu:function cu(a){this.a=a},
cC:function cC(){},
cD:function cD(a,b){this.a=a
this.b=b},
bN:function bN(a){this.a=a
this.b=null},
cI:function cI(){},
cK:function cK(a,b){this.a=a
this.b=b},
cA:function cA(){},
cB:function cB(a,b){this.a=a
this.b=b},
dN(a,b){return new A.aP(a.i("@<0>").C(b).i("aP<1,2>"))},
dO(a){var t,s
if(A.ds(a))return"{...}"
t=new A.ay("")
try{s={}
B.b.p($.E,a)
t.a+="{"
s.a=!0
J.f4(a,new A.cb(s,t))
t.a+="}"}finally{if(0>=$.E.length)return A.e($.E,-1)
$.E.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
l:function l(){},
ca:function ca(a){this.a=a},
cb:function cb(a,b){this.a=a
this.b=b},
hv(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.bX(s)
r=A.ae(String(t),null)
throw A.f(r)}r=A.cJ(q)
return r},
cJ(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.bR(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.cJ(a[t])
return a},
dM(a,b,c){return new A.aQ(a,b)},
h9(a){return a.b1()},
fK(a,b){return new A.cx(a,[],A.hM())},
fL(a,b,c){var t,s=new A.ay(""),r=A.fK(s,b)
r.T(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
bR:function bR(a,b){this.a=a
this.b=b
this.c=null},
bS:function bS(a){this.a=a},
bm:function bm(){},
bo:function bo(){},
aQ:function aQ(a,b){this.a=a
this.b=b},
bw:function bw(a,b){this.a=a
this.b=b},
c6:function c6(){},
c8:function c8(a){this.b=a},
c7:function c7(a){this.a=a},
cy:function cy(){},
cz:function cz(a,b){this.a=a
this.b=b},
cx:function cx(a,b,c){this.c=a
this.a=b
this.b=c},
aD(a){var t=A.fy(a,null)
if(t!=null)return t
throw A.f(A.ae(a,null))},
fm(a,b){a=A.w(a,new Error())
if(a==null)a=u.K.a(a)
a.stack=b.h(0)
throw a},
fu(a,b,c){var t,s=J.fq(a,c)
if(a!==0&&b!=null)for(t=0;t<a;++t)s[t]=b
return s},
ft(a,b){var t,s=A.n([],b.i("v<0>"))
for(t=a.gn(a);t.k();)B.b.p(s,t.gl())
return s},
fv(a,b,c){var t,s=J.fr(a,c)
for(t=0;t<a;++t)B.b.K(s,t,b.$1(t))
return s},
dW(a){return new A.aM(a,A.dL(a,!1,!0,!1,!1,""))},
e_(a,b,c){var t,s=A.C(b),r=new J.V(b,b.length,s.i("V<1>"))
if(!r.k())return a
if(c.length===0){s=s.c
do{t=r.d
a+=A.j(t==null?s.a(t):t)}while(r.k())}else{t=r.d
a+=A.j(t==null?s.c.a(t):t)
for(s=s.c;r.k();){t=r.d
a=a+c+A.j(t==null?s.a(t):t)}}return a},
fj(a,b,c,d,e,f,g,h,i){var t="microsecond",s=A.dU(a,b,c,d,e,f,g,h,i)
if(s==null)return null
if(h>999)A.bf(A.ak(h,0,999,t,null))
if(s<-864e13||s>864e13)A.bf(A.ak(s,-864e13,864e13,"millisecondsSinceEpoch",null))
if(s===864e13&&h!==0)A.bf(A.fa(h,t,"Time including microseconds is outside valid range"))
A.dl(i,"isUtc",u.y)
return new A.X(s,h,i)},
c1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=$.eJ().aR(a)
if(d!=null){t=new A.c2()
s=d.b
if(1>=s.length)return A.e(s,1)
r=s[1]
r.toString
q=A.aD(r)
if(2>=s.length)return A.e(s,2)
r=s[2]
r.toString
p=A.aD(r)
if(3>=s.length)return A.e(s,3)
r=s[3]
r.toString
o=A.aD(r)
if(4>=s.length)return A.e(s,4)
n=t.$1(s[4])
if(5>=s.length)return A.e(s,5)
m=t.$1(s[5])
if(6>=s.length)return A.e(s,6)
l=t.$1(s[6])
if(7>=s.length)return A.e(s,7)
k=new A.c3().$1(s[7])
j=B.c.N(k,1000)
r=s.length
if(8>=r)return A.e(s,8)
i=s[8]!=null
if(i){if(9>=r)return A.e(s,9)
h=s[9]
if(h!=null){g=h==="-"?-1:1
if(10>=r)return A.e(s,10)
r=s[10]
r.toString
f=A.aD(r)
if(11>=s.length)return A.e(s,11)
m-=g*(t.$1(s[11])+60*f)}}e=A.fj(q,p,o,n,m,l,j,k%1000,i)
if(e==null)throw A.f(A.ae("Time out of range",a))
return e}else throw A.f(A.ae("Invalid date format",a))},
fl(a){var t,s
try{t=A.c1(a)
return t}catch(s){if(A.bX(s) instanceof A.aI)return null
else throw s}},
dG(a){var t=Math.abs(a),s=a<0?"-":""
if(t>=1000)return""+a
if(t>=100)return s+"0"+t
if(t>=10)return s+"00"+t
return s+"000"+t},
fk(a){var t=Math.abs(a),s=a<0?"-":"+"
if(t>=1e5)return s+t
return s+"0"+t},
c0(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
Y(a){if(a>=10)return""+a
return"0"+a},
bp(a){if(typeof a=="number"||A.dj(a)||a==null)return J.bg(a)
if(typeof a=="string")return JSON.stringify(a)
return A.fz(a)},
fn(a,b){A.dl(a,"error",u.K)
A.dl(b,"stackTrace",u.l)
A.fm(a,b)},
bj(a){return new A.bi(a)},
d9(a){return new A.a4(!1,null,null,a)},
fa(a,b,c){return new A.a4(!0,a,b,c)},
fA(a,b){return new A.aY(null,null,!0,a,b,"Value not in range")},
ak(a,b,c,d,e){return new A.aY(b,c,!0,a,d,"Invalid value")},
dV(a,b,c){if(0>a||a>c)throw A.f(A.ak(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.ak(b,a,c,"end",null))
return b}return c},
dI(a,b,c,d){return new A.bs(b,!0,a,d,"Index out of range")},
df(a){return new A.b2(a)},
e2(a){return new A.bI(a)},
W(a){return new A.bn(a)},
ae(a,b){return new A.aI(a,b)},
fp(a,b,c){var t,s
if(A.ds(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.n([],u.s)
B.b.p($.E,a)
try{A.ht(a,t)}finally{if(0>=$.E.length)return A.e($.E,-1)
$.E.pop()}s=A.e_(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
fo(a,b,c){var t,s
if(A.ds(a))return b+"..."+c
t=new A.ay(b)
B.b.p($.E,a)
try{s=t
s.a=A.e_(s.a,a,", ")}finally{if(0>=$.E.length)return A.e($.E,-1)
$.E.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
ht(a,b){var t,s,r,q,p,o,n,m=a.gn(a),l=0,k=0
while(!0){if(!(l<80||k<3))break
if(!m.k())return
t=A.j(m.gl())
B.b.p(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.e(b,-1)
s=b.pop()
if(0>=b.length)return A.e(b,-1)
r=b.pop()}else{q=m.gl();++k
if(!m.k()){if(k<=4){B.b.p(b,A.j(q))
return}s=A.j(q)
if(0>=b.length)return A.e(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gl();++k
for(;m.k();q=p,p=o){o=m.gl();++k
if(k>100){while(!0){if(!(l>75&&k>3))break
if(0>=b.length)return A.e(b,-1)
l-=b.pop().length+2;--k}B.b.p(b,"...")
return}}r=A.j(q)
s=A.j(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
while(!0){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.e(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.b.p(b,n)
B.b.p(b,r)
B.b.p(b,s)},
fx(a,b){var t=B.c.gm(a)
b=B.c.gm(b)
b=A.fE(A.e0(A.e0($.eY(),t),b))
return b},
X:function X(a,b,c){this.a=a
this.b=b
this.c=c},
c2:function c2(){},
c3:function c3(){},
a6:function a6(a){this.a=a},
k:function k(){},
bi:function bi(a){this.a=a},
b1:function b1(){},
a4:function a4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aY:function aY(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bs:function bs(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
b2:function b2(a){this.a=a},
bI:function bI(a){this.a=a},
bD:function bD(a){this.a=a},
bn:function bn(a){this.a=a},
by:function by(){},
b0:function b0(){},
cv:function cv(a){this.a=a},
aI:function aI(a,b){this.a=a
this.b=b},
h:function h(){},
J:function J(a,b,c){this.a=a
this.b=b
this.$ti=c},
N:function N(){},
m:function m(){},
ay:function ay(a){this.a=a},
fb(a,b){var t={}
t.type=b
return new self.Blob(a,t)},
q(a,b){return document.createElement(a)},
c:function c(){},
aG:function aG(){},
bh:function bh(){},
ac:function ac(){},
ad:function ad(){},
av:function av(){},
c_:function c_(){},
c4:function c4(){},
b:function b(){},
a:function a(){},
bq:function bq(){},
br:function br(){},
ag:function ag(){},
M:function M(){},
al:function al(){},
bF:function bF(){},
cm:function cm(a){this.a=a},
b4:function b4(){},
bO:function bO(){},
bT:function bT(){},
Q(a,b,c){J.f0(a,c,u.A.a(new A.d0(b)),null)},
hJ(a,b,c,d){var t=u.z.a(u.h.a(A.q(b,null)))
J.i(t,c)
t.className=d
a.appendChild(t).toString
return t},
d7(a){var t=document.getElementById("warning")
t.toString
u.z.a(t)
J.i(t,a)
t.hidden=a.length===0},
du(a){var t=A.c1(a),s=A.aX(t)-1
if(!(s>=0&&s<12))return A.e(B.f,s)
return""+A.aW(t)+" "+B.f[s]+" "+A.R(t)},
eB(){var t,s
try{t=window.localStorage
t.toString
t.setItem("sams.fictional.v1",B.t.aP($.F().a,null))
$.dw=!1
A.d7("")}catch(s){$.dw=!0
A.d7("Browser storage is unavailable. Changes will be lost on reload. Export a CSV to keep a copy.")}},
i6(){$.F().V($.u,$.o,$.G(),$.U)
$.ap=!1
A.eB()
A.dv()
var t=document.getElementById("notice")
t.toString
u.z.a(t)
J.i(t,$.dw?"Saved for this tab only.":"Saved in this browser.")
A.ey()},
dv(){var t,s,r,q,p,o,n,m,l=$.U.split("P").length-1,k=B.j.aW(100*l/$.U.length),j=document,i=j.getElementById("present")
i.toString
t=u.z
J.i(t.a(i),""+l)
i=j.getElementById("absent")
i.toString
J.i(t.a(i),""+($.U.length-l))
i=j.getElementById("rate")
i.toString
s=""+k+"%"
J.i(t.a(i),s)
i=j.getElementById("gauge")
i.toString
i=t.a(i).style
i.toString
B.m.aE(i,B.m.a8(i,"--rate"),s,null)
s=j.getElementById("badge")
s.toString
t.a(s)
if($.ap)i="Unsaved"
else i=$.F().a.P(0,""+$.u+"/"+$.o+"/"+$.G())?"Saved":"New"
J.i(s,i)
i=j.getElementById("save")
i.toString
s=u.o
i=s.a(t.a(i))
B.v.sak(i,$.F().a.P(0,""+$.u+"/"+$.o+"/"+$.G())?"Update session":"Save attendance")
i=j.getElementById("save")
i.toString
i=s.a(t.a(i))
i.disabled=$.F().a.P(0,""+$.u+"/"+$.o+"/"+$.G())&&!$.ap
i=j.getElementById("notice")
i.toString
t.a(i)
if($.ap)r="Save to include changes in reports."
else r=$.F().a.P(0,""+$.u+"/"+$.o+"/"+$.G())?"":"Sample marks are ready to edit."
J.i(i,r)
for(q=0;q<$.U.length;++q)for(i=["P","A"],r=q,p=0;p<2;++p){o=i[p]
n=j.getElementById(o+r)
n.toString
n=s.a(t.a(n))
m=$.U
if(!(q<m.length))return A.e(m,q)
n.setAttribute("aria-pressed",""+(m[q]===o))}},
er(a){if(a===$.U)return
$.U=a
$.ap=a!==$.F().a.B(0,""+$.u+"/"+$.o+"/"+$.G())
A.dv()},
i5(){var t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=document,f=g.getElementById("students")
f.toString
t=u.z
t.a(f)
J.i(f,"")
s=$.o
if(!(s>=0&&s<3))return A.e(B.h,s)
r=B.h[s]
g=g.getElementById("size")
g.toString
J.i(t.a(g),B.c.h(8))
for(g=u.h,q=0;q<8;q=l){p=t.a(g.a(A.q("li",h)))
J.i(p,"")
p.className="line"
f.appendChild(p).toString
o=t.a(g.a(A.q("div",h)))
J.i(o,"")
o.className="person"
p.appendChild(o).toString
s=r[q]
if(0>=s.length)return A.e(s,0)
s=s[0]
n=B.c.a6(q,4)
m=t.a(g.a(A.q("span",h)))
J.i(m,s)
m.className="avatar hue"+n
o.appendChild(m).toString
n=r[q]
m=t.a(g.a(A.q("div",h)))
J.i(m,n)
m.className=""
o.appendChild(m).toString
n=$.o
if(!(n>=0&&n<3))return A.e(B.d,n)
n=B.d[n]
l=q+1
s=B.a.a4(B.c.h(l),2,"0")
o=t.a(g.a(A.q("small",h)))
J.i(o,n+"-"+s)
o.className=""
m.appendChild(o).toString
o=t.a(g.a(A.q("div",h)))
J.i(o,"")
o.className="marks"
p.appendChild(o).toString
for(s=["Present","Absent"],n=q,k=0;k<2;++k){j=s[k]
if(0>=j.length)return A.e(j,0)
i=j[0]
p=t.a(g.a(A.q("button",h)))
J.i(p,j)
p.className=i
o.appendChild(p).toString
p.id=i+n
p.setAttribute("aria-label",r[q]+" "+j.toLowerCase())
A.Q(p,new A.d2(q,i),"click")}}},
ey(){var t,s,r,q,p,o,n,m,l,k,j,i=document.getElementById("previous")
i.toString
t=u.z
t.a(i)
J.i(i,"")
s=$.F().aL($.u,$.o)
r=A.C(s).i("b_<1>")
q=new A.b_(s,r)
if(q.gj(0)===0)A.hJ(i,"p","Save a class to revisit it here.","")
for(s=new A.ai(q,q.gj(0),r.i("ai<y.E>")),p=u.h,r=r.i("y.E");s.k();){o=s.d
if(o==null)o=r.a(o)
n=$.F().a.B(0,""+$.u+"/"+$.o+"/"+o)
n.toString
m=t.a(p.a(A.q("button",null)))
J.i(m,"")
m.className="line"
i.appendChild(m).toString
l=A.c1(o)
k=A.aX(l)-1
if(!(k>=0&&k<12))return A.e(B.f,k)
k=B.f[k]
j=t.a(p.a(A.q("span",null)))
J.i(j,""+A.aW(l)+" "+k+" "+A.R(l))
j.className=""
m.appendChild(j).toString
k=n.split("P").length
j=t.a(p.a(A.q("span",null)))
J.i(j,""+(k-1)+" / "+n.length+"  \u203a")
j.className=""
m.appendChild(j).toString
l=A.c1(o)
n=A.aX(l)-1
if(!(n>=0&&n<12))return A.e(B.f,n)
m.setAttribute("aria-label","Edit "+(""+A.aW(l)+" "+B.f[n]+" "+A.R(l)))
if(o===$.G())m.setAttribute("aria-current","date")
A.Q(m,new A.cO(o),"click")}},
d4(){var t,s,r=document,q=r.getElementById("course")
q.toString
t=u.z
s=u.g
B.i.sJ(s.a(t.a(q)),$.u)
q=r.getElementById("section")
q.toString
B.i.sJ(s.a(t.a(q)),$.o)
r=r.getElementById("day")
r.toString
B.e.sH(u.S.a(t.a(r)),$.G())
$.ap=!1
r=$.F().a.B(0,""+$.u+"/"+$.o+"/"+$.G())
if(r==null)if($.u===0&&$.o===0&&$.G()===$.aF())r="PPAPPPAP"
else{r=$.o
if(!(r>=0&&r<3))return A.e(B.h,r)
r=B.a.U("P",8)}$.U=r
A.i5()
A.dv()
A.ey()
if($.eE)A.d1()},
hK(){var t,s,r,q,p="course",o="section",n=document,m=n.getElementById("day")
m.toString
t=u.z
s=u.S
r=s.a(t.a(m)).value
if(r==null)r=""
if(!A.eG(r)||B.a.q(r,$.aF())>0){m=n.getElementById(p)
m.toString
q=u.g
B.i.sJ(q.a(t.a(m)),$.u)
m=n.getElementById(o)
m.toString
B.i.sJ(q.a(t.a(m)),$.o)
m=n.getElementById("day")
m.toString
B.e.sH(s.a(t.a(m)),$.G())
n=n.getElementById("notice")
n.toString
J.i(t.a(n),"Choose a date from 2000 through today.")
return}if($.ap){m=window
m.toString
m=B.o.a1(m,"Discard unsaved changes to this session?")}else m=!0
if(!m){m=n.getElementById(p)
m.toString
q=u.g
B.i.sJ(q.a(t.a(m)),$.u)
m=n.getElementById(o)
m.toString
B.i.sJ(q.a(t.a(m)),$.o)
n=n.getElementById("day")
n.toString
B.e.sH(s.a(t.a(n)),$.G())
return}m=n.getElementById(p)
m.toString
s=u.g
m=s.a(t.a(m)).selectedIndex
$.u=m==null?0:m
n=n.getElementById(o)
n.toString
n=s.a(t.a(n)).selectedIndex
$.o=n==null?0:n
$.dn=r
A.d4()},
d1(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=document,a=b.getElementById("from")
a.toString
t=u.z
s=u.S
r=s.a(t.a(a)).value
if(r==null)r=""
a=b.getElementById("to")
a.toString
q=s.a(t.a(a)).value
if(q==null)q=""
a=b.getElementById("from")
a.toString
p=!0
if(s.a(t.a(a)).validity.valid===!0){a=b.getElementById("to")
a.toString
if(s.a(t.a(a)).validity.valid===!0){a=q.length!==0&&B.a.q(r,q)>0
p=a}}a=p?A.n([],u.s):$.F().ad($.u,$.o,r,q)
$.as=a
o=a.length
if(o===0)n=""
else n=o===1?" \xb7 "+A.du(B.b.gaf(a)):" \xb7 "+A.du(B.b.gaf(a))+" to "+A.du(B.b.gai($.as))
a=b.getElementById("subtitle")
a.toString
t.a(a)
s=$.u
if(!(s>=0&&s<5))return A.e(B.k,s)
s=B.k[s]
m=$.o
if(!(m>=0&&m<3))return A.e(B.d,m)
m=B.d[m]
l=o===1?"session":"sessions"
J.i(a,s+" \xb7 Section "+m+" \xb7 "+o+" saved "+l+n)
l=b.getElementById("empty")
l.toString
t.a(l)
l.hidden=$.as.length!==0
J.i(l,p?"Choose a valid date range ending today or earlier.":"No saved sessions in this range. Save attendance or choose other dates.")
a=b.getElementById("rows")
a.toString
t.a(a).parentElement.hidden=$.as.length===0
a=b.getElementById("csv")
a.toString
s=u.o
a=s.a(t.a(a))
m=b.getElementById("pdf")
m.toString
m=s.a(t.a(m))
s=$.as.length===0
m.disabled=s
a.disabled=s
b=b.getElementById("rows")
b.toString
t.a(b)
J.i(b,"")
a=$.as
if(a.length===0)return
for(a=$.F().aj($.u,$.o,a),s=a.length,m=u.h,k=0;k<a.length;a.length===s||(0,A.d5)(a),++k){j=a[k]
i=t.a(m.a(A.q("tr",c)))
J.i(i,"")
i.className=""
b.appendChild(i).toString
h=t.a(m.a(A.q("th",c)))
J.i(h,j.b)
h.className=""
i.appendChild(h).toString
g=t.a(m.a(A.q("small",c)))
J.i(g,j.a)
g.className=""
h.appendChild(g).toString
l=j.gE()
h=t.a(m.a(A.q("td",c)))
J.i(h,""+l)
h.className=""
i.appendChild(h).toString
l=j.gL()
h=t.a(m.a(A.q("td",c)))
J.i(h,""+l)
h.className=""
i.appendChild(h).toString
f=j.gE()+j.gL()
l=B.j.a5(f>0?j.gE()/f*100:0,1)
h=t.a(m.a(A.q("td",c)))
J.i(h,l+"%")
h.className=""
i.appendChild(h).toString
i=t.a(m.a(A.q("span",c)))
J.i(i,"")
i.className="bar"
h.appendChild(i).toString
l=i.style
l.toString
f=j.gE()+j.gL()
e=B.j.a5(f>0?j.gE()/f*100:0,1)
d=B.m.a8(l,"--pct")
l.setProperty(d,e+"%","")}},
dx(a){var t,s,r,q,p,o="aria-pressed"
$.eE=a
t=document
s=t.getElementById("register")
s.toString
r=u.z
r.a(s)
q=t.getElementById("dayLabel")
q.toString
r.a(q).hidden=a
s.hidden=a
s=t.getElementById("reports")
s.toString
q=!a
r.a(s).hidden=q
s=t.getElementById("take")
s.toString
p=u.o
p.a(r.a(s)).setAttribute(o,""+q)
t=t.getElementById("review")
t.toString
p.a(r.a(t)).setAttribute(o,""+a)
if(a)A.d1()},
i0(){var t,s,r,q,p,o,n,m,l,k,j,i="click"
try{t=window.localStorage.getItem("sams.fictional.v1")
if(t!=null){s=u.N
s=new A.bB(A.dN(s,s),$.aF())
s.aV(B.t.aM(0,t,null))
$.eq=s}}catch(r){if(A.bX(r) instanceof A.aI)A.d7("Invalid demo records were ignored. Save a session to start fresh.")
else A.d7("Storage unavailable. Your changes may only last in this tab.")}for(s=u.z,q=u.g,p=u.h,o=0;o<5;++o){n=B.k[o]
m=document.getElementById("course")
m.toString
m=q.a(s.a(m))
l=s.a(p.a(A.q("option",null)))
J.i(l,n)
l.className=""
m.appendChild(l).toString}for(o=0;o<3;++o){k=B.d[o]
m=document.getElementById("section")
m.toString
m=q.a(s.a(m))
l=s.a(p.a(A.q("option",null)))
J.i(l,k)
l.className=""
m.appendChild(l).toString}for(q=["day","from","to"],p=u.S,o=0;o<3;++o){j=q[o]
m=document.getElementById(j)
m.toString
B.e.saU(p.a(s.a(m)),$.aF())}for(q=["course","section","day"],o=0;o<3;++o){j=q[o]
p=document.getElementById(j)
p.toString
A.Q(s.a(p),A.i1(),"change")}for(q=["from","to"],o=0;o<2;++o){j=q[o]
p=document.getElementById(j)
p.toString
A.Q(s.a(p),A.i2(),"change")}q=document
p=q.getElementById("all")
p.toString
m=u.o
A.Q(m.a(s.a(p)),new A.cT(),i)
p=q.getElementById("save")
p.toString
A.Q(m.a(s.a(p)),A.i3(),i)
p=q.getElementById("take")
p.toString
A.Q(m.a(s.a(p)),new A.cU(),i)
p=q.getElementById("review")
p.toString
A.Q(m.a(s.a(p)),new A.cV(),i)
p=q.getElementById("clear")
p.toString
A.Q(m.a(s.a(p)),new A.cW(),i)
p=q.getElementById("pdf")
p.toString
A.Q(m.a(s.a(p)),new A.cX(),i)
p=q.getElementById("csv")
p.toString
A.Q(m.a(s.a(p)),new A.cY(),i)
q=q.getElementById("reset")
q.toString
A.Q(m.a(s.a(q)),new A.cZ(),i)
A.d4()},
d0:function d0(a){this.a=a},
d2:function d2(a,b){this.a=a
this.b=b},
cO:function cO(a){this.a=a},
cT:function cT(){},
cU:function cU(){},
cV:function cV(){},
cW:function cW(){},
cX:function cX(){},
cY:function cY(){},
cZ:function cZ(){},
hO(a){return B.a.t(a.S(),0,10)},
eG(a){var t=A.fl(a)
return t!=null&&B.a.t(t.S(),0,10)===a&&A.R(t)>=2000&&A.R(t)<=9999},
dX(a){var t=u.N
t=new A.bB(A.dN(t,t),B.a.t(a.S(),0,10))
t.au(a)
return t},
bB:function bB(a,b){this.a=a
this.b=b},
ch:function ch(a){this.a=a},
ci:function ci(a){this.a=a},
cj:function cj(a,b){this.a=a
this.b=b},
ck:function ck(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cg:function cg(){},
cf:function cf(){},
az:function az(a,b,c){this.a=a
this.b=b
this.c=c},
co:function co(){},
cn:function cn(){},
i7(a,b,c){var t,s,r=(self.URL||self.webkitURL).createObjectURL(A.fb([a],c))
r.toString
t=document
s=t.createElement("a")
s.toString
B.p.saS(s,r)
B.p.saO(s,b)
t.body.appendChild(s).toString
s.click()
t=s.parentNode
if(t!=null)t.removeChild(s).toString
A.fF(B.E,new A.d3(r))},
d3:function d3(a){this.a=a},
ib(a){throw A.w(new A.bx("Field '"+a+"' has been assigned during initialization."),new Error())},
da(){var t=window.navigator.userAgent
t.toString
return t}},B={}
var w=[A,J,B]
var $={}
A.db.prototype={}
J.aJ.prototype={
I(a,b){return a===b},
gm(a){return A.bA(a)},
h(a){return"Instance of '"+A.ce(a)+"'"},
gG(a){return A.ao(A.di(this))}}
J.bt.prototype={
h(a){return String(a)},
gm(a){return a?519018:218159},
gG(a){return A.ao(u.y)},
$ia0:1,
$ia3:1}
J.aL.prototype={
I(a,b){return null==b},
h(a){return"null"},
gm(a){return 0},
$ia0:1}
J.x.prototype={}
J.ah.prototype={
gm(a){return 0},
h(a){return String(a)}}
J.bz.prototype={}
J.a9.prototype={}
J.a8.prototype={
h(a){var t=a[$.eI()]
if(t==null)return this.ar(a)
return"JavaScript function for "+J.bg(t)},
$iaf:1}
J.aN.prototype={
gm(a){return 0},
h(a){return String(a)}}
J.aO.prototype={
gm(a){return 0},
h(a){return String(a)}}
J.v.prototype={
p(a,b){A.C(a).c.a(b)
a.$flags&1&&A.d6(a,29)
a.push(b)},
ab(a,b){A.C(a).i("h<1>").a(b)
a.$flags&1&&A.d6(a,"addAll",2)
this.aw(a,b)
return},
aw(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.f(A.W(a))
for(s=0;s<t;++s)a.push(b[s])},
a3(a,b,c){var t=A.C(a)
return new A.L(a,t.C(c).i("1(2)").a(b),t.i("@<1>").C(c).i("L<1,2>"))},
u(a,b){if(!(b>=0&&b<a.length))return A.e(a,b)
return a[b]},
gaf(a){if(a.length>0)return a[0]
throw A.f(A.dJ())},
gai(a){var t=a.length
if(t>0)return a[t-1]
throw A.f(A.dJ())},
an(a){var t,s,r,q,p,o
a.$flags&2&&A.d6(a,"sort")
t=a.length
if(t<2)return
if(t===2){s=a[0]
r=a[1]
q=J.dK(s,r)
if(typeof q!=="number")return q.b0()
if(q>0){a[0]=r
a[1]=s}return}p=0
if(A.C(a).c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.be(J.hi(),2))
if(p>0)this.aD(a,p)},
aD(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
gv(a){return a.length===0},
h(a){return A.fo(a,"[","]")},
gn(a){return new J.V(a,a.length,A.C(a).i("V<1>"))},
gm(a){return A.bA(a)},
gj(a){return a.length},
K(a,b,c){var t
A.C(a).c.a(c)
a.$flags&2&&A.d6(a)
t=a.length
if(b>=t)throw A.f(A.et(a,b))
a[b]=c},
$ir:1,
$ih:1,
$iI:1}
J.c5.prototype={}
J.V.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.d5(r)
throw A.f(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iA:1}
J.aw.prototype={
q(a,b){var t
A.ef(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gR(b)
if(this.gR(a)===t)return 0
if(this.gR(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gR(a){return a===0?1/a<0:a<0},
aW(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.df(""+a+".round()"))},
a5(a,b){var t
if(b>20)throw A.f(A.ak(b,0,20,"fractionDigits",null))
t=a.toFixed(b)
if(a===0&&this.gR(a))return"-"+t
return t},
h(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gm(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
a6(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
N(a,b){return(a|0)===a?a/b|0:this.aH(a,b)},
aH(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.f(A.df("Result of truncating division is "+A.j(t)+": "+A.j(a)+" ~/ "+b))},
aa(a,b){var t
if(a>0)t=this.aF(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
aF(a,b){return b>31?0:a>>>b},
gG(a){return A.ao(u.H)},
$iH:1,
$iK:1}
J.aK.prototype={
gG(a){return A.ao(u.p)},
$ia0:1,
$iT:1}
J.bu.prototype={
gG(a){return A.ao(u.i)},
$ia0:1}
J.a7.prototype={
ac(a,b){return new A.bU(b,a,0)},
ao(a,b){var t=A.n(a.split(b),u.s)
return t},
ap(a,b){var t=b.length
if(t>a.length)return!1
return b===a.substring(0,t)},
t(a,b,c){return a.substring(b,A.dV(b,c,a.length))},
W(a,b){return this.t(a,b,null)},
U(a,b){var t,s
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.C)
for(t=a,s="";!0;){if((b&1)===1)s=t+s
b=b>>>1
if(b===0)break
t+=t}return s},
a4(a,b,c){var t=b-a.length
if(t<=0)return a
return this.U(c,t)+a},
O(a,b,c){var t=a.length
if(c>t)throw A.f(A.ak(c,0,t,null,null))
return A.i8(a,b,c)},
aJ(a,b){return this.O(a,b,0)},
q(a,b){var t
A.z(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
h(a){return a},
gm(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gG(a){return A.ao(u.N)},
gj(a){return a.length},
$ia0:1,
$iH:1,
$icd:1,
$id:1}
A.bx.prototype={
h(a){return"LateInitializationError: "+this.a}}
A.cl.prototype={}
A.r.prototype={}
A.y.prototype={
gn(a){var t=this
return new A.ai(t,t.gj(t),A.bb(t).i("ai<y.E>"))},
gv(a){return this.gj(this)===0},
ah(a,b){var t,s,r,q=this,p=q.gj(q)
if(b.length!==0){if(p===0)return""
t=A.j(q.u(0,0))
if(p!==q.gj(q))throw A.f(A.W(q))
for(s=t,r=1;r<p;++r){s=s+b+A.j(q.u(0,r))
if(p!==q.gj(q))throw A.f(A.W(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.j(q.u(0,r))
if(p!==q.gj(q))throw A.f(A.W(q))}return s.charCodeAt(0)==0?s:s}},
a3(a,b,c){var t=A.bb(this)
return new A.L(this,t.C(c).i("1(y.E)").a(b),t.i("@<y.E>").C(c).i("L<1,2>"))}}
A.ai.prototype={
gl(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.gj(r)
if(s.b!==q)throw A.f(A.W(r))
t=s.c
if(t>=q){s.d=null
return!1}s.d=r.u(0,t);++s.c
return!0},
$iA:1}
A.a_.prototype={
gn(a){var t=this.a
return new A.aU(t.gn(t),this.b,A.bb(this).i("aU<1,2>"))},
gj(a){var t=this.a
return t.gj(t)}}
A.aH.prototype={$ir:1}
A.aU.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gl())
return!0}t.a=null
return!1},
gl(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iA:1}
A.L.prototype={
gj(a){return J.bZ(this.a)},
u(a,b){return this.b.$1(J.f3(this.a,b))}}
A.P.prototype={
gn(a){return new A.b3(J.dA(this.a),this.b,this.$ti.i("b3<1>"))}}
A.b3.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iA:1}
A.b_.prototype={
gj(a){return this.a.length},
u(a,b){var t=this.a,s=t.length,r=s-1-b
if(!(r>=0))return A.e(t,r)
return t[r]}}
A.cp.prototype={
A(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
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
A.aV.prototype={
h(a){return"Null check operator used on a null value"}}
A.bv.prototype={
h(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.bJ.prototype={
h(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.cc.prototype={
h(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.b6.prototype={
h(a){var t,s=this.b
if(s!=null)return s
s=this.a
t=s!==null&&typeof s==="object"?s.stack:null
return this.b=t==null?"":t},
$idZ:1}
A.a5.prototype={
h(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.eF(s==null?"unknown":s)+"'"},
$iaf:1,
gb_(){return this},
$C:"$1",
$R:1,
$D:null}
A.bk.prototype={$C:"$0",$R:0}
A.bl.prototype={$C:"$2",$R:2}
A.bH.prototype={}
A.bE.prototype={
h(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.eF(t)+"'"}}
A.au.prototype={
I(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.au))return!1
return this.$_target===b.$_target&&this.a===b.a},
gm(a){return(A.ez(this.a)^A.bA(this.$_target))>>>0},
h(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.ce(this.a)+"'")}}
A.bC.prototype={
h(a){return"RuntimeError: "+this.a}}
A.aP.prototype={
gj(a){return this.a},
gv(a){return this.a===0},
gD(a){return new A.Z(this,this.$ti.i("Z<1>"))},
gae(a){return new A.aR(this,this.$ti.i("aR<1,2>"))},
P(a,b){var t=this.b
if(t==null)return!1
return t[b]!=null},
B(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.aT(b)},
aT(a){var t,s,r=this.d
if(r==null)return null
t=r[J.bY(a)&1073741823]
s=this.ag(t,a)
if(s<0)return null
return t[s].b},
K(a,b,c){var t,s,r,q,p,o,n=this,m=n.$ti
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.a7(t==null?n.b=n.a_():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.a7(s==null?n.c=n.a_():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.a_()
q=J.bY(b)&1073741823
p=r[q]
if(p==null)r[q]=[n.a0(b,c)]
else{o=n.ag(p,b)
if(o>=0)p[o].b=c
else p.push(n.a0(b,c))}}},
F(a,b){var t,s,r=this
r.$ti.i("~(1,2)").a(b)
t=r.e
s=r.r
for(;t!=null;){b.$2(t.a,t.b)
if(s!==r.r)throw A.f(A.W(r))
t=t.c}},
a7(a,b,c){var t,s=this.$ti
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.a0(b,c)
else t.b=c},
a0(a,b){var t=this,s=t.$ti,r=new A.c9(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
ag(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.eZ(a[s].a,b))return s
return-1},
h(a){return A.dO(this)},
a_(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t}}
A.c9.prototype={}
A.Z.prototype={
gj(a){return this.a.a},
gv(a){return this.a.a===0},
gn(a){var t=this.a
return new A.aT(t,t.r,t.e,this.$ti.i("aT<1>"))}}
A.aT.prototype={
gl(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.f(A.W(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iA:1}
A.aR.prototype={
gj(a){return this.a.a},
gn(a){var t=this.a
return new A.aS(t,t.r,t.e,this.$ti.i("aS<1,2>"))}}
A.aS.prototype={
gl(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.f(A.W(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.J(t.a,t.b,s.$ti.i("J<1,2>"))
s.c=t.c
return!0}},
$iA:1}
A.cP.prototype={
$1(a){return this.a(a)},
$S:3}
A.cQ.prototype={
$2(a,b){return this.a(a,b)},
$S:8}
A.cR.prototype={
$1(a){return this.a(A.z(a))},
$S:9}
A.aM.prototype={
h(a){return"RegExp/"+this.a+"/"+this.b.flags},
gaB(){var t=this,s=t.c
if(s!=null)return s
s=t.b
return t.c=A.dL(t.a,s.multiline,!s.ignoreCase,s.unicode,s.dotAll,"g")},
aR(a){var t=this.b.exec(a)
if(t==null)return null
return new A.b5(t)},
ac(a,b){return new A.bL(this,b,0)},
aA(a,b){var t,s=this.gaB()
if(s==null)s=u.K.a(s)
s.lastIndex=b
t=s.exec(a)
if(t==null)return null
return new A.b5(t)},
$icd:1,
$ifB:1}
A.b5.prototype={$iax:1,$iaZ:1}
A.bL.prototype={
gn(a){return new A.bM(this.a,this.b,this.c)}}
A.bM.prototype={
gl(){var t=this.d
return t==null?u.F.a(t):t},
k(){var t,s,r,q,p,o,n=this,m=n.b
if(m==null)return!1
t=n.c
s=m.length
if(t<=s){r=n.a
q=r.aA(m,t)
if(q!=null){n.d=q
t=q.b
p=t.index
o=p+t[0].length
if(p===o){t=!1
if(r.b.unicode){r=n.c
p=r+1
if(p<s){if(!(r>=0&&r<s))return A.e(m,r)
r=m.charCodeAt(r)
if(r>=55296&&r<=56319){if(!(p>=0))return A.e(m,p)
t=m.charCodeAt(p)
t=t>=56320&&t<=57343}}}o=(t?o+1:o)+1}n.c=o
return!0}}n.b=n.d=null
return!1},
$iA:1}
A.bG.prototype={$iax:1}
A.bU.prototype={
gn(a){return new A.bV(this.a,this.b,this.c)}}
A.bV.prototype={
k(){var t,s,r=this,q=r.c,p=r.b,o=p.length,n=r.a,m=n.length
if(q+o>m){r.d=null
return!1}t=n.indexOf(p,q)
if(t<0){r.c=m+1
r.d=null
return!1}s=t+o
r.d=new A.bG(t,p)
r.c=s===r.c?s+1:s
return!0},
gl(){var t=this.d
t.toString
return t},
$iA:1}
A.O.prototype={
i(a){return A.cG(v.typeUniverse,this,a)},
C(a){return A.h_(v.typeUniverse,this,a)}}
A.bQ.prototype={}
A.cE.prototype={
h(a){return A.D(this.a,null)}}
A.bP.prototype={
h(a){return this.a}}
A.b7.prototype={}
A.cs.prototype={
$1(a){var t=this.a,s=t.a
t.a=null
s.$0()},
$S:10}
A.cr.prototype={
$1(a){var t,s
this.a.a=u.M.a(a)
t=this.b
s=this.c
t.firstChild?t.removeChild(s):t.appendChild(s)},
$S:11}
A.ct.prototype={
$0(){this.a.$0()},
$S:4}
A.cu.prototype={
$0(){this.a.$0()},
$S:4}
A.cC.prototype={
av(a,b){if(self.setTimeout!=null)self.setTimeout(A.be(new A.cD(this,b),0),a)
else throw A.f(A.df("`setTimeout()` not found."))}}
A.cD.prototype={
$0(){this.b.$0()},
$S:0}
A.bN.prototype={}
A.cI.prototype={}
A.cK.prototype={
$0(){A.fn(this.a,this.b)},
$S:0}
A.cA.prototype={
aX(a){var t,s,r
u.M.a(a)
try{if(B.l===$.bK){a.$0()
return}A.hy(null,null,this,a,u.q)}catch(r){t=A.bX(r)
s=A.hT(r)
A.hx(u.K.a(t),u.l.a(s))}},
aI(a){return new A.cB(this,u.M.a(a))}}
A.cB.prototype={
$0(){return this.a.aX(this.b)},
$S:0}
A.l.prototype={
F(a,b){var t,s,r,q=A.ab(a)
q.i("~(l.K,l.V)").a(b)
for(t=J.dA(this.gD(a)),q=q.i("l.V");t.k();){s=t.gl()
r=this.B(a,s)
b.$2(s,r==null?q.a(r):r)}},
gae(a){return J.f8(this.gD(a),new A.ca(a),A.ab(a).i("J<l.K,l.V>"))},
gj(a){return J.bZ(this.gD(a))},
gv(a){return J.f6(this.gD(a))},
h(a){return A.dO(a)},
$iaj:1}
A.ca.prototype={
$1(a){var t=this.a,s=A.ab(t)
s.i("l.K").a(a)
t=J.f_(t,a)
if(t==null)t=s.i("l.V").a(t)
return new A.J(a,t,s.i("J<l.K,l.V>"))},
$S(){return A.ab(this.a).i("J<l.K,l.V>(l.K)")}}
A.cb.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.j(a)
s.a=(s.a+=t)+": "
t=A.j(b)
s.a+=t},
$S:5}
A.bR.prototype={
B(a,b){var t,s=this.b
if(s==null)return this.c.B(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.aC(b):t}},
gj(a){return this.b==null?this.c.a:this.M().length},
gv(a){return this.gj(0)===0},
gD(a){var t
if(this.b==null){t=this.c
return new A.Z(t,t.$ti.i("Z<1>"))}return new A.bS(this)},
F(a,b){var t,s,r,q,p=this
u.x.a(b)
if(p.b==null)return p.c.F(0,b)
t=p.M()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.cJ(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.f(A.W(p))}},
M(){var t=u.Y.a(this.c)
if(t==null)t=this.c=A.n(Object.keys(this.a),u.s)
return t},
aC(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.cJ(this.a[a])
return this.b[a]=t}}
A.bS.prototype={
gj(a){return this.a.gj(0)},
u(a,b){var t=this.a
if(t.b==null)t=t.gD(0).u(0,b)
else{t=t.M()
if(!(b<t.length))return A.e(t,b)
t=t[b]}return t},
gn(a){var t=this.a
if(t.b==null){t=t.gD(0)
t=t.gn(t)}else{t=t.M()
t=new J.V(t,t.length,A.C(t).i("V<1>"))}return t}}
A.bm.prototype={}
A.bo.prototype={}
A.aQ.prototype={
h(a){var t=A.bp(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.bw.prototype={
h(a){return"Cyclic error in JSON stringify"}}
A.c6.prototype={
aM(a,b,c){var t=A.hv(b,this.gaN().a)
return t},
aP(a,b){var t=A.fL(a,this.gaQ().b,null)
return t},
gaQ(){return B.J},
gaN(){return B.I}}
A.c8.prototype={}
A.c7.prototype={}
A.cy.prototype={
am(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.a.t(a,s,r)
s=r+1
p=A.t(92)
t.a+=p
p=A.t(117)
t.a+=p
p=A.t(100)
t.a+=p
p=q>>>8&15
p=A.t(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.t(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.t(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.a.t(a,s,r)
s=r+1
p=A.t(92)
t.a+=p
switch(q){case 8:p=A.t(98)
t.a+=p
break
case 9:p=A.t(116)
t.a+=p
break
case 10:p=A.t(110)
t.a+=p
break
case 12:p=A.t(102)
t.a+=p
break
case 13:p=A.t(114)
t.a+=p
break
default:p=A.t(117)
t.a+=p
p=A.t(48)
t.a+=p
p=A.t(48)
t.a+=p
p=q>>>4&15
p=A.t(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.t(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.a.t(a,s,r)
s=r+1
p=A.t(92)
t.a+=p
p=A.t(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.a.t(a,s,n)},
X(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.f(new A.bw(a,null))}B.b.p(t,a)},
T(a){var t,s,r,q,p=this
if(p.al(a))return
p.X(a)
try{t=p.b.$1(a)
if(!p.al(t)){r=A.dM(a,null,p.ga9())
throw A.f(r)}r=p.a
if(0>=r.length)return A.e(r,-1)
r.pop()}catch(q){s=A.bX(q)
r=A.dM(a,s,p.ga9())
throw A.f(r)}},
al(a){var t,s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
t=q.c
s=B.j.h(a)
t.a+=s
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){t=q.c
t.a+='"'
q.am(a)
t.a+='"'
return!0}else if(u.j.b(a)){q.X(a)
q.aY(a)
t=q.a
if(0>=t.length)return A.e(t,-1)
t.pop()
return!0}else if(u.f.b(a)){q.X(a)
r=q.aZ(a)
t=q.a
if(0>=t.length)return A.e(t,-1)
t.pop()
return r}else return!1},
aY(a){var t,s,r=this.c
r.a+="["
t=a.length
if(t!==0){if(0>=t)return A.e(a,0)
this.T(a[0])
for(s=1;s<a.length;++s){r.a+=","
this.T(a[s])}}r.a+="]"},
aZ(a){var t,s,r,q,p,o=this,n={},m=J.cM(a)
if(m.gv(a)){o.c.a+="{}"
return!0}t=m.gj(a)*2
s=A.fu(t,null,u.X)
r=n.a=0
n.b=!0
m.F(a,new A.cz(n,s))
if(!n.b)return!1
m=o.c
m.a+="{"
for(q='"';r<t;r+=2,q=',"'){m.a+=q
o.am(A.z(s[r]))
m.a+='":'
p=r+1
if(!(p<t))return A.e(s,p)
o.T(s[p])}m.a+="}"
return!0}}
A.cz.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.b.K(t,s.a++,a)
B.b.K(t,s.a++,b)},
$S:5}
A.cx.prototype={
ga9(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.X.prototype={
I(a,b){if(b==null)return!1
return b instanceof A.X&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gm(a){return A.fx(this.a,this.b)},
q(a,b){var t
u.k.a(b)
t=B.c.q(this.a,b.a)
if(t!==0)return t
return B.c.q(this.b,b.b)},
h(a){var t=this,s=A.dG(A.R(t)),r=A.Y(A.aX(t)),q=A.Y(A.aW(t)),p=A.Y(A.dQ(t)),o=A.Y(A.dS(t)),n=A.Y(A.dT(t)),m=A.c0(A.dR(t)),l=t.b,k=l===0?"":A.c0(l)
l=s+"-"+r
if(t.c)return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+" "+p+":"+o+":"+n+"."+m+k},
S(){var t=this,s=A.R(t)>=-9999&&A.R(t)<=9999?A.dG(A.R(t)):A.fk(A.R(t)),r=A.Y(A.aX(t)),q=A.Y(A.aW(t)),p=A.Y(A.dQ(t)),o=A.Y(A.dS(t)),n=A.Y(A.dT(t)),m=A.c0(A.dR(t)),l=t.b,k=l===0?"":A.c0(l)
l=s+"-"+r
if(t.c)return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k+"Z"
else return l+"-"+q+"T"+p+":"+o+":"+n+"."+m+k},
$iH:1}
A.c2.prototype={
$1(a){if(a==null)return 0
return A.aD(a)},
$S:6}
A.c3.prototype={
$1(a){var t,s,r
if(a==null)return 0
for(t=a.length,s=0,r=0;r<6;++r){s*=10
if(r<t){if(!(r<t))return A.e(a,r)
s+=a.charCodeAt(r)^48}}return s},
$S:6}
A.a6.prototype={
I(a,b){if(b==null)return!1
return b instanceof A.a6&&this.a===b.a},
gm(a){return B.c.gm(this.a)},
q(a,b){return B.c.q(this.a,u.d.a(b).a)},
h(a){var t,s,r,q=this.a,p=q%36e8,o=B.c.N(p,6e7)
p%=6e7
t=o<10?"0":""
s=B.c.N(p,1e6)
r=s<10?"0":""
return""+(q/36e8|0)+":"+t+o+":"+r+s+"."+B.a.a4(B.c.h(p%1e6),6,"0")},
$iH:1}
A.k.prototype={}
A.bi.prototype={
h(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.bp(t)
return"Assertion failed"}}
A.b1.prototype={}
A.a4.prototype={
gZ(){return"Invalid argument"+(!this.a?"(s)":"")},
gY(){return""},
h(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.gZ()+r+p
if(!t.a)return o
return o+t.gY()+": "+A.bp(t.ga2())},
ga2(){return this.b}}
A.aY.prototype={
ga2(){return A.eg(this.b)},
gZ(){return"RangeError"},
gY(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.j(r):""
else if(r==null)t=": Not greater than or equal to "+A.j(s)
else if(r>s)t=": Not in inclusive range "+A.j(s)+".."+A.j(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.j(s)
return t}}
A.bs.prototype={
ga2(){return A.bW(this.b)},
gZ(){return"RangeError"},
gY(){if(A.bW(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gj(a){return this.f}}
A.b2.prototype={
h(a){return"Unsupported operation: "+this.a}}
A.bI.prototype={
h(a){return"UnimplementedError: "+this.a}}
A.bD.prototype={
h(a){return"Bad state: "+this.a}}
A.bn.prototype={
h(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.bp(t)+"."}}
A.by.prototype={
h(a){return"Out of Memory"},
$ik:1}
A.b0.prototype={
h(a){return"Stack Overflow"},
$ik:1}
A.cv.prototype={
h(a){return"Exception: "+this.a}}
A.aI.prototype={
h(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException",r=this.b
if(typeof r=="string"){if(r.length>78)r=B.a.t(r,0,75)+"..."
return s+"\n"+r}else return s}}
A.h.prototype={
a3(a,b,c){var t=A.bb(this)
return A.fw(this,t.C(c).i("1(h.E)").a(b),t.i("h.E"),c)},
gj(a){var t,s=this.gn(this)
for(t=0;s.k();)++t
return t},
gv(a){return!this.gn(this).k()},
u(a,b){var t,s=this.gn(this)
for(t=b;s.k();){if(t===0)return s.gl();--t}throw A.f(A.dI(b,b-t,this,"index"))},
h(a){return A.fp(this,"(",")")}}
A.J.prototype={
h(a){return"MapEntry("+A.j(this.a)+": "+A.j(this.b)+")"}}
A.N.prototype={
gm(a){return A.m.prototype.gm.call(this,0)},
h(a){return"null"}}
A.m.prototype={$im:1,
I(a,b){return this===b},
gm(a){return A.bA(this)},
h(a){return"Instance of '"+A.ce(this)+"'"},
gG(a){return A.hS(this)},
toString(){return this.h(this)}}
A.ay.prototype={
gj(a){return this.a.length},
h(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ifD:1}
A.c.prototype={$ic:1}
A.aG.prototype={
saO(a,b){a.download=b},
saS(a,b){a.href=b},
h(a){var t=String(a)
t.toString
return t}}
A.bh.prototype={
h(a){var t=String(a)
t.toString
return t}}
A.ac.prototype={$iac:1}
A.ad.prototype={
gj(a){return a.length}}
A.av.prototype={
a8(a,b){var t=$.eH(),s=t[b]
if(typeof s=="string")return s
s=this.aG(a,b)
t[b]=s
return s},
aG(a,b){var t,s=b.replace(/^-ms-/,"ms-").replace(/-([\da-z])/ig,function(c,d){return d.toUpperCase()})
s.toString
s=s in a
s.toString
if(s)return b
t=$.eK()+b
s=t in a
s.toString
if(s)return t
return b},
aE(a,b,c,d){a.setProperty(b,c,"")},
gj(a){var t=a.length
t.toString
return t}}
A.c_.prototype={}
A.c4.prototype={
h(a){var t=String(a)
t.toString
return t}}
A.b.prototype={
h(a){var t=a.localName
t.toString
return t},
$ib:1}
A.a.prototype={$ia:1}
A.bq.prototype={
az(a,b,c,d){return a.addEventListener(b,A.be(u.A.a(c),1),d)}}
A.br.prototype={
gj(a){return a.length}}
A.ag.prototype={
saU(a,b){a.max=b},
sH(a,b){a.value=b},
$iag:1}
A.M.prototype={
h(a){var t=a.nodeValue
return t==null?this.aq(a):t},
sak(a,b){a.textContent=b}}
A.al.prototype={
gj(a){return a.length},
sJ(a,b){a.selectedIndex=b},
$ial:1}
A.bF.prototype={
B(a,b){return a.getItem(A.z(b))},
F(a,b){var t,s,r
u._.a(b)
for(t=0;!0;++t){s=a.key(t)
if(s==null)return
r=a.getItem(s)
r.toString
b.$2(s,r)}},
gD(a){var t=A.n([],u.s)
this.F(a,new A.cm(t))
return t},
gj(a){var t=a.length
t.toString
return t},
gv(a){return a.key(0)==null},
$iaj:1}
A.cm.prototype={
$2(a,b){return B.b.p(this.a,a)},
$S:12}
A.b4.prototype={
a1(a,b){var t=a.confirm(b)
t.toString
return t}}
A.bO.prototype={}
A.bT.prototype={}
A.d0.prototype={
$1(a){u.B.a(a)
return this.a.$0()},
$S:13}
A.d2.prototype={
$0(){var t=$.U,s=this.a,r=A.dV(s,s+1,t.length)
return A.er(t.substring(0,s)+this.b+t.substring(r))},
$S:0}
A.cO.prototype={
$0(){var t,s=this.a
if(s!==$.G())if($.ap){t=window
t.toString
t=B.o.a1(t,"Discard unsaved changes to this session?")}else t=!0
else t=!1
if(t){$.dn=s
A.d4()
s=document.getElementById("day")
s.toString
u.z.a(s).focus()}},
$S:0}
A.cT.prototype={
$0(){return A.er(B.a.U("P",$.U.length))},
$S:0}
A.cU.prototype={
$0(){return A.dx(!1)},
$S:0}
A.cV.prototype={
$0(){return A.dx(!0)},
$S:0}
A.cW.prototype={
$0(){var t,s,r=document,q=r.getElementById("from")
q.toString
t=u.z
s=u.S
q=s.a(t.a(q))
r=r.getElementById("to")
r.toString
B.e.sH(s.a(t.a(r)),"")
B.e.sH(q,"")
A.d1()},
$S:0}
A.cX.prototype={
$0(){return window.print()},
$S:0}
A.cY.prototype={
$0(){var t=$.F().aK($.u,$.o,$.as),s=$.o
if(!(s>=0&&s<3))return A.e(B.d,s)
return A.i7(t,"SAMS-"+B.d[s]+"-"+A.j(B.b.gai($.as))+".csv","text/csv;charset=utf-8")},
$S:0}
A.cZ.prototype={
$0(){var t,s,r,q=window
q.toString
if(!B.o.a1(q,"Reset all demo classes and restore the sample sessions in this browser?"))return
$.eq=A.dX($.d8())
$.u=$.o=0
$.dn=$.aF()
q=document
t=q.getElementById("from")
t.toString
s=u.z
r=u.S
t=r.a(s.a(t))
q=q.getElementById("to")
q.toString
B.e.sH(r.a(s.a(q)),"")
B.e.sH(t,"")
A.eB()
A.dx(!1)
A.d4()},
$S:0}
A.bB.prototype={
au(a){var t,s,r,q,p
for(t=0;t<3;++t){s=A.R(a)
r=A.aX(a)
q=A.aW(a)-t-1
p=A.dU(s,r,q,0,0,0,0,0,!1)
if(p==null)p=864e14
if(p===864e14)A.bf(A.d9("("+s+", "+r+", "+q+", 0, 0, 0, 0, 0)"))
this.V(0,0,B.a.t(new A.X(p,0,!1).S(),0,10),B.N[t])}},
V(a,b,c,d){var t=!0
if(a>=0)if(a<5)if(b>=0)if(b<3)if(A.eG(c))if(B.a.q(c,this.b)<=0){if(!(b>=0&&b<3))return A.e(B.h,b)
t=d.length!==8||B.a.aJ(d,A.dW("[^PA]"))}if(t)throw A.f(A.ae("Invalid session",null))
this.a.K(0,""+a+"/"+b+"/"+c,d)},
aV(a){var t,s,r,q,p
if(!u.c.b(a))throw A.f(A.ae("Invalid register",null))
for(t=J.f5(a),t=t.gn(t);t.k();){s=t.gl()
r=J.f9(s.a,"/")
q=r.length
if(q!==3||typeof s.b!="string")throw A.f(A.ae("Invalid record",null))
if(0>=q)return A.e(r,0)
q=A.aD(r[0])
if(1>=r.length)return A.e(r,1)
p=A.aD(r[1])
if(2>=r.length)return A.e(r,2)
this.V(q,p,r[2],A.z(s.b))}},
ad(a,b,c,d){var t=""+a+"/"+b+"/",s=this.a,r=s.$ti.i("Z<1>"),q=r.i("a_<h.E,d>"),p=q.i("P<h.E>")
s=A.ft(new A.P(new A.a_(new A.P(new A.Z(s,r),r.i("a3(h.E)").a(new A.ch(t)),r.i("P<h.E>")),r.i("d(h.E)").a(new A.ci(t)),q),q.i("a3(h.E)").a(new A.cj(c,d)),p),p.i("h.E"))
B.b.an(s)
return s},
aL(a,b){return this.ad(a,b,"","")},
aj(a,b,c){u.a.a(c)
if(!(b>=0&&b<3))return A.e(B.h,b)
return A.fv(8,new A.ck(this,c,a,b),u.n)},
aK(a,b,c){var t,s,r,q,p,o,n,m
u.a.a(c)
t=u.s
s=A.n(["Course","Section","Roll","Student"],t)
B.b.ab(s,c)
s.push("Present")
s.push("Absent")
s.push("Attendance")
s=A.n([s],u.E)
for(r=this.aj(a,b,c),q=r.length,p=0;p<r.length;r.length===q||(0,A.d5)(r),++p){o=r[p]
if(!(a>=0&&a<5))return A.e(B.k,a)
n=B.k[a]
if(!(b>=0&&b<3))return A.e(B.d,b)
n=A.n([n,B.d[b],o.a,o.b],t)
B.b.ab(n,o.c)
n.push(B.c.h(o.gE()))
n.push(B.c.h(o.gL()))
m=o.gE()+o.gL()
n.push(B.j.a5(m>0?o.gE()/m*100:0,1)+"%")
s.push(n)}return new A.L(s,u.m.a(new A.cg()),u.O).ah(0,"\r\n")+"\r\n"}}
A.ch.prototype={
$1(a){return B.a.ap(A.z(a),this.a)},
$S:1}
A.ci.prototype={
$1(a){return B.a.W(A.z(a),this.a.length)},
$S:7}
A.cj.prototype={
$1(a){var t
A.z(a)
if(B.a.q(a,this.a)>=0){t=this.b
t=t.length===0||B.a.q(a,t)<=0}else t=!1
return t},
$S:1}
A.ck.prototype={
$1(a){var t,s,r,q,p,o,n,m=this,l=A.n([],u.s)
for(t=m.b,s=t.length,r=m.a.a,q=m.d,p=""+m.c+"/"+q+"/",o=0;o<t.length;t.length===s||(0,A.d5)(t),++o){n=r.B(0,p+t[o])
if(n==null)n=null
else{if(!(a<n.length))return A.e(n,a)
n=n[a]}l.push(n==null?"-":n)}if(!(q>=0&&q<3))return A.e(B.d,q)
t=B.d[q]
s=B.a.a4(B.c.h(a+1),2,"0")
q=B.h[q]
if(!(a<8))return A.e(q,a)
return new A.az(t+"-"+s,q[a],l)},
$S:14}
A.cg.prototype={
$1(a){var t
u.a.a(a)
t=A.C(a)
return new A.L(a,t.i("d(1)").a(new A.cf()),t.i("L<1,d>")).ah(0,",")},
$S:15}
A.cf.prototype={
$1(a){A.z(a)
return'"'+A.i9(a,'"','""')+'"'},
$S:7}
A.az.prototype={
gE(){var t=this.c,s=A.C(t)
return new A.P(t,s.i("a3(1)").a(new A.co()),s.i("P<1>")).gj(0)},
gL(){var t=this.c,s=A.C(t)
return new A.P(t,s.i("a3(1)").a(new A.cn()),s.i("P<1>")).gj(0)}}
A.co.prototype={
$1(a){return A.z(a)==="P"},
$S:1}
A.cn.prototype={
$1(a){return A.z(a)==="A"},
$S:1}
A.d3.prototype={
$0(){return(self.URL||self.webkitURL).revokeObjectURL(this.a)},
$S:0};(function aliases(){var t=J.aJ.prototype
t.aq=t.h
t=J.ah.prototype
t.ar=t.h})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1,r=hunkHelpers._static_0
t(J,"hi","dK",16)
s(A,"hG","fH",2)
s(A,"hH","fI",2)
s(A,"hI","fJ",2)
r(A,"ep","hA",0)
s(A,"hM","h9",3)
r(A,"i3","i6",0)
r(A,"i1","hK",0)
r(A,"i2","d1",0)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.m,null)
r(A.m,[A.db,J.aJ,J.V,A.k,A.cl,A.h,A.ai,A.aU,A.b3,A.cp,A.cc,A.b6,A.a5,A.l,A.c9,A.aT,A.aS,A.aM,A.b5,A.bM,A.bG,A.bV,A.O,A.bQ,A.cE,A.cC,A.bN,A.cI,A.bm,A.bo,A.cy,A.X,A.a6,A.by,A.b0,A.cv,A.aI,A.J,A.N,A.ay,A.c_,A.bB,A.az])
r(J.aJ,[J.bt,J.aL,J.x,J.aN,J.aO,J.aw,J.a7])
r(J.x,[J.ah,J.v,A.bq,A.bO,A.c4,A.a,A.bT])
r(J.ah,[J.bz,J.a9,J.a8])
s(J.c5,J.v)
r(J.aw,[J.aK,J.bu])
r(A.k,[A.bx,A.b1,A.bv,A.bJ,A.bC,A.bP,A.aQ,A.bi,A.a4,A.b2,A.bI,A.bD,A.bn])
r(A.h,[A.r,A.a_,A.P,A.bL,A.bU])
r(A.r,[A.y,A.Z,A.aR])
s(A.aH,A.a_)
r(A.y,[A.L,A.b_,A.bS])
s(A.aV,A.b1)
r(A.a5,[A.bk,A.bl,A.bH,A.cP,A.cR,A.cs,A.cr,A.ca,A.c2,A.c3,A.d0,A.ch,A.ci,A.cj,A.ck,A.cg,A.cf,A.co,A.cn])
r(A.bH,[A.bE,A.au])
r(A.l,[A.aP,A.bR])
r(A.bl,[A.cQ,A.cb,A.cz,A.cm])
s(A.b7,A.bP)
r(A.bk,[A.ct,A.cu,A.cD,A.cK,A.cB,A.d2,A.cO,A.cT,A.cU,A.cV,A.cW,A.cX,A.cY,A.cZ,A.d3])
s(A.cA,A.cI)
s(A.bw,A.aQ)
s(A.c6,A.bm)
r(A.bo,[A.c8,A.c7])
s(A.cx,A.cy)
r(A.a4,[A.aY,A.bs])
r(A.bq,[A.M,A.b4])
r(A.M,[A.b,A.ad])
s(A.c,A.b)
r(A.c,[A.aG,A.bh,A.ac,A.br,A.ag,A.al])
s(A.av,A.bO)
s(A.bF,A.bT)
t(A.bO,A.c_)
t(A.bT,A.l)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{T:"int",eu:"double",K:"num",d:"String",a3:"bool",N:"Null",I:"List",m:"Object",aj:"Map"},mangledNames:{},types:["~()","a3(d)","~(~())","@(@)","N()","~(m?,m?)","T(d?)","d(d)","@(@,d)","@(d)","N(@)","N(~())","~(d,d)","~(a)","az(T)","d(I<d>)","T(@,@)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti")}
A.fZ(v.typeUniverse,JSON.parse('{"bz":"ah","a9":"ah","a8":"ah","ie":"a","iq":"a","is":"b","ig":"c","it":"c","bt":{"a3":[],"a0":[]},"aL":{"a0":[]},"v":{"I":["1"],"r":["1"],"h":["1"]},"c5":{"v":["1"],"I":["1"],"r":["1"],"h":["1"]},"V":{"A":["1"]},"aw":{"K":[],"H":["K"]},"aK":{"T":[],"K":[],"H":["K"],"a0":[]},"bu":{"K":[],"H":["K"],"a0":[]},"a7":{"d":[],"H":["d"],"cd":[],"a0":[]},"bx":{"k":[]},"r":{"h":["1"]},"y":{"r":["1"],"h":["1"]},"ai":{"A":["1"]},"a_":{"h":["2"],"h.E":"2"},"aH":{"a_":["1","2"],"r":["2"],"h":["2"],"h.E":"2"},"aU":{"A":["2"]},"L":{"y":["2"],"r":["2"],"h":["2"],"y.E":"2","h.E":"2"},"P":{"h":["1"],"h.E":"1"},"b3":{"A":["1"]},"b_":{"y":["1"],"r":["1"],"h":["1"],"y.E":"1","h.E":"1"},"aV":{"k":[]},"bv":{"k":[]},"bJ":{"k":[]},"b6":{"dZ":[]},"a5":{"af":[]},"bk":{"af":[]},"bl":{"af":[]},"bH":{"af":[]},"bE":{"af":[]},"au":{"af":[]},"bC":{"k":[]},"aP":{"l":["1","2"],"aj":["1","2"],"l.K":"1","l.V":"2"},"Z":{"r":["1"],"h":["1"],"h.E":"1"},"aT":{"A":["1"]},"aR":{"r":["J<1,2>"],"h":["J<1,2>"],"h.E":"J<1,2>"},"aS":{"A":["J<1,2>"]},"aM":{"fB":[],"cd":[]},"b5":{"aZ":[],"ax":[]},"bL":{"h":["aZ"],"h.E":"aZ"},"bM":{"A":["aZ"]},"bG":{"ax":[]},"bU":{"h":["ax"],"h.E":"ax"},"bV":{"A":["ax"]},"bP":{"k":[]},"b7":{"k":[]},"l":{"aj":["1","2"]},"bR":{"l":["d","@"],"aj":["d","@"],"l.K":"d","l.V":"@"},"bS":{"y":["d"],"r":["d"],"h":["d"],"y.E":"d","h.E":"d"},"aQ":{"k":[]},"bw":{"k":[]},"X":{"H":["X"]},"a6":{"H":["a6"]},"T":{"K":[],"H":["K"]},"I":{"r":["1"],"h":["1"]},"K":{"H":["K"]},"aZ":{"ax":[]},"d":{"H":["d"],"cd":[]},"bi":{"k":[]},"b1":{"k":[]},"a4":{"k":[]},"aY":{"k":[]},"bs":{"k":[]},"b2":{"k":[]},"bI":{"k":[]},"bD":{"k":[]},"bn":{"k":[]},"by":{"k":[]},"b0":{"k":[]},"ay":{"fD":[]},"c":{"b":[]},"aG":{"c":[],"b":[]},"bh":{"c":[],"b":[]},"ac":{"c":[],"b":[]},"br":{"c":[],"b":[]},"ag":{"c":[],"b":[]},"al":{"c":[],"b":[]},"bF":{"l":["d","d"],"aj":["d","d"],"l.K":"d","l.V":"d"}}'))
A.fY(v.typeUniverse,JSON.parse('{"r":1,"bm":2,"bo":2}'))
var u=(function rtii(){var t=A.ev
return{o:t("ac"),U:t("H<@>"),k:t("X"),d:t("a6"),Q:t("r<@>"),h:t("b"),C:t("k"),B:t("a"),Z:t("af"),z:t("c"),S:t("ag"),V:t("h<@>"),E:t("v<I<d>>"),s:t("v<d>"),b:t("v<@>"),T:t("aL"),L:t("a8"),a:t("I<d>"),j:t("I<@>"),c:t("aj<d,@>"),f:t("aj<@,@>"),O:t("L<I<d>,d>"),P:t("N"),K:t("m"),J:t("iu"),F:t("aZ"),g:t("al"),l:t("dZ"),N:t("d"),m:t("d(I<d>)"),n:t("az"),R:t("a0"),D:t("a9"),y:t("a3"),i:t("eu"),p:t("T"),W:t("dH<N>?"),Y:t("I<@>?"),X:t("m?"),v:t("d?"),u:t("a3?"),I:t("eu?"),A:t("@(a)?"),t:t("T?"),w:t("K?"),H:t("K"),q:t("~"),M:t("~()"),_:t("~(d,d)"),x:t("~(d,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.p=A.aG.prototype
B.v=A.ac.prototype
B.m=A.av.prototype
B.e=A.ag.prototype
B.F=J.aJ.prototype
B.b=J.v.prototype
B.c=J.aK.prototype
B.j=J.aw.prototype
B.a=J.a7.prototype
B.G=J.a8.prototype
B.H=J.x.prototype
B.u=J.bz.prototype
B.i=A.al.prototype
B.n=J.a9.prototype
B.o=A.b4.prototype
B.q=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.w=function() {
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
B.B=function(getTagFallback) {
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
B.x=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.A=function(hooks) {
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
B.z=function(hooks) {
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
B.y=function(hooks) {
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
B.r=function(hooks) { return hooks; }

B.t=new A.c6()
B.C=new A.by()
B.P=new A.cl()
B.l=new A.cA()
B.D=new A.a6(0)
B.E=new A.a6(2e6)
B.I=new A.c7(null)
B.J=new A.c8(null)
B.f=A.n(t(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]),u.s)
B.d=A.n(t(["A","B","C"]),u.s)
B.K=A.n(t(["Aarav","Diya","Kabir","Meera","Ishaan","Tara","Zoya","Dev"]),u.s)
B.L=A.n(t(["Ira","Ravi","Ali","Asha","Neel","Ruhi","Yash","Rhea"]),u.s)
B.M=A.n(t(["Ria","Anay","Rohan","Maya","Sam","Mira","Nia","Ayan"]),u.s)
B.h=A.n(t([B.K,B.L,B.M]),u.E)
B.N=A.n(t(["PPAPPAPP","AAPPPPPP","PPAPPPPP"]),u.s)
B.k=A.n(t(["Digital Logic Design","Discrete Mathematics","Electrical and Electronic Engineering","Humanities","Mathematics"]),u.s)
B.O=A.id("m")})();(function staticFields(){$.cw=null
$.E=A.n([],A.ev("v<m>"))
$.dP=null
$.dD=null
$.dC=null
$.ex=null
$.eo=null
$.eC=null
$.cL=null
$.cS=null
$.dr=null
$.aA=null
$.bc=null
$.bd=null
$.dk=!1
$.bK=B.l
$.u=0
$.o=0
$.U=""
$.ap=!1
$.eE=!1
$.dw=!1
$.as=A.n([],u.s)})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal,s=hunkHelpers.lazy
t($,"ii","eI",()=>A.hR("_$dart_dartClosure"))
t($,"iv","eO",()=>A.a1(A.cq({
toString:function(){return"$receiver$"}})))
t($,"iw","eP",()=>A.a1(A.cq({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"ix","eQ",()=>A.a1(A.cq(null)))
t($,"iy","eR",()=>A.a1(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"iB","eU",()=>A.a1(A.cq(void 0)))
t($,"iC","eV",()=>A.a1(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
t($,"iA","eT",()=>A.a1(A.e1(null)))
t($,"iz","eS",()=>A.a1(function(){try{null.$method$}catch(r){return r.message}}()))
t($,"iE","eX",()=>A.a1(A.e1(void 0)))
t($,"iD","eW",()=>A.a1(function(){try{(void 0).$method$}catch(r){return r.message}}()))
t($,"iF","dz",()=>A.fG())
t($,"ij","eJ",()=>A.dW("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$"))
t($,"iG","eY",()=>A.ez(B.O))
t($,"ih","eH",()=>({}))
t($,"io","dy",()=>B.a.O(A.da(),"Opera",0))
t($,"im","eM",()=>!$.dy()&&B.a.O(A.da(),"Trident/",0))
t($,"il","eL",()=>B.a.O(A.da(),"Firefox",0))
t($,"ik","eK",()=>"-"+$.eN()+"-")
t($,"ip","eN",()=>{if($.eL())var r="moz"
else if($.eM())r="ms"
else r=$.dy()?"o":"webkit"
return r})
t($,"iI","d8",()=>new A.X(Date.now(),0,!1))
t($,"iJ","aF",()=>A.hO($.d8()))
s($,"eq","F",()=>A.dX($.d8()))
s($,"dn","G",()=>$.aF())})();(function nativeSupport(){!function(){var t=function(a){var n={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({Blob:J.x,DOMError:J.x,File:J.x,MediaError:J.x,Navigator:J.x,NavigatorConcurrentHardware:J.x,NavigatorUserMediaError:J.x,OverconstrainedError:J.x,PositionError:J.x,GeolocationPositionError:J.x,ValidityState:J.x,HTMLAudioElement:A.c,HTMLBRElement:A.c,HTMLBaseElement:A.c,HTMLBodyElement:A.c,HTMLCanvasElement:A.c,HTMLContentElement:A.c,HTMLDListElement:A.c,HTMLDataElement:A.c,HTMLDataListElement:A.c,HTMLDetailsElement:A.c,HTMLDialogElement:A.c,HTMLDivElement:A.c,HTMLEmbedElement:A.c,HTMLFieldSetElement:A.c,HTMLHRElement:A.c,HTMLHeadElement:A.c,HTMLHeadingElement:A.c,HTMLHtmlElement:A.c,HTMLIFrameElement:A.c,HTMLImageElement:A.c,HTMLLIElement:A.c,HTMLLabelElement:A.c,HTMLLegendElement:A.c,HTMLLinkElement:A.c,HTMLMapElement:A.c,HTMLMediaElement:A.c,HTMLMenuElement:A.c,HTMLMetaElement:A.c,HTMLMeterElement:A.c,HTMLModElement:A.c,HTMLOListElement:A.c,HTMLObjectElement:A.c,HTMLOptGroupElement:A.c,HTMLOptionElement:A.c,HTMLOutputElement:A.c,HTMLParagraphElement:A.c,HTMLParamElement:A.c,HTMLPictureElement:A.c,HTMLPreElement:A.c,HTMLProgressElement:A.c,HTMLQuoteElement:A.c,HTMLScriptElement:A.c,HTMLShadowElement:A.c,HTMLSlotElement:A.c,HTMLSourceElement:A.c,HTMLSpanElement:A.c,HTMLStyleElement:A.c,HTMLTableCaptionElement:A.c,HTMLTableCellElement:A.c,HTMLTableDataCellElement:A.c,HTMLTableHeaderCellElement:A.c,HTMLTableColElement:A.c,HTMLTableElement:A.c,HTMLTableRowElement:A.c,HTMLTableSectionElement:A.c,HTMLTemplateElement:A.c,HTMLTextAreaElement:A.c,HTMLTimeElement:A.c,HTMLTitleElement:A.c,HTMLTrackElement:A.c,HTMLUListElement:A.c,HTMLUnknownElement:A.c,HTMLVideoElement:A.c,HTMLDirectoryElement:A.c,HTMLFontElement:A.c,HTMLFrameElement:A.c,HTMLFrameSetElement:A.c,HTMLMarqueeElement:A.c,HTMLElement:A.c,HTMLAnchorElement:A.aG,HTMLAreaElement:A.bh,HTMLButtonElement:A.ac,CDATASection:A.ad,CharacterData:A.ad,Comment:A.ad,ProcessingInstruction:A.ad,Text:A.ad,CSSStyleDeclaration:A.av,MSStyleCSSProperties:A.av,CSS2Properties:A.av,DOMException:A.c4,MathMLElement:A.b,SVGAElement:A.b,SVGAnimateElement:A.b,SVGAnimateMotionElement:A.b,SVGAnimateTransformElement:A.b,SVGAnimationElement:A.b,SVGCircleElement:A.b,SVGClipPathElement:A.b,SVGDefsElement:A.b,SVGDescElement:A.b,SVGDiscardElement:A.b,SVGEllipseElement:A.b,SVGFEBlendElement:A.b,SVGFEColorMatrixElement:A.b,SVGFEComponentTransferElement:A.b,SVGFECompositeElement:A.b,SVGFEConvolveMatrixElement:A.b,SVGFEDiffuseLightingElement:A.b,SVGFEDisplacementMapElement:A.b,SVGFEDistantLightElement:A.b,SVGFEFloodElement:A.b,SVGFEFuncAElement:A.b,SVGFEFuncBElement:A.b,SVGFEFuncGElement:A.b,SVGFEFuncRElement:A.b,SVGFEGaussianBlurElement:A.b,SVGFEImageElement:A.b,SVGFEMergeElement:A.b,SVGFEMergeNodeElement:A.b,SVGFEMorphologyElement:A.b,SVGFEOffsetElement:A.b,SVGFEPointLightElement:A.b,SVGFESpecularLightingElement:A.b,SVGFESpotLightElement:A.b,SVGFETileElement:A.b,SVGFETurbulenceElement:A.b,SVGFilterElement:A.b,SVGForeignObjectElement:A.b,SVGGElement:A.b,SVGGeometryElement:A.b,SVGGraphicsElement:A.b,SVGImageElement:A.b,SVGLineElement:A.b,SVGLinearGradientElement:A.b,SVGMarkerElement:A.b,SVGMaskElement:A.b,SVGMetadataElement:A.b,SVGPathElement:A.b,SVGPatternElement:A.b,SVGPolygonElement:A.b,SVGPolylineElement:A.b,SVGRadialGradientElement:A.b,SVGRectElement:A.b,SVGScriptElement:A.b,SVGSetElement:A.b,SVGStopElement:A.b,SVGStyleElement:A.b,SVGElement:A.b,SVGSVGElement:A.b,SVGSwitchElement:A.b,SVGSymbolElement:A.b,SVGTSpanElement:A.b,SVGTextContentElement:A.b,SVGTextElement:A.b,SVGTextPathElement:A.b,SVGTextPositioningElement:A.b,SVGTitleElement:A.b,SVGUseElement:A.b,SVGViewElement:A.b,SVGGradientElement:A.b,SVGComponentTransferFunctionElement:A.b,SVGFEDropShadowElement:A.b,SVGMPathElement:A.b,Element:A.b,AbortPaymentEvent:A.a,AnimationEvent:A.a,AnimationPlaybackEvent:A.a,ApplicationCacheErrorEvent:A.a,BackgroundFetchClickEvent:A.a,BackgroundFetchEvent:A.a,BackgroundFetchFailEvent:A.a,BackgroundFetchedEvent:A.a,BeforeInstallPromptEvent:A.a,BeforeUnloadEvent:A.a,BlobEvent:A.a,CanMakePaymentEvent:A.a,ClipboardEvent:A.a,CloseEvent:A.a,CompositionEvent:A.a,CustomEvent:A.a,DeviceMotionEvent:A.a,DeviceOrientationEvent:A.a,ErrorEvent:A.a,Event:A.a,InputEvent:A.a,SubmitEvent:A.a,ExtendableEvent:A.a,ExtendableMessageEvent:A.a,FetchEvent:A.a,FocusEvent:A.a,FontFaceSetLoadEvent:A.a,ForeignFetchEvent:A.a,GamepadEvent:A.a,HashChangeEvent:A.a,InstallEvent:A.a,KeyboardEvent:A.a,MediaEncryptedEvent:A.a,MediaKeyMessageEvent:A.a,MediaQueryListEvent:A.a,MediaStreamEvent:A.a,MediaStreamTrackEvent:A.a,MessageEvent:A.a,MIDIConnectionEvent:A.a,MIDIMessageEvent:A.a,MouseEvent:A.a,DragEvent:A.a,MutationEvent:A.a,NotificationEvent:A.a,PageTransitionEvent:A.a,PaymentRequestEvent:A.a,PaymentRequestUpdateEvent:A.a,PointerEvent:A.a,PopStateEvent:A.a,PresentationConnectionAvailableEvent:A.a,PresentationConnectionCloseEvent:A.a,ProgressEvent:A.a,PromiseRejectionEvent:A.a,PushEvent:A.a,RTCDataChannelEvent:A.a,RTCDTMFToneChangeEvent:A.a,RTCPeerConnectionIceEvent:A.a,RTCTrackEvent:A.a,SecurityPolicyViolationEvent:A.a,SensorErrorEvent:A.a,SpeechRecognitionError:A.a,SpeechRecognitionEvent:A.a,SpeechSynthesisEvent:A.a,StorageEvent:A.a,SyncEvent:A.a,TextEvent:A.a,TouchEvent:A.a,TrackEvent:A.a,TransitionEvent:A.a,WebKitTransitionEvent:A.a,UIEvent:A.a,VRDeviceEvent:A.a,VRDisplayEvent:A.a,VRSessionEvent:A.a,WheelEvent:A.a,MojoInterfaceRequestEvent:A.a,ResourceProgressEvent:A.a,USBConnectionEvent:A.a,IDBVersionChangeEvent:A.a,AudioProcessingEvent:A.a,OfflineAudioCompletionEvent:A.a,WebGLContextEvent:A.a,EventTarget:A.bq,HTMLFormElement:A.br,HTMLInputElement:A.ag,Document:A.M,DocumentFragment:A.M,HTMLDocument:A.M,ShadowRoot:A.M,XMLDocument:A.M,Attr:A.M,DocumentType:A.M,Node:A.M,HTMLSelectElement:A.al,Storage:A.bF,Window:A.b4,DOMWindow:A.b4})
hunkHelpers.setOrUpdateLeafTags({Blob:true,DOMError:true,File:true,MediaError:true,Navigator:true,NavigatorConcurrentHardware:true,NavigatorUserMediaError:true,OverconstrainedError:true,PositionError:true,GeolocationPositionError:true,ValidityState:true,HTMLAudioElement:true,HTMLBRElement:true,HTMLBaseElement:true,HTMLBodyElement:true,HTMLCanvasElement:true,HTMLContentElement:true,HTMLDListElement:true,HTMLDataElement:true,HTMLDataListElement:true,HTMLDetailsElement:true,HTMLDialogElement:true,HTMLDivElement:true,HTMLEmbedElement:true,HTMLFieldSetElement:true,HTMLHRElement:true,HTMLHeadElement:true,HTMLHeadingElement:true,HTMLHtmlElement:true,HTMLIFrameElement:true,HTMLImageElement:true,HTMLLIElement:true,HTMLLabelElement:true,HTMLLegendElement:true,HTMLLinkElement:true,HTMLMapElement:true,HTMLMediaElement:true,HTMLMenuElement:true,HTMLMetaElement:true,HTMLMeterElement:true,HTMLModElement:true,HTMLOListElement:true,HTMLObjectElement:true,HTMLOptGroupElement:true,HTMLOptionElement:true,HTMLOutputElement:true,HTMLParagraphElement:true,HTMLParamElement:true,HTMLPictureElement:true,HTMLPreElement:true,HTMLProgressElement:true,HTMLQuoteElement:true,HTMLScriptElement:true,HTMLShadowElement:true,HTMLSlotElement:true,HTMLSourceElement:true,HTMLSpanElement:true,HTMLStyleElement:true,HTMLTableCaptionElement:true,HTMLTableCellElement:true,HTMLTableDataCellElement:true,HTMLTableHeaderCellElement:true,HTMLTableColElement:true,HTMLTableElement:true,HTMLTableRowElement:true,HTMLTableSectionElement:true,HTMLTemplateElement:true,HTMLTextAreaElement:true,HTMLTimeElement:true,HTMLTitleElement:true,HTMLTrackElement:true,HTMLUListElement:true,HTMLUnknownElement:true,HTMLVideoElement:true,HTMLDirectoryElement:true,HTMLFontElement:true,HTMLFrameElement:true,HTMLFrameSetElement:true,HTMLMarqueeElement:true,HTMLElement:false,HTMLAnchorElement:true,HTMLAreaElement:true,HTMLButtonElement:true,CDATASection:true,CharacterData:true,Comment:true,ProcessingInstruction:true,Text:true,CSSStyleDeclaration:true,MSStyleCSSProperties:true,CSS2Properties:true,DOMException:true,MathMLElement:true,SVGAElement:true,SVGAnimateElement:true,SVGAnimateMotionElement:true,SVGAnimateTransformElement:true,SVGAnimationElement:true,SVGCircleElement:true,SVGClipPathElement:true,SVGDefsElement:true,SVGDescElement:true,SVGDiscardElement:true,SVGEllipseElement:true,SVGFEBlendElement:true,SVGFEColorMatrixElement:true,SVGFEComponentTransferElement:true,SVGFECompositeElement:true,SVGFEConvolveMatrixElement:true,SVGFEDiffuseLightingElement:true,SVGFEDisplacementMapElement:true,SVGFEDistantLightElement:true,SVGFEFloodElement:true,SVGFEFuncAElement:true,SVGFEFuncBElement:true,SVGFEFuncGElement:true,SVGFEFuncRElement:true,SVGFEGaussianBlurElement:true,SVGFEImageElement:true,SVGFEMergeElement:true,SVGFEMergeNodeElement:true,SVGFEMorphologyElement:true,SVGFEOffsetElement:true,SVGFEPointLightElement:true,SVGFESpecularLightingElement:true,SVGFESpotLightElement:true,SVGFETileElement:true,SVGFETurbulenceElement:true,SVGFilterElement:true,SVGForeignObjectElement:true,SVGGElement:true,SVGGeometryElement:true,SVGGraphicsElement:true,SVGImageElement:true,SVGLineElement:true,SVGLinearGradientElement:true,SVGMarkerElement:true,SVGMaskElement:true,SVGMetadataElement:true,SVGPathElement:true,SVGPatternElement:true,SVGPolygonElement:true,SVGPolylineElement:true,SVGRadialGradientElement:true,SVGRectElement:true,SVGScriptElement:true,SVGSetElement:true,SVGStopElement:true,SVGStyleElement:true,SVGElement:true,SVGSVGElement:true,SVGSwitchElement:true,SVGSymbolElement:true,SVGTSpanElement:true,SVGTextContentElement:true,SVGTextElement:true,SVGTextPathElement:true,SVGTextPositioningElement:true,SVGTitleElement:true,SVGUseElement:true,SVGViewElement:true,SVGGradientElement:true,SVGComponentTransferFunctionElement:true,SVGFEDropShadowElement:true,SVGMPathElement:true,Element:false,AbortPaymentEvent:true,AnimationEvent:true,AnimationPlaybackEvent:true,ApplicationCacheErrorEvent:true,BackgroundFetchClickEvent:true,BackgroundFetchEvent:true,BackgroundFetchFailEvent:true,BackgroundFetchedEvent:true,BeforeInstallPromptEvent:true,BeforeUnloadEvent:true,BlobEvent:true,CanMakePaymentEvent:true,ClipboardEvent:true,CloseEvent:true,CompositionEvent:true,CustomEvent:true,DeviceMotionEvent:true,DeviceOrientationEvent:true,ErrorEvent:true,Event:true,InputEvent:true,SubmitEvent:true,ExtendableEvent:true,ExtendableMessageEvent:true,FetchEvent:true,FocusEvent:true,FontFaceSetLoadEvent:true,ForeignFetchEvent:true,GamepadEvent:true,HashChangeEvent:true,InstallEvent:true,KeyboardEvent:true,MediaEncryptedEvent:true,MediaKeyMessageEvent:true,MediaQueryListEvent:true,MediaStreamEvent:true,MediaStreamTrackEvent:true,MessageEvent:true,MIDIConnectionEvent:true,MIDIMessageEvent:true,MouseEvent:true,DragEvent:true,MutationEvent:true,NotificationEvent:true,PageTransitionEvent:true,PaymentRequestEvent:true,PaymentRequestUpdateEvent:true,PointerEvent:true,PopStateEvent:true,PresentationConnectionAvailableEvent:true,PresentationConnectionCloseEvent:true,ProgressEvent:true,PromiseRejectionEvent:true,PushEvent:true,RTCDataChannelEvent:true,RTCDTMFToneChangeEvent:true,RTCPeerConnectionIceEvent:true,RTCTrackEvent:true,SecurityPolicyViolationEvent:true,SensorErrorEvent:true,SpeechRecognitionError:true,SpeechRecognitionEvent:true,SpeechSynthesisEvent:true,StorageEvent:true,SyncEvent:true,TextEvent:true,TouchEvent:true,TrackEvent:true,TransitionEvent:true,WebKitTransitionEvent:true,UIEvent:true,VRDeviceEvent:true,VRDisplayEvent:true,VRSessionEvent:true,WheelEvent:true,MojoInterfaceRequestEvent:true,ResourceProgressEvent:true,USBConnectionEvent:true,IDBVersionChangeEvent:true,AudioProcessingEvent:true,OfflineAudioCompletionEvent:true,WebGLContextEvent:true,EventTarget:false,HTMLFormElement:true,HTMLInputElement:true,Document:true,DocumentFragment:true,HTMLDocument:true,ShadowRoot:true,XMLDocument:true,Attr:true,DocumentType:true,Node:false,HTMLSelectElement:true,Storage:true,Window:true,DOMWindow:true})})()
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.i0
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
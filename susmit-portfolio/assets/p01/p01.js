(()=>{var Nc=0,Oa=1,Fc=2;var uc=1,Oc=2,vn=3,on=0,Te=1,Ke=2;var Un=0,Mi=1,Ba=2,za=3,Ga=4,Bc=5,Wn=100,zc=101,Gc=102,ka=103,Ha=104,kc=200,Hc=201,Vc=202,Wc=203,zr=204,Gr=205,Xc=206,qc=207,Yc=208,Zc=209,Jc=210,Qc=211,Kc=212,jc=213,$c=214,tl=0,el=1,nl=2,Cs=3,il=4,sl=5,rl=6,al=7,dc=0,ol=1,cl=2,Nn=0,ll=1,hl=2,ul=3,_a=4,dl=5,fl=6;var fc=300,Ei=301,bi=302,kr=303,Hr=304,er=306,Vr=1e3,rn=1001,Wr=1002,Ge=1003,Va=1004;var rr=1005;var Qe=1006,pl=1007;var Yi=1008;var Fn=1009,ml=1010,gl=1011,Ca=1012,pc=1013,In=1014,Dn=1015,Zi=1016,mc=1017,gc=1018,qn=1020,xl=1021,an=1023,vl=1024,yl=1025,Yn=1026,Ti=1027,Ml=1028,xc=1029,Sl=1030,vc=1031,yc=1033,ar=33776,or=33777,cr=33778,lr=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Mc=36196,Za=37492,Ja=37496,Qa=37808,Ka=37809,ja=37810,$a=37811,to=37812,eo=37813,no=37814,io=37815,so=37816,ro=37817,ao=37818,oo=37819,co=37820,lo=37821,hr=36492,ho=36494,uo=36495,Al=36283,fo=36284,po=36285,mo=36286;var Ps=2300,Ls=2301,ur=2302,go=2400,xo=2401,vo=2402;var Sc=3e3,Zn=3001,El=3200,bl=3201,Ac=0,Tl=1,Ve="",Ee="srgb",Sn="srgb-linear",Pa="display-p3",nr="display-p3-linear",Is="linear",de="srgb",Ds="rec709",Us="p3";var ti=7680;var yo=519,wl=512,Rl=513,_l=514,Ec=515,Cl=516,Pl=517,Ll=518,Il=519,Mo=35044;var So="300 es",Xr=1035,Mn=2e3,Ns=2001,On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ao=1234567,ki=Math.PI/180,Ji=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function La(i,t){return(i%t+t)%t}function Dl(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ul(i,t,e){return i!==t?(e-i)/(t-i):0}function Hi(i,t,e){return(1-e)*i+e*t}function Nl(i,t,e,n){return Hi(i,t,1-Math.exp(-e*n))}function Fl(i,t=1){return t-Math.abs(La(i,t*2)-t)}function Ol(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bl(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zl(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gl(i,t){return i+Math.random()*(t-i)}function kl(i){return i*(.5-Math.random())}function Hl(i){i!==void 0&&(Ao=i);let t=Ao+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vl(i){return i*ki}function Wl(i){return i*Ji}function qr(i){return(i&i-1)===0&&i!==0}function Xl(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fs(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ql(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bc={DEG2RAD:ki,RAD2DEG:Ji,generateUUID:Ii,clamp:Le,euclideanModulo:La,mapLinear:Dl,inverseLerp:Ul,lerp:Hi,damp:Nl,pingpong:Fl,smoothstep:Ol,smootherstep:Bl,randInt:zl,randFloat:Gl,randFloatSpread:kl,seededRandom:Hl,degToRad:Vl,radToDeg:Wl,isPowerOfTwo:qr,ceilPowerOfTwo:Xl,floorPowerOfTwo:Fs,setQuaternionFromProperEuler:ql,normalize:Be,denormalize:gi},Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],f=n[5],g=n[8],y=s[0],m=s[3],u=s[6],E=s[1],M=s[4],T=s[7],P=s[2],_=s[5],R=s[8];return r[0]=o*y+a*E+c*P,r[3]=o*m+a*M+c*_,r[6]=o*u+a*T+c*R,r[1]=l*y+h*E+d*P,r[4]=l*m+h*M+d*_,r[7]=l*u+h*T+d*R,r[2]=p*y+f*E+g*P,r[5]=p*m+f*M+g*_,r[8]=p*u+f*T+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,p=a*c-h*r,f=l*r-o*c,g=e*d+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=p*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(dr.makeScale(t,e)),this}rotate(t){return this.premultiply(dr.makeRotation(-t)),this}translate(t,e){return this.premultiply(dr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dr=new Qt;function Tc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yl(){let i=Qi("canvas");return i.style.display="block",i}var Eo={};function Vi(i){i in Eo||(Eo[i]=!0,console.warn(i))}var bo=new Qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),To=new Qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),rs={[Sn]:{transfer:Is,primaries:Ds,toReference:i=>i,fromReference:i=>i},[Ee]:{transfer:de,primaries:Ds,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[nr]:{transfer:Is,primaries:Us,toReference:i=>i.applyMatrix3(To),fromReference:i=>i.applyMatrix3(bo)},[Pa]:{transfer:de,primaries:Us,toReference:i=>i.convertSRGBToLinear().applyMatrix3(To),fromReference:i=>i.applyMatrix3(bo).convertLinearToSRGB()}},Zl=new Set([Sn,nr]),le={enabled:!0,_workingColorSpace:Sn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Zl.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=rs[t].toReference,s=rs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return rs[i].primaries},getTransfer:function(i){return i===Ve?Is:rs[i].transfer}};function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ei,Os=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ei===void 0&&(ei=Qi("canvas")),ei.width=t.width,ei.height=t.height;let n=ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Qi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jl=0,Bs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jl++}),this.uuid=Ii(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pr(s[o].image)):r.push(pr(s[o]))}else r=pr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pr(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Os.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ql=0,Ze=class i extends On{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rn,s=rn,r=Qe,o=Yi,a=an,c=Fn,l=i.DEFAULT_ANISOTROPY,h=Ve){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ql++}),this.uuid=Ii(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Vi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Zn?Ee:Ve),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case rn:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case rn:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Vi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ee?Zn:Sc}set encoding(t){Vi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Zn?Ee:Ve}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=fc;Ze.DEFAULT_ANISOTROPY=1;var ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],f=c[5],g=c[9],y=c[2],m=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,T=(f+1)/2,P=(u+1)/2,_=(h+p)/4,R=(d+y)/4,Z=(g+m)/4;return M>T&&M>P?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=_/n,r=R/n):T>P?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=_/s,r=Z/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=Z/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-y)/E,this.z=(p-h)/E,this.w=Math.acos((l+f+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yr=class extends On{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Vi("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Zn?Ee:Ve),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Bs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Yr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zs=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zr=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],p=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(d!==y||c!==p||l!==f||h!==g){let m=1-a,u=c*p+l*f+h*g+d*y,E=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let P=Math.sqrt(M),_=Math.atan2(P,u*E);m=Math.sin(m*_)/P,a=Math.sin(a*_)/P}let T=a*E;if(c=c*m+p*T,l=l*m+f*T,h=h*m+g*T,d=d*m+y*T,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*p,t[e+1]=c*g+h*p+l*d-a*f,t[e+2]=l*g+h*f+a*p-c*d,t[e+3]=h*g-a*d-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),p=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*h*d+l*f*g,this._y=l*f*d-p*h*g,this._z=l*h*g+p*f*d,this._w=l*h*d-p*f*g;break;case"YXZ":this._x=p*h*d+l*f*g,this._y=l*f*d-p*h*g,this._z=l*h*g-p*f*d,this._w=l*h*d+p*f*g;break;case"ZXY":this._x=p*h*d-l*f*g,this._y=l*f*d+p*h*g,this._z=l*h*g+p*f*d,this._w=l*h*d-p*f*g;break;case"ZYX":this._x=p*h*d-l*f*g,this._y=l*f*d+p*h*g,this._z=l*h*g-p*f*d,this._w=l*h*d+p*f*g;break;case"YZX":this._x=p*h*d+l*f*g,this._y=l*f*d+p*h*g,this._z=l*h*g-p*f*d,this._w=l*h*d-p*f*g;break;case"XZY":this._x=p*h*d-l*f*g,this._y=l*f*d-p*h*g,this._z=l*h*g+p*f*d,this._w=l*h*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mr.copy(this).projectOnVector(t),this.sub(mr)}reflect(t){return this.sub(mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mr=new w,wo=new We,Jn=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,en):en.fromBufferAttribute(r,o),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),as.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),as.copy(n.boundingBox)),as.applyMatrix4(t.matrixWorld),this.union(as)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fi),os.subVectors(this.max,Fi),ni.subVectors(t.a,Fi),ii.subVectors(t.b,Fi),si.subVectors(t.c,Fi),Rn.subVectors(ii,ni),_n.subVectors(si,ii),zn.subVectors(ni,si);let e=[0,-Rn.z,Rn.y,0,-_n.z,_n.y,0,-zn.z,zn.y,Rn.z,0,-Rn.x,_n.z,0,-_n.x,zn.z,0,-zn.x,-Rn.y,Rn.x,0,-_n.y,_n.x,0,-zn.y,zn.x,0];return!gr(e,ni,ii,si,os)||(e=[1,0,0,0,1,0,0,0,1],!gr(e,ni,ii,si,os))?!1:(cs.crossVectors(Rn,_n),e=[cs.x,cs.y,cs.z],gr(e,ni,ii,si,os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fn=[new w,new w,new w,new w,new w,new w,new w,new w],en=new w,as=new Jn,ni=new w,ii=new w,si=new w,Rn=new w,_n=new w,zn=new w,Fi=new w,os=new w,cs=new w,Gn=new w;function gr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gn.fromArray(i,r);let a=s.x*Math.abs(Gn.x)+s.y*Math.abs(Gn.y)+s.z*Math.abs(Gn.z),c=t.dot(Gn),l=e.dot(Gn),h=n.dot(Gn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Kl=new Jn,Oi=new w,xr=new w,Ki=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oi.subVectors(t,this.center);let e=Oi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Oi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oi.copy(t.center).add(xr)),this.expandByPoint(Oi.copy(t.center).sub(xr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pn=new w,vr=new w,ls=new w,Cn=new w,yr=new w,hs=new w,Mr=new w,Jr=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vr.copy(t).add(e).multiplyScalar(.5),ls.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(vr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ls),a=Cn.dot(this.direction),c=-Cn.dot(ls),l=Cn.lengthSq(),h=Math.abs(1-o*o),d,p,f,g;if(h>0)if(d=o*c-a,p=o*a-c,g=r*h,d>=0)if(p>=-g)if(p<=g){let y=1/h;d*=y,p*=y,f=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vr).addScaledVector(ls,p),f}intersectSphere(t,e){pn.subVectors(t.center,this.origin);let n=pn.dot(this.direction),s=pn.dot(pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,n,s,r){yr.subVectors(e,t),hs.subVectors(n,t),Mr.crossVectors(yr,hs);let o=this.direction.dot(Mr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cn.subVectors(this.origin,t);let c=a*this.direction.dot(hs.crossVectors(Cn,hs));if(c<0)return null;let l=a*this.direction.dot(yr.cross(Cn));if(l<0||c+l>o)return null;let h=-a*Cn.dot(Mr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,p,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,p,f,g,y,m)}set(t,e,n,s,r,o,a,c,l,h,d,p,f,g,y,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=p,u[3]=f,u[7]=g,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ri.setFromMatrixColumn(t,0).length(),r=1/ri.setFromMatrixColumn(t,1).length(),o=1/ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*d,g=a*h,y=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=p-y*l,e[9]=-a*c,e[2]=y-p*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,f=c*d,g=l*h,y=l*d;e[0]=p+y*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=y+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,f=c*d,g=l*h,y=l*d;e[0]=p-y*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,f=o*d,g=a*h,y=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=p*l+y,e[1]=c*d,e[5]=y*l+p,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,f=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-p*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=p-y*d}else if(t.order==="XZY"){let p=o*c,f=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+y,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=y*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jl,t,$l)}lookAt(t,e,n){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Pn.crossVectors(n,qe),Pn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Pn.crossVectors(n,qe)),Pn.normalize(),us.crossVectors(qe,Pn),s[0]=Pn.x,s[4]=us.x,s[8]=qe.x,s[1]=Pn.y,s[5]=us.y,s[9]=qe.y,s[2]=Pn.z,s[6]=us.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],f=n[13],g=n[2],y=n[6],m=n[10],u=n[14],E=n[3],M=n[7],T=n[11],P=n[15],_=s[0],R=s[4],Z=s[8],A=s[12],b=s[1],O=s[5],q=s[9],ct=s[13],D=s[2],z=s[6],W=s[10],Q=s[14],Y=s[3],X=s[7],$=s[11],et=s[15];return r[0]=o*_+a*b+c*D+l*Y,r[4]=o*R+a*O+c*z+l*X,r[8]=o*Z+a*q+c*W+l*$,r[12]=o*A+a*ct+c*Q+l*et,r[1]=h*_+d*b+p*D+f*Y,r[5]=h*R+d*O+p*z+f*X,r[9]=h*Z+d*q+p*W+f*$,r[13]=h*A+d*ct+p*Q+f*et,r[2]=g*_+y*b+m*D+u*Y,r[6]=g*R+y*O+m*z+u*X,r[10]=g*Z+y*q+m*W+u*$,r[14]=g*A+y*ct+m*Q+u*et,r[3]=E*_+M*b+T*D+P*Y,r[7]=E*R+M*O+T*z+P*X,r[11]=E*Z+M*q+T*W+P*$,r[15]=E*A+M*ct+T*Q+P*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],f=t[14],g=t[3],y=t[7],m=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*a*p+n*l*p+s*a*f-n*c*f)+y*(+e*c*f-e*l*p+r*o*p-s*o*f+s*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*p+s*o*d-n*o*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],f=t[11],g=t[12],y=t[13],m=t[14],u=t[15],E=d*m*l-y*p*l+y*c*f-a*m*f-d*c*u+a*p*u,M=g*p*l-h*m*l-g*c*f+o*m*f+h*c*u-o*p*u,T=h*y*l-g*d*l+g*a*f-o*y*f-h*a*u+o*d*u,P=g*d*c-h*y*c-g*a*p+o*y*p+h*a*m-o*d*m,_=e*E+n*M+s*T+r*P;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/_;return t[0]=E*R,t[1]=(y*p*r-d*m*r-y*s*f+n*m*f+d*s*u-n*p*u)*R,t[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*u+n*c*u)*R,t[3]=(d*c*r-a*p*r-d*s*l+n*p*l+a*s*f-n*c*f)*R,t[4]=M*R,t[5]=(h*m*r-g*p*r+g*s*f-e*m*f-h*s*u+e*p*u)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*u-e*c*u)*R,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*f+e*c*f)*R,t[8]=T*R,t[9]=(g*d*r-h*y*r-g*n*f+e*y*f+h*n*u-e*d*u)*R,t[10]=(o*y*r-g*a*r+g*n*l-e*y*l-o*n*u+e*a*u)*R,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*R,t[12]=P*R,t[13]=(h*y*s-g*d*s+g*n*p-e*y*p-h*n*m+e*d*m)*R,t[14]=(g*a*s-o*y*s-g*n*c+e*y*c+o*n*m-e*a*m)*R,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*p+e*a*p)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,p=r*l,f=r*h,g=r*d,y=o*h,m=o*d,u=a*d,E=c*l,M=c*h,T=c*d,P=n.x,_=n.y,R=n.z;return s[0]=(1-(y+u))*P,s[1]=(f+T)*P,s[2]=(g-M)*P,s[3]=0,s[4]=(f-T)*_,s[5]=(1-(p+u))*_,s[6]=(m+E)*_,s[7]=0,s[8]=(g+M)*R,s[9]=(m-E)*R,s[10]=(1-(p+y))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ri.set(s[0],s[1],s[2]).length(),o=ri.set(s[4],s[5],s[6]).length(),a=ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);let l=1/r,h=1/o,d=1/a;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=d,nn.elements[9]*=d,nn.elements[10]*=d,e.setFromRotationMatrix(nn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,g;if(a===Mn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ns)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mn){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),p=(e+t)*l,f=(n+s)*h,g,y;if(a===Mn)g=(o+r)*d,y=-2*d;else if(a===Ns)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ri=new w,nn=new ve,jl=new w(0,0,0),$l=new w(1,1,1),Pn=new w,us=new w,qe=new w,Ro=new ve,_o=new We,wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ro.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ro,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _o.setFromEuler(this),this.setFromQuaternion(_o,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},th=0,Co=new w,ai=new We,mn=new ve,ds=new w,Bi=new w,eh=new w,nh=new We,Po=new w(1,0,0),Lo=new w(0,1,0),Io=new w(0,0,1),ih={type:"added"},sh={type:"removed"},ke=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new w,e=new wi,n=new We,s=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Qt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.multiply(ai),this}rotateOnWorldAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.premultiply(ai),this}rotateX(t){return this.rotateOnAxis(Po,t)}rotateY(t){return this.rotateOnAxis(Lo,t)}rotateZ(t){return this.rotateOnAxis(Io,t)}translateOnAxis(t,e){return Co.copy(t).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Po,t)}translateY(t){return this.translateOnAxis(Lo,t)}translateZ(t){return this.translateOnAxis(Io,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ds.copy(t):ds.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Bi,ds,this.up):mn.lookAt(ds,Bi,this.up),this.quaternion.setFromRotationMatrix(mn),s&&(mn.extractRotation(s.matrixWorld),ai.setFromRotationMatrix(mn),this.quaternion.premultiply(ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ih)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sh)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,t,eh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,nh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ke.DEFAULT_UP=new w(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new w,gn=new w,Sr=new w,xn=new w,oi=new w,ci=new w,Do=new w,Ar=new w,Er=new w,br=new w,fs=!1,xi=class i{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),gn.subVectors(n,e),Sr.subVectors(t,e);let o=sn.dot(sn),a=sn.dot(gn),c=sn.dot(Sr),l=gn.dot(gn),h=gn.dot(Sr),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(l*c-a*h)*p,g=(o*h-a*c)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getUV(t,e,n,s,r,o,a,c){return fs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fs=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xn.x),c.addScaledVector(o,xn.y),c.addScaledVector(a,xn.z),c)}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),gn.subVectors(t,e),sn.cross(gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),sn.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return fs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fs=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;oi.subVectors(s,n),ci.subVectors(r,n),Ar.subVectors(t,n);let c=oi.dot(Ar),l=ci.dot(Ar);if(c<=0&&l<=0)return e.copy(n);Er.subVectors(t,s);let h=oi.dot(Er),d=ci.dot(Er);if(h>=0&&d<=h)return e.copy(s);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(oi,o);br.subVectors(t,r);let f=oi.dot(br),g=ci.dot(br);if(g>=0&&f<=g)return e.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ci,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Do.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Do,a);let u=1/(m+y+p);return o=y*u,a=p*u,e.copy(n).addScaledVector(oi,o).addScaledVector(ci,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Tr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=La(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Tr(o,r,t+1/3),this.g=Tr(o,r,t),this.b=Tr(o,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=wc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return le.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Le(Ne.r*255,0,255))*65536+Math.round(Le(Ne.g*255,0,255))*256+Math.round(Le(Ne.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Ee){le.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(ps);let n=Hi(Ln.h,ps.h,e),s=Hi(Ln.s,ps.s,e),r=Hi(Ln.l,ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new $t;$t.NAMES=wc;var rh=0,Qn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Mi,this.side=on,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zr,this.blendDst=Gr,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==on&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zr&&(n.blendSrc=this.blendSrc),this.blendDst!==Gr&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bn=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new w,ms=new Nt,je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ms.fromBufferAttribute(this,e),ms.applyMatrix3(t),this.setXY(e,ms.x,ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mo&&(t.usage=this.usage),t}};var ks=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hs=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pe=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}};var ah=0,Je=new ve,wr=new ke,li=new w,Ye=new Jn,zi=new Jn,Ce=new w,$e=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tc(t)?Hs:ks)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return wr.lookAt(t),wr.updateMatrix(),this.applyMatrix4(wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(li).negate(),this.translate(li.x,li.y,li.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Pe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new w,1/0);return}if(t){let n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zi.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(Ye.min,zi.min),Ye.expandByPoint(Ce),Ce.addVectors(Ye.max,zi.max),Ye.expandByPoint(Ce)):(Ye.expandByPoint(zi.min),Ye.expandByPoint(zi.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ce.fromBufferAttribute(a,l),c&&(li.fromBufferAttribute(t,l),Ce.add(li)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<a;b++)l[b]=new w,h[b]=new w;let d=new w,p=new w,f=new w,g=new Nt,y=new Nt,m=new Nt,u=new w,E=new w;function M(b,O,q){d.fromArray(s,b*3),p.fromArray(s,O*3),f.fromArray(s,q*3),g.fromArray(o,b*2),y.fromArray(o,O*2),m.fromArray(o,q*2),p.sub(d),f.sub(d),y.sub(g),m.sub(g);let ct=1/(y.x*m.y-m.x*y.y);isFinite(ct)&&(u.copy(p).multiplyScalar(m.y).addScaledVector(f,-y.y).multiplyScalar(ct),E.copy(f).multiplyScalar(y.x).addScaledVector(p,-m.x).multiplyScalar(ct),l[b].add(u),l[O].add(u),l[q].add(u),h[b].add(E),h[O].add(E),h[q].add(E))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let b=0,O=T.length;b<O;++b){let q=T[b],ct=q.start,D=q.count;for(let z=ct,W=ct+D;z<W;z+=3)M(n[z+0],n[z+1],n[z+2])}let P=new w,_=new w,R=new w,Z=new w;function A(b){R.fromArray(r,b*3),Z.copy(R);let O=l[b];P.copy(O),P.sub(R.multiplyScalar(R.dot(O))).normalize(),_.crossVectors(Z,O);let ct=_.dot(h[b])<0?-1:1;c[b*4]=P.x,c[b*4+1]=P.y,c[b*4+2]=P.z,c[b*4+3]=ct}for(let b=0,O=T.length;b<O;++b){let q=T[b],ct=q.start,D=q.count;for(let z=ct,W=ct+D;z<W;z+=3)A(n[z+0]),A(n[z+1]),A(n[z+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new w,r=new w,o=new w,a=new w,c=new w,l=new w,h=new w,d=new w;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,p=new l.constructor(c.length*h),f=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let u=0;u<h;u++)p[g++]=l[f++]}return new je(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let p=l[h],f=t(p,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uo=new ve,kn=new Jr,gs=new Ki,No=new w,hi=new w,ui=new w,di=new w,Rr=new w,xs=new w,vs=new Nt,ys=new Nt,Ms=new Nt,Fo=new w,Oo=new w,Bo=new w,Ss=new w,As=new w,Kt=class extends ke{constructor(t=new $e,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Rr.fromBufferAttribute(d,t),o?xs.addScaledVector(Rr,h):xs.addScaledVector(Rr.sub(e),h))}e.add(xs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(r),kn.copy(t.ray).recast(t.near),!(gs.containsPoint(kn.origin)===!1&&(kn.intersectSphere(gs,No)===null||kn.origin.distanceToSquared(No)>(t.far-t.near)**2))&&(Uo.copy(r).invert(),kn.copy(t.ray).applyMatrix4(Uo),!(n.boundingBox!==null&&kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,kn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],u=o[m.materialIndex],E=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let T=E,P=M;T<P;T+=3){let _=a.getX(T),R=a.getX(T+1),Z=a.getX(T+2);s=Es(this,u,t,n,l,h,d,_,R,Z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,u=y;m<u;m+=3){let E=a.getX(m),M=a.getX(m+1),T=a.getX(m+2);s=Es(this,o,t,n,l,h,d,E,M,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],u=o[m.materialIndex],E=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let T=E,P=M;T<P;T+=3){let _=T,R=T+1,Z=T+2;s=Es(this,u,t,n,l,h,d,_,R,Z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,u=y;m<u;m+=3){let E=m,M=m+1,T=m+2;s=Es(this,o,t,n,l,h,d,E,M,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function oh(i,t,e,n,s,r,o,a){let c;if(t.side===Te?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===on,a),c===null)return null;As.copy(a),As.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(As);return l<e.near||l>e.far?null:{distance:l,point:As.clone(),object:i}}function Es(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,hi),i.getVertexPosition(c,ui),i.getVertexPosition(l,di);let h=oh(i,t,e,n,hi,ui,di,Ss);if(h){s&&(vs.fromBufferAttribute(s,a),ys.fromBufferAttribute(s,c),Ms.fromBufferAttribute(s,l),h.uv=xi.getInterpolation(Ss,hi,ui,di,vs,ys,Ms,new Nt)),r&&(vs.fromBufferAttribute(r,a),ys.fromBufferAttribute(r,c),Ms.fromBufferAttribute(r,l),h.uv1=xi.getInterpolation(Ss,hi,ui,di,vs,ys,Ms,new Nt),h.uv2=h.uv1),o&&(Fo.fromBufferAttribute(o,a),Oo.fromBufferAttribute(o,c),Bo.fromBufferAttribute(o,l),h.normal=xi.getInterpolation(Ss,hi,ui,di,Fo,Oo,Bo,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new w,materialIndex:0};xi.getNormal(hi,ui,di,d.normal),h.face=d}return h}var En=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(d,2));function g(y,m,u,E,M,T,P,_,R,Z,A){let b=T/R,O=P/Z,q=T/2,ct=P/2,D=_/2,z=R+1,W=Z+1,Q=0,Y=0,X=new w;for(let $=0;$<W;$++){let et=$*O-ct;for(let ht=0;ht<z;ht++){let k=ht*b-q;X[y]=k*E,X[m]=et*M,X[u]=D,l.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[u]=_>0?1:-1,h.push(X.x,X.y,X.z),d.push(ht/R),d.push(1-$/Z),Q+=1}}for(let $=0;$<Z;$++)for(let et=0;et<R;et++){let ht=p+et+z*$,k=p+et+z*($+1),J=p+(et+1)+z*($+1),at=p+(et+1)+z*$;c.push(ht,k,at),c.push(k,J,at),Y+=6}a.addGroup(f,Y,A),f+=Y,p+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ri(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=Ri(i[e]);for(let s in n)t[s]=n[s]}return t}function ch(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rc(i){return i.getRenderTarget()===null?i.outputColorSpace:le.workingColorSpace}var lh={clone:Ri,merge:ze},hh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hh,this.fragmentShader=uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ri(t.uniforms),this.uniformsGroups=ch(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vs=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fe=class extends Vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ji*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ki*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ji*2*Math.atan(Math.tan(ki*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ki*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fi=-90,pi=1,Qr=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(fi,pi,t,e);s.layers=this.layers,this.add(s);let r=new Fe(fi,pi,t,e);r.layers=this.layers,this.add(r);let o=new Fe(fi,pi,t,e);o.layers=this.layers,this.add(o);let a=new Fe(fi,pi,t,e);a.layers=this.layers,this.add(a);let c=new Fe(fi,pi,t,e);c.layers=this.layers,this.add(c);let l=new Fe(fi,pi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ws=class extends Ze{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ei,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kr=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Vi("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Zn?Ee:Ve),this.texture=new Ws(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new En(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:Un});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Qe),new Qr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_r=new w,dh=new w,fh=new Qt,yn=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_r.subVectors(n,e).cross(dh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_r),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fh.getNormalMatrix(t),s=this.coplanarPoint(_r).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hn=new Ki,bs=new w,ji=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],p=s[7],f=s[8],g=s[9],y=s[10],m=s[11],u=s[12],E=s[13],M=s[14],T=s[15];if(n[0].setComponents(c-r,p-l,m-f,T-u).normalize(),n[1].setComponents(c+r,p+l,m+f,T+u).normalize(),n[2].setComponents(c+o,p+h,m+g,T+E).normalize(),n[3].setComponents(c-o,p-h,m-g,T-E).normalize(),n[4].setComponents(c-a,p-d,m-y,T-M).normalize(),e===Mn)n[5].setComponents(c+a,p+d,m+y,T+M).normalize();else if(e===Ns)n[5].setComponents(a,d,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bs.x=s.normal.x>0?t.max.x:t.min.x,bs.y=s.normal.y>0?t.max.y:t.min.y,bs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _c(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ph(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let d=l.array,p=l.usage,f=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,p),l.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,d){let p=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,l),f.count===-1&&g.length===0&&i.bufferSubData(d,0,p),g.length!==0){for(let y=0,m=g.length;y<m;y++){let u=g[y];e?i.bufferSubData(d,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count):i.bufferSubData(d,u.start*p.BYTES_PER_ELEMENT,p.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(d,f.offset*p.BYTES_PER_ELEMENT,p,f.offset,f.count):i.bufferSubData(d,f.offset*p.BYTES_PER_ELEMENT,p.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let p=n.get(l);(!p||p.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var Tn=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,p=e/c,f=[],g=[],y=[],m=[];for(let u=0;u<h;u++){let E=u*p-o;for(let M=0;M<l;M++){let T=M*d-r;g.push(T,-E,0),y.push(0,0,1),m.push(M/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let E=0;E<a;E++){let M=E+l*u,T=E+l*(u+1),P=E+1+l*(u+1),_=E+1+l*u;f.push(M,T,_),f.push(T,P,_)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(y,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yh=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Mh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ah=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eh=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Th=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_h=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ch=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Oh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Bh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xh="gl_FragColor = linearToOutputTexel( gl_FragColor );",qh=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Yh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$h=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,iu=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,su=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ru=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,au=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ou=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,cu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,lu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,du=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Su=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Au=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ru=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_u=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Pu=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Lu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Iu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Du=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ou=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Bu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ku=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Wu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ju=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ku=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ju=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$u=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ed=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,id=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ad=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,od=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ld=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,md=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Md=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Ad=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ed=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Td=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_d=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ld=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Id=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Dd=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ud=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Od=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:mh,alphahash_pars_fragment:gh,alphamap_fragment:xh,alphamap_pars_fragment:vh,alphatest_fragment:yh,alphatest_pars_fragment:Mh,aomap_fragment:Sh,aomap_pars_fragment:Ah,batching_pars_vertex:Eh,batching_vertex:bh,begin_vertex:Th,beginnormal_vertex:wh,bsdfs:Rh,iridescence_fragment:_h,bumpmap_pars_fragment:Ch,clipping_planes_fragment:Ph,clipping_planes_pars_fragment:Lh,clipping_planes_pars_vertex:Ih,clipping_planes_vertex:Dh,color_fragment:Uh,color_pars_fragment:Nh,color_pars_vertex:Fh,color_vertex:Oh,common:Bh,cube_uv_reflection_fragment:zh,defaultnormal_vertex:Gh,displacementmap_pars_vertex:kh,displacementmap_vertex:Hh,emissivemap_fragment:Vh,emissivemap_pars_fragment:Wh,colorspace_fragment:Xh,colorspace_pars_fragment:qh,envmap_fragment:Yh,envmap_common_pars_fragment:Zh,envmap_pars_fragment:Jh,envmap_pars_vertex:Qh,envmap_physical_pars_fragment:cu,envmap_vertex:Kh,fog_vertex:jh,fog_pars_vertex:$h,fog_fragment:tu,fog_pars_fragment:eu,gradientmap_pars_fragment:nu,lightmap_fragment:iu,lightmap_pars_fragment:su,lights_lambert_fragment:ru,lights_lambert_pars_fragment:au,lights_pars_begin:ou,lights_toon_fragment:lu,lights_toon_pars_fragment:hu,lights_phong_fragment:uu,lights_phong_pars_fragment:du,lights_physical_fragment:fu,lights_physical_pars_fragment:pu,lights_fragment_begin:mu,lights_fragment_maps:gu,lights_fragment_end:xu,logdepthbuf_fragment:vu,logdepthbuf_pars_fragment:yu,logdepthbuf_pars_vertex:Mu,logdepthbuf_vertex:Su,map_fragment:Au,map_pars_fragment:Eu,map_particle_fragment:bu,map_particle_pars_fragment:Tu,metalnessmap_fragment:wu,metalnessmap_pars_fragment:Ru,morphcolor_vertex:_u,morphnormal_vertex:Cu,morphtarget_pars_vertex:Pu,morphtarget_vertex:Lu,normal_fragment_begin:Iu,normal_fragment_maps:Du,normal_pars_fragment:Uu,normal_pars_vertex:Nu,normal_vertex:Fu,normalmap_pars_fragment:Ou,clearcoat_normal_fragment_begin:Bu,clearcoat_normal_fragment_maps:zu,clearcoat_pars_fragment:Gu,iridescence_pars_fragment:ku,opaque_fragment:Hu,packing:Vu,premultiplied_alpha_fragment:Wu,project_vertex:Xu,dithering_fragment:qu,dithering_pars_fragment:Yu,roughnessmap_fragment:Zu,roughnessmap_pars_fragment:Ju,shadowmap_pars_fragment:Qu,shadowmap_pars_vertex:Ku,shadowmap_vertex:ju,shadowmask_pars_fragment:$u,skinbase_vertex:td,skinning_pars_vertex:ed,skinning_vertex:nd,skinnormal_vertex:id,specularmap_fragment:sd,specularmap_pars_fragment:rd,tonemapping_fragment:ad,tonemapping_pars_fragment:od,transmission_fragment:cd,transmission_pars_fragment:ld,uv_pars_fragment:hd,uv_pars_vertex:ud,uv_vertex:dd,worldpos_vertex:fd,background_vert:pd,background_frag:md,backgroundCube_vert:gd,backgroundCube_frag:xd,cube_vert:vd,cube_frag:yd,depth_vert:Md,depth_frag:Sd,distanceRGBA_vert:Ad,distanceRGBA_frag:Ed,equirect_vert:bd,equirect_frag:Td,linedashed_vert:wd,linedashed_frag:Rd,meshbasic_vert:_d,meshbasic_frag:Cd,meshlambert_vert:Pd,meshlambert_frag:Ld,meshmatcap_vert:Id,meshmatcap_frag:Dd,meshnormal_vert:Ud,meshnormal_frag:Nd,meshphong_vert:Fd,meshphong_frag:Od,meshphysical_vert:Bd,meshphysical_frag:zd,meshtoon_vert:Gd,meshtoon_frag:kd,points_vert:Hd,points_frag:Vd,shadow_vert:Wd,shadow_frag:Xd,sprite_vert:qd,sprite_frag:Yd},ot={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},hn={basic:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new $t(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ze([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ze([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new $t(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ze([ot.points,ot.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ze([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ze([ot.common,ot.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ze([ot.sprite,ot.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:ze([ot.common,ot.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:ze([ot.lights,ot.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};hn.physical={uniforms:ze([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Ts={r:0,b:0,g:0};function Zd(i,t,e,n,s,r,o){let a=new $t(0),c=r===!0?0:1,l,h,d=null,p=0,f=null;function g(m,u){let E=!1,M=u.isScene===!0?u.background:null;M&&M.isTexture&&(M=(u.backgroundBlurriness>0?e:t).get(M)),M===null?y(a,c):M&&M.isColor&&(y(M,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===er)?(h===void 0&&(h=new Kt(new En(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Ri(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,_,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=le.getTransfer(M.colorSpace)!==de,(d!==M||p!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,p=M.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Kt(new Tn(2,2),new bn({name:"BackgroundMaterial",uniforms:Ri(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=le.getTransfer(M.colorSpace)!==de,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,p=M.version,f=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function y(m,u){m.getRGB(Ts,Rc(i)),n.buffers.color.setClear(Ts.r,Ts.g,Ts.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(m,u=1){a.set(m),c=u,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,y(a,c)},render:g}}function Jd(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function d(D,z,W,Q,Y){let X=!1;if(o){let $=y(Q,W,z);l!==$&&(l=$,f(l.object)),X=u(D,Q,W,Y),X&&E(D,Q,W,Y)}else{let $=z.wireframe===!0;(l.geometry!==Q.id||l.program!==W.id||l.wireframe!==$)&&(l.geometry=Q.id,l.program=W.id,l.wireframe=$,X=!0)}Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,Z(D,z,W,Q),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(D){return n.isWebGL2?i.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?i.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function y(D,z,W){let Q=W.wireframe===!0,Y=a[D.id];Y===void 0&&(Y={},a[D.id]=Y);let X=Y[z.id];X===void 0&&(X={},Y[z.id]=X);let $=X[Q];return $===void 0&&($=m(p()),X[Q]=$),$}function m(D){let z=[],W=[],Q=[];for(let Y=0;Y<s;Y++)z[Y]=0,W[Y]=0,Q[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:Q,object:D,attributes:{},index:null}}function u(D,z,W,Q){let Y=l.attributes,X=z.attributes,$=0,et=W.getAttributes();for(let ht in et)if(et[ht].location>=0){let J=Y[ht],at=X[ht];if(at===void 0&&(ht==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),ht==="instanceColor"&&D.instanceColor&&(at=D.instanceColor)),J===void 0||J.attribute!==at||at&&J.data!==at.data)return!0;$++}return l.attributesNum!==$||l.index!==Q}function E(D,z,W,Q){let Y={},X=z.attributes,$=0,et=W.getAttributes();for(let ht in et)if(et[ht].location>=0){let J=X[ht];J===void 0&&(ht==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),ht==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));let at={};at.attribute=J,J&&J.data&&(at.data=J.data),Y[ht]=at,$++}l.attributes=Y,l.attributesNum=$,l.index=Q}function M(){let D=l.newAttributes;for(let z=0,W=D.length;z<W;z++)D[z]=0}function T(D){P(D,0)}function P(D,z){let W=l.newAttributes,Q=l.enabledAttributes,Y=l.attributeDivisors;W[D]=1,Q[D]===0&&(i.enableVertexAttribArray(D),Q[D]=1),Y[D]!==z&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,z),Y[D]=z)}function _(){let D=l.newAttributes,z=l.enabledAttributes;for(let W=0,Q=z.length;W<Q;W++)z[W]!==D[W]&&(i.disableVertexAttribArray(W),z[W]=0)}function R(D,z,W,Q,Y,X,$){$===!0?i.vertexAttribIPointer(D,z,W,Y,X):i.vertexAttribPointer(D,z,W,Q,Y,X)}function Z(D,z,W,Q){if(n.isWebGL2===!1&&(D.isInstancedMesh||Q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let Y=Q.attributes,X=W.getAttributes(),$=z.defaultAttributeValues;for(let et in X){let ht=X[et];if(ht.location>=0){let k=Y[et];if(k===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){let J=k.normalized,at=k.itemSize,Mt=e.get(k);if(Mt===void 0)continue;let ft=Mt.buffer,Tt=Mt.type,kt=Mt.bytesPerElement,wt=n.isWebGL2===!0&&(Tt===i.INT||Tt===i.UNSIGNED_INT||k.gpuType===pc);if(k.isInterleavedBufferAttribute){let Xt=k.data,U=Xt.stride,re=k.offset;if(Xt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<ht.locationSize;Pt++)P(ht.location+Pt,Xt.meshPerAttribute);D.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let Pt=0;Pt<ht.locationSize;Pt++)T(ht.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Pt=0;Pt<ht.locationSize;Pt++)R(ht.location+Pt,at/ht.locationSize,Tt,J,U*kt,(re+at/ht.locationSize*Pt)*kt,wt)}else{if(k.isInstancedBufferAttribute){for(let Xt=0;Xt<ht.locationSize;Xt++)P(ht.location+Xt,k.meshPerAttribute);D.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Xt=0;Xt<ht.locationSize;Xt++)T(ht.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Xt=0;Xt<ht.locationSize;Xt++)R(ht.location+Xt,at/ht.locationSize,Tt,J,at*kt,at/ht.locationSize*Xt*kt,wt)}}else if($!==void 0){let J=$[et];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(ht.location,J);break;case 3:i.vertexAttrib3fv(ht.location,J);break;case 4:i.vertexAttrib4fv(ht.location,J);break;default:i.vertexAttrib1fv(ht.location,J)}}}}_()}function A(){q();for(let D in a){let z=a[D];for(let W in z){let Q=z[W];for(let Y in Q)g(Q[Y].object),delete Q[Y];delete z[W]}delete a[D]}}function b(D){if(a[D.id]===void 0)return;let z=a[D.id];for(let W in z){let Q=z[W];for(let Y in Q)g(Q[Y].object),delete Q[Y];delete z[W]}delete a[D.id]}function O(D){for(let z in a){let W=a[z];if(W[D.id]===void 0)continue;let Q=W[D.id];for(let Y in Q)g(Q[Y].object),delete Q[Y];delete W[D.id]}}function q(){ct(),h=!0,l!==c&&(l=c,f(l.object))}function ct(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:q,resetDefaultState:ct,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:O,initAttributes:M,enableAttribute:T,disableUnusedAttributes:_}}function Qd(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,p){if(p===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,p),e.update(d,r,p)}function l(h,d,p){if(p===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<p;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,p);let g=0;for(let y=0;y<p;y++)g+=d[y];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Kd(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,T=o||t.has("OES_texture_float"),P=M&&T,_=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:f,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:u,maxFragmentUniforms:E,vertexTextures:M,floatFragmentTextures:T,floatVertexTextures:P,maxSamples:_}}function jd(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yn,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,M=E*4,T=u.clippingState||null;c.value=T,T=h(g,p,M,f);for(let P=0;P!==M;++P)T[P]=e[P];u.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let u=f+y*4,E=p.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,T=f;M!==y;++M,T+=4)o.copy(d[M]).applyMatrix4(E,a),o.normal.toArray(m,T),m[T+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function $d(i){let t=new WeakMap;function e(o,a){return a===kr?o.mapping=Ei:a===Hr&&(o.mapping=bi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===kr||a===Hr)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kr(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xs=class extends Vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vi=4,zo=[.125,.215,.35,.446,.526,.582],Xn=20,Cr=new Xs,Go=new $t,Pr=null,Lr=0,Ir=0,Vn=(1+Math.sqrt(5))/2,mi=1/Vn,ko=[new w(1,1,1),new w(-1,1,1),new w(1,1,-1),new w(-1,1,-1),new w(0,Vn,mi),new w(0,Vn,-mi),new w(mi,0,Vn),new w(-mi,0,Vn),new w(Vn,mi,0),new w(-Vn,mi,0)],_i=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pr=this._renderer.getRenderTarget(),Lr=this._renderer.getActiveCubeFace(),Ir=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pr,Lr,Ir),t.scissorTest=!1,ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ei||t.mapping===bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pr=this._renderer.getRenderTarget(),Lr=this._renderer.getActiveCubeFace(),Ir=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:Zi,format:an,colorSpace:Sn,depthBuffer:!1},s=Ho(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ho(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tf(r)),this._blurMaterial=ef(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Cr)}_sceneToCubeUV(t,e,n,s){let a=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Go),h.toneMapping=Nn,h.autoClear=!1;let f=new Bn({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),g=new Kt(new En,f),y=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(Go),y=!0);for(let u=0;u<6;u++){let E=u%3;E===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):E===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let M=this._cubeSize;ws(s,E*M,u>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ei||t.mapping===bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vo());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ws(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Cr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ko[(s-1)%ko.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Kt(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xn-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Xn;m>Xn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xn}`);let u=[],E=0;for(let R=0;R<Xn;++R){let Z=R/y,A=Math.exp(-Z*Z/2);u.push(A),R===0?E+=A:R<m&&(E+=2*A)}for(let R=0;R<u.length;R++)u[R]=u[R]/E;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;let T=this._sizeLods[s],P=3*T*(s>M-vi?s-M+vi:0),_=4*(this._cubeSize-T);ws(e,P,_,3*T,2*T),c.setRenderTarget(e),c.render(d,Cr)}};function tf(i){let t=[],e=[],n=[],s=i,r=i-vi+1+zo.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-vi?c=zo[o-i+vi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,m=2,u=1,E=new Float32Array(y*g*f),M=new Float32Array(m*g*f),T=new Float32Array(u*g*f);for(let _=0;_<f;_++){let R=_%3*2/3-1,Z=_>2?0:-1,A=[R,Z,0,R+2/3,Z,0,R+2/3,Z+1,0,R,Z,0,R+2/3,Z+1,0,R,Z+1,0];E.set(A,y*g*_),M.set(p,m*g*_);let b=[_,_,_,_,_,_];T.set(b,u*g*_)}let P=new $e;P.setAttribute("position",new je(E,y)),P.setAttribute("uv",new je(M,m)),P.setAttribute("faceIndex",new je(T,u)),t.push(P),s>vi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ho(i,t,e){let n=new An(i,t,e);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ws(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ef(i,t,e){let n=new Float32Array(Xn),s=new w(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:Xn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Vo(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Wo(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Ia(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function nf(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===kr||c===Hr,h=c===Ei||c===bi;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new _i(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new _i(i));let p=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,p),a.addEventListener("dispose",r),p.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rf(i,t,e,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let y=p.morphAttributes[g];for(let m=0,u=y.length;m<u;m++)t.remove(y[m])}p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let y=f[g];for(let m=0,u=y.length;m<u;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(d){let p=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let E=f.array;y=f.version;for(let M=0,T=E.length;M<T;M+=3){let P=E[M+0],_=E[M+1],R=E[M+2];p.push(P,_,_,R,R,P)}}else if(g!==void 0){let E=g.array;y=g.version;for(let M=0,T=E.length/3-1;M<T;M+=3){let P=M+0,_=M+1,R=M+2;p.push(P,_,_,R,R,P)}}else return;let m=new(Tc(p)?Hs:ks)(p,1);m.version=y;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){let p=r.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function af(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function h(f,g){i.drawElements(r,g,a,f*c),e.update(g,r,1)}function d(f,g,y){if(y===0)return;let m,u;if(s)m=i,u="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[u](r,g,a,f*c,y),e.update(g,r,y)}function p(f,g,y){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<y;u++)this.render(f[u]/c,g[u]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,y);let u=0;for(let E=0;E<y;E++)u+=g[E];e.update(u,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=p}function of(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cf(i,t){return i[0]-t[0]}function lf(i,t){return Math.abs(t[1])-Math.abs(i[1])}function hf(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new ge,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let p=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,y=r.get(h);if(y===void 0||y.count!==g){let D=function(){q.dispose(),r.delete(h),h.removeEventListener("dispose",D)};y!==void 0&&y.texture.dispose();let E=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],_=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],Z=0;E===!0&&(Z=1),M===!0&&(Z=2),T===!0&&(Z=3);let A=h.attributes.position.count*Z,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let O=new Float32Array(A*b*4*g),q=new zs(O,A,b,g);q.type=Dn,q.needsUpdate=!0;let ct=Z*4;for(let z=0;z<g;z++){let W=P[z],Q=_[z],Y=R[z],X=A*b*4*z;for(let $=0;$<W.count;$++){let et=$*ct;E===!0&&(o.fromBufferAttribute(W,$),O[X+et+0]=o.x,O[X+et+1]=o.y,O[X+et+2]=o.z,O[X+et+3]=0),M===!0&&(o.fromBufferAttribute(Q,$),O[X+et+4]=o.x,O[X+et+5]=o.y,O[X+et+6]=o.z,O[X+et+7]=0),T===!0&&(o.fromBufferAttribute(Y,$),O[X+et+8]=o.x,O[X+et+9]=o.y,O[X+et+10]=o.z,O[X+et+11]=Y.itemSize===4?o.w:1)}}y={count:g,texture:q,size:new Nt(A,b)},r.set(h,y),h.addEventListener("dispose",D)}let m=0;for(let E=0;E<p.length;E++)m+=p[E];let u=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",u),d.getUniforms().setValue(i,"morphTargetInfluences",p),d.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let f=p===void 0?0:p.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let M=0;M<f;M++)g[M]=[M,0];n[h.id]=g}for(let M=0;M<f;M++){let T=g[M];T[0]=M,T[1]=p[M]}g.sort(lf);for(let M=0;M<8;M++)M<f&&g[M][1]?(a[M][0]=g[M][0],a[M][1]=g[M][1]):(a[M][0]=Number.MAX_SAFE_INTEGER,a[M][1]=0);a.sort(cf);let y=h.morphAttributes.position,m=h.morphAttributes.normal,u=0;for(let M=0;M<8;M++){let T=a[M],P=T[0],_=T[1];P!==Number.MAX_SAFE_INTEGER&&_?(y&&h.getAttribute("morphTarget"+M)!==y[P]&&h.setAttribute("morphTarget"+M,y[P]),m&&h.getAttribute("morphNormal"+M)!==m[P]&&h.setAttribute("morphNormal"+M,m[P]),s[M]=_,u+=_):(y&&h.hasAttribute("morphTarget"+M)===!0&&h.deleteAttribute("morphTarget"+M),m&&h.hasAttribute("morphNormal"+M)===!0&&h.deleteAttribute("morphNormal"+M),s[M]=0)}let E=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",E),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function uf(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var qs=class extends Ze{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Yn,h!==Yn&&h!==Ti)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Yn&&(n=In),n===void 0&&h===Ti&&(n=qn),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ge,this.minFilter=c!==void 0?c:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Cc=new Ze,Pc=new qs(1,1);Pc.compareFunction=Ec;var Lc=new zs,Ic=new Zr,Dc=new Ws,Xo=[],qo=[],Yo=new Float32Array(16),Zo=new Float32Array(9),Jo=new Float32Array(4);function Di(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xo[s];if(r===void 0&&(r=new Float32Array(s),Xo[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ir(i,t){let e=qo[t];e===void 0&&(e=new Int32Array(t),qo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function df(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ff(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function pf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function mf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function gf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(we(e,n))return;Jo.set(n),i.uniformMatrix2fv(this.addr,!1,Jo),Re(e,n)}}function xf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(we(e,n))return;Zo.set(n),i.uniformMatrix3fv(this.addr,!1,Zo),Re(e,n)}}function vf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(we(e,n))return;Yo.set(n),i.uniformMatrix4fv(this.addr,!1,Yo),Re(e,n)}}function yf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Sf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Af(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Ef(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Tf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function wf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Rf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Pc:Cc;e.setTexture2D(t||r,s)}function _f(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ic,s)}function Cf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Dc,s)}function Pf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lc,s)}function Lf(i){switch(i){case 5126:return df;case 35664:return ff;case 35665:return pf;case 35666:return mf;case 35674:return gf;case 35675:return xf;case 35676:return vf;case 5124:case 35670:return yf;case 35667:case 35671:return Mf;case 35668:case 35672:return Sf;case 35669:case 35673:return Af;case 5125:return Ef;case 36294:return bf;case 36295:return Tf;case 36296:return wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return _f;case 35680:case 36300:case 36308:case 36293:return Cf;case 36289:case 36303:case 36311:case 36292:return Pf}}function If(i,t){i.uniform1fv(this.addr,t)}function Df(i,t){let e=Di(t,this.size,2);i.uniform2fv(this.addr,e)}function Uf(i,t){let e=Di(t,this.size,3);i.uniform3fv(this.addr,e)}function Nf(i,t){let e=Di(t,this.size,4);i.uniform4fv(this.addr,e)}function Ff(i,t){let e=Di(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Of(i,t){let e=Di(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bf(i,t){let e=Di(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zf(i,t){i.uniform1iv(this.addr,t)}function Gf(i,t){i.uniform2iv(this.addr,t)}function kf(i,t){i.uniform3iv(this.addr,t)}function Hf(i,t){i.uniform4iv(this.addr,t)}function Vf(i,t){i.uniform1uiv(this.addr,t)}function Wf(i,t){i.uniform2uiv(this.addr,t)}function Xf(i,t){i.uniform3uiv(this.addr,t)}function qf(i,t){i.uniform4uiv(this.addr,t)}function Yf(i,t,e){let n=this.cache,s=t.length,r=ir(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cc,r[o])}function Zf(i,t,e){let n=this.cache,s=t.length,r=ir(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ic,r[o])}function Jf(i,t,e){let n=this.cache,s=t.length,r=ir(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Dc,r[o])}function Qf(i,t,e){let n=this.cache,s=t.length,r=ir(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lc,r[o])}function Kf(i){switch(i){case 5126:return If;case 35664:return Df;case 35665:return Uf;case 35666:return Nf;case 35674:return Ff;case 35675:return Of;case 35676:return Bf;case 5124:case 35670:return zf;case 35667:case 35671:return Gf;case 35668:case 35672:return kf;case 35669:case 35673:return Hf;case 5125:return Vf;case 36294:return Wf;case 36295:return Xf;case 36296:return qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Yf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return Jf;case 36289:case 36303:case 36311:case 36292:return Qf}}var jr=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lf(e.type)}},$r=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kf(e.type)}},ta=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dr=/(\w+)(\])?(\[|\.)?/g;function Qo(i,t){i.seq.push(t),i.map[t.id]=t}function jf(i,t,e){let n=i.name,s=n.length;for(Dr.lastIndex=0;;){let r=Dr.exec(n),o=Dr.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Qo(e,l===void 0?new jr(a,i,t):new $r(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ta(a),Qo(e,d)),e=d}}}var Ai=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jf(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ko(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $f=37297,tp=0;function ep(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function np(i){let t=le.getPrimaries(le.workingColorSpace),e=le.getPrimaries(i),n;switch(t===e?n="":t===Us&&e===Ds?n="LinearDisplayP3ToLinearSRGB":t===Ds&&e===Us&&(n="LinearSRGBToLinearDisplayP3"),i){case Sn:case nr:return[n,"LinearTransferOETF"];case Ee:case Pa:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function jo(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ep(i.getShaderSource(t),o)}else return s}function ip(i,t){let e=np(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sp(i,t){let e;switch(t){case ll:e="Linear";break;case hl:e="Reinhard";break;case ul:e="OptimizedCineon";break;case _a:e="ACESFilmic";break;case fl:e="AgX";break;case dl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function rp(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(yi).join(`
`)}function ap(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(yi).join(`
`)}function op(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yi(i){return i!==""}function $o(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ea(i){return i.replace(lp,up)}var hp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function up(i,t){let e=Jt[t];if(e===void 0){let n=hp.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ea(e)}var dp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ec(i){return i.replace(dp,fp)}function fp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nc(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function pp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function mp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ei:case bi:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gp(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bi&&(t="ENVMAP_MODE_REFRACTION"),t}function xp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dc:t="ENVMAP_BLENDING_MULTIPLY";break;case ol:t="ENVMAP_BLENDING_MIX";break;case cl:t="ENVMAP_BLENDING_ADD";break}return t}function vp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yp(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=pp(e),l=mp(e),h=gp(e),d=xp(e),p=vp(e),f=e.isWebGL2?"":rp(e),g=ap(e),y=op(r),m=s.createProgram(),u,E,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(yi).join(`
`),u.length>0&&(u+=`
`),E=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(yi).join(`
`),E.length>0&&(E+=`
`)):(u=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yi).join(`
`),E=[f,nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?sp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,ip("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yi).join(`
`)),o=ea(o),o=$o(o,e),o=tc(o,e),a=ea(a),a=$o(a,e),a=tc(a,e),o=ec(o),a=ec(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,E=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===So?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===So?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let T=M+u+o,P=M+E+a,_=Ko(s,s.VERTEX_SHADER,T),R=Ko(s,s.FRAGMENT_SHADER,P);s.attachShader(m,_),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function Z(q){if(i.debug.checkShaderErrors){let ct=s.getProgramInfoLog(m).trim(),D=s.getShaderInfoLog(_).trim(),z=s.getShaderInfoLog(R).trim(),W=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,R);else{let Y=jo(s,_,"vertex"),X=jo(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+ct+`
`+Y+`
`+X)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(D===""||z==="")&&(Q=!1);Q&&(q.diagnostics={runnable:W,programLog:ct,vertexShader:{log:D,prefix:u},fragmentShader:{log:z,prefix:E}})}s.deleteShader(_),s.deleteShader(R),A=new Ai(s,m),b=cp(s,m)}let A;this.getUniforms=function(){return A===void 0&&Z(this),A};let b;this.getAttributes=function(){return b===void 0&&Z(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,$f)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tp++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=R,this}var Mp=0,na=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ia(t),e.set(t,n)),n}},ia=class{constructor(t){this.id=Mp++,this.code=t,this.usedTimes=0}};function Sp(i,t,e,n,s,r,o){let a=new Gs,c=new na,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return A===0?"uv":`uv${A}`}function m(A,b,O,q,ct){let D=q.fog,z=ct.geometry,W=A.isMeshStandardMaterial?q.environment:null,Q=(A.isMeshStandardMaterial?e:t).get(A.envMap||W),Y=Q&&Q.mapping===er?Q.image.height:null,X=g[A.type];A.precision!==null&&(f=s.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,et=$!==void 0?$.length:0,ht=0;z.morphAttributes.position!==void 0&&(ht=1),z.morphAttributes.normal!==void 0&&(ht=2),z.morphAttributes.color!==void 0&&(ht=3);let k,J,at,Mt;if(X){let Et=hn[X];k=Et.vertexShader,J=Et.fragmentShader}else k=A.vertexShader,J=A.fragmentShader,c.update(A),at=c.getVertexShaderID(A),Mt=c.getFragmentShaderID(A);let ft=i.getRenderTarget(),Tt=ct.isInstancedMesh===!0,kt=ct.isBatchedMesh===!0,wt=!!A.map,Xt=!!A.matcap,U=!!Q,re=!!A.aoMap,Pt=!!A.lightMap,Gt=!!A.bumpMap,vt=!!A.normalMap,ce=!!A.displacementMap,Ht=!!A.emissiveMap,S=!!A.metalnessMap,x=!!A.roughnessMap,B=A.anisotropy>0,nt=A.clearcoat>0,K=A.iridescence>0,st=A.sheen>0,At=A.transmission>0,lt=B&&!!A.anisotropyMap,pt=nt&&!!A.clearcoatMap,Lt=nt&&!!A.clearcoatNormalMap,Rt=nt&&!!A.clearcoatRoughnessMap,j=K&&!!A.iridescenceMap,te=K&&!!A.iridescenceThicknessMap,Zt=st&&!!A.sheenColorMap,Ut=st&&!!A.sheenRoughnessMap,_t=!!A.specularMap,gt=!!A.specularColorMap,Wt=!!A.specularIntensityMap,ie=At&&!!A.transmissionMap,fe=At&&!!A.thicknessMap,qt=!!A.gradientMap,rt=!!A.alphaMap,C=A.alphaTest>0,ut=!!A.alphaHash,I=!!A.extensions,H=!!z.attributes.uv1,V=!!z.attributes.uv2,tt=!!z.attributes.uv3,it=Nn;return A.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(it=i.toneMapping),{isWebGL2:h,shaderID:X,shaderType:A.type,shaderName:A.name,vertexShader:k,fragmentShader:J,defines:A.defines,customVertexShaderID:at,customFragmentShaderID:Mt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:kt,instancing:Tt,instancingColor:Tt&&ct.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Sn,map:wt,matcap:Xt,envMap:U,envMapMode:U&&Q.mapping,envMapCubeUVHeight:Y,aoMap:re,lightMap:Pt,bumpMap:Gt,normalMap:vt,displacementMap:p&&ce,emissiveMap:Ht,normalMapObjectSpace:vt&&A.normalMapType===Tl,normalMapTangentSpace:vt&&A.normalMapType===Ac,metalnessMap:S,roughnessMap:x,anisotropy:B,anisotropyMap:lt,clearcoat:nt,clearcoatMap:pt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Rt,iridescence:K,iridescenceMap:j,iridescenceThicknessMap:te,sheen:st,sheenColorMap:Zt,sheenRoughnessMap:Ut,specularMap:_t,specularColorMap:gt,specularIntensityMap:Wt,transmission:At,transmissionMap:ie,thicknessMap:fe,gradientMap:qt,opaque:A.transparent===!1&&A.blending===Mi,alphaMap:rt,alphaTest:C,alphaHash:ut,combine:A.combine,mapUv:wt&&y(A.map.channel),aoMapUv:re&&y(A.aoMap.channel),lightMapUv:Pt&&y(A.lightMap.channel),bumpMapUv:Gt&&y(A.bumpMap.channel),normalMapUv:vt&&y(A.normalMap.channel),displacementMapUv:ce&&y(A.displacementMap.channel),emissiveMapUv:Ht&&y(A.emissiveMap.channel),metalnessMapUv:S&&y(A.metalnessMap.channel),roughnessMapUv:x&&y(A.roughnessMap.channel),anisotropyMapUv:lt&&y(A.anisotropyMap.channel),clearcoatMapUv:pt&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:te&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&y(A.sheenRoughnessMap.channel),specularMapUv:_t&&y(A.specularMap.channel),specularColorMapUv:gt&&y(A.specularColorMap.channel),specularIntensityMapUv:Wt&&y(A.specularIntensityMap.channel),transmissionMapUv:ie&&y(A.transmissionMap.channel),thicknessMapUv:fe&&y(A.thicknessMap.channel),alphaMapUv:rt&&y(A.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(vt||B),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:H,vertexUv2s:V,vertexUv3s:tt,pointsUvs:ct.isPoints===!0&&!!z.attributes.uv&&(wt||rt),fog:!!D,useFog:A.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:ct.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ht,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,useLegacyLights:i._useLegacyLights,decodeVideoTexture:wt&&A.map.isVideoTexture===!0&&le.getTransfer(A.map.colorSpace)===de,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ke,flipSided:A.side===Te,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionDerivatives:I&&A.extensions.derivatives===!0,extensionFragDepth:I&&A.extensions.fragDepth===!0,extensionDrawBuffers:I&&A.extensions.drawBuffers===!0,extensionShaderTextureLOD:I&&A.extensions.shaderTextureLOD===!0,extensionClipCullDistance:I&&A.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()}}function u(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let O in A.defines)b.push(O),b.push(A.defines[O]);return A.isRawShaderMaterial===!1&&(E(b,A),M(b,A),b.push(i.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function E(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function M(A,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),A.push(a.mask)}function T(A){let b=g[A.type],O;if(b){let q=hn[b];O=lh.clone(q.uniforms)}else O=A.uniforms;return O}function P(A,b){let O;for(let q=0,ct=l.length;q<ct;q++){let D=l[q];if(D.cacheKey===b){O=D,++O.usedTimes;break}}return O===void 0&&(O=new yp(i,b,A,r),l.push(O)),O}function _(A){if(--A.usedTimes===0){let b=l.indexOf(A);l[b]=l[l.length-1],l.pop(),A.destroy()}}function R(A){c.remove(A)}function Z(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:T,acquireProgram:P,releaseProgram:_,releaseShaderCache:R,programs:l,dispose:Z}}function Ap(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Ep(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ic(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,f,g,y,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=y,u.group=m),t++,u}function a(d,p,f,g,y,m){let u=o(d,p,f,g,y,m);f.transmission>0?n.push(u):f.transparent===!0?s.push(u):e.push(u)}function c(d,p,f,g,y,m){let u=o(d,p,f,g,y,m);f.transmission>0?n.unshift(u):f.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,p){e.length>1&&e.sort(d||Ep),n.length>1&&n.sort(p||ic),s.length>1&&s.sort(p||ic)}function h(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function bp(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new sc,i.set(n,[o])):s>=r.length?(o=new sc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new $t};break;case"SpotLight":e={position:new w,direction:new w,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function wp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Rp=0;function _p(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cp(i,t){let e=new Tp,n=wp(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new w);let r=new w,o=new ve,a=new ve;function c(h,d){let p=0,f=0,g=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let y=0,m=0,u=0,E=0,M=0,T=0,P=0,_=0,R=0,Z=0,A=0;h.sort(_p);let b=d===!0?Math.PI:1;for(let q=0,ct=h.length;q<ct;q++){let D=h[q],z=D.color,W=D.intensity,Q=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)p+=z.r*W*b,f+=z.g*W*b,g+=z.b*W*b;else if(D.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(D.sh.coefficients[X],W);A++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity*b),D.castShadow){let $=D.shadow,et=n.get(D);et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,s.directionalShadow[y]=et,s.directionalShadowMap[y]=Y,s.directionalShadowMatrix[y]=D.shadow.matrix,T++}s.directional[y]=X,y++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(z).multiplyScalar(W*b),X.distance=Q,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,s.spot[u]=X;let $=D.shadow;if(D.map&&(s.spotLightMap[R]=D.map,R++,$.updateMatrices(D),D.castShadow&&Z++),s.spotLightMatrix[u]=$.matrix,D.castShadow){let et=n.get(D);et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,s.spotShadow[u]=et,s.spotShadowMap[u]=Y,_++}u++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(z).multiplyScalar(W),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),s.rectArea[E]=X,E++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity*b),X.distance=D.distance,X.decay=D.decay,D.castShadow){let $=D.shadow,et=n.get(D);et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,et.shadowCameraNear=$.camera.near,et.shadowCameraFar=$.camera.far,s.pointShadow[m]=et,s.pointShadowMap[m]=Y,s.pointShadowMatrix[m]=D.shadow.matrix,P++}s.point[m]=X,m++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(W*b),X.groundColor.copy(D.groundColor).multiplyScalar(W*b),s.hemi[M]=X,M++}}E>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=f,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==y||O.pointLength!==m||O.spotLength!==u||O.rectAreaLength!==E||O.hemiLength!==M||O.numDirectionalShadows!==T||O.numPointShadows!==P||O.numSpotShadows!==_||O.numSpotMaps!==R||O.numLightProbes!==A)&&(s.directional.length=y,s.spot.length=u,s.rectArea.length=E,s.point.length=m,s.hemi.length=M,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=_,s.spotShadowMap.length=_,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=_+R-Z,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=Z,s.numLightProbes=A,O.directionalLength=y,O.pointLength=m,O.spotLength=u,O.rectAreaLength=E,O.hemiLength=M,O.numDirectionalShadows=T,O.numPointShadows=P,O.numSpotShadows=_,O.numSpotMaps=R,O.numLightProbes=A,s.version=Rp++)}function l(h,d){let p=0,f=0,g=0,y=0,m=0,u=d.matrixWorldInverse;for(let E=0,M=h.length;E<M;E++){let T=h[E];if(T.isDirectionalLight){let P=s.directional[p];P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(u),p++}else if(T.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(u),g++}else if(T.isRectAreaLight){let P=s.rectArea[y];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),a.identity(),o.copy(T.matrixWorld),o.premultiply(u),a.extractRotation(o),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let P=s.point[f];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(u),f++}else if(T.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(u),m++}}}return{setup:c,setupView:l,state:s}}function rc(i,t){let e=new Cp(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Pp(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new rc(i,t),e.set(r,[c])):o>=a.length?(c=new rc(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var sa=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=El,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ra=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Lp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ip=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Dp(i,t,e){let n=new ji,s=new Nt,r=new Nt,o=new ge,a=new sa({depthPacking:bl}),c=new ra,l={},h=e.maxTextureSize,d={[on]:Te,[Te]:on,[Ke]:Ke},p=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Lp,fragmentShader:Ip}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Kt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let u=this.type;this.render=function(_,R,Z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let A=i.getRenderTarget(),b=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Un),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let ct=u!==vn&&this.type===vn,D=u===vn&&this.type!==vn;for(let z=0,W=_.length;z<W;z++){let Q=_[z],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let X=Y.getFrameExtents();if(s.multiply(X),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,Y.mapSize.y=r.y)),Y.map===null||ct===!0||D===!0){let et=this.type!==vn?{minFilter:Ge,magFilter:Ge}:{};Y.map!==null&&Y.map.dispose(),Y.map=new An(s.x,s.y,et),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let $=Y.getViewportCount();for(let et=0;et<$;et++){let ht=Y.getViewport(et);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),q.viewport(o),Y.updateMatrices(Q,et),n=Y.getFrustum(),T(R,Z,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===vn&&E(Y,Z),Y.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(A,b,O)};function E(_,R){let Z=t.update(y);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new An(s.x,s.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(R,null,Z,p,y,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(R,null,Z,f,y,null)}function M(_,R,Z,A){let b=null,O=Z.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(O!==void 0)b=O;else if(b=Z.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let q=b.uuid,ct=R.uuid,D=l[q];D===void 0&&(D={},l[q]=D);let z=D[ct];z===void 0&&(z=b.clone(),D[ct]=z,R.addEventListener("dispose",P)),b=z}if(b.visible=R.visible,b.wireframe=R.wireframe,A===vn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,Z.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=i.properties.get(b);q.light=Z}return b}function T(_,R,Z,A,b){if(_.visible===!1)return;if(_.layers.test(R.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===vn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,_.matrixWorld);let ct=t.update(_),D=_.material;if(Array.isArray(D)){let z=ct.groups;for(let W=0,Q=z.length;W<Q;W++){let Y=z[W],X=D[Y.materialIndex];if(X&&X.visible){let $=M(_,X,A,b);_.onBeforeShadow(i,_,R,Z,ct,$,Y),i.renderBufferDirect(Z,null,ct,$,_,Y),_.onAfterShadow(i,_,R,Z,ct,$,Y)}}}else if(D.visible){let z=M(_,D,A,b);_.onBeforeShadow(i,_,R,Z,ct,z,null),i.renderBufferDirect(Z,null,ct,z,_,null),_.onAfterShadow(i,_,R,Z,ct,z,null)}}let q=_.children;for(let ct=0,D=q.length;ct<D;ct++)T(q[ct],R,Z,A,b)}function P(_){_.target.removeEventListener("dispose",P);for(let Z in l){let A=l[Z],b=_.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function Up(i,t,e){let n=e.isWebGL2;function s(){let C=!1,ut=new ge,I=null,H=new ge(0,0,0,0);return{setMask:function(V){I!==V&&!C&&(i.colorMask(V,V,V,V),I=V)},setLocked:function(V){C=V},setClear:function(V,tt,it,It,Et){Et===!0&&(V*=It,tt*=It,it*=It),ut.set(V,tt,it,It),H.equals(ut)===!1&&(i.clearColor(V,tt,it,It),H.copy(ut))},reset:function(){C=!1,I=null,H.set(-1,0,0,0)}}}function r(){let C=!1,ut=null,I=null,H=null;return{setTest:function(V){V?kt(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(V){ut!==V&&!C&&(i.depthMask(V),ut=V)},setFunc:function(V){if(I!==V){switch(V){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}I=V}},setLocked:function(V){C=V},setClear:function(V){H!==V&&(i.clearDepth(V),H=V)},reset:function(){C=!1,ut=null,I=null,H=null}}}function o(){let C=!1,ut=null,I=null,H=null,V=null,tt=null,it=null,It=null,Et=null;return{setTest:function(bt){C||(bt?kt(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(bt){ut!==bt&&!C&&(i.stencilMask(bt),ut=bt)},setFunc:function(bt,yt,Vt){(I!==bt||H!==yt||V!==Vt)&&(i.stencilFunc(bt,yt,Vt),I=bt,H=yt,V=Vt)},setOp:function(bt,yt,Vt){(tt!==bt||it!==yt||It!==Vt)&&(i.stencilOp(bt,yt,Vt),tt=bt,it=yt,It=Vt)},setLocked:function(bt){C=bt},setClear:function(bt){Et!==bt&&(i.clearStencil(bt),Et=bt)},reset:function(){C=!1,ut=null,I=null,H=null,V=null,tt=null,it=null,It=null,Et=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,p={},f={},g=new WeakMap,y=[],m=null,u=!1,E=null,M=null,T=null,P=null,_=null,R=null,Z=null,A=new $t(0,0,0),b=0,O=!1,q=null,ct=null,D=null,z=null,W=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,X=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=X>=1):$.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=X>=2);let et=null,ht={},k=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),at=new ge().fromArray(k),Mt=new ge().fromArray(J);function ft(C,ut,I,H){let V=new Uint8Array(4),tt=i.createTexture();i.bindTexture(C,tt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<I;it++)n&&(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)?i.texImage3D(ut,0,i.RGBA,1,1,H,0,i.RGBA,i.UNSIGNED_BYTE,V):i.texImage2D(ut+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,V);return tt}let Tt={};Tt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Tt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),kt(i.DEPTH_TEST),c.setFunc(Cs),Ht(!1),S(Oa),kt(i.CULL_FACE),vt(Un);function kt(C){p[C]!==!0&&(i.enable(C),p[C]=!0)}function wt(C){p[C]!==!1&&(i.disable(C),p[C]=!1)}function Xt(C,ut){return f[C]!==ut?(i.bindFramebuffer(C,ut),f[C]=ut,n&&(C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ut),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ut)),!0):!1}function U(C,ut){let I=y,H=!1;if(C)if(I=g.get(ut),I===void 0&&(I=[],g.set(ut,I)),C.isWebGLMultipleRenderTargets){let V=C.texture;if(I.length!==V.length||I[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,it=V.length;tt<it;tt++)I[tt]=i.COLOR_ATTACHMENT0+tt;I.length=V.length,H=!0}}else I[0]!==i.COLOR_ATTACHMENT0&&(I[0]=i.COLOR_ATTACHMENT0,H=!0);else I[0]!==i.BACK&&(I[0]=i.BACK,H=!0);H&&(e.isWebGL2?i.drawBuffers(I):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(I))}function re(C){return m!==C?(i.useProgram(C),m=C,!0):!1}let Pt={[Wn]:i.FUNC_ADD,[zc]:i.FUNC_SUBTRACT,[Gc]:i.FUNC_REVERSE_SUBTRACT};if(n)Pt[ka]=i.MIN,Pt[Ha]=i.MAX;else{let C=t.get("EXT_blend_minmax");C!==null&&(Pt[ka]=C.MIN_EXT,Pt[Ha]=C.MAX_EXT)}let Gt={[kc]:i.ZERO,[Hc]:i.ONE,[Vc]:i.SRC_COLOR,[zr]:i.SRC_ALPHA,[Jc]:i.SRC_ALPHA_SATURATE,[Yc]:i.DST_COLOR,[Xc]:i.DST_ALPHA,[Wc]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[Zc]:i.ONE_MINUS_DST_COLOR,[qc]:i.ONE_MINUS_DST_ALPHA,[Qc]:i.CONSTANT_COLOR,[Kc]:i.ONE_MINUS_CONSTANT_COLOR,[jc]:i.CONSTANT_ALPHA,[$c]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(C,ut,I,H,V,tt,it,It,Et,bt){if(C===Un){u===!0&&(wt(i.BLEND),u=!1);return}if(u===!1&&(kt(i.BLEND),u=!0),C!==Bc){if(C!==E||bt!==O){if((M!==Wn||_!==Wn)&&(i.blendEquation(i.FUNC_ADD),M=Wn,_=Wn),bt)switch(C){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFunc(i.ONE,i.ONE);break;case za:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ga:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case za:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ga:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}T=null,P=null,R=null,Z=null,A.set(0,0,0),b=0,E=C,O=bt}return}V=V||ut,tt=tt||I,it=it||H,(ut!==M||V!==_)&&(i.blendEquationSeparate(Pt[ut],Pt[V]),M=ut,_=V),(I!==T||H!==P||tt!==R||it!==Z)&&(i.blendFuncSeparate(Gt[I],Gt[H],Gt[tt],Gt[it]),T=I,P=H,R=tt,Z=it),(It.equals(A)===!1||Et!==b)&&(i.blendColor(It.r,It.g,It.b,Et),A.copy(It),b=Et),E=C,O=!1}function ce(C,ut){C.side===Ke?wt(i.CULL_FACE):kt(i.CULL_FACE);let I=C.side===Te;ut&&(I=!I),Ht(I),C.blending===Mi&&C.transparent===!1?vt(Un):vt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),c.setFunc(C.depthFunc),c.setTest(C.depthTest),c.setMask(C.depthWrite),a.setMask(C.colorWrite);let H=C.stencilWrite;l.setTest(H),H&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),B(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?kt(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(C){q!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),q=C)}function S(C){C!==Nc?(kt(i.CULL_FACE),C!==ct&&(C===Oa?i.cullFace(i.BACK):C===Fc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),ct=C}function x(C){C!==D&&(Y&&i.lineWidth(C),D=C)}function B(C,ut,I){C?(kt(i.POLYGON_OFFSET_FILL),(z!==ut||W!==I)&&(i.polygonOffset(ut,I),z=ut,W=I)):wt(i.POLYGON_OFFSET_FILL)}function nt(C){C?kt(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function K(C){C===void 0&&(C=i.TEXTURE0+Q-1),et!==C&&(i.activeTexture(C),et=C)}function st(C,ut,I){I===void 0&&(et===null?I=i.TEXTURE0+Q-1:I=et);let H=ht[I];H===void 0&&(H={type:void 0,texture:void 0},ht[I]=H),(H.type!==C||H.texture!==ut)&&(et!==I&&(i.activeTexture(I),et=I),i.bindTexture(C,ut||Tt[C]),H.type=C,H.texture=ut)}function At(){let C=ht[et];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Lt(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function j(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ut(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function gt(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Wt(C){at.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),at.copy(C))}function ie(C){Mt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Mt.copy(C))}function fe(C,ut){let I=d.get(ut);I===void 0&&(I=new WeakMap,d.set(ut,I));let H=I.get(C);H===void 0&&(H=i.getUniformBlockIndex(ut,C.name),I.set(C,H))}function qt(C,ut){let H=d.get(ut).get(C);h.get(ut)!==H&&(i.uniformBlockBinding(ut,H,C.__bindingPointIndex),h.set(ut,H))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},et=null,ht={},f={},g=new WeakMap,y=[],m=null,u=!1,E=null,M=null,T=null,P=null,_=null,R=null,Z=null,A=new $t(0,0,0),b=0,O=!1,q=null,ct=null,D=null,z=null,W=null,at.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:kt,disable:wt,bindFramebuffer:Xt,drawBuffers:U,useProgram:re,setBlending:vt,setMaterial:ce,setFlipSided:Ht,setCullFace:S,setLineWidth:x,setPolygonOffset:B,setScissorTest:nt,activeTexture:K,bindTexture:st,unbindTexture:At,compressedTexImage2D:lt,compressedTexImage3D:pt,texImage2D:_t,texImage3D:gt,updateUBOMapping:fe,uniformBlockBinding:qt,texStorage2D:Zt,texStorage3D:Ut,texSubImage2D:Lt,texSubImage3D:Rt,compressedTexSubImage2D:j,compressedTexSubImage3D:te,scissor:Wt,viewport:ie,reset:rt}}function Np(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return f?new OffscreenCanvas(S,x):Qi("canvas")}function y(S,x,B,nt){let K=1;if((S.width>nt||S.height>nt)&&(K=nt/Math.max(S.width,S.height)),K<1||x===!0)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap){let st=x?Fs:Math.floor,At=st(K*S.width),lt=st(K*S.height);d===void 0&&(d=g(At,lt));let pt=B?g(At,lt):d;return pt.width=At,pt.height=lt,pt.getContext("2d").drawImage(S,0,0,At,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+At+"x"+lt+")."),pt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function m(S){return qr(S.width)&&qr(S.height)}function u(S){return a?!1:S.wrapS!==rn||S.wrapT!==rn||S.minFilter!==Ge&&S.minFilter!==Qe}function E(S,x){return S.generateMipmaps&&x&&S.minFilter!==Ge&&S.minFilter!==Qe}function M(S){i.generateMipmap(S)}function T(S,x,B,nt,K=!1){if(a===!1)return x;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let st=x;if(x===i.RED&&(B===i.FLOAT&&(st=i.R32F),B===i.HALF_FLOAT&&(st=i.R16F),B===i.UNSIGNED_BYTE&&(st=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(st=i.R8UI),B===i.UNSIGNED_SHORT&&(st=i.R16UI),B===i.UNSIGNED_INT&&(st=i.R32UI),B===i.BYTE&&(st=i.R8I),B===i.SHORT&&(st=i.R16I),B===i.INT&&(st=i.R32I)),x===i.RG&&(B===i.FLOAT&&(st=i.RG32F),B===i.HALF_FLOAT&&(st=i.RG16F),B===i.UNSIGNED_BYTE&&(st=i.RG8)),x===i.RGBA){let At=K?Is:le.getTransfer(nt);B===i.FLOAT&&(st=i.RGBA32F),B===i.HALF_FLOAT&&(st=i.RGBA16F),B===i.UNSIGNED_BYTE&&(st=At===de?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function P(S,x,B){return E(S,B)===!0||S.isFramebufferTexture&&S.minFilter!==Ge&&S.minFilter!==Qe?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function _(S){return S===Ge||S===Va||S===rr?i.NEAREST:i.LINEAR}function R(S){let x=S.target;x.removeEventListener("dispose",R),A(x),x.isVideoTexture&&h.delete(x)}function Z(S){let x=S.target;x.removeEventListener("dispose",Z),O(x)}function A(S){let x=n.get(S);if(x.__webglInit===void 0)return;let B=S.source,nt=p.get(B);if(nt){let K=nt[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(S),Object.keys(nt).length===0&&p.delete(B)}n.remove(S)}function b(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let B=S.source,nt=p.get(B);delete nt[x.__cacheKey],o.memory.textures--}function O(S){let x=S.texture,B=n.get(S),nt=n.get(x);if(nt.__webglTexture!==void 0&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(B.__webglFramebuffer[K]))for(let st=0;st<B.__webglFramebuffer[K].length;st++)i.deleteFramebuffer(B.__webglFramebuffer[K][st]);else i.deleteFramebuffer(B.__webglFramebuffer[K]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[K])}else{if(Array.isArray(B.__webglFramebuffer))for(let K=0;K<B.__webglFramebuffer.length;K++)i.deleteFramebuffer(B.__webglFramebuffer[K]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let K=0;K<B.__webglColorRenderbuffer.length;K++)B.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[K]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let K=0,st=x.length;K<st;K++){let At=n.get(x[K]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(x[K])}n.remove(x),n.remove(S)}let q=0;function ct(){q=0}function D(){let S=q;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),q+=1,S}function z(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function W(S,x){let B=n.get(S);if(S.isVideoTexture&&ce(S),S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){let nt=S.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(B,S,x);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function Q(S,x){let B=n.get(S);if(S.version>0&&B.__version!==S.version){at(B,S,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Y(S,x){let B=n.get(S);if(S.version>0&&B.__version!==S.version){at(B,S,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function X(S,x){let B=n.get(S);if(S.version>0&&B.__version!==S.version){Mt(B,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let $={[Vr]:i.REPEAT,[rn]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},et={[Ge]:i.NEAREST,[Va]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},ht={[wl]:i.NEVER,[Il]:i.ALWAYS,[Rl]:i.LESS,[Ec]:i.LEQUAL,[_l]:i.EQUAL,[Ll]:i.GEQUAL,[Cl]:i.GREATER,[Pl]:i.NOTEQUAL};function k(S,x,B){if(B?(i.texParameteri(S,i.TEXTURE_WRAP_S,$[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,$[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,$[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,et[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,et[x.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(x.wrapS!==rn||x.wrapT!==rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,_(x.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,_(x.minFilter)),x.minFilter!==Ge&&x.minFilter!==Qe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,ht[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let nt=t.get("EXT_texture_filter_anisotropic");if(x.magFilter===Ge||x.minFilter!==rr&&x.minFilter!==Yi||x.type===Dn&&t.has("OES_texture_float_linear")===!1||a===!1&&x.type===Zi&&t.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||n.get(x).__currentAnisotropy)&&(i.texParameterf(S,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy)}}function J(S,x){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",R));let nt=x.source,K=p.get(nt);K===void 0&&(K={},p.set(nt,K));let st=z(x);if(st!==S.__cacheKey){K[st]===void 0&&(K[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[st].usedTimes++;let At=K[S.__cacheKey];At!==void 0&&(K[S.__cacheKey].usedTimes--,At.usedTimes===0&&b(x)),S.__cacheKey=st,S.__webglTexture=K[st].texture}return B}function at(S,x,B){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);let K=J(S,x),st=x.source;e.bindTexture(nt,S.__webglTexture,i.TEXTURE0+B);let At=n.get(st);if(st.version!==At.__version||K===!0){e.activeTexture(i.TEXTURE0+B);let lt=le.getPrimaries(le.workingColorSpace),pt=x.colorSpace===Ve?null:le.getPrimaries(x.colorSpace),Lt=x.colorSpace===Ve||lt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Rt=u(x)&&m(x.image)===!1,j=y(x.image,Rt,!1,s.maxTextureSize);j=Ht(x,j);let te=m(j)||a,Zt=r.convert(x.format,x.colorSpace),Ut=r.convert(x.type),_t=T(x.internalFormat,Zt,Ut,x.colorSpace,x.isVideoTexture);k(nt,x,te);let gt,Wt=x.mipmaps,ie=a&&x.isVideoTexture!==!0&&_t!==Mc,fe=At.__version===void 0||K===!0,qt=P(x,j,te);if(x.isDepthTexture)_t=i.DEPTH_COMPONENT,a?x.type===Dn?_t=i.DEPTH_COMPONENT32F:x.type===In?_t=i.DEPTH_COMPONENT24:x.type===qn?_t=i.DEPTH24_STENCIL8:_t=i.DEPTH_COMPONENT16:x.type===Dn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===Yn&&_t===i.DEPTH_COMPONENT&&x.type!==Ca&&x.type!==In&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=In,Ut=r.convert(x.type)),x.format===Ti&&_t===i.DEPTH_COMPONENT&&(_t=i.DEPTH_STENCIL,x.type!==qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=qn,Ut=r.convert(x.type))),fe&&(ie?e.texStorage2D(i.TEXTURE_2D,1,_t,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,_t,j.width,j.height,0,Zt,Ut,null));else if(x.isDataTexture)if(Wt.length>0&&te){ie&&fe&&e.texStorage2D(i.TEXTURE_2D,qt,_t,Wt[0].width,Wt[0].height);for(let rt=0,C=Wt.length;rt<C;rt++)gt=Wt[rt],ie?e.texSubImage2D(i.TEXTURE_2D,rt,0,0,gt.width,gt.height,Zt,Ut,gt.data):e.texImage2D(i.TEXTURE_2D,rt,_t,gt.width,gt.height,0,Zt,Ut,gt.data);x.generateMipmaps=!1}else ie?(fe&&e.texStorage2D(i.TEXTURE_2D,qt,_t,j.width,j.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,Zt,Ut,j.data)):e.texImage2D(i.TEXTURE_2D,0,_t,j.width,j.height,0,Zt,Ut,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ie&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,_t,Wt[0].width,Wt[0].height,j.depth);for(let rt=0,C=Wt.length;rt<C;rt++)gt=Wt[rt],x.format!==an?Zt!==null?ie?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,gt.width,gt.height,j.depth,Zt,gt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,_t,gt.width,gt.height,j.depth,0,gt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,gt.width,gt.height,j.depth,Zt,Ut,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,_t,gt.width,gt.height,j.depth,0,Zt,Ut,gt.data)}else{ie&&fe&&e.texStorage2D(i.TEXTURE_2D,qt,_t,Wt[0].width,Wt[0].height);for(let rt=0,C=Wt.length;rt<C;rt++)gt=Wt[rt],x.format!==an?Zt!==null?ie?e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,gt.width,gt.height,Zt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,_t,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?e.texSubImage2D(i.TEXTURE_2D,rt,0,0,gt.width,gt.height,Zt,Ut,gt.data):e.texImage2D(i.TEXTURE_2D,rt,_t,gt.width,gt.height,0,Zt,Ut,gt.data)}else if(x.isDataArrayTexture)ie?(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,_t,j.width,j.height,j.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Zt,Ut,j.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,j.width,j.height,j.depth,0,Zt,Ut,j.data);else if(x.isData3DTexture)ie?(fe&&e.texStorage3D(i.TEXTURE_3D,qt,_t,j.width,j.height,j.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Zt,Ut,j.data)):e.texImage3D(i.TEXTURE_3D,0,_t,j.width,j.height,j.depth,0,Zt,Ut,j.data);else if(x.isFramebufferTexture){if(fe)if(ie)e.texStorage2D(i.TEXTURE_2D,qt,_t,j.width,j.height);else{let rt=j.width,C=j.height;for(let ut=0;ut<qt;ut++)e.texImage2D(i.TEXTURE_2D,ut,_t,rt,C,0,Zt,Ut,null),rt>>=1,C>>=1}}else if(Wt.length>0&&te){ie&&fe&&e.texStorage2D(i.TEXTURE_2D,qt,_t,Wt[0].width,Wt[0].height);for(let rt=0,C=Wt.length;rt<C;rt++)gt=Wt[rt],ie?e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Zt,Ut,gt):e.texImage2D(i.TEXTURE_2D,rt,_t,Zt,Ut,gt);x.generateMipmaps=!1}else ie?(fe&&e.texStorage2D(i.TEXTURE_2D,qt,_t,j.width,j.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Zt,Ut,j)):e.texImage2D(i.TEXTURE_2D,0,_t,Zt,Ut,j);E(x,te)&&M(nt),At.__version=st.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Mt(S,x,B){if(x.image.length!==6)return;let nt=J(S,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+B);let st=n.get(K);if(K.version!==st.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);let At=le.getPrimaries(le.workingColorSpace),lt=x.colorSpace===Ve?null:le.getPrimaries(x.colorSpace),pt=x.colorSpace===Ve||At===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Lt=x.isCompressedTexture||x.image[0].isCompressedTexture,Rt=x.image[0]&&x.image[0].isDataTexture,j=[];for(let rt=0;rt<6;rt++)!Lt&&!Rt?j[rt]=y(x.image[rt],!1,!0,s.maxCubemapSize):j[rt]=Rt?x.image[rt].image:x.image[rt],j[rt]=Ht(x,j[rt]);let te=j[0],Zt=m(te)||a,Ut=r.convert(x.format,x.colorSpace),_t=r.convert(x.type),gt=T(x.internalFormat,Ut,_t,x.colorSpace),Wt=a&&x.isVideoTexture!==!0,ie=st.__version===void 0||nt===!0,fe=P(x,te,Zt);k(i.TEXTURE_CUBE_MAP,x,Zt);let qt;if(Lt){Wt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,gt,te.width,te.height);for(let rt=0;rt<6;rt++){qt=j[rt].mipmaps;for(let C=0;C<qt.length;C++){let ut=qt[C];x.format!==an?Ut!==null?Wt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,0,0,ut.width,ut.height,Ut,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,gt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,0,0,ut.width,ut.height,Ut,_t,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C,gt,ut.width,ut.height,0,Ut,_t,ut.data)}}}else{qt=x.mipmaps,Wt&&ie&&(qt.length>0&&fe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,gt,j[0].width,j[0].height));for(let rt=0;rt<6;rt++)if(Rt){Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,j[rt].width,j[rt].height,Ut,_t,j[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,gt,j[rt].width,j[rt].height,0,Ut,_t,j[rt].data);for(let C=0;C<qt.length;C++){let I=qt[C].image[rt].image;Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,0,0,I.width,I.height,Ut,_t,I.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,gt,I.width,I.height,0,Ut,_t,I.data)}}else{Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ut,_t,j[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,gt,Ut,_t,j[rt]);for(let C=0;C<qt.length;C++){let ut=qt[C];Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,0,0,Ut,_t,ut.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,C+1,gt,Ut,_t,ut.image[rt])}}}E(x,Zt)&&M(i.TEXTURE_CUBE_MAP),st.__version=K.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function ft(S,x,B,nt,K,st){let At=r.convert(B.format,B.colorSpace),lt=r.convert(B.type),pt=T(B.internalFormat,At,lt,B.colorSpace);if(!n.get(x).__hasExternalTextures){let Rt=Math.max(1,x.width>>st),j=Math.max(1,x.height>>st);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,st,pt,Rt,j,x.depth,0,At,lt,null):e.texImage2D(K,st,pt,Rt,j,0,At,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),vt(x)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,K,n.get(B).__webglTexture,0,Gt(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,K,n.get(B).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(S,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer&&!x.stencilBuffer){let nt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||vt(x)){let K=x.depthTexture;K&&K.isDepthTexture&&(K.type===Dn?nt=i.DEPTH_COMPONENT32F:K.type===In&&(nt=i.DEPTH_COMPONENT24));let st=Gt(x);vt(x)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,nt,x.width,x.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,st,nt,x.width,x.height)}else i.renderbufferStorage(i.RENDERBUFFER,nt,x.width,x.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(x.depthBuffer&&x.stencilBuffer){let nt=Gt(x);B&&vt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,i.DEPTH24_STENCIL8,x.width,x.height):vt(x)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,i.DEPTH24_STENCIL8,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{let nt=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let K=0;K<nt.length;K++){let st=nt[K],At=r.convert(st.format,st.colorSpace),lt=r.convert(st.type),pt=T(st.internalFormat,At,lt,st.colorSpace),Lt=Gt(x);B&&vt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,pt,x.width,x.height):vt(x)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,pt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W(x.depthTexture,0);let nt=n.get(x.depthTexture).__webglTexture,K=Gt(x);if(x.depthTexture.format===Yn)vt(x)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(x.depthTexture.format===Ti)vt(x)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function wt(S){let x=n.get(S),B=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");kt(x.__webglFramebuffer,S)}else if(B){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]=i.createRenderbuffer(),Tt(x.__webglDepthbuffer[nt],S,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=i.createRenderbuffer(),Tt(x.__webglDepthbuffer,S,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(S,x,B){let nt=n.get(S);x!==void 0&&ft(nt.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&wt(S)}function U(S){let x=S.texture,B=n.get(S),nt=n.get(x);S.addEventListener("dispose",Z),S.isWebGLMultipleRenderTargets!==!0&&(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,o.memory.textures++);let K=S.isWebGLCubeRenderTarget===!0,st=S.isWebGLMultipleRenderTargets===!0,At=m(S)||a;if(K){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(a&&x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let pt=0;pt<x.mipmaps.length;pt++)B.__webglFramebuffer[lt][pt]=i.createFramebuffer()}else B.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(a&&x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)B.__webglFramebuffer[lt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(st)if(s.drawBuffers){let lt=S.texture;for(let pt=0,Lt=lt.length;pt<Lt;pt++){let Rt=n.get(lt[pt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&vt(S)===!1){let lt=st?x:[x];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pt=0;pt<lt.length;pt++){let Lt=lt[pt];B.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[pt]);let Rt=r.convert(Lt.format,Lt.colorSpace),j=r.convert(Lt.type),te=T(Lt.internalFormat,Rt,j,Lt.colorSpace,S.isXRRenderTarget===!0),Zt=Gt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,te,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,B.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(B.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),k(i.TEXTURE_CUBE_MAP,x,At);for(let lt=0;lt<6;lt++)if(a&&x.mipmaps&&x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)ft(B.__webglFramebuffer[lt][pt],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else ft(B.__webglFramebuffer[lt],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);E(x,At)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){let lt=S.texture;for(let pt=0,Lt=lt.length;pt<Lt;pt++){let Rt=lt[pt],j=n.get(Rt);e.bindTexture(i.TEXTURE_2D,j.__webglTexture),k(i.TEXTURE_2D,Rt,At),ft(B.__webglFramebuffer,S,Rt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),E(Rt,At)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?lt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,nt.__webglTexture),k(lt,x,At),a&&x.mipmaps&&x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)ft(B.__webglFramebuffer[pt],S,x,i.COLOR_ATTACHMENT0,lt,pt);else ft(B.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,lt,0);E(x,At)&&M(lt),e.unbindTexture()}S.depthBuffer&&wt(S)}function re(S){let x=m(S)||a,B=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let nt=0,K=B.length;nt<K;nt++){let st=B[nt];if(E(st,x)){let At=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,lt=n.get(st).__webglTexture;e.bindTexture(At,lt),M(At),e.unbindTexture()}}}function Pt(S){if(a&&S.samples>0&&vt(S)===!1){let x=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],B=S.width,nt=S.height,K=i.COLOR_BUFFER_BIT,st=[],At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(S),pt=S.isWebGLMultipleRenderTargets===!0;if(pt)for(let Lt=0;Lt<x.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Lt=0;Lt<x.length;Lt++){st.push(i.COLOR_ATTACHMENT0+Lt),S.depthBuffer&&st.push(At);let Rt=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(Rt===!1&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),pt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[Lt]),Rt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[At]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[At])),pt){let j=n.get(x[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,B,nt,0,0,B,nt,K,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Lt=0;Lt<x.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[Lt]);let Rt=n.get(x[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function Gt(S){return Math.min(s.maxSamples,S.samples)}function vt(S){let x=n.get(S);return a&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ce(S){let x=o.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function Ht(S,x){let B=S.colorSpace,nt=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Xr||B!==Sn&&B!==Ve&&(le.getTransfer(B)===de?a===!1?t.has("EXT_sRGB")===!0&&nt===an?(S.format=Xr,S.minFilter=Qe,S.generateMipmaps=!1):x=Os.sRGBToLinear(x):(nt!==an||K!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}this.allocateTextureUnit=D,this.resetTextureUnits=ct,this.setTexture2D=W,this.setTexture2DArray=Q,this.setTexture3D=Y,this.setTextureCube=X,this.rebindTextures=Xt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=vt}function Fp(i,t,e){let n=e.isWebGL2;function s(r,o=Ve){let a,c=le.getTransfer(o);if(r===Fn)return i.UNSIGNED_BYTE;if(r===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===gc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ml)return i.BYTE;if(r===gl)return i.SHORT;if(r===Ca)return i.UNSIGNED_SHORT;if(r===pc)return i.INT;if(r===In)return i.UNSIGNED_INT;if(r===Dn)return i.FLOAT;if(r===Zi)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===xl)return i.ALPHA;if(r===an)return i.RGBA;if(r===vl)return i.LUMINANCE;if(r===yl)return i.LUMINANCE_ALPHA;if(r===Yn)return i.DEPTH_COMPONENT;if(r===Ti)return i.DEPTH_STENCIL;if(r===Xr)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Ml)return i.RED;if(r===xc)return i.RED_INTEGER;if(r===Sl)return i.RG;if(r===vc)return i.RG_INTEGER;if(r===yc)return i.RGBA_INTEGER;if(r===ar||r===or||r===cr||r===lr)if(c===de)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ar)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ar)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===or)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===cr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Wa||r===Xa||r===qa||r===Ya)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Wa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===qa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ya)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Mc)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Za||r===Ja)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Za)return c===de?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ja)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Qa||r===Ka||r===ja||r===$a||r===to||r===eo||r===no||r===io||r===so||r===ro||r===ao||r===oo||r===co||r===lo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Qa)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ka)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ja)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===$a)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===to)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===eo)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===no)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===io)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===so)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ro)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ao)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===oo)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===co)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===lo)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===hr||r===ho||r===uo)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===hr)return c===de?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ho)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===uo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Al||r===fo||r===po||r===mo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===hr)return a.COMPRESSED_RED_RGTC1_EXT;if(r===fo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===po)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===mo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qn?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var aa=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Op={type:"move"},Wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),u=this._getHandJoint(l,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},oa=class extends On{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,p=null,f=null,g=null,y=e.getContextAttributes(),m=null,u=null,E=[],M=[],T=new Nt,P=null,_=new Fe;_.layers.enable(1),_.viewport=new ge;let R=new Fe;R.layers.enable(2),R.viewport=new ge;let Z=[_,R],A=new aa;A.layers.enable(1),A.layers.enable(2);let b=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=E[k];return J===void 0&&(J=new Wi,E[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=E[k];return J===void 0&&(J=new Wi,E[k]=J),J.getGripSpace()},this.getHand=function(k){let J=E[k];return J===void 0&&(J=new Wi,E[k]=J),J.getHandSpace()};function q(k){let J=M.indexOf(k.inputSource);if(J===-1)return;let at=E[J];at!==void 0&&(at.update(k.inputSource,k.frame,l||o),at.dispatchEvent({type:k.type,data:k.inputSource}))}function ct(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",D);for(let k=0;k<E.length;k++){let J=M[k];J!==null&&(M[k]=null,E[k].disconnect(J))}b=null,O=null,t.setRenderTarget(m),f=null,p=null,d=null,s=null,u=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let J={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),u=new An(f.framebufferWidth,f.framebufferHeight,{format:an,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let J=null,at=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?Ti:Yn,at=y.stencil?qn:In);let ft={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(ft),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),u=new An(p.textureWidth,p.textureHeight,{format:an,type:Fn,depthTexture:new qs(p.textureWidth,p.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Tt=t.properties.get(u);Tt.__ignoreDepthValues=p.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(k){for(let J=0;J<k.removed.length;J++){let at=k.removed[J],Mt=M.indexOf(at);Mt>=0&&(M[Mt]=null,E[Mt].disconnect(at))}for(let J=0;J<k.added.length;J++){let at=k.added[J],Mt=M.indexOf(at);if(Mt===-1){for(let Tt=0;Tt<E.length;Tt++)if(Tt>=M.length){M.push(at),Mt=Tt;break}else if(M[Tt]===null){M[Tt]=at,Mt=Tt;break}if(Mt===-1)break}let ft=E[Mt];ft&&ft.connect(at)}}let z=new w,W=new w;function Q(k,J,at){z.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(at.matrixWorld);let Mt=z.distanceTo(W),ft=J.projectionMatrix.elements,Tt=at.projectionMatrix.elements,kt=ft[14]/(ft[10]-1),wt=ft[14]/(ft[10]+1),Xt=(ft[9]+1)/ft[5],U=(ft[9]-1)/ft[5],re=(ft[8]-1)/ft[0],Pt=(Tt[8]+1)/Tt[0],Gt=kt*re,vt=kt*Pt,ce=Mt/(-re+Pt),Ht=ce*-re;J.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ht),k.translateZ(ce),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let S=kt+ce,x=wt+ce,B=Gt-Ht,nt=vt+(Mt-Ht),K=Xt*wt/x*S,st=U*wt/x*S;k.projectionMatrix.makePerspective(B,nt,K,st,S,x),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function Y(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;A.near=R.near=_.near=k.near,A.far=R.far=_.far=k.far,(b!==A.near||O!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),b=A.near,O=A.far);let J=k.parent,at=A.cameras;Y(A,J);for(let Mt=0;Mt<at.length;Mt++)Y(at[Mt],J);at.length===2?Q(A,_,R):A.projectionMatrix.copy(_.projectionMatrix),X(k,A,J)};function X(k,J,at){at===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(at.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ji*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(k){c=k,p!==null&&(p.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)};let $=null;function et(k,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let at=h.views;f!==null&&(t.setRenderTargetFramebuffer(u,f.framebuffer),t.setRenderTarget(u));let Mt=!1;at.length!==A.cameras.length&&(A.cameras.length=0,Mt=!0);for(let ft=0;ft<at.length;ft++){let Tt=at[ft],kt=null;if(f!==null)kt=f.getViewport(Tt);else{let Xt=d.getViewSubImage(p,Tt);kt=Xt.viewport,ft===0&&(t.setRenderTargetTextures(u,Xt.colorTexture,p.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(u))}let wt=Z[ft];wt===void 0&&(wt=new Fe,wt.layers.enable(ft),wt.viewport=new ge,Z[ft]=wt),wt.matrix.fromArray(Tt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Tt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(kt.x,kt.y,kt.width,kt.height),ft===0&&(A.matrix.copy(wt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Mt===!0&&A.cameras.push(wt)}}for(let at=0;at<E.length;at++){let Mt=M[at],ft=E[at];Mt!==null&&ft!==void 0&&ft.update(Mt,J,l||o)}$&&$(k,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let ht=new _c;ht.setAnimationLoop(et),this.setAnimationLoop=function(k){$=k},this.dispose=function(){}}};function Bp(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Rc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,E,M,T){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,T)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,E,M):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Te&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Te&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let E=t.get(u).envMap;if(E&&(m.envMap.value=E,m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap){m.lightMap.value=u.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=u.lightMapIntensity*M,e(u.lightMap,m.lightMapTransform)}u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,E,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*E,m.scale.value=M*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),t.get(u).envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,E){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Te&&m.clearcoatNormalScale.value.negate())),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let E=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zp(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,M){let T=M.program;n.uniformBlockBinding(E,T)}function l(E,M){let T=s[E.id];T===void 0&&(g(E),T=h(E),s[E.id]=T,E.addEventListener("dispose",m));let P=M.program;n.updateUBOMapping(E,P);let _=t.render.frame;r[E.id]!==_&&(p(E),r[E.id]=_)}function h(E){let M=d();E.__bindingPointIndex=M;let T=i.createBuffer(),P=E.__size,_=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,P,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,T),T}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let M=s[E.id],T=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let _=0,R=T.length;_<R;_++){let Z=Array.isArray(T[_])?T[_]:[T[_]];for(let A=0,b=Z.length;A<b;A++){let O=Z[A];if(f(O,_,A,P)===!0){let q=O.__offset,ct=Array.isArray(O.value)?O.value:[O.value],D=0;for(let z=0;z<ct.length;z++){let W=ct[z],Q=y(W);typeof W=="number"||typeof W=="boolean"?(O.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,q+D,O.__data)):W.isMatrix3?(O.__data[0]=W.elements[0],O.__data[1]=W.elements[1],O.__data[2]=W.elements[2],O.__data[3]=0,O.__data[4]=W.elements[3],O.__data[5]=W.elements[4],O.__data[6]=W.elements[5],O.__data[7]=0,O.__data[8]=W.elements[6],O.__data[9]=W.elements[7],O.__data[10]=W.elements[8],O.__data[11]=0):(W.toArray(O.__data,D),D+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,M,T,P){let _=E.value,R=M+"_"+T;if(P[R]===void 0)return typeof _=="number"||typeof _=="boolean"?P[R]=_:P[R]=_.clone(),!0;{let Z=P[R];if(typeof _=="number"||typeof _=="boolean"){if(Z!==_)return P[R]=_,!0}else if(Z.equals(_)===!1)return Z.copy(_),!0}return!1}function g(E){let M=E.uniforms,T=0,P=16;for(let R=0,Z=M.length;R<Z;R++){let A=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,O=A.length;b<O;b++){let q=A[b],ct=Array.isArray(q.value)?q.value:[q.value];for(let D=0,z=ct.length;D<z;D++){let W=ct[D],Q=y(W),Y=T%P;Y!==0&&P-Y<Q.boundary&&(T+=P-Y),q.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=T,T+=Q.storage}}}let _=T%P;return _>0&&(T+=P-_),E.__size=T,E.__cache={},this}function y(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){let M=E.target;M.removeEventListener("dispose",m);let T=o.indexOf(M.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var $i=class{constructor(t={}){let{canvas:e=Yl(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=o;let f=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,u=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this._useLegacyLights=!1,this.toneMapping=Nn,this.toneMappingExposure=1;let M=this,T=!1,P=0,_=0,R=null,Z=-1,A=null,b=new ge,O=new ge,q=null,ct=new $t(0),D=0,z=e.width,W=e.height,Q=1,Y=null,X=null,$=new ge(0,0,z,W),et=new ge(0,0,z,W),ht=!1,k=new ji,J=!1,at=!1,Mt=null,ft=new ve,Tt=new Nt,kt=new w,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Xt(){return R===null?Q:1}let U=n;function re(v,L){for(let N=0;N<v.length;N++){let G=v[N],F=e.getContext(G,L);if(F!==null)return F}return null}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",C,!1),e.addEventListener("webglcontextcreationerror",ut,!1),U===null){let L=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&L.shift(),U=re(L,v),U===null)throw re(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Pt,Gt,vt,ce,Ht,S,x,B,nt,K,st,At,lt,pt,Lt,Rt,j,te,Zt,Ut,_t,gt,Wt,ie;function fe(){Pt=new sf(U),Gt=new Kd(U,Pt,t),Pt.init(Gt),gt=new Fp(U,Pt,Gt),vt=new Up(U,Pt,Gt),ce=new of(U),Ht=new Ap,S=new Np(U,Pt,vt,Ht,Gt,gt,ce),x=new $d(M),B=new nf(M),nt=new ph(U,Gt),Wt=new Jd(U,Pt,nt,Gt),K=new rf(U,nt,ce,Wt),st=new uf(U,K,nt,ce),Zt=new hf(U,Gt,S),Rt=new jd(Ht),At=new Sp(M,x,B,Pt,Gt,Wt,Rt),lt=new Bp(M,Ht),pt=new bp,Lt=new Pp(Pt,Gt),te=new Zd(M,x,B,vt,st,p,c),j=new Dp(M,st,Gt),ie=new zp(U,ce,Gt,vt),Ut=new Qd(U,Pt,ce,Gt),_t=new af(U,Pt,ce,Gt),ce.programs=At.programs,M.capabilities=Gt,M.extensions=Pt,M.properties=Ht,M.renderLists=pt,M.shadowMap=j,M.state=vt,M.info=ce}fe();let qt=new oa(M,U);this.xr=qt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=Pt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Pt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(v){v!==void 0&&(Q=v,this.setSize(z,W,!1))},this.getSize=function(v){return v.set(z,W)},this.setSize=function(v,L,N=!0){if(qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=v,W=L,e.width=Math.floor(v*Q),e.height=Math.floor(L*Q),N===!0&&(e.style.width=v+"px",e.style.height=L+"px"),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(z*Q,W*Q).floor()},this.setDrawingBufferSize=function(v,L,N){z=v,W=L,Q=N,e.width=Math.floor(v*N),e.height=Math.floor(L*N),this.setViewport(0,0,v,L)},this.getCurrentViewport=function(v){return v.copy(b)},this.getViewport=function(v){return v.copy($)},this.setViewport=function(v,L,N,G){v.isVector4?$.set(v.x,v.y,v.z,v.w):$.set(v,L,N,G),vt.viewport(b.copy($).multiplyScalar(Q).floor())},this.getScissor=function(v){return v.copy(et)},this.setScissor=function(v,L,N,G){v.isVector4?et.set(v.x,v.y,v.z,v.w):et.set(v,L,N,G),vt.scissor(O.copy(et).multiplyScalar(Q).floor())},this.getScissorTest=function(){return ht},this.setScissorTest=function(v){vt.setScissorTest(ht=v)},this.setOpaqueSort=function(v){Y=v},this.setTransparentSort=function(v){X=v},this.getClearColor=function(v){return v.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor.apply(te,arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha.apply(te,arguments)},this.clear=function(v=!0,L=!0,N=!0){let G=0;if(v){let F=!1;if(R!==null){let dt=R.texture.format;F=dt===yc||dt===vc||dt===xc}if(F){let dt=R.texture.type,St=dt===Fn||dt===In||dt===Ca||dt===qn||dt===mc||dt===gc,Ct=te.getClearColor(),Ot=te.getClearAlpha(),Bt=Ct.r,Dt=Ct.g,zt=Ct.b;St?(f[0]=Bt,f[1]=Dt,f[2]=zt,f[3]=Ot,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=Bt,g[1]=Dt,g[2]=zt,g[3]=Ot,U.clearBufferiv(U.COLOR,0,g))}else G|=U.COLOR_BUFFER_BIT}L&&(G|=U.DEPTH_BUFFER_BIT),N&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",C,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),pt.dispose(),Lt.dispose(),Ht.dispose(),x.dispose(),B.dispose(),st.dispose(),Wt.dispose(),ie.dispose(),At.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",Et),qt.removeEventListener("sessionend",bt),Mt&&(Mt.dispose(),Mt=null),yt.stop()};function rt(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function C(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=ce.autoReset,L=j.enabled,N=j.autoUpdate,G=j.needsUpdate,F=j.type;fe(),ce.autoReset=v,j.enabled=L,j.autoUpdate=N,j.needsUpdate=G,j.type=F}function ut(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function I(v){let L=v.target;L.removeEventListener("dispose",I),H(L)}function H(v){V(v),Ht.remove(v)}function V(v){let L=Ht.get(v).programs;L!==void 0&&(L.forEach(function(N){At.releaseProgram(N)}),v.isShaderMaterial&&At.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,N,G,F,dt){L===null&&(L=wt);let St=F.isMesh&&F.matrixWorld.determinant()<0,Ct=se(v,L,N,G,F);vt.setMaterial(G,St);let Ot=N.index,Bt=1;if(G.wireframe===!0){if(Ot=K.getWireframeAttribute(N),Ot===void 0)return;Bt=2}let Dt=N.drawRange,zt=N.attributes.position,ue=Dt.start*Bt,Ae=(Dt.start+Dt.count)*Bt;dt!==null&&(ue=Math.max(ue,dt.start*Bt),Ae=Math.min(Ae,(dt.start+dt.count)*Bt)),Ot!==null?(ue=Math.max(ue,0),Ae=Math.min(Ae,Ot.count)):zt!=null&&(ue=Math.max(ue,0),Ae=Math.min(Ae,zt.count));let he=Ae-ue;if(he<0||he===1/0)return;Wt.setup(F,G,Ct,N,Ot);let Xe,xt=Ut;if(Ot!==null&&(Xe=nt.get(Ot),xt=_t,xt.setIndex(Xe)),F.isMesh)G.wireframe===!0?(vt.setLineWidth(G.wireframeLinewidth*Xt()),xt.setMode(U.LINES)):xt.setMode(U.TRIANGLES);else if(F.isLine){let mt=G.linewidth;mt===void 0&&(mt=1),vt.setLineWidth(mt*Xt()),F.isLineSegments?xt.setMode(U.LINES):F.isLineLoop?xt.setMode(U.LINE_LOOP):xt.setMode(U.LINE_STRIP)}else F.isPoints?xt.setMode(U.POINTS):F.isSprite&&xt.setMode(U.TRIANGLES);if(F.isBatchedMesh)xt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)xt.renderInstances(ue,he,F.count);else if(N.isInstancedBufferGeometry){let mt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,oe=Math.min(N.instanceCount,mt);xt.renderInstances(ue,he,oe)}else xt.render(ue,he)};function tt(v,L,N){v.transparent===!0&&v.side===Ke&&v.forceSinglePass===!1?(v.side=Te,v.needsUpdate=!0,xe(v,L,N),v.side=on,v.needsUpdate=!0,xe(v,L,N),v.side=Ke):xe(v,L,N)}this.compile=function(v,L,N=null){N===null&&(N=v),m=Lt.get(N),m.init(),E.push(m),N.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),v!==N&&v.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights(M._useLegacyLights);let G=new Set;return v.traverse(function(F){let dt=F.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){let Ct=dt[St];tt(Ct,N,F),G.add(Ct)}else tt(dt,N,F),G.add(dt)}),E.pop(),m=null,G},this.compileAsync=function(v,L,N=null){let G=this.compile(v,L,N);return new Promise(F=>{function dt(){if(G.forEach(function(St){Ht.get(St).currentProgram.isReady()&&G.delete(St)}),G.size===0){F(v);return}setTimeout(dt,10)}Pt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let it=null;function It(v){it&&it(v)}function Et(){yt.stop()}function bt(){yt.start()}let yt=new _c;yt.setAnimationLoop(It),typeof self!="undefined"&&yt.setContext(self),this.setAnimationLoop=function(v){it=v,qt.setAnimationLoop(v),v===null?yt.stop():yt.start()},qt.addEventListener("sessionstart",Et),qt.addEventListener("sessionend",bt),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(L),L=qt.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,L,R),m=Lt.get(v,E.length),m.init(),E.push(m),ft.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),k.setFromProjectionMatrix(ft),at=this.localClippingEnabled,J=Rt.init(this.clippingPlanes,at),y=pt.get(v,u.length),y.init(),u.push(y),Vt(v,L,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(Y,X),this.info.render.frame++,J===!0&&Rt.beginShadows();let N=m.state.shadowsArray;if(j.render(N,v,L),J===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),te.render(y,v),m.setupLights(M._useLegacyLights),L.isArrayCamera){let G=L.cameras;for(let F=0,dt=G.length;F<dt;F++){let St=G[F];ae(y,v,St,St.viewport)}}else ae(y,v,L);R!==null&&(S.updateMultisampleRenderTarget(R),S.updateRenderTargetMipmap(R)),v.isScene===!0&&v.onAfterRender(M,v,L),Wt.resetDefaultState(),Z=-1,A=null,E.pop(),E.length>0?m=E[E.length-1]:m=null,u.pop(),u.length>0?y=u[u.length-1]:y=null};function Vt(v,L,N,G){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)N=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)m.pushLight(v),v.castShadow&&m.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||k.intersectsSprite(v)){G&&kt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ft);let St=st.update(v),Ct=v.material;Ct.visible&&y.push(v,St,Ct,N,kt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||k.intersectsObject(v))){let St=st.update(v),Ct=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),kt.copy(v.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),kt.copy(St.boundingSphere.center)),kt.applyMatrix4(v.matrixWorld).applyMatrix4(ft)),Array.isArray(Ct)){let Ot=St.groups;for(let Bt=0,Dt=Ot.length;Bt<Dt;Bt++){let zt=Ot[Bt],ue=Ct[zt.materialIndex];ue&&ue.visible&&y.push(v,St,ue,N,kt.z,zt)}}else Ct.visible&&y.push(v,St,Ct,N,kt.z,null)}}let dt=v.children;for(let St=0,Ct=dt.length;St<Ct;St++)Vt(dt[St],L,N,G)}function ae(v,L,N,G){let F=v.opaque,dt=v.transmissive,St=v.transparent;m.setupLightsView(N),J===!0&&Rt.setGlobalState(M.clippingPlanes,N),dt.length>0&&ne(F,dt,L,N),G&&vt.viewport(b.copy(G)),F.length>0&&ee(F,L,N),dt.length>0&&ee(dt,L,N),St.length>0&&ee(St,L,N),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function ne(v,L,N,G){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;let dt=Gt.isWebGL2;Mt===null&&(Mt=new An(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")?Zi:Fn,minFilter:Yi,samples:dt?4:0})),M.getDrawingBufferSize(Tt),dt?Mt.setSize(Tt.x,Tt.y):Mt.setSize(Fs(Tt.x),Fs(Tt.y));let St=M.getRenderTarget();M.setRenderTarget(Mt),M.getClearColor(ct),D=M.getClearAlpha(),D<1&&M.setClearColor(16777215,.5),M.clear();let Ct=M.toneMapping;M.toneMapping=Nn,ee(v,N,G),S.updateMultisampleRenderTarget(Mt),S.updateRenderTargetMipmap(Mt);let Ot=!1;for(let Bt=0,Dt=L.length;Bt<Dt;Bt++){let zt=L[Bt],ue=zt.object,Ae=zt.geometry,he=zt.material,Xe=zt.group;if(he.side===Ke&&ue.layers.test(G.layers)){let xt=he.side;he.side=Te,he.needsUpdate=!0,ye(ue,N,G,Ae,he,Xe),he.side=xt,he.needsUpdate=!0,Ot=!0}}Ot===!0&&(S.updateMultisampleRenderTarget(Mt),S.updateRenderTargetMipmap(Mt)),M.setRenderTarget(St),M.setClearColor(ct,D),M.toneMapping=Ct}function ee(v,L,N){let G=L.isScene===!0?L.overrideMaterial:null;for(let F=0,dt=v.length;F<dt;F++){let St=v[F],Ct=St.object,Ot=St.geometry,Bt=G===null?St.material:G,Dt=St.group;Ct.layers.test(N.layers)&&ye(Ct,L,N,Ot,Bt,Dt)}}function ye(v,L,N,G,F,dt){v.onBeforeRender(M,L,N,G,F,dt),v.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(M,L,N,G,v,dt),F.transparent===!0&&F.side===Ke&&F.forceSinglePass===!1?(F.side=Te,F.needsUpdate=!0,M.renderBufferDirect(N,L,G,F,v,dt),F.side=on,F.needsUpdate=!0,M.renderBufferDirect(N,L,G,F,v,dt),F.side=Ke):M.renderBufferDirect(N,L,G,F,v,dt),v.onAfterRender(M,L,N,G,F,dt)}function xe(v,L,N){L.isScene!==!0&&(L=wt);let G=Ht.get(v),F=m.state.lights,dt=m.state.shadowsArray,St=F.state.version,Ct=At.getParameters(v,F.state,dt,L,N),Ot=At.getProgramCacheKey(Ct),Bt=G.programs;G.environment=v.isMeshStandardMaterial?L.environment:null,G.fog=L.fog,G.envMap=(v.isMeshStandardMaterial?B:x).get(v.envMap||G.environment),Bt===void 0&&(v.addEventListener("dispose",I),Bt=new Map,G.programs=Bt);let Dt=Bt.get(Ot);if(Dt!==void 0){if(G.currentProgram===Dt&&G.lightsStateVersion===St)return jt(v,Ct),Dt}else Ct.uniforms=At.getUniforms(v),v.onBuild(N,Ct,M),v.onBeforeCompile(Ct,M),Dt=At.acquireProgram(Ct,Ot),Bt.set(Ot,Dt),G.uniforms=Ct.uniforms;let zt=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(zt.clippingPlanes=Rt.uniform),jt(v,Ct),G.needsLights=Ft(v),G.lightsStateVersion=St,G.needsLights&&(zt.ambientLightColor.value=F.state.ambient,zt.lightProbe.value=F.state.probe,zt.directionalLights.value=F.state.directional,zt.directionalLightShadows.value=F.state.directionalShadow,zt.spotLights.value=F.state.spot,zt.spotLightShadows.value=F.state.spotShadow,zt.rectAreaLights.value=F.state.rectArea,zt.ltc_1.value=F.state.rectAreaLTC1,zt.ltc_2.value=F.state.rectAreaLTC2,zt.pointLights.value=F.state.point,zt.pointLightShadows.value=F.state.pointShadow,zt.hemisphereLights.value=F.state.hemi,zt.directionalShadowMap.value=F.state.directionalShadowMap,zt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,zt.spotShadowMap.value=F.state.spotShadowMap,zt.spotLightMatrix.value=F.state.spotLightMatrix,zt.spotLightMap.value=F.state.spotLightMap,zt.pointShadowMap.value=F.state.pointShadowMap,zt.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Dt,G.uniformsList=null,Dt}function Me(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Ai.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function jt(v,L){let N=Ht.get(v);N.outputColorSpace=L.outputColorSpace,N.batching=L.batching,N.instancing=L.instancing,N.instancingColor=L.instancingColor,N.skinning=L.skinning,N.morphTargets=L.morphTargets,N.morphNormals=L.morphNormals,N.morphColors=L.morphColors,N.morphTargetsCount=L.morphTargetsCount,N.numClippingPlanes=L.numClippingPlanes,N.numIntersection=L.numClipIntersection,N.vertexAlphas=L.vertexAlphas,N.vertexTangents=L.vertexTangents,N.toneMapping=L.toneMapping}function se(v,L,N,G,F){L.isScene!==!0&&(L=wt),S.resetTextureUnits();let dt=L.fog,St=G.isMeshStandardMaterial?L.environment:null,Ct=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Sn,Ot=(G.isMeshStandardMaterial?B:x).get(G.envMap||St),Bt=G.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Dt=!!N.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),zt=!!N.morphAttributes.position,ue=!!N.morphAttributes.normal,Ae=!!N.morphAttributes.color,he=Nn;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(he=M.toneMapping);let Xe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,xt=Xe!==void 0?Xe.length:0,mt=Ht.get(G),oe=m.state.lights;if(J===!0&&(at===!0||v!==A)){let He=v===A&&G.id===Z;Rt.setState(G,v,He)}let Yt=!1;G.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==oe.state.version||mt.outputColorSpace!==Ct||F.isBatchedMesh&&mt.batching===!1||!F.isBatchedMesh&&mt.batching===!0||F.isInstancedMesh&&mt.instancing===!1||!F.isInstancedMesh&&mt.instancing===!0||F.isSkinnedMesh&&mt.skinning===!1||!F.isSkinnedMesh&&mt.skinning===!0||F.isInstancedMesh&&mt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&mt.instancingColor===!1&&F.instanceColor!==null||mt.envMap!==Ot||G.fog===!0&&mt.fog!==dt||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==Rt.numPlanes||mt.numIntersection!==Rt.numIntersection)||mt.vertexAlphas!==Bt||mt.vertexTangents!==Dt||mt.morphTargets!==zt||mt.morphNormals!==ue||mt.morphColors!==Ae||mt.toneMapping!==he||Gt.isWebGL2===!0&&mt.morphTargetsCount!==xt)&&(Yt=!0):(Yt=!0,mt.__version=G.version);let De=mt.currentProgram;Yt===!0&&(De=xe(G,L,F));let un=!1,Oe=!1,dn=!1,pe=De.getUniforms(),tn=mt.uniforms;if(vt.useProgram(De.program)&&(un=!0,Oe=!0,dn=!0),G.id!==Z&&(Z=G.id,Oe=!0),un||A!==v){pe.setValue(U,"projectionMatrix",v.projectionMatrix),pe.setValue(U,"viewMatrix",v.matrixWorldInverse);let He=pe.map.cameraPosition;He!==void 0&&He.setValue(U,kt.setFromMatrixPosition(v.matrixWorld)),Gt.logarithmicDepthBuffer&&pe.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pe.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),A!==v&&(A=v,Oe=!0,dn=!0)}if(F.isSkinnedMesh){pe.setOptional(U,F,"bindMatrix"),pe.setOptional(U,F,"bindMatrixInverse");let He=F.skeleton;He&&(Gt.floatVertexTextures?(He.boneTexture===null&&He.computeBoneTexture(),pe.setValue(U,"boneTexture",He.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}F.isBatchedMesh&&(pe.setOptional(U,F,"batchingTexture"),pe.setValue(U,"batchingTexture",F._matricesTexture,S));let Ni=N.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0&&Gt.isWebGL2===!0)&&Zt.update(F,N,De),(Oe||mt.receiveShadow!==F.receiveShadow)&&(mt.receiveShadow=F.receiveShadow,pe.setValue(U,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(tn.envMap.value=Ot,tn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Oe&&(pe.setValue(U,"toneMappingExposure",M.toneMappingExposure),mt.needsLights&&Se(tn,dn),dt&&G.fog===!0&&lt.refreshFogUniforms(tn,dt),lt.refreshMaterialUniforms(tn,G,Q,W,Mt),Ai.upload(U,Me(mt),tn,S)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ai.upload(U,Me(mt),tn,S),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pe.setValue(U,"center",F.center),pe.setValue(U,"modelViewMatrix",F.modelViewMatrix),pe.setValue(U,"normalMatrix",F.normalMatrix),pe.setValue(U,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let He=G.uniformsGroups;for(let $n=0,Uc=He.length;$n<Uc;$n++)if(Gt.isWebGL2){let Fa=He[$n];ie.update(Fa,De),ie.bind(Fa,De)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return De}function Se(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Ft(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(v,L,N){Ht.get(v.texture).__webglTexture=L,Ht.get(v.depthTexture).__webglTexture=N;let G=Ht.get(v);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=N===void 0,G.__autoAllocateDepthBuffer||Pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(v,L){let N=Ht.get(v);N.__webglFramebuffer=L,N.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,N=0){R=v,P=L,_=N;let G=!0,F=null,dt=!1,St=!1;if(v){let Ot=Ht.get(v);Ot.__useDefaultFramebuffer!==void 0?(vt.bindFramebuffer(U.FRAMEBUFFER,null),G=!1):Ot.__webglFramebuffer===void 0?S.setupRenderTarget(v):Ot.__hasExternalTextures&&S.rebindTextures(v,Ht.get(v.texture).__webglTexture,Ht.get(v.depthTexture).__webglTexture);let Bt=v.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(St=!0);let Dt=Ht.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Dt[L])?F=Dt[L][N]:F=Dt[L],dt=!0):Gt.isWebGL2&&v.samples>0&&S.useMultisampledRTT(v)===!1?F=Ht.get(v).__webglMultisampledFramebuffer:Array.isArray(Dt)?F=Dt[N]:F=Dt,b.copy(v.viewport),O.copy(v.scissor),q=v.scissorTest}else b.copy($).multiplyScalar(Q).floor(),O.copy(et).multiplyScalar(Q).floor(),q=ht;if(vt.bindFramebuffer(U.FRAMEBUFFER,F)&&Gt.drawBuffers&&G&&vt.drawBuffers(v,F),vt.viewport(b),vt.scissor(O),vt.setScissorTest(q),dt){let Ot=Ht.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ot.__webglTexture,N)}else if(St){let Ot=Ht.get(v.texture),Bt=L||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.__webglTexture,N||0,Bt)}Z=-1},this.readRenderTargetPixels=function(v,L,N,G,F,dt,St){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ht.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){vt.bindFramebuffer(U.FRAMEBUFFER,Ct);try{let Ot=v.texture,Bt=Ot.format,Dt=Ot.type;if(Bt!==an&&gt.convert(Bt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let zt=Dt===Zi&&(Pt.has("EXT_color_buffer_half_float")||Gt.isWebGL2&&Pt.has("EXT_color_buffer_float"));if(Dt!==Fn&&gt.convert(Dt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Dt===Dn&&(Gt.isWebGL2||Pt.has("OES_texture_float")||Pt.has("WEBGL_color_buffer_float")))&&!zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-G&&N>=0&&N<=v.height-F&&U.readPixels(L,N,G,F,gt.convert(Bt),gt.convert(Dt),dt)}finally{let Ot=R!==null?Ht.get(R).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(v,L,N=0){let G=Math.pow(2,-N),F=Math.floor(L.image.width*G),dt=Math.floor(L.image.height*G);S.setTexture2D(L,0),U.copyTexSubImage2D(U.TEXTURE_2D,N,0,0,v.x,v.y,F,dt),vt.unbindTexture()},this.copyTextureToTexture=function(v,L,N,G=0){let F=L.image.width,dt=L.image.height,St=gt.convert(N.format),Ct=gt.convert(N.type);S.setTexture2D(N,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment),L.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,G,v.x,v.y,F,dt,St,Ct,L.image.data):L.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,G,v.x,v.y,L.mipmaps[0].width,L.mipmaps[0].height,St,L.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,G,v.x,v.y,St,Ct,L.image),G===0&&N.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),vt.unbindTexture()},this.copyTextureToTexture3D=function(v,L,N,G,F=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let dt=v.max.x-v.min.x+1,St=v.max.y-v.min.y+1,Ct=v.max.z-v.min.z+1,Ot=gt.convert(G.format),Bt=gt.convert(G.type),Dt;if(G.isData3DTexture)S.setTexture3D(G,0),Dt=U.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)S.setTexture2DArray(G,0),Dt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let zt=U.getParameter(U.UNPACK_ROW_LENGTH),ue=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ae=U.getParameter(U.UNPACK_SKIP_PIXELS),he=U.getParameter(U.UNPACK_SKIP_ROWS),Xe=U.getParameter(U.UNPACK_SKIP_IMAGES),xt=N.isCompressedTexture?N.mipmaps[F]:N.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,xt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,v.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,v.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,v.min.z),N.isDataTexture||N.isData3DTexture?U.texSubImage3D(Dt,F,L.x,L.y,L.z,dt,St,Ct,Ot,Bt,xt.data):N.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(Dt,F,L.x,L.y,L.z,dt,St,Ct,Ot,xt.data)):U.texSubImage3D(Dt,F,L.x,L.y,L.z,dt,St,Ct,Ot,Bt,xt),U.pixelStorei(U.UNPACK_ROW_LENGTH,zt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ae),U.pixelStorei(U.UNPACK_SKIP_ROWS,he),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xe),F===0&&G.generateMipmaps&&U.generateMipmap(Dt),vt.unbindTexture()},this.initTexture=function(v){v.isCubeTexture?S.setTextureCube(v,0):v.isData3DTexture?S.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?S.setTexture2DArray(v,0):S.setTexture2D(v,0),vt.unbindTexture()},this.resetState=function(){P=0,_=0,R=null,vt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Pa?"display-p3":"srgb",e.unpackColorSpace=le.workingColorSpace===nr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ee?Zn:Sc}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Zn?Ee:Sn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ca=class extends $i{};ca.prototype.isWebGL1Renderer=!0;var Ci=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var ts=class extends Ze{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Nt:new w);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new w,s=[],r=[],o=[],a=new w,c=new ve;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new w)}r[0]=new w,o[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ys=class extends cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new Nt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*d+this.aX,l=p*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},la=class extends Ys{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Da(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Rs=new w,Ur=new Da,Nr=new Da,Fr=new Da,Pi=class extends cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new w){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Rs.subVectors(s[0],s[1]).add(s[0]),l=Rs);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Rs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rs),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Ur.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,g,y,m),Nr.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,g,y,m),Fr.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Ur.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Nr.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Fr.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(Ur.calc(c),Nr.calc(c),Fr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new w().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ac(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Gp(i,t){let e=1-i;return e*e*t}function kp(i,t){return 2*(1-i)*i*t}function Hp(i,t){return i*i*t}function Xi(i,t,e,n){return Gp(i,t)+kp(i,e)+Hp(i,n)}function Vp(i,t){let e=1-i;return e*e*e*t}function Wp(i,t){let e=1-i;return 3*e*e*i*t}function Xp(i,t){return 3*(1-i)*i*i*t}function qp(i,t){return i*i*i*t}function qi(i,t,e,n,s){return Vp(i,t)+Wp(i,e)+Xp(i,n)+qp(i,s)}var ha=class extends cn{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qi(t,s.x,r.x,o.x,a.x),qi(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends cn{constructor(t=new w,e=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new w){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qi(t,s.x,r.x,o.x,a.x),qi(t,s.y,r.y,o.y,a.y),qi(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends cn{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends cn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends cn{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xi(t,s.x,r.x,o.x),Xi(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zs=class extends cn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xi(t,s.x,r.x,o.x),Xi(t,s.y,r.y,o.y),Xi(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(ac(a,c.x,l.x,h.x,d.x),ac(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},Yp=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:Pi,CubicBezierCurve:ha,CubicBezierCurve3:ua,EllipseCurve:Ys,LineCurve:da,LineCurve3:fa,QuadraticBezierCurve:pa,QuadraticBezierCurve3:Zs,SplineCurve:ma});var Js=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new w,p=new w,f=[],g=[],y=[],m=[];for(let u=0;u<=n;u++){let E=[],M=u/n,T=0;u===0&&o===0?T=.5/e:u===n&&c===Math.PI&&(T=-.5/e);for(let P=0;P<=e;P++){let _=P/e;d.x=-t*Math.cos(s+_*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+_*r)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),m.push(_+T,1-M),E.push(l++)}h.push(E)}for(let u=0;u<n;u++)for(let E=0;E<e;E++){let M=h[u][E+1],T=h[u][E],P=h[u+1][E],_=h[u+1][E+1];(u!==0||o>0)&&f.push(M,T,_),(u!==n-1||c<Math.PI)&&f.push(T,P,_)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(y,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var es=class i extends $e{constructor(t=new Zs(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new w,c=new w,l=new Nt,h=new w,d=[],p=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Pe(d,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(f,2));function y(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),E(),u()}function m(M){h=t.getPointAt(M/e,h);let T=o.normals[M],P=o.binormals[M];for(let _=0;_<=s;_++){let R=_/s*Math.PI*2,Z=Math.sin(R),A=-Math.cos(R);c.x=A*T.x+Z*P.x,c.y=A*T.y+Z*P.y,c.z=A*T.z+Z*P.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function u(){for(let M=1;M<=e;M++)for(let T=1;T<=s;T++){let P=(s+1)*(M-1)+(T-1),_=(s+1)*M+(T-1),R=(s+1)*M+T,Z=(s+1)*(M-1)+T;g.push(P,_,Z),g.push(_,R,Z)}}function E(){for(let M=0;M<=e;M++)for(let T=0;T<=s;T++)l.x=M/e,l.y=T/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Yp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var _e=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _s(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ga=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:go,endingEnd:go}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xo:r=t,a=2*e-n;break;case vo:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xo:o=t,c=2*n-e;break;case vo:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,u=-p*m+2*p*y-p*g,E=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,M=(-1-f)*m+(1.5+f)*y+.5*g,T=f*m-f*y;for(let P=0;P!==a;++P)r[P]=u*o[h+P]+E*o[l+P]+M*o[c+P]+T*o[d+P];return r}},xa=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*d+o[c+p]*h;return r}},va=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_s(e,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_s(t.times,Array),values:_s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ps:e=this.InterpolantFactoryMethodDiscrete;break;case Ls:e=this.InterpolantFactoryMethodLinear;break;case ur:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return ur}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Zp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ur,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,p=d-n,f=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[p+g]||y!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Ls;var Kn=class extends ln{};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Ps;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends ln{};ya.prototype.ValueTypeName="color";var Ma=class extends ln{};Ma.prototype.ValueTypeName="number";var Sa=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)We.slerpFlat(r,0,o,l-a,o,l,c);return r}},ns=class extends ln{InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};ns.prototype.ValueTypeName="quaternion";ns.prototype.DefaultInterpolation=Ls;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends ln{};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Ps;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends ln{};Aa.prototype.ValueTypeName="vector";var oc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ea=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Jp=new Ea,is=class{constructor(t){this.manager=t!==void 0?t:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends is{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=oc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Qi("img");function c(){h(),oc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Qs=class extends is{constructor(t){super(t)}load(t,e,n,s){let r=new Ze,o=new ba(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ss=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ks=class extends ss{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Or=new ve,cc=new w,lc=new w,js=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(cc),lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lc),e.updateMatrixWorld(),Or.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Or),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Or)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hc=new ve,Gi=new w,Br=new w,Ta=class extends js{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gi),Br.copy(n.position),Br.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Br),n.updateMatrixWorld(),s.makeTranslation(-Gi.x,-Gi.y,-Gi.z),hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc)}},$s=class extends ss{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ta}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},wa=class extends js{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends ss{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new wa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ua="\\[\\]\\.:\\/",Qp=new RegExp("["+Ua+"]","g"),Na="[^"+Ua+"]",Kp="[^"+Ua.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",Na),$p=/(WCOD+)?/.source.replace("WCOD",Kp),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Na),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Na),nm=new RegExp("^"+jp+$p+tm+em+"$"),im=["material","materials","bones","map"],Ra=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(t){let e=nm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Ra;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rm=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var sr=class extends Ci{constructor(t=null){super();let e=new En;e.deleteAttribute("uv");let n=new _e({side:Te}),s=new _e,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new $s(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Kt(e,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Kt(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Kt(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new Kt(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let d=new Kt(e,s);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let p=new Kt(e,s);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);let f=new Kt(e,s);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new Kt(e,Ui(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let y=new Kt(e,Ui(50));y.position.set(-16.109,18.021,-8.207),y.scale.set(.1,2.425,2.751),this.add(y);let m=new Kt(e,Ui(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let u=new Kt(e,Ui(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let E=new Kt(e,Ui(20));E.position.set(3.235,11.486,-12.541),E.scale.set(2.5,2,.1),this.add(E);let M=new Kt(e,Ui(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ui(i){let t=new Bn;return t.color.setScalar(i),t}var wn={mark:"data:image/webp;base64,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",wrapNew:"data:image/webp;base64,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",wrapOld:"data:image/webp;base64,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",cardFront:"data:image/webp;base64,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",cardBack:"data:image/webp;base64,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",tag:"data:image/webp;base64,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",thanks:"data:image/webp;base64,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"};(function(){let i=document.documentElement,t=document.getElementById("stage"),e=document.getElementById("track"),n=document.getElementById("gl"),s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=window.matchMedia("(max-width: 820px)"),o;try{let I=document.createElement("canvas");if(!(I.getContext("webgl2")||I.getContext("webgl")))throw new Error("no webgl");o=new $i({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{i.classList.add("p01-nogl");return}i.classList.add("p01-gl"),o.setClearColor(0,0),o.outputColorSpace=Ee,o.toneMapping=_a,o.toneMappingExposure=.95;let a=new Ci,c=new _i(o);a.environment=c.fromScene(new sr,.04).texture,a.environmentIntensity=.75;let l=new Fe(30,1,.1,60);l.position.set(0,.1,8);let h=new tr(16773340,1.7);h.position.set(-3.2,4.6,5),a.add(h),a.add(new Ks(16774890,13482138,.55));let d=Math.min(8,o.capabilities.getMaxAnisotropy()),p=(I,H=0,V=1)=>Math.min(V,Math.max(H,I)),f=(I,H,V)=>p((I-H)/(V-H)),g=I=>I*I*I*(I*(I*6-15)+10),y=I=>1-Math.pow(1-I,3),m=(I,H,V)=>I+(H-I)*V,u=I=>1+(1.35+1)*Math.pow(I-1,3)+1.35*Math.pow(I-1,2);function E(I,H=!0){return new Promise(V=>{new Qs().load(I,tt=>{tt.colorSpace=H?Ee:Ve,tt.anisotropy=d,V(tt)})})}function M(I){return new Promise(H=>{let V=new Image;V.onload=()=>H(V),V.src=I})}let T=7,P=()=>(T=T*16807%2147483647,(T-1)/2147483646);function _(I,H,V={}){let tt=document.createElement("canvas");tt.width=I,tt.height=H;let it=tt.getContext("2d"),It=it.createLinearGradient(0,0,I,H);It.addColorStop(0,"#c7a174"),It.addColorStop(.5,"#c19a6b"),It.addColorStop(1,"#b98f5f"),it.fillStyle=It,it.fillRect(0,0,I,H);let Et=Math.round(I*H/90);for(let yt=0;yt<Et;yt++){let Vt=P()*I,ae=P()*H,ne=P()*Math.PI,ee=4+P()*16;it.strokeStyle=P()>.5?"rgba(112,78,44,0.11)":"rgba(238,208,162,0.12)",it.lineWidth=1+P(),it.beginPath(),it.moveTo(Vt,ae),it.lineTo(Vt+Math.cos(ne)*ee,ae+Math.sin(ne)*ee),it.stroke()}for(let yt=0;yt<I*H/2600;yt++){it.fillStyle=`rgba(${52+P()*30},${38+P()*20},26,${.25+P()*.4})`;let Vt=.8+P()*1.8;it.fillRect(P()*I,P()*H,Vt,Vt*(.6+P()))}let bt=(yt,Vt,ae,ne)=>{let ee=ae-yt,ye=ne-Vt,xe=Math.hypot(ee,ye),Me=-ye/xe,jt=ee/xe,se=it.createLinearGradient(yt-Me*7,Vt-jt*7,yt+Me*7,Vt+jt*7);se.addColorStop(0,"rgba(0,0,0,0)"),se.addColorStop(.46,"rgba(70,46,22,0.28)"),se.addColorStop(.5,"rgba(255,238,205,0.35)"),se.addColorStop(.56,"rgba(70,46,22,0.22)"),se.addColorStop(1,"rgba(0,0,0,0)"),it.save(),it.strokeStyle=se,it.lineWidth=14,it.beginPath(),it.moveTo(yt,Vt),it.lineTo(ae,ne),it.stroke(),it.restore()};if(V.base&&bt(0,H*(1-V.base),I,H*(1-V.base)),V.center&&bt(I*.5,0,I*.5,H),V.top&&(it.fillStyle="rgba(70,46,22,0.12)",it.fillRect(0,0,I,6)),V.vignette){let yt=it.createRadialGradient(I/2,H/2,H*.2,I/2,H/2,H*.85);yt.addColorStop(0,"rgba(0,0,0,0)"),yt.addColorStop(1,"rgba(60,38,16,0.22)"),it.fillStyle=yt,it.fillRect(0,0,I,H)}return tt}function R(I){let H=new ts(I);return H.colorSpace=Ee,H.anisotropy=d,H}function Z(){let I=document.createElement("canvas");I.width=I.height=128;let H=I.getContext("2d"),V=H.createRadialGradient(64,64,2,64,64,62);return V.addColorStop(0,"rgba(60,38,20,0.55)"),V.addColorStop(.55,"rgba(60,38,20,0.2)"),V.addColorStop(1,"rgba(60,38,20,0)"),H.fillStyle=V,H.fillRect(0,0,128,128),new ts(I)}function A(I,H,V,tt,it){let It=[],Et=[],bt=[];for(let jt=0;jt<=V;jt++)for(let se=0;se<=H;se++){let Se=se/H,Ft=jt/V,v=I(Se,Ft);It.push(v.x,v.y,v.z),Et.push(it?it(Se,Ft)[0]:Se,it?it(Se,Ft)[1]:Ft)}for(let jt=0;jt<V;jt++)for(let se=0;se<H;se++){let Se=jt*(H+1)+se,Ft=Se+1,v=Se+H+1,L=v+1;bt.push(Se,Ft,L,Se,L,v)}let yt=new $e;yt.setAttribute("position",new Pe(It,3)),yt.setAttribute("uv",new Pe(Et,2)),yt.setIndex(bt),yt.computeVertexNormals();let Vt=I(.5,.5),ae=new w,ne=yt.index.array,ee=yt.attributes.position,ye=new w().fromBufferAttribute(ee,ne[0]),xe=new w().fromBufferAttribute(ee,ne[1]),Me=new w().fromBufferAttribute(ee,ne[2]);if(ae.crossVectors(xe.sub(ye),Me.sub(ye)),ae.dot(Vt.clone().sub(tt))<0){for(let jt=0;jt<ne.length;jt+=3){let se=ne[jt+1];ne[jt+1]=ne[jt+2],ne[jt+2]=se}yt.computeVertexNormals()}return yt}let b=1,O=1.3,q=.44;function ct(I){let H=new Ie,V=new w(0,O/2,0),tt=_(1024,1330,{base:.1,vignette:!0,top:!0}),it=tt.getContext("2d"),It=1024*.4,Et=It*I.height/I.width;it.save(),it.shadowColor="rgba(40,20,5,0.35)",it.shadowBlur=7,it.shadowOffsetY=3,it.drawImage(I,1024*.5-It/2,1330*.49-Et/2+10,It,Et),it.restore();let bt=R(tt),yt=R(_(1024,1330,{base:.1,vignette:!0,top:!0})),Vt=R(_(512,1330,{base:.1,center:!0,vignette:!0})),ae=Ft=>new _e({map:Ft,roughness:.92,metalness:0}),ne=Ft=>new _e({map:Ft,roughness:.95,color:11045478,side:Te}),ee=(Ft,v)=>{H.add(new Kt(Ft,ae(v))),H.add(new Kt(Ft,ne(v)))},ye=(Ft,v)=>Math.sin(Math.PI*Ft)*Math.sin(Math.PI*Math.min(1,v*1.15))*.016*(.4+v);ee(A((Ft,v)=>new w((Ft-.5)*b,v*O,q/2+ye(Ft,v)),14,20,V),bt),ee(A((Ft,v)=>new w((Ft-.5)*b,v*O,-q/2-ye(Ft,v)),14,20,V,(Ft,v)=>[1-Ft,v]),yt);let xe=Ft=>.085*Math.pow(p((Ft-.1)/(O-.1)),1.4);[-1,1].forEach(Ft=>{ee(A((v,L)=>{let N=L*O;return new w(Ft*(b/2-xe(N)*v),N,q/2*(1-v))},6,18,V,(v,L)=>[v*.5,L]),Vt),ee(A((v,L)=>{let N=L*O;return new w(Ft*(b/2-xe(N)*(1-v)),N,-q/2*v)},6,18,V,(v,L)=>[.5+v*.5,L]),Vt)});let Me=new Tn(b,q);Me.rotateX(-Math.PI/2);let jt=new _e({map:Vt,roughness:.95,side:Ke,color:11900008}),se=new Kt(Me,jt);se.position.y=.012,H.add(se);let Se=new _e({color:1249810,roughness:.55,metalness:.05});return[1,-1].forEach(Ft=>{let v=Ft*(q/2+.012),L=[new w(-.23,O-.1,v),new w(-.235,O+.08,Ft*q*.43),new w(-.15,O+.3,Ft*q*.3),new w(0,O+.4,Ft*q*.26),new w(.15,O+.3,Ft*q*.3),new w(.235,O+.08,Ft*q*.43),new w(.23,O-.1,v)],N=new Kt(new es(new Pi(L),60,.0135,8),Se);H.add(N),[-.23,.23].forEach(G=>{let F=new Kt(new Js(.026,12,10),Se);F.position.set(G,O-.11,Ft*(q/2-.02)),H.add(F)})}),H}function D(I,H,V,tt,it=15920870){let It=new En(V,tt,.014),Et=new _e({color:it,roughness:.8}),bt=ae=>new _e({map:ae,roughness:.78,envMapIntensity:.55,emissive:16777215,emissiveMap:ae,emissiveIntensity:.5}),yt=new Kt(It,[Et,Et,Et,Et,bt(I),H.isTexture?bt(H):new _e({color:H,roughness:.7})]),Vt=new Ie;return Vt.add(yt),Vt}function z(I){let tt=new Ie,it=new _e({color:15855336,roughness:.85,side:Te}),It=new _e({map:I,roughness:.8,envMapIntensity:.6,emissive:16777215,emissiveMap:I,emissiveIntensity:.3,side:on}),Et=(xe,Me,jt)=>{let se=new Tn(.75,.75),Se=se.attributes.uv;for(let v=0;v<Se.count;v++)Se.setXY(v,xe+Se.getX(v)*.5,Me+Se.getY(v)*.5);let Ft=new Ie;return Ft.add(new Kt(se,It)),Ft.add(new Kt(se,it)),Ft.children.forEach(v=>{v.position.z=jt}),Ft},bt=Et(.5,0,0);bt.position.set(.75/2,-.75/2,0),tt.add(bt);let yt=new Ie;tt.add(yt);let Vt=Et(0,0,.004);Vt.position.set(-.75/2,-.75/2,0),yt.add(Vt);let ae=new Ie;tt.add(ae);let ne=Et(.5,.5,.008);ne.position.set(.75/2,.75/2,0),ae.add(ne);let ee=new Ie;ae.add(ee);let ye=Et(0,.5,.012);return ye.position.set(-.75/2,.75/2,0),ee.add(ye),tt.userData.fold=(xe,Me,jt)=>{yt.rotation.y=xe,ee.rotation.y=Me,ae.rotation.x=jt},tt.userData.fold(Math.PI,Math.PI,-Math.PI),tt}function W(I,H){let tt=.3*H.height/H.width,it=new Ie,It=new Tn(.3,tt),Et=new _e({map:I,roughness:.8,transparent:!1,alphaTest:.5,alphaToCoverage:!0,side:on}),bt=new _e({map:I,color:14724492,roughness:.85,alphaTest:.5,alphaToCoverage:!0,side:Te}),yt=new Kt(It,Et),Vt=new Kt(It,bt);return it.add(yt),it.add(Vt),it.userData.eyelet=new w(-.3/2+.3*.52,tt/2-tt*.075,.003),it.userData.size=[.3,tt],it}let Q=Z(),Y=()=>new Bn({map:Q,transparent:!0,depthWrite:!1,opacity:.6}),X=()=>{let I=new Kt(new Tn(1,1),Y());return I.rotation.x=-Math.PI/2,a.add(I),I},$,et,ht,k,J,at,Mt,ft,Tt,kt={ready:!1};Promise.all([M(wn.mark),M(wn.tag),E(wn.wrapNew),E(wn.wrapOld),E(wn.cardFront),E(wn.cardBack),E(wn.tag),E(wn.thanks)]).then(([I,H,V,tt,it,It,Et,bt])=>{ft=new Ie,a.add(ft),$=ct(I),ft.add($),et=z(V),a.add(et);let yt=new Kt(new Tn(1.5,1.5),new _e({map:tt,roughness:.8,side:Ke,transparent:!0,opacity:0}));ht=new Ie,ht.add(yt),a.add(ht);let Vt=1.4;k=D(it,It,Vt,Vt*585/1024),a.add(k);let ae=1.4,ne=document.createElement("canvas");ne.width=900,ne.height=535;let ee=ne.getContext("2d");ee.fillStyle="#f6d9c3",ee.fillRect(0,0,900,535);let ye=ee.createRadialGradient(450,267,40,450,267,520);ye.addColorStop(0,"rgba(255,245,232,.8)"),ye.addColorStop(1,"rgba(240,190,160,.35)"),ee.fillStyle=ye,ee.fillRect(0,0,900,535);let xe=150,Me=xe*I.width/I.height;ee.drawImage(I,450-Me/2,267-xe/2,Me,xe);let jt=R(ne);J=D(bt,jt,ae,ae*535/900,15979965),a.add(J),at=W(Et,H),a.add(at),Mt=new Kt(new $e,new _e({color:1710360,roughness:.6})),a.add(Mt),Tt={main:X(),item:X()},kt.ready=!0,i.classList.add("p01-ready"),Gt(),gt(performance.now())});let wt=7,Xt=4,U=!1,re=1,Pt=8;function Gt(){let I=t.clientWidth,H=t.clientHeight;o.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),o.setSize(I,H,!1),l.aspect=I/H,l.updateProjectionMatrix(),Xt=2*Pt*Math.tan(bc.degToRad(l.fov/2)),wt=Xt*l.aspect,U=r.matches||l.aspect<.85,re=U?Math.min(wt*.62,Xt*.34)/1.7:Math.min(wt*.3,Xt*.7)/1.7,i.classList.toggle("p01-mobile",U)}window.addEventListener("resize",Gt),window.ResizeObserver&&new ResizeObserver(Gt).observe(t);let vt=0,ce=0;function Ht(){let I=e.getBoundingClientRect(),H=I.height-window.innerHeight;vt=p(-I.top/Math.max(1,H))}window.addEventListener("scroll",Ht,{passive:!0}),Ht();let S={x:0,y:0,sx:0,sy:0};window.addEventListener("pointermove",I=>{S.x=I.clientX/innerWidth*2-1,S.y=I.clientY/innerHeight*2-1},{passive:!0});let x=[0,.07,.27,.5,.7,.88,1];window.P01_STAGES=x;let B=new w,nt=new We,K=new w,st=new ve,At=new ve,lt=new wi;function pt(I,H,V){return At.compose(new w(...I),new We().setFromEuler(lt.set(...H)),new w(V,V,V)),st.multiplyMatrices(ft.matrixWorld,At),st.decompose(B,nt,K),{p:B.clone(),q:nt.clone(),s:K.x}}function Lt(I,H,V,tt){let it=new We().setFromEuler(lt.set(H.r[0],H.r[1],H.r[2])),It=new w(...H.p),Et=H.s;V&&tt>0&&(It.lerp(V.p,tt),it.slerp(V.q,tt),Et=m(Et,V.s,tt)),I.position.copy(It),I.quaternion.copy(it),I.scale.setScalar(Et)}let Rt={wrapper:{p:[1.38,.74,-.22],r:[0,-.38,0],s:.8},vcard:{p:[-.6,.2,.74],r:[-.3,.4,0],s:.6},tcard:{p:[.64,.19,.92],r:[-.28,-.34,0],s:.52},tag:{p:[.2,O-.12,q/2+.07],r:[0,.18,.12],s:1}};function j(I,H){let V=I.clone().lerp(H,.5);V.y-=.012;let tt=new Pi([I,V,H]);Mt.geometry.dispose(),Mt.geometry=new es(tt,16,.0045,6)}let te=s?1:0,Zt=performance.now(),Ut=0,_t={sig:""};function gt(I){if(requestAnimationFrame(gt),!kt.ready)return;let H=Math.min(.05,(I-Zt)/1e3);Zt=I,Ut+=H,s||(te=Math.min(1,te+H/2.1)),Ht(),s?ce=vt:ce+=(vt-ce)*(1-Math.exp(-H*6.5));let V=ce;if(s){for(let xt=0;xt<x.length-1;xt++)if(V>=x[xt]&&V<x[xt+1]||xt===x.length-2){V=(V-x[xt])/(x[xt+1]-x[xt])>.35?x[xt+1]:x[xt];break}}let tt=s?0:1,it=(xt,mt,oe=0)=>Math.sin(Ut*mt+oe)*xt*tt,It=-Xt*.36,Et=U?0:wt*.235,bt=U?Xt*.235:.12,yt=te<1?u(y(te)):1,Vt=g(f(V,x[1],x[1]+.12)),ae=g(f(V,x[2],x[2]+.07)),ne=g(f(V,x[5],x[5]+.08)),ee=(U?1.2:1.05)*re,ye=(U?.8:.82)*re,xe=(U?.5:.52)*re,Me=(U?.78:.86)*re,jt=m(m(ee,ye,Vt),xe,ae);jt=m(jt,Me,ne);let se=m(m(U?0:wt*.115,U?0:-Et,Vt),0,ae);se=m(se,U?-.5*Me:wt*.14,ne);let Se=m(bt-.8*ee-(U?Xt*.27:0),bt-.8*ye,Vt),Ft=m(Se,bt-.8*xe,ae);Ft=m(Ft,bt-.62*Me+(U?.05:-.1),ne),ft.scale.setScalar(jt*yt),ft.position.set(se+S.sx*.12*tt,Ft+it(.025,1.1),0);let v=-.5+yt*.78;ft.rotation.y=m(m(v,.62,Vt),.35,ae)+S.sx*.18*tt+Math.sin(Ut*.45)*.1*tt*(1-ne)+ne*(Math.sin(Ut*.3)*.18-.05),ft.rotation.x=S.sy*.04*tt,ft.updateMatrixWorld(!0),S.sx+=(S.x-S.sx)*.05,S.sy+=(S.y-S.sy)*.05;let L=Ft+O*jt,N=se,G=(xt,mt=.42*re)=>[N,m(Ft+O*jt*.55,L+mt,xt),0],F=ft.scale.x,dt=ft.rotation.y,St=(xt,mt,oe)=>ft.localToWorld(new w(0,m(mt,oe,xt),0)),Ct=xt=>O+.46+xt,Ot=(xt,mt,oe)=>{let Yt=1-oe;return new w(Yt*Yt*xt.x+2*Yt*oe*m(xt.x,mt[0],.3)+oe*oe*mt[0],Yt*Yt*xt.y+2*Yt*oe*(xt.y+.22*re)+oe*oe*mt[1],Yt*Yt*xt.z+2*Yt*oe*(xt.z+1.25)+oe*oe*mt[2])},Bt=f(V,x[2],x[3]),Dt=f(V,x[3],x[4]),zt=f(V,x[4],x[5]),ue=f(V,x[5],x[6]);{et.visible=V>x[2]+.004;let xt=g(f(Bt,.03,.28));et.userData.fold(Math.PI*(1-g(f(Bt,.52,.68))),Math.PI*(1-g(f(Bt,.57,.73))),Math.PI*(1-g(f(Bt,.63,.8))));let mt=g(f(Bt,.28,.66)),oe=g(f(Bt,.38,.68)),Yt=g(f(Bt,.52,.8)),De=m(.8*F,1*re*(U?.85:1),oe),un=m(dt,U?-.18:-.42,mt),Oe=St(xt,O-.45,Ct(.3)),dn=new We().setFromEuler(lt.set(0,un,0)),pe=new w(.375,-.375,0).multiplyScalar(De*(1-Yt)).applyQuaternion(dn),tn=Ot(Oe,[Et,bt+.05,.6],mt),Ni=[tn.x-pe.x,tn.y-pe.y+it(.03,1.2)*oe,tn.z-pe.z],He=pt(Rt.wrapper.p,Rt.wrapper.r,Rt.wrapper.s);Lt(et,{p:Ni,r:[m(0,.06,mt),un,0],s:De},He,g(f(Dt,0,.45)));let $n=g(f(Bt,.84,.98))*(1-g(f(Dt,0,.2)));ht.visible=$n>.01,ht.children[0].material.opacity=$n,ht.position.set(Et+(U?.5:.62)*re,bt+(U?.5:.3)*re,-.7),ht.rotation.set(.04,U?-.4:-.5,.05),ht.scale.setScalar(.62*re)}{k.visible=V>x[3]+.004;let xt=g(f(Dt,.05,.3)),mt=g(f(Dt,.3,.66)),oe=g(f(Dt,.4,.72)),Yt=g(f(Dt,.56,.86)),De=m(.5*F,1*re*(U?.9:1),oe),un=St(xt,O-.32,Ct(.2)),Oe=Ot(un,[-Et,bt,.5],mt),dn=[Oe.x,Oe.y+it(.03,1.15,1)*oe,Oe.z],pe=pt(Rt.vcard.p,Rt.vcard.r,Rt.vcard.s);Lt(k,{p:dn,r:[-.05*mt,Yt*Math.PI+m(dt,.28,mt),Math.sin(mt*Math.PI)*.12-.04*mt],s:De},pe,g(f(zt,0,.5)))}{J.visible=V>x[4]+.004;let xt=g(f(zt,.05,.3)),mt=g(f(zt,.3,.66)),oe=g(f(zt,.4,.72)),Yt=g(f(zt,.54,.86)),De=m(.5*F,1.02*re*(U?.9:1),oe),un=St(xt,O-.32,Ct(.21)),Oe=Ot(un,[Et,bt,.5],mt),dn=[Oe.x,Oe.y+it(.03,1.05,2)*oe,Oe.z],pe=pt(Rt.tcard.p,Rt.tcard.r,Rt.tcard.s);Lt(J,{p:dn,r:[Math.sin(Yt*Math.PI)*.35,m(Math.PI+dt,-.22,Yt),Math.sin(mt*Math.PI)*-.12-.03*mt],s:De},pe,g(f(ue,0,.3)))}{let xt=u(g(f(ue,.15,.5)));at.visible=xt>.01,Mt.visible=at.visible;let mt=pt(Rt.tag.p,Rt.tag.r,Rt.tag.s),oe=Math.sin(Ut*1.6)*.07*tt+S.sx*.05*tt;at.scale.setScalar(Math.max(1e-4,mt.s*xt)),at.position.copy(mt.p),at.quaternion.copy(mt.q).multiply(new We().setFromEuler(lt.set(0,0,oe))),at.updateMatrixWorld(!0);let Yt=at.userData.eyelet.clone().applyMatrix4(at.matrixWorld),De=pt([.145,O+.2,q*.3+.01],[0,0,0],1).p;j(De,Yt)}Tt.main.position.set(ft.position.x,It,0),Tt.main.scale.set(1.9*jt+.4,.55*jt+.2,1),Tt.main.scale.y=Tt.main.scale.x*.3,Tt.main.rotation.set(-Math.PI/2,0,0),Tt.main.material.opacity=.55*yt;let Ae=null,he=0;if(V>x[2]&&V<x[4]+.02&&(Ae=et,he=g(f(Bt,.3,.7))*(1-g(f(Dt,0,.45)))),V>=x[3]&&he<.05&&(Ae=k,he=g(f(Dt,.4,.8))*(1-g(f(zt,0,.5)))),V>=x[4]&&he<.05&&(Ae=J,he=g(f(zt,.4,.8))*(1-g(f(ue,0,.3)))),Tt.item.visible=!!Ae&&he>.01,Ae){Tt.item.position.set(Ae.position.x,It,.2);let xt=1.5*Ae.scale.x+.2;Tt.item.scale.set(xt,xt*.3,1),Tt.item.material.opacity=.42*he}let Xe=g(f(V,x[5]+.03,x[6]));l.position.x=m(0,Math.sin(Ut*.25)*.5*tt,Xe)+S.sx*.08*tt,l.position.y=m(.1,.65,Xe)+-S.sy*.05*tt,l.lookAt(0,m(0,-.15,Xe),0),o.render(a,l),ut(V)}let Wt=Array.from(document.querySelectorAll("[data-in]")),ie=Array.from(document.querySelectorAll("[data-sub]")),fe=Array.from(document.querySelectorAll(".p01-dot")),qt=document.getElementById("p01Fill"),rt=document.getElementById("hero"),C=document.getElementById("cue");function ut(I){let H=1-f(I,.015,.075);rt&&(rt.style.opacity=H.toFixed(3),rt.style.transform=`translate3d(0,${(-(1-H)*40).toFixed(1)}px,0)`,rt.style.visibility=H<.01?"hidden":"visible"),C&&(C.style.opacity=Math.max(0,1-f(I,0,.03))),Wt.forEach(tt=>{let it=+tt.dataset.in,It=+tt.dataset.out,Et=f(I,it,it+.04),bt=1-f(I,It-.035,It),yt=Math.min(Et,bt);tt.style.opacity=yt.toFixed(3),tt.style.visibility=yt<.01?"hidden":"visible",tt.style.transform=`translate3d(0,${((1-yt)*26).toFixed(1)}px,0)`,tt.style.pointerEvents=yt>.5?"auto":"none"}),ie.forEach(tt=>{let it=+tt.dataset.sub,It=+tt.dataset.end,Et=f(I,it,it+.035);Et=Math.min(Et,1-f(I,It-.03,It)),tt.style.opacity=Et.toFixed(3),tt.style.transform=`translate3d(0,${((1-Et)*14).toFixed(1)}px,0)`,tt.style.visibility=Et<.01?"hidden":"visible"});let V=0;for(let tt=1;tt<x.length-1;tt++)I>=x[tt]-.001&&(V=tt);fe.forEach((tt,it)=>{tt.classList.toggle("on",it+1===V),tt.classList.toggle("done",it+1<V)}),qt&&(qt.style.transform=`scaleX(${I.toFixed(4)})`)}window.P01_ready=!0})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

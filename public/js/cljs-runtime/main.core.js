goog.provide('main.core');
if((typeof main !== 'undefined') && (typeof main.core !== 'undefined') && (typeof main.core.state !== 'undefined')){
} else {
main.core.state = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"x","x",2099068185),(100)], null));
}
main.core.draw_BANG_ = (function main$core$draw_BANG_(ctx){
var map__21612 = cljs.core.deref(main.core.state);
var map__21612__$1 = cljs.core.__destructure_map(map__21612);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21612__$1,new cljs.core.Keyword(null,"x","x",2099068185));
(ctx.fillStyle = "white");

ctx.clearRect((0),(0),(800),(600));

ctx.beginPath();

ctx.arc(x,(300),(40),(0),((2) * Math.PI));

return ctx.fill();
});
main.core.tick_BANG_ = (function main$core$tick_BANG_(ctx){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(main.core.state,cljs.core.update,new cljs.core.Keyword(null,"x","x",2099068185),(function (x){
return cljs.core.mod((x + (2)),(800));
}));

main.core.draw_BANG_(ctx);

return requestAnimationFrame((function (){
return (main.core.tick_BANG_.cljs$core$IFn$_invoke$arity$1 ? main.core.tick_BANG_.cljs$core$IFn$_invoke$arity$1(ctx) : main.core.tick_BANG_.call(null,ctx));
}));
});
main.core.init = (function main$core$init(){
var canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d");
return main.core.tick_BANG_(ctx);
});

//# sourceMappingURL=main.core.js.map

goog.provide('shadow.remote.runtime.shared');
shadow.remote.runtime.shared.init_state = (function shadow$remote$runtime$shared$init_state(client_info){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),(0),new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.PersistentArrayMap.EMPTY], null);
});
shadow.remote.runtime.shared.now = (function shadow$remote$runtime$shared$now(){
return Date.now();
});
shadow.remote.runtime.shared.get_client_id = (function shadow$remote$runtime$shared$get_client_id(p__14676){
var map__14678 = p__14676;
var map__14678__$1 = cljs.core.__destructure_map(map__14678);
var runtime = map__14678__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14678__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var or__5142__auto__ = new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("runtime has no assigned runtime-id",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null));
}
});
shadow.remote.runtime.shared.relay_msg = (function shadow$remote$runtime$shared$relay_msg(runtime,msg){
var self_id_15014 = shadow.remote.runtime.shared.get_client_id(runtime);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"to","to",192099007).cljs$core$IFn$_invoke$arity$1(msg),self_id_15014)){
shadow.remote.runtime.api.relay_msg(runtime,msg);
} else {
Promise.resolve((1)).then((function (){
var G__14690 = runtime;
var G__14691 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"from","from",1815293044),self_id_15014);
return (shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2 ? shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2(G__14690,G__14691) : shadow.remote.runtime.shared.process.call(null,G__14690,G__14691));
}));
}

return msg;
});
shadow.remote.runtime.shared.reply = (function shadow$remote$runtime$shared$reply(runtime,p__14694,res){
var map__14702 = p__14694;
var map__14702__$1 = cljs.core.__destructure_map(map__14702);
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14702__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14702__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var res__$1 = (function (){var G__14704 = res;
var G__14704__$1 = (cljs.core.truth_(call_id)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14704,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id):G__14704);
if(cljs.core.truth_(from)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__14704__$1,new cljs.core.Keyword(null,"to","to",192099007),from);
} else {
return G__14704__$1;
}
})();
return shadow.remote.runtime.api.relay_msg(runtime,res__$1);
});
shadow.remote.runtime.shared.call = (function shadow$remote$runtime$shared$call(var_args){
var G__14715 = arguments.length;
switch (G__14715) {
case 3:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3 = (function (runtime,msg,handlers){
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4(runtime,msg,handlers,(0));
}));

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4 = (function (p__14722,msg,handlers,timeout_after_ms){
var map__14723 = p__14722;
var map__14723__$1 = cljs.core.__destructure_map(map__14723);
var runtime = map__14723__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14723__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
if(cljs.core.map_QMARK_(msg)){
} else {
throw (new Error("Assert failed: (map? msg)"));
}

if(cljs.core.map_QMARK_(handlers)){
} else {
throw (new Error("Assert failed: (map? handlers)"));
}

if(cljs.core.nat_int_QMARK_(timeout_after_ms)){
} else {
throw (new Error("Assert failed: (nat-int? timeout-after-ms)"));
}

var call_id = new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.update,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),cljs.core.inc);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),call_id], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"handlers","handlers",79528781),handlers,new cljs.core.Keyword(null,"called-at","called-at",607081160),shadow.remote.runtime.shared.now(),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg,new cljs.core.Keyword(null,"timeout","timeout",-318625318),timeout_after_ms], null));

return shadow.remote.runtime.api.relay_msg(runtime,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id));
}));

(shadow.remote.runtime.shared.call.cljs$lang$maxFixedArity = 4);

shadow.remote.runtime.shared.trigger_BANG_ = (function shadow$remote$runtime$shared$trigger_BANG_(var_args){
var args__5882__auto__ = [];
var len__5876__auto___15032 = arguments.length;
var i__5877__auto___15033 = (0);
while(true){
if((i__5877__auto___15033 < len__5876__auto___15032)){
args__5882__auto__.push((arguments[i__5877__auto___15033]));

var G__15034 = (i__5877__auto___15033 + (1));
i__5877__auto___15033 = G__15034;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((2) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((2)),(0),null)):null);
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5883__auto__);
});

(shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (p__14771,ev,args){
var map__14772 = p__14771;
var map__14772__$1 = cljs.core.__destructure_map(map__14772);
var runtime = map__14772__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14772__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var seq__14775 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__14778 = null;
var count__14779 = (0);
var i__14780 = (0);
while(true){
if((i__14780 < count__14779)){
var ext = chunk__14778.cljs$core$IIndexed$_nth$arity$2(null,i__14780);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__15039 = seq__14775;
var G__15040 = chunk__14778;
var G__15041 = count__14779;
var G__15042 = (i__14780 + (1));
seq__14775 = G__15039;
chunk__14778 = G__15040;
count__14779 = G__15041;
i__14780 = G__15042;
continue;
} else {
var G__15044 = seq__14775;
var G__15045 = chunk__14778;
var G__15046 = count__14779;
var G__15047 = (i__14780 + (1));
seq__14775 = G__15044;
chunk__14778 = G__15045;
count__14779 = G__15046;
i__14780 = G__15047;
continue;
}
} else {
var temp__5823__auto__ = cljs.core.seq(seq__14775);
if(temp__5823__auto__){
var seq__14775__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14775__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__14775__$1);
var G__15049 = cljs.core.chunk_rest(seq__14775__$1);
var G__15050 = c__5673__auto__;
var G__15051 = cljs.core.count(c__5673__auto__);
var G__15052 = (0);
seq__14775 = G__15049;
chunk__14778 = G__15050;
count__14779 = G__15051;
i__14780 = G__15052;
continue;
} else {
var ext = cljs.core.first(seq__14775__$1);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__15053 = cljs.core.next(seq__14775__$1);
var G__15054 = null;
var G__15055 = (0);
var G__15056 = (0);
seq__14775 = G__15053;
chunk__14778 = G__15054;
count__14779 = G__15055;
i__14780 = G__15056;
continue;
} else {
var G__15060 = cljs.core.next(seq__14775__$1);
var G__15061 = null;
var G__15062 = (0);
var G__15063 = (0);
seq__14775 = G__15060;
chunk__14778 = G__15061;
count__14779 = G__15062;
i__14780 = G__15063;
continue;
}
}
} else {
return null;
}
}
break;
}
}));

(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$applyTo = (function (seq14753){
var G__14754 = cljs.core.first(seq14753);
var seq14753__$1 = cljs.core.next(seq14753);
var G__14755 = cljs.core.first(seq14753__$1);
var seq14753__$2 = cljs.core.next(seq14753__$1);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__14754,G__14755,seq14753__$2);
}));

shadow.remote.runtime.shared.welcome = (function shadow$remote$runtime$shared$welcome(p__14838,p__14839){
var map__14847 = p__14838;
var map__14847__$1 = cljs.core.__destructure_map(map__14847);
var runtime = map__14847__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14847__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__14848 = p__14839;
var map__14848__$1 = cljs.core.__destructure_map(map__14848);
var msg = map__14848__$1;
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14848__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state_ref,cljs.core.assoc,new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"welcome","welcome",-578152123),true], 0));

var map__14854 = cljs.core.deref(state_ref);
var map__14854__$1 = cljs.core.__destructure_map(map__14854);
var client_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14854__$1,new cljs.core.Keyword(null,"client-info","client-info",1958982504));
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14854__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
shadow.remote.runtime.shared.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"hello","hello",-245025397),new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info], null));

return shadow.remote.runtime.shared.trigger_BANG_(runtime,new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125));
});
shadow.remote.runtime.shared.ping = (function shadow$remote$runtime$shared$ping(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"pong","pong",-172484958)], null));
});
shadow.remote.runtime.shared.request_supported_ops = (function shadow$remote$runtime$shared$request_supported_ops(p__14859,msg){
var map__14861 = p__14859;
var map__14861__$1 = cljs.core.__destructure_map(map__14861);
var runtime = map__14861__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14861__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"supported-ops","supported-ops",337914702),new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.disj.cljs$core$IFn$_invoke$arity$variadic(cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))),new cljs.core.Keyword(null,"welcome","welcome",-578152123),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),new cljs.core.Keyword(null,"tool-disconnect","tool-disconnect",189103996)], 0))], null));
});
shadow.remote.runtime.shared.unknown_relay_op = (function shadow$remote$runtime$shared$unknown_relay_op(msg){
return console.warn("unknown-relay-op",msg);
});
shadow.remote.runtime.shared.unknown_op = (function shadow$remote$runtime$shared$unknown_op(msg){
return console.warn("unknown-op",msg);
});
shadow.remote.runtime.shared.add_extension_STAR_ = (function shadow$remote$runtime$shared$add_extension_STAR_(p__14876,key,p__14877){
var map__14878 = p__14876;
var map__14878__$1 = cljs.core.__destructure_map(map__14878);
var state = map__14878__$1;
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14878__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
var map__14879 = p__14877;
var map__14879__$1 = cljs.core.__destructure_map(map__14879);
var spec = map__14879__$1;
var ops = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14879__$1,new cljs.core.Keyword(null,"ops","ops",1237330063));
var transit_write_handlers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14879__$1,new cljs.core.Keyword(null,"transit-write-handlers","transit-write-handlers",1886308716));
if(cljs.core.contains_QMARK_(extensions,key)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("extension already registered",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),key,new cljs.core.Keyword(null,"spec","spec",347520401),spec], null));
} else {
}

return cljs.core.reduce_kv((function (state__$1,op_kw,op_handler){
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op_kw], null)))){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("op already registered",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),key,new cljs.core.Keyword(null,"op","op",-1882987955),op_kw], null));
} else {
}

return cljs.core.assoc_in(state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op_kw], null),op_handler);
}),cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),key], null),spec),ops);
});
shadow.remote.runtime.shared.add_extension = (function shadow$remote$runtime$shared$add_extension(p__14886,key,spec){
var map__14887 = p__14886;
var map__14887__$1 = cljs.core.__destructure_map(map__14887);
var runtime = map__14887__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14887__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,shadow.remote.runtime.shared.add_extension_STAR_,key,spec);

var temp__5827__auto___15127 = new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125).cljs$core$IFn$_invoke$arity$1(spec);
if((temp__5827__auto___15127 == null)){
} else {
var on_welcome_15128 = temp__5827__auto___15127;
if(cljs.core.truth_(new cljs.core.Keyword(null,"welcome","welcome",-578152123).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))){
(on_welcome_15128.cljs$core$IFn$_invoke$arity$0 ? on_welcome_15128.cljs$core$IFn$_invoke$arity$0() : on_welcome_15128.call(null));
} else {
}
}

return runtime;
});
shadow.remote.runtime.shared.add_defaults = (function shadow$remote$runtime$shared$add_defaults(runtime){
return shadow.remote.runtime.shared.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.shared","defaults","shadow.remote.runtime.shared/defaults",-1821257543),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"welcome","welcome",-578152123),(function (p1__14894_SHARP_){
return shadow.remote.runtime.shared.welcome(runtime,p1__14894_SHARP_);
}),new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),(function (p1__14896_SHARP_){
return shadow.remote.runtime.shared.unknown_relay_op(p1__14896_SHARP_);
}),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),(function (p1__14897_SHARP_){
return shadow.remote.runtime.shared.unknown_op(p1__14897_SHARP_);
}),new cljs.core.Keyword(null,"ping","ping",-1670114784),(function (p1__14898_SHARP_){
return shadow.remote.runtime.shared.ping(runtime,p1__14898_SHARP_);
}),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),(function (p1__14899_SHARP_){
return shadow.remote.runtime.shared.request_supported_ops(runtime,p1__14899_SHARP_);
})], null)], null));
});
shadow.remote.runtime.shared.del_extension_STAR_ = (function shadow$remote$runtime$shared$del_extension_STAR_(state,key){
var ext = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),key], null));
if(cljs.core.not(ext)){
return state;
} else {
return cljs.core.reduce_kv((function (state__$1,op_kw,op_handler){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(state__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063)], null),cljs.core.dissoc,op_kw);
}),cljs.core.update.cljs$core$IFn$_invoke$arity$4(state,new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.dissoc,key),new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(ext));
}
});
shadow.remote.runtime.shared.del_extension = (function shadow$remote$runtime$shared$del_extension(p__14919,key){
var map__14920 = p__14919;
var map__14920__$1 = cljs.core.__destructure_map(map__14920);
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14920__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(state_ref,shadow.remote.runtime.shared.del_extension_STAR_,key);
});
shadow.remote.runtime.shared.unhandled_call_result = (function shadow$remote$runtime$shared$unhandled_call_result(call_config,msg){
return console.warn("unhandled call result",msg,call_config);
});
shadow.remote.runtime.shared.unhandled_client_not_found = (function shadow$remote$runtime$shared$unhandled_client_not_found(p__14928,msg){
var map__14929 = p__14928;
var map__14929__$1 = cljs.core.__destructure_map(map__14929);
var runtime = map__14929__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14929__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic(runtime,new cljs.core.Keyword(null,"on-client-not-found","on-client-not-found",-642452849),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([msg], 0));
});
shadow.remote.runtime.shared.reply_unknown_op = (function shadow$remote$runtime$shared$reply_unknown_op(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg], null));
});
shadow.remote.runtime.shared.process = (function shadow$remote$runtime$shared$process(p__14939,p__14940){
var map__14944 = p__14939;
var map__14944__$1 = cljs.core.__destructure_map(map__14944);
var runtime = map__14944__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14944__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__14945 = p__14940;
var map__14945__$1 = cljs.core.__destructure_map(map__14945);
var msg = map__14945__$1;
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14945__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14945__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var state = cljs.core.deref(state_ref);
var op_handler = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op], null));
if(cljs.core.truth_(call_id)){
var cfg = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),call_id], null));
var call_handler = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cfg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handlers","handlers",79528781),op], null));
if(cljs.core.truth_(call_handler)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state_ref,cljs.core.update,new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([call_id], 0));

return (call_handler.cljs$core$IFn$_invoke$arity$1 ? call_handler.cljs$core$IFn$_invoke$arity$1(msg) : call_handler.call(null,msg));
} else {
if(cljs.core.truth_(op_handler)){
return (op_handler.cljs$core$IFn$_invoke$arity$1 ? op_handler.cljs$core$IFn$_invoke$arity$1(msg) : op_handler.call(null,msg));
} else {
return shadow.remote.runtime.shared.unhandled_call_result(cfg,msg);

}
}
} else {
if(cljs.core.truth_(op_handler)){
return (op_handler.cljs$core$IFn$_invoke$arity$1 ? op_handler.cljs$core$IFn$_invoke$arity$1(msg) : op_handler.call(null,msg));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-not-found","client-not-found",-1754042614),op)){
return shadow.remote.runtime.shared.unhandled_client_not_found(runtime,msg);
} else {
return shadow.remote.runtime.shared.reply_unknown_op(runtime,msg);

}
}
}
});
shadow.remote.runtime.shared.run_on_idle = (function shadow$remote$runtime$shared$run_on_idle(state_ref){
var seq__14953 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__14955 = null;
var count__14956 = (0);
var i__14957 = (0);
while(true){
if((i__14957 < count__14956)){
var map__14979 = chunk__14955.cljs$core$IIndexed$_nth$arity$2(null,i__14957);
var map__14979__$1 = cljs.core.__destructure_map(map__14979);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14979__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__15174 = seq__14953;
var G__15175 = chunk__14955;
var G__15176 = count__14956;
var G__15177 = (i__14957 + (1));
seq__14953 = G__15174;
chunk__14955 = G__15175;
count__14956 = G__15176;
i__14957 = G__15177;
continue;
} else {
var G__15178 = seq__14953;
var G__15179 = chunk__14955;
var G__15180 = count__14956;
var G__15181 = (i__14957 + (1));
seq__14953 = G__15178;
chunk__14955 = G__15179;
count__14956 = G__15180;
i__14957 = G__15181;
continue;
}
} else {
var temp__5823__auto__ = cljs.core.seq(seq__14953);
if(temp__5823__auto__){
var seq__14953__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14953__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__14953__$1);
var G__15183 = cljs.core.chunk_rest(seq__14953__$1);
var G__15184 = c__5673__auto__;
var G__15185 = cljs.core.count(c__5673__auto__);
var G__15186 = (0);
seq__14953 = G__15183;
chunk__14955 = G__15184;
count__14956 = G__15185;
i__14957 = G__15186;
continue;
} else {
var map__15003 = cljs.core.first(seq__14953__$1);
var map__15003__$1 = cljs.core.__destructure_map(map__15003);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15003__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__15189 = cljs.core.next(seq__14953__$1);
var G__15190 = null;
var G__15191 = (0);
var G__15192 = (0);
seq__14953 = G__15189;
chunk__14955 = G__15190;
count__14956 = G__15191;
i__14957 = G__15192;
continue;
} else {
var G__15193 = cljs.core.next(seq__14953__$1);
var G__15194 = null;
var G__15195 = (0);
var G__15196 = (0);
seq__14953 = G__15193;
chunk__14955 = G__15194;
count__14956 = G__15195;
i__14957 = G__15196;
continue;
}
}
} else {
return null;
}
}
break;
}
});

//# sourceMappingURL=shadow.remote.runtime.shared.js.map

goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5882__auto__ = [];
var len__5876__auto___21319 = arguments.length;
var i__5877__auto___21320 = (0);
while(true){
if((i__5877__auto___21320 < len__5876__auto___21319)){
args__5882__auto__.push((arguments[i__5877__auto___21320]));

var G__21321 = (i__5877__auto___21320 + (1));
i__5877__auto___21320 = G__21321;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((1) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5883__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(""+"%cshadow-cljs: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(""+"shadow-cljs: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg))], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq21028){
var G__21029 = cljs.core.first(seq21028);
var seq21028__$1 = cljs.core.next(seq21028);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__21029,seq21028__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__21035 = cljs.core.seq(sources);
var chunk__21036 = null;
var count__21037 = (0);
var i__21038 = (0);
while(true){
if((i__21038 < count__21037)){
var map__21045 = chunk__21036.cljs$core$IIndexed$_nth$arity$2(null,i__21038);
var map__21045__$1 = cljs.core.__destructure_map(map__21045);
var src = map__21045__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21045__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21045__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21045__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21045__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js)+"\n//# sourceURL="+cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)));
}catch (e21046){var e_21322 = e21046;
if(shadow.cljs.devtools.client.env.log){
console.error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)),e_21322);
} else {
}

throw (new Error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_21322.message))));
}

var G__21323 = seq__21035;
var G__21324 = chunk__21036;
var G__21325 = count__21037;
var G__21326 = (i__21038 + (1));
seq__21035 = G__21323;
chunk__21036 = G__21324;
count__21037 = G__21325;
i__21038 = G__21326;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__21035);
if(temp__5823__auto__){
var seq__21035__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21035__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__21035__$1);
var G__21327 = cljs.core.chunk_rest(seq__21035__$1);
var G__21328 = c__5673__auto__;
var G__21329 = cljs.core.count(c__5673__auto__);
var G__21330 = (0);
seq__21035 = G__21327;
chunk__21036 = G__21328;
count__21037 = G__21329;
i__21038 = G__21330;
continue;
} else {
var map__21047 = cljs.core.first(seq__21035__$1);
var map__21047__$1 = cljs.core.__destructure_map(map__21047);
var src = map__21047__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21047__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21047__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21047__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21047__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js)+"\n//# sourceURL="+cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)));
}catch (e21048){var e_21331 = e21048;
if(shadow.cljs.devtools.client.env.log){
console.error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)),e_21331);
} else {
}

throw (new Error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_21331.message))));
}

var G__21332 = cljs.core.next(seq__21035__$1);
var G__21333 = null;
var G__21334 = (0);
var G__21335 = (0);
seq__21035 = G__21332;
chunk__21036 = G__21333;
count__21037 = G__21334;
i__21038 = G__21335;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg((""+"call async "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)));
})], 0)),(function (next){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (next.cljs$core$IFn$_invoke$arity$0 ? next.cljs$core$IFn$_invoke$arity$0() : next.call(null));
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__21049 = cljs.core.seq(js_requires);
var chunk__21050 = null;
var count__21051 = (0);
var i__21052 = (0);
while(true){
if((i__21052 < count__21051)){
var js_ns = chunk__21050.cljs$core$IIndexed$_nth$arity$2(null,i__21052);
var require_str_21336 = (""+"var "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+" = shadow.js.require(\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+"\");");
shadow.cljs.devtools.client.browser.script_eval(require_str_21336);


var G__21337 = seq__21049;
var G__21338 = chunk__21050;
var G__21339 = count__21051;
var G__21340 = (i__21052 + (1));
seq__21049 = G__21337;
chunk__21050 = G__21338;
count__21051 = G__21339;
i__21052 = G__21340;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__21049);
if(temp__5823__auto__){
var seq__21049__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21049__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__21049__$1);
var G__21341 = cljs.core.chunk_rest(seq__21049__$1);
var G__21342 = c__5673__auto__;
var G__21343 = cljs.core.count(c__5673__auto__);
var G__21344 = (0);
seq__21049 = G__21341;
chunk__21050 = G__21342;
count__21051 = G__21343;
i__21052 = G__21344;
continue;
} else {
var js_ns = cljs.core.first(seq__21049__$1);
var require_str_21345 = (""+"var "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+" = shadow.js.require(\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+"\");");
shadow.cljs.devtools.client.browser.script_eval(require_str_21345);


var G__21346 = cljs.core.next(seq__21049__$1);
var G__21347 = null;
var G__21348 = (0);
var G__21349 = (0);
seq__21049 = G__21346;
chunk__21050 = G__21347;
count__21051 = G__21348;
i__21052 = G__21349;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__21054){
var map__21055 = p__21054;
var map__21055__$1 = cljs.core.__destructure_map(map__21055);
var msg = map__21055__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21055__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21055__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5628__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__21056(s__21057){
return (new cljs.core.LazySeq(null,(function (){
var s__21057__$1 = s__21057;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__21057__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var map__21062 = cljs.core.first(xs__6383__auto__);
var map__21062__$1 = cljs.core.__destructure_map(map__21062);
var src = map__21062__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21062__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21062__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5624__auto__ = ((function (s__21057__$1,map__21062,map__21062__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__21055,map__21055__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__21056_$_iter__21058(s__21059){
return (new cljs.core.LazySeq(null,((function (s__21057__$1,map__21062,map__21062__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__21055,map__21055__$1,msg,info,reload_info){
return (function (){
var s__21059__$1 = s__21059;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__21059__$1);
if(temp__5823__auto____$1){
var s__21059__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__21059__$2)){
var c__5626__auto__ = cljs.core.chunk_first(s__21059__$2);
var size__5627__auto__ = cljs.core.count(c__5626__auto__);
var b__21061 = cljs.core.chunk_buffer(size__5627__auto__);
if((function (){var i__21060 = (0);
while(true){
if((i__21060 < size__5627__auto__)){
var warning = cljs.core._nth(c__5626__auto__,i__21060);
cljs.core.chunk_append(b__21061,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__21350 = (i__21060 + (1));
i__21060 = G__21350;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__21061),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__21056_$_iter__21058(cljs.core.chunk_rest(s__21059__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__21061),null);
}
} else {
var warning = cljs.core.first(s__21059__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__21056_$_iter__21058(cljs.core.rest(s__21059__$2)));
}
} else {
return null;
}
break;
}
});})(s__21057__$1,map__21062,map__21062__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__21055,map__21055__$1,msg,info,reload_info))
,null,null));
});})(s__21057__$1,map__21062,map__21062__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__21055,map__21055__$1,msg,info,reload_info))
;
var fs__5625__auto__ = cljs.core.seq(iterys__5624__auto__(warnings));
if(fs__5625__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5625__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__21056(cljs.core.rest(s__21057__$1)));
} else {
var G__21351 = cljs.core.rest(s__21057__$1);
s__21057__$1 = G__21351;
continue;
}
} else {
var G__21352 = cljs.core.rest(s__21057__$1);
s__21057__$1 = G__21352;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5628__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__21063_21353 = cljs.core.seq(warnings);
var chunk__21064_21354 = null;
var count__21065_21355 = (0);
var i__21066_21356 = (0);
while(true){
if((i__21066_21356 < count__21065_21355)){
var map__21069_21357 = chunk__21064_21354.cljs$core$IIndexed$_nth$arity$2(null,i__21066_21356);
var map__21069_21358__$1 = cljs.core.__destructure_map(map__21069_21357);
var w_21359 = map__21069_21358__$1;
var msg_21360__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21069_21358__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_21361 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21069_21358__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_21362 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21069_21358__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_21363 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21069_21358__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn((""+"BUILD-WARNING in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_21363)+" at ["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_21361)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_21362)+"]\n\t"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_21360__$1)));


var G__21364 = seq__21063_21353;
var G__21365 = chunk__21064_21354;
var G__21366 = count__21065_21355;
var G__21367 = (i__21066_21356 + (1));
seq__21063_21353 = G__21364;
chunk__21064_21354 = G__21365;
count__21065_21355 = G__21366;
i__21066_21356 = G__21367;
continue;
} else {
var temp__5823__auto___21368 = cljs.core.seq(seq__21063_21353);
if(temp__5823__auto___21368){
var seq__21063_21369__$1 = temp__5823__auto___21368;
if(cljs.core.chunked_seq_QMARK_(seq__21063_21369__$1)){
var c__5673__auto___21370 = cljs.core.chunk_first(seq__21063_21369__$1);
var G__21371 = cljs.core.chunk_rest(seq__21063_21369__$1);
var G__21372 = c__5673__auto___21370;
var G__21373 = cljs.core.count(c__5673__auto___21370);
var G__21374 = (0);
seq__21063_21353 = G__21371;
chunk__21064_21354 = G__21372;
count__21065_21355 = G__21373;
i__21066_21356 = G__21374;
continue;
} else {
var map__21070_21375 = cljs.core.first(seq__21063_21369__$1);
var map__21070_21376__$1 = cljs.core.__destructure_map(map__21070_21375);
var w_21377 = map__21070_21376__$1;
var msg_21378__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21070_21376__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_21379 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21070_21376__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_21380 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21070_21376__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_21381 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21070_21376__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn((""+"BUILD-WARNING in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_21381)+" at ["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_21379)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_21380)+"]\n\t"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_21378__$1)));


var G__21382 = cljs.core.next(seq__21063_21369__$1);
var G__21383 = null;
var G__21384 = (0);
var G__21385 = (0);
seq__21063_21353 = G__21382;
chunk__21064_21354 = G__21383;
count__21065_21355 = G__21384;
i__21066_21356 = G__21385;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__21053_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__21053_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rel_new)+"?"))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5140__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5140__auto__){
var and__5140__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5140__auto____$1){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__21072 = node_uri;
G__21072.setQuery(null);

G__21072.setPath(new$);

return G__21072;
})()));
} else {
return and__5140__auto____$1;
}
} else {
return and__5140__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__21073){
var map__21074 = p__21073;
var map__21074__$1 = cljs.core.__destructure_map(map__21074);
var msg = map__21074__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21074__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21074__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__21075 = cljs.core.seq(updates);
var chunk__21077 = null;
var count__21078 = (0);
var i__21079 = (0);
while(true){
if((i__21079 < count__21078)){
var path = chunk__21077.cljs$core$IIndexed$_nth$arity$2(null,i__21079);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__21189_21386 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__21193_21387 = null;
var count__21194_21388 = (0);
var i__21195_21389 = (0);
while(true){
if((i__21195_21389 < count__21194_21388)){
var node_21390 = chunk__21193_21387.cljs$core$IIndexed$_nth$arity$2(null,i__21195_21389);
if(cljs.core.not(node_21390.shadow$old)){
var path_match_21391 = shadow.cljs.devtools.client.browser.match_paths(node_21390.getAttribute("href"),path);
if(cljs.core.truth_(path_match_21391)){
var new_link_21392 = (function (){var G__21221 = node_21390.cloneNode(true);
G__21221.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_21391)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__21221;
})();
(node_21390.shadow$old = true);

(new_link_21392.onload = ((function (seq__21189_21386,chunk__21193_21387,count__21194_21388,i__21195_21389,seq__21075,chunk__21077,count__21078,i__21079,new_link_21392,path_match_21391,node_21390,path,map__21074,map__21074__$1,msg,updates,reload_info){
return (function (e){
var seq__21222_21393 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__21224_21394 = null;
var count__21225_21395 = (0);
var i__21226_21396 = (0);
while(true){
if((i__21226_21396 < count__21225_21395)){
var map__21230_21397 = chunk__21224_21394.cljs$core$IIndexed$_nth$arity$2(null,i__21226_21396);
var map__21230_21398__$1 = cljs.core.__destructure_map(map__21230_21397);
var task_21399 = map__21230_21398__$1;
var fn_str_21400 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21230_21398__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21401 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21230_21398__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21402 = goog.getObjectByName(fn_str_21400,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21401)));

(fn_obj_21402.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21402.cljs$core$IFn$_invoke$arity$2(path,new_link_21392) : fn_obj_21402.call(null,path,new_link_21392));


var G__21403 = seq__21222_21393;
var G__21404 = chunk__21224_21394;
var G__21405 = count__21225_21395;
var G__21406 = (i__21226_21396 + (1));
seq__21222_21393 = G__21403;
chunk__21224_21394 = G__21404;
count__21225_21395 = G__21405;
i__21226_21396 = G__21406;
continue;
} else {
var temp__5823__auto___21407 = cljs.core.seq(seq__21222_21393);
if(temp__5823__auto___21407){
var seq__21222_21408__$1 = temp__5823__auto___21407;
if(cljs.core.chunked_seq_QMARK_(seq__21222_21408__$1)){
var c__5673__auto___21409 = cljs.core.chunk_first(seq__21222_21408__$1);
var G__21410 = cljs.core.chunk_rest(seq__21222_21408__$1);
var G__21411 = c__5673__auto___21409;
var G__21412 = cljs.core.count(c__5673__auto___21409);
var G__21413 = (0);
seq__21222_21393 = G__21410;
chunk__21224_21394 = G__21411;
count__21225_21395 = G__21412;
i__21226_21396 = G__21413;
continue;
} else {
var map__21231_21414 = cljs.core.first(seq__21222_21408__$1);
var map__21231_21415__$1 = cljs.core.__destructure_map(map__21231_21414);
var task_21416 = map__21231_21415__$1;
var fn_str_21417 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21231_21415__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21418 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21231_21415__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21419 = goog.getObjectByName(fn_str_21417,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21418)));

(fn_obj_21419.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21419.cljs$core$IFn$_invoke$arity$2(path,new_link_21392) : fn_obj_21419.call(null,path,new_link_21392));


var G__21420 = cljs.core.next(seq__21222_21408__$1);
var G__21421 = null;
var G__21422 = (0);
var G__21423 = (0);
seq__21222_21393 = G__21420;
chunk__21224_21394 = G__21421;
count__21225_21395 = G__21422;
i__21226_21396 = G__21423;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_21390);
});})(seq__21189_21386,chunk__21193_21387,count__21194_21388,i__21195_21389,seq__21075,chunk__21077,count__21078,i__21079,new_link_21392,path_match_21391,node_21390,path,map__21074,map__21074__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_21391], 0));

goog.dom.insertSiblingAfter(new_link_21392,node_21390);


var G__21424 = seq__21189_21386;
var G__21425 = chunk__21193_21387;
var G__21426 = count__21194_21388;
var G__21427 = (i__21195_21389 + (1));
seq__21189_21386 = G__21424;
chunk__21193_21387 = G__21425;
count__21194_21388 = G__21426;
i__21195_21389 = G__21427;
continue;
} else {
var G__21428 = seq__21189_21386;
var G__21429 = chunk__21193_21387;
var G__21430 = count__21194_21388;
var G__21431 = (i__21195_21389 + (1));
seq__21189_21386 = G__21428;
chunk__21193_21387 = G__21429;
count__21194_21388 = G__21430;
i__21195_21389 = G__21431;
continue;
}
} else {
var G__21432 = seq__21189_21386;
var G__21433 = chunk__21193_21387;
var G__21434 = count__21194_21388;
var G__21435 = (i__21195_21389 + (1));
seq__21189_21386 = G__21432;
chunk__21193_21387 = G__21433;
count__21194_21388 = G__21434;
i__21195_21389 = G__21435;
continue;
}
} else {
var temp__5823__auto___21436 = cljs.core.seq(seq__21189_21386);
if(temp__5823__auto___21436){
var seq__21189_21437__$1 = temp__5823__auto___21436;
if(cljs.core.chunked_seq_QMARK_(seq__21189_21437__$1)){
var c__5673__auto___21438 = cljs.core.chunk_first(seq__21189_21437__$1);
var G__21439 = cljs.core.chunk_rest(seq__21189_21437__$1);
var G__21440 = c__5673__auto___21438;
var G__21441 = cljs.core.count(c__5673__auto___21438);
var G__21442 = (0);
seq__21189_21386 = G__21439;
chunk__21193_21387 = G__21440;
count__21194_21388 = G__21441;
i__21195_21389 = G__21442;
continue;
} else {
var node_21443 = cljs.core.first(seq__21189_21437__$1);
if(cljs.core.not(node_21443.shadow$old)){
var path_match_21444 = shadow.cljs.devtools.client.browser.match_paths(node_21443.getAttribute("href"),path);
if(cljs.core.truth_(path_match_21444)){
var new_link_21445 = (function (){var G__21232 = node_21443.cloneNode(true);
G__21232.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_21444)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__21232;
})();
(node_21443.shadow$old = true);

(new_link_21445.onload = ((function (seq__21189_21386,chunk__21193_21387,count__21194_21388,i__21195_21389,seq__21075,chunk__21077,count__21078,i__21079,new_link_21445,path_match_21444,node_21443,seq__21189_21437__$1,temp__5823__auto___21436,path,map__21074,map__21074__$1,msg,updates,reload_info){
return (function (e){
var seq__21233_21446 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__21235_21447 = null;
var count__21236_21448 = (0);
var i__21237_21449 = (0);
while(true){
if((i__21237_21449 < count__21236_21448)){
var map__21241_21450 = chunk__21235_21447.cljs$core$IIndexed$_nth$arity$2(null,i__21237_21449);
var map__21241_21451__$1 = cljs.core.__destructure_map(map__21241_21450);
var task_21452 = map__21241_21451__$1;
var fn_str_21453 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21241_21451__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21454 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21241_21451__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21455 = goog.getObjectByName(fn_str_21453,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21454)));

(fn_obj_21455.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21455.cljs$core$IFn$_invoke$arity$2(path,new_link_21445) : fn_obj_21455.call(null,path,new_link_21445));


var G__21456 = seq__21233_21446;
var G__21457 = chunk__21235_21447;
var G__21458 = count__21236_21448;
var G__21459 = (i__21237_21449 + (1));
seq__21233_21446 = G__21456;
chunk__21235_21447 = G__21457;
count__21236_21448 = G__21458;
i__21237_21449 = G__21459;
continue;
} else {
var temp__5823__auto___21460__$1 = cljs.core.seq(seq__21233_21446);
if(temp__5823__auto___21460__$1){
var seq__21233_21461__$1 = temp__5823__auto___21460__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21233_21461__$1)){
var c__5673__auto___21462 = cljs.core.chunk_first(seq__21233_21461__$1);
var G__21463 = cljs.core.chunk_rest(seq__21233_21461__$1);
var G__21464 = c__5673__auto___21462;
var G__21465 = cljs.core.count(c__5673__auto___21462);
var G__21466 = (0);
seq__21233_21446 = G__21463;
chunk__21235_21447 = G__21464;
count__21236_21448 = G__21465;
i__21237_21449 = G__21466;
continue;
} else {
var map__21242_21467 = cljs.core.first(seq__21233_21461__$1);
var map__21242_21468__$1 = cljs.core.__destructure_map(map__21242_21467);
var task_21469 = map__21242_21468__$1;
var fn_str_21470 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21242_21468__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21471 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21242_21468__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21472 = goog.getObjectByName(fn_str_21470,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21471)));

(fn_obj_21472.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21472.cljs$core$IFn$_invoke$arity$2(path,new_link_21445) : fn_obj_21472.call(null,path,new_link_21445));


var G__21473 = cljs.core.next(seq__21233_21461__$1);
var G__21474 = null;
var G__21475 = (0);
var G__21476 = (0);
seq__21233_21446 = G__21473;
chunk__21235_21447 = G__21474;
count__21236_21448 = G__21475;
i__21237_21449 = G__21476;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_21443);
});})(seq__21189_21386,chunk__21193_21387,count__21194_21388,i__21195_21389,seq__21075,chunk__21077,count__21078,i__21079,new_link_21445,path_match_21444,node_21443,seq__21189_21437__$1,temp__5823__auto___21436,path,map__21074,map__21074__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_21444], 0));

goog.dom.insertSiblingAfter(new_link_21445,node_21443);


var G__21477 = cljs.core.next(seq__21189_21437__$1);
var G__21478 = null;
var G__21479 = (0);
var G__21480 = (0);
seq__21189_21386 = G__21477;
chunk__21193_21387 = G__21478;
count__21194_21388 = G__21479;
i__21195_21389 = G__21480;
continue;
} else {
var G__21481 = cljs.core.next(seq__21189_21437__$1);
var G__21482 = null;
var G__21483 = (0);
var G__21484 = (0);
seq__21189_21386 = G__21481;
chunk__21193_21387 = G__21482;
count__21194_21388 = G__21483;
i__21195_21389 = G__21484;
continue;
}
} else {
var G__21485 = cljs.core.next(seq__21189_21437__$1);
var G__21486 = null;
var G__21487 = (0);
var G__21488 = (0);
seq__21189_21386 = G__21485;
chunk__21193_21387 = G__21486;
count__21194_21388 = G__21487;
i__21195_21389 = G__21488;
continue;
}
}
} else {
}
}
break;
}


var G__21489 = seq__21075;
var G__21490 = chunk__21077;
var G__21491 = count__21078;
var G__21492 = (i__21079 + (1));
seq__21075 = G__21489;
chunk__21077 = G__21490;
count__21078 = G__21491;
i__21079 = G__21492;
continue;
} else {
var G__21493 = seq__21075;
var G__21494 = chunk__21077;
var G__21495 = count__21078;
var G__21496 = (i__21079 + (1));
seq__21075 = G__21493;
chunk__21077 = G__21494;
count__21078 = G__21495;
i__21079 = G__21496;
continue;
}
} else {
var temp__5823__auto__ = cljs.core.seq(seq__21075);
if(temp__5823__auto__){
var seq__21075__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21075__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__21075__$1);
var G__21497 = cljs.core.chunk_rest(seq__21075__$1);
var G__21498 = c__5673__auto__;
var G__21499 = cljs.core.count(c__5673__auto__);
var G__21500 = (0);
seq__21075 = G__21497;
chunk__21077 = G__21498;
count__21078 = G__21499;
i__21079 = G__21500;
continue;
} else {
var path = cljs.core.first(seq__21075__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__21243_21501 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__21247_21502 = null;
var count__21248_21503 = (0);
var i__21249_21504 = (0);
while(true){
if((i__21249_21504 < count__21248_21503)){
var node_21505 = chunk__21247_21502.cljs$core$IIndexed$_nth$arity$2(null,i__21249_21504);
if(cljs.core.not(node_21505.shadow$old)){
var path_match_21506 = shadow.cljs.devtools.client.browser.match_paths(node_21505.getAttribute("href"),path);
if(cljs.core.truth_(path_match_21506)){
var new_link_21507 = (function (){var G__21275 = node_21505.cloneNode(true);
G__21275.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_21506)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__21275;
})();
(node_21505.shadow$old = true);

(new_link_21507.onload = ((function (seq__21243_21501,chunk__21247_21502,count__21248_21503,i__21249_21504,seq__21075,chunk__21077,count__21078,i__21079,new_link_21507,path_match_21506,node_21505,path,seq__21075__$1,temp__5823__auto__,map__21074,map__21074__$1,msg,updates,reload_info){
return (function (e){
var seq__21276_21508 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__21278_21509 = null;
var count__21279_21510 = (0);
var i__21280_21511 = (0);
while(true){
if((i__21280_21511 < count__21279_21510)){
var map__21284_21512 = chunk__21278_21509.cljs$core$IIndexed$_nth$arity$2(null,i__21280_21511);
var map__21284_21513__$1 = cljs.core.__destructure_map(map__21284_21512);
var task_21514 = map__21284_21513__$1;
var fn_str_21515 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21284_21513__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21516 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21284_21513__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21517 = goog.getObjectByName(fn_str_21515,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21516)));

(fn_obj_21517.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21517.cljs$core$IFn$_invoke$arity$2(path,new_link_21507) : fn_obj_21517.call(null,path,new_link_21507));


var G__21518 = seq__21276_21508;
var G__21519 = chunk__21278_21509;
var G__21520 = count__21279_21510;
var G__21521 = (i__21280_21511 + (1));
seq__21276_21508 = G__21518;
chunk__21278_21509 = G__21519;
count__21279_21510 = G__21520;
i__21280_21511 = G__21521;
continue;
} else {
var temp__5823__auto___21522__$1 = cljs.core.seq(seq__21276_21508);
if(temp__5823__auto___21522__$1){
var seq__21276_21523__$1 = temp__5823__auto___21522__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21276_21523__$1)){
var c__5673__auto___21524 = cljs.core.chunk_first(seq__21276_21523__$1);
var G__21525 = cljs.core.chunk_rest(seq__21276_21523__$1);
var G__21526 = c__5673__auto___21524;
var G__21527 = cljs.core.count(c__5673__auto___21524);
var G__21528 = (0);
seq__21276_21508 = G__21525;
chunk__21278_21509 = G__21526;
count__21279_21510 = G__21527;
i__21280_21511 = G__21528;
continue;
} else {
var map__21285_21529 = cljs.core.first(seq__21276_21523__$1);
var map__21285_21530__$1 = cljs.core.__destructure_map(map__21285_21529);
var task_21531 = map__21285_21530__$1;
var fn_str_21532 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21285_21530__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21533 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21285_21530__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21534 = goog.getObjectByName(fn_str_21532,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21533)));

(fn_obj_21534.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21534.cljs$core$IFn$_invoke$arity$2(path,new_link_21507) : fn_obj_21534.call(null,path,new_link_21507));


var G__21535 = cljs.core.next(seq__21276_21523__$1);
var G__21536 = null;
var G__21537 = (0);
var G__21538 = (0);
seq__21276_21508 = G__21535;
chunk__21278_21509 = G__21536;
count__21279_21510 = G__21537;
i__21280_21511 = G__21538;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_21505);
});})(seq__21243_21501,chunk__21247_21502,count__21248_21503,i__21249_21504,seq__21075,chunk__21077,count__21078,i__21079,new_link_21507,path_match_21506,node_21505,path,seq__21075__$1,temp__5823__auto__,map__21074,map__21074__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_21506], 0));

goog.dom.insertSiblingAfter(new_link_21507,node_21505);


var G__21539 = seq__21243_21501;
var G__21540 = chunk__21247_21502;
var G__21541 = count__21248_21503;
var G__21542 = (i__21249_21504 + (1));
seq__21243_21501 = G__21539;
chunk__21247_21502 = G__21540;
count__21248_21503 = G__21541;
i__21249_21504 = G__21542;
continue;
} else {
var G__21543 = seq__21243_21501;
var G__21544 = chunk__21247_21502;
var G__21545 = count__21248_21503;
var G__21546 = (i__21249_21504 + (1));
seq__21243_21501 = G__21543;
chunk__21247_21502 = G__21544;
count__21248_21503 = G__21545;
i__21249_21504 = G__21546;
continue;
}
} else {
var G__21547 = seq__21243_21501;
var G__21548 = chunk__21247_21502;
var G__21549 = count__21248_21503;
var G__21550 = (i__21249_21504 + (1));
seq__21243_21501 = G__21547;
chunk__21247_21502 = G__21548;
count__21248_21503 = G__21549;
i__21249_21504 = G__21550;
continue;
}
} else {
var temp__5823__auto___21551__$1 = cljs.core.seq(seq__21243_21501);
if(temp__5823__auto___21551__$1){
var seq__21243_21552__$1 = temp__5823__auto___21551__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21243_21552__$1)){
var c__5673__auto___21553 = cljs.core.chunk_first(seq__21243_21552__$1);
var G__21554 = cljs.core.chunk_rest(seq__21243_21552__$1);
var G__21555 = c__5673__auto___21553;
var G__21556 = cljs.core.count(c__5673__auto___21553);
var G__21557 = (0);
seq__21243_21501 = G__21554;
chunk__21247_21502 = G__21555;
count__21248_21503 = G__21556;
i__21249_21504 = G__21557;
continue;
} else {
var node_21558 = cljs.core.first(seq__21243_21552__$1);
if(cljs.core.not(node_21558.shadow$old)){
var path_match_21559 = shadow.cljs.devtools.client.browser.match_paths(node_21558.getAttribute("href"),path);
if(cljs.core.truth_(path_match_21559)){
var new_link_21560 = (function (){var G__21286 = node_21558.cloneNode(true);
G__21286.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_21559)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__21286;
})();
(node_21558.shadow$old = true);

(new_link_21560.onload = ((function (seq__21243_21501,chunk__21247_21502,count__21248_21503,i__21249_21504,seq__21075,chunk__21077,count__21078,i__21079,new_link_21560,path_match_21559,node_21558,seq__21243_21552__$1,temp__5823__auto___21551__$1,path,seq__21075__$1,temp__5823__auto__,map__21074,map__21074__$1,msg,updates,reload_info){
return (function (e){
var seq__21287_21561 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__21289_21562 = null;
var count__21290_21563 = (0);
var i__21291_21564 = (0);
while(true){
if((i__21291_21564 < count__21290_21563)){
var map__21295_21565 = chunk__21289_21562.cljs$core$IIndexed$_nth$arity$2(null,i__21291_21564);
var map__21295_21566__$1 = cljs.core.__destructure_map(map__21295_21565);
var task_21567 = map__21295_21566__$1;
var fn_str_21568 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21295_21566__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21569 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21295_21566__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21570 = goog.getObjectByName(fn_str_21568,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21569)));

(fn_obj_21570.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21570.cljs$core$IFn$_invoke$arity$2(path,new_link_21560) : fn_obj_21570.call(null,path,new_link_21560));


var G__21571 = seq__21287_21561;
var G__21572 = chunk__21289_21562;
var G__21573 = count__21290_21563;
var G__21574 = (i__21291_21564 + (1));
seq__21287_21561 = G__21571;
chunk__21289_21562 = G__21572;
count__21290_21563 = G__21573;
i__21291_21564 = G__21574;
continue;
} else {
var temp__5823__auto___21575__$2 = cljs.core.seq(seq__21287_21561);
if(temp__5823__auto___21575__$2){
var seq__21287_21576__$1 = temp__5823__auto___21575__$2;
if(cljs.core.chunked_seq_QMARK_(seq__21287_21576__$1)){
var c__5673__auto___21577 = cljs.core.chunk_first(seq__21287_21576__$1);
var G__21578 = cljs.core.chunk_rest(seq__21287_21576__$1);
var G__21579 = c__5673__auto___21577;
var G__21580 = cljs.core.count(c__5673__auto___21577);
var G__21581 = (0);
seq__21287_21561 = G__21578;
chunk__21289_21562 = G__21579;
count__21290_21563 = G__21580;
i__21291_21564 = G__21581;
continue;
} else {
var map__21296_21582 = cljs.core.first(seq__21287_21576__$1);
var map__21296_21583__$1 = cljs.core.__destructure_map(map__21296_21582);
var task_21584 = map__21296_21583__$1;
var fn_str_21585 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21296_21583__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21586 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21296_21583__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21587 = goog.getObjectByName(fn_str_21585,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21586)));

(fn_obj_21587.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21587.cljs$core$IFn$_invoke$arity$2(path,new_link_21560) : fn_obj_21587.call(null,path,new_link_21560));


var G__21588 = cljs.core.next(seq__21287_21576__$1);
var G__21589 = null;
var G__21590 = (0);
var G__21591 = (0);
seq__21287_21561 = G__21588;
chunk__21289_21562 = G__21589;
count__21290_21563 = G__21590;
i__21291_21564 = G__21591;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_21558);
});})(seq__21243_21501,chunk__21247_21502,count__21248_21503,i__21249_21504,seq__21075,chunk__21077,count__21078,i__21079,new_link_21560,path_match_21559,node_21558,seq__21243_21552__$1,temp__5823__auto___21551__$1,path,seq__21075__$1,temp__5823__auto__,map__21074,map__21074__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_21559], 0));

goog.dom.insertSiblingAfter(new_link_21560,node_21558);


var G__21592 = cljs.core.next(seq__21243_21552__$1);
var G__21593 = null;
var G__21594 = (0);
var G__21595 = (0);
seq__21243_21501 = G__21592;
chunk__21247_21502 = G__21593;
count__21248_21503 = G__21594;
i__21249_21504 = G__21595;
continue;
} else {
var G__21596 = cljs.core.next(seq__21243_21552__$1);
var G__21597 = null;
var G__21598 = (0);
var G__21599 = (0);
seq__21243_21501 = G__21596;
chunk__21247_21502 = G__21597;
count__21248_21503 = G__21598;
i__21249_21504 = G__21599;
continue;
}
} else {
var G__21600 = cljs.core.next(seq__21243_21552__$1);
var G__21601 = null;
var G__21602 = (0);
var G__21603 = (0);
seq__21243_21501 = G__21600;
chunk__21247_21502 = G__21601;
count__21248_21503 = G__21602;
i__21249_21504 = G__21603;
continue;
}
}
} else {
}
}
break;
}


var G__21604 = cljs.core.next(seq__21075__$1);
var G__21605 = null;
var G__21606 = (0);
var G__21607 = (0);
seq__21075 = G__21604;
chunk__21077 = G__21605;
count__21078 = G__21606;
i__21079 = G__21607;
continue;
} else {
var G__21608 = cljs.core.next(seq__21075__$1);
var G__21609 = null;
var G__21610 = (0);
var G__21611 = (0);
seq__21075 = G__21608;
chunk__21077 = G__21609;
count__21078 = G__21610;
i__21079 = G__21611;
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
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null))))))))+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)+" ["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM)+"]"),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$4 = (function (this$,code,success,fail){
var this$__$1 = this;
try{var G__21298 = shadow.cljs.devtools.client.browser.global_eval(code);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__21298) : success.call(null,G__21298));
}catch (e21297){var e = e21297;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$5 = (function (this$,ns,p__21299,success,fail){
var map__21300 = p__21299;
var map__21300__$1 = cljs.core.__destructure_map(map__21300);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21300__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
try{var G__21302 = shadow.cljs.devtools.client.browser.global_eval(js);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__21302) : success.call(null,G__21302));
}catch (e21301){var e = e21301;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__21303,done,error){
var map__21304 = p__21303;
var map__21304__$1 = cljs.core.__destructure_map(map__21304);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21304__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__21305,done,error){
var map__21306 = p__21305;
var map__21306__$1 = cljs.core.__destructure_map(map__21306);
var msg = map__21306__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21306__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21306__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21306__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__21307){
var map__21308 = p__21307;
var map__21308__$1 = cljs.core.__destructure_map(map__21308);
var src = map__21308__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21308__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5140__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5140__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5140__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__21309 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__21309) : done.call(null,G__21309));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__21310){
var map__21311 = p__21310;
var map__21311__$1 = cljs.core.__destructure_map(map__21311);
var msg__$1 = map__21311__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21311__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e21312){var ex = e21312;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__21313){
var map__21314 = p__21313;
var map__21314__$1 = cljs.core.__destructure_map(map__21314);
var env = map__21314__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21314__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg((""+"#"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))+" ready!"));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error((""+"Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."+" Is the watch for this build running?"));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__21315){
var map__21316 = p__21315;
var map__21316__$1 = cljs.core.__destructure_map(map__21316);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21316__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21316__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__21317){
var map__21318 = p__21317;
var map__21318__$1 = cljs.core.__destructure_map(map__21318);
var svc = map__21318__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21318__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map

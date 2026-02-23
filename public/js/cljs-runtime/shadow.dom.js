goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_12862 = (function (this$){
var x__5498__auto__ = (((this$ == null))?null:this$);
var m__5499__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5499__auto__.call(null,this$));
} else {
var m__5497__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5497__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_12862(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_12866 = (function (this$){
var x__5498__auto__ = (((this$ == null))?null:this$);
var m__5499__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5499__auto__.call(null,this$));
} else {
var m__5497__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5497__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_12866(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__11761 = coll;
var G__11762 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__11761,G__11762) : shadow.dom.lazy_native_coll_seq.call(null,G__11761,G__11762));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5142__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null);
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(el)));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__11790 = arguments.length;
switch (G__11790) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__11793 = arguments.length;
switch (G__11793) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__11799 = arguments.length;
switch (G__11799) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__11806 = arguments.length;
switch (G__11806) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__11823 = arguments.length;
switch (G__11823) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__11843 = arguments.length;
switch (G__11843) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5142__auto__ = (!((typeof document !== 'undefined')));
if(or__5142__auto__){
return or__5142__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent((""+"on"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
}));
}catch (e11846){if((e11846 instanceof Object)){
var e = e11846;
return console.log("didnt support attachEvent",el,e);
} else {
throw e11846;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5142__auto__ = (!((typeof document !== 'undefined')));
if(or__5142__auto__){
return or__5142__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent((""+"on"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__11860 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__11861 = null;
var count__11862 = (0);
var i__11863 = (0);
while(true){
if((i__11863 < count__11862)){
var el = chunk__11861.cljs$core$IIndexed$_nth$arity$2(null,i__11863);
var handler_12919__$1 = ((function (seq__11860,chunk__11861,count__11862,i__11863,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__11860,chunk__11861,count__11862,i__11863,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_12919__$1);


var G__12920 = seq__11860;
var G__12921 = chunk__11861;
var G__12922 = count__11862;
var G__12923 = (i__11863 + (1));
seq__11860 = G__12920;
chunk__11861 = G__12921;
count__11862 = G__12922;
i__11863 = G__12923;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__11860);
if(temp__5823__auto__){
var seq__11860__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__11860__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__11860__$1);
var G__12925 = cljs.core.chunk_rest(seq__11860__$1);
var G__12926 = c__5673__auto__;
var G__12927 = cljs.core.count(c__5673__auto__);
var G__12928 = (0);
seq__11860 = G__12925;
chunk__11861 = G__12926;
count__11862 = G__12927;
i__11863 = G__12928;
continue;
} else {
var el = cljs.core.first(seq__11860__$1);
var handler_12929__$1 = ((function (seq__11860,chunk__11861,count__11862,i__11863,el,seq__11860__$1,temp__5823__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__11860,chunk__11861,count__11862,i__11863,el,seq__11860__$1,temp__5823__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_12929__$1);


var G__12930 = cljs.core.next(seq__11860__$1);
var G__12931 = null;
var G__12932 = (0);
var G__12933 = (0);
seq__11860 = G__12930;
chunk__11861 = G__12931;
count__11862 = G__12932;
i__11863 = G__12933;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__11876 = arguments.length;
switch (G__11876) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__11884 = cljs.core.seq(events);
var chunk__11885 = null;
var count__11886 = (0);
var i__11887 = (0);
while(true){
if((i__11887 < count__11886)){
var vec__11894 = chunk__11885.cljs$core$IIndexed$_nth$arity$2(null,i__11887);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11894,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11894,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__12940 = seq__11884;
var G__12941 = chunk__11885;
var G__12942 = count__11886;
var G__12943 = (i__11887 + (1));
seq__11884 = G__12940;
chunk__11885 = G__12941;
count__11886 = G__12942;
i__11887 = G__12943;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__11884);
if(temp__5823__auto__){
var seq__11884__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__11884__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__11884__$1);
var G__12945 = cljs.core.chunk_rest(seq__11884__$1);
var G__12946 = c__5673__auto__;
var G__12947 = cljs.core.count(c__5673__auto__);
var G__12948 = (0);
seq__11884 = G__12945;
chunk__11885 = G__12946;
count__11886 = G__12947;
i__11887 = G__12948;
continue;
} else {
var vec__11899 = cljs.core.first(seq__11884__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11899,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11899,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__12950 = cljs.core.next(seq__11884__$1);
var G__12951 = null;
var G__12952 = (0);
var G__12953 = (0);
seq__11884 = G__12950;
chunk__11885 = G__12951;
count__11886 = G__12952;
i__11887 = G__12953;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__11904 = cljs.core.seq(styles);
var chunk__11905 = null;
var count__11906 = (0);
var i__11907 = (0);
while(true){
if((i__11907 < count__11906)){
var vec__11914 = chunk__11905.cljs$core$IIndexed$_nth$arity$2(null,i__11907);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11914,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11914,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__12954 = seq__11904;
var G__12955 = chunk__11905;
var G__12956 = count__11906;
var G__12957 = (i__11907 + (1));
seq__11904 = G__12954;
chunk__11905 = G__12955;
count__11906 = G__12956;
i__11907 = G__12957;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__11904);
if(temp__5823__auto__){
var seq__11904__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__11904__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__11904__$1);
var G__12959 = cljs.core.chunk_rest(seq__11904__$1);
var G__12960 = c__5673__auto__;
var G__12961 = cljs.core.count(c__5673__auto__);
var G__12962 = (0);
seq__11904 = G__12959;
chunk__11905 = G__12960;
count__11906 = G__12961;
i__11907 = G__12962;
continue;
} else {
var vec__11919 = cljs.core.first(seq__11904__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11919,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11919,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__12963 = cljs.core.next(seq__11904__$1);
var G__12964 = null;
var G__12965 = (0);
var G__12966 = (0);
seq__11904 = G__12963;
chunk__11905 = G__12964;
count__11906 = G__12965;
i__11907 = G__12966;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__11926_12968 = key;
var G__11926_12969__$1 = (((G__11926_12968 instanceof cljs.core.Keyword))?G__11926_12968.fqn:null);
switch (G__11926_12969__$1) {
case "id":
(el.id = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));

break;
case "class":
(el.className = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_12973 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5142__auto__ = goog.string.startsWith(ks_12973,"data-");
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return goog.string.startsWith(ks_12973,"aria-");
}
})())){
el.setAttribute(ks_12973,value);
} else {
(el[ks_12973] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class));
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw (""+"cant have id after class?"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(spec__$1));
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__11963){
var map__11968 = p__11963;
var map__11968__$1 = cljs.core.__destructure_map(map__11968);
var props = map__11968__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11968__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__11970 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11970,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11970,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11970,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__11976 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__11976,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__11976;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__11986 = arguments.length;
switch (G__11986) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5823__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5823__auto__)){
var n = temp__5823__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5823__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5823__auto__)){
var n = temp__5823__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__11998){
var vec__11999 = p__11998;
var seq__12000 = cljs.core.seq(vec__11999);
var first__12001 = cljs.core.first(seq__12000);
var seq__12000__$1 = cljs.core.next(seq__12000);
var nn = first__12001;
var first__12001__$1 = cljs.core.first(seq__12000__$1);
var seq__12000__$2 = cljs.core.next(seq__12000__$1);
var np = first__12001__$1;
var nc = seq__12000__$2;
var node = vec__11999;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__12005 = nn;
var G__12006 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__12005,G__12006) : create_fn.call(null,G__12005,G__12006));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__12007 = nn;
var G__12008 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__12007,G__12008) : create_fn.call(null,G__12007,G__12008));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__12011 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12011,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12011,(1),null);
var seq__12014_12993 = cljs.core.seq(node_children);
var chunk__12015_12994 = null;
var count__12016_12995 = (0);
var i__12017_12996 = (0);
while(true){
if((i__12017_12996 < count__12016_12995)){
var child_struct_12997 = chunk__12015_12994.cljs$core$IIndexed$_nth$arity$2(null,i__12017_12996);
var children_12998 = shadow.dom.dom_node(child_struct_12997);
if(cljs.core.seq_QMARK_(children_12998)){
var seq__12057_12999 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_12998));
var chunk__12059_13000 = null;
var count__12060_13001 = (0);
var i__12061_13002 = (0);
while(true){
if((i__12061_13002 < count__12060_13001)){
var child_13004 = chunk__12059_13000.cljs$core$IIndexed$_nth$arity$2(null,i__12061_13002);
if(cljs.core.truth_(child_13004)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_13004);


var G__13006 = seq__12057_12999;
var G__13007 = chunk__12059_13000;
var G__13008 = count__12060_13001;
var G__13009 = (i__12061_13002 + (1));
seq__12057_12999 = G__13006;
chunk__12059_13000 = G__13007;
count__12060_13001 = G__13008;
i__12061_13002 = G__13009;
continue;
} else {
var G__13010 = seq__12057_12999;
var G__13011 = chunk__12059_13000;
var G__13012 = count__12060_13001;
var G__13013 = (i__12061_13002 + (1));
seq__12057_12999 = G__13010;
chunk__12059_13000 = G__13011;
count__12060_13001 = G__13012;
i__12061_13002 = G__13013;
continue;
}
} else {
var temp__5823__auto___13014 = cljs.core.seq(seq__12057_12999);
if(temp__5823__auto___13014){
var seq__12057_13015__$1 = temp__5823__auto___13014;
if(cljs.core.chunked_seq_QMARK_(seq__12057_13015__$1)){
var c__5673__auto___13016 = cljs.core.chunk_first(seq__12057_13015__$1);
var G__13017 = cljs.core.chunk_rest(seq__12057_13015__$1);
var G__13018 = c__5673__auto___13016;
var G__13019 = cljs.core.count(c__5673__auto___13016);
var G__13020 = (0);
seq__12057_12999 = G__13017;
chunk__12059_13000 = G__13018;
count__12060_13001 = G__13019;
i__12061_13002 = G__13020;
continue;
} else {
var child_13021 = cljs.core.first(seq__12057_13015__$1);
if(cljs.core.truth_(child_13021)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_13021);


var G__13022 = cljs.core.next(seq__12057_13015__$1);
var G__13023 = null;
var G__13024 = (0);
var G__13025 = (0);
seq__12057_12999 = G__13022;
chunk__12059_13000 = G__13023;
count__12060_13001 = G__13024;
i__12061_13002 = G__13025;
continue;
} else {
var G__13026 = cljs.core.next(seq__12057_13015__$1);
var G__13027 = null;
var G__13028 = (0);
var G__13029 = (0);
seq__12057_12999 = G__13026;
chunk__12059_13000 = G__13027;
count__12060_13001 = G__13028;
i__12061_13002 = G__13029;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_12998);
}


var G__13030 = seq__12014_12993;
var G__13031 = chunk__12015_12994;
var G__13032 = count__12016_12995;
var G__13033 = (i__12017_12996 + (1));
seq__12014_12993 = G__13030;
chunk__12015_12994 = G__13031;
count__12016_12995 = G__13032;
i__12017_12996 = G__13033;
continue;
} else {
var temp__5823__auto___13035 = cljs.core.seq(seq__12014_12993);
if(temp__5823__auto___13035){
var seq__12014_13036__$1 = temp__5823__auto___13035;
if(cljs.core.chunked_seq_QMARK_(seq__12014_13036__$1)){
var c__5673__auto___13037 = cljs.core.chunk_first(seq__12014_13036__$1);
var G__13038 = cljs.core.chunk_rest(seq__12014_13036__$1);
var G__13039 = c__5673__auto___13037;
var G__13040 = cljs.core.count(c__5673__auto___13037);
var G__13041 = (0);
seq__12014_12993 = G__13038;
chunk__12015_12994 = G__13039;
count__12016_12995 = G__13040;
i__12017_12996 = G__13041;
continue;
} else {
var child_struct_13044 = cljs.core.first(seq__12014_13036__$1);
var children_13045 = shadow.dom.dom_node(child_struct_13044);
if(cljs.core.seq_QMARK_(children_13045)){
var seq__12079_13047 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_13045));
var chunk__12081_13048 = null;
var count__12082_13049 = (0);
var i__12083_13050 = (0);
while(true){
if((i__12083_13050 < count__12082_13049)){
var child_13052 = chunk__12081_13048.cljs$core$IIndexed$_nth$arity$2(null,i__12083_13050);
if(cljs.core.truth_(child_13052)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_13052);


var G__13054 = seq__12079_13047;
var G__13055 = chunk__12081_13048;
var G__13056 = count__12082_13049;
var G__13057 = (i__12083_13050 + (1));
seq__12079_13047 = G__13054;
chunk__12081_13048 = G__13055;
count__12082_13049 = G__13056;
i__12083_13050 = G__13057;
continue;
} else {
var G__13059 = seq__12079_13047;
var G__13060 = chunk__12081_13048;
var G__13061 = count__12082_13049;
var G__13062 = (i__12083_13050 + (1));
seq__12079_13047 = G__13059;
chunk__12081_13048 = G__13060;
count__12082_13049 = G__13061;
i__12083_13050 = G__13062;
continue;
}
} else {
var temp__5823__auto___13063__$1 = cljs.core.seq(seq__12079_13047);
if(temp__5823__auto___13063__$1){
var seq__12079_13064__$1 = temp__5823__auto___13063__$1;
if(cljs.core.chunked_seq_QMARK_(seq__12079_13064__$1)){
var c__5673__auto___13065 = cljs.core.chunk_first(seq__12079_13064__$1);
var G__13066 = cljs.core.chunk_rest(seq__12079_13064__$1);
var G__13067 = c__5673__auto___13065;
var G__13068 = cljs.core.count(c__5673__auto___13065);
var G__13069 = (0);
seq__12079_13047 = G__13066;
chunk__12081_13048 = G__13067;
count__12082_13049 = G__13068;
i__12083_13050 = G__13069;
continue;
} else {
var child_13070 = cljs.core.first(seq__12079_13064__$1);
if(cljs.core.truth_(child_13070)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_13070);


var G__13074 = cljs.core.next(seq__12079_13064__$1);
var G__13075 = null;
var G__13076 = (0);
var G__13077 = (0);
seq__12079_13047 = G__13074;
chunk__12081_13048 = G__13075;
count__12082_13049 = G__13076;
i__12083_13050 = G__13077;
continue;
} else {
var G__13078 = cljs.core.next(seq__12079_13064__$1);
var G__13079 = null;
var G__13080 = (0);
var G__13081 = (0);
seq__12079_13047 = G__13078;
chunk__12081_13048 = G__13079;
count__12082_13049 = G__13080;
i__12083_13050 = G__13081;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_13045);
}


var G__13083 = cljs.core.next(seq__12014_13036__$1);
var G__13084 = null;
var G__13085 = (0);
var G__13086 = (0);
seq__12014_12993 = G__13083;
chunk__12015_12994 = G__13084;
count__12016_12995 = G__13085;
i__12017_12996 = G__13086;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__12109 = cljs.core.seq(node);
var chunk__12110 = null;
var count__12111 = (0);
var i__12112 = (0);
while(true){
if((i__12112 < count__12111)){
var n = chunk__12110.cljs$core$IIndexed$_nth$arity$2(null,i__12112);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__13090 = seq__12109;
var G__13091 = chunk__12110;
var G__13092 = count__12111;
var G__13093 = (i__12112 + (1));
seq__12109 = G__13090;
chunk__12110 = G__13091;
count__12111 = G__13092;
i__12112 = G__13093;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__12109);
if(temp__5823__auto__){
var seq__12109__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12109__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__12109__$1);
var G__13096 = cljs.core.chunk_rest(seq__12109__$1);
var G__13097 = c__5673__auto__;
var G__13098 = cljs.core.count(c__5673__auto__);
var G__13099 = (0);
seq__12109 = G__13096;
chunk__12110 = G__13097;
count__12111 = G__13098;
i__12112 = G__13099;
continue;
} else {
var n = cljs.core.first(seq__12109__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__13100 = cljs.core.next(seq__12109__$1);
var G__13101 = null;
var G__13102 = (0);
var G__13103 = (0);
seq__12109 = G__13100;
chunk__12110 = G__13101;
count__12111 = G__13102;
i__12112 = G__13103;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__12123 = arguments.length;
switch (G__12123) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__12134 = arguments.length;
switch (G__12134) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__12196 = arguments.length;
switch (G__12196) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5142__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute((""+"data-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(key))));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute((""+"data-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(key))),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5882__auto__ = [];
var len__5876__auto___13129 = arguments.length;
var i__5877__auto___13130 = (0);
while(true){
if((i__5877__auto___13130 < len__5876__auto___13129)){
args__5882__auto__.push((arguments[i__5877__auto___13130]));

var G__13131 = (i__5877__auto___13130 + (1));
i__5877__auto___13130 = G__13131;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((0) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5883__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__12270_13133 = cljs.core.seq(nodes);
var chunk__12271_13134 = null;
var count__12272_13135 = (0);
var i__12273_13136 = (0);
while(true){
if((i__12273_13136 < count__12272_13135)){
var node_13140 = chunk__12271_13134.cljs$core$IIndexed$_nth$arity$2(null,i__12273_13136);
fragment.appendChild(shadow.dom._to_dom(node_13140));


var G__13142 = seq__12270_13133;
var G__13143 = chunk__12271_13134;
var G__13144 = count__12272_13135;
var G__13145 = (i__12273_13136 + (1));
seq__12270_13133 = G__13142;
chunk__12271_13134 = G__13143;
count__12272_13135 = G__13144;
i__12273_13136 = G__13145;
continue;
} else {
var temp__5823__auto___13146 = cljs.core.seq(seq__12270_13133);
if(temp__5823__auto___13146){
var seq__12270_13147__$1 = temp__5823__auto___13146;
if(cljs.core.chunked_seq_QMARK_(seq__12270_13147__$1)){
var c__5673__auto___13149 = cljs.core.chunk_first(seq__12270_13147__$1);
var G__13150 = cljs.core.chunk_rest(seq__12270_13147__$1);
var G__13151 = c__5673__auto___13149;
var G__13152 = cljs.core.count(c__5673__auto___13149);
var G__13153 = (0);
seq__12270_13133 = G__13150;
chunk__12271_13134 = G__13151;
count__12272_13135 = G__13152;
i__12273_13136 = G__13153;
continue;
} else {
var node_13158 = cljs.core.first(seq__12270_13147__$1);
fragment.appendChild(shadow.dom._to_dom(node_13158));


var G__13159 = cljs.core.next(seq__12270_13147__$1);
var G__13160 = null;
var G__13161 = (0);
var G__13162 = (0);
seq__12270_13133 = G__13159;
chunk__12271_13134 = G__13160;
count__12272_13135 = G__13161;
i__12273_13136 = G__13162;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq12254){
var self__5862__auto__ = this;
return self__5862__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12254));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__12311_13164 = cljs.core.seq(scripts);
var chunk__12312_13165 = null;
var count__12313_13166 = (0);
var i__12314_13167 = (0);
while(true){
if((i__12314_13167 < count__12313_13166)){
var vec__12356_13169 = chunk__12312_13165.cljs$core$IIndexed$_nth$arity$2(null,i__12314_13167);
var script_tag_13170 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12356_13169,(0),null);
var script_body_13171 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12356_13169,(1),null);
eval(script_body_13171);


var G__13173 = seq__12311_13164;
var G__13174 = chunk__12312_13165;
var G__13175 = count__12313_13166;
var G__13176 = (i__12314_13167 + (1));
seq__12311_13164 = G__13173;
chunk__12312_13165 = G__13174;
count__12313_13166 = G__13175;
i__12314_13167 = G__13176;
continue;
} else {
var temp__5823__auto___13181 = cljs.core.seq(seq__12311_13164);
if(temp__5823__auto___13181){
var seq__12311_13182__$1 = temp__5823__auto___13181;
if(cljs.core.chunked_seq_QMARK_(seq__12311_13182__$1)){
var c__5673__auto___13183 = cljs.core.chunk_first(seq__12311_13182__$1);
var G__13184 = cljs.core.chunk_rest(seq__12311_13182__$1);
var G__13185 = c__5673__auto___13183;
var G__13186 = cljs.core.count(c__5673__auto___13183);
var G__13187 = (0);
seq__12311_13164 = G__13184;
chunk__12312_13165 = G__13185;
count__12313_13166 = G__13186;
i__12314_13167 = G__13187;
continue;
} else {
var vec__12365_13188 = cljs.core.first(seq__12311_13182__$1);
var script_tag_13189 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12365_13188,(0),null);
var script_body_13190 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12365_13188,(1),null);
eval(script_body_13190);


var G__13191 = cljs.core.next(seq__12311_13182__$1);
var G__13192 = null;
var G__13193 = (0);
var G__13194 = (0);
seq__12311_13164 = G__13191;
chunk__12312_13165 = G__13192;
count__12313_13166 = G__13193;
i__12314_13167 = G__13194;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__12369){
var vec__12372 = p__12369;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12372,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12372,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__12391 = arguments.length;
switch (G__12391) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | 0))+"px");
});
shadow.dom.pct = (function shadow$dom$pct(value){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)+"%");
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__12418 = cljs.core.seq(style_keys);
var chunk__12419 = null;
var count__12420 = (0);
var i__12421 = (0);
while(true){
if((i__12421 < count__12420)){
var it = chunk__12419.cljs$core$IIndexed$_nth$arity$2(null,i__12421);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__13208 = seq__12418;
var G__13209 = chunk__12419;
var G__13210 = count__12420;
var G__13211 = (i__12421 + (1));
seq__12418 = G__13208;
chunk__12419 = G__13209;
count__12420 = G__13210;
i__12421 = G__13211;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__12418);
if(temp__5823__auto__){
var seq__12418__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12418__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__12418__$1);
var G__13216 = cljs.core.chunk_rest(seq__12418__$1);
var G__13217 = c__5673__auto__;
var G__13218 = cljs.core.count(c__5673__auto__);
var G__13219 = (0);
seq__12418 = G__13216;
chunk__12419 = G__13217;
count__12420 = G__13218;
i__12421 = G__13219;
continue;
} else {
var it = cljs.core.first(seq__12418__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__13221 = cljs.core.next(seq__12418__$1);
var G__13222 = null;
var G__13223 = (0);
var G__13224 = (0);
seq__12418 = G__13221;
chunk__12419 = G__13222;
count__12420 = G__13223;
i__12421 = G__13224;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5448__auto__,k__5449__auto__){
var self__ = this;
var this__5448__auto____$1 = this;
return this__5448__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5449__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5450__auto__,k12430,else__5451__auto__){
var self__ = this;
var this__5450__auto____$1 = this;
var G__12458 = k12430;
var G__12458__$1 = (((G__12458 instanceof cljs.core.Keyword))?G__12458.fqn:null);
switch (G__12458__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k12430,else__5451__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5468__auto__,f__5469__auto__,init__5470__auto__){
var self__ = this;
var this__5468__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5471__auto__,p__12462){
var vec__12463 = p__12462;
var k__5472__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12463,(0),null);
var v__5473__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12463,(1),null);
return (f__5469__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5469__auto__.cljs$core$IFn$_invoke$arity$3(ret__5471__auto__,k__5472__auto__,v__5473__auto__) : f__5469__auto__.call(null,ret__5471__auto__,k__5472__auto__,v__5473__auto__));
}),init__5470__auto__,this__5468__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5463__auto__,writer__5464__auto__,opts__5465__auto__){
var self__ = this;
var this__5463__auto____$1 = this;
var pr_pair__5466__auto__ = (function (keyval__5467__auto__){
return cljs.core.pr_sequential_writer(writer__5464__auto__,cljs.core.pr_writer,""," ","",opts__5465__auto__,keyval__5467__auto__);
});
return cljs.core.pr_sequential_writer(writer__5464__auto__,pr_pair__5466__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5465__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__12429){
var self__ = this;
var G__12429__$1 = this;
return (new cljs.core.RecordIter((0),G__12429__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5446__auto__){
var self__ = this;
var this__5446__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5443__auto__){
var self__ = this;
var this__5443__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5452__auto__){
var self__ = this;
var this__5452__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5444__auto__){
var self__ = this;
var this__5444__auto____$1 = this;
var h__5251__auto__ = self__.__hash;
if((!((h__5251__auto__ == null)))){
return h__5251__auto__;
} else {
var h__5251__auto____$1 = (function (coll__5445__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5445__auto__));
})(this__5444__auto____$1);
(self__.__hash = h__5251__auto____$1);

return h__5251__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this12431,other12432){
var self__ = this;
var this12431__$1 = this;
return (((!((other12432 == null)))) && ((((this12431__$1.constructor === other12432.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12431__$1.x,other12432.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12431__$1.y,other12432.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12431__$1.__extmap,other12432.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5458__auto__,k__5459__auto__){
var self__ = this;
var this__5458__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5459__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5458__auto____$1),self__.__meta),k__5459__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5459__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5455__auto__,k12430){
var self__ = this;
var this__5455__auto____$1 = this;
var G__12495 = k12430;
var G__12495__$1 = (((G__12495 instanceof cljs.core.Keyword))?G__12495.fqn:null);
switch (G__12495__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k12430);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5456__auto__,k__5457__auto__,G__12429){
var self__ = this;
var this__5456__auto____$1 = this;
var pred__12498 = cljs.core.keyword_identical_QMARK_;
var expr__12499 = k__5457__auto__;
if(cljs.core.truth_((pred__12498.cljs$core$IFn$_invoke$arity$2 ? pred__12498.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__12499) : pred__12498.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__12499)))){
return (new shadow.dom.Coordinate(G__12429,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__12498.cljs$core$IFn$_invoke$arity$2 ? pred__12498.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__12499) : pred__12498.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__12499)))){
return (new shadow.dom.Coordinate(self__.x,G__12429,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5457__auto__,G__12429),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5461__auto__){
var self__ = this;
var this__5461__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5447__auto__,G__12429){
var self__ = this;
var this__5447__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__12429,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5453__auto__,entry__5454__auto__){
var self__ = this;
var this__5453__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5454__auto__)){
return this__5453__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5454__auto__,(0)),cljs.core._nth(entry__5454__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5453__auto____$1,entry__5454__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5494__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5494__auto__,writer__5495__auto__){
return cljs.core._write(writer__5495__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__12439){
var extmap__5490__auto__ = (function (){var G__12513 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__12439,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__12439)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__12513);
} else {
return G__12513;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__12439),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__12439),null,cljs.core.not_empty(extmap__5490__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5448__auto__,k__5449__auto__){
var self__ = this;
var this__5448__auto____$1 = this;
return this__5448__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5449__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5450__auto__,k12522,else__5451__auto__){
var self__ = this;
var this__5450__auto____$1 = this;
var G__12534 = k12522;
var G__12534__$1 = (((G__12534 instanceof cljs.core.Keyword))?G__12534.fqn:null);
switch (G__12534__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k12522,else__5451__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5468__auto__,f__5469__auto__,init__5470__auto__){
var self__ = this;
var this__5468__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5471__auto__,p__12536){
var vec__12538 = p__12536;
var k__5472__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12538,(0),null);
var v__5473__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12538,(1),null);
return (f__5469__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5469__auto__.cljs$core$IFn$_invoke$arity$3(ret__5471__auto__,k__5472__auto__,v__5473__auto__) : f__5469__auto__.call(null,ret__5471__auto__,k__5472__auto__,v__5473__auto__));
}),init__5470__auto__,this__5468__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5463__auto__,writer__5464__auto__,opts__5465__auto__){
var self__ = this;
var this__5463__auto____$1 = this;
var pr_pair__5466__auto__ = (function (keyval__5467__auto__){
return cljs.core.pr_sequential_writer(writer__5464__auto__,cljs.core.pr_writer,""," ","",opts__5465__auto__,keyval__5467__auto__);
});
return cljs.core.pr_sequential_writer(writer__5464__auto__,pr_pair__5466__auto__,"#shadow.dom.Size{",", ","}",opts__5465__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__12521){
var self__ = this;
var G__12521__$1 = this;
return (new cljs.core.RecordIter((0),G__12521__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5446__auto__){
var self__ = this;
var this__5446__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5443__auto__){
var self__ = this;
var this__5443__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5452__auto__){
var self__ = this;
var this__5452__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5444__auto__){
var self__ = this;
var this__5444__auto____$1 = this;
var h__5251__auto__ = self__.__hash;
if((!((h__5251__auto__ == null)))){
return h__5251__auto__;
} else {
var h__5251__auto____$1 = (function (coll__5445__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5445__auto__));
})(this__5444__auto____$1);
(self__.__hash = h__5251__auto____$1);

return h__5251__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this12523,other12524){
var self__ = this;
var this12523__$1 = this;
return (((!((other12524 == null)))) && ((((this12523__$1.constructor === other12524.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12523__$1.w,other12524.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12523__$1.h,other12524.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12523__$1.__extmap,other12524.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5458__auto__,k__5459__auto__){
var self__ = this;
var this__5458__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5459__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5458__auto____$1),self__.__meta),k__5459__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5459__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5455__auto__,k12522){
var self__ = this;
var this__5455__auto____$1 = this;
var G__12588 = k12522;
var G__12588__$1 = (((G__12588 instanceof cljs.core.Keyword))?G__12588.fqn:null);
switch (G__12588__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k12522);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5456__auto__,k__5457__auto__,G__12521){
var self__ = this;
var this__5456__auto____$1 = this;
var pred__12590 = cljs.core.keyword_identical_QMARK_;
var expr__12591 = k__5457__auto__;
if(cljs.core.truth_((pred__12590.cljs$core$IFn$_invoke$arity$2 ? pred__12590.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__12591) : pred__12590.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__12591)))){
return (new shadow.dom.Size(G__12521,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__12590.cljs$core$IFn$_invoke$arity$2 ? pred__12590.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__12591) : pred__12590.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__12591)))){
return (new shadow.dom.Size(self__.w,G__12521,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5457__auto__,G__12521),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5461__auto__){
var self__ = this;
var this__5461__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5447__auto__,G__12521){
var self__ = this;
var this__5447__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__12521,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5453__auto__,entry__5454__auto__){
var self__ = this;
var this__5453__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5454__auto__)){
return this__5453__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5454__auto__,(0)),cljs.core._nth(entry__5454__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5453__auto____$1,entry__5454__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5494__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5494__auto__,writer__5495__auto__){
return cljs.core._write(writer__5495__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__12526){
var extmap__5490__auto__ = (function (){var G__12599 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__12526,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__12526)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__12599);
} else {
return G__12599;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__12526),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__12526),null,cljs.core.not_empty(extmap__5490__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5738__auto__ = opts;
var l__5739__auto__ = a__5738__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5739__auto__)){
var G__13320 = (i + (1));
var G__13321 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__13320;
ret = G__13321;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)+"?"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__12643){
var vec__12644 = p__12643;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12644,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12644,(1),null);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(k))+"="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))));
}),query_params))));
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__12651 = arguments.length;
switch (G__12651) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5821__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5821__auto__)){
var child = temp__5821__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__13345 = ps;
var G__13346 = (i + (1));
el__$1 = G__13345;
i = G__13346;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null,parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__12702 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12702,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12702,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12702,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__12707_13415 = cljs.core.seq(props);
var chunk__12708_13416 = null;
var count__12709_13417 = (0);
var i__12710_13418 = (0);
while(true){
if((i__12710_13418 < count__12709_13417)){
var vec__12723_13419 = chunk__12708_13416.cljs$core$IIndexed$_nth$arity$2(null,i__12710_13418);
var k_13420 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12723_13419,(0),null);
var v_13421 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12723_13419,(1),null);
el.setAttributeNS((function (){var temp__5823__auto__ = cljs.core.namespace(k_13420);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_13420),v_13421);


var G__13427 = seq__12707_13415;
var G__13428 = chunk__12708_13416;
var G__13429 = count__12709_13417;
var G__13430 = (i__12710_13418 + (1));
seq__12707_13415 = G__13427;
chunk__12708_13416 = G__13428;
count__12709_13417 = G__13429;
i__12710_13418 = G__13430;
continue;
} else {
var temp__5823__auto___13432 = cljs.core.seq(seq__12707_13415);
if(temp__5823__auto___13432){
var seq__12707_13434__$1 = temp__5823__auto___13432;
if(cljs.core.chunked_seq_QMARK_(seq__12707_13434__$1)){
var c__5673__auto___13435 = cljs.core.chunk_first(seq__12707_13434__$1);
var G__13436 = cljs.core.chunk_rest(seq__12707_13434__$1);
var G__13437 = c__5673__auto___13435;
var G__13438 = cljs.core.count(c__5673__auto___13435);
var G__13439 = (0);
seq__12707_13415 = G__13436;
chunk__12708_13416 = G__13437;
count__12709_13417 = G__13438;
i__12710_13418 = G__13439;
continue;
} else {
var vec__12728_13440 = cljs.core.first(seq__12707_13434__$1);
var k_13441 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12728_13440,(0),null);
var v_13442 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12728_13440,(1),null);
el.setAttributeNS((function (){var temp__5823__auto____$1 = cljs.core.namespace(k_13441);
if(cljs.core.truth_(temp__5823__auto____$1)){
var ns = temp__5823__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_13441),v_13442);


var G__13444 = cljs.core.next(seq__12707_13434__$1);
var G__13445 = null;
var G__13446 = (0);
var G__13447 = (0);
seq__12707_13415 = G__13444;
chunk__12708_13416 = G__13445;
count__12709_13417 = G__13446;
i__12710_13418 = G__13447;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null);
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__12741 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12741,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12741,(1),null);
var seq__12748_13449 = cljs.core.seq(node_children);
var chunk__12750_13450 = null;
var count__12751_13451 = (0);
var i__12752_13452 = (0);
while(true){
if((i__12752_13452 < count__12751_13451)){
var child_struct_13454 = chunk__12750_13450.cljs$core$IIndexed$_nth$arity$2(null,i__12752_13452);
if((!((child_struct_13454 == null)))){
if(typeof child_struct_13454 === 'string'){
var text_13458 = (node["textContent"]);
(node["textContent"] = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_13458)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(child_struct_13454)));
} else {
var children_13459 = shadow.dom.svg_node(child_struct_13454);
if(cljs.core.seq_QMARK_(children_13459)){
var seq__12794_13461 = cljs.core.seq(children_13459);
var chunk__12796_13462 = null;
var count__12797_13463 = (0);
var i__12798_13464 = (0);
while(true){
if((i__12798_13464 < count__12797_13463)){
var child_13465 = chunk__12796_13462.cljs$core$IIndexed$_nth$arity$2(null,i__12798_13464);
if(cljs.core.truth_(child_13465)){
node.appendChild(child_13465);


var G__13466 = seq__12794_13461;
var G__13467 = chunk__12796_13462;
var G__13468 = count__12797_13463;
var G__13469 = (i__12798_13464 + (1));
seq__12794_13461 = G__13466;
chunk__12796_13462 = G__13467;
count__12797_13463 = G__13468;
i__12798_13464 = G__13469;
continue;
} else {
var G__13470 = seq__12794_13461;
var G__13471 = chunk__12796_13462;
var G__13472 = count__12797_13463;
var G__13473 = (i__12798_13464 + (1));
seq__12794_13461 = G__13470;
chunk__12796_13462 = G__13471;
count__12797_13463 = G__13472;
i__12798_13464 = G__13473;
continue;
}
} else {
var temp__5823__auto___13474 = cljs.core.seq(seq__12794_13461);
if(temp__5823__auto___13474){
var seq__12794_13475__$1 = temp__5823__auto___13474;
if(cljs.core.chunked_seq_QMARK_(seq__12794_13475__$1)){
var c__5673__auto___13476 = cljs.core.chunk_first(seq__12794_13475__$1);
var G__13477 = cljs.core.chunk_rest(seq__12794_13475__$1);
var G__13478 = c__5673__auto___13476;
var G__13479 = cljs.core.count(c__5673__auto___13476);
var G__13480 = (0);
seq__12794_13461 = G__13477;
chunk__12796_13462 = G__13478;
count__12797_13463 = G__13479;
i__12798_13464 = G__13480;
continue;
} else {
var child_13481 = cljs.core.first(seq__12794_13475__$1);
if(cljs.core.truth_(child_13481)){
node.appendChild(child_13481);


var G__13483 = cljs.core.next(seq__12794_13475__$1);
var G__13484 = null;
var G__13485 = (0);
var G__13486 = (0);
seq__12794_13461 = G__13483;
chunk__12796_13462 = G__13484;
count__12797_13463 = G__13485;
i__12798_13464 = G__13486;
continue;
} else {
var G__13488 = cljs.core.next(seq__12794_13475__$1);
var G__13489 = null;
var G__13490 = (0);
var G__13491 = (0);
seq__12794_13461 = G__13488;
chunk__12796_13462 = G__13489;
count__12797_13463 = G__13490;
i__12798_13464 = G__13491;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_13459);
}
}


var G__13492 = seq__12748_13449;
var G__13493 = chunk__12750_13450;
var G__13494 = count__12751_13451;
var G__13495 = (i__12752_13452 + (1));
seq__12748_13449 = G__13492;
chunk__12750_13450 = G__13493;
count__12751_13451 = G__13494;
i__12752_13452 = G__13495;
continue;
} else {
var G__13497 = seq__12748_13449;
var G__13498 = chunk__12750_13450;
var G__13499 = count__12751_13451;
var G__13500 = (i__12752_13452 + (1));
seq__12748_13449 = G__13497;
chunk__12750_13450 = G__13498;
count__12751_13451 = G__13499;
i__12752_13452 = G__13500;
continue;
}
} else {
var temp__5823__auto___13501 = cljs.core.seq(seq__12748_13449);
if(temp__5823__auto___13501){
var seq__12748_13503__$1 = temp__5823__auto___13501;
if(cljs.core.chunked_seq_QMARK_(seq__12748_13503__$1)){
var c__5673__auto___13504 = cljs.core.chunk_first(seq__12748_13503__$1);
var G__13505 = cljs.core.chunk_rest(seq__12748_13503__$1);
var G__13506 = c__5673__auto___13504;
var G__13507 = cljs.core.count(c__5673__auto___13504);
var G__13508 = (0);
seq__12748_13449 = G__13505;
chunk__12750_13450 = G__13506;
count__12751_13451 = G__13507;
i__12752_13452 = G__13508;
continue;
} else {
var child_struct_13509 = cljs.core.first(seq__12748_13503__$1);
if((!((child_struct_13509 == null)))){
if(typeof child_struct_13509 === 'string'){
var text_13511 = (node["textContent"]);
(node["textContent"] = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_13511)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(child_struct_13509)));
} else {
var children_13513 = shadow.dom.svg_node(child_struct_13509);
if(cljs.core.seq_QMARK_(children_13513)){
var seq__12809_13516 = cljs.core.seq(children_13513);
var chunk__12811_13517 = null;
var count__12812_13518 = (0);
var i__12813_13519 = (0);
while(true){
if((i__12813_13519 < count__12812_13518)){
var child_13523 = chunk__12811_13517.cljs$core$IIndexed$_nth$arity$2(null,i__12813_13519);
if(cljs.core.truth_(child_13523)){
node.appendChild(child_13523);


var G__13527 = seq__12809_13516;
var G__13528 = chunk__12811_13517;
var G__13529 = count__12812_13518;
var G__13530 = (i__12813_13519 + (1));
seq__12809_13516 = G__13527;
chunk__12811_13517 = G__13528;
count__12812_13518 = G__13529;
i__12813_13519 = G__13530;
continue;
} else {
var G__13531 = seq__12809_13516;
var G__13532 = chunk__12811_13517;
var G__13533 = count__12812_13518;
var G__13534 = (i__12813_13519 + (1));
seq__12809_13516 = G__13531;
chunk__12811_13517 = G__13532;
count__12812_13518 = G__13533;
i__12813_13519 = G__13534;
continue;
}
} else {
var temp__5823__auto___13535__$1 = cljs.core.seq(seq__12809_13516);
if(temp__5823__auto___13535__$1){
var seq__12809_13537__$1 = temp__5823__auto___13535__$1;
if(cljs.core.chunked_seq_QMARK_(seq__12809_13537__$1)){
var c__5673__auto___13538 = cljs.core.chunk_first(seq__12809_13537__$1);
var G__13540 = cljs.core.chunk_rest(seq__12809_13537__$1);
var G__13541 = c__5673__auto___13538;
var G__13542 = cljs.core.count(c__5673__auto___13538);
var G__13543 = (0);
seq__12809_13516 = G__13540;
chunk__12811_13517 = G__13541;
count__12812_13518 = G__13542;
i__12813_13519 = G__13543;
continue;
} else {
var child_13547 = cljs.core.first(seq__12809_13537__$1);
if(cljs.core.truth_(child_13547)){
node.appendChild(child_13547);


var G__13557 = cljs.core.next(seq__12809_13537__$1);
var G__13558 = null;
var G__13559 = (0);
var G__13560 = (0);
seq__12809_13516 = G__13557;
chunk__12811_13517 = G__13558;
count__12812_13518 = G__13559;
i__12813_13519 = G__13560;
continue;
} else {
var G__13562 = cljs.core.next(seq__12809_13537__$1);
var G__13563 = null;
var G__13564 = (0);
var G__13565 = (0);
seq__12809_13516 = G__13562;
chunk__12811_13517 = G__13563;
count__12812_13518 = G__13564;
i__12813_13519 = G__13565;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_13513);
}
}


var G__13567 = cljs.core.next(seq__12748_13503__$1);
var G__13568 = null;
var G__13569 = (0);
var G__13570 = (0);
seq__12748_13449 = G__13567;
chunk__12750_13450 = G__13568;
count__12751_13451 = G__13569;
i__12752_13452 = G__13570;
continue;
} else {
var G__13574 = cljs.core.next(seq__12748_13503__$1);
var G__13575 = null;
var G__13576 = (0);
var G__13577 = (0);
seq__12748_13449 = G__13574;
chunk__12750_13450 = G__13575;
count__12751_13451 = G__13576;
i__12752_13452 = G__13577;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5882__auto__ = [];
var len__5876__auto___13586 = arguments.length;
var i__5877__auto___13587 = (0);
while(true){
if((i__5877__auto___13587 < len__5876__auto___13586)){
args__5882__auto__.push((arguments[i__5877__auto___13587]));

var G__13588 = (i__5877__auto___13587 + (1));
i__5877__auto___13587 = G__13588;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((1) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5883__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq12846){
var G__12847 = cljs.core.first(seq12846);
var seq12846__$1 = cljs.core.next(seq12846);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__12847,seq12846__$1);
}));


//# sourceMappingURL=shadow.dom.js.map

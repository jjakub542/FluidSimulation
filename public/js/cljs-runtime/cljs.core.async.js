goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14634 = (function (f,blockable,meta14635){
this.f = f;
this.blockable = blockable;
this.meta14635 = meta14635;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14634.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14636,meta14635__$1){
var self__ = this;
var _14636__$1 = this;
return (new cljs.core.async.t_cljs$core$async14634(self__.f,self__.blockable,meta14635__$1));
}));

(cljs.core.async.t_cljs$core$async14634.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14636){
var self__ = this;
var _14636__$1 = this;
return self__.meta14635;
}));

(cljs.core.async.t_cljs$core$async14634.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14634.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async14634.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async14634.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async14634.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta14635","meta14635",1318889656,null)], null);
}));

(cljs.core.async.t_cljs$core$async14634.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14634.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14634");

(cljs.core.async.t_cljs$core$async14634.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async14634");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14634.
 */
cljs.core.async.__GT_t_cljs$core$async14634 = (function cljs$core$async$__GT_t_cljs$core$async14634(f,blockable,meta14635){
return (new cljs.core.async.t_cljs$core$async14634(f,blockable,meta14635));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__14632 = arguments.length;
switch (G__14632) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async14634(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__14647 = arguments.length;
switch (G__14647) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error((""+"Assert failed: "+"buffer must be supplied when transducer is"+"\n"+"buf-or-n")));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed, then return the value (or nil) forever. See chan for the
 *   semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__14663 = arguments.length;
switch (G__14663) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__14677 = arguments.length;
switch (G__14677) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_18257 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_18257) : fn1.call(null,val_18257));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_18257) : fn1.call(null,val_18257));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__14700 = arguments.length;
switch (G__14700) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5821__auto__)){
var ret = temp__5821__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5821__auto__)){
var retb = temp__5821__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5741__auto___18259 = n;
var x_18260 = (0);
while(true){
if((x_18260 < n__5741__auto___18259)){
(a[x_18260] = x_18260);

var G__18261 = (x_18260 + (1));
x_18260 = G__18261;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14742 = (function (flag,meta14743){
this.flag = flag;
this.meta14743 = meta14743;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14742.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14744,meta14743__$1){
var self__ = this;
var _14744__$1 = this;
return (new cljs.core.async.t_cljs$core$async14742(self__.flag,meta14743__$1));
}));

(cljs.core.async.t_cljs$core$async14742.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14744){
var self__ = this;
var _14744__$1 = this;
return self__.meta14743;
}));

(cljs.core.async.t_cljs$core$async14742.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14742.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async14742.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async14742.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async14742.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta14743","meta14743",1918289297,null)], null);
}));

(cljs.core.async.t_cljs$core$async14742.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14742.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14742");

(cljs.core.async.t_cljs$core$async14742.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async14742");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14742.
 */
cljs.core.async.__GT_t_cljs$core$async14742 = (function cljs$core$async$__GT_t_cljs$core$async14742(flag,meta14743){
return (new cljs.core.async.t_cljs$core$async14742(flag,meta14743));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async14742(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14801 = (function (flag,cb,meta14802){
this.flag = flag;
this.cb = cb;
this.meta14802 = meta14802;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14801.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14803,meta14802__$1){
var self__ = this;
var _14803__$1 = this;
return (new cljs.core.async.t_cljs$core$async14801(self__.flag,self__.cb,meta14802__$1));
}));

(cljs.core.async.t_cljs$core$async14801.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14803){
var self__ = this;
var _14803__$1 = this;
return self__.meta14802;
}));

(cljs.core.async.t_cljs$core$async14801.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14801.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async14801.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async14801.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async14801.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta14802","meta14802",34506017,null)], null);
}));

(cljs.core.async.t_cljs$core$async14801.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14801.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14801");

(cljs.core.async.t_cljs$core$async14801.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async14801");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14801.
 */
cljs.core.async.__GT_t_cljs$core$async14801 = (function cljs$core$async$__GT_t_cljs$core$async14801(flag,cb,meta14802){
return (new cljs.core.async.t_cljs$core$async14801(flag,cb,meta14802));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async14801(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error((""+"Assert failed: "+"alts must have at least one channel operation"+"\n"+"(pos? (count ports))")));
}

var flag = cljs.core.async.alt_flag();
var ports__$1 = cljs.core.vec(ports);
var n = cljs.core.count(ports__$1);
var _ = (function (){var i = (0);
while(true){
if((i < n)){
var port_18276 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,i);
if(cljs.core.vector_QMARK_(port_18276)){
if((!(((port_18276.cljs$core$IFn$_invoke$arity$1 ? port_18276.cljs$core$IFn$_invoke$arity$1((1)) : port_18276.call(null,(1))) == null)))){
} else {
throw (new Error((""+"Assert failed: "+"can't put nil on channel"+"\n"+"(some? (port 1))")));
}
} else {
}

var G__18290 = (i + (1));
i = G__18290;
continue;
} else {
return null;
}
break;
}
})();
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__14845_SHARP_){
var G__14880 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__14845_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__14880) : fret.call(null,G__14880));
});})(i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__14846_SHARP_){
var G__14881 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__14846_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__14881) : fret.call(null,G__14881));
});})(i,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5142__auto__ = wport;
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return port;
}
})()], null));
} else {
var G__18294 = (i + (1));
i = G__18294;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5142__auto__ = ret;
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5823__auto__ = (function (){var and__5140__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5140__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5140__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var got = temp__5823__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5882__auto__ = [];
var len__5876__auto___18301 = arguments.length;
var i__5877__auto___18302 = (0);
while(true){
if((i__5877__auto___18302 < len__5876__auto___18301)){
args__5882__auto__.push((arguments[i__5877__auto___18302]));

var G__18303 = (i__5877__auto___18302 + (1));
i__5877__auto___18302 = G__18303;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((1) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5883__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__14900){
var map__14901 = p__14900;
var map__14901__$1 = cljs.core.__destructure_map(map__14901);
var opts = map__14901__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq14890){
var G__14891 = cljs.core.first(seq14890);
var seq14890__$1 = cljs.core.next(seq14890);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__14891,seq14890__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__14918 = arguments.length;
switch (G__14918) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__14535__auto___18319 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_15013){
var state_val_15016 = (state_15013[(1)]);
if((state_val_15016 === (7))){
var inst_14997 = (state_15013[(2)]);
var state_15013__$1 = state_15013;
var statearr_15078_18321 = state_15013__$1;
(statearr_15078_18321[(2)] = inst_14997);

(statearr_15078_18321[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (1))){
var state_15013__$1 = state_15013;
var statearr_15079_18324 = state_15013__$1;
(statearr_15079_18324[(2)] = null);

(statearr_15079_18324[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (4))){
var inst_14962 = (state_15013[(7)]);
var inst_14962__$1 = (state_15013[(2)]);
var inst_14967 = (inst_14962__$1 == null);
var state_15013__$1 = (function (){var statearr_15081 = state_15013;
(statearr_15081[(7)] = inst_14962__$1);

return statearr_15081;
})();
if(cljs.core.truth_(inst_14967)){
var statearr_15083_18325 = state_15013__$1;
(statearr_15083_18325[(1)] = (5));

} else {
var statearr_15085_18326 = state_15013__$1;
(statearr_15085_18326[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (13))){
var state_15013__$1 = state_15013;
var statearr_15089_18327 = state_15013__$1;
(statearr_15089_18327[(2)] = null);

(statearr_15089_18327[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (6))){
var inst_14962 = (state_15013[(7)]);
var state_15013__$1 = state_15013;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15013__$1,(11),to,inst_14962);
} else {
if((state_val_15016 === (3))){
var inst_15001 = (state_15013[(2)]);
var state_15013__$1 = state_15013;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15013__$1,inst_15001);
} else {
if((state_val_15016 === (12))){
var state_15013__$1 = state_15013;
var statearr_15107_18328 = state_15013__$1;
(statearr_15107_18328[(2)] = null);

(statearr_15107_18328[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (2))){
var state_15013__$1 = state_15013;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15013__$1,(4),from);
} else {
if((state_val_15016 === (11))){
var inst_14989 = (state_15013[(2)]);
var state_15013__$1 = state_15013;
if(cljs.core.truth_(inst_14989)){
var statearr_15114_18329 = state_15013__$1;
(statearr_15114_18329[(1)] = (12));

} else {
var statearr_15116_18330 = state_15013__$1;
(statearr_15116_18330[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (9))){
var state_15013__$1 = state_15013;
var statearr_15118_18331 = state_15013__$1;
(statearr_15118_18331[(2)] = null);

(statearr_15118_18331[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (5))){
var state_15013__$1 = state_15013;
if(cljs.core.truth_(close_QMARK_)){
var statearr_15133_18332 = state_15013__$1;
(statearr_15133_18332[(1)] = (8));

} else {
var statearr_15136_18333 = state_15013__$1;
(statearr_15136_18333[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (14))){
var inst_14995 = (state_15013[(2)]);
var state_15013__$1 = state_15013;
var statearr_15140_18336 = state_15013__$1;
(statearr_15140_18336[(2)] = inst_14995);

(statearr_15140_18336[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (10))){
var inst_14986 = (state_15013[(2)]);
var state_15013__$1 = state_15013;
var statearr_15141_18340 = state_15013__$1;
(statearr_15141_18340[(2)] = inst_14986);

(statearr_15141_18340[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (8))){
var inst_14980 = cljs.core.async.close_BANG_(to);
var state_15013__$1 = state_15013;
var statearr_15204_18341 = state_15013__$1;
(statearr_15204_18341[(2)] = inst_14980);

(statearr_15204_18341[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_15228 = [null,null,null,null,null,null,null,null];
(statearr_15228[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_15228[(1)] = (1));

return statearr_15228;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_15013){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_15013);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e15251){var ex__14270__auto__ = e15251;
var statearr_15253_18344 = state_15013;
(statearr_15253_18344[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_15013[(4)]))){
var statearr_15260_18346 = state_15013;
(statearr_15260_18346[(1)] = cljs.core.first((state_15013[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18349 = state_15013;
state_15013 = G__18349;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_15013){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_15013);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_15270 = f__14536__auto__();
(statearr_15270[(6)] = c__14535__auto___18319);

return statearr_15270;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__15309){
var vec__15310 = p__15309;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15310,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15310,(1),null);
var job = vec__15310;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__14535__auto___18352 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_15340){
var state_val_15341 = (state_15340[(1)]);
if((state_val_15341 === (1))){
var state_15340__$1 = state_15340;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15340__$1,(2),res,v);
} else {
if((state_val_15341 === (2))){
var inst_15337 = (state_15340[(2)]);
var inst_15338 = cljs.core.async.close_BANG_(res);
var state_15340__$1 = (function (){var statearr_15362 = state_15340;
(statearr_15362[(7)] = inst_15337);

return statearr_15362;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_15340__$1,inst_15338);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0 = (function (){
var statearr_15366 = [null,null,null,null,null,null,null,null];
(statearr_15366[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__);

(statearr_15366[(1)] = (1));

return statearr_15366;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1 = (function (state_15340){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_15340);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e15370){var ex__14270__auto__ = e15370;
var statearr_15372_18353 = state_15340;
(statearr_15372_18353[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_15340[(4)]))){
var statearr_15373_18354 = state_15340;
(statearr_15373_18354[(1)] = cljs.core.first((state_15340[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18355 = state_15340;
state_15340 = G__18355;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__ = function(state_15340){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1.call(this,state_15340);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_15374 = f__14536__auto__();
(statearr_15374[(6)] = c__14535__auto___18352);

return statearr_15374;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__15380){
var vec__15382 = p__15380;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15382,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15382,(1),null);
var job = vec__15382;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5741__auto___18356 = n;
var __18357 = (0);
while(true){
if((__18357 < n__5741__auto___18356)){
var G__15391_18358 = type;
var G__15391_18359__$1 = (((G__15391_18358 instanceof cljs.core.Keyword))?G__15391_18358.fqn:null);
switch (G__15391_18359__$1) {
case "compute":
var c__14535__auto___18361 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__18357,c__14535__auto___18361,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async){
return (function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = ((function (__18357,c__14535__auto___18361,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async){
return (function (state_15410){
var state_val_15411 = (state_15410[(1)]);
if((state_val_15411 === (1))){
var state_15410__$1 = state_15410;
var statearr_15421_18362 = state_15410__$1;
(statearr_15421_18362[(2)] = null);

(statearr_15421_18362[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15411 === (2))){
var state_15410__$1 = state_15410;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15410__$1,(4),jobs);
} else {
if((state_val_15411 === (3))){
var inst_15408 = (state_15410[(2)]);
var state_15410__$1 = state_15410;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15410__$1,inst_15408);
} else {
if((state_val_15411 === (4))){
var inst_15400 = (state_15410[(2)]);
var inst_15401 = process__$1(inst_15400);
var state_15410__$1 = state_15410;
if(cljs.core.truth_(inst_15401)){
var statearr_15437_18365 = state_15410__$1;
(statearr_15437_18365[(1)] = (5));

} else {
var statearr_15438_18367 = state_15410__$1;
(statearr_15438_18367[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15411 === (5))){
var state_15410__$1 = state_15410;
var statearr_15439_18368 = state_15410__$1;
(statearr_15439_18368[(2)] = null);

(statearr_15439_18368[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15411 === (6))){
var state_15410__$1 = state_15410;
var statearr_15446_18372 = state_15410__$1;
(statearr_15446_18372[(2)] = null);

(statearr_15446_18372[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15411 === (7))){
var inst_15406 = (state_15410[(2)]);
var state_15410__$1 = state_15410;
var statearr_15447_18373 = state_15410__$1;
(statearr_15447_18373[(2)] = inst_15406);

(statearr_15447_18373[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__18357,c__14535__auto___18361,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async))
;
return ((function (__18357,switch__14266__auto__,c__14535__auto___18361,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0 = (function (){
var statearr_15454 = [null,null,null,null,null,null,null];
(statearr_15454[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__);

(statearr_15454[(1)] = (1));

return statearr_15454;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1 = (function (state_15410){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_15410);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e15459){var ex__14270__auto__ = e15459;
var statearr_15460_18376 = state_15410;
(statearr_15460_18376[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_15410[(4)]))){
var statearr_15461_18378 = state_15410;
(statearr_15461_18378[(1)] = cljs.core.first((state_15410[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18383 = state_15410;
state_15410 = G__18383;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__ = function(state_15410){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1.call(this,state_15410);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__;
})()
;})(__18357,switch__14266__auto__,c__14535__auto___18361,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async))
})();
var state__14537__auto__ = (function (){var statearr_15466 = f__14536__auto__();
(statearr_15466[(6)] = c__14535__auto___18361);

return statearr_15466;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
});})(__18357,c__14535__auto___18361,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async))
);


break;
case "async":
var c__14535__auto___18384 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__18357,c__14535__auto___18384,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async){
return (function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = ((function (__18357,c__14535__auto___18384,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async){
return (function (state_15484){
var state_val_15485 = (state_15484[(1)]);
if((state_val_15485 === (1))){
var state_15484__$1 = state_15484;
var statearr_15490_18386 = state_15484__$1;
(statearr_15490_18386[(2)] = null);

(statearr_15490_18386[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15485 === (2))){
var state_15484__$1 = state_15484;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15484__$1,(4),jobs);
} else {
if((state_val_15485 === (3))){
var inst_15482 = (state_15484[(2)]);
var state_15484__$1 = state_15484;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15484__$1,inst_15482);
} else {
if((state_val_15485 === (4))){
var inst_15473 = (state_15484[(2)]);
var inst_15474 = async(inst_15473);
var state_15484__$1 = state_15484;
if(cljs.core.truth_(inst_15474)){
var statearr_15492_18387 = state_15484__$1;
(statearr_15492_18387[(1)] = (5));

} else {
var statearr_15493_18388 = state_15484__$1;
(statearr_15493_18388[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15485 === (5))){
var state_15484__$1 = state_15484;
var statearr_15494_18389 = state_15484__$1;
(statearr_15494_18389[(2)] = null);

(statearr_15494_18389[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15485 === (6))){
var state_15484__$1 = state_15484;
var statearr_15495_18390 = state_15484__$1;
(statearr_15495_18390[(2)] = null);

(statearr_15495_18390[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15485 === (7))){
var inst_15480 = (state_15484[(2)]);
var state_15484__$1 = state_15484;
var statearr_15496_18391 = state_15484__$1;
(statearr_15496_18391[(2)] = inst_15480);

(statearr_15496_18391[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__18357,c__14535__auto___18384,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async))
;
return ((function (__18357,switch__14266__auto__,c__14535__auto___18384,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0 = (function (){
var statearr_15498 = [null,null,null,null,null,null,null];
(statearr_15498[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__);

(statearr_15498[(1)] = (1));

return statearr_15498;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1 = (function (state_15484){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_15484);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e15499){var ex__14270__auto__ = e15499;
var statearr_15500_18392 = state_15484;
(statearr_15500_18392[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_15484[(4)]))){
var statearr_15501_18393 = state_15484;
(statearr_15501_18393[(1)] = cljs.core.first((state_15484[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18394 = state_15484;
state_15484 = G__18394;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__ = function(state_15484){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1.call(this,state_15484);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__;
})()
;})(__18357,switch__14266__auto__,c__14535__auto___18384,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async))
})();
var state__14537__auto__ = (function (){var statearr_15502 = f__14536__auto__();
(statearr_15502[(6)] = c__14535__auto___18384);

return statearr_15502;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
});})(__18357,c__14535__auto___18384,G__15391_18358,G__15391_18359__$1,n__5741__auto___18356,jobs,results,process__$1,async))
);


break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__15391_18359__$1))));

}

var G__18395 = (__18357 + (1));
__18357 = G__18395;
continue;
} else {
}
break;
}

var c__14535__auto___18396 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_15525){
var state_val_15526 = (state_15525[(1)]);
if((state_val_15526 === (7))){
var inst_15521 = (state_15525[(2)]);
var state_15525__$1 = state_15525;
var statearr_15527_18397 = state_15525__$1;
(statearr_15527_18397[(2)] = inst_15521);

(statearr_15527_18397[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15526 === (1))){
var state_15525__$1 = state_15525;
var statearr_15528_18408 = state_15525__$1;
(statearr_15528_18408[(2)] = null);

(statearr_15528_18408[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15526 === (4))){
var inst_15505 = (state_15525[(7)]);
var inst_15505__$1 = (state_15525[(2)]);
var inst_15506 = (inst_15505__$1 == null);
var state_15525__$1 = (function (){var statearr_15529 = state_15525;
(statearr_15529[(7)] = inst_15505__$1);

return statearr_15529;
})();
if(cljs.core.truth_(inst_15506)){
var statearr_15531_18418 = state_15525__$1;
(statearr_15531_18418[(1)] = (5));

} else {
var statearr_15532_18422 = state_15525__$1;
(statearr_15532_18422[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15526 === (6))){
var inst_15505 = (state_15525[(7)]);
var inst_15510 = (state_15525[(8)]);
var inst_15510__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_15512 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_15513 = [inst_15505,inst_15510__$1];
var inst_15514 = (new cljs.core.PersistentVector(null,2,(5),inst_15512,inst_15513,null));
var state_15525__$1 = (function (){var statearr_15534 = state_15525;
(statearr_15534[(8)] = inst_15510__$1);

return statearr_15534;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15525__$1,(8),jobs,inst_15514);
} else {
if((state_val_15526 === (3))){
var inst_15523 = (state_15525[(2)]);
var state_15525__$1 = state_15525;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15525__$1,inst_15523);
} else {
if((state_val_15526 === (2))){
var state_15525__$1 = state_15525;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15525__$1,(4),from);
} else {
if((state_val_15526 === (9))){
var inst_15518 = (state_15525[(2)]);
var state_15525__$1 = (function (){var statearr_15536 = state_15525;
(statearr_15536[(9)] = inst_15518);

return statearr_15536;
})();
var statearr_15539_18446 = state_15525__$1;
(statearr_15539_18446[(2)] = null);

(statearr_15539_18446[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15526 === (5))){
var inst_15508 = cljs.core.async.close_BANG_(jobs);
var state_15525__$1 = state_15525;
var statearr_15541_18450 = state_15525__$1;
(statearr_15541_18450[(2)] = inst_15508);

(statearr_15541_18450[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15526 === (8))){
var inst_15510 = (state_15525[(8)]);
var inst_15516 = (state_15525[(2)]);
var state_15525__$1 = (function (){var statearr_15543 = state_15525;
(statearr_15543[(10)] = inst_15516);

return statearr_15543;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15525__$1,(9),results,inst_15510);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0 = (function (){
var statearr_15544 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_15544[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__);

(statearr_15544[(1)] = (1));

return statearr_15544;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1 = (function (state_15525){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_15525);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e15546){var ex__14270__auto__ = e15546;
var statearr_15547_18457 = state_15525;
(statearr_15547_18457[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_15525[(4)]))){
var statearr_15548_18458 = state_15525;
(statearr_15548_18458[(1)] = cljs.core.first((state_15525[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18459 = state_15525;
state_15525 = G__18459;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__ = function(state_15525){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1.call(this,state_15525);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_15549 = f__14536__auto__();
(statearr_15549[(6)] = c__14535__auto___18396);

return statearr_15549;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


var c__14535__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_15588){
var state_val_15589 = (state_15588[(1)]);
if((state_val_15589 === (7))){
var inst_15584 = (state_15588[(2)]);
var state_15588__$1 = state_15588;
var statearr_15590_18461 = state_15588__$1;
(statearr_15590_18461[(2)] = inst_15584);

(statearr_15590_18461[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (20))){
var state_15588__$1 = state_15588;
var statearr_15591_18462 = state_15588__$1;
(statearr_15591_18462[(2)] = null);

(statearr_15591_18462[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (1))){
var state_15588__$1 = state_15588;
var statearr_15592_18463 = state_15588__$1;
(statearr_15592_18463[(2)] = null);

(statearr_15592_18463[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (4))){
var inst_15552 = (state_15588[(7)]);
var inst_15552__$1 = (state_15588[(2)]);
var inst_15553 = (inst_15552__$1 == null);
var state_15588__$1 = (function (){var statearr_15594 = state_15588;
(statearr_15594[(7)] = inst_15552__$1);

return statearr_15594;
})();
if(cljs.core.truth_(inst_15553)){
var statearr_15595_18464 = state_15588__$1;
(statearr_15595_18464[(1)] = (5));

} else {
var statearr_15596_18466 = state_15588__$1;
(statearr_15596_18466[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (15))){
var inst_15566 = (state_15588[(8)]);
var state_15588__$1 = state_15588;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15588__$1,(18),to,inst_15566);
} else {
if((state_val_15589 === (21))){
var inst_15579 = (state_15588[(2)]);
var state_15588__$1 = state_15588;
var statearr_15597_18467 = state_15588__$1;
(statearr_15597_18467[(2)] = inst_15579);

(statearr_15597_18467[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (13))){
var inst_15581 = (state_15588[(2)]);
var state_15588__$1 = (function (){var statearr_15598 = state_15588;
(statearr_15598[(9)] = inst_15581);

return statearr_15598;
})();
var statearr_15600_18468 = state_15588__$1;
(statearr_15600_18468[(2)] = null);

(statearr_15600_18468[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (6))){
var inst_15552 = (state_15588[(7)]);
var state_15588__$1 = state_15588;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15588__$1,(11),inst_15552);
} else {
if((state_val_15589 === (17))){
var inst_15574 = (state_15588[(2)]);
var state_15588__$1 = state_15588;
if(cljs.core.truth_(inst_15574)){
var statearr_15605_18469 = state_15588__$1;
(statearr_15605_18469[(1)] = (19));

} else {
var statearr_15606_18470 = state_15588__$1;
(statearr_15606_18470[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (3))){
var inst_15586 = (state_15588[(2)]);
var state_15588__$1 = state_15588;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15588__$1,inst_15586);
} else {
if((state_val_15589 === (12))){
var inst_15562 = (state_15588[(10)]);
var state_15588__$1 = state_15588;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15588__$1,(14),inst_15562);
} else {
if((state_val_15589 === (2))){
var state_15588__$1 = state_15588;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15588__$1,(4),results);
} else {
if((state_val_15589 === (19))){
var state_15588__$1 = state_15588;
var statearr_15611_18472 = state_15588__$1;
(statearr_15611_18472[(2)] = null);

(statearr_15611_18472[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (11))){
var inst_15562 = (state_15588[(2)]);
var state_15588__$1 = (function (){var statearr_15614 = state_15588;
(statearr_15614[(10)] = inst_15562);

return statearr_15614;
})();
var statearr_15615_18474 = state_15588__$1;
(statearr_15615_18474[(2)] = null);

(statearr_15615_18474[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (9))){
var state_15588__$1 = state_15588;
var statearr_15617_18475 = state_15588__$1;
(statearr_15617_18475[(2)] = null);

(statearr_15617_18475[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (5))){
var state_15588__$1 = state_15588;
if(cljs.core.truth_(close_QMARK_)){
var statearr_15621_18476 = state_15588__$1;
(statearr_15621_18476[(1)] = (8));

} else {
var statearr_15622_18478 = state_15588__$1;
(statearr_15622_18478[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (14))){
var inst_15566 = (state_15588[(8)]);
var inst_15568 = (state_15588[(11)]);
var inst_15566__$1 = (state_15588[(2)]);
var inst_15567 = (inst_15566__$1 == null);
var inst_15568__$1 = cljs.core.not(inst_15567);
var state_15588__$1 = (function (){var statearr_15625 = state_15588;
(statearr_15625[(8)] = inst_15566__$1);

(statearr_15625[(11)] = inst_15568__$1);

return statearr_15625;
})();
if(inst_15568__$1){
var statearr_15626_18479 = state_15588__$1;
(statearr_15626_18479[(1)] = (15));

} else {
var statearr_15627_18480 = state_15588__$1;
(statearr_15627_18480[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (16))){
var inst_15568 = (state_15588[(11)]);
var state_15588__$1 = state_15588;
var statearr_15628_18481 = state_15588__$1;
(statearr_15628_18481[(2)] = inst_15568);

(statearr_15628_18481[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (10))){
var inst_15559 = (state_15588[(2)]);
var state_15588__$1 = state_15588;
var statearr_15629_18483 = state_15588__$1;
(statearr_15629_18483[(2)] = inst_15559);

(statearr_15629_18483[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (18))){
var inst_15571 = (state_15588[(2)]);
var state_15588__$1 = state_15588;
var statearr_15630_18486 = state_15588__$1;
(statearr_15630_18486[(2)] = inst_15571);

(statearr_15630_18486[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15589 === (8))){
var inst_15556 = cljs.core.async.close_BANG_(to);
var state_15588__$1 = state_15588;
var statearr_15632_18488 = state_15588__$1;
(statearr_15632_18488[(2)] = inst_15556);

(statearr_15632_18488[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0 = (function (){
var statearr_15637 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15637[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__);

(statearr_15637[(1)] = (1));

return statearr_15637;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1 = (function (state_15588){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_15588);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e15638){var ex__14270__auto__ = e15638;
var statearr_15639_18490 = state_15588;
(statearr_15639_18490[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_15588[(4)]))){
var statearr_15641_18491 = state_15588;
(statearr_15641_18491[(1)] = cljs.core.first((state_15588[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18492 = state_15588;
state_15588 = G__18492;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__ = function(state_15588){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1.call(this,state_15588);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14267__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_15642 = f__14536__auto__();
(statearr_15642[(6)] = c__14535__auto__);

return statearr_15642;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));

return c__14535__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__15646 = arguments.length;
switch (G__15646) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__15657 = arguments.length;
switch (G__15657) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__15665 = arguments.length;
switch (G__15665) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__14535__auto___18504 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_15694){
var state_val_15695 = (state_15694[(1)]);
if((state_val_15695 === (7))){
var inst_15690 = (state_15694[(2)]);
var state_15694__$1 = state_15694;
var statearr_15696_18505 = state_15694__$1;
(statearr_15696_18505[(2)] = inst_15690);

(statearr_15696_18505[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15695 === (1))){
var state_15694__$1 = state_15694;
var statearr_15697_18506 = state_15694__$1;
(statearr_15697_18506[(2)] = null);

(statearr_15697_18506[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15695 === (4))){
var inst_15670 = (state_15694[(7)]);
var inst_15670__$1 = (state_15694[(2)]);
var inst_15672 = (inst_15670__$1 == null);
var state_15694__$1 = (function (){var statearr_15698 = state_15694;
(statearr_15698[(7)] = inst_15670__$1);

return statearr_15698;
})();
if(cljs.core.truth_(inst_15672)){
var statearr_15699_18507 = state_15694__$1;
(statearr_15699_18507[(1)] = (5));

} else {
var statearr_15700_18508 = state_15694__$1;
(statearr_15700_18508[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15695 === (13))){
var state_15694__$1 = state_15694;
var statearr_15702_18509 = state_15694__$1;
(statearr_15702_18509[(2)] = null);

(statearr_15702_18509[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15695 === (6))){
var inst_15670 = (state_15694[(7)]);
var inst_15677 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_15670) : p.call(null,inst_15670));
var state_15694__$1 = state_15694;
if(cljs.core.truth_(inst_15677)){
var statearr_15703_18510 = state_15694__$1;
(statearr_15703_18510[(1)] = (9));

} else {
var statearr_15704_18511 = state_15694__$1;
(statearr_15704_18511[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15695 === (3))){
var inst_15692 = (state_15694[(2)]);
var state_15694__$1 = state_15694;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15694__$1,inst_15692);
} else {
if((state_val_15695 === (12))){
var state_15694__$1 = state_15694;
var statearr_15705_18512 = state_15694__$1;
(statearr_15705_18512[(2)] = null);

(statearr_15705_18512[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15695 === (2))){
var state_15694__$1 = state_15694;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15694__$1,(4),ch);
} else {
if((state_val_15695 === (11))){
var inst_15670 = (state_15694[(7)]);
var inst_15681 = (state_15694[(2)]);
var state_15694__$1 = state_15694;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15694__$1,(8),inst_15681,inst_15670);
} else {
if((state_val_15695 === (9))){
var state_15694__$1 = state_15694;
var statearr_15706_18513 = state_15694__$1;
(statearr_15706_18513[(2)] = tc);

(statearr_15706_18513[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15695 === (5))){
var inst_15674 = cljs.core.async.close_BANG_(tc);
var inst_15675 = cljs.core.async.close_BANG_(fc);
var state_15694__$1 = (function (){var statearr_15711 = state_15694;
(statearr_15711[(8)] = inst_15674);

return statearr_15711;
})();
var statearr_15712_18514 = state_15694__$1;
(statearr_15712_18514[(2)] = inst_15675);

(statearr_15712_18514[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15695 === (14))){
var inst_15688 = (state_15694[(2)]);
var state_15694__$1 = state_15694;
var statearr_15714_18515 = state_15694__$1;
(statearr_15714_18515[(2)] = inst_15688);

(statearr_15714_18515[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15695 === (10))){
var state_15694__$1 = state_15694;
var statearr_15716_18516 = state_15694__$1;
(statearr_15716_18516[(2)] = fc);

(statearr_15716_18516[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15695 === (8))){
var inst_15683 = (state_15694[(2)]);
var state_15694__$1 = state_15694;
if(cljs.core.truth_(inst_15683)){
var statearr_15719_18517 = state_15694__$1;
(statearr_15719_18517[(1)] = (12));

} else {
var statearr_15721_18518 = state_15694__$1;
(statearr_15721_18518[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_15725 = [null,null,null,null,null,null,null,null,null];
(statearr_15725[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_15725[(1)] = (1));

return statearr_15725;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_15694){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_15694);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e15727){var ex__14270__auto__ = e15727;
var statearr_15728_18522 = state_15694;
(statearr_15728_18522[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_15694[(4)]))){
var statearr_15729_18523 = state_15694;
(statearr_15729_18523[(1)] = cljs.core.first((state_15694[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18524 = state_15694;
state_15694 = G__18524;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_15694){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_15694);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_15731 = f__14536__auto__();
(statearr_15731[(6)] = c__14535__auto___18504);

return statearr_15731;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__14535__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_15760){
var state_val_15761 = (state_15760[(1)]);
if((state_val_15761 === (7))){
var inst_15755 = (state_15760[(2)]);
var state_15760__$1 = state_15760;
var statearr_15764_18525 = state_15760__$1;
(statearr_15764_18525[(2)] = inst_15755);

(statearr_15764_18525[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15761 === (1))){
var inst_15734 = init;
var inst_15735 = inst_15734;
var state_15760__$1 = (function (){var statearr_15765 = state_15760;
(statearr_15765[(7)] = inst_15735);

return statearr_15765;
})();
var statearr_15766_18526 = state_15760__$1;
(statearr_15766_18526[(2)] = null);

(statearr_15766_18526[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15761 === (4))){
var inst_15741 = (state_15760[(8)]);
var inst_15741__$1 = (state_15760[(2)]);
var inst_15742 = (inst_15741__$1 == null);
var state_15760__$1 = (function (){var statearr_15767 = state_15760;
(statearr_15767[(8)] = inst_15741__$1);

return statearr_15767;
})();
if(cljs.core.truth_(inst_15742)){
var statearr_15769_18527 = state_15760__$1;
(statearr_15769_18527[(1)] = (5));

} else {
var statearr_15770_18528 = state_15760__$1;
(statearr_15770_18528[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15761 === (6))){
var inst_15735 = (state_15760[(7)]);
var inst_15741 = (state_15760[(8)]);
var inst_15746 = (state_15760[(9)]);
var inst_15746__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_15735,inst_15741) : f.call(null,inst_15735,inst_15741));
var inst_15747 = cljs.core.reduced_QMARK_(inst_15746__$1);
var state_15760__$1 = (function (){var statearr_15771 = state_15760;
(statearr_15771[(9)] = inst_15746__$1);

return statearr_15771;
})();
if(inst_15747){
var statearr_15772_18531 = state_15760__$1;
(statearr_15772_18531[(1)] = (8));

} else {
var statearr_15773_18534 = state_15760__$1;
(statearr_15773_18534[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15761 === (3))){
var inst_15757 = (state_15760[(2)]);
var state_15760__$1 = state_15760;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15760__$1,inst_15757);
} else {
if((state_val_15761 === (2))){
var state_15760__$1 = state_15760;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15760__$1,(4),ch);
} else {
if((state_val_15761 === (9))){
var inst_15746 = (state_15760[(9)]);
var inst_15735 = inst_15746;
var state_15760__$1 = (function (){var statearr_15779 = state_15760;
(statearr_15779[(7)] = inst_15735);

return statearr_15779;
})();
var statearr_15780_18535 = state_15760__$1;
(statearr_15780_18535[(2)] = null);

(statearr_15780_18535[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15761 === (5))){
var inst_15735 = (state_15760[(7)]);
var state_15760__$1 = state_15760;
var statearr_15782_18536 = state_15760__$1;
(statearr_15782_18536[(2)] = inst_15735);

(statearr_15782_18536[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15761 === (10))){
var inst_15753 = (state_15760[(2)]);
var state_15760__$1 = state_15760;
var statearr_15783_18537 = state_15760__$1;
(statearr_15783_18537[(2)] = inst_15753);

(statearr_15783_18537[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15761 === (8))){
var inst_15746 = (state_15760[(9)]);
var inst_15749 = cljs.core.deref(inst_15746);
var state_15760__$1 = state_15760;
var statearr_15785_18538 = state_15760__$1;
(statearr_15785_18538[(2)] = inst_15749);

(statearr_15785_18538[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__14267__auto__ = null;
var cljs$core$async$reduce_$_state_machine__14267__auto____0 = (function (){
var statearr_15787 = [null,null,null,null,null,null,null,null,null,null];
(statearr_15787[(0)] = cljs$core$async$reduce_$_state_machine__14267__auto__);

(statearr_15787[(1)] = (1));

return statearr_15787;
});
var cljs$core$async$reduce_$_state_machine__14267__auto____1 = (function (state_15760){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_15760);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e15792){var ex__14270__auto__ = e15792;
var statearr_15793_18539 = state_15760;
(statearr_15793_18539[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_15760[(4)]))){
var statearr_15794_18540 = state_15760;
(statearr_15794_18540[(1)] = cljs.core.first((state_15760[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18541 = state_15760;
state_15760 = G__18541;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__14267__auto__ = function(state_15760){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__14267__auto____1.call(this,state_15760);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__14267__auto____0;
cljs$core$async$reduce_$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__14267__auto____1;
return cljs$core$async$reduce_$_state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_15795 = f__14536__auto__();
(statearr_15795[(6)] = c__14535__auto__);

return statearr_15795;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));

return c__14535__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__14535__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_15804){
var state_val_15805 = (state_15804[(1)]);
if((state_val_15805 === (1))){
var inst_15799 = cljs.core.async.reduce(f__$1,init,ch);
var state_15804__$1 = state_15804;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15804__$1,(2),inst_15799);
} else {
if((state_val_15805 === (2))){
var inst_15801 = (state_15804[(2)]);
var inst_15802 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_15801) : f__$1.call(null,inst_15801));
var state_15804__$1 = state_15804;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15804__$1,inst_15802);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__14267__auto__ = null;
var cljs$core$async$transduce_$_state_machine__14267__auto____0 = (function (){
var statearr_15809 = [null,null,null,null,null,null,null];
(statearr_15809[(0)] = cljs$core$async$transduce_$_state_machine__14267__auto__);

(statearr_15809[(1)] = (1));

return statearr_15809;
});
var cljs$core$async$transduce_$_state_machine__14267__auto____1 = (function (state_15804){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_15804);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e15811){var ex__14270__auto__ = e15811;
var statearr_15812_18545 = state_15804;
(statearr_15812_18545[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_15804[(4)]))){
var statearr_15813_18546 = state_15804;
(statearr_15813_18546[(1)] = cljs.core.first((state_15804[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18547 = state_15804;
state_15804 = G__18547;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__14267__auto__ = function(state_15804){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__14267__auto____1.call(this,state_15804);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__14267__auto____0;
cljs$core$async$transduce_$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__14267__auto____1;
return cljs$core$async$transduce_$_state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_15814 = f__14536__auto__();
(statearr_15814[(6)] = c__14535__auto__);

return statearr_15814;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));

return c__14535__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__15816 = arguments.length;
switch (G__15816) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__14535__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_15846){
var state_val_15847 = (state_15846[(1)]);
if((state_val_15847 === (7))){
var inst_15825 = (state_15846[(2)]);
var state_15846__$1 = state_15846;
var statearr_15850_18556 = state_15846__$1;
(statearr_15850_18556[(2)] = inst_15825);

(statearr_15850_18556[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15847 === (1))){
var inst_15819 = cljs.core.seq(coll);
var inst_15820 = inst_15819;
var state_15846__$1 = (function (){var statearr_15851 = state_15846;
(statearr_15851[(7)] = inst_15820);

return statearr_15851;
})();
var statearr_15852_18558 = state_15846__$1;
(statearr_15852_18558[(2)] = null);

(statearr_15852_18558[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15847 === (4))){
var inst_15820 = (state_15846[(7)]);
var inst_15823 = cljs.core.first(inst_15820);
var state_15846__$1 = state_15846;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15846__$1,(7),ch,inst_15823);
} else {
if((state_val_15847 === (13))){
var inst_15840 = (state_15846[(2)]);
var state_15846__$1 = state_15846;
var statearr_15859_18559 = state_15846__$1;
(statearr_15859_18559[(2)] = inst_15840);

(statearr_15859_18559[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15847 === (6))){
var inst_15828 = (state_15846[(2)]);
var state_15846__$1 = state_15846;
if(cljs.core.truth_(inst_15828)){
var statearr_15860_18560 = state_15846__$1;
(statearr_15860_18560[(1)] = (8));

} else {
var statearr_15861_18561 = state_15846__$1;
(statearr_15861_18561[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15847 === (3))){
var inst_15844 = (state_15846[(2)]);
var state_15846__$1 = state_15846;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15846__$1,inst_15844);
} else {
if((state_val_15847 === (12))){
var state_15846__$1 = state_15846;
var statearr_15862_18562 = state_15846__$1;
(statearr_15862_18562[(2)] = null);

(statearr_15862_18562[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15847 === (2))){
var inst_15820 = (state_15846[(7)]);
var state_15846__$1 = state_15846;
if(cljs.core.truth_(inst_15820)){
var statearr_15863_18563 = state_15846__$1;
(statearr_15863_18563[(1)] = (4));

} else {
var statearr_15865_18566 = state_15846__$1;
(statearr_15865_18566[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15847 === (11))){
var inst_15834 = cljs.core.async.close_BANG_(ch);
var state_15846__$1 = state_15846;
var statearr_15866_18568 = state_15846__$1;
(statearr_15866_18568[(2)] = inst_15834);

(statearr_15866_18568[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15847 === (9))){
var state_15846__$1 = state_15846;
if(cljs.core.truth_(close_QMARK_)){
var statearr_15867_18571 = state_15846__$1;
(statearr_15867_18571[(1)] = (11));

} else {
var statearr_15868_18572 = state_15846__$1;
(statearr_15868_18572[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15847 === (5))){
var inst_15820 = (state_15846[(7)]);
var state_15846__$1 = state_15846;
var statearr_15872_18573 = state_15846__$1;
(statearr_15872_18573[(2)] = inst_15820);

(statearr_15872_18573[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15847 === (10))){
var inst_15842 = (state_15846[(2)]);
var state_15846__$1 = state_15846;
var statearr_15873_18580 = state_15846__$1;
(statearr_15873_18580[(2)] = inst_15842);

(statearr_15873_18580[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15847 === (8))){
var inst_15820 = (state_15846[(7)]);
var inst_15830 = cljs.core.next(inst_15820);
var inst_15820__$1 = inst_15830;
var state_15846__$1 = (function (){var statearr_15874 = state_15846;
(statearr_15874[(7)] = inst_15820__$1);

return statearr_15874;
})();
var statearr_15875_18581 = state_15846__$1;
(statearr_15875_18581[(2)] = null);

(statearr_15875_18581[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_15882 = [null,null,null,null,null,null,null,null];
(statearr_15882[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_15882[(1)] = (1));

return statearr_15882;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_15846){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_15846);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e15883){var ex__14270__auto__ = e15883;
var statearr_15884_18591 = state_15846;
(statearr_15884_18591[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_15846[(4)]))){
var statearr_15886_18592 = state_15846;
(statearr_15886_18592[(1)] = cljs.core.first((state_15846[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18593 = state_15846;
state_15846 = G__18593;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_15846){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_15846);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_15892 = f__14536__auto__();
(statearr_15892[(6)] = c__14535__auto__);

return statearr_15892;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));

return c__14535__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__15895 = arguments.length;
switch (G__15895) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_18596 = (function (_){
var x__5498__auto__ = (((_ == null))?null:_);
var m__5499__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5499__auto__.call(null,_));
} else {
var m__5497__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5497__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_18596(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_18597 = (function (m,ch,close_QMARK_){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5499__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5497__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5497__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_18597(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_18598 = (function (m,ch){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5499__auto__.call(null,m,ch));
} else {
var m__5497__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5497__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_18598(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_18600 = (function (m){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5499__auto__.call(null,m));
} else {
var m__5497__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5497__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_18600(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15930 = (function (ch,cs,meta15931){
this.ch = ch;
this.cs = cs;
this.meta15931 = meta15931;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15930.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15932,meta15931__$1){
var self__ = this;
var _15932__$1 = this;
return (new cljs.core.async.t_cljs$core$async15930(self__.ch,self__.cs,meta15931__$1));
}));

(cljs.core.async.t_cljs$core$async15930.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15932){
var self__ = this;
var _15932__$1 = this;
return self__.meta15931;
}));

(cljs.core.async.t_cljs$core$async15930.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15930.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async15930.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15930.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async15930.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async15930.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async15930.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta15931","meta15931",1903263159,null)], null);
}));

(cljs.core.async.t_cljs$core$async15930.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15930.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15930");

(cljs.core.async.t_cljs$core$async15930.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async15930");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15930.
 */
cljs.core.async.__GT_t_cljs$core$async15930 = (function cljs$core$async$__GT_t_cljs$core$async15930(ch,cs,meta15931){
return (new cljs.core.async.t_cljs$core$async15930(ch,cs,meta15931));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async15930(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__14535__auto___18609 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_16103){
var state_val_16105 = (state_16103[(1)]);
if((state_val_16105 === (7))){
var inst_16091 = (state_16103[(2)]);
var state_16103__$1 = state_16103;
var statearr_16109_18613 = state_16103__$1;
(statearr_16109_18613[(2)] = inst_16091);

(statearr_16109_18613[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (20))){
var inst_15974 = (state_16103[(7)]);
var inst_15987 = cljs.core.first(inst_15974);
var inst_15988 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_15987,(0),null);
var inst_15989 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_15987,(1),null);
var state_16103__$1 = (function (){var statearr_16112 = state_16103;
(statearr_16112[(8)] = inst_15988);

return statearr_16112;
})();
if(cljs.core.truth_(inst_15989)){
var statearr_16113_18622 = state_16103__$1;
(statearr_16113_18622[(1)] = (22));

} else {
var statearr_16114_18623 = state_16103__$1;
(statearr_16114_18623[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (27))){
var inst_16029 = (state_16103[(9)]);
var inst_16031 = (state_16103[(10)]);
var inst_16040 = (state_16103[(11)]);
var inst_15943 = (state_16103[(12)]);
var inst_16040__$1 = cljs.core._nth(inst_16029,inst_16031);
var inst_16041 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_16040__$1,inst_15943,done);
var state_16103__$1 = (function (){var statearr_16124 = state_16103;
(statearr_16124[(11)] = inst_16040__$1);

return statearr_16124;
})();
if(cljs.core.truth_(inst_16041)){
var statearr_16125_18624 = state_16103__$1;
(statearr_16125_18624[(1)] = (30));

} else {
var statearr_16127_18628 = state_16103__$1;
(statearr_16127_18628[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (1))){
var state_16103__$1 = state_16103;
var statearr_16133_18629 = state_16103__$1;
(statearr_16133_18629[(2)] = null);

(statearr_16133_18629[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (24))){
var inst_15974 = (state_16103[(7)]);
var inst_15997 = (state_16103[(2)]);
var inst_15998 = cljs.core.next(inst_15974);
var inst_15952 = inst_15998;
var inst_15953 = null;
var inst_15954 = (0);
var inst_15955 = (0);
var state_16103__$1 = (function (){var statearr_16135 = state_16103;
(statearr_16135[(13)] = inst_15997);

(statearr_16135[(14)] = inst_15952);

(statearr_16135[(15)] = inst_15953);

(statearr_16135[(16)] = inst_15954);

(statearr_16135[(17)] = inst_15955);

return statearr_16135;
})();
var statearr_16138_18637 = state_16103__$1;
(statearr_16138_18637[(2)] = null);

(statearr_16138_18637[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (39))){
var state_16103__$1 = state_16103;
var statearr_16145_18638 = state_16103__$1;
(statearr_16145_18638[(2)] = null);

(statearr_16145_18638[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (4))){
var inst_15943 = (state_16103[(12)]);
var inst_15943__$1 = (state_16103[(2)]);
var inst_15944 = (inst_15943__$1 == null);
var state_16103__$1 = (function (){var statearr_16146 = state_16103;
(statearr_16146[(12)] = inst_15943__$1);

return statearr_16146;
})();
if(cljs.core.truth_(inst_15944)){
var statearr_16149_18640 = state_16103__$1;
(statearr_16149_18640[(1)] = (5));

} else {
var statearr_16150_18641 = state_16103__$1;
(statearr_16150_18641[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (15))){
var inst_15955 = (state_16103[(17)]);
var inst_15952 = (state_16103[(14)]);
var inst_15953 = (state_16103[(15)]);
var inst_15954 = (state_16103[(16)]);
var inst_15970 = (state_16103[(2)]);
var inst_15971 = (inst_15955 + (1));
var tmp16139 = inst_15953;
var tmp16140 = inst_15954;
var tmp16141 = inst_15952;
var inst_15952__$1 = tmp16141;
var inst_15953__$1 = tmp16139;
var inst_15954__$1 = tmp16140;
var inst_15955__$1 = inst_15971;
var state_16103__$1 = (function (){var statearr_16156 = state_16103;
(statearr_16156[(18)] = inst_15970);

(statearr_16156[(14)] = inst_15952__$1);

(statearr_16156[(15)] = inst_15953__$1);

(statearr_16156[(16)] = inst_15954__$1);

(statearr_16156[(17)] = inst_15955__$1);

return statearr_16156;
})();
var statearr_16162_18651 = state_16103__$1;
(statearr_16162_18651[(2)] = null);

(statearr_16162_18651[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (21))){
var inst_16001 = (state_16103[(2)]);
var state_16103__$1 = state_16103;
var statearr_16166_18652 = state_16103__$1;
(statearr_16166_18652[(2)] = inst_16001);

(statearr_16166_18652[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (31))){
var inst_16040 = (state_16103[(11)]);
var inst_16044 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_16040);
var state_16103__$1 = state_16103;
var statearr_16168_18657 = state_16103__$1;
(statearr_16168_18657[(2)] = inst_16044);

(statearr_16168_18657[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (32))){
var inst_16031 = (state_16103[(10)]);
var inst_16028 = (state_16103[(19)]);
var inst_16029 = (state_16103[(9)]);
var inst_16030 = (state_16103[(20)]);
var inst_16046 = (state_16103[(2)]);
var inst_16047 = (inst_16031 + (1));
var tmp16163 = inst_16028;
var tmp16164 = inst_16029;
var tmp16165 = inst_16030;
var inst_16028__$1 = tmp16163;
var inst_16029__$1 = tmp16164;
var inst_16030__$1 = tmp16165;
var inst_16031__$1 = inst_16047;
var state_16103__$1 = (function (){var statearr_16171 = state_16103;
(statearr_16171[(21)] = inst_16046);

(statearr_16171[(19)] = inst_16028__$1);

(statearr_16171[(9)] = inst_16029__$1);

(statearr_16171[(20)] = inst_16030__$1);

(statearr_16171[(10)] = inst_16031__$1);

return statearr_16171;
})();
var statearr_16172_18665 = state_16103__$1;
(statearr_16172_18665[(2)] = null);

(statearr_16172_18665[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (40))){
var inst_16061 = (state_16103[(22)]);
var inst_16065 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_16061);
var state_16103__$1 = state_16103;
var statearr_16173_18666 = state_16103__$1;
(statearr_16173_18666[(2)] = inst_16065);

(statearr_16173_18666[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (33))){
var inst_16050 = (state_16103[(23)]);
var inst_16054 = cljs.core.chunked_seq_QMARK_(inst_16050);
var state_16103__$1 = state_16103;
if(inst_16054){
var statearr_16177_18667 = state_16103__$1;
(statearr_16177_18667[(1)] = (36));

} else {
var statearr_16179_18668 = state_16103__$1;
(statearr_16179_18668[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (13))){
var inst_15964 = (state_16103[(24)]);
var inst_15967 = cljs.core.async.close_BANG_(inst_15964);
var state_16103__$1 = state_16103;
var statearr_16183_18679 = state_16103__$1;
(statearr_16183_18679[(2)] = inst_15967);

(statearr_16183_18679[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (22))){
var inst_15988 = (state_16103[(8)]);
var inst_15994 = cljs.core.async.close_BANG_(inst_15988);
var state_16103__$1 = state_16103;
var statearr_16184_18687 = state_16103__$1;
(statearr_16184_18687[(2)] = inst_15994);

(statearr_16184_18687[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (36))){
var inst_16050 = (state_16103[(23)]);
var inst_16056 = cljs.core.chunk_first(inst_16050);
var inst_16057 = cljs.core.chunk_rest(inst_16050);
var inst_16058 = cljs.core.count(inst_16056);
var inst_16028 = inst_16057;
var inst_16029 = inst_16056;
var inst_16030 = inst_16058;
var inst_16031 = (0);
var state_16103__$1 = (function (){var statearr_16187 = state_16103;
(statearr_16187[(19)] = inst_16028);

(statearr_16187[(9)] = inst_16029);

(statearr_16187[(20)] = inst_16030);

(statearr_16187[(10)] = inst_16031);

return statearr_16187;
})();
var statearr_16188_18688 = state_16103__$1;
(statearr_16188_18688[(2)] = null);

(statearr_16188_18688[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (41))){
var inst_16050 = (state_16103[(23)]);
var inst_16067 = (state_16103[(2)]);
var inst_16068 = cljs.core.next(inst_16050);
var inst_16028 = inst_16068;
var inst_16029 = null;
var inst_16030 = (0);
var inst_16031 = (0);
var state_16103__$1 = (function (){var statearr_16190 = state_16103;
(statearr_16190[(25)] = inst_16067);

(statearr_16190[(19)] = inst_16028);

(statearr_16190[(9)] = inst_16029);

(statearr_16190[(20)] = inst_16030);

(statearr_16190[(10)] = inst_16031);

return statearr_16190;
})();
var statearr_16192_18697 = state_16103__$1;
(statearr_16192_18697[(2)] = null);

(statearr_16192_18697[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (43))){
var state_16103__$1 = state_16103;
var statearr_16193_18698 = state_16103__$1;
(statearr_16193_18698[(2)] = null);

(statearr_16193_18698[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (29))){
var inst_16076 = (state_16103[(2)]);
var state_16103__$1 = state_16103;
var statearr_16194_18699 = state_16103__$1;
(statearr_16194_18699[(2)] = inst_16076);

(statearr_16194_18699[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (44))){
var inst_16088 = (state_16103[(2)]);
var state_16103__$1 = (function (){var statearr_16196 = state_16103;
(statearr_16196[(26)] = inst_16088);

return statearr_16196;
})();
var statearr_16198_18701 = state_16103__$1;
(statearr_16198_18701[(2)] = null);

(statearr_16198_18701[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (6))){
var inst_16012 = (state_16103[(27)]);
var inst_16011 = cljs.core.deref(cs);
var inst_16012__$1 = cljs.core.keys(inst_16011);
var inst_16017 = cljs.core.count(inst_16012__$1);
var inst_16018 = cljs.core.reset_BANG_(dctr,inst_16017);
var inst_16027 = cljs.core.seq(inst_16012__$1);
var inst_16028 = inst_16027;
var inst_16029 = null;
var inst_16030 = (0);
var inst_16031 = (0);
var state_16103__$1 = (function (){var statearr_16199 = state_16103;
(statearr_16199[(27)] = inst_16012__$1);

(statearr_16199[(28)] = inst_16018);

(statearr_16199[(19)] = inst_16028);

(statearr_16199[(9)] = inst_16029);

(statearr_16199[(20)] = inst_16030);

(statearr_16199[(10)] = inst_16031);

return statearr_16199;
})();
var statearr_16203_18702 = state_16103__$1;
(statearr_16203_18702[(2)] = null);

(statearr_16203_18702[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (28))){
var inst_16028 = (state_16103[(19)]);
var inst_16050 = (state_16103[(23)]);
var inst_16050__$1 = cljs.core.seq(inst_16028);
var state_16103__$1 = (function (){var statearr_16204 = state_16103;
(statearr_16204[(23)] = inst_16050__$1);

return statearr_16204;
})();
if(inst_16050__$1){
var statearr_16209_18706 = state_16103__$1;
(statearr_16209_18706[(1)] = (33));

} else {
var statearr_16210_18707 = state_16103__$1;
(statearr_16210_18707[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (25))){
var inst_16031 = (state_16103[(10)]);
var inst_16030 = (state_16103[(20)]);
var inst_16037 = (inst_16031 < inst_16030);
var inst_16038 = inst_16037;
var state_16103__$1 = state_16103;
if(cljs.core.truth_(inst_16038)){
var statearr_16212_18720 = state_16103__$1;
(statearr_16212_18720[(1)] = (27));

} else {
var statearr_16213_18721 = state_16103__$1;
(statearr_16213_18721[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (34))){
var state_16103__$1 = state_16103;
var statearr_16214_18723 = state_16103__$1;
(statearr_16214_18723[(2)] = null);

(statearr_16214_18723[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (17))){
var state_16103__$1 = state_16103;
var statearr_16215_18724 = state_16103__$1;
(statearr_16215_18724[(2)] = null);

(statearr_16215_18724[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (3))){
var inst_16093 = (state_16103[(2)]);
var state_16103__$1 = state_16103;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16103__$1,inst_16093);
} else {
if((state_val_16105 === (12))){
var inst_16007 = (state_16103[(2)]);
var state_16103__$1 = state_16103;
var statearr_16219_18731 = state_16103__$1;
(statearr_16219_18731[(2)] = inst_16007);

(statearr_16219_18731[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (2))){
var state_16103__$1 = state_16103;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16103__$1,(4),ch);
} else {
if((state_val_16105 === (23))){
var state_16103__$1 = state_16103;
var statearr_16220_18734 = state_16103__$1;
(statearr_16220_18734[(2)] = null);

(statearr_16220_18734[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (35))){
var inst_16074 = (state_16103[(2)]);
var state_16103__$1 = state_16103;
var statearr_16222_18735 = state_16103__$1;
(statearr_16222_18735[(2)] = inst_16074);

(statearr_16222_18735[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (19))){
var inst_15974 = (state_16103[(7)]);
var inst_15978 = cljs.core.chunk_first(inst_15974);
var inst_15980 = cljs.core.chunk_rest(inst_15974);
var inst_15981 = cljs.core.count(inst_15978);
var inst_15952 = inst_15980;
var inst_15953 = inst_15978;
var inst_15954 = inst_15981;
var inst_15955 = (0);
var state_16103__$1 = (function (){var statearr_16226 = state_16103;
(statearr_16226[(14)] = inst_15952);

(statearr_16226[(15)] = inst_15953);

(statearr_16226[(16)] = inst_15954);

(statearr_16226[(17)] = inst_15955);

return statearr_16226;
})();
var statearr_16227_18737 = state_16103__$1;
(statearr_16227_18737[(2)] = null);

(statearr_16227_18737[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (11))){
var inst_15952 = (state_16103[(14)]);
var inst_15974 = (state_16103[(7)]);
var inst_15974__$1 = cljs.core.seq(inst_15952);
var state_16103__$1 = (function (){var statearr_16228 = state_16103;
(statearr_16228[(7)] = inst_15974__$1);

return statearr_16228;
})();
if(inst_15974__$1){
var statearr_16229_18738 = state_16103__$1;
(statearr_16229_18738[(1)] = (16));

} else {
var statearr_16230_18739 = state_16103__$1;
(statearr_16230_18739[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (9))){
var inst_16009 = (state_16103[(2)]);
var state_16103__$1 = state_16103;
var statearr_16233_18740 = state_16103__$1;
(statearr_16233_18740[(2)] = inst_16009);

(statearr_16233_18740[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (5))){
var inst_15950 = cljs.core.deref(cs);
var inst_15951 = cljs.core.seq(inst_15950);
var inst_15952 = inst_15951;
var inst_15953 = null;
var inst_15954 = (0);
var inst_15955 = (0);
var state_16103__$1 = (function (){var statearr_16238 = state_16103;
(statearr_16238[(14)] = inst_15952);

(statearr_16238[(15)] = inst_15953);

(statearr_16238[(16)] = inst_15954);

(statearr_16238[(17)] = inst_15955);

return statearr_16238;
})();
var statearr_16241_18742 = state_16103__$1;
(statearr_16241_18742[(2)] = null);

(statearr_16241_18742[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (14))){
var state_16103__$1 = state_16103;
var statearr_16242_18743 = state_16103__$1;
(statearr_16242_18743[(2)] = null);

(statearr_16242_18743[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (45))){
var inst_16085 = (state_16103[(2)]);
var state_16103__$1 = state_16103;
var statearr_16243_18744 = state_16103__$1;
(statearr_16243_18744[(2)] = inst_16085);

(statearr_16243_18744[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (26))){
var inst_16012 = (state_16103[(27)]);
var inst_16078 = (state_16103[(2)]);
var inst_16079 = cljs.core.seq(inst_16012);
var state_16103__$1 = (function (){var statearr_16244 = state_16103;
(statearr_16244[(29)] = inst_16078);

return statearr_16244;
})();
if(inst_16079){
var statearr_16245_18750 = state_16103__$1;
(statearr_16245_18750[(1)] = (42));

} else {
var statearr_16246_18751 = state_16103__$1;
(statearr_16246_18751[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (16))){
var inst_15974 = (state_16103[(7)]);
var inst_15976 = cljs.core.chunked_seq_QMARK_(inst_15974);
var state_16103__$1 = state_16103;
if(inst_15976){
var statearr_16251_18752 = state_16103__$1;
(statearr_16251_18752[(1)] = (19));

} else {
var statearr_16252_18753 = state_16103__$1;
(statearr_16252_18753[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (38))){
var inst_16071 = (state_16103[(2)]);
var state_16103__$1 = state_16103;
var statearr_16255_18754 = state_16103__$1;
(statearr_16255_18754[(2)] = inst_16071);

(statearr_16255_18754[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (30))){
var state_16103__$1 = state_16103;
var statearr_16256_18755 = state_16103__$1;
(statearr_16256_18755[(2)] = null);

(statearr_16256_18755[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (10))){
var inst_15953 = (state_16103[(15)]);
var inst_15955 = (state_16103[(17)]);
var inst_15963 = cljs.core._nth(inst_15953,inst_15955);
var inst_15964 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_15963,(0),null);
var inst_15965 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_15963,(1),null);
var state_16103__$1 = (function (){var statearr_16257 = state_16103;
(statearr_16257[(24)] = inst_15964);

return statearr_16257;
})();
if(cljs.core.truth_(inst_15965)){
var statearr_16258_18760 = state_16103__$1;
(statearr_16258_18760[(1)] = (13));

} else {
var statearr_16259_18765 = state_16103__$1;
(statearr_16259_18765[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (18))){
var inst_16005 = (state_16103[(2)]);
var state_16103__$1 = state_16103;
var statearr_16261_18766 = state_16103__$1;
(statearr_16261_18766[(2)] = inst_16005);

(statearr_16261_18766[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (42))){
var state_16103__$1 = state_16103;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16103__$1,(45),dchan);
} else {
if((state_val_16105 === (37))){
var inst_16050 = (state_16103[(23)]);
var inst_16061 = (state_16103[(22)]);
var inst_15943 = (state_16103[(12)]);
var inst_16061__$1 = cljs.core.first(inst_16050);
var inst_16062 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_16061__$1,inst_15943,done);
var state_16103__$1 = (function (){var statearr_16265 = state_16103;
(statearr_16265[(22)] = inst_16061__$1);

return statearr_16265;
})();
if(cljs.core.truth_(inst_16062)){
var statearr_16267_18793 = state_16103__$1;
(statearr_16267_18793[(1)] = (39));

} else {
var statearr_16269_18794 = state_16103__$1;
(statearr_16269_18794[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16105 === (8))){
var inst_15955 = (state_16103[(17)]);
var inst_15954 = (state_16103[(16)]);
var inst_15957 = (inst_15955 < inst_15954);
var inst_15958 = inst_15957;
var state_16103__$1 = state_16103;
if(cljs.core.truth_(inst_15958)){
var statearr_16270_18795 = state_16103__$1;
(statearr_16270_18795[(1)] = (10));

} else {
var statearr_16277_18796 = state_16103__$1;
(statearr_16277_18796[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__14267__auto__ = null;
var cljs$core$async$mult_$_state_machine__14267__auto____0 = (function (){
var statearr_16278 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16278[(0)] = cljs$core$async$mult_$_state_machine__14267__auto__);

(statearr_16278[(1)] = (1));

return statearr_16278;
});
var cljs$core$async$mult_$_state_machine__14267__auto____1 = (function (state_16103){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_16103);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e16279){var ex__14270__auto__ = e16279;
var statearr_16280_18813 = state_16103;
(statearr_16280_18813[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_16103[(4)]))){
var statearr_16281_18815 = state_16103;
(statearr_16281_18815[(1)] = cljs.core.first((state_16103[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18822 = state_16103;
state_16103 = G__18822;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__14267__auto__ = function(state_16103){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__14267__auto____1.call(this,state_16103);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__14267__auto____0;
cljs$core$async$mult_$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__14267__auto____1;
return cljs$core$async$mult_$_state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_16289 = f__14536__auto__();
(statearr_16289[(6)] = c__14535__auto___18609);

return statearr_16289;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__16298 = arguments.length;
switch (G__16298) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_18830 = (function (m,ch){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5499__auto__.call(null,m,ch));
} else {
var m__5497__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5497__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_18830(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_18841 = (function (m,ch){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5499__auto__.call(null,m,ch));
} else {
var m__5497__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5497__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_18841(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_18849 = (function (m){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5499__auto__.call(null,m));
} else {
var m__5497__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5497__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_18849(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_18855 = (function (m,state_map){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5499__auto__.call(null,m,state_map));
} else {
var m__5497__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5497__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_18855(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_18864 = (function (m,mode){
var x__5498__auto__ = (((m == null))?null:m);
var m__5499__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5499__auto__.call(null,m,mode));
} else {
var m__5497__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5497__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_18864(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5882__auto__ = [];
var len__5876__auto___18872 = arguments.length;
var i__5877__auto___18873 = (0);
while(true){
if((i__5877__auto___18873 < len__5876__auto___18872)){
args__5882__auto__.push((arguments[i__5877__auto___18873]));

var G__18879 = (i__5877__auto___18873 + (1));
i__5877__auto___18873 = G__18879;
continue;
} else {
}
break;
}

var argseq__5883__auto__ = ((((3) < args__5882__auto__.length))?(new cljs.core.IndexedSeq(args__5882__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5883__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__16406){
var map__16407 = p__16406;
var map__16407__$1 = cljs.core.__destructure_map(map__16407);
var opts = map__16407__$1;
var statearr_16410_18880 = state;
(statearr_16410_18880[(1)] = cont_block);


var temp__5823__auto__ = cljs.core.async.do_alts((function (val){
var statearr_16421_18881 = state;
(statearr_16421_18881[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5823__auto__)){
var cb = temp__5823__auto__;
var statearr_16425_18882 = state;
(statearr_16425_18882[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq16392){
var G__16393 = cljs.core.first(seq16392);
var seq16392__$1 = cljs.core.next(seq16392);
var G__16394 = cljs.core.first(seq16392__$1);
var seq16392__$2 = cljs.core.next(seq16392__$1);
var G__16395 = cljs.core.first(seq16392__$2);
var seq16392__$3 = cljs.core.next(seq16392__$2);
var self__5861__auto__ = this;
return self__5861__auto__.cljs$core$IFn$_invoke$arity$variadic(G__16393,G__16394,G__16395,seq16392__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16486 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta16487){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta16487 = meta16487;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16486.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16488,meta16487__$1){
var self__ = this;
var _16488__$1 = this;
return (new cljs.core.async.t_cljs$core$async16486(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta16487__$1));
}));

(cljs.core.async.t_cljs$core$async16486.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16488){
var self__ = this;
var _16488__$1 = this;
return self__.meta16487;
}));

(cljs.core.async.t_cljs$core$async16486.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16486.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async16486.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16486.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async16486.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async16486.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async16486.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async16486.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"mode must be one of: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)))+"\n"+"(solo-modes mode)")));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async16486.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta16487","meta16487",-89830971,null)], null);
}));

(cljs.core.async.t_cljs$core$async16486.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16486.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16486");

(cljs.core.async.t_cljs$core$async16486.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async16486");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16486.
 */
cljs.core.async.__GT_t_cljs$core$async16486 = (function cljs$core$async$__GT_t_cljs$core$async16486(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta16487){
return (new cljs.core.async.t_cljs$core$async16486(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta16487));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && (cljs.core.seq(solos))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async16486(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__14535__auto___18890 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_16619){
var state_val_16620 = (state_16619[(1)]);
if((state_val_16620 === (7))){
var inst_16579 = (state_16619[(2)]);
var state_16619__$1 = state_16619;
if(cljs.core.truth_(inst_16579)){
var statearr_16622_18894 = state_16619__$1;
(statearr_16622_18894[(1)] = (8));

} else {
var statearr_16623_18895 = state_16619__$1;
(statearr_16623_18895[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (20))){
var inst_16572 = (state_16619[(7)]);
var state_16619__$1 = state_16619;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16619__$1,(23),out,inst_16572);
} else {
if((state_val_16620 === (1))){
var inst_16545 = calc_state();
var inst_16546 = cljs.core.__destructure_map(inst_16545);
var inst_16547 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16546,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_16548 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16546,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_16549 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16546,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_16550 = inst_16545;
var state_16619__$1 = (function (){var statearr_16631 = state_16619;
(statearr_16631[(8)] = inst_16547);

(statearr_16631[(9)] = inst_16548);

(statearr_16631[(10)] = inst_16549);

(statearr_16631[(11)] = inst_16550);

return statearr_16631;
})();
var statearr_16633_18900 = state_16619__$1;
(statearr_16633_18900[(2)] = null);

(statearr_16633_18900[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (24))){
var inst_16553 = (state_16619[(12)]);
var inst_16550 = inst_16553;
var state_16619__$1 = (function (){var statearr_16634 = state_16619;
(statearr_16634[(11)] = inst_16550);

return statearr_16634;
})();
var statearr_16638_18904 = state_16619__$1;
(statearr_16638_18904[(2)] = null);

(statearr_16638_18904[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (4))){
var inst_16572 = (state_16619[(7)]);
var inst_16574 = (state_16619[(13)]);
var inst_16571 = (state_16619[(2)]);
var inst_16572__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16571,(0),null);
var inst_16573 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16571,(1),null);
var inst_16574__$1 = (inst_16572__$1 == null);
var state_16619__$1 = (function (){var statearr_16639 = state_16619;
(statearr_16639[(7)] = inst_16572__$1);

(statearr_16639[(14)] = inst_16573);

(statearr_16639[(13)] = inst_16574__$1);

return statearr_16639;
})();
if(cljs.core.truth_(inst_16574__$1)){
var statearr_16640_18908 = state_16619__$1;
(statearr_16640_18908[(1)] = (5));

} else {
var statearr_16641_18909 = state_16619__$1;
(statearr_16641_18909[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (15))){
var inst_16554 = (state_16619[(15)]);
var inst_16593 = (state_16619[(16)]);
var inst_16593__$1 = cljs.core.empty_QMARK_(inst_16554);
var state_16619__$1 = (function (){var statearr_16642 = state_16619;
(statearr_16642[(16)] = inst_16593__$1);

return statearr_16642;
})();
if(inst_16593__$1){
var statearr_16643_18910 = state_16619__$1;
(statearr_16643_18910[(1)] = (17));

} else {
var statearr_16644_18911 = state_16619__$1;
(statearr_16644_18911[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (21))){
var inst_16553 = (state_16619[(12)]);
var inst_16550 = inst_16553;
var state_16619__$1 = (function (){var statearr_16645 = state_16619;
(statearr_16645[(11)] = inst_16550);

return statearr_16645;
})();
var statearr_16646_18912 = state_16619__$1;
(statearr_16646_18912[(2)] = null);

(statearr_16646_18912[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (13))){
var inst_16586 = (state_16619[(2)]);
var inst_16587 = calc_state();
var inst_16550 = inst_16587;
var state_16619__$1 = (function (){var statearr_16647 = state_16619;
(statearr_16647[(17)] = inst_16586);

(statearr_16647[(11)] = inst_16550);

return statearr_16647;
})();
var statearr_16648_18913 = state_16619__$1;
(statearr_16648_18913[(2)] = null);

(statearr_16648_18913[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (22))){
var inst_16613 = (state_16619[(2)]);
var state_16619__$1 = state_16619;
var statearr_16650_18914 = state_16619__$1;
(statearr_16650_18914[(2)] = inst_16613);

(statearr_16650_18914[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (6))){
var inst_16573 = (state_16619[(14)]);
var inst_16577 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_16573,change);
var state_16619__$1 = state_16619;
var statearr_16651_18915 = state_16619__$1;
(statearr_16651_18915[(2)] = inst_16577);

(statearr_16651_18915[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (25))){
var state_16619__$1 = state_16619;
var statearr_16652_18918 = state_16619__$1;
(statearr_16652_18918[(2)] = null);

(statearr_16652_18918[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (17))){
var inst_16555 = (state_16619[(18)]);
var inst_16573 = (state_16619[(14)]);
var inst_16595 = (inst_16555.cljs$core$IFn$_invoke$arity$1 ? inst_16555.cljs$core$IFn$_invoke$arity$1(inst_16573) : inst_16555.call(null,inst_16573));
var inst_16596 = cljs.core.not(inst_16595);
var state_16619__$1 = state_16619;
var statearr_16653_18919 = state_16619__$1;
(statearr_16653_18919[(2)] = inst_16596);

(statearr_16653_18919[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (3))){
var inst_16617 = (state_16619[(2)]);
var state_16619__$1 = state_16619;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16619__$1,inst_16617);
} else {
if((state_val_16620 === (12))){
var state_16619__$1 = state_16619;
var statearr_16654_18921 = state_16619__$1;
(statearr_16654_18921[(2)] = null);

(statearr_16654_18921[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (2))){
var inst_16550 = (state_16619[(11)]);
var inst_16553 = (state_16619[(12)]);
var inst_16553__$1 = cljs.core.__destructure_map(inst_16550);
var inst_16554 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16553__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_16555 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16553__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_16566 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16553__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_16619__$1 = (function (){var statearr_16655 = state_16619;
(statearr_16655[(12)] = inst_16553__$1);

(statearr_16655[(15)] = inst_16554);

(statearr_16655[(18)] = inst_16555);

return statearr_16655;
})();
return cljs.core.async.ioc_alts_BANG_(state_16619__$1,(4),inst_16566);
} else {
if((state_val_16620 === (23))){
var inst_16604 = (state_16619[(2)]);
var state_16619__$1 = state_16619;
if(cljs.core.truth_(inst_16604)){
var statearr_16656_18928 = state_16619__$1;
(statearr_16656_18928[(1)] = (24));

} else {
var statearr_16657_18929 = state_16619__$1;
(statearr_16657_18929[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (19))){
var inst_16599 = (state_16619[(2)]);
var state_16619__$1 = state_16619;
var statearr_16665_18930 = state_16619__$1;
(statearr_16665_18930[(2)] = inst_16599);

(statearr_16665_18930[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (11))){
var inst_16573 = (state_16619[(14)]);
var inst_16583 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_16573);
var state_16619__$1 = state_16619;
var statearr_16670_18935 = state_16619__$1;
(statearr_16670_18935[(2)] = inst_16583);

(statearr_16670_18935[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (9))){
var inst_16554 = (state_16619[(15)]);
var inst_16573 = (state_16619[(14)]);
var inst_16590 = (state_16619[(19)]);
var inst_16590__$1 = (inst_16554.cljs$core$IFn$_invoke$arity$1 ? inst_16554.cljs$core$IFn$_invoke$arity$1(inst_16573) : inst_16554.call(null,inst_16573));
var state_16619__$1 = (function (){var statearr_16671 = state_16619;
(statearr_16671[(19)] = inst_16590__$1);

return statearr_16671;
})();
if(cljs.core.truth_(inst_16590__$1)){
var statearr_16678_18936 = state_16619__$1;
(statearr_16678_18936[(1)] = (14));

} else {
var statearr_16679_18937 = state_16619__$1;
(statearr_16679_18937[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (5))){
var inst_16574 = (state_16619[(13)]);
var state_16619__$1 = state_16619;
var statearr_16682_18938 = state_16619__$1;
(statearr_16682_18938[(2)] = inst_16574);

(statearr_16682_18938[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (14))){
var inst_16590 = (state_16619[(19)]);
var state_16619__$1 = state_16619;
var statearr_16683_18939 = state_16619__$1;
(statearr_16683_18939[(2)] = inst_16590);

(statearr_16683_18939[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (26))){
var inst_16609 = (state_16619[(2)]);
var state_16619__$1 = state_16619;
var statearr_16685_18940 = state_16619__$1;
(statearr_16685_18940[(2)] = inst_16609);

(statearr_16685_18940[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (16))){
var inst_16601 = (state_16619[(2)]);
var state_16619__$1 = state_16619;
if(cljs.core.truth_(inst_16601)){
var statearr_16686_18941 = state_16619__$1;
(statearr_16686_18941[(1)] = (20));

} else {
var statearr_16687_18942 = state_16619__$1;
(statearr_16687_18942[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (10))){
var inst_16615 = (state_16619[(2)]);
var state_16619__$1 = state_16619;
var statearr_16688_18943 = state_16619__$1;
(statearr_16688_18943[(2)] = inst_16615);

(statearr_16688_18943[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (18))){
var inst_16593 = (state_16619[(16)]);
var state_16619__$1 = state_16619;
var statearr_16691_18944 = state_16619__$1;
(statearr_16691_18944[(2)] = inst_16593);

(statearr_16691_18944[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16620 === (8))){
var inst_16572 = (state_16619[(7)]);
var inst_16581 = (inst_16572 == null);
var state_16619__$1 = state_16619;
if(cljs.core.truth_(inst_16581)){
var statearr_16702_18945 = state_16619__$1;
(statearr_16702_18945[(1)] = (11));

} else {
var statearr_16703_18946 = state_16619__$1;
(statearr_16703_18946[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__14267__auto__ = null;
var cljs$core$async$mix_$_state_machine__14267__auto____0 = (function (){
var statearr_16704 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16704[(0)] = cljs$core$async$mix_$_state_machine__14267__auto__);

(statearr_16704[(1)] = (1));

return statearr_16704;
});
var cljs$core$async$mix_$_state_machine__14267__auto____1 = (function (state_16619){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_16619);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e16708){var ex__14270__auto__ = e16708;
var statearr_16714_18947 = state_16619;
(statearr_16714_18947[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_16619[(4)]))){
var statearr_16717_18948 = state_16619;
(statearr_16717_18948[(1)] = cljs.core.first((state_16619[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18949 = state_16619;
state_16619 = G__18949;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__14267__auto__ = function(state_16619){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__14267__auto____1.call(this,state_16619);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__14267__auto____0;
cljs$core$async$mix_$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__14267__auto____1;
return cljs$core$async$mix_$_state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_16728 = f__14536__auto__();
(statearr_16728[(6)] = c__14535__auto___18890);

return statearr_16728;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_18952 = (function (p,v,ch,close_QMARK_){
var x__5498__auto__ = (((p == null))?null:p);
var m__5499__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5499__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5497__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5497__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_18952(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_18953 = (function (p,v,ch){
var x__5498__auto__ = (((p == null))?null:p);
var m__5499__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5499__auto__.call(null,p,v,ch));
} else {
var m__5497__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5497__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_18953(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_18958 = (function() {
var G__18959 = null;
var G__18959__1 = (function (p){
var x__5498__auto__ = (((p == null))?null:p);
var m__5499__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5499__auto__.call(null,p));
} else {
var m__5497__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5497__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__18959__2 = (function (p,v){
var x__5498__auto__ = (((p == null))?null:p);
var m__5499__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5498__auto__)]);
if((!((m__5499__auto__ == null)))){
return (m__5499__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5499__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5499__auto__.call(null,p,v));
} else {
var m__5497__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5497__auto__ == null)))){
return (m__5497__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5497__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5497__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__18959 = function(p,v){
switch(arguments.length){
case 1:
return G__18959__1.call(this,p);
case 2:
return G__18959__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__18959.cljs$core$IFn$_invoke$arity$1 = G__18959__1;
G__18959.cljs$core$IFn$_invoke$arity$2 = G__18959__2;
return G__18959;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__16784 = arguments.length;
switch (G__16784) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_18958(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_18958(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16813 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta16814){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta16814 = meta16814;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16813.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16815,meta16814__$1){
var self__ = this;
var _16815__$1 = this;
return (new cljs.core.async.t_cljs$core$async16813(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta16814__$1));
}));

(cljs.core.async.t_cljs$core$async16813.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16815){
var self__ = this;
var _16815__$1 = this;
return self__.meta16814;
}));

(cljs.core.async.t_cljs$core$async16813.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16813.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async16813.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16813.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async16813.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5823__auto__)){
var m = temp__5823__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async16813.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async16813.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async16813.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta16814","meta16814",1225510402,null)], null);
}));

(cljs.core.async.t_cljs$core$async16813.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16813.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16813");

(cljs.core.async.t_cljs$core$async16813.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async16813");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16813.
 */
cljs.core.async.__GT_t_cljs$core$async16813 = (function cljs$core$async$__GT_t_cljs$core$async16813(ch,topic_fn,buf_fn,mults,ensure_mult,meta16814){
return (new cljs.core.async.t_cljs$core$async16813(ch,topic_fn,buf_fn,mults,ensure_mult,meta16814));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__16807 = arguments.length;
switch (G__16807) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5142__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__16805_SHARP_){
if(cljs.core.truth_((p1__16805_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__16805_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__16805_SHARP_.call(null,topic)))){
return p1__16805_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__16805_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async16813(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__14535__auto___18976 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_16938){
var state_val_16939 = (state_16938[(1)]);
if((state_val_16939 === (7))){
var inst_16932 = (state_16938[(2)]);
var state_16938__$1 = state_16938;
var statearr_16962_18977 = state_16938__$1;
(statearr_16962_18977[(2)] = inst_16932);

(statearr_16962_18977[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (20))){
var state_16938__$1 = state_16938;
var statearr_16963_18978 = state_16938__$1;
(statearr_16963_18978[(2)] = null);

(statearr_16963_18978[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (1))){
var state_16938__$1 = state_16938;
var statearr_16971_18979 = state_16938__$1;
(statearr_16971_18979[(2)] = null);

(statearr_16971_18979[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (24))){
var inst_16915 = (state_16938[(7)]);
var inst_16924 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_16915);
var state_16938__$1 = state_16938;
var statearr_16975_18985 = state_16938__$1;
(statearr_16975_18985[(2)] = inst_16924);

(statearr_16975_18985[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (4))){
var inst_16850 = (state_16938[(8)]);
var inst_16850__$1 = (state_16938[(2)]);
var inst_16851 = (inst_16850__$1 == null);
var state_16938__$1 = (function (){var statearr_16989 = state_16938;
(statearr_16989[(8)] = inst_16850__$1);

return statearr_16989;
})();
if(cljs.core.truth_(inst_16851)){
var statearr_16993_18987 = state_16938__$1;
(statearr_16993_18987[(1)] = (5));

} else {
var statearr_16995_18988 = state_16938__$1;
(statearr_16995_18988[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (15))){
var inst_16909 = (state_16938[(2)]);
var state_16938__$1 = state_16938;
var statearr_16996_18989 = state_16938__$1;
(statearr_16996_18989[(2)] = inst_16909);

(statearr_16996_18989[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (21))){
var inst_16929 = (state_16938[(2)]);
var state_16938__$1 = (function (){var statearr_17003 = state_16938;
(statearr_17003[(9)] = inst_16929);

return statearr_17003;
})();
var statearr_17009_18990 = state_16938__$1;
(statearr_17009_18990[(2)] = null);

(statearr_17009_18990[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (13))){
var inst_16874 = (state_16938[(10)]);
var inst_16889 = cljs.core.chunked_seq_QMARK_(inst_16874);
var state_16938__$1 = state_16938;
if(inst_16889){
var statearr_17011_18991 = state_16938__$1;
(statearr_17011_18991[(1)] = (16));

} else {
var statearr_17012_18992 = state_16938__$1;
(statearr_17012_18992[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (22))){
var inst_16921 = (state_16938[(2)]);
var state_16938__$1 = state_16938;
if(cljs.core.truth_(inst_16921)){
var statearr_17030_18993 = state_16938__$1;
(statearr_17030_18993[(1)] = (23));

} else {
var statearr_17033_18994 = state_16938__$1;
(statearr_17033_18994[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (6))){
var inst_16850 = (state_16938[(8)]);
var inst_16915 = (state_16938[(7)]);
var inst_16917 = (state_16938[(11)]);
var inst_16915__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_16850) : topic_fn.call(null,inst_16850));
var inst_16916 = cljs.core.deref(mults);
var inst_16917__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_16916,inst_16915__$1);
var state_16938__$1 = (function (){var statearr_17034 = state_16938;
(statearr_17034[(7)] = inst_16915__$1);

(statearr_17034[(11)] = inst_16917__$1);

return statearr_17034;
})();
if(cljs.core.truth_(inst_16917__$1)){
var statearr_17035_18995 = state_16938__$1;
(statearr_17035_18995[(1)] = (19));

} else {
var statearr_17036_18996 = state_16938__$1;
(statearr_17036_18996[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (25))){
var inst_16926 = (state_16938[(2)]);
var state_16938__$1 = state_16938;
var statearr_17037_18997 = state_16938__$1;
(statearr_17037_18997[(2)] = inst_16926);

(statearr_17037_18997[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (17))){
var inst_16874 = (state_16938[(10)]);
var inst_16899 = cljs.core.first(inst_16874);
var inst_16901 = cljs.core.async.muxch_STAR_(inst_16899);
var inst_16902 = cljs.core.async.close_BANG_(inst_16901);
var inst_16903 = cljs.core.next(inst_16874);
var inst_16860 = inst_16903;
var inst_16861 = null;
var inst_16862 = (0);
var inst_16863 = (0);
var state_16938__$1 = (function (){var statearr_17040 = state_16938;
(statearr_17040[(12)] = inst_16902);

(statearr_17040[(13)] = inst_16860);

(statearr_17040[(14)] = inst_16861);

(statearr_17040[(15)] = inst_16862);

(statearr_17040[(16)] = inst_16863);

return statearr_17040;
})();
var statearr_17047_18998 = state_16938__$1;
(statearr_17047_18998[(2)] = null);

(statearr_17047_18998[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (3))){
var inst_16934 = (state_16938[(2)]);
var state_16938__$1 = state_16938;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16938__$1,inst_16934);
} else {
if((state_val_16939 === (12))){
var inst_16911 = (state_16938[(2)]);
var state_16938__$1 = state_16938;
var statearr_17053_18999 = state_16938__$1;
(statearr_17053_18999[(2)] = inst_16911);

(statearr_17053_18999[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (2))){
var state_16938__$1 = state_16938;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16938__$1,(4),ch);
} else {
if((state_val_16939 === (23))){
var state_16938__$1 = state_16938;
var statearr_17058_19004 = state_16938__$1;
(statearr_17058_19004[(2)] = null);

(statearr_17058_19004[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (19))){
var inst_16917 = (state_16938[(11)]);
var inst_16850 = (state_16938[(8)]);
var inst_16919 = cljs.core.async.muxch_STAR_(inst_16917);
var state_16938__$1 = state_16938;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16938__$1,(22),inst_16919,inst_16850);
} else {
if((state_val_16939 === (11))){
var inst_16860 = (state_16938[(13)]);
var inst_16874 = (state_16938[(10)]);
var inst_16874__$1 = cljs.core.seq(inst_16860);
var state_16938__$1 = (function (){var statearr_17060 = state_16938;
(statearr_17060[(10)] = inst_16874__$1);

return statearr_17060;
})();
if(inst_16874__$1){
var statearr_17062_19007 = state_16938__$1;
(statearr_17062_19007[(1)] = (13));

} else {
var statearr_17063_19008 = state_16938__$1;
(statearr_17063_19008[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (9))){
var inst_16913 = (state_16938[(2)]);
var state_16938__$1 = state_16938;
var statearr_17065_19009 = state_16938__$1;
(statearr_17065_19009[(2)] = inst_16913);

(statearr_17065_19009[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (5))){
var inst_16857 = cljs.core.deref(mults);
var inst_16858 = cljs.core.vals(inst_16857);
var inst_16859 = cljs.core.seq(inst_16858);
var inst_16860 = inst_16859;
var inst_16861 = null;
var inst_16862 = (0);
var inst_16863 = (0);
var state_16938__$1 = (function (){var statearr_17070 = state_16938;
(statearr_17070[(13)] = inst_16860);

(statearr_17070[(14)] = inst_16861);

(statearr_17070[(15)] = inst_16862);

(statearr_17070[(16)] = inst_16863);

return statearr_17070;
})();
var statearr_17071_19010 = state_16938__$1;
(statearr_17071_19010[(2)] = null);

(statearr_17071_19010[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (14))){
var state_16938__$1 = state_16938;
var statearr_17078_19011 = state_16938__$1;
(statearr_17078_19011[(2)] = null);

(statearr_17078_19011[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (16))){
var inst_16874 = (state_16938[(10)]);
var inst_16891 = cljs.core.chunk_first(inst_16874);
var inst_16895 = cljs.core.chunk_rest(inst_16874);
var inst_16896 = cljs.core.count(inst_16891);
var inst_16860 = inst_16895;
var inst_16861 = inst_16891;
var inst_16862 = inst_16896;
var inst_16863 = (0);
var state_16938__$1 = (function (){var statearr_17079 = state_16938;
(statearr_17079[(13)] = inst_16860);

(statearr_17079[(14)] = inst_16861);

(statearr_17079[(15)] = inst_16862);

(statearr_17079[(16)] = inst_16863);

return statearr_17079;
})();
var statearr_17080_19012 = state_16938__$1;
(statearr_17080_19012[(2)] = null);

(statearr_17080_19012[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (10))){
var inst_16861 = (state_16938[(14)]);
var inst_16863 = (state_16938[(16)]);
var inst_16860 = (state_16938[(13)]);
var inst_16862 = (state_16938[(15)]);
var inst_16868 = cljs.core._nth(inst_16861,inst_16863);
var inst_16869 = cljs.core.async.muxch_STAR_(inst_16868);
var inst_16870 = cljs.core.async.close_BANG_(inst_16869);
var inst_16871 = (inst_16863 + (1));
var tmp17072 = inst_16862;
var tmp17073 = inst_16860;
var tmp17074 = inst_16861;
var inst_16860__$1 = tmp17073;
var inst_16861__$1 = tmp17074;
var inst_16862__$1 = tmp17072;
var inst_16863__$1 = inst_16871;
var state_16938__$1 = (function (){var statearr_17083 = state_16938;
(statearr_17083[(17)] = inst_16870);

(statearr_17083[(13)] = inst_16860__$1);

(statearr_17083[(14)] = inst_16861__$1);

(statearr_17083[(15)] = inst_16862__$1);

(statearr_17083[(16)] = inst_16863__$1);

return statearr_17083;
})();
var statearr_17084_19020 = state_16938__$1;
(statearr_17084_19020[(2)] = null);

(statearr_17084_19020[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (18))){
var inst_16906 = (state_16938[(2)]);
var state_16938__$1 = state_16938;
var statearr_17085_19021 = state_16938__$1;
(statearr_17085_19021[(2)] = inst_16906);

(statearr_17085_19021[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16939 === (8))){
var inst_16863 = (state_16938[(16)]);
var inst_16862 = (state_16938[(15)]);
var inst_16865 = (inst_16863 < inst_16862);
var inst_16866 = inst_16865;
var state_16938__$1 = state_16938;
if(cljs.core.truth_(inst_16866)){
var statearr_17086_19028 = state_16938__$1;
(statearr_17086_19028[(1)] = (10));

} else {
var statearr_17087_19030 = state_16938__$1;
(statearr_17087_19030[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_17093 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17093[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_17093[(1)] = (1));

return statearr_17093;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_16938){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_16938);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e17094){var ex__14270__auto__ = e17094;
var statearr_17095_19031 = state_16938;
(statearr_17095_19031[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_16938[(4)]))){
var statearr_17096_19032 = state_16938;
(statearr_17096_19032[(1)] = cljs.core.first((state_16938[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19033 = state_16938;
state_16938 = G__19033;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_16938){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_16938);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_17099 = f__14536__auto__();
(statearr_17099[(6)] = c__14535__auto___18976);

return statearr_17099;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__17107 = arguments.length;
switch (G__17107) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__17113 = arguments.length;
switch (G__17113) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__17116 = arguments.length;
switch (G__17116) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__14535__auto___19054 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_17181){
var state_val_17182 = (state_17181[(1)]);
if((state_val_17182 === (7))){
var state_17181__$1 = state_17181;
var statearr_17186_19055 = state_17181__$1;
(statearr_17186_19055[(2)] = null);

(statearr_17186_19055[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (1))){
var state_17181__$1 = state_17181;
var statearr_17187_19056 = state_17181__$1;
(statearr_17187_19056[(2)] = null);

(statearr_17187_19056[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (4))){
var inst_17139 = (state_17181[(7)]);
var inst_17138 = (state_17181[(8)]);
var inst_17143 = (inst_17139 < inst_17138);
var state_17181__$1 = state_17181;
if(cljs.core.truth_(inst_17143)){
var statearr_17188_19057 = state_17181__$1;
(statearr_17188_19057[(1)] = (6));

} else {
var statearr_17189_19058 = state_17181__$1;
(statearr_17189_19058[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (15))){
var inst_17167 = (state_17181[(9)]);
var inst_17172 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_17167);
var state_17181__$1 = state_17181;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17181__$1,(17),out,inst_17172);
} else {
if((state_val_17182 === (13))){
var inst_17167 = (state_17181[(9)]);
var inst_17167__$1 = (state_17181[(2)]);
var inst_17168 = cljs.core.some(cljs.core.nil_QMARK_,inst_17167__$1);
var state_17181__$1 = (function (){var statearr_17192 = state_17181;
(statearr_17192[(9)] = inst_17167__$1);

return statearr_17192;
})();
if(cljs.core.truth_(inst_17168)){
var statearr_17194_19060 = state_17181__$1;
(statearr_17194_19060[(1)] = (14));

} else {
var statearr_17197_19061 = state_17181__$1;
(statearr_17197_19061[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (6))){
var state_17181__$1 = state_17181;
var statearr_17199_19063 = state_17181__$1;
(statearr_17199_19063[(2)] = null);

(statearr_17199_19063[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (17))){
var inst_17174 = (state_17181[(2)]);
var state_17181__$1 = (function (){var statearr_17203 = state_17181;
(statearr_17203[(10)] = inst_17174);

return statearr_17203;
})();
var statearr_17204_19064 = state_17181__$1;
(statearr_17204_19064[(2)] = null);

(statearr_17204_19064[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (3))){
var inst_17179 = (state_17181[(2)]);
var state_17181__$1 = state_17181;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17181__$1,inst_17179);
} else {
if((state_val_17182 === (12))){
var _ = (function (){var statearr_17207 = state_17181;
(statearr_17207[(4)] = cljs.core.rest((state_17181[(4)])));

return statearr_17207;
})();
var state_17181__$1 = state_17181;
var ex17201 = (state_17181__$1[(2)]);
var statearr_17208_19068 = state_17181__$1;
(statearr_17208_19068[(5)] = ex17201);


if((ex17201 instanceof Object)){
var statearr_17209_19069 = state_17181__$1;
(statearr_17209_19069[(1)] = (11));

(statearr_17209_19069[(5)] = null);

} else {
throw ex17201;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (2))){
var inst_17137 = cljs.core.reset_BANG_(dctr,cnt);
var inst_17138 = cnt;
var inst_17139 = (0);
var state_17181__$1 = (function (){var statearr_17211 = state_17181;
(statearr_17211[(11)] = inst_17137);

(statearr_17211[(8)] = inst_17138);

(statearr_17211[(7)] = inst_17139);

return statearr_17211;
})();
var statearr_17212_19070 = state_17181__$1;
(statearr_17212_19070[(2)] = null);

(statearr_17212_19070[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (11))){
var inst_17146 = (state_17181[(2)]);
var inst_17147 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_17181__$1 = (function (){var statearr_17215 = state_17181;
(statearr_17215[(12)] = inst_17146);

return statearr_17215;
})();
var statearr_17216_19071 = state_17181__$1;
(statearr_17216_19071[(2)] = inst_17147);

(statearr_17216_19071[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (9))){
var inst_17139 = (state_17181[(7)]);
var _ = (function (){var statearr_17217 = state_17181;
(statearr_17217[(4)] = cljs.core.cons((12),(state_17181[(4)])));

return statearr_17217;
})();
var inst_17153 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_17139) : chs__$1.call(null,inst_17139));
var inst_17154 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_17139) : done.call(null,inst_17139));
var inst_17155 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_17153,inst_17154);
var ___$1 = (function (){var statearr_17219 = state_17181;
(statearr_17219[(4)] = cljs.core.rest((state_17181[(4)])));

return statearr_17219;
})();
var state_17181__$1 = state_17181;
var statearr_17220_19072 = state_17181__$1;
(statearr_17220_19072[(2)] = inst_17155);

(statearr_17220_19072[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (5))){
var inst_17165 = (state_17181[(2)]);
var state_17181__$1 = (function (){var statearr_17225 = state_17181;
(statearr_17225[(13)] = inst_17165);

return statearr_17225;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17181__$1,(13),dchan);
} else {
if((state_val_17182 === (14))){
var inst_17170 = cljs.core.async.close_BANG_(out);
var state_17181__$1 = state_17181;
var statearr_17226_19073 = state_17181__$1;
(statearr_17226_19073[(2)] = inst_17170);

(statearr_17226_19073[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (16))){
var inst_17177 = (state_17181[(2)]);
var state_17181__$1 = state_17181;
var statearr_17227_19074 = state_17181__$1;
(statearr_17227_19074[(2)] = inst_17177);

(statearr_17227_19074[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (10))){
var inst_17139 = (state_17181[(7)]);
var inst_17158 = (state_17181[(2)]);
var inst_17159 = (inst_17139 + (1));
var inst_17139__$1 = inst_17159;
var state_17181__$1 = (function (){var statearr_17229 = state_17181;
(statearr_17229[(14)] = inst_17158);

(statearr_17229[(7)] = inst_17139__$1);

return statearr_17229;
})();
var statearr_17230_19075 = state_17181__$1;
(statearr_17230_19075[(2)] = null);

(statearr_17230_19075[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17182 === (8))){
var inst_17163 = (state_17181[(2)]);
var state_17181__$1 = state_17181;
var statearr_17231_19076 = state_17181__$1;
(statearr_17231_19076[(2)] = inst_17163);

(statearr_17231_19076[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_17232 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17232[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_17232[(1)] = (1));

return statearr_17232;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_17181){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_17181);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e17233){var ex__14270__auto__ = e17233;
var statearr_17234_19077 = state_17181;
(statearr_17234_19077[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_17181[(4)]))){
var statearr_17235_19078 = state_17181;
(statearr_17235_19078[(1)] = cljs.core.first((state_17181[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19079 = state_17181;
state_17181 = G__19079;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_17181){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_17181);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_17237 = f__14536__auto__();
(statearr_17237[(6)] = c__14535__auto___19054);

return statearr_17237;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__17240 = arguments.length;
switch (G__17240) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14535__auto___19082 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_17283){
var state_val_17284 = (state_17283[(1)]);
if((state_val_17284 === (7))){
var inst_17259 = (state_17283[(7)]);
var inst_17260 = (state_17283[(8)]);
var inst_17259__$1 = (state_17283[(2)]);
var inst_17260__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17259__$1,(0),null);
var inst_17261 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17259__$1,(1),null);
var inst_17262 = (inst_17260__$1 == null);
var state_17283__$1 = (function (){var statearr_17288 = state_17283;
(statearr_17288[(7)] = inst_17259__$1);

(statearr_17288[(8)] = inst_17260__$1);

(statearr_17288[(9)] = inst_17261);

return statearr_17288;
})();
if(cljs.core.truth_(inst_17262)){
var statearr_17292_19086 = state_17283__$1;
(statearr_17292_19086[(1)] = (8));

} else {
var statearr_17293_19087 = state_17283__$1;
(statearr_17293_19087[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17284 === (1))){
var inst_17247 = cljs.core.vec(chs);
var inst_17248 = inst_17247;
var state_17283__$1 = (function (){var statearr_17296 = state_17283;
(statearr_17296[(10)] = inst_17248);

return statearr_17296;
})();
var statearr_17297_19088 = state_17283__$1;
(statearr_17297_19088[(2)] = null);

(statearr_17297_19088[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17284 === (4))){
var inst_17248 = (state_17283[(10)]);
var state_17283__$1 = state_17283;
return cljs.core.async.ioc_alts_BANG_(state_17283__$1,(7),inst_17248);
} else {
if((state_val_17284 === (6))){
var inst_17278 = (state_17283[(2)]);
var state_17283__$1 = state_17283;
var statearr_17299_19089 = state_17283__$1;
(statearr_17299_19089[(2)] = inst_17278);

(statearr_17299_19089[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17284 === (3))){
var inst_17280 = (state_17283[(2)]);
var state_17283__$1 = state_17283;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17283__$1,inst_17280);
} else {
if((state_val_17284 === (2))){
var inst_17248 = (state_17283[(10)]);
var inst_17250 = cljs.core.count(inst_17248);
var inst_17251 = (inst_17250 > (0));
var state_17283__$1 = state_17283;
if(cljs.core.truth_(inst_17251)){
var statearr_17306_19093 = state_17283__$1;
(statearr_17306_19093[(1)] = (4));

} else {
var statearr_17307_19095 = state_17283__$1;
(statearr_17307_19095[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17284 === (11))){
var inst_17248 = (state_17283[(10)]);
var inst_17271 = (state_17283[(2)]);
var tmp17300 = inst_17248;
var inst_17248__$1 = tmp17300;
var state_17283__$1 = (function (){var statearr_17308 = state_17283;
(statearr_17308[(11)] = inst_17271);

(statearr_17308[(10)] = inst_17248__$1);

return statearr_17308;
})();
var statearr_17309_19100 = state_17283__$1;
(statearr_17309_19100[(2)] = null);

(statearr_17309_19100[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17284 === (9))){
var inst_17260 = (state_17283[(8)]);
var state_17283__$1 = state_17283;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17283__$1,(11),out,inst_17260);
} else {
if((state_val_17284 === (5))){
var inst_17276 = cljs.core.async.close_BANG_(out);
var state_17283__$1 = state_17283;
var statearr_17319_19104 = state_17283__$1;
(statearr_17319_19104[(2)] = inst_17276);

(statearr_17319_19104[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17284 === (10))){
var inst_17274 = (state_17283[(2)]);
var state_17283__$1 = state_17283;
var statearr_17322_19105 = state_17283__$1;
(statearr_17322_19105[(2)] = inst_17274);

(statearr_17322_19105[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17284 === (8))){
var inst_17248 = (state_17283[(10)]);
var inst_17259 = (state_17283[(7)]);
var inst_17260 = (state_17283[(8)]);
var inst_17261 = (state_17283[(9)]);
var inst_17264 = (function (){var cs = inst_17248;
var vec__17253 = inst_17259;
var v = inst_17260;
var c = inst_17261;
return (function (p1__17238_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__17238_SHARP_);
});
})();
var inst_17265 = cljs.core.filterv(inst_17264,inst_17248);
var inst_17248__$1 = inst_17265;
var state_17283__$1 = (function (){var statearr_17326 = state_17283;
(statearr_17326[(10)] = inst_17248__$1);

return statearr_17326;
})();
var statearr_17327_19107 = state_17283__$1;
(statearr_17327_19107[(2)] = null);

(statearr_17327_19107[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_17328 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17328[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_17328[(1)] = (1));

return statearr_17328;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_17283){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_17283);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e17329){var ex__14270__auto__ = e17329;
var statearr_17330_19108 = state_17283;
(statearr_17330_19108[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_17283[(4)]))){
var statearr_17331_19109 = state_17283;
(statearr_17331_19109[(1)] = cljs.core.first((state_17283[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19110 = state_17283;
state_17283 = G__19110;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_17283){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_17283);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_17335 = f__14536__auto__();
(statearr_17335[(6)] = c__14535__auto___19082);

return statearr_17335;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__17351 = arguments.length;
switch (G__17351) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14535__auto___19112 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_17380){
var state_val_17381 = (state_17380[(1)]);
if((state_val_17381 === (7))){
var inst_17362 = (state_17380[(7)]);
var inst_17362__$1 = (state_17380[(2)]);
var inst_17363 = (inst_17362__$1 == null);
var inst_17364 = cljs.core.not(inst_17363);
var state_17380__$1 = (function (){var statearr_17384 = state_17380;
(statearr_17384[(7)] = inst_17362__$1);

return statearr_17384;
})();
if(inst_17364){
var statearr_17385_19114 = state_17380__$1;
(statearr_17385_19114[(1)] = (8));

} else {
var statearr_17389_19115 = state_17380__$1;
(statearr_17389_19115[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17381 === (1))){
var inst_17357 = (0);
var state_17380__$1 = (function (){var statearr_17390 = state_17380;
(statearr_17390[(8)] = inst_17357);

return statearr_17390;
})();
var statearr_17391_19116 = state_17380__$1;
(statearr_17391_19116[(2)] = null);

(statearr_17391_19116[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17381 === (4))){
var state_17380__$1 = state_17380;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17380__$1,(7),ch);
} else {
if((state_val_17381 === (6))){
var inst_17375 = (state_17380[(2)]);
var state_17380__$1 = state_17380;
var statearr_17393_19118 = state_17380__$1;
(statearr_17393_19118[(2)] = inst_17375);

(statearr_17393_19118[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17381 === (3))){
var inst_17377 = (state_17380[(2)]);
var inst_17378 = cljs.core.async.close_BANG_(out);
var state_17380__$1 = (function (){var statearr_17398 = state_17380;
(statearr_17398[(9)] = inst_17377);

return statearr_17398;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_17380__$1,inst_17378);
} else {
if((state_val_17381 === (2))){
var inst_17357 = (state_17380[(8)]);
var inst_17359 = (inst_17357 < n);
var state_17380__$1 = state_17380;
if(cljs.core.truth_(inst_17359)){
var statearr_17404_19120 = state_17380__$1;
(statearr_17404_19120[(1)] = (4));

} else {
var statearr_17405_19121 = state_17380__$1;
(statearr_17405_19121[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17381 === (11))){
var inst_17357 = (state_17380[(8)]);
var inst_17367 = (state_17380[(2)]);
var inst_17368 = (inst_17357 + (1));
var inst_17357__$1 = inst_17368;
var state_17380__$1 = (function (){var statearr_17406 = state_17380;
(statearr_17406[(10)] = inst_17367);

(statearr_17406[(8)] = inst_17357__$1);

return statearr_17406;
})();
var statearr_17407_19122 = state_17380__$1;
(statearr_17407_19122[(2)] = null);

(statearr_17407_19122[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17381 === (9))){
var state_17380__$1 = state_17380;
var statearr_17411_19123 = state_17380__$1;
(statearr_17411_19123[(2)] = null);

(statearr_17411_19123[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17381 === (5))){
var state_17380__$1 = state_17380;
var statearr_17412_19124 = state_17380__$1;
(statearr_17412_19124[(2)] = null);

(statearr_17412_19124[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17381 === (10))){
var inst_17372 = (state_17380[(2)]);
var state_17380__$1 = state_17380;
var statearr_17419_19125 = state_17380__$1;
(statearr_17419_19125[(2)] = inst_17372);

(statearr_17419_19125[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17381 === (8))){
var inst_17362 = (state_17380[(7)]);
var state_17380__$1 = state_17380;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17380__$1,(11),out,inst_17362);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_17427 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_17427[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_17427[(1)] = (1));

return statearr_17427;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_17380){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_17380);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e17429){var ex__14270__auto__ = e17429;
var statearr_17430_19127 = state_17380;
(statearr_17430_19127[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_17380[(4)]))){
var statearr_17431_19128 = state_17380;
(statearr_17431_19128[(1)] = cljs.core.first((state_17380[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19130 = state_17380;
state_17380 = G__19130;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_17380){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_17380);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_17442 = f__14536__auto__();
(statearr_17442[(6)] = c__14535__auto___19112);

return statearr_17442;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17490 = (function (f,ch,meta17462,_,fn1,meta17491){
this.f = f;
this.ch = ch;
this.meta17462 = meta17462;
this._ = _;
this.fn1 = fn1;
this.meta17491 = meta17491;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17490.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17492,meta17491__$1){
var self__ = this;
var _17492__$1 = this;
return (new cljs.core.async.t_cljs$core$async17490(self__.f,self__.ch,self__.meta17462,self__._,self__.fn1,meta17491__$1));
}));

(cljs.core.async.t_cljs$core$async17490.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17492){
var self__ = this;
var _17492__$1 = this;
return self__.meta17491;
}));

(cljs.core.async.t_cljs$core$async17490.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17490.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async17490.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async17490.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__17453_SHARP_){
var G__17493 = (((p1__17453_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__17453_SHARP_) : self__.f.call(null,p1__17453_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__17493) : f1.call(null,G__17493));
});
}));

(cljs.core.async.t_cljs$core$async17490.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta17462","meta17462",1631274716,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async17461","cljs.core.async/t_cljs$core$async17461",-195671815,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta17491","meta17491",1420550045,null)], null);
}));

(cljs.core.async.t_cljs$core$async17490.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17490.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17490");

(cljs.core.async.t_cljs$core$async17490.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async17490");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17490.
 */
cljs.core.async.__GT_t_cljs$core$async17490 = (function cljs$core$async$__GT_t_cljs$core$async17490(f,ch,meta17462,_,fn1,meta17491){
return (new cljs.core.async.t_cljs$core$async17490(f,ch,meta17462,_,fn1,meta17491));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17461 = (function (f,ch,meta17462){
this.f = f;
this.ch = ch;
this.meta17462 = meta17462;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17461.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17463,meta17462__$1){
var self__ = this;
var _17463__$1 = this;
return (new cljs.core.async.t_cljs$core$async17461(self__.f,self__.ch,meta17462__$1));
}));

(cljs.core.async.t_cljs$core$async17461.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17463){
var self__ = this;
var _17463__$1 = this;
return self__.meta17462;
}));

(cljs.core.async.t_cljs$core$async17461.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17461.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async17461.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async17461.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17461.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async17490(self__.f,self__.ch,self__.meta17462,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5140__auto__ = ret;
if(cljs.core.truth_(and__5140__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5140__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__17501 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__17501) : self__.f.call(null,G__17501));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async17461.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17461.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async17461.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta17462","meta17462",1631274716,null)], null);
}));

(cljs.core.async.t_cljs$core$async17461.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17461.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17461");

(cljs.core.async.t_cljs$core$async17461.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async17461");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17461.
 */
cljs.core.async.__GT_t_cljs$core$async17461 = (function cljs$core$async$__GT_t_cljs$core$async17461(f,ch,meta17462){
return (new cljs.core.async.t_cljs$core$async17461(f,ch,meta17462));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async17461(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17518 = (function (f,ch,meta17519){
this.f = f;
this.ch = ch;
this.meta17519 = meta17519;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17518.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17520,meta17519__$1){
var self__ = this;
var _17520__$1 = this;
return (new cljs.core.async.t_cljs$core$async17518(self__.f,self__.ch,meta17519__$1));
}));

(cljs.core.async.t_cljs$core$async17518.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17520){
var self__ = this;
var _17520__$1 = this;
return self__.meta17519;
}));

(cljs.core.async.t_cljs$core$async17518.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17518.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async17518.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17518.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async17518.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17518.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async17518.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta17519","meta17519",-1620793372,null)], null);
}));

(cljs.core.async.t_cljs$core$async17518.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17518.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17518");

(cljs.core.async.t_cljs$core$async17518.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async17518");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17518.
 */
cljs.core.async.__GT_t_cljs$core$async17518 = (function cljs$core$async$__GT_t_cljs$core$async17518(f,ch,meta17519){
return (new cljs.core.async.t_cljs$core$async17518(f,ch,meta17519));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async17518(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17534 = (function (p,ch,meta17535){
this.p = p;
this.ch = ch;
this.meta17535 = meta17535;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17534.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17536,meta17535__$1){
var self__ = this;
var _17536__$1 = this;
return (new cljs.core.async.t_cljs$core$async17534(self__.p,self__.ch,meta17535__$1));
}));

(cljs.core.async.t_cljs$core$async17534.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17536){
var self__ = this;
var _17536__$1 = this;
return self__.meta17535;
}));

(cljs.core.async.t_cljs$core$async17534.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17534.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async17534.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async17534.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17534.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async17534.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17534.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async17534.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta17535","meta17535",1948636629,null)], null);
}));

(cljs.core.async.t_cljs$core$async17534.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17534.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17534");

(cljs.core.async.t_cljs$core$async17534.cljs$lang$ctorPrWriter = (function (this__5434__auto__,writer__5435__auto__,opt__5436__auto__){
return cljs.core._write(writer__5435__auto__,"cljs.core.async/t_cljs$core$async17534");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17534.
 */
cljs.core.async.__GT_t_cljs$core$async17534 = (function cljs$core$async$__GT_t_cljs$core$async17534(p,ch,meta17535){
return (new cljs.core.async.t_cljs$core$async17534(p,ch,meta17535));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async17534(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__17552 = arguments.length;
switch (G__17552) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14535__auto___19145 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_17577){
var state_val_17578 = (state_17577[(1)]);
if((state_val_17578 === (7))){
var inst_17573 = (state_17577[(2)]);
var state_17577__$1 = state_17577;
var statearr_17585_19149 = state_17577__$1;
(statearr_17585_19149[(2)] = inst_17573);

(statearr_17585_19149[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17578 === (1))){
var state_17577__$1 = state_17577;
var statearr_17588_19150 = state_17577__$1;
(statearr_17588_19150[(2)] = null);

(statearr_17588_19150[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17578 === (4))){
var inst_17559 = (state_17577[(7)]);
var inst_17559__$1 = (state_17577[(2)]);
var inst_17560 = (inst_17559__$1 == null);
var state_17577__$1 = (function (){var statearr_17590 = state_17577;
(statearr_17590[(7)] = inst_17559__$1);

return statearr_17590;
})();
if(cljs.core.truth_(inst_17560)){
var statearr_17593_19151 = state_17577__$1;
(statearr_17593_19151[(1)] = (5));

} else {
var statearr_17594_19156 = state_17577__$1;
(statearr_17594_19156[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17578 === (6))){
var inst_17559 = (state_17577[(7)]);
var inst_17564 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_17559) : p.call(null,inst_17559));
var state_17577__$1 = state_17577;
if(cljs.core.truth_(inst_17564)){
var statearr_17596_19157 = state_17577__$1;
(statearr_17596_19157[(1)] = (8));

} else {
var statearr_17597_19158 = state_17577__$1;
(statearr_17597_19158[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17578 === (3))){
var inst_17575 = (state_17577[(2)]);
var state_17577__$1 = state_17577;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17577__$1,inst_17575);
} else {
if((state_val_17578 === (2))){
var state_17577__$1 = state_17577;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17577__$1,(4),ch);
} else {
if((state_val_17578 === (11))){
var inst_17567 = (state_17577[(2)]);
var state_17577__$1 = state_17577;
var statearr_17601_19159 = state_17577__$1;
(statearr_17601_19159[(2)] = inst_17567);

(statearr_17601_19159[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17578 === (9))){
var state_17577__$1 = state_17577;
var statearr_17607_19160 = state_17577__$1;
(statearr_17607_19160[(2)] = null);

(statearr_17607_19160[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17578 === (5))){
var inst_17562 = cljs.core.async.close_BANG_(out);
var state_17577__$1 = state_17577;
var statearr_17611_19161 = state_17577__$1;
(statearr_17611_19161[(2)] = inst_17562);

(statearr_17611_19161[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17578 === (10))){
var inst_17570 = (state_17577[(2)]);
var state_17577__$1 = (function (){var statearr_17612 = state_17577;
(statearr_17612[(8)] = inst_17570);

return statearr_17612;
})();
var statearr_17613_19162 = state_17577__$1;
(statearr_17613_19162[(2)] = null);

(statearr_17613_19162[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17578 === (8))){
var inst_17559 = (state_17577[(7)]);
var state_17577__$1 = state_17577;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17577__$1,(11),out,inst_17559);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_17616 = [null,null,null,null,null,null,null,null,null];
(statearr_17616[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_17616[(1)] = (1));

return statearr_17616;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_17577){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_17577);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e17620){var ex__14270__auto__ = e17620;
var statearr_17621_19167 = state_17577;
(statearr_17621_19167[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_17577[(4)]))){
var statearr_17622_19168 = state_17577;
(statearr_17622_19168[(1)] = cljs.core.first((state_17577[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19170 = state_17577;
state_17577 = G__19170;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_17577){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_17577);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_17624 = f__14536__auto__();
(statearr_17624[(6)] = c__14535__auto___19145);

return statearr_17624;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__17640 = arguments.length;
switch (G__17640) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__14535__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_17764){
var state_val_17765 = (state_17764[(1)]);
if((state_val_17765 === (7))){
var inst_17756 = (state_17764[(2)]);
var state_17764__$1 = state_17764;
var statearr_17769_19173 = state_17764__$1;
(statearr_17769_19173[(2)] = inst_17756);

(statearr_17769_19173[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (20))){
var inst_17722 = (state_17764[(7)]);
var inst_17736 = (state_17764[(2)]);
var inst_17737 = cljs.core.next(inst_17722);
var inst_17682 = inst_17737;
var inst_17683 = null;
var inst_17684 = (0);
var inst_17685 = (0);
var state_17764__$1 = (function (){var statearr_17778 = state_17764;
(statearr_17778[(8)] = inst_17736);

(statearr_17778[(9)] = inst_17682);

(statearr_17778[(10)] = inst_17683);

(statearr_17778[(11)] = inst_17684);

(statearr_17778[(12)] = inst_17685);

return statearr_17778;
})();
var statearr_17781_19174 = state_17764__$1;
(statearr_17781_19174[(2)] = null);

(statearr_17781_19174[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (1))){
var state_17764__$1 = state_17764;
var statearr_17785_19179 = state_17764__$1;
(statearr_17785_19179[(2)] = null);

(statearr_17785_19179[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (4))){
var inst_17661 = (state_17764[(13)]);
var inst_17661__$1 = (state_17764[(2)]);
var inst_17662 = (inst_17661__$1 == null);
var state_17764__$1 = (function (){var statearr_17794 = state_17764;
(statearr_17794[(13)] = inst_17661__$1);

return statearr_17794;
})();
if(cljs.core.truth_(inst_17662)){
var statearr_17796_19181 = state_17764__$1;
(statearr_17796_19181[(1)] = (5));

} else {
var statearr_17797_19182 = state_17764__$1;
(statearr_17797_19182[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (15))){
var state_17764__$1 = state_17764;
var statearr_17801_19183 = state_17764__$1;
(statearr_17801_19183[(2)] = null);

(statearr_17801_19183[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (21))){
var state_17764__$1 = state_17764;
var statearr_17804_19184 = state_17764__$1;
(statearr_17804_19184[(2)] = null);

(statearr_17804_19184[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (13))){
var inst_17685 = (state_17764[(12)]);
var inst_17682 = (state_17764[(9)]);
var inst_17683 = (state_17764[(10)]);
var inst_17684 = (state_17764[(11)]);
var inst_17712 = (state_17764[(2)]);
var inst_17714 = (inst_17685 + (1));
var tmp17798 = inst_17682;
var tmp17799 = inst_17683;
var tmp17800 = inst_17684;
var inst_17682__$1 = tmp17798;
var inst_17683__$1 = tmp17799;
var inst_17684__$1 = tmp17800;
var inst_17685__$1 = inst_17714;
var state_17764__$1 = (function (){var statearr_17808 = state_17764;
(statearr_17808[(14)] = inst_17712);

(statearr_17808[(9)] = inst_17682__$1);

(statearr_17808[(10)] = inst_17683__$1);

(statearr_17808[(11)] = inst_17684__$1);

(statearr_17808[(12)] = inst_17685__$1);

return statearr_17808;
})();
var statearr_17811_19185 = state_17764__$1;
(statearr_17811_19185[(2)] = null);

(statearr_17811_19185[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (22))){
var state_17764__$1 = state_17764;
var statearr_17813_19186 = state_17764__$1;
(statearr_17813_19186[(2)] = null);

(statearr_17813_19186[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (6))){
var inst_17661 = (state_17764[(13)]);
var inst_17680 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_17661) : f.call(null,inst_17661));
var inst_17681 = cljs.core.seq(inst_17680);
var inst_17682 = inst_17681;
var inst_17683 = null;
var inst_17684 = (0);
var inst_17685 = (0);
var state_17764__$1 = (function (){var statearr_17814 = state_17764;
(statearr_17814[(9)] = inst_17682);

(statearr_17814[(10)] = inst_17683);

(statearr_17814[(11)] = inst_17684);

(statearr_17814[(12)] = inst_17685);

return statearr_17814;
})();
var statearr_17821_19187 = state_17764__$1;
(statearr_17821_19187[(2)] = null);

(statearr_17821_19187[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (17))){
var inst_17722 = (state_17764[(7)]);
var inst_17729 = cljs.core.chunk_first(inst_17722);
var inst_17730 = cljs.core.chunk_rest(inst_17722);
var inst_17731 = cljs.core.count(inst_17729);
var inst_17682 = inst_17730;
var inst_17683 = inst_17729;
var inst_17684 = inst_17731;
var inst_17685 = (0);
var state_17764__$1 = (function (){var statearr_17823 = state_17764;
(statearr_17823[(9)] = inst_17682);

(statearr_17823[(10)] = inst_17683);

(statearr_17823[(11)] = inst_17684);

(statearr_17823[(12)] = inst_17685);

return statearr_17823;
})();
var statearr_17824_19188 = state_17764__$1;
(statearr_17824_19188[(2)] = null);

(statearr_17824_19188[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (3))){
var inst_17758 = (state_17764[(2)]);
var state_17764__$1 = state_17764;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17764__$1,inst_17758);
} else {
if((state_val_17765 === (12))){
var inst_17745 = (state_17764[(2)]);
var state_17764__$1 = state_17764;
var statearr_17826_19189 = state_17764__$1;
(statearr_17826_19189[(2)] = inst_17745);

(statearr_17826_19189[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (2))){
var state_17764__$1 = state_17764;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17764__$1,(4),in$);
} else {
if((state_val_17765 === (23))){
var inst_17754 = (state_17764[(2)]);
var state_17764__$1 = state_17764;
var statearr_17828_19190 = state_17764__$1;
(statearr_17828_19190[(2)] = inst_17754);

(statearr_17828_19190[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (19))){
var inst_17740 = (state_17764[(2)]);
var state_17764__$1 = state_17764;
var statearr_17829_19191 = state_17764__$1;
(statearr_17829_19191[(2)] = inst_17740);

(statearr_17829_19191[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (11))){
var inst_17682 = (state_17764[(9)]);
var inst_17722 = (state_17764[(7)]);
var inst_17722__$1 = cljs.core.seq(inst_17682);
var state_17764__$1 = (function (){var statearr_17830 = state_17764;
(statearr_17830[(7)] = inst_17722__$1);

return statearr_17830;
})();
if(inst_17722__$1){
var statearr_17831_19192 = state_17764__$1;
(statearr_17831_19192[(1)] = (14));

} else {
var statearr_17832_19193 = state_17764__$1;
(statearr_17832_19193[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (9))){
var inst_17747 = (state_17764[(2)]);
var inst_17749 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_17764__$1 = (function (){var statearr_17833 = state_17764;
(statearr_17833[(15)] = inst_17747);

return statearr_17833;
})();
if(cljs.core.truth_(inst_17749)){
var statearr_17834_19194 = state_17764__$1;
(statearr_17834_19194[(1)] = (21));

} else {
var statearr_17841_19195 = state_17764__$1;
(statearr_17841_19195[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (5))){
var inst_17664 = cljs.core.async.close_BANG_(out);
var state_17764__$1 = state_17764;
var statearr_17842_19196 = state_17764__$1;
(statearr_17842_19196[(2)] = inst_17664);

(statearr_17842_19196[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (14))){
var inst_17722 = (state_17764[(7)]);
var inst_17727 = cljs.core.chunked_seq_QMARK_(inst_17722);
var state_17764__$1 = state_17764;
if(inst_17727){
var statearr_17843_19198 = state_17764__$1;
(statearr_17843_19198[(1)] = (17));

} else {
var statearr_17844_19199 = state_17764__$1;
(statearr_17844_19199[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (16))){
var inst_17743 = (state_17764[(2)]);
var state_17764__$1 = state_17764;
var statearr_17845_19200 = state_17764__$1;
(statearr_17845_19200[(2)] = inst_17743);

(statearr_17845_19200[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17765 === (10))){
var inst_17683 = (state_17764[(10)]);
var inst_17685 = (state_17764[(12)]);
var inst_17706 = cljs.core._nth(inst_17683,inst_17685);
var state_17764__$1 = state_17764;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17764__$1,(13),out,inst_17706);
} else {
if((state_val_17765 === (18))){
var inst_17722 = (state_17764[(7)]);
var inst_17734 = cljs.core.first(inst_17722);
var state_17764__$1 = state_17764;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17764__$1,(20),out,inst_17734);
} else {
if((state_val_17765 === (8))){
var inst_17685 = (state_17764[(12)]);
var inst_17684 = (state_17764[(11)]);
var inst_17701 = (inst_17685 < inst_17684);
var inst_17702 = inst_17701;
var state_17764__$1 = state_17764;
if(cljs.core.truth_(inst_17702)){
var statearr_17847_19201 = state_17764__$1;
(statearr_17847_19201[(1)] = (10));

} else {
var statearr_17848_19202 = state_17764__$1;
(statearr_17848_19202[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__14267__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__14267__auto____0 = (function (){
var statearr_17849 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17849[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__14267__auto__);

(statearr_17849[(1)] = (1));

return statearr_17849;
});
var cljs$core$async$mapcat_STAR__$_state_machine__14267__auto____1 = (function (state_17764){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_17764);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e17859){var ex__14270__auto__ = e17859;
var statearr_17860_19203 = state_17764;
(statearr_17860_19203[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_17764[(4)]))){
var statearr_17861_19204 = state_17764;
(statearr_17861_19204[(1)] = cljs.core.first((state_17764[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19205 = state_17764;
state_17764 = G__19205;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__14267__auto__ = function(state_17764){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__14267__auto____1.call(this,state_17764);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__14267__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__14267__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_17863 = f__14536__auto__();
(statearr_17863[(6)] = c__14535__auto__);

return statearr_17863;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));

return c__14535__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__17866 = arguments.length;
switch (G__17866) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__17870 = arguments.length;
switch (G__17870) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__17883 = arguments.length;
switch (G__17883) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14535__auto___19214 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_17913){
var state_val_17914 = (state_17913[(1)]);
if((state_val_17914 === (7))){
var inst_17908 = (state_17913[(2)]);
var state_17913__$1 = state_17913;
var statearr_17922_19215 = state_17913__$1;
(statearr_17922_19215[(2)] = inst_17908);

(statearr_17922_19215[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17914 === (1))){
var inst_17890 = null;
var state_17913__$1 = (function (){var statearr_17923 = state_17913;
(statearr_17923[(7)] = inst_17890);

return statearr_17923;
})();
var statearr_17924_19220 = state_17913__$1;
(statearr_17924_19220[(2)] = null);

(statearr_17924_19220[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17914 === (4))){
var inst_17893 = (state_17913[(8)]);
var inst_17893__$1 = (state_17913[(2)]);
var inst_17894 = (inst_17893__$1 == null);
var inst_17895 = cljs.core.not(inst_17894);
var state_17913__$1 = (function (){var statearr_17925 = state_17913;
(statearr_17925[(8)] = inst_17893__$1);

return statearr_17925;
})();
if(inst_17895){
var statearr_17929_19221 = state_17913__$1;
(statearr_17929_19221[(1)] = (5));

} else {
var statearr_17930_19222 = state_17913__$1;
(statearr_17930_19222[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17914 === (6))){
var state_17913__$1 = state_17913;
var statearr_17931_19223 = state_17913__$1;
(statearr_17931_19223[(2)] = null);

(statearr_17931_19223[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17914 === (3))){
var inst_17910 = (state_17913[(2)]);
var inst_17911 = cljs.core.async.close_BANG_(out);
var state_17913__$1 = (function (){var statearr_17932 = state_17913;
(statearr_17932[(9)] = inst_17910);

return statearr_17932;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_17913__$1,inst_17911);
} else {
if((state_val_17914 === (2))){
var state_17913__$1 = state_17913;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17913__$1,(4),ch);
} else {
if((state_val_17914 === (11))){
var inst_17893 = (state_17913[(8)]);
var inst_17902 = (state_17913[(2)]);
var inst_17890 = inst_17893;
var state_17913__$1 = (function (){var statearr_17933 = state_17913;
(statearr_17933[(10)] = inst_17902);

(statearr_17933[(7)] = inst_17890);

return statearr_17933;
})();
var statearr_17934_19225 = state_17913__$1;
(statearr_17934_19225[(2)] = null);

(statearr_17934_19225[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17914 === (9))){
var inst_17893 = (state_17913[(8)]);
var state_17913__$1 = state_17913;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17913__$1,(11),out,inst_17893);
} else {
if((state_val_17914 === (5))){
var inst_17893 = (state_17913[(8)]);
var inst_17890 = (state_17913[(7)]);
var inst_17897 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_17893,inst_17890);
var state_17913__$1 = state_17913;
if(inst_17897){
var statearr_17936_19235 = state_17913__$1;
(statearr_17936_19235[(1)] = (8));

} else {
var statearr_17937_19236 = state_17913__$1;
(statearr_17937_19236[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17914 === (10))){
var inst_17905 = (state_17913[(2)]);
var state_17913__$1 = state_17913;
var statearr_17938_19237 = state_17913__$1;
(statearr_17938_19237[(2)] = inst_17905);

(statearr_17938_19237[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17914 === (8))){
var inst_17890 = (state_17913[(7)]);
var tmp17935 = inst_17890;
var inst_17890__$1 = tmp17935;
var state_17913__$1 = (function (){var statearr_17940 = state_17913;
(statearr_17940[(7)] = inst_17890__$1);

return statearr_17940;
})();
var statearr_17944_19238 = state_17913__$1;
(statearr_17944_19238[(2)] = null);

(statearr_17944_19238[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_17951 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_17951[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_17951[(1)] = (1));

return statearr_17951;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_17913){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_17913);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e17952){var ex__14270__auto__ = e17952;
var statearr_17953_19239 = state_17913;
(statearr_17953_19239[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_17913[(4)]))){
var statearr_17954_19240 = state_17913;
(statearr_17954_19240[(1)] = cljs.core.first((state_17913[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19241 = state_17913;
state_17913 = G__19241;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_17913){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_17913);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_17955 = f__14536__auto__();
(statearr_17955[(6)] = c__14535__auto___19214);

return statearr_17955;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__17957 = arguments.length;
switch (G__17957) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14535__auto___19243 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_18012){
var state_val_18013 = (state_18012[(1)]);
if((state_val_18013 === (7))){
var inst_18002 = (state_18012[(2)]);
var state_18012__$1 = state_18012;
var statearr_18020_19244 = state_18012__$1;
(statearr_18020_19244[(2)] = inst_18002);

(statearr_18020_19244[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18013 === (1))){
var inst_17961 = (new Array(n));
var inst_17962 = inst_17961;
var inst_17963 = (0);
var state_18012__$1 = (function (){var statearr_18021 = state_18012;
(statearr_18021[(7)] = inst_17962);

(statearr_18021[(8)] = inst_17963);

return statearr_18021;
})();
var statearr_18022_19245 = state_18012__$1;
(statearr_18022_19245[(2)] = null);

(statearr_18022_19245[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18013 === (4))){
var inst_17966 = (state_18012[(9)]);
var inst_17966__$1 = (state_18012[(2)]);
var inst_17967 = (inst_17966__$1 == null);
var inst_17968 = cljs.core.not(inst_17967);
var state_18012__$1 = (function (){var statearr_18037 = state_18012;
(statearr_18037[(9)] = inst_17966__$1);

return statearr_18037;
})();
if(inst_17968){
var statearr_18044_19247 = state_18012__$1;
(statearr_18044_19247[(1)] = (5));

} else {
var statearr_18045_19248 = state_18012__$1;
(statearr_18045_19248[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18013 === (15))){
var inst_17991 = (state_18012[(2)]);
var state_18012__$1 = state_18012;
var statearr_18046_19249 = state_18012__$1;
(statearr_18046_19249[(2)] = inst_17991);

(statearr_18046_19249[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18013 === (13))){
var state_18012__$1 = state_18012;
var statearr_18052_19250 = state_18012__$1;
(statearr_18052_19250[(2)] = null);

(statearr_18052_19250[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18013 === (6))){
var inst_17963 = (state_18012[(8)]);
var inst_17984 = (inst_17963 > (0));
var state_18012__$1 = state_18012;
if(cljs.core.truth_(inst_17984)){
var statearr_18054_19252 = state_18012__$1;
(statearr_18054_19252[(1)] = (12));

} else {
var statearr_18055_19253 = state_18012__$1;
(statearr_18055_19253[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18013 === (3))){
var inst_18004 = (state_18012[(2)]);
var state_18012__$1 = state_18012;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18012__$1,inst_18004);
} else {
if((state_val_18013 === (12))){
var inst_17962 = (state_18012[(7)]);
var inst_17989 = cljs.core.vec(inst_17962);
var state_18012__$1 = state_18012;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18012__$1,(15),out,inst_17989);
} else {
if((state_val_18013 === (2))){
var state_18012__$1 = state_18012;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18012__$1,(4),ch);
} else {
if((state_val_18013 === (11))){
var inst_17978 = (state_18012[(2)]);
var inst_17979 = (new Array(n));
var inst_17962 = inst_17979;
var inst_17963 = (0);
var state_18012__$1 = (function (){var statearr_18059 = state_18012;
(statearr_18059[(10)] = inst_17978);

(statearr_18059[(7)] = inst_17962);

(statearr_18059[(8)] = inst_17963);

return statearr_18059;
})();
var statearr_18060_19259 = state_18012__$1;
(statearr_18060_19259[(2)] = null);

(statearr_18060_19259[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18013 === (9))){
var inst_17962 = (state_18012[(7)]);
var inst_17976 = cljs.core.vec(inst_17962);
var state_18012__$1 = state_18012;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18012__$1,(11),out,inst_17976);
} else {
if((state_val_18013 === (5))){
var inst_17962 = (state_18012[(7)]);
var inst_17963 = (state_18012[(8)]);
var inst_17966 = (state_18012[(9)]);
var inst_17971 = (state_18012[(11)]);
var inst_17970 = (inst_17962[inst_17963] = inst_17966);
var inst_17971__$1 = (inst_17963 + (1));
var inst_17972 = (inst_17971__$1 < n);
var state_18012__$1 = (function (){var statearr_18072 = state_18012;
(statearr_18072[(12)] = inst_17970);

(statearr_18072[(11)] = inst_17971__$1);

return statearr_18072;
})();
if(cljs.core.truth_(inst_17972)){
var statearr_18073_19265 = state_18012__$1;
(statearr_18073_19265[(1)] = (8));

} else {
var statearr_18074_19266 = state_18012__$1;
(statearr_18074_19266[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18013 === (14))){
var inst_17997 = (state_18012[(2)]);
var inst_18000 = cljs.core.async.close_BANG_(out);
var state_18012__$1 = (function (){var statearr_18076 = state_18012;
(statearr_18076[(13)] = inst_17997);

return statearr_18076;
})();
var statearr_18077_19267 = state_18012__$1;
(statearr_18077_19267[(2)] = inst_18000);

(statearr_18077_19267[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18013 === (10))){
var inst_17982 = (state_18012[(2)]);
var state_18012__$1 = state_18012;
var statearr_18083_19269 = state_18012__$1;
(statearr_18083_19269[(2)] = inst_17982);

(statearr_18083_19269[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18013 === (8))){
var inst_17962 = (state_18012[(7)]);
var inst_17971 = (state_18012[(11)]);
var tmp18075 = inst_17962;
var inst_17962__$1 = tmp18075;
var inst_17963 = inst_17971;
var state_18012__$1 = (function (){var statearr_18084 = state_18012;
(statearr_18084[(7)] = inst_17962__$1);

(statearr_18084[(8)] = inst_17963);

return statearr_18084;
})();
var statearr_18085_19271 = state_18012__$1;
(statearr_18085_19271[(2)] = null);

(statearr_18085_19271[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_18086 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18086[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_18086[(1)] = (1));

return statearr_18086;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_18012){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_18012);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e18087){var ex__14270__auto__ = e18087;
var statearr_18088_19273 = state_18012;
(statearr_18088_19273[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_18012[(4)]))){
var statearr_18102_19274 = state_18012;
(statearr_18102_19274[(1)] = cljs.core.first((state_18012[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19275 = state_18012;
state_18012 = G__19275;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_18012){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_18012);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_18103 = f__14536__auto__();
(statearr_18103[(6)] = c__14535__auto___19243);

return statearr_18103;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__18105 = arguments.length;
switch (G__18105) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14535__auto___19278 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14536__auto__ = (function (){var switch__14266__auto__ = (function (state_18151){
var state_val_18152 = (state_18151[(1)]);
if((state_val_18152 === (7))){
var inst_18147 = (state_18151[(2)]);
var state_18151__$1 = state_18151;
var statearr_18153_19280 = state_18151__$1;
(statearr_18153_19280[(2)] = inst_18147);

(statearr_18153_19280[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (1))){
var inst_18106 = [];
var inst_18107 = inst_18106;
var inst_18108 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_18151__$1 = (function (){var statearr_18156 = state_18151;
(statearr_18156[(7)] = inst_18107);

(statearr_18156[(8)] = inst_18108);

return statearr_18156;
})();
var statearr_18159_19281 = state_18151__$1;
(statearr_18159_19281[(2)] = null);

(statearr_18159_19281[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (4))){
var inst_18111 = (state_18151[(9)]);
var inst_18111__$1 = (state_18151[(2)]);
var inst_18112 = (inst_18111__$1 == null);
var inst_18113 = cljs.core.not(inst_18112);
var state_18151__$1 = (function (){var statearr_18169 = state_18151;
(statearr_18169[(9)] = inst_18111__$1);

return statearr_18169;
})();
if(inst_18113){
var statearr_18170_19282 = state_18151__$1;
(statearr_18170_19282[(1)] = (5));

} else {
var statearr_18171_19283 = state_18151__$1;
(statearr_18171_19283[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (15))){
var inst_18107 = (state_18151[(7)]);
var inst_18139 = cljs.core.vec(inst_18107);
var state_18151__$1 = state_18151;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18151__$1,(18),out,inst_18139);
} else {
if((state_val_18152 === (13))){
var inst_18134 = (state_18151[(2)]);
var state_18151__$1 = state_18151;
var statearr_18172_19284 = state_18151__$1;
(statearr_18172_19284[(2)] = inst_18134);

(statearr_18172_19284[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (6))){
var inst_18107 = (state_18151[(7)]);
var inst_18136 = inst_18107.length;
var inst_18137 = (inst_18136 > (0));
var state_18151__$1 = state_18151;
if(cljs.core.truth_(inst_18137)){
var statearr_18173_19285 = state_18151__$1;
(statearr_18173_19285[(1)] = (15));

} else {
var statearr_18174_19286 = state_18151__$1;
(statearr_18174_19286[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (17))){
var inst_18144 = (state_18151[(2)]);
var inst_18145 = cljs.core.async.close_BANG_(out);
var state_18151__$1 = (function (){var statearr_18175 = state_18151;
(statearr_18175[(10)] = inst_18144);

return statearr_18175;
})();
var statearr_18176_19289 = state_18151__$1;
(statearr_18176_19289[(2)] = inst_18145);

(statearr_18176_19289[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (3))){
var inst_18149 = (state_18151[(2)]);
var state_18151__$1 = state_18151;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18151__$1,inst_18149);
} else {
if((state_val_18152 === (12))){
var inst_18107 = (state_18151[(7)]);
var inst_18126 = cljs.core.vec(inst_18107);
var state_18151__$1 = state_18151;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18151__$1,(14),out,inst_18126);
} else {
if((state_val_18152 === (2))){
var state_18151__$1 = state_18151;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18151__$1,(4),ch);
} else {
if((state_val_18152 === (11))){
var inst_18107 = (state_18151[(7)]);
var inst_18111 = (state_18151[(9)]);
var inst_18115 = (state_18151[(11)]);
var inst_18123 = inst_18107.push(inst_18111);
var tmp18178 = inst_18107;
var inst_18107__$1 = tmp18178;
var inst_18108 = inst_18115;
var state_18151__$1 = (function (){var statearr_18182 = state_18151;
(statearr_18182[(12)] = inst_18123);

(statearr_18182[(7)] = inst_18107__$1);

(statearr_18182[(8)] = inst_18108);

return statearr_18182;
})();
var statearr_18183_19290 = state_18151__$1;
(statearr_18183_19290[(2)] = null);

(statearr_18183_19290[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (9))){
var inst_18108 = (state_18151[(8)]);
var inst_18119 = cljs.core.keyword_identical_QMARK_(inst_18108,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_18151__$1 = state_18151;
var statearr_18184_19292 = state_18151__$1;
(statearr_18184_19292[(2)] = inst_18119);

(statearr_18184_19292[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (5))){
var inst_18111 = (state_18151[(9)]);
var inst_18115 = (state_18151[(11)]);
var inst_18108 = (state_18151[(8)]);
var inst_18116 = (state_18151[(13)]);
var inst_18115__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_18111) : f.call(null,inst_18111));
var inst_18116__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_18115__$1,inst_18108);
var state_18151__$1 = (function (){var statearr_18187 = state_18151;
(statearr_18187[(11)] = inst_18115__$1);

(statearr_18187[(13)] = inst_18116__$1);

return statearr_18187;
})();
if(inst_18116__$1){
var statearr_18192_19293 = state_18151__$1;
(statearr_18192_19293[(1)] = (8));

} else {
var statearr_18195_19294 = state_18151__$1;
(statearr_18195_19294[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (14))){
var inst_18111 = (state_18151[(9)]);
var inst_18115 = (state_18151[(11)]);
var inst_18128 = (state_18151[(2)]);
var inst_18130 = [];
var inst_18131 = inst_18130.push(inst_18111);
var inst_18107 = inst_18130;
var inst_18108 = inst_18115;
var state_18151__$1 = (function (){var statearr_18197 = state_18151;
(statearr_18197[(14)] = inst_18128);

(statearr_18197[(15)] = inst_18131);

(statearr_18197[(7)] = inst_18107);

(statearr_18197[(8)] = inst_18108);

return statearr_18197;
})();
var statearr_18198_19295 = state_18151__$1;
(statearr_18198_19295[(2)] = null);

(statearr_18198_19295[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (16))){
var state_18151__$1 = state_18151;
var statearr_18201_19296 = state_18151__$1;
(statearr_18201_19296[(2)] = null);

(statearr_18201_19296[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (10))){
var inst_18121 = (state_18151[(2)]);
var state_18151__$1 = state_18151;
if(cljs.core.truth_(inst_18121)){
var statearr_18202_19297 = state_18151__$1;
(statearr_18202_19297[(1)] = (11));

} else {
var statearr_18203_19298 = state_18151__$1;
(statearr_18203_19298[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (18))){
var inst_18141 = (state_18151[(2)]);
var state_18151__$1 = state_18151;
var statearr_18204_19299 = state_18151__$1;
(statearr_18204_19299[(2)] = inst_18141);

(statearr_18204_19299[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18152 === (8))){
var inst_18116 = (state_18151[(13)]);
var state_18151__$1 = state_18151;
var statearr_18205_19305 = state_18151__$1;
(statearr_18205_19305[(2)] = inst_18116);

(statearr_18205_19305[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14267__auto__ = null;
var cljs$core$async$state_machine__14267__auto____0 = (function (){
var statearr_18207 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18207[(0)] = cljs$core$async$state_machine__14267__auto__);

(statearr_18207[(1)] = (1));

return statearr_18207;
});
var cljs$core$async$state_machine__14267__auto____1 = (function (state_18151){
while(true){
var ret_value__14268__auto__ = (function (){try{while(true){
var result__14269__auto__ = switch__14266__auto__(state_18151);
if(cljs.core.keyword_identical_QMARK_(result__14269__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14269__auto__;
}
break;
}
}catch (e18214){var ex__14270__auto__ = e18214;
var statearr_18217_19306 = state_18151;
(statearr_18217_19306[(2)] = ex__14270__auto__);


if(cljs.core.seq((state_18151[(4)]))){
var statearr_18223_19307 = state_18151;
(statearr_18223_19307[(1)] = cljs.core.first((state_18151[(4)])));

} else {
throw ex__14270__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14268__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19309 = state_18151;
state_18151 = G__19309;
continue;
} else {
return ret_value__14268__auto__;
}
break;
}
});
cljs$core$async$state_machine__14267__auto__ = function(state_18151){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14267__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14267__auto____1.call(this,state_18151);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14267__auto____0;
cljs$core$async$state_machine__14267__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14267__auto____1;
return cljs$core$async$state_machine__14267__auto__;
})()
})();
var state__14537__auto__ = (function (){var statearr_18229 = f__14536__auto__();
(statearr_18229[(6)] = c__14535__auto___19278);

return statearr_18229;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14537__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map

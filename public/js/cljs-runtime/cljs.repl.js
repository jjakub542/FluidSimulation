goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__19277){
var map__19279 = p__19277;
var map__19279__$1 = cljs.core.__destructure_map(map__19279);
var m = map__19279__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19279__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19279__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5142__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var temp__5823__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)+"/");
} else {
return null;
}
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m)));
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__19301_19626 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__19302_19627 = null;
var count__19303_19628 = (0);
var i__19304_19629 = (0);
while(true){
if((i__19304_19629 < count__19303_19628)){
var f_19630 = chunk__19302_19627.cljs$core$IIndexed$_nth$arity$2(null,i__19304_19629);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_19630], 0));


var G__19631 = seq__19301_19626;
var G__19632 = chunk__19302_19627;
var G__19633 = count__19303_19628;
var G__19634 = (i__19304_19629 + (1));
seq__19301_19626 = G__19631;
chunk__19302_19627 = G__19632;
count__19303_19628 = G__19633;
i__19304_19629 = G__19634;
continue;
} else {
var temp__5823__auto___19635 = cljs.core.seq(seq__19301_19626);
if(temp__5823__auto___19635){
var seq__19301_19636__$1 = temp__5823__auto___19635;
if(cljs.core.chunked_seq_QMARK_(seq__19301_19636__$1)){
var c__5673__auto___19637 = cljs.core.chunk_first(seq__19301_19636__$1);
var G__19638 = cljs.core.chunk_rest(seq__19301_19636__$1);
var G__19639 = c__5673__auto___19637;
var G__19640 = cljs.core.count(c__5673__auto___19637);
var G__19641 = (0);
seq__19301_19626 = G__19638;
chunk__19302_19627 = G__19639;
count__19303_19628 = G__19640;
i__19304_19629 = G__19641;
continue;
} else {
var f_19642 = cljs.core.first(seq__19301_19636__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_19642], 0));


var G__19643 = cljs.core.next(seq__19301_19636__$1);
var G__19644 = null;
var G__19645 = (0);
var G__19646 = (0);
seq__19301_19626 = G__19643;
chunk__19302_19627 = G__19644;
count__19303_19628 = G__19645;
i__19304_19629 = G__19646;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_19647 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5142__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_19647], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_19647)))?cljs.core.second(arglists_19647):arglists_19647)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"\n  Please see http://clojure.org/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m)))], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"\n  Please see http://clojure.org/special_forms#"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m)))], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__19392_19648 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__19393_19649 = null;
var count__19394_19650 = (0);
var i__19395_19651 = (0);
while(true){
if((i__19395_19651 < count__19394_19650)){
var vec__19440_19652 = chunk__19393_19649.cljs$core$IIndexed$_nth$arity$2(null,i__19395_19651);
var name_19653 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19440_19652,(0),null);
var map__19443_19654 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19440_19652,(1),null);
var map__19443_19655__$1 = cljs.core.__destructure_map(map__19443_19654);
var doc_19656 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19443_19655__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_19657 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19443_19655__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_19653], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_19657], 0));

if(cljs.core.truth_(doc_19656)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_19656], 0));
} else {
}


var G__19658 = seq__19392_19648;
var G__19659 = chunk__19393_19649;
var G__19660 = count__19394_19650;
var G__19661 = (i__19395_19651 + (1));
seq__19392_19648 = G__19658;
chunk__19393_19649 = G__19659;
count__19394_19650 = G__19660;
i__19395_19651 = G__19661;
continue;
} else {
var temp__5823__auto___19662 = cljs.core.seq(seq__19392_19648);
if(temp__5823__auto___19662){
var seq__19392_19663__$1 = temp__5823__auto___19662;
if(cljs.core.chunked_seq_QMARK_(seq__19392_19663__$1)){
var c__5673__auto___19664 = cljs.core.chunk_first(seq__19392_19663__$1);
var G__19665 = cljs.core.chunk_rest(seq__19392_19663__$1);
var G__19666 = c__5673__auto___19664;
var G__19667 = cljs.core.count(c__5673__auto___19664);
var G__19668 = (0);
seq__19392_19648 = G__19665;
chunk__19393_19649 = G__19666;
count__19394_19650 = G__19667;
i__19395_19651 = G__19668;
continue;
} else {
var vec__19450_19669 = cljs.core.first(seq__19392_19663__$1);
var name_19670 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19450_19669,(0),null);
var map__19453_19671 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19450_19669,(1),null);
var map__19453_19672__$1 = cljs.core.__destructure_map(map__19453_19671);
var doc_19673 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19453_19672__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_19674 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19453_19672__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_19670], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_19674], 0));

if(cljs.core.truth_(doc_19673)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_19673], 0));
} else {
}


var G__19676 = cljs.core.next(seq__19392_19663__$1);
var G__19677 = null;
var G__19678 = (0);
var G__19679 = (0);
seq__19392_19648 = G__19676;
chunk__19393_19649 = G__19677;
count__19394_19650 = G__19678;
i__19395_19651 = G__19679;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5823__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n))),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5823__auto__)){
var fnspec = temp__5823__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__19458 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__19459 = null;
var count__19460 = (0);
var i__19461 = (0);
while(true){
if((i__19461 < count__19460)){
var role = chunk__19459.cljs$core$IIndexed$_nth$arity$2(null,i__19461);
var temp__5823__auto___19680__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5823__auto___19680__$1)){
var spec_19681 = temp__5823__auto___19680__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"\n "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(role))+":"),cljs.spec.alpha.describe(spec_19681)], 0));
} else {
}


var G__19686 = seq__19458;
var G__19687 = chunk__19459;
var G__19688 = count__19460;
var G__19689 = (i__19461 + (1));
seq__19458 = G__19686;
chunk__19459 = G__19687;
count__19460 = G__19688;
i__19461 = G__19689;
continue;
} else {
var temp__5823__auto____$1 = cljs.core.seq(seq__19458);
if(temp__5823__auto____$1){
var seq__19458__$1 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__19458__$1)){
var c__5673__auto__ = cljs.core.chunk_first(seq__19458__$1);
var G__19690 = cljs.core.chunk_rest(seq__19458__$1);
var G__19691 = c__5673__auto__;
var G__19692 = cljs.core.count(c__5673__auto__);
var G__19693 = (0);
seq__19458 = G__19690;
chunk__19459 = G__19691;
count__19460 = G__19692;
i__19461 = G__19693;
continue;
} else {
var role = cljs.core.first(seq__19458__$1);
var temp__5823__auto___19694__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5823__auto___19694__$2)){
var spec_19695 = temp__5823__auto___19694__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"\n "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(role))+":"),cljs.spec.alpha.describe(spec_19695)], 0));
} else {
}


var G__19696 = cljs.core.next(seq__19458__$1);
var G__19697 = null;
var G__19698 = (0);
var G__19699 = (0);
seq__19458 = G__19696;
chunk__19459 = G__19697;
count__19460 = G__19698;
i__19461 = G__19699;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__19516 = datafied_throwable;
var map__19516__$1 = cljs.core.__destructure_map(map__19516);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19516__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19516__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__19516__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__19517 = cljs.core.last(via);
var map__19517__$1 = cljs.core.__destructure_map(map__19517);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19517__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19517__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19517__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__19518 = data;
var map__19518__$1 = cljs.core.__destructure_map(map__19518);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19518__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19518__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19518__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__19519 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__19519__$1 = cljs.core.__destructure_map(map__19519);
var top_data = map__19519__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19519__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__19531 = phase;
var G__19531__$1 = (((G__19531 instanceof cljs.core.Keyword))?G__19531.fqn:null);
switch (G__19531__$1) {
case "read-source":
var map__19535 = data;
var map__19535__$1 = cljs.core.__destructure_map(map__19535);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19535__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19535__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__19537 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__19537__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19537,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__19537);
var G__19537__$2 = (cljs.core.truth_((function (){var fexpr__19538 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__19538.cljs$core$IFn$_invoke$arity$1 ? fexpr__19538.cljs$core$IFn$_invoke$arity$1(source) : fexpr__19538.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__19537__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__19537__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19537__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__19537__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__19543 = top_data;
var G__19543__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19543,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__19543);
var G__19543__$2 = (cljs.core.truth_((function (){var fexpr__19544 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__19544.cljs$core$IFn$_invoke$arity$1 ? fexpr__19544.cljs$core$IFn$_invoke$arity$1(source) : fexpr__19544.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__19543__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__19543__$1);
var G__19543__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19543__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__19543__$2);
var G__19543__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19543__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__19543__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19543__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__19543__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__19545 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19545,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19545,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19545,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19545,(3),null);
var G__19548 = top_data;
var G__19548__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19548,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__19548);
var G__19548__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19548__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__19548__$1);
var G__19548__$3 = (cljs.core.truth_((function (){var and__5140__auto__ = source__$1;
if(cljs.core.truth_(and__5140__auto__)){
return method;
} else {
return and__5140__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19548__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__19548__$2);
var G__19548__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19548__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__19548__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19548__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__19548__$4;
}

break;
case "execution":
var vec__19553 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19553,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19553,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19553,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19553,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__19511_SHARP_){
var or__5142__auto__ = (p1__19511_SHARP_ == null);
if(or__5142__auto__){
return or__5142__auto__;
} else {
var fexpr__19556 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__19556.cljs$core$IFn$_invoke$arity$1 ? fexpr__19556.cljs$core$IFn$_invoke$arity$1(p1__19511_SHARP_) : fexpr__19556.call(null,p1__19511_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5142__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return line;
}
})();
var G__19557 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__19557__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19557,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__19557);
var G__19557__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19557__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__19557__$1);
var G__19557__$3 = (cljs.core.truth_((function (){var or__5142__auto__ = fn;
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
var and__5140__auto__ = source__$1;
if(cljs.core.truth_(and__5140__auto__)){
return method;
} else {
return and__5140__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19557__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5142__auto__ = fn;
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__19557__$2);
var G__19557__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19557__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__19557__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19557__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__19557__$4;
}

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__19531__$1))));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__19563){
var map__19565 = p__19563;
var map__19565__$1 = cljs.core.__destructure_map(map__19565);
var triage_data = map__19565__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19565__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19565__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19565__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19565__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19565__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19565__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19565__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19565__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5142__auto__ = source;
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return "<cljs repl>";
}
})())+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5142__auto__ = line;
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return (1);
}
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(column)?(""+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)):"")));
var class_name = cljs.core.name((function (){var or__5142__auto__ = class$;
if(cljs.core.truth_(or__5142__auto__)){
return or__5142__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":(""+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(simple_class)+")"));
var format = goog.string.format;
var G__19571 = phase;
var G__19571__$1 = (((G__19571 instanceof cljs.core.Keyword))?G__19571.fqn:null);
switch (G__19571__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null,"Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__19572 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__19573 = (cljs.core.truth_(symbol)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)+" "):"");
var G__19574 = loc;
var G__19575 = (cljs.core.truth_(spec)?(function (){var sb__5795__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__19576_19745 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__19577_19746 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__19578_19747 = true;
var _STAR_print_fn_STAR__temp_val__19579_19748 = (function (x__5796__auto__){
return sb__5795__auto__.append(x__5796__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__19578_19747);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__19579_19748);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__19559_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__19559_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__19577_19746);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__19576_19745);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5795__auto__));
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null,"%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__19572,G__19573,G__19574,G__19575) : format.call(null,G__19572,G__19573,G__19574,G__19575));

break;
case "macroexpansion":
var G__19585 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__19586 = cause_type;
var G__19587 = (cljs.core.truth_(symbol)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)+" "):"");
var G__19588 = loc;
var G__19589 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19585,G__19586,G__19587,G__19588,G__19589) : format.call(null,G__19585,G__19586,G__19587,G__19588,G__19589));

break;
case "compile-syntax-check":
var G__19590 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__19591 = cause_type;
var G__19592 = (cljs.core.truth_(symbol)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)+" "):"");
var G__19593 = loc;
var G__19594 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19590,G__19591,G__19592,G__19593,G__19594) : format.call(null,G__19590,G__19591,G__19592,G__19593,G__19594));

break;
case "compilation":
var G__19596 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__19597 = cause_type;
var G__19598 = (cljs.core.truth_(symbol)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)+" "):"");
var G__19599 = loc;
var G__19600 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19596,G__19597,G__19598,G__19599,G__19600) : format.call(null,G__19596,G__19597,G__19598,G__19599,G__19600));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__19601 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__19602 = symbol;
var G__19603 = loc;
var G__19604 = (function (){var sb__5795__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__19605_19753 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__19606_19754 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__19607_19755 = true;
var _STAR_print_fn_STAR__temp_val__19608_19756 = (function (x__5796__auto__){
return sb__5795__auto__.append(x__5796__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__19607_19755);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__19608_19756);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__19560_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__19560_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__19606_19754);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__19605_19753);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5795__auto__));
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__19601,G__19602,G__19603,G__19604) : format.call(null,G__19601,G__19602,G__19603,G__19604));
} else {
var G__19609 = "Execution error%s at %s(%s).\n%s\n";
var G__19610 = cause_type;
var G__19611 = (cljs.core.truth_(symbol)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)+" "):"");
var G__19612 = loc;
var G__19613 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19609,G__19610,G__19611,G__19612,G__19613) : format.call(null,G__19609,G__19610,G__19611,G__19612,G__19613));
}

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__19571__$1))));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
